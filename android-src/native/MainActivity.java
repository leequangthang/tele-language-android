package com.leequangthang.telelanguage;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.util.Base64;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import com.getcapacitor.BridgeActivity;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.ByteArrayOutputStream;
import java.io.EOFException;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.text.SimpleDateFormat;
import java.util.Locale;
import java.util.TimeZone;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

import javax.net.ssl.SSLSocket;
import javax.net.ssl.SSLSocketFactory;

/**
 * Tele Language v1.0 — MainActivity & TeleNativePlugin
 * Author: Lee Quang Thang (thang13108@gmail.com)
 *
 * Chức năng Native Android:
 * 1. Nhận Share Intent (ACTION_SEND) từ YouTube, Chrome, Facebook... mở thẳng vào Trình phát Phụ đề Song ngữ.
 * 2. Nhận văn bản bôi đen toàn hệ thống (ACTION_PROCESS_TEXT - "Tra từ (Tele Language)") mở thẳng thẻ tra từ.
 * 3. Nhận Deep Link OAuth Supabase (telelanguage://auth-callback).
 * 4. Cầu nối TLS WebSocket Native tới Microsoft Edge Read-Aloud 24kHz Neural TTS (loại bỏ triệt để lỗi WebSocket 403 Origin của WebView).
 * 5. Xuất Chứng chỉ Vinh danh & Đề thi Ngữ pháp 45p chuẩn PDF A4 qua Android PrintManager.
 * 6. Kết nối trực tiếp Android Native Text-to-Speech (hoạt động cả khi ngoại tuyến).
 */
