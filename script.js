
// ---------- BACKGROUND GRID ----------
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w,h,pts=[],mouse={x:-1e9,y:-1e9};

function resize(){
  w=canvas.width=innerWidth;
  h=canvas.height=innerHeight;
  pts=[];
  const g=Math.max(50,Math.min(w,h)/22);
  for(let x=0;x<w;x+=g){
    for(let y=0;y<h;y+=g){
      pts.push({x,y});
    }
  }
}
addEventListener('resize',resize);
addEventListener('mousemove',e=>mouse={x:e.clientX,y:e.clientY});
resize();

(function loop(){
  ctx.clearRect(0,0,w,h);
  for(const p of pts){
    const d=Math.hypot(p.x-mouse.x,p.y-mouse.y);
    ctx.fillStyle=`rgba(120,160,255,${Math.max(0.05,0.15-d/800)})`;
    ctx.fillRect(p.x,p.y,2,2);
    if(d<160){
      ctx.strokeStyle=`rgba(255,255,255,${0.2-d/800})`;
      ctx.beginPath();
      ctx.moveTo(p.x,p.y);
      ctx.lineTo(mouse.x,mouse.y);
      ctx.stroke();
    }
  }
  requestAnimationFrame(loop);
})();

// ---------- ROBLOX ICON STREAM ----------
// Keywords roughly matching the games you listed
const queries = [
  "Bomb Chip","Rage Bait","Ay Mi Gatito","Craft a Brainrot","Fate Trigger",
  "Death Train","Speed Bike Escape","Escape Tsunami","Fast Fredbear",
  "Break a Lucky Block","MY WATERPARK","Aura Edit","Arise Ragnarok",
  "Lying Challenge","Red VS Blue Tycoon","Santa Security","Bakso Malang",
  "Be Santa","Anime Fighting Simulator","OVERKILL","Zombie RNG"
];

const track = document.getElementById('marquee-track');

async function searchGame(q){
  const url = `https://games.roblox.com/v1/games/list?model.keyword=${encodeURIComponent(q)}&maxRows=1`;
  const res = await fetch(url);
  const json = await res.json();
  return json.games && json.games[0];
}

async function addIcon(game){
  if(!game) return;
  const icon = document.createElement('a');
  icon.className='game-icon';
  icon.href=`https://www.roblox.com/games/${game.placeId}`;
  icon.target='_blank';

  const img=document.createElement('img');
  img.src=`https://www.roblox.com/asset-thumbnail/image?assetId=${game.placeId}&width=420&height=420&format=png`;
  icon.appendChild(img);

  // hover tilt
  icon.addEventListener('mousemove',e=>{
    const r=icon.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    icon.style.transform=`perspective(600px) rotateY(${x*18}deg) rotateX(${-y*18}deg)`;
  });
  icon.addEventListener('mouseleave',()=>icon.style.transform='');

  track.appendChild(icon);
}

(async()=>{
  for(const q of queries){
    try{
      const g = await searchGame(q);
      await addIcon(g);
      await addIcon(g); // duplicate so marquee loops seamlessly
    }catch(e){}
  }
})();
