const params=new URLSearchParams(location.search);
const set=(id,value)=>{if(value)document.getElementById(id).textContent=value};
set('heroName',params.get('to')||'betuuu');
set('senderName',params.get('from')||'Om');
set('noteText',params.get('note'));
document.getElementById('share').addEventListener('click',async()=>{
  const data={title:'A little something for Vriddhi ♡',text:'I made a little birthday surprise for you, betuuu ♡',url:location.href};
  try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(location.href);document.getElementById('share').textContent='Link copied ♡'}}catch(e){if(e.name!=='AbortError')document.getElementById('share').textContent='Copy the page link to share ♡'}
});
function tick(){
  const now=new Date(),year=now.getFullYear();let target=new Date(year,11,30,0,0,0);
  if(now>target)target=new Date(year+1,11,30,0,0,0);
  const diff=Math.max(0,target-now),day=86400000,hour=3600000,minute=60000;
  document.getElementById('days').textContent=Math.floor(diff/day);
  document.getElementById('hours').textContent=String(Math.floor(diff%day/hour)).padStart(2,'0');
  document.getElementById('minutes').textContent=String(Math.floor(diff%hour/minute)).padStart(2,'0');
  document.getElementById('seconds').textContent=String(Math.floor(diff%minute/1000)).padStart(2,'0');
  document.getElementById('countNote').textContent=diff===0?'Happy birthday, meri jaan ♡':'Counting down to your very special day, betuuu';
}
tick();setInterval(tick,1000);
const wishes=['Betuuu, may this year bring you all the sweetness your heart deserves. ♡','Meri jaan, your laugh is my favorite sound. Here is to a year full of it. ✨','Mera bachha, I hope all your prettiest wishes come true. 🌷','My favorite plan is celebrating you, Vriddhi. Let the countdown begin! 🎂'];
document.getElementById('wishButton').addEventListener('click',()=>{document.getElementById('wishResult').textContent=wishes[Math.floor(Math.random()*wishes.length)];document.getElementById('wishButton').textContent='One more little wish? ♡'});
