package app.neverforgetdhikr.android;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.view.Window;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResult;
import androidx.core.content.FileProvider;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

@CapacitorPlugin(name = "DhikrDevice")
public class DevicePlugin extends Plugin {
    private final OnBackPressedCallback back = new OnBackPressedCallback(false) {
        @Override public void handleOnBackPressed() {
            notifyListeners("back", new JSObject());
        }
    };

    @Override public void load() {
        getActivity().getOnBackPressedDispatcher().addCallback(getActivity(), back);
        execute(() -> {
            File[] files = backupDirectory().listFiles();
            if (files != null) for (File f : files) {
                if (f.lastModified() < System.currentTimeMillis() - 3600000) f.delete();
            }
        });
    }

    @PluginMethod public void interceptBack(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            back.setEnabled(call.getBoolean("enabled", false));
            call.resolve();
        });
    }

    @PluginMethod public void bars(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            Window window = getActivity().getWindow();
            View content = getActivity().findViewById(android.R.id.content);
            boolean light = call.getBoolean("light", false);
            int color = call.getInt("color", 0) | Color.BLACK;
            content.setBackgroundColor(color);
            WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(window, window.getDecorView());
            controller.setAppearanceLightStatusBars(light);
            controller.setAppearanceLightNavigationBars(light);
            if (Build.VERSION.SDK_INT < 26) window.setNavigationBarColor(Color.BLACK);
            call.resolve();
        });
    }

    @PluginMethod public void pulse(PluginCall call) {
        int effect = HapticFeedbackConstants.KEYBOARD_TAP;
        switch (call.getString("kind", "tap")) {
            case "tap":
                if (Build.VERSION.SDK_INT >= 27) effect = HapticFeedbackConstants.TEXT_HANDLE_MOVE;
                break;
            case "complete":
                effect = HapticFeedbackConstants.LONG_PRESS;
                break;
            case "confirm":
                effect = HapticFeedbackConstants.VIRTUAL_KEY;
                break;
            case "success":
                if (Build.VERSION.SDK_INT >= 30) effect = HapticFeedbackConstants.CONFIRM;
                break;
            case "error":
                if (Build.VERSION.SDK_INT >= 30) effect = HapticFeedbackConstants.REJECT;
                break;
        }
        final int selected = effect;
        // View feedback respects device haptic settings without VIBRATE permission.
        getActivity().runOnUiThread(() -> {
            getBridge().getWebView().performHapticFeedback(selected);
            call.resolve();
        });
    }

    @Override protected void handleOnNewIntent(Intent intent) {
        Uri uri = intent.getData();
        if (!Intent.ACTION_VIEW.equals(intent.getAction()) || uri == null
            || !"app.neverforgetdhikr.android".equals(uri.getScheme())
            || !"auth".equals(uri.getEncodedAuthority()) || !"/callback".equals(uri.getEncodedPath())
            || uri.toString().length() > 4096) return;
        JSObject event = new JSObject();
        event.put("url", uri.toString());
        intent.setData(null);
        notifyListeners("callback", event, true);
    }

    @PluginMethod public void browse(PluginCall call) {
        Uri uri = Uri.parse(call.getString("url", ""));
        if (!"https".equals(uri.getScheme()) || uri.getHost() == null || uri.getUserInfo() != null) {
            call.reject("Invalid link");
            return;
        }
        try {
            getActivity().startActivity(new Intent(Intent.ACTION_VIEW, uri)
                .addCategory(Intent.CATEGORY_BROWSABLE));
            call.resolve();
        } catch (RuntimeException e) {
            call.reject("Browser unavailable");
        }
    }

    private File backupDirectory() {
        return new File(getContext().getCacheDir(), "shared-backups");
    }

    @PluginMethod public void backup(PluginCall call) {
        String json = call.getString("json");
        if (json == null || json.length() > 10485760) {
            call.reject("Invalid backup");
            return;
        }
        try {
            if (!call.getBoolean("share", false)) {
                Intent save = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType("application/json")
                    .putExtra(Intent.EXTRA_TITLE, "NeverForgetDhikr.json");
                startActivityForResult(call, save, "saveBackup");
                return;
            }
            File dir = backupDirectory();
            dir.mkdirs();
            File file = File.createTempFile("NeverForgetDhikr-", ".json", dir);
            try (OutputStream stream = new FileOutputStream(file)) {
                stream.write(json.getBytes(StandardCharsets.UTF_8));
            }
            Uri uri = FileProvider.getUriForFile(getContext(),
                getContext().getPackageName() + ".fileprovider", file);
            Intent send = new Intent(Intent.ACTION_SEND).setType("application/json")
                .putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            getActivity().startActivity(Intent.createChooser(send, "Share private backup"));
            call.resolve();
        } catch (Exception e) {
            call.reject("Backup unavailable");
        }
    }

    @ActivityCallback private void saveBackup(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Intent data = result.getData();
        Uri uri = data == null ? null : data.getData();
        if (result.getResultCode() != Activity.RESULT_OK || uri == null) {
            JSObject status = new JSObject();
            status.put("cancelled", true);
            call.resolve(status);
            return;
        }
        if (!"content".equals(uri.getScheme())) {
            call.reject("Invalid destination");
            return;
        }
        execute(() -> {
            try (OutputStream stream = getContext().getContentResolver().openOutputStream(uri, "wt")) {
                stream.write(call.getString("json").getBytes(StandardCharsets.UTF_8));
            } catch (Exception e) {
                call.reject("Save failed");
                return;
            }
            call.resolve();
        });
    }
}
