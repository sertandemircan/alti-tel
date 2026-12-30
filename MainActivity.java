package com.sertandemircan.altitel;

import android.Manifest;
import android.app.Activity;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.view.WindowInsets;
import android.webkit.*;
import java.io.*;
import java.util.*;

public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String ORIGIN = "https://" + HOST;
    private static final String AUDIO = PermissionRequest.RESOURCE_AUDIO_CAPTURE;
    private WebView view;
    private PermissionRequest pending;
    private boolean foreground;
    private static final Map<String,String> types = Map.of(
        "index.html","text/html","pitch.js","application/javascript",
        "logo.svg","image/svg+xml","small.png","image/png","privacy.html","text/html");

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        view = new WebView(this);
        view.setBackgroundColor(0xff101213);
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            view.setOnApplyWindowInsetsListener((v,insets) -> {
                android.graphics.Insets p = insets.getInsets(WindowInsets.Type.systemBars() |
                    WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(p.left,p.top,p.right,p.bottom);
                return insets;
            });
        }
        setContentView(view);
        WebSettings settings = view.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setBlockNetworkLoads(true);
        view.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return !r.getUrl().toString().equals(ORIGIN+"/index.html") &&
                    !r.getUrl().toString().equals(ORIGIN+"/privacy.html");
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                String path = r.getUrl().getPath();
                if (path != null && path.startsWith("/") && r.getUrl().toString().equals(ORIGIN+path)) {
                    String file = path.substring(1);
                    if (types.containsKey(file)) {
                        try {
                            return new WebResourceResponse(types.get(file),file.endsWith(".png") ? null : "UTF-8",
                                getAssets().open(file));
                        } catch (IOException ignored) {}
                    }
                }
                return new WebResourceResponse("text/plain","UTF-8",404,"Not found",
                    Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));
            }
        });
        view.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest r) {
                if (!foreground || pending != null || !ORIGIN.equals(r.getOrigin().getScheme()+"://"+r.getOrigin().getAuthority()) ||
                    !Arrays.asList(r.getResources()).contains(AUDIO)) { r.deny(); return; }
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO)==PackageManager.PERMISSION_GRANTED) {
                    r.grant(new String[]{AUDIO});
                } else {
                    pending = r;
                    requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO},42);
                }
            }
            @Override public void onPermissionRequestCanceled(PermissionRequest r) {
                if (pending==r) pending=null;
            }
        });
        view.loadUrl(ORIGIN+"/index.html");
    }
    @Override public void onRequestPermissionsResult(int id,String[] names,int[] results) {
        super.onRequestPermissionsResult(id,names,results);
        if(id==42 && pending!=null) {
            PermissionRequest r=pending;
            pending=null;
            if(foreground && results.length==1 && results[0]==PackageManager.PERMISSION_GRANTED)
                r.grant(new String[]{AUDIO});
            else r.deny();
        }
    }
    @Override protected void onStart(){super.onStart();foreground=true;view.onResume();}
    @Override protected void onStop(){
        foreground=false;
        if(pending!=null){pending.deny(); pending=null;}
        view.evaluateJavascript("window.stopStudio && window.stopStudio()",null);
        view.onPause();
        super.onStop();
    }
    @Override protected void onDestroy(){view.destroy();super.onDestroy();}
}
