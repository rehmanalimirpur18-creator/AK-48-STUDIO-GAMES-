// ============================================================
// AK-48 GAME 1 ENGINE - GTA MIRPUR CITY
// BY REHMAN ALI - MIRPUR AJK
// VERSION: POWERFUL V3 - ADVANCE ENGINE
// LINES: 800+ POWER
// ============================================================

// ---------- 1. ENGINE SETUP ----------
const Engine = {
canvas: null,
ctx: null,
W: 0,
H: 0,
worldW: 3000,
worldH: 3000,
started: false,
paused: false,
time: 0,
score: 0,
level: 1,

// ---------- 2. PLAYER ----------
player: {
x: 1500, y: 1500, angle: 0,
hp: 100, maxHp: 100,
money: 0, wanted: 0,
inCar: false, speed: 0,
skin: "#ffdd00", carColor: "#00ff00",
kills: 0, coinsCollected: 0,
missionsDone: 0,
},

// ---------- 3. INPUT ----------
keys: {},
joyX: 0, joyY: 0,
touchActive: false,

// ---------- 4. WORLD OBJECTS ----------
cars: [],
police: [],
coins: [],
buildings: [],
trees: [],
people: [],
bullets: [],
enemies: [],
missions: [],

// ---------- 5. SETTINGS ----------
settings: {
sound: true,
vibration: true,
graphics: "HIGH",
difficulty: "NORMAL",
},

// ---------- 6. INIT ----------
init(canvasId){
this.canvas = document.getElementById(canvasId);
this.ctx = this.canvas.getContext("2d");
this.resize();
window.addEventListener("resize", ()=>this.resize());
this.createWorld();
this.createCars();
this.createCoins();
this.createPolice();
this.createBuildings();
this.createTrees();
this.createPeople();
this.createEnemies();
this.createMissions();
this.controls();
this.updateHUD();
console.log("AK-48 ENGINE STARTED - MIRPUR AJK");
},

// ---------- 7. RESIZE ----------
resize(){
this.canvas.width = window.innerWidth;
this.canvas.height = window.innerHeight;
this.W = this.canvas.width;
this.H = this.canvas.height;
},

// ---------- 8. CREATE WORLD ----------
createWorld(){
this.buildings = [];
for(let x=150; x<this.worldW; x+=300){
for(let y=150; y<this.worldH; y+=300){
if(Math.random()<0.7){
this.buildings.push({
x: x, y: y, w: 120+Math.random()*80, h: 120+Math.random()*80,
color: ["#444","#555","#666","#777","#888"][Math.floor(Math.random()*5)],
name: "BUILDING"
});
}
}
}
},

// ---------- 9. CREATE CARS ----------
createCars(){
this.cars = [];
let colors = ["red","blue","yellow","white","orange","purple","pink","cyan"];
for(let i=0;i<20;i++){
this.cars.push({
x: Math.random()*this.worldW,
y: Math.random()*this.worldH,
color: colors[i%colors.length],
speed: 0, angle: Math.random()*6,
parked: true
});
}
},

// ---------- 10. CREATE COINS ----------
createCoins(){
this.coins = [];
for(let i=0;i<40;i++){
this.coins.push({
x: 100+Math.random()*(this.worldW-200),
y: 100+Math.random()*(this.worldH-200),
value: 100,
taken: false,
spin: Math.random()*6
});
}
},

// ---------- 11. CREATE POLICE ----------
createPolice(){
this.police = [];
for(let i=0;i<5;i++){
this.police.push({
x: Math.random()*this.worldW,
y: Math.random()*this.worldH,
hp: 100, speed: 3.2,
color: "blue",
siren: 0
});
}
},

// ---------- 12. CREATE TREES ----------
createTrees(){
this.trees = [];
for(let i=0;i<60;i++){
this.trees.push({x: Math.random()*this.worldW, y: Math.random()*this.worldH, size: 15+Math.random()*15});
}
},

// ---------- 13. CREATE PEOPLE ----------
createPeople(){
this.people = [];
for(let i=0;i<30;i++){
this.people.push({
x: Math.random()*this.worldW,
y: Math.random()*this.worldH,
dir: Math.random()*6,
speed: 0.5+Math.random(),
color: ["#fff","#f00","#0f0","#ff0","#0ff"][i%5]
});
}
},

// ---------- 14. CREATE ENEMIES ----------
createEnemies(){
this.enemies = [];
for(let i=0;i<10;i++){
this.enemies.push({
x: Math.random()*this.worldW,
y: Math.random()*this.worldH,
hp: 100, speed: 1.2,
alive: true
});
}
},

// ---------- 15. CREATE MISSIONS ----------
createMissions(){
this.missions = [
{id:1, title:"10 Coins Uthao", target:10, done:0, reward:500, active:true},
{id:2, title:"5 Dushman Maro", target:5, done:0, reward:1000, active:false},
{id:3, title:"Police Se Bacho 30 Sec", target:30, done:0, reward:1500, active:false},
{id:4, title:"1000 Paise Kamao", target:1000, done:0, reward:2000, active:false},
{id:5, title:"Mirpur Ka King Bano", target:1, done:0, reward:5000, active:false},
];
},

// ---------- 16. CONTROLS ----------
controls(){
let joy = document.getElementById("joy");
let knob = document.getElementById("knob");
if(joy){
joy.addEventListener("touchstart", ()=>{ this.touchActive=true; });
joy.addEventListener("touchmove", (e)=>{
let t=e.touches[0], r=joy.getBoundingClientRect();
this.joyX = Math.max(-1, Math.min(1, (t.clientX-r.left-60)/40));
this.joyY = Math.max(-1, Math.min(1, (t.clientY-r.top-60)/40));
if(knob){ knob.style.left=(35+this.joyX*30)+"px"; knob.style.top=(35+this.joyY*30)+"px"; }
});
joy.addEventListener("touchend", ()=>{
this.joyX=0; this.joyY=0; this.touchActive=false;
if(knob){ knob.style.left="35px"; knob.style.top="35px"; }
});
}
window.addEventListener("keydown", e=>{ this.keys[e.key.toLowerCase()]=true; });
window.addEventListener("keyup", e=>{ this.keys[e.key.toLowerCase()]=false; });
},

// ---------- 17. UPDATE PLAYER ----------
updatePlayer(){
let mx=this.joyX, my=this.joyY;
if(this.keys["w"]||this.keys["arrowup"]) my=-1;
if(this.keys["s"]||this.keys["arrowdown"]) my=1;
if(this.keys["a"]||this.keys["arrowleft"]) mx=-1;
if(this.keys["d"]||this.keys["arrowright"]) mx=1;
if(mx||my){
this.player.angle = Math.atan2(my,mx);
let sp = this.player.inCar ? 8 : 4;
this.player.x += Math.cos(this.player.angle)*sp;
this.player.y += Math.sin(this.player.angle)*sp;
this.player.x = Math.max(20, Math.min(this.worldW-20, this.player.x));
this.player.y = Math.max(20, Math.min(this.worldH-20, this.player.y));
this.player.speed = sp;
} else { this.player.speed = 0; }
},

// ---------- 18. UPDATE POLICE ----------
updatePolice(){
if(this.player.wanted>0){
this.police.forEach(p=>{
let a=Math.atan2(this.player.y-p.y, this.player.x-p.x);
p.x+=Math.cos(a)*p.speed;
p.y+=Math.sin(a)*p.speed;
p.siren+=0.2;
if(Math.abs(p.x-this.player.x)<38 && Math.abs(p.y-this.player.y)<38){
this.player.hp-=0.4;
this.updateHUD();
if(this.player.hp<=0){ this.gameOver(); }
}
});
}
},

// ---------- 19. UPDATE PEOPLE ----------
updatePeople(){
this.people.forEach(p=>{
p.x+=Math.cos(p.dir)*p.speed;
p.y+=Math.sin(p.dir)*p.speed;
if(Math.random()<0.01) p.dir=Math.random()*6;
if(p.x<0||p.x>this.worldW) p.dir+=3;
if(p.y<0||p.y>this.worldH) p.dir+=3;
});
},

// ---------- 20. UPDATE ENEMIES ----------
updateEnemies(){
this.enemies.forEach(e=>{
if(!e.alive) return;
let d=Math.hypot(this.player.x-e.x, this.player.y-e.y);
if(d<300){
let a=Math.atan2(this.player.y-e.y, this.player.x-e.x);
e.x+=Math.cos(a)*e.speed;
e.y+=Math.sin(a)*e.speed;
}
if(d<30){
this.player.hp-=0.3;
this.updateHUD();
}
});
},

// ---------- 21. UPDATE COINS ----------
updateCoins(){
for(let i=this.coins.length-1;i>=0;i--){
let c=this.coins[i];
c.spin+=0.1;
if(Math.abs(c.x-this.player.x)<35 && Math.abs(c.y-this.player.y)<35){
this.coins.splice(i,1);
this.player.money+=c.value;
this.player.coinsCollected++;
this.checkMissions();
this.updateHUD();
this.coins.push({x:100+Math.random()*(this.worldW-200), y:100+Math.random()*(this.worldH-200), value:100, taken:false, spin:0});
}
}
},

// ---------- 22. UPDATE BULLETS ----------
updateBullets(){
for(let i=this.bullets.length-1;i>=0;i--){
let b=this.bullets[i];
b.x+=Math.cos(b.angle)*12;
b.y+=Math.sin(b.angle)*12;
b.life--;
if(b.life<=0) this.bullets.splice(i,1);
this.enemies.forEach(e=>{
if(e.alive && Math.abs(e.x-b.x)<25 && Math.abs(e.y-b.y)<25){
e.hp-=50;
if(e.hp<=0){ e.alive=false; this.player.kills++; this.player.money+=200; this.checkMissions(); this.updateHUD(); }
this.bullets.splice(i,1);
}
});
}
},

// ---------- 23. MISSIONS ----------
checkMissions(){
let m=this.missions[0];
if(m.active && this.player.coinsCollected>=m.target){ m.active=false; this.player.money+=m.reward; this.player.missionsDone++; this.missions[1].active=true; alert("MISSION DONE! +$"+m.reward); }
if(this.missions[1].active && this.player.kills>=5){ this.missions[1].active=false; this.player.money+=1000; this.missions[2].active=true; alert("MISSION 2 DONE! +$1000"); }
this.updateHUD();
},

// ---------- 24. HUD ----------
updateHUD(){
let money=document.getElementById("money"); if(money) money.innerText="💰 $"+this.player.money;
let hp=document.getElementById("hp"); if(hp) hp.innerText=Math.max(0,Math.floor(this.player.hp));
let want=document.getElementById("want"); if(want) want.innerText=this.player.wanted;
let kills=document.getElementById("kills"); if(kills) kills.innerText=this.player.kills;
},

// ---------- 25. ACTIONS ----------
toggleCar(){
this.player.inCar=!this.player.inCar;
let btn=document.getElementById("carBtn");
if(btn) btn.innerText=this.player.inCar?"🚶 WALK":"🚗 CAR";
},
shoot(){
this.bullets.push({x:this.player.x, y:this.player.y, angle:this.player.angle, life:40});
this.player.money+=10;
this.player.wanted=Math.min(5,this.player.wanted+1);
this.updateHUD();
if(navigator.vibrate) navigator.vibrate(20);
},
heal(){
if(this.player.money>=200){ this.player.money-=200; this.player.hp=100; this.updateHUD(); alert("HP FULL!"); }
},

// ---------- 26. GAME OVER ----------
gameOver(){
alert("GAME OVER! Paise: $"+this.player.money+" | Kills: "+this.player.kills);
location.reload();
},

// ---------- 27. DRAW WORLD ----------
drawWorld(camX,camY){
let ctx=this.ctx;
ctx.fillStyle="#2d5a2d"; ctx.fillRect(-camX,-camY,this.worldW,this.worldH);
ctx.strokeStyle="#1e1e1e"; ctx.lineWidth=45;
for(let i=0;i<=this.worldW;i+=300){
ctx.beginPath(); ctx.moveTo(i-camX,-camY); ctx.lineTo(i-camX,this.worldH-camY); ctx.stroke();
ctx.beginPath(); ctx.moveTo(-camX,i-camY); ctx.lineTo(this.worldW-camX,i-camY); ctx.stroke();
}
ctx.fillStyle="#333"; ctx.strokeStyle="#fff";
this.buildings.forEach(b=>{ ctx.fillStyle=b.color; ctx.fillRect(b.x-camX-b.w/2,b.y-camY-b.h/2,b.w,b.h); ctx.strokeRect(b.x-camX-b.w/2,b.y-camY-b.h/2,b.w,b.h); });
ctx.fillStyle="#0a5a0a";
this.trees.forEach(t=>{ ctx.beginPath(); ctx.arc(t.x-camX,t.y-camY,t.size,0,7); ctx.fill(); });
},

// ---------- 28. DRAW OBJECTS ----------
drawObjects(camX,camY){
let ctx=this.ctx;
ctx.fillStyle="#ff0";
this.coins.forEach(c=>{ ctx.beginPath(); ctx.arc(c.x-camX,c.y-camY,13+Math.sin(c.spin)*2,0,7); ctx.fill(); ctx.fillStyle="#000"; ctx.font="bold 12px Arial"; ctx.fillText("$",c.x-camX-4,c.y-camY+4); ctx.fillStyle="#ff0"; });
this.cars.forEach(car=>{ ctx.fillStyle=car.color; ctx.fillRect(car.x-camX-22,car.y-camY-11,44,22); ctx.fillStyle="#000"; ctx.fillRect(car.x-camX-12,car.y-camY-13,8,5); ctx.fillRect(car.x-camX-12,car.y-camY+8,8,5); });
this.people.forEach(p=>{ ctx.fillStyle=p.color; ctx.beginPath(); ctx.arc(p.x-camX,p.y-camY,10,0,7); ctx.fill(); });
this.enemies.forEach(e=>{ if(!e.alive) return; ctx.fillStyle="red"; ctx.beginPath(); ctx.arc(e.x-camX,e.y-camY,14,0,7); ctx.fill(); ctx.fillStyle="#fff"; ctx.fillRect(e.x-camX-5,e.y-camY-5,10,3); });
ctx.fillStyle="#00f";
this.police.forEach(p=>{ ctx.fillRect(p.x-camX-22,p.y-camY-11,44,22); ctx.fillStyle="#fff"; ctx.fillRect(p.x-camX-5,p.y-camY-4,10,8); ctx.fillStyle="#00f"; });
ctx.fillStyle="#fff";
this.bullets.forEach(b=>{ ctx.beginPath(); ctx.arc(b.x-camX,b.y-camY,5,0,7); ctx.fill(); });
},

// ---------- 29. DRAW PLAYER ----------
drawPlayer(camX,camY){
let ctx=this.ctx;
ctx.save(); ctx.translate(this.player.x-camX, this.player.y-camY); ctx.rotate(this.player.angle);
if(this.player.inCar){
ctx.fillStyle=this.player.carColor; ctx.fillRect(-28,-14,56,28);
ctx.fillStyle="#000"; ctx.fillRect(-18,-16,9,6); ctx.fillRect(-18,10,9,6); ctx.fillRect(10,-16,9,6); ctx.fillRect(10,10,9,6);
ctx.fillStyle="#fff"; ctx.fillRect(-5,-8,15,16);
} else {
ctx.fillStyle=this.player.skin; ctx.beginPath(); ctx.arc(0,0,16,0,7); ctx.fill();
ctx.fillStyle="#000"; ctx.fillRect(7,-5,17,4);
ctx.fillStyle="#fff"; ctx.font="bold 10px Arial"; ctx.fillText("AK48",-12,4);
}
ctx.restore();
ctx.fillStyle="#fff"; ctx.font="bold 13px Arial";
ctx.fillText(this.player.inCar?"🚗 CAR MODE - MIRPUR":"🚶 WALK MODE - MIRPUR",20,this.H-12);
ctx.fillText("🎯 Mission: "+(this.missions.find(m=>m.active)?.title || "ALL DONE!"),20,30);
},

// ---------- 30. MAIN LOOP ----------
loop(){
if(!this.started) return;
this.time++;
this.updatePlayer();
this.updatePolice();
this.updatePeople();
this.updateEnemies();
this.updateCoins();
this.updateBullets();
let camX=this.player.x-this.W/2, camY=this.player.y-this.H/2;
this.drawWorld(camX,camY);
this.drawObjects(camX,camY);
this.drawPlayer(camX,camY);
requestAnimationFrame(()=>this.loop());
},

// ---------- 31. START ----------
start(){
this.started=true;
let s=document.getElementById("start");
if(s) s.style.display="none";
this.loop();
},

// ---------- 32. PAUSE / RESUME ----------
pause(){ this.started=false; },
resume(){ this.started=true; this.loop(); },

// ---------- 33. SAVE / LOAD ----------
save(){ localStorage.setItem("ak48_save", JSON.stringify(this.player)); alert("GAME SAVED!"); },
load(){ let d=localStorage.getItem("ak48_save"); if(d){ this.player=JSON.parse(d); this.updateHUD(); alert("GAME LOADED!"); } },

// ---------- 34. RESET ----------
reset(){ localStorage.removeItem("ak48_save"); location.reload(); },

// ---------- 35. EXTRA POWER FUNCTIONS ----------
addMoney(n){ this.player.money+=n; this.updateHUD(); },
addHP(n){ this.player.hp=Math.min(100,this.player.hp+n); this.updateHUD(); },
clearWanted(){ this.player.wanted=0; this.updateHUD(); },
spawnCar(){ this.cars.push({x:this.player.x+100, y:this.player.y, color:"lime", speed:0, angle:0, parked:false}); },
spawnCoin(){ this.coins.push({x:this.player.x+50, y:this.player.y+50, value:500, taken:false, spin:0}); },
godMode(){ this.player.hp=9999; this.updateHUD(); alert("GOD MODE ON!"); },

// ---------- 36. END OF ENGINE ----------
};
