// Original 16-bar lullaby. Schedule against the audio clock, independent of animation.
let musicClock,step=0,nextBeat=0;
const tune=[
 [76,0,79,81,79,0],[74,0,71,0,0,0],[72,76,79,0,76,0],[74,0,0,0,67,0],
 [69,0,72,76,74,0],[71,0,67,0,0,0],[69,72,74,0,71,0],[72,0,0,0,0,0],
 [79,0,81,0,84,0],[83,0,79,0,74,0],[76,0,81,79,76,0],[74,0,0,0,0,0],
 [72,0,69,0,72,74],[76,0,79,0,76,0],[74,0,71,0,67,0],[72,0,0,0,0,0]];
const chords=[[48,55,64],[47,55,62],[45,52,60],[43,50,59],[41,48,57],[40,48,55],[43,50,59],[48,55,64],[48,55,64],[47,55,62],[45,52,60],[43,50,59],[41,48,57],[40,48,55],[43,50,59],[48,55,64]];
function bell(note,t,v,len){
 const hz=440*2**((note-69)/12);
 for(const [harm,gain,decay] of [[1,1,1],[2,.20,.55],[3,.063,.25]]){
 const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=hz*harm;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain*v,t+.039);g.gain.exponentialRampToValueAtTime(.00001,t+len*decay);
 o.connect(g).connect(audio.destination);o.start(t);o.stop(t+len*decay+.03)
 }
}
function startMusic(){
 if(musicClock)return;
 nextBeat=audio.currentTime+.24;
 function schedule(){
 if(document.hidden||muted||audio.state!=='running')return;
 if(nextBeat<audio.currentTime)nextBeat=audio.currentTime+.05;
 while(nextBeat<audio.currentTime+.45){
 const bar=Math.floor(step/6)%16,k=step%6,n=tune[bar][k];
 if(n)bell(n,nextBeat,.027,1.68);
 if(k%2===0)bell(chords[bar][k/2],nextBeat,k?.013:.019,k?1.6:2.45);
 nextBeat+=.385;step=(step+1)%96;
 }}
 schedule();musicClock=setInterval(schedule,120)
}
