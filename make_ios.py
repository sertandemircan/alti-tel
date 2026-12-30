"""Generate an Xcode project from the repository's native source files."""
import json, pathlib, subprocess
P = pathlib.Path
project=P('AltiTel.xcodeproj')
project.mkdir(exist_ok=True)
assets=P('Native.xcassets')
icons=assets/'AppIcon.appiconset'
icons.mkdir(exist_ok=True,parents=True)
info={'version':1,'author':'xcode'}
(assets/'Contents.json').write_text(json.dumps({'info':info}))
(icons/'Contents.json').write_text(json.dumps({'info':info,'images':[dict(idiom='universal',platform='ios',size='1024x1024',filename='Icon.png')]}))
subprocess.run(['sips','-z','1024','1024','icon.png','--out',str(icons/'Icon.png')],check=True)
objects={}
def ref(n): return f'{n:024X}'
def obj(n,kind,**props):
    objects[ref(n)]=dict(isa=kind,**props)
    return ref(n)
files=[]
for n,name in enumerate(['AltiTel.swift','SoundEngine.swift','Pitch.swift','Native.xcassets'],20):
    files.append(obj(n,'PBXFileReference',lastKnownFileType='folder.assetcatalog' if n==23 else 'sourcecode.swift',path=name,sourceTree='<group>'))
    obj(n+10,'PBXBuildFile',fileRef=ref(n))
app=obj(4,'PBXFileReference',explicitFileType='wrapper.application',path='AltiTel.app',sourceTree='BUILT_PRODUCTS_DIR')
obj(2,'PBXGroup',children=files+[ref(3)],sourceTree='<group>')
obj(3,'PBXGroup',children=[app],name='Products',sourceTree='<group>')
for n,kind,items in [(5,'Sources',[30,31,32]),(6,'Resources',[33]),(7,'Frameworks',[])]:
    obj(n,'PBX'+kind+'BuildPhase',buildActionMask=2147483647,files=[ref(i) for i in items],runOnlyForDeploymentPostprocessing=0)
for n,config in enumerate(['Debug','Release']):
    obj(10+n,'XCBuildConfiguration',name=config,buildSettings=dict(SDKROOT='iphoneos',IPHONEOS_DEPLOYMENT_TARGET='17.0',SWIFT_VERSION='5.0',SWIFT_OPTIMIZATION_LEVEL='-O',CLANG_ENABLE_MODULES='YES'))
    obj(12+n,'XCBuildConfiguration',name=config,buildSettings=dict(PRODUCT_NAME='AltiTel',PRODUCT_BUNDLE_IDENTIFIER='com.sertandemircan.altitel',TARGETED_DEVICE_FAMILY='1',CODE_SIGN_STYLE='Automatic',GENERATE_INFOPLIST_FILE='YES',MARKETING_VERSION='1.0',CURRENT_PROJECT_VERSION='1',ASSETCATALOG_COMPILER_APPICON_NAME='AppIcon',INFOPLIST_KEY_CFBundleDisplayName='Altı Tel',INFOPLIST_KEY_NSMicrophoneUsageDescription='Tek tel sesini cihazda analiz ederek akort ölçümü yapar. Audio stays on this device.',INFOPLIST_KEY_UILaunchScreen_Generation='YES',INFOPLIST_KEY_UIApplicationSceneManifest_Generation='YES',INFOPLIST_KEY_UISupportedInterfaceOrientations='UIInterfaceOrientationPortrait'))
for n in [10,12]:
    obj(n+4,'XCConfigurationList',buildConfigurations=[ref(n),ref(n+1)],defaultConfigurationName='Release',defaultConfigurationIsVisible=0)
obj(8,'PBXNativeTarget',name='AltiTel',productName='AltiTel',productReference=app,productType='com.apple.product-type.application',buildConfigurationList=ref(16),buildPhases=[ref(5),ref(7),ref(6)],buildRules=[],dependencies=[])
obj(1,'PBXProject',attributes={'LastUpgradeCheck':'1520'},buildConfigurationList=ref(14),compatibilityVersion='Xcode 14.0',developmentRegion='en',knownRegions=['en','tr','Base'],mainGroup=ref(2),productRefGroup=ref(3),projectDirPath='',projectRoot='',targets=[ref(8)])
def encode(x):
    if isinstance(x,dict):return '{\n'+''.join(k+' = '+encode(v)+';\n' for k,v in x.items())+'}'
    if isinstance(x,list):return '('+''.join(encode(i)+',' for i in x)+')'
    return json.dumps(x,ensure_ascii=False)
(project/'project.pbxproj').write_text('// !$*UTF8*$!\n'+encode(dict(archiveVersion=1,classes={},objectVersion=56,objects=objects,rootObject=ref(1)))+'\n')