public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // BẮT BUỘC đăng ký Plugin trước super.onCreate trong Capacitor 6
        registerPlugin(TeleNativePlugin.class);
        super.onCreate(savedInstanceState);

        configureWebViewForMediaAndAudio();
        captureIncomingIntent(getIntent(), false);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        captureIncomingIntent(intent, true);
    }

    private void configureWebViewForMediaAndAudio() {
        try {
            if (getBridge() != null && getBridge().getWebView() != null) {
                WebSettings ws = getBridge().getWebView().getSettings();
                ws.setMediaPlaybackRequiresUserGesture(false);
                ws.setDomStorageEnabled(true);
                ws.setDatabaseEnabled(true);
                ws.setAllowFileAccess(true);
                ws.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
            }
        } catch (Exception ignored) {
        }
    }

    private void captureIncomingIntent(Intent intent, boolean dispatchImmediately) {
        if (intent == null) return;
        String action = intent.getAction();
        if (action == null) return;

        JSObject payload = null;

        if (Intent.ACTION_SEND.equals(action)) {
            String sharedText = intent.getStringExtra(Intent.EXTRA_TEXT);
            String sharedSubject = intent.getStringExtra(Intent.EXTRA_SUBJECT);
            if ((sharedText != null && !sharedText.trim().isEmpty()) ||
                (sharedSubject != null && !sharedSubject.trim().isEmpty())) {
                payload = new JSObject();
                payload.put("hasIntent", true);
                payload.put("kind", "SEND");
                payload.put("text", sharedText != null ? sharedText : "");
                payload.put("subject", sharedSubject != null ? sharedSubject : "");
                payload.put("url", "");
            }
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && Intent.ACTION_PROCESS_TEXT.equals(action)) {
            CharSequence procSeq = intent.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT);
            if (procSeq != null && procSeq.toString().trim().length() > 0) {
                payload = new JSObject();
                payload.put("hasIntent", true);
                payload.put("kind", "PROCESS_TEXT");
                payload.put("text", procSeq.toString().trim());
                payload.put("url", "");
            }
        } else if (Intent.ACTION_VIEW.equals(action)) {
            Uri dataUri = intent.getData();
            if (dataUri != null) {
                payload = new JSObject();
                payload.put("hasIntent", true);
                payload.put("kind", "VIEW");
                payload.put("url", dataUri.toString());
                payload.put("text", dataUri.toString());
            }
        }

        if (payload == null) return;

        TeleNativePlugin.storePendingIntent(payload);

        if (dispatchImmediately && getBridge() != null && getBridge().getWebView() != null) {
            final String jsonStr = payload.toString();
            getBridge().getWebView().post(() -> {
                try {
                    getBridge().triggerWindowJSEvent("teleNativeIntent", jsonStr);
                    // Nếu WebView đã nhận trực tiếp qua warm-start event, xóa bộ đệm để không chạy lặp
                    TeleNativePlugin.clearPendingIntent();
                } catch (Exception ignored) {
                }
            });
        }
    }

    // =========================================================================
    // CAPACITOR NATIVE PLUGIN: TeleNative
    // =========================================================================
    @CapacitorPlugin(name = "TeleNative")
    public static class TeleNativePlugin extends Plugin {

        private static volatile JSObject pendingIntentPayload = null;
        private TextToSpeech nativeTts = null;
        private volatile boolean ttsReady = false;
        private final ConcurrentHashMap<String, PluginCall> pendingTtsCalls = new ConcurrentHashMap<>();
        private WebView offscreenPrintWebView = null;

        private static final String EDGE_HOST = "speech.platform.bing.com";
        private static final int EDGE_PORT = 443;
        private static final String EDGE_TRUSTED_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
        private static final String EDGE_GEC_VERSION = "1-130.0.2849.68";

        public static void storePendingIntent(JSObject obj) {
            pendingIntentPayload = obj;
        }

        public static void clearPendingIntent() {
            pendingIntentPayload = null;
        }

        @Override
        public void load() {
            super.load();
            initAndroidTtsEngine();
        }

        private void initAndroidTtsEngine() {
            try {
                nativeTts = new TextToSpeech(getContext(), status -> {
                    if (status == TextToSpeech.SUCCESS) {
                        ttsReady = true;
                        nativeTts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                            @Override
                            public void onStart(String utteranceId) {
                            }

                            @Override
                            public void onDone(String utteranceId) {
                                resolveTtsCall(utteranceId, true);
                            }

                            @Override
                            public void onError(String utteranceId) {
                                resolveTtsCall(utteranceId, false);
                            }
                        });
                    }
                });
            } catch (Exception ignored) {
            }
        }

        private void resolveTtsCall(String utteranceId, boolean ok) {
            if (utteranceId == null) return;
            PluginCall c = pendingTtsCalls.remove(utteranceId);
            if (c != null) {
                JSObject res = new JSObject();
                res.put("ok", ok);
                c.resolve(res);
            }
        }

        @PluginMethod
        public void consumePendingIntent(PluginCall call) {
            JSObject current = pendingIntentPayload;
            pendingIntentPayload = null;
            if (current != null) {
                call.resolve(current);
            } else {
                JSObject empty = new JSObject();
                empty.put("hasIntent", false);
                call.resolve(empty);
            }
        }

        @PluginMethod
        public void speakNativeTts(PluginCall call) {
            String text = call.getString("text", "");
            String langTag = call.getString("lang", "en-US");
            Double rateVal = call.getDouble("rate", 1.0);
            Double pitchVal = call.getDouble("pitch", 1.0);

            if (text == null || text.trim().isEmpty() || !ttsReady || nativeTts == null) {
                JSObject res = new JSObject();
                res.put("ok", false);
                call.resolve(res);
                return;
            }

            try {
                Locale loc = Locale.forLanguageTag(langTag != null ? langTag : "en-US");
                nativeTts.setLanguage(loc);
                nativeTts.setSpeechRate(rateVal != null ? rateVal.floatValue() : 1.0f);
                nativeTts.setPitch(pitchVal != null ? pitchVal.floatValue() : 1.0f);

                String uid = "tele_tts_" + UUID.randomUUID().toString();
                pendingTtsCalls.put(uid, call);
                int code = nativeTts.speak(text, TextToSpeech.QUEUE_FLUSH, null, uid);
                if (code != TextToSpeech.SUCCESS) {
                    pendingTtsCalls.remove(uid);
                    JSObject res = new JSObject();
                    res.put("ok", false);
                    call.resolve(res);
                }
            } catch (Exception e) {
                JSObject res = new JSObject();
                res.put("ok", false);
                res.put("error", e.getMessage());
                call.resolve(res);
            }
        }

        @PluginMethod
        public void stopNativeTts(PluginCall call) {
            try {
                if (nativeTts != null) {
                    nativeTts.stop();
                }
                for (String key : pendingTtsCalls.keySet()) {
                    resolveTtsCall(key, true);
                }
            } catch (Exception ignored) {
            }
            JSObject res = new JSObject();
            res.put("ok", true);
            call.resolve(res);
        }

        @PluginMethod
        public void printCurrentWebView(PluginCall call) {
            final String jobName = call.getString("jobName", "Tele-Language-Document");
            new Handler(Looper.getMainLooper()).post(() -> {
                try {
                    if (getBridge() == null || getBridge().getWebView() == null || getActivity() == null) {
                        call.reject("WebView unavailable");
                        return;
                    }
                    PrintManager pm = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                    PrintDocumentAdapter adapter = getBridge().getWebView().createPrintDocumentAdapter(jobName);
                    PrintAttributes attrs = new PrintAttributes.Builder()
                            .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                            .build();
                    pm.print(jobName, adapter, attrs);
                    JSObject res = new JSObject();
                    res.put("ok", true);
                    call.resolve(res);
                } catch (Exception e) {
                    call.reject(e.getMessage());
                }
            });
        }

        @PluginMethod
        public void printHtml(PluginCall call) {
            final String html = call.getString("html", "");
            final String jobName = call.getString("jobName", "Tele-Language-Certificate");
            if (html == null || html.isEmpty()) {
                call.reject("Empty HTML content");
                return;
            }
            new Handler(Looper.getMainLooper()).post(() -> {
                try {
                    if (getActivity() == null) {
                        call.reject("Activity unavailable");
                        return;
                    }
                    WebView printView = new WebView(getActivity());
                    offscreenPrintWebView = printView;
                    printView.getSettings().setJavaScriptEnabled(false);
                    printView.setWebViewClient(new WebViewClient() {
                        @Override
                        public void onPageFinished(WebView view, String url) {
                            try {
                                PrintManager pm = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                                PrintDocumentAdapter adapter = view.createPrintDocumentAdapter(jobName);
                                PrintAttributes attrs = new PrintAttributes.Builder()
                                        .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                                        .build();
                                pm.print(jobName, adapter, attrs);
                                JSObject res = new JSObject();
                                res.put("ok", true);
                                call.resolve(res);
                            } catch (Exception ex) {
                                call.reject(ex.getMessage());
                            }
                        }
                    });
                    printView.loadDataWithBaseURL("https://localhost/", html, "text/html", "UTF-8", null);
                } catch (Exception e) {
                    call.reject(e.getMessage());
                }
            });
        }

        // =====================================================================
        // NATIVE TLS WEBSOCKET CLIENT CHO MICROSOFT EDGE 24KHZ NEURAL TTS
        // Vượt hoàn toàn lỗi chặn WebSocket 403 Origin: https://localhost
        // =====================================================================
        @PluginMethod
        public void synthesizeEdgeNeural(PluginCall call) {
            final String text = call.getString("text", "");
            final String voiceName = call.getString("voiceName", "en-US-AvaMultilingualNeural");
            final double rate = call.getDouble("rate", 1.0);
            final double pitch = call.getDouble("pitch", 1.0);
            final int timeoutMs = call.getInt("timeoutMs", 16000);

            if (text == null || text.trim().isEmpty()) {
                JSObject err = new JSObject();
                err.put("ok", false);
                err.put("error", "Empty text");
                call.resolve(err);
                return;
            }

            new Thread(() -> {
                SSLSocket socket = null;
                try {
                    String connId = UUID.randomUUID().toString().replace("-", "");
                    String reqId = UUID.randomUUID().toString().replace("-", "");
                    String secMsGec = computeSecMsGecToken();
                    String path = "/consumer/speech/synthesize/readaloud/edge/v1"
                            + "?TrustedClientToken=" + EDGE_TRUSTED_TOKEN
                            + "&ConnectionId=" + connId
                            + "&Sec-MS-GEC=" + secMsGec
                            + "&Sec-MS-GEC-Version=" + EDGE_GEC_VERSION;

                    SSLSocketFactory factory = (SSLSocketFactory) SSLSocketFactory.getDefault();
                    socket = (SSLSocket) factory.createSocket(EDGE_HOST, EDGE_PORT);
                    socket.setSoTimeout(Math.max(5000, timeoutMs));
                    socket.startHandshake();

                    InputStream in = socket.getInputStream();
                    OutputStream out = socket.getOutputStream();

                    byte[] wsKeyBytes = new byte[16];
                    new SecureRandom().nextBytes(wsKeyBytes);
                    String wsKey = Base64.encodeToString(wsKeyBytes, Base64.NO_WRAP);

                    String handshake = "GET " + path + " HTTP/1.1\r\n"
                            + "Host: " + EDGE_HOST + "\r\n"
                            + "Upgrade: websocket\r\n"
                            + "Connection: Upgrade\r\n"
                            + "Origin: chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold\r\n"
                            + "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0\r\n"
                            + "Sec-WebSocket-Key: " + wsKey + "\r\n"
                            + "Sec-WebSocket-Version: 13\r\n\r\n";

                    out.write(handshake.getBytes(StandardCharsets.UTF_8));
                    out.flush();

                    String statusLine = readHttpHeaderLines(in);
                    if (statusLine == null || !statusLine.contains("101")) {
                        throw new IOException("Edge WS Handshake rejected: " + statusLine);
                    }

                    String timestamp = formatHttpDateNow();
                    String configPayload = "X-Timestamp:" + timestamp + "\r\n"
                            + "Content-Type:application/json; charset=utf-8\r\n"
                            + "Path:speech.config\r\n\r\n"
                            + "{\"context\":{\"synthesis\":{\"audio\":{\"metadataoptions\":{\"sentenceBoundaryEnabled\":\"false\",\"wordBoundaryEnabled\":\"false\"},\"outputFormat\":\"audio-24khz-48kbitrate-mono-mp3\"}}}}";
                    writeMaskedWebSocketTextFrame(out, configPayload);

                    String ssmlXml = buildSsmlPayload(text, voiceName, rate, pitch);
                    String ssmlPayload = "X-RequestId:" + reqId + "\r\n"
                            + "Content-Type:application/ssml+xml\r\n"
                            + "X-Timestamp:" + timestamp + "Z\r\n"
                            + "Path:ssml\r\n\r\n"
                            + ssmlXml;
                    writeMaskedWebSocketTextFrame(out, ssmlPayload);

                    ByteArrayOutputStream mp3Buffer = new ByteArrayOutputStream();
                    boolean turnEnded = false;

                    while (!turnEnded) {
                        int b0 = in.read();
                        if (b0 == -1) break;
                        int opcode = b0 & 0x0F;

                        int b1 = in.read();
                        if (b1 == -1) break;
                        boolean masked = (b1 & 0x80) != 0;
                        long payloadLen = b1 & 0x7F;

                        if (payloadLen == 126) {
                            payloadLen = ((in.read() & 0xFF) << 8) | (in.read() & 0xFF);
                        } else if (payloadLen == 127) {
                            payloadLen = 0;
                            for (int i = 0; i < 8; i++) {
                                payloadLen = (payloadLen << 8) | (in.read() & 0xFF);
                            }
                        }

                        byte[] maskKey = null;
                        if (masked) {
                            maskKey = new byte[4];
                            readFully(in, maskKey, 4);
                        }

                        if (payloadLen > 20 * 1024 * 1024 || payloadLen < 0) {
                            throw new IOException("Oversized WS frame");
                        }

                        byte[] frameData = new byte[(int) payloadLen];
                        readFully(in, frameData, (int) payloadLen);

                        if (masked && maskKey != null) {
                            for (int i = 0; i < frameData.length; i++) {
                                frameData[i] ^= maskKey[i % 4];
                            }
                        }

                        if (opcode == 0x08) { // Close
                            break;
                        } else if (opcode == 0x09) { // Ping -> Pong
                            writeMaskedFrame(out, 0x0A, frameData);
                        } else if (opcode == 0x01) { // Text frame
                            String msgText = new String(frameData, StandardCharsets.UTF_8);
                            if (msgText.contains("Path:turn.end")) {
                                turnEnded = true;
                            }
                        } else if (opcode == 0x02) { // Binary MP3 audio frame
                            if (frameData.length > 2) {
                                int headerLen = ((frameData[0] & 0xFF) << 8) | (frameData[1] & 0xFF);
                                int audioStart = 2 + headerLen;
                                if (audioStart < frameData.length) {
                                    String hdr = new String(frameData, 2, headerLen, StandardCharsets.UTF_8);
                                    if (hdr.contains("Path:audio")) {
                                        mp3Buffer.write(frameData, audioStart, frameData.length - audioStart);
                                    }
                                }
                            }
                        }
                    }

                    byte[] finalAudio = mp3Buffer.toByteArray();
                    if (finalAudio.length < 100) {
                        throw new IOException("Empty Neural MP3 bytes");
                    }

                    JSObject okRes = new JSObject();
                    okRes.put("ok", true);
                    okRes.put("audioBase64", Base64.encodeToString(finalAudio, Base64.NO_WRAP));
                    okRes.put("mimeType", "audio/mpeg");
                    call.resolve(okRes);
                } catch (Exception e) {
                    JSObject errRes = new JSObject();
                    errRes.put("ok", false);
                    errRes.put("error", e.getMessage() != null ? e.getMessage() : "Native Neural WS failed");
                    call.resolve(errRes);
                } finally {
                    if (socket != null) {
                        try { socket.close(); } catch (Exception ignored) {}
                    }
                }
            }).start();
        }

        private static String computeSecMsGecToken() throws Exception {
            long unixSec = System.currentTimeMillis() / 1000L;
            long ticks = unixSec + 11644473600L;
            ticks -= (ticks % 300L);
            long winTicks100ns = ticks * 10000000L;
            String raw = winTicks100ns + EDGE_TRUSTED_TOKEN;
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] digest = md.digest(raw.getBytes(StandardCharsets.US_ASCII));
            StringBuilder sb = new StringBuilder(64);
            for (byte b : digest) {
                sb.append(String.format(Locale.US, "%02X", b));
            }
            return sb.toString();
        }

        private static String buildSsmlPayload(String rawText, String voiceName, double rate, double pitch) {
            String escaped = rawText
                    .replace("&", "&amp;")
                    .replace("<", "&lt;")
                    .replace(">", "&gt;")
                    .replace("\"", "&quot;")
                    .replace("'", "&apos;");
            int ratePct = (int) Math.round((rate - 1.0) * 100.0);
            int pitchHz = (int) Math.round((pitch - 1.0) * 50.0);
            String rateStr = (ratePct >= 0 ? "+" : "") + ratePct + "%";
            String pitchStr = (pitchHz >= 0 ? "+" : "") + pitchHz + "Hz";
            String langCode = "en-US";
            if (voiceName != null && voiceName.length() >= 5 && voiceName.charAt(2) == '-') {
                String[] parts = voiceName.split("-");
                if (parts.length >= 2) langCode = parts[0] + "-" + parts[1];
            }
            return "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='" + langCode + "'>"
                    + "<voice name='" + voiceName + "'>"
                    + "<prosody pitch='" + pitchStr + "' rate='" + rateStr + "' volume='+0%'>"
                    + escaped
                    + "</prosody></voice></speak>";
        }

        private static String formatHttpDateNow() {
            SimpleDateFormat sdf = new SimpleDateFormat("EEE MMM dd yyyy HH:mm:ss 'GMT+0000 (Coordinated Universal Time)'", Locale.US);
            sdf.setTimeZone(TimeZone.getTimeZone("UTC"));
            return sdf.format(new java.util.Date());
        }

        private static String readHttpHeaderLines(InputStream in) throws IOException {
            ByteArrayOutputStream hdr = new ByteArrayOutputStream();
            int state = 0;
            while (true) {
                int b = in.read();
                if (b == -1) break;
                hdr.write(b);
                if (state == 0 && b == '\r') state = 1;
                else if (state == 1 && b == '\n') state = 2;
                else if (state == 2 && b == '\r') state = 3;
                else if (state == 3 && b == '\n') break;
                else state = 0;
            }
            String all = new String(hdr.toByteArray(), StandardCharsets.UTF_8);
            int nl = all.indexOf("\r\n");
            return nl > 0 ? all.substring(0, nl) : all;
        }

        private static void readFully(InputStream in, byte[] buf, int len) throws IOException {
            int off = 0;
            while (off < len) {
                int r = in.read(buf, off, len - off);
                if (r == -1) throw new EOFException("Unexpected EOF in WebSocket frame");
                off += r;
            }
        }

        private static void writeMaskedWebSocketTextFrame(OutputStream out, String text) throws IOException {
            writeMaskedFrame(out, 0x01, text.getBytes(StandardCharsets.UTF_8));
        }

        private static void writeMaskedFrame(OutputStream out, int opcode, byte[] payload) throws IOException {
            ByteArrayOutputStream frame = new ByteArrayOutputStream();
            frame.write(0x80 | (opcode & 0x0F));
            int len = payload.length;
            if (len <= 125) {
                frame.write(0x80 | len);
            } else if (len <= 65535) {
                frame.write(0x80 | 126);
                frame.write((len >> 8) & 0xFF);
                frame.write(len & 0xFF);
            } else {
                frame.write(0x80 | 127);
                long l = len;
                for (int i = 7; i >= 0; i--) {
                    frame.write((int) ((l >> (8 * i)) & 0xFF));
                }
            }
            byte[] mask = new byte[4];
            new SecureRandom().nextBytes(mask);
            frame.write(mask);
            byte[] maskedPayload = new byte[len];
            for (int i = 0; i < len; i++) {
                maskedPayload[i] = (byte) (payload[i] ^ mask[i % 4]);
            }
            frame.write(maskedPayload);
            out.write(frame.toByteArray());
            out.flush();
        }

        @Override
        protected void handleOnDestroy() {
            if (nativeTts != null) {
                try {
                    nativeTts.stop();
                    nativeTts.shutdown();
                } catch (Exception ignored) {
                }
            }
            super.handleOnDestroy();
        }
    }
}
