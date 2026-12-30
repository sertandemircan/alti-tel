package com.sertandemircan.altitel;

import android.Manifest;
import android.content.Intent;
import android.net.Uri;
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
    private ValueCallback<Uri[]> picker;
    @Override protected void onActivityResult(int code,int result,Intent data){
        super.onActivityResult(code,result,data);
        if(code!=43 || picker==null)return;
        ValueCallback<Uri[]> callback=picker;
        picker=null;
        List<Uri> files=new ArrayList<>();
        if(result==RESULT_OK && data!=null){
            android.content.ClipData clip=data.getClipData();
            for(int i=0;i<(clip==null?1:clip.getItemCount());i++){
                Uri uri=clip==null?data.getData():clip.getItemAt(i).getUri();
                if(uri!=null && "content".equals(uri.getScheme()) && checkUriPermission(uri,
                    android.os.Process.myPid(),android.os.Process.myUid(),Intent.FLAG_GRANT_READ_URI_PERMISSION)==PackageManager.PERMISSION_GRANTED)files.add(uri);
            }
        }
        callback.onReceiveValue(files.isEmpty()?null:files.toArray(new Uri[0]));
    }
    private PermissionRequest pending;
    private boolean foreground;
    private static final Map<String,String> types = Map.ofEntries(
        Map.entry("band.js","application/javascript"),
        Map.entry("tabs.html","text/html"),
        Map.entry("pdf.min.mjs","application/javascript"),
        Map.entry("pdf.worker.min.mjs","application/javascript"),
        Map.entry("PDFJS-LICENSE.txt","text/plain"),
        Map.entry("index.html","text/html"),
        Map.entry("pitch.js","application/javascript"),
        Map.entry("logo.svg","image/svg+xml"),
        Map.entry("small.png","image/png"),
        Map.entry("privacy.html","text/html"),
        Map.entry("sample-loader.js","application/javascript"),
        Map.entry("ios-audio.js","application/javascript"));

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
                return !r.getUrl().toString().split("#")[0].equals(ORIGIN+"/tabs.html") && !r.getUrl().toString().equals(ORIGIN+"/index.html") &&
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
            @Override public boolean onShowFileChooser(WebView v,ValueCallback<Uri[]> cb,FileChooserParams params){
                if(!foreground || picker!=null || !(ORIGIN+"/tabs.html").equals(v.getUrl().split("#")[0]))return false;
                picker=cb;
                boolean audio=Arrays.asList(params.getAcceptTypes()).contains("audio/*");
                Intent intent=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType(audio?"audio/*":"application/pdf").putExtra(Intent.EXTRA_ALLOW_MULTIPLE,params.getMode()==FileChooserParams.MODE_OPEN_MULTIPLE);
                try{startActivityForResult(intent,43);}
                catch(android.content.ActivityNotFoundException e){picker=null;cb.onReceiveValue(null);}
                return true;
            }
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
