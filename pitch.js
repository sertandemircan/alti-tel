// YIN difference function, fixed comparison window and parabolic interpolation.
function pitch(samples, rate) {
  if(!samples||!rate||!Number.isFinite(rate)||samples.length<32)return 0;
  const step=Math.max(1,Math.floor(rate/12000)), sr=rate/step;
  const maxLag=Math.ceil(sr/26), n=Math.floor(samples.length/step)-maxLag;
  if(n<maxLag)return 0;
  let power=0;
  for(let i=0;i<n;i++)power+=samples[i*step]**2;
  if(power/n<0.000004)return 0;
  const d=new Float32Array(maxLag+1);
  let total=0;
  for(let lag=1;lag<=maxLag;lag++){
    let sum=0;
    for(let j=0;j<n*step;j+=step)sum+=(samples[j]-samples[j+lag*step])**2;
    total+=sum;
    d[lag]=total?sum*lag/total:1;
    const k=lag-1;
    if(k>=Math.floor(sr/1100)&&d[k]<.14&&d[k]<d[k-1]&&d[k]<=d[lag]){
      const shift=.5*(d[k-1]-d[lag])/(d[k-1]+d[lag]-2*d[k]);
      // Refit the minimum at native sample resolution, without YIN normalization bias.
      const center=Math.round((k+shift)*step);
      // Wider local fit for low strings: adjacent samples differ very little near their minimum.
      const radius=Math.max(1,Math.round(center/256));
      if(center<radius+1||center+radius>=samples.length)return sr/(k+shift);
      function diff(lag){
        let err=0;
        for(let i=0;i<samples.length-center-radius;i+=step)err+=(samples[i]-samples[i+lag])**2;
        return err;
      }
      const left=diff(center-radius), mid=diff(center), right=diff(center+radius);
      const curvature=left-2*mid+right;
      return curvature>0?rate/(center+.5*radius*(left-right)/curvature):sr/(k+shift);
    }
  }
  return 0;
}
const banks=[
 [['Standart|Standard',40,45,50,55,59,64],['Drop D',38,45,50,55,59,64],['Mi bemol|E flat',39,44,49,54,58,63],['Re standart|D standard',38,43,48,53,57,62],['Drop C',36,43,48,53,57,62],['DADGAD',38,45,50,55,57,62],['Open G',38,43,50,55,59,62],['Open D',38,45,50,54,57,62],['Drop C♯',37,44,49,54,58,63],['7 tel|7 strings',35,40,45,50,55,59,64]],
 [['4 tel|4 strings',28,33,38,43],['5 tel|5 strings',23,28,33,38,43],['Drop D',26,33,38,43]],
 [['High G',67,60,64,69],['Low G',55,60,64,69],['Bariton|Baritone',50,55,59,64]],
 [['Kısa sap|Short neck',57,55,62],['Kara düzen|Long neck',55,50,57]],
 [['12 nota|12 notes']]
];
const hzOf=(m,a)=>a*2**((m-69)/12);
const toMidi=(hz,a)=>69+12*Math.log2(hz/a);
const nearest=(m,notes)=>notes.length?notes.reduce((x,y)=>Math.abs(x-m)<=Math.abs(y-m)?x:y):Math.round(m);
if(typeof module!=='undefined')module.exports={pitch,banks,hzOf,toMidi,nearest};
