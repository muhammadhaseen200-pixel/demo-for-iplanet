const filters=[...document.querySelectorAll('.filter')], cards=[...document.querySelectorAll('.product-card')], search=document.getElementById('productSearch');let active='all';
function applyFilters(){const q=search.value.toLowerCase();cards.forEach(c=>{const category=c.dataset.category,name=c.dataset.name;c.style.display=((active==='all'||category===active)&&name.includes(q))?'':'none'})}
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.classList.remove('active'));b.classList.add('active');active=b.dataset.filter;applyFilters()}));search.addEventListener('input',applyFilters);
const cart=[];const overlay=document.getElementById('cartOverlay');function renderCart(){const count=cart.length;document.getElementById('cartCount').textContent=count;document.getElementById('bagCount').textContent=`(${count})`;const items=document.getElementById('cartItems');items.innerHTML='';if(!count){items.innerHTML='<p class="empty">Your bag is looking fresh. Add an iPhone to get started.</p>'}else{cart.forEach((item,i)=>{const row=document.createElement('div');row.className='cart-line';row.innerHTML=`<span>${item.name}</span><span>${item.price} OMR <button data-remove="${i}">Remove</button></span>`;items.appendChild(row)});items.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{cart.splice(+b.dataset.remove,1);renderCart()}))}document.getElementById('cartTotal').textContent=cart.reduce((s,x)=>s+x.price,0)+' OMR'}
document.querySelectorAll('.add-btn').forEach(b=>b.addEventListener('click',()=>{cart.push({name:b.dataset.name,price:+b.dataset.price});renderCart();overlay.classList.add('open')}));document.getElementById('cartOpen').onclick=()=>overlay.classList.add('open');document.getElementById('cartClose').onclick=()=>overlay.classList.remove('open');overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.classList.remove('open')});document.getElementById('checkout').onclick=()=>alert('This is a sample demo. Checkout and payments are not connected.');document.getElementById('menuToggle').onclick=()=>document.querySelector('.nav').classList.toggle('open');document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav').classList.remove('open')));renderCart();
// Interactive Three.js smartphone concept viewer
(()=>{
 const canvas=document.getElementById('phone3dCanvas'); if(!canvas||!window.THREE)return;
 const stage=document.getElementById('phone3dStage'), loading=document.getElementById('viewerLoading');
 const scene=new THREE.Scene(); scene.background=null;
 const camera=new THREE.PerspectiveCamera(34,1,.1,100);camera.position.set(0,0,7.8);
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 const hemi=new THREE.HemisphereLight(0xffffff,0x77736a,2.1);scene.add(hemi);
 const key=new THREE.DirectionalLight(0xffffff,3);key.position.set(4,6,7);scene.add(key);
 const rim=new THREE.DirectionalLight(0xb7cde0,2);rim.position.set(-5,2,-5);scene.add(rim);
 const group=new THREE.Group();scene.add(group);
 const floor=new THREE.Mesh(new THREE.CircleGeometry(2.3,64),new THREE.MeshBasicMaterial({color:0xaaa69d,transparent:true,opacity:.12}));floor.rotation.x=-Math.PI/2;floor.position.y=-1.7;scene.add(floor);
 const finishes={natural:0xbab8ae,blue:0x8faecb,dark:0x343638,sand:0xc5b397};
 let finish='natural',model='17pro',drag=false,lastX=0,lastY=0,auto=true;
 function mat(color,metal=0.65,rough=.28){return new THREE.MeshStandardMaterial({color,metalness:metal,roughness:rough})}
 function roundedBox(w,h,d,r,material){const shape=new THREE.Shape();const x=-w/2,y=-h/2;shape.moveTo(x+r,y);shape.lineTo(x+w-r,y);shape.quadraticCurveTo(x+w,y,x+w,y+r);shape.lineTo(x+w,y+h-r);shape.quadraticCurveTo(x+w,y+h,x+w-r,y+h);shape.lineTo(x+r,y+h);shape.quadraticCurveTo(x,y+h,x,y+h-r);shape.lineTo(x,y+r);shape.quadraticCurveTo(x,y,x+r,y);const geo=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.035,bevelThickness:.035,curveSegments:8});geo.center();return new THREE.Mesh(geo,material)}
 function clear(){while(group.children.length){const o=group.children.pop();o.geometry?.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose()}}}
 function build(){
  clear();const scale=model==='16promax'?1.1:model==='15'?.96:1;const w=.98*scale,h=2.05*scale,body=mat(finishes[finish],.82,.24),glass=mat(0x111820,.18,.12),black=mat(0x090b0d,.2,.18),lens=mat(0x202c36,.65,.12);
  const frame=roundedBox(w,h,.16,.13,body);group.add(frame);
  const front=roundedBox(w-.09,h-.09,.012,.105,glass);front.position.z=.092;group.add(front);
  const back=roundedBox(w-.09,h-.09,.012,.105,body);back.position.z=-.092;group.add(back);
  // Screen glow and restrained abstract wallpaper
  const screen=roundedBox(w-.16,h-.19,.008,.09,mat(0x243b4a,.05,.3));screen.position.z=.105;group.add(screen);
  const glow=new THREE.Mesh(new THREE.TorusGeometry(.42,.16,20,80),new THREE.MeshBasicMaterial({color:0x8aa8b7,transparent:true,opacity:.65}));glow.position.set(0,.12,.112);group.add(glow);
  const island=roundedBox(.36,.105,.014,.05,black);island.position.set(0,h*.455,.119);group.add(island);
  // Back camera island, lenses and flash
  const cameraPlate=roundedBox(.55,.59,.045,.09,mat(finishes[finish],.7,.3));cameraPlate.position.set(-w*.19,h*.32,-.12);group.add(cameraPlate);
  const lensCount=model==='16'?2:3;
  for(let i=0;i<lensCount;i++){const xx=-w*.19+(i%2)*.22-.1, yy=h*.32-Math.floor(i/2)*.22+.1;const ring=new THREE.Mesh(new THREE.CylinderGeometry(.085,.085,.035,40),mat(0x777b7e,.85,.2));ring.rotation.x=Math.PI/2;ring.position.set(xx,yy,-.151);group.add(ring);const glassLens=new THREE.Mesh(new THREE.CircleGeometry(.066,40),lens);glassLens.position.set(xx,yy,-.171);group.add(glassLens);const glint=new THREE.Mesh(new THREE.CircleGeometry(.018,24),new THREE.MeshBasicMaterial({color:0x9ab4c4}));glint.position.set(xx-.02,yy+.02,-.174);group.add(glint)}
  const flash=new THREE.Mesh(new THREE.CircleGeometry(.035,24),mat(0xe8e1c8,.1,.25));flash.position.set(-w*.19+.16,h*.32-.23,-.15);group.add(flash);
  // Side buttons
  for(const side of [-1,1]){const btn=roundedBox(.035,.22,.055,.015,mat(0x777873,.8,.25));btn.position.set(side*(w/2+.012),.38,0);group.add(btn)}
  group.rotation.set(.06,-.42,0); 
 }
 function resize(){const r=stage.getBoundingClientRect();renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix()}
 new ResizeObserver(resize).observe(stage);resize();build();loading.style.display='none';
 canvas.addEventListener('pointerdown',e=>{drag=true;auto=false;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;group.rotation.y+=(e.clientX-lastX)*.009;group.rotation.x+=(e.clientY-lastY)*.006;lastX=e.clientX;lastY=e.clientY});
 canvas.addEventListener('pointerup',()=>{drag=false});canvas.addEventListener('pointercancel',()=>drag=false);
 canvas.addEventListener('wheel',e=>{e.preventDefault();camera.position.z=Math.max(5,Math.min(10,camera.position.z+e.deltaY*.004))},{passive:false});
 document.querySelectorAll('.model-option').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.model-option').forEach(x=>x.classList.remove('active'));b.classList.add('active');model=b.dataset.model;build()}));
 document.querySelectorAll('.finish-option').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.finish-option').forEach(x=>x.classList.remove('active'));b.classList.add('active');finish=b.dataset.finish;build()}));
 function animate(){requestAnimationFrame(animate);if(auto&&!drag)group.rotation.y+=.003;renderer.render(scene,camera)}animate();
})();
