const canvas=document.getElementById('scene'),ctx=canvas.getContext('2d');
const statusEl=document.getElementById('status'),countEl=document.getElementById('count');
let markers=[];try{markers=JSON.parse(localStorage.getItem('idrop-markers')||'[]');}catch(e){markers=[];}
let tiltX=0,tiltY=0;
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;}
addEventListener('resize',resize);resize();
function save(){localStorage.setItem('idrop-markers',JSON.stringify(markers));countEl.textContent='Markers: '+markers.length;}
function drop(x,y){markers.push({x:x/innerWidth,y:y/innerHeight,t:Date.now()});save();statusEl.textContent='Marker dropped at '+Math.round(x)+', '+Math.round(y)+'.';}
document.getElementById('drop').onclick=()=>drop(innerWidth/2+(Math.random()*120-60),innerHeight/2+(Math.random()*120-60));
canvas.addEventListener('pointerdown',e=>drop(e.clientX,e.clientY));
document.getElementById('clear').onclick=()=>{markers=[];save();statusEl.textContent='Markers cleared.';};
document.getElementById('camera').onclick=async()=>{try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});document.getElementById('cam').srcObject=stream;statusEl.textContent='Camera on. Tap scene to drop markers.';}catch(e){statusEl.textContent='Camera unavailable or denied; AR scene still works.';}};
document.getElementById('xr').onclick=async()=>{if(!navigator.xr){statusEl.textContent='WebXR not available in this browser; camera/canvas AR fallback active.';return;}try{const ok=await navigator.xr.isSessionSupported('immersive-ar');statusEl.textContent=ok?'WebXR immersive-ar supported on this device.':'WebXR present, immersive-ar not supported here.';}catch(e){statusEl.textContent='WebXR check failed; fallback active.';}};
addEventListener('deviceorientation',e=>{tiltX=(e.gamma||0)/45;tiltY=((e.beta||0)-45)/45;});
function draw(t){ctx.clearRect(0,0,canvas.width,canvas.height);const cx=canvas.width/2,cy=canvas.height/2;ctx.strokeStyle='rgba(34,211,238,.7)';ctx.lineWidth=2*devicePixelRatio;for(let i=0;i<6;i++){ctx.beginPath();ctx.ellipse(cx,cy+canvas.height*.28,canvas.width*(.08+i*.07),canvas.height*(.025+i*.02),0,0,Math.PI*2);ctx.stroke();}markers.forEach((m,i)=>{const x=m.x*canvas.width+tiltX*30*devicePixelRatio,y=m.y*canvas.height+tiltY*30*devicePixelRatio+Math.sin(t/500+i)*6*devicePixelRatio;ctx.fillStyle='#a78bfa';ctx.beginPath();ctx.arc(x,y,16*devicePixelRatio,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.font=(14*devicePixelRatio)+'px system-ui';ctx.textAlign='center';ctx.fillText(String(i+1),x,y+5*devicePixelRatio);ctx.strokeStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.moveTo(x,y+16*devicePixelRatio);ctx.lineTo(x,cy+canvas.height*.28);ctx.stroke();});requestAnimationFrame(draw);}
save();requestAnimationFrame(draw);
const motionBtn=document.getElementById('motion');if(motionBtn){motionBtn.onclick=async()=>{try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){const r=await DeviceOrientationEvent.requestPermission();statusEl.textContent='Motion permission: '+r+'. Tilt phone to parallax markers.';}else{statusEl.textContent='Motion enabled or not required on this device.';}}catch(e){statusEl.textContent='Motion permission unavailable: '+e.message;}};}
