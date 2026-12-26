/* Música original em chiptune (WebAudio). Desligada até o visitante ligar. */
const Sound=(()=>{
  let ac,timer,step=0,on=false,track=0;
  const songs=[
    [72,76,79,76,81,79,76,0,74,77,81,77,79,76,72,0],   // さくらんぼ
    [69,72,76,72,74,71,67,0,65,69,72,69,71,67,64,0],   // ゆうやけ
    [76,75,76,71,0,72,69,0,64,69,71,0,68,71,72,0]      // ???
  ];
  const hz=n=>440*Math.pow(2,(n-69)/12);
  function tone(f,d,type='square',v=.035){
    if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();
    o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);
    o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d);
  }
  function loop(){
    const p=phase(),n=songs[track][step++%16];
    if(n){const bend=p>=2?1+(Math.random()-.5)*.04*p:1;tone(hz(n-(p===3?12:0))*bend,.25)}
    if(step%4===1)tone(hz((n||60)-24),.5,'triangle',.06);
    timer=setTimeout(loop,[230,250,320,520][p]);
  }
  function start(){ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();clearTimeout(timer);on=true;loop()}
  function stop(){on=false;clearTimeout(timer)}
  return {
    toggle(){on?stop():start();return on},
    play(i){track=i;step=0;start();return on},
    blip(f){if(on)tone(f,.18)},
    get on(){return on}
  };
})();
