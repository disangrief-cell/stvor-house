const icons = {
  box:'<path d="m3 7 9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10"/>',
  plan:'<path d="M3 3h18v18H3z M10 3v10h11 M3 13h7v8 M15 13v8"/>',
  door:'<path d="M5 21V3h14v18 M8 21V5l8 2v14 M12 13h1"/>',
  roof:'<path d="m2 12 10-9 10 9 M5 10v11h14V10 M9 21v-7h6v7"/>',
  list:'<path d="M8 5h13 M8 12h13 M8 19h13 M3 5h1 M3 12h1 M3 19h1"/>',
  undo:'<path d="m9 5-6 6 6 6 M3 11h11a6 6 0 0 1 6 6"/>',
  redo:'<path d="m15 5 6 6-6 6 M21 11H10a6 6 0 0 0-6 6"/>',
  folder:'<path d="M3 6h7l2 3h9v11H3z M3 6V4h7l2 2"/>',
  download:'<path d="M12 3v12 m-5-5 5 5 5-5 M4 17v4h16v-4"/>',
  rotate:'<path d="M20 8a9 9 0 1 0 1 7 M20 3v5h-5"/>',
  ruler:'<path d="m3 16 13-13 5 5L8 21z M12 7l3 3 M8 11l3 3"/>',
  mouse:'<path d="M7 9a5 5 0 0 1 10 0v6a5 5 0 0 1-10 0z M12 4v5"/>',
  layers:'<path d="m2 8 10-5 10 5-10 5z M3 12l9 5 9-5 M3 16l9 5 9-5"/>',
  plus:'<path d="M12 5v14 M5 12h14"/>',
  window:'<path d="M3 3h18v18H3z M12 3v18 M3 12h18"/>',
  expand:'<path d="M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6"/>',
  bed:'<path d="M3 18V8h18v10 M3 15h18 M5 8V5h14v3 M6 11h5 M13 11h5 M3 18v2 M21 18v2"/>',
  sofa:'<path d="M4 13V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5 M4 17v3 M20 17v3 M3 17h18v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0z"/>',
  table:'<path d="M3 8h18v5H3z M6 13v7 M18 13v7"/>',
  kitchen:'<path d="M3 5h18v14H3z M3 11h18 M9 11v8 M15 11v8 M6 8h3 M16 8h2"/>',
  bath:'<path d="M3 12h18l-2 6H5z M6 12V5a2 2 0 0 1 4 0 M7 18v2 M17 18v2"/>',
  wardrobe:'<path d="M4 3h16v18H4z M12 3v18 M9 11v3 M15 11v3"/>',
  check:'<path d="m4 12 5 5L20 6"/>'
};
const ico = n => '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(icons[n]||'')+'</svg>';
const mark = '<svg class="mark" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true"><path d="M2 12 10 8v22l-8 3z M13 7l9-4v24l-9 4z M25 3l9-2v24l-9 3z"/></svg>';
const stages = [['Объект','box'],['Планировка','plan'],['Проёмы','door'],['Кровля','roof'],['Электрика','ruler'],['Итог','list']];
const palettes = [
  {name:'Тёплый белый',color:'#e4ddc9'}, {name:'Песочный',color:'#d2b185'},
  {name:'Шалфей',color:'#a7b49c'}, {name:'Графит',color:'#727a78'}, {name:'Кирпичный',color:'#ad7764'}
];
const roofs = [{name:'Графит',color:'#4e5d60'},{name:'Терракота',color:'#995e46'},{name:'Шоколад',color:'#695044'}];
const furnitureTypes={
  bed:{name:'Кровать',w:1.6,d:2,h:.45,color:'#ad9274'},
  sofa:{name:'Диван',w:2.2,d:.9,h:.8,color:'#82988a'},
  table:{name:'Стол',w:1.4,d:.85,h:.75,color:'#ad9274'},
  kitchen:{name:'Кухня',w:2.2,d:.65,h:.9,color:'#a5a58e'},
  bath:{name:'Ванна',w:.75,d:1.7,h:.55,color:'#b0c3bd'},
  wardrobe:{name:'Шкаф',w:1.2,d:.6,h:2.1,color:'#a99176'}
};
const electricalTypes={
  chandelier:{name:'Люстра',symbol:'✳',height:2.35,ceiling:true,color:'#e8bd64'},
  spot:{name:'Точечный свет',symbol:'⊙',height:2.72,ceiling:true,color:'#f2d487'},
  panel:{name:'Световая панель',symbol:'▣',height:2.72,ceiling:true,color:'#f3dc9c'},
  sconce:{name:'Бра',symbol:'◐',height:1.8,ceiling:false,color:'#f2d487'},
  socket:{name:'Розетка',symbol:'Р',height:.3,ceiling:false,color:'#e4e6df'},
  switch:{name:'Выключатель',symbol:'В',height:1.0,ceiling:false,color:'#d4dcd5'}
};
const releaseNotes=[
  {version:'2026.12.26-1',title:'Квартиры и электрика',items:['Выбор дома или квартиры','Люстры, точечный свет, панели и бра','Розетки и выключатели на стенах','Окно с новостями обновлений']},
  {version:'2026.12.26-0',title:'Детальная мебель',items:['Детали мебели на плане и в 3D','Просмотр интерьера в разрезе']},
  {version:'2026.12.25-1',title:'Жесты и офлайн-режим',items:['Масштабирование двумя пальцами','Работа без интернета после первого открытия']}
];
const projectGroups=['Общие','test','zhenya','alex'];
const folderName = value => String(value||'').trim().toLowerCase();
const validFolder = value => /^[\p{L}\p{N}_ -]{1,32}$/u.test(value);
function registerGroup(value){
  if(typeof value==='string'&&validFolder(value)&&!projectGroups.some(g=>folderName(g)===folderName(value)))projectGroups.push(value);
}
function canonicalGroup(value){return projectGroups.find(g=>folderName(g)===folderName(value))||value;}
function fresh(){
  return {id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),name:'Дом у сада',kind:'house',width:12,depth:9,roofColor:0,roof:'gable',pitch:28,overhang:0.45,floors:[makeFloor(true)]};
}
function makeFloor(ground=false){
  return {height:2.8,thick:0.25,wall:0,partsX:ground?[-1.5]:[],partsZ:ground?[0]:[],splits:[],furniture:[],electrical:[],passages:true,rooms:ground?{'0:0':'Спальня','1:0':'Кабинет','0:1':'Кухня','1:1':'Гостиная'}:{},openings:ground?[
    {wall:'front',type:'door',pos:0.4,width:1,height:2.15,sill:0},
    {wall:'front',type:'window',pos:-4.2,width:1.6,height:1.35,sill:0.85},
    {wall:'front',type:'window',pos:4,width:1.8,height:1.35,sill:0.85},
    {wall:'right',type:'window',pos:-2.3,width:1.5,height:1.3,sill:0.9},
    {wall:'right',type:'window',pos:2.3,width:1.5,height:1.3,sill:0.9},
    {wall:'back',type:'window',pos:2.5,width:1.6,height:1.3,sill:0.9}
  ]:[]};
}
const clone = x => JSON.parse(JSON.stringify(x));
function upgrade(p){
  if(!['house','apartment'].includes(p.kind))p.kind='house';
  if(!p.group||!validFolder(p.group))p.group='Общие';
  registerGroup(p.group);
  if(!Array.isArray(p.floors)||!p.floors.length){
    const f=makeFloor(true);
    for(const k of Object.keys(f))if(p[k]!==undefined){f[k]=p[k];delete p[k];}
    p.floors=[f];
  }
  p.floors=p.floors.slice(0,4).map(f=>({...makeFloor(),...f,splits:Array.isArray(f.splits)?f.splits:[],furniture:Array.isArray(f.furniture)?f.furniture:[],electrical:Array.isArray(f.electrical)?f.electrical:[]}));
  return p;
}
const storageKey='stvor-house-studio-v1';
let library=[],current,floor,activeFloor=0,elevation=0,roomKey='',roomTool='',furnitureTool='',furnitureIndex=-1,browseGroup='Общие';
let cloudFolder='',cloudState='local',cloudPending={},cloudTimer,cloudBusy=false,lastInteraction=0;
try{
  cloudFolder=localStorage.getItem('stvor-cloud-folder-v1')||'';
  if(!validFolder(cloudFolder))cloudFolder='';
  cloudPending=JSON.parse(localStorage.getItem('stvor-cloud-pending-v1')||'{}');
  if(cloudFolder)registerGroup(cloudFolder);
}catch{}
try{const saved=JSON.parse(localStorage.getItem(storageKey)||'null'); if(saved&&Array.isArray(saved.projects)&&saved.projects.length){library=saved.projects;current=clone(library.find(p=>p.id===saved.active)||library[0]);}}catch{}
if(!current){current=fresh();current.isTemplate=true;library=[clone(current)];}
library=library.map(upgrade);current=upgrade(current);
cloudFolder=canonicalGroup(cloudFolder||current.group||'Общие');
function bindFloor(n=activeFloor){
  activeFloor=Math.max(0,Math.min(current.floors.length-1,n));floor=current.floors[activeFloor];
}
bindFloor();
let stage=0,mode='3d',dims=true,cut=false,yaw=0.62,tilt=0.52,zoom=1,selected=0,partAxis='x',partIndex=0,undoStack=[],redoStack=[],modal='',toastTimer;
let electricalTool='',electricalIndex=-1;
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => Number(n.toFixed(2)).toLocaleString('ru-RU',{maximumFractionDigits:2});
function save(touch=true){
  if(touch){delete current.isTemplate;current.updatedAt=new Date().toISOString();}
  const i=library.findIndex(p=>p.id===current.id);
  if(i<0)library.push(clone(current));else library[i]=clone(current);
  try{localStorage.setItem(storageKey,JSON.stringify({active:current.id,projects:library}));}catch{notify('Не удалось сохранить в браузере');}
  if(touch){cloudFolder=canonicalGroup(current.group||'Общие');try{localStorage.setItem('stvor-cloud-folder-v1',cloudFolder);}catch{}queueCloud(current);}
}
function notify(s){document.querySelector('.toast')?.remove();const el=document.createElement('div');el.className='toast';el.textContent=s;document.body.append(el);clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.remove(),2600);}
function change(fn,refresh=true){
  const before=clone(current);fn();normalize();
  if(JSON.stringify(before)!==JSON.stringify(current)){undoStack.push(before);if(undoStack.length>80)undoStack.shift();redoStack=[];save();}
  if(refresh)render();else refreshFields();
}
function refreshFields(){
  const name=document.getElementById('projectName');if(name)name.value=current.name;
  document.querySelectorAll('[data-num]').forEach(el=>el.value=(['height','thick'].includes(el.dataset.num)?floor:current)[el.dataset.num]);
  document.querySelectorAll('[data-part]').forEach(el=>{const [a,i]=el.dataset.part.split(':');el.value=(a==='x'?floor.partsX:floor.partsZ)[+i]??'';});
  document.querySelectorAll('[data-opening]').forEach(el=>{if(floor.openings[selected])el.value=floor.openings[selected][el.dataset.opening];});
  const u=document.querySelector('[data-action="undo"]'),r=document.querySelector('[data-action="redo"]');
  if(u)u.disabled=!undoStack.length;if(r)r.disabled=!redoStack.length;
  const stats=document.querySelector('.stats');if(stats)stats.innerHTML='<span class="stat"><b>'+fmt(area())+'</b> м² застройка</span><span class="stat"><b>'+fmt(floor.height)+'</b> м стены</span>';
  const ar=document.querySelector('[data-area]');if(ar)ar.textContent=fmt(area())+' м²';
  document.querySelectorAll('[data-selectroom]').forEach(b=>{const r=roomList().find(q=>q.key===b.dataset.selectroom);if(r)b.querySelector('span').textContent=r.name;});
  document.querySelectorAll('[data-selectopening]').forEach(b=>{const i=+b.dataset.selectopening,o=floor.openings[i];if(o)b.innerHTML=ico(o.type==='door'?'door':'window')+(o.type==='door'?'Дверь':'Окно')+' · '+wallNames[o.wall]+' '+(i+1);});
  scheduleDraw();
}
function undo(){if(!undoStack.length)return;redoStack.push(clone(current));current=undoStack.pop();bindFloor();selected=0;roomKey='';roomTool='';furnitureTool='';furnitureIndex=-1;save();render();}
function redo(){if(!redoStack.length)return;undoStack.push(clone(current));current=redoStack.pop();bindFloor();selected=0;roomKey='';roomTool='';furnitureTool='';furnitureIndex=-1;save();render();}
function area(){return current.width*current.depth;}
function layout(){
  const xs=[-current.width/2+floor.thick,...floor.partsX,current.width/2-floor.thick];
  const zs=[-current.depth/2+floor.thick,...floor.partsZ,current.depth/2-floor.thick];
  const out=[];
  for(let z=0;z<zs.length-1;z++)for(let x=0;x<xs.length-1;x++){
    const key=x+':'+z;
    out.push({key,name:floor.rooms[key]||'Помещение '+(out.length+1),x1:xs[x]+(x?floor.thick/2:0),x2:xs[x+1]-(x<xs.length-2?floor.thick/2:0),z1:zs[z]+(z?floor.thick/2:0),z2:zs[z+1]-(z<zs.length-2?floor.thick/2:0)});
  }
  const extra=[];
  for(let i=0;i<floor.splits.length;i++){
    const s=floor.splits[i],idx=out.findIndex(r=>r.key===s.parent);
    if(idx<0)continue;
    const r=out[idx],axis=s.axis==='z'?'z':'x',lo=axis==='x'?r.x1:r.z1,hi=axis==='x'?r.x2:r.z2;
    if(hi-lo<2.1)continue;
    const at=lo+(hi-lo)*Math.max(.5/(hi-lo),Math.min(1-.5/(hi-lo),s.ratio));
    const first={...r,key:r.key+'/0'},second={...r,key:r.key+'/1'};
    if(axis==='x'){first.x2=at-floor.thick/2;second.x1=at+floor.thick/2;}
    else{first.z2=at-floor.thick/2;second.z1=at+floor.thick/2;}
    first.name=floor.rooms[first.key]||r.name;second.name=floor.rooms[second.key]||'Новое помещение';
    extra.push({axis,at,start:axis==='x'?r.z1:r.x1,end:axis==='x'?r.z2:r.x2,split:i,lo,hi});
    out.splice(idx,1,first,second);
  }
  return {rooms:out,extra};
}
function roomList(){return layout().rooms;}
function selectedRoom(){
  const rooms=roomList(),r=rooms.find(r=>r.key===roomKey)||rooms[0];
  if(r)roomKey=r.key;return r;
}
function partitionSegments(){
  const a=current.width/2,b=current.depth/2,t=floor.thick,out=[];
  const zs=[-b+t,...floor.partsZ,b-t],xs=[-a+t,...floor.partsX,a-t];
  for(const x of floor.partsX)for(let i=0;i<zs.length-1;i++)
    out.push({axis:'x',at:x,start:zs[i]+(i?t/2:0),end:zs[i+1]-(i<zs.length-2?t/2:0)});
  for(const z of floor.partsZ)for(let i=0;i<xs.length-1;i++)
    out.push({axis:'z',at:z,start:xs[i]+(i?t/2:0),end:xs[i+1]-(i<xs.length-2?t/2:0)});
  out.push(...layout().extra);
  return out.map(p=>({...p,mid:(p.start+p.end)/2,door:floor.passages!==false&&p.end-p.start>=1.4}));
}
function remapRooms(previous){
  const names={},used=new Set();
  for(const r of roomList()){
    const x=(r.x1+r.x2)/2,z=(r.z1+r.z2)/2;
    const old=previous.find(p=>x>=p.x1&&x<=p.x2&&z>=p.z1&&z<=p.z2);
    if(old&&!used.has(old.key)){names[r.key]=old.name;used.add(old.key);}
  }
  floor.rooms=names;
}
function field(label,key,val,min,max,step,unit='м',full=false){
  return '<label class="field '+(full?'full':'')+'">'+label+'<div class="unit"><input type="number" data-num="'+key+'" value="'+val+'" min="'+min+'" max="'+max+'" step="'+step+'"><span>'+unit+'</span></div></label>';
}
function choice(label,key,val,icon){return '<button class="choice '+(current[key]===val?'selected':'')+'" data-choice="'+key+'" data-val="'+val+'">'+ico(icon)+label+'</button>';}
function swatches(key,items){const obj=key==='wall'?floor:current;return '<div class="swatches">'+items.map((p,i)=>'<button class="swatch '+(obj[key]===i?'selected':'')+'" data-choice="'+key+'" data-val="'+i+'" title="'+p.name+'" aria-label="'+p.name+'" style="background:'+p.color+'"></button>').join('')+'</div><p class="sub" style="margin-top:9px">'+items[obj[key]].name+'</p>';}
function panel(){
  if(stage===0)return '<div class="eyebrow">01 / Геометрия</div><h1>'+(current.kind==='apartment'?'Квартира':'Дом')+'</h1><p class="sub">Выберите тип объекта и задайте его размеры.</p>'+
    '<section class="group"><h3>Тип объекта</h3><div class="choices">'+choice('Дом','kind','house','box')+choice('Квартира','kind','apartment','plan')+'</div></section>'+
    '<section class="group"><h3>Этажи</h3>'+floorControls()+
    '<div class="row"><button class="primary" data-action="addfloor" '+(current.floors.length>=4?'disabled':'')+'>'+ico('plus')+' Добавить этаж</button></div>'+
    '<button style="margin-bottom:9px" data-action="copyfloor" '+(current.floors.length>=4?'disabled':'')+'>Копировать этот этаж</button>'+
    '<p class="sub">Размеры контура общие для всех этажей. Планировка и проёмы задаются отдельно.</p>'+
    (current.floors.length>1&&activeFloor===current.floors.length-1?'<button style="margin-top:9px" data-action="removefloor">Удалить верхний этаж</button>':'')+'</section>'+
    (current.floors.length>1?'<section class="group"><h3>Лестница</h3><label class="checkline"><input type="checkbox" data-stairs '+(current.stairs!==false?'checked':'')+'> Лестница между этажами</label>'+
      '<label class="field">Расположение<select data-staircorner>'+[['backRight','Дальний правый угол'],['backLeft','Дальний левый угол'],['frontRight','Ближний правый угол'],['frontLeft','Ближний левый угол']].map(([v,n])=>'<option value="'+v+'" '+((current.stairsCorner||'backRight')===v?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+
      '<p class="sub" style="margin-top:8px">Проём и ступени размещаются в выбранном углу на всех этажах.</p></section>':'')+
    '<section class="group"><h3>Габариты</h3><div class="fields">'+field('Ширина','width',current.width,4,30,.1)+field('Глубина','depth',current.depth,4,24,.1)+field('Высота стен','height',floor.height,2.2,5,.1)+field('Толщина стен','thick',floor.thick,.15,.6,.05)+'</div></section>'+
    '<section class="group"><h3>'+(current.kind==='apartment'?'Цвет стен':'Цвет фасада')+'</h3>'+swatches('wall',palettes)+'</section>'+
    '<section class="group"><h3>'+(current.kind==='apartment'?'Площадь квартиры':'Площадь застройки')+'</h3><div class="summaryrow"><span>По внешнему контуру</span><b data-area>'+fmt(area())+' м²</b></div></section>';
  if(stage===1)return roomPanel();
  if(stage===2){
    const o=floor.openings[selected];
    return '<div class="eyebrow">03 / Фасад</div><h1>Проёмы</h1><p class="sub">Настройте окна и двери на наружных стенах.</p>'+
      '<section class="group"><h3>Добавить</h3><div class="fields"><button data-addopening="window">'+ico('window')+' Окно</button><button data-addopening="door">'+ico('door')+' Дверь</button></div></section>'+
      '<section class="group"><h3>Список проёмов</h3><div class="openinglist">'+floor.openings.map((p,i)=>'<button class="wide '+(i===selected?'primary':'')+'" style="justify-content:flex-start;margin-bottom:5px" data-selectopening="'+i+'">'+ico(p.type==='door'?'door':'window')+(p.type==='door'?'Дверь':'Окно')+' · '+wallNames[p.wall]+' '+(i+1)+'</button>').join('')+'</div><p class="sub">На плане можно перетаскивать проёмы вдоль стен.</p></section>'+
      (o?'<section class="group"><h3>Параметры проёма</h3><div class="fields"><label class="field full">Стена<select data-opening="wall">'+Object.entries(wallNames).map(([v,n])=>'<option value="'+v+'" '+(o.wall===v?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+
      [['Ширина','width'],['Высота','height'],['Смещение от центра','pos'],['От пола','sill']].map(([l,k])=>'<label class="field">'+l+'<div class="unit"><input type="number" data-opening="'+k+'" value="'+o[k]+'" step=".05"><span>м</span></div></label>').join('')+
      '</div><button style="margin-top:12px" data-removeopening>Удалить проём</button></section>':'');
  }
  if(stage===3&&current.kind==='apartment')return '<div class="eyebrow">04 / Потолок</div><h1>Потолок</h1><p class="sub">Высота задаётся для каждого этажа на первом этапе. Светильники размещаются на следующем этапе.</p><section class="group"><h3>Высота потолка</h3><div class="summaryrow"><span>Этаж '+(activeFloor+1)+'</span><b>'+fmt(floor.height)+' м</b></div></section>';
  if(stage===3)return '<div class="eyebrow">04 / Верх дома</div><h1>Кровля</h1><p class="sub">Выберите форму крыши и её параметры.</p>'+
    '<section class="group"><h3>Форма</h3><div class="choices">'+choice('Двускатная','roof','gable','roof')+choice('Односкатная','roof','shed','layers')+choice('Плоская','roof','flat','box')+'</div></section>'+
    '<section class="group"><h3>Параметры</h3><div class="fields">'+(current.roof!=='flat'?field('Угол ската','pitch',current.pitch,5,45,1,'°'):'')+field('Свес','overhang',current.overhang,0,1.2,.05)+'</div></section>'+
    '<section class="group"><h3>Цвет кровли</h3>'+swatches('roofColor',roofs)+'</section>';
  if(stage===4)return electricalPanel();
  const saved=floor,all=[];for(let i=0;i<current.floors.length;i++){floor=current.floors[i];all.push(...roomList());}floor=saved;
  const openings=current.floors.flatMap(f=>f.openings);
  return '<div class="eyebrow">06 / Сводка</div><h1>Итог проекта</h1><p class="sub">Основные показатели и экспорты проекта.</p>'+
    '<section class="group"><h3>Показатели</h3>'+[['Тип',current.kind==='apartment'?'Квартира':'Дом'],['Этажи',current.floors.length],['Площадь контура',fmt(area())+' м²'],['Периметр',fmt(2*(current.width+current.depth))+' м'],['Площадь помещений',fmt(all.reduce((s,r)=>s+(r.x2-r.x1)*(r.z2-r.z1),0))+' м²'],['Помещения',all.length],['Окна',openings.filter(o=>o.type==='window').length],['Двери',openings.filter(o=>o.type==='door').length],['Электрические точки',current.floors.reduce((n,f)=>n+f.electrical.length,0)],...(current.kind==='house'?[['Кровля',{gable:'Двускатная',shed:'Односкатная',flat:'Плоская'}[current.roof]]]:[])].map(([k,v])=>'<div class="summaryrow"><span>'+k+'</span><b>'+v+'</b></div>').join('')+'</section>'+
    '<section class="group"><h3>Экспорт</h3><button class="wide" data-export="json">'+ico('download')+' Файл проекта</button><button class="wide" style="margin-top:8px" data-export="svg">'+ico('plan')+' План SVG</button><div class="notice">Эскизная модель. Для строительства необходимы расчёты и рабочая документация специалиста.</div></section>';
}
function floorControls(){
  return '<div class="floorchips">'+current.floors.map((f,i)=>'<button data-floor="'+i+'" class="'+(i===activeFloor?'primary':'')+'">'+(i+1)+' этаж</button>').join('')+'</div>';
}
function roomPanel(){
  const r=selectedRoom(),rooms=roomList(),parent=r.key.includes('/')?r.key.slice(0,r.key.lastIndexOf('/')):null;
  const merge=parent&&rooms.some(q=>q.key===parent+'/0')&&rooms.some(q=>q.key===parent+'/1');
  return '<div class="eyebrow">02 / Пространство</div><h1>Планировка</h1><p class="sub">Выберите комнату на плане. Чтобы добавить новую, разделите выбранную комнату перегородкой.</p>'+
    '<section class="group"><h3>Этаж '+(activeFloor+1)+'</h3>'+floorControls()+'</section>'+
    '<section class="group"><h3>Выбранная комната</h3><label class="field">Название<input type="text" data-room="'+esc(r.key)+'" value="'+esc(r.name)+'"></label>'+
    '<label class="field" style="margin-top:8px">Быстрое название<select data-roomtype><option value="">Выбрать назначение</option>'+['Гостиная','Спальня','Кухня','Детская','Кабинет','Ванная','Прихожая','Гардеробная','Кладовая'].map(n=>'<option>'+n+'</option>').join('')+'</select></label>'+
    '<div class="summaryrow"><span>Площадь</span><b>'+fmt((r.x2-r.x1)*(r.z2-r.z1))+' м²</b></div>'+
    '<button class="primary wide" style="margin-top:12px" data-action="addroom">'+ico('plus')+' Добавить комнату</button>'+
    (roomTool==='split'?'<div class="notice">Выберите направление новой перегородки.<div class="fields" style="margin-top:9px"><button data-split="x">Вертикально</button><button data-split="z">Горизонтально</button></div><button class="wide" style="margin-top:7px" data-action="cancelroom">Отмена</button></div>':'')+
    (merge?'<button class="wide" style="margin-top:8px" data-action="mergeroom">Объединить комнаты</button>':'')+'</section>'+
    '<section class="group"><h3>Все комнаты · '+rooms.length+'</h3><div class="roomlist">'+rooms.map(q=>'<button class="'+(q.key===r.key?'selected':'')+'" data-selectroom="'+esc(q.key)+'"><span>'+esc(q.name)+'</span><b>'+fmt((q.x2-q.x1)*(q.z2-q.z1))+' м²</b></button>').join('')+'</div></section>'+
    furniturePanel()+
    '<section class="group"><h3>Перегородки</h3><label class="checkline"><input type="checkbox" data-passages '+(floor.passages!==false?'checked':'')+'> Проходы в перегородках</label><p class="sub">Перетаскивайте линии перегородок на плане, чтобы менять размеры комнат.</p></section>';
}
function furniturePanel(){
  const item=floor.furniture[furnitureIndex];
  return '<section class="group"><h3>Мебель</h3><button class="wide" data-action="furniture">'+ico('plus')+' Расставить мебель</button>'+
    (roomTool==='furniture'?'<div class="notice">Выберите предмет, затем нажмите на плане.</div><div class="choices" style="margin-top:9px">'+Object.entries(furnitureTypes).map(([k,v])=>'<button class="choice '+(furnitureTool===k?'selected':'')+'" data-furniture="'+k+'">'+ico(k)+v.name+'</button>').join('')+'</div><button class="wide" style="margin-top:8px" data-action="cancelfurniture">Закончить расстановку</button>':'')+
    (item?'<div class="notice">Выбрано · '+furnitureTypes[item.type].name+'<div class="row"><button data-action="rotatefurniture">'+ico('rotate')+' Повернуть</button><button data-action="deletefurniture">Удалить</button></div></div>':'')+
    (floor.furniture.length?'<p class="sub" style="margin-top:8px">На плане можно перетаскивать предметы.</p>':'')+'</section>';
}
function electricalPanel(){
  const item=floor.electrical[electricalIndex];
  return '<div class="eyebrow">05 / Освещение и точки</div><h1>Электрика</h1><p class="sub">Выберите элемент и нажмите на плане. Люстры и светильники размещаются на потолке, розетки и выключатели привязываются к стенам.</p>'+
    '<section class="group"><h3>Этаж '+(activeFloor+1)+'</h3>'+floorControls()+'</section>'+
    '<section class="group"><h3>Добавить элемент</h3><div class="choices">'+Object.entries(electricalTypes).map(([k,v])=>'<button class="choice '+(electricalTool===k?'selected':'')+'" data-electrical="'+k+'"><b>'+v.symbol+'</b> '+v.name+'</button>').join('')+'</div>'+
    (electricalTool?'<button class="wide" style="margin-top:8px" data-action="stop-electrical">Закончить расстановку</button>':'')+'</section>'+
    '<section class="group"><h3>Элементы этажа · '+floor.electrical.length+'</h3><div class="openinglist">'+floor.electrical.map((e,i)=>'<button class="wide '+(i===electricalIndex?'primary':'')+'" style="margin-bottom:5px" data-selectelectrical="'+i+'">'+electricalTypes[e.type].name+' · '+(i+1)+'</button>').join('')+'</div></section>'+
    (item?'<section class="group"><h3>'+electricalTypes[item.type].name+'</h3><label class="field">Высота от пола, м<input type="number" data-electricalheight min=".1" max="'+floor.height+'" step=".05" value="'+item.height.toFixed(2)+'"></label><button class="wide" style="margin-top:8px" data-action="delete-electrical">Удалить элемент</button></section>':'')+
    '<div class="notice">На плане можно перетаскивать элементы. Схема показывает расположение точек, без расчёта проводки и нагрузки.</div>';
}
function electricalPosition(type,x,z){
  const a=current.width/2,b=current.depth/2,t=floor.thick;
  if(x<=-a||x>=a||z<=-b||z>=b)return null;
  if(electricalTypes[type].ceiling)return {x:Math.max(-a+t,Math.min(a-t,x)),z:Math.max(-b+t,Math.min(b-t,z)),axis:'x',side:1};
  const walls=[
    {axis:'x',at:-a+t,start:-b+t,end:b-t,side:1},{axis:'x',at:a-t,start:-b+t,end:b-t,side:-1},
    {axis:'z',at:-b+t,start:-a+t,end:a-t,side:1},{axis:'z',at:b-t,start:-a+t,end:a-t,side:-1}
  ];
  for(const p of partitionSegments()){
    const side=(p.axis==='x'?x:z)>=p.at?1:-1;
    walls.push({axis:p.axis,at:p.at+side*t/2,start:p.start,end:p.end,side});
  }
  let best=null,dist=Infinity;
  for(const w of walls){
    const along=Math.max(w.start+.10,Math.min(w.end-.10,w.axis==='x'?z:x));
    const xx=w.axis==='x'?w.at:along,zz=w.axis==='x'?along:w.at;
    const d=Math.hypot(xx-x,zz-z);
    if(d<dist){dist=d;best={x:xx,z:zz,axis:w.axis,side:w.side};}
  }
  return dist<=.9?best:null;
}
function placeElectrical(type,x,z){
  if(!electricalTypes[type]||floor.electrical.length>=200)return;
  const pos=electricalPosition(type,x,z);
  if(!pos){notify('Нажмите ближе к стене или внутри помещения');return;}
  change(()=>{
    const t=electricalTypes[type];
    const height=type==='chandelier'?Math.max(.5,floor.height-.5):Math.min(t.ceiling?floor.height-.06:t.height,floor.height-.06);
    floor.electrical.push({type,...pos,height});
    electricalIndex=floor.electrical.length-1;
  });
}
function drawElectricalPlan(P,s){
  for(let i=0;i<floor.electrical.length;i++){
    const e=floor.electrical[i],p=P(e.x,e.z),t=electricalTypes[e.type];if(!t)continue;
    ctx.save();ctx.translate(p[0],p[1]);ctx.rotate(!t.ceiling&&e.axis==='x'?Math.PI/2:0);
    ctx.strokeStyle=i===electricalIndex?'#205b49':'#94651e';ctx.fillStyle=t.color;ctx.lineWidth=i===electricalIndex?2.5:1.5;
    if(t.ceiling){
      const r=Math.max(7,Math.min(16,s*(e.type==='chandelier'?.27:.16)));
      ctx.beginPath();
      if(e.type==='panel')ctx.rect(-r,-r,r*2,r*2);else ctx.arc(0,0,r,0,Math.PI*2);
      ctx.fill();ctx.stroke();
      line2([-r*.65,-r*.65],[r*.65,r*.65],ctx.strokeStyle,1.3);
      line2([-r*.65,r*.65],[r*.65,-r*.65],ctx.strokeStyle,1.3);
    }else{
      ctx.fillRect(-10,-5,20,10);ctx.strokeRect(-10,-5,20,10);
      ctx.font='bold 9px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#594724';ctx.fillText(t.symbol,0,0);
    }
    ctx.restore();
  }
}
function furnitureSize(f){
  const t=furnitureTypes[f.type];return {w:f.rot%2?t.d:t.w,d:f.rot%2?t.w:t.d};
}
function placeFurniture(type,x,z){
  if(floor.furniture.length>=100){notify('Достигнут лимит предметов на этаже');return;}
  const t=furnitureTypes[type],a=current.width/2-floor.thick,b=current.depth/2-floor.thick;
  const r=roomList().find(q=>x>=q.x1&&x<=q.x2&&z>=q.z1&&z<=q.z2);
  if(!r||r.x2-r.x1<t.w||r.z2-r.z1<t.d){notify('Предмет не помещается в выбранной комнате');return;}
  const px=Math.max(r.x1+t.w/2,Math.min(r.x2-t.w/2,x)),pz=Math.max(r.z1+t.d/2,Math.min(r.z2-t.d/2,z));
  change(()=>{floor.furniture.push({type,x:px,z:pz,rot:0});furnitureIndex=floor.furniture.length-1;},false);
  render();
}
function furniture3d(){
  for(const f of floor.furniture){
    const t=furnitureTypes[f.type],w=t.w,d=t.d,rot=((f.rot||0)%4+4)%4;
    const transform=(x,z)=>{for(let i=0;i<rot;i++)[x,z]=[-z,x];return [f.x+x,f.z+z];};
    // Furniture dimensions are expressed in the item's own coordinates.
    const B=(x1,y1,z1,x2,y2,z2,c)=>{
      const a=transform(x1-w/2,z1-d/2),b=transform(x2-w/2,z2-d/2);
      box(Math.min(a[0],b[0]),y1+.09,Math.min(a[1],b[1]),Math.max(a[0],b[0]),y2+.09,Math.max(a[1],b[1]),c);
    };
    const disk=(x,y,z,r,h,c)=>{
      const n=12,center=transform(x-w/2,z-d/2),yy=y+.09;
      const point=(i,level)=>[center[0]+r*Math.cos(i*2*Math.PI/n),level,center[1]+r*Math.sin(i*2*Math.PI/n)];
      const top=Array.from({length:n},(_,i)=>point(i,yy+h));
      face(top,c,[0,1,0]);
      for(let i=0;i<n;i++){
        const a=(i+.5)*2*Math.PI/n;
        face([point(i,yy),point(i+1,yy),point(i+1,yy+h),point(i,yy+h)],c,[Math.cos(a),0,Math.sin(a)]);
      }
    };
    const legs=(inset,height,color)=>{
      for(const x of [inset,w-inset-.075])for(const z of [inset,d-inset-.075])B(x,0,z,x+.075,height,z+.075,color);
    };
    const wood='#957653',dark='#594f42',metal='#727d7b',linen='#e6dfcf';
    if(f.type==='bed'){
      legs(.10,.18,dark);
      B(0,.15,0,w,.34,d,t.color);
      B(0,.24,0,w,.98,.12,wood);
      B(.06,.34,.13,w-.06,.56,d-.05,linen);
      B(.07,.55,d*.40,w-.07,.60,d-.05,'#879a91');
      B(.07,.60,d*.46,w-.07,.615,d*.50,'#b1b9a6');
      for(let i=0;i<2;i++)B(.13+i*(w-.2)/2,.56,.18,.13+i*(w-.2)/2+(w-.38)/2,.68,.53,'#f1eadb');
    }else if(f.type==='sofa'){
      legs(.10,.16,dark);
      B(0,.13,0,w,.38,d,t.color);
      B(0,.32,0,w,.85,.19,t.color);
      B(0,.33,.15,.20,.63,d,t.color);B(w-.20,.33,.15,w,.63,d,t.color);
      const seat=(w-.44)/3;
      for(let i=0;i<3;i++){
        const x=.22+i*seat;
        B(x,.37,.20,x+seat-.025,.51,d-.035,'#a1afa0');
        B(x,.51,.19,x+seat-.025,.79,.29,'#91a293');
      }
    }else if(f.type==='table'){
      legs(.10,.70,wood);
      B(.06,.59,.08,w-.06,.69,d-.08,wood);
      B(0,.68,0,w,.76,d,t.color);
      B(.03,.76,.03,w-.03,.775,d-.03,'#c1a17b');
    }else if(f.type==='kitchen'){
      B(.06,0,.06,w-.06,.10,d-.06,dark);
      B(0,.10,0,w,.84,d,t.color);
      for(let i=0;i<3;i++){
        const x=i*w/3;
        B(x+.018,.14,d-.014,x+w/3-.018,.79,d+.018,'#b3b69e');
        B(x+w/3*.28,.69,d+.018,x+w/3*.72,.715,d+.048,metal);
      }
      B(0,.84,0,w,.91,d,'#d9d1be');
      B(.12,.91,.10,.72,.925,d-.09,'#879596');
      B(.17,.925,.15,.67,.934,d-.14,'#697c7e');
      B(.37,.91,.05,.41,1.12,.09,metal);
      B(w-.78,.91,.06,w-.05,.93,d-.06,'#41494a');
      for(const x of [w-.58,w-.25])for(const z of [d*.29,d*.72])disk(x,.93,z,.085,.012,'#8e9794');
    }else if(f.type==='bath'){
      B(.08,0,.10,w-.08,.12,d-.10,'#829b99');
      B(0,.10,0,w,.20,d,'#dce4df');
      B(0,.20,0,.10,.55,d,'#e1e9e4');B(w-.10,.20,0,w,.55,d,'#e1e9e4');
      B(.10,.20,0,w-.10,.55,.12,'#e1e9e4');B(.10,.20,d-.12,w-.10,.55,d,'#e1e9e4');
      B(.10,.20,.12,w-.10,.23,d-.12,'#a6c1bf');
      B(w*.44,.55,.04,w*.56,.70,.09,metal);
    }else if(f.type==='wardrobe'){
      B(.04,0,.04,w-.04,.10,d-.04,dark);
      B(0,.10,0,w,2.1,d,t.color);
      for(let i=0;i<2;i++){
        const x=i*w/2;
        B(x+.018,.15,d-.012,x+w/2-.018,2.05,d+.018,'#b69d80');
        const hx=i===0?w/2-.09:w/2+.065;
        B(hx,.90,d+.018,hx+.025,1.20,d+.065,metal);
      }
    }
  }
}
function furniturePlanParts(type){
  const {w,d,color}=furnitureTypes[type],parts=[];
  const R=(x,z,a,b,c)=>parts.push({kind:'rect',x,z,w:a,d:b,c});
  const C=(x,z,r,c)=>parts.push({kind:'circle',x,z,r,c});
  const L=(x,z,xx,zz)=>parts.push({kind:'line',x,z,xx,zz});
  R(0,0,w,d,color);
  if(type==='bed'){
    R(.04,.04,w-.08,d-.08,'#e6dfcf');R(0,0,w,.12,'#957653');
    for(let i=0;i<2;i++)R(.13+i*(w-.2)/2,.18,(w-.38)/2,.35,'#f1eadb');
    R(.05,d*.40,w-.1,d*.56,'#879a91');L(.06,d*.49,w-.06,d*.49);
  }else if(type==='sofa'){
    R(0,0,w,.19,'#748779');R(0,.15,.20,d-.15,'#748779');R(w-.20,.15,.20,d-.15,'#748779');
    const sw=(w-.44)/3;
    for(let i=0;i<3;i++){R(.22+i*sw,.20,sw-.025,d-.23,'#a1afa0');R(.22+i*sw,.02,sw-.025,.16,'#91a293');}
  }else if(type==='table'){
    R(.03,.03,w-.06,d-.06,'#c1a17b');L(.05,d*.33,w-.05,d*.33);L(.05,d*.67,w-.05,d*.67);
  }else if(type==='kitchen'){
    R(.02,.02,w-.04,d-.04,'#d9d1be');R(.12,.10,.60,d-.19,'#879596');
    R(.17,.15,.50,d-.29,'#697c7e');R(w-.78,.06,.73,d-.12,'#41494a');
    for(const x of [w-.58,w-.25])for(const z of [d*.29,d*.72])C(x,z,.075,'#8e9794');
    L(w/3,d-.04,w/3,d);L(w*2/3,d-.04,w*2/3,d);
  }else if(type==='bath'){
    R(.10,.12,w-.20,d-.24,'#a6c1bf');C(w/2,.22,.035,'#697c7e');
    R(w*.44,.03,w*.12,.07,'#727d7b');
  }else if(type==='wardrobe'){
    R(.02,.02,w-.04,d-.04,'#b69d80');L(w/2,0,w/2,d);
    R(w/2-.09,d-.09,.025,.07,'#727d7b');R(w/2+.065,d-.09,.025,.07,'#727d7b');
  }
  return parts;
}
function drawFurniturePlan(f,P,scale,selectedItem){
  const t=furnitureTypes[f.type],center=P(f.x,f.z);
  ctx.save();ctx.translate(center[0],center[1]);ctx.rotate((f.rot||0)*Math.PI/2);
  ctx.scale(scale,scale);ctx.translate(-t.w/2,-t.d/2);
  ctx.lineWidth=1/scale;ctx.strokeStyle='#7f735f';
  for(const p of furniturePlanParts(f.type)){
    if(p.kind==='rect'){ctx.fillStyle=p.c;ctx.fillRect(p.x,p.z,p.w,p.d);ctx.strokeRect(p.x,p.z,p.w,p.d);}
    else if(p.kind==='circle'){ctx.beginPath();ctx.arc(p.x,p.z,p.r,0,Math.PI*2);ctx.fillStyle=p.c;ctx.fill();ctx.stroke();}
    else {ctx.beginPath();ctx.moveTo(p.x,p.z);ctx.lineTo(p.xx,p.zz);ctx.stroke();}
  }
  if(selectedItem){ctx.strokeStyle='#205b49';ctx.lineWidth=2/scale;ctx.strokeRect(0,0,t.w,t.d);}
  ctx.restore();
}
function electrical3d(){
  const cylinder=(x,y,z,r,h,c)=>{
    const n=12,point=(i,yy)=>[x+r*Math.cos(i*2*Math.PI/n),yy,z+r*Math.sin(i*2*Math.PI/n)];
    face(Array.from({length:n},(_,i)=>point(i,y+h)),c,[0,1,0]);
    face(Array.from({length:n},(_,i)=>point(i,y)),c,[0,-1,0]);
    for(let i=0;i<n;i++){const a=(i+.5)*2*Math.PI/n;face([point(i,y),point(i+1,y),point(i+1,y+h),point(i,y+h)],c,[Math.cos(a),0,Math.sin(a)]);}
  };
  for(const e of floor.electrical){
    const t=electricalTypes[e.type];if(!t)continue;
    const x=e.x,z=e.z,y=e.height;
    if(e.type==='chandelier'){
      cylinder(x,y,z,.22,.07,'#b9934f');
      cylinder(x,y+.07,z,.035,Math.max(.02,floor.height-y-.07),'#8c754a');
      cylinder(x,floor.height-.08,z,.12,.07,'#b9934f');
      for(let i=0;i<4;i++){const a=i*Math.PI/2,xx=x+Math.cos(a)*.23,zz=z+Math.sin(a)*.23;
        box(Math.min(x,xx)-.025,y-.03,Math.min(z,zz)-.025,Math.max(x,xx)+.025,y+.02,Math.max(z,zz)+.025,'#b9934f');
        cylinder(xx,y-.12,zz,.085,.12,'#f4df9b');
      }
    }else if(e.type==='spot'){
      cylinder(x,y-.05,z,.14,.05,'#858983');cylinder(x,y-.065,z,.105,.018,'#f4df9b');
    }else if(e.type==='panel'){
      box(x-.32,y-.06,z-.32,x+.32,y,z+.32,'#89908a');
      box(x-.28,y-.07,z-.28,x+.28,y-.055,z+.28,'#f4df9b');
    }else{
      const plate=(u1,u2,lo,hi,depth,c)=>e.axis==='x'
        ?box(Math.min(x,x+e.side*depth),lo,z+u1,Math.max(x,x+e.side*depth),hi,z+u2,c)
        :box(x+u1,lo,Math.min(z,z+e.side*depth),x+u2,hi,Math.max(z,z+e.side*depth),c);
      plate(-.085,.085,y-.08,y+.08,.035,'#e1e3dc');
      if(e.type==='sconce')plate(-.14,.14,y-.10,y+.10,.14,'#f4df9b');
      else if(e.type==='switch')plate(-.048,.048,y-.052,y+.052,.055,'#aebbb0');
      else {plate(-.052,-.015,y-.026,y+.026,.041,'#69746c');plate(.015,.052,y-.026,y+.026,.041,'#69746c');}
    }
  }
}
const wallNames={front:'Передняя',right:'Правая',back:'Задняя',left:'Левая'};

let canvas,ctx,W=0,H=0,faces=[],projection,drawPending=false;
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const norm=a=>{const n=Math.hypot(...a)||1;return a.map(v=>v/n);};
function tint(hex,f){
  const n=parseInt(hex.slice(1),16);
  return 'rgb('+[n>>16,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*f)))).join(',')+')';
}
function face(points,color,normal=null,edge=null,always=false){
  let n=normal||norm(cross(sub(points[1],points[0]),sub(points[2],points[0])));
  const cam=[Math.sin(yaw)*Math.cos(tilt),Math.sin(tilt),Math.cos(yaw)*Math.cos(tilt)];
  if(!always&&dot(n,cam)<-.001)return;
  const p=points.map(([x,y,z])=>projection.project([x,y+elevation,z]));
  const light=0.73+0.29*Math.max(0,dot(n,norm([-.55,.9,.45])));
  faces.push({p,depth:p.reduce((s,v)=>s+v[2],0)/p.length,color:tint(color,light),edge});
}
function box(x1,y1,z1,x2,y2,z2,c,edge=null){
  if(x2<=x1||y2<=y1||z2<=z1)return;
  face([[x1,y1,z1],[x1,y1,z2],[x1,y2,z2],[x1,y2,z1]],c,[-1,0,0],edge);
  face([[x2,y1,z2],[x2,y1,z1],[x2,y2,z1],[x2,y2,z2]],c,[1,0,0],edge);
  face([[x1,y1,z2],[x2,y1,z2],[x2,y2,z2],[x1,y2,z2]],c,[0,0,1],edge);
  face([[x2,y1,z1],[x1,y1,z1],[x1,y2,z1],[x2,y2,z1]],c,[0,0,-1],edge);
  face([[x1,y2,z1],[x1,y2,z2],[x2,y2,z2],[x2,y2,z1]],c,[0,1,0],edge);
}
function polygon(p,fill,stroke=null,width=1){
  ctx.beginPath();p.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();
  ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}
}
function line2(a,b,color,width=1,dash=[]){
  ctx.beginPath();ctx.setLineDash(dash);ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();ctx.setLineDash([]);
}
function sceneProjection(){
  const cy=Math.cos(yaw),sy=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt);
  function raw([x,y,z]){const u=x*cy-z*sy,d=x*sy+z*cy;return [u,d*st-y*ct,d*ct+y*st];}
  const a=current.width/2,b=current.depth/2,h=current.floors.reduce((s,f)=>s+f.height+.09,0);
  const peak=h+(current.kind==='apartment'||current.roof==='flat'?0:current.depth*(current.roof==='gable'?.5:1)*Math.tan(current.pitch*Math.PI/180));
  const pts=[];
  for(const x of [-a-2,a+2])for(const z of [-b-2,b+3])for(const y of [-.25,0])pts.push(raw([x,y,z]));
  for(const x of [-a-current.overhang,a+current.overhang])for(const z of [-b-current.overhang,b+current.overhang])for(const y of [h,peak])pts.push(raw([x,y,z]));
  const minX=Math.min(...pts.map(p=>p[0])),maxX=Math.max(...pts.map(p=>p[0]));
  const minY=Math.min(...pts.map(p=>p[1])),maxY=Math.max(...pts.map(p=>p[1]));
  const top=H<400?103:125, bottom=48;
  const scale=Math.min(W*.87/(maxX-minX),Math.max(80,H-top-bottom)*.91/(maxY-minY))*zoom;
  const ox=W/2-(minX+maxX)/2*scale,oy=top+(H-top-bottom)/2-(minY+maxY)/2*scale;
  return {scale,project:p=>{const q=raw(p);return [ox+q[0]*scale,oy+q[1]*scale,q[2]];}};
}
function tree(x,z,height,seed){
  box(x-.09,0,z-.09,x+.09,height*.58,z+.09,'#826647');
  const colors=['#829c68','#748d60','#94a879','#6c8658'];
  const rings=[{y:height*.38,r:height*.23},{y:height*.63,r:height*.29},{y:height*.86,r:height*.19},{y:height,r:.035}];
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<8;i++){
    const ang=k=>k*Math.PI/4+seed;
    const p=(r,k)=>[x+Math.cos(ang(k))*r.r,r.y,z+Math.sin(ang(k))*r.r];
    const pts=[p(rings[j],i),p(rings[j+1],i),p(rings[j+1],i+1),p(rings[j],i+1)];
    face(pts,colors[(i+j+Math.floor(seed*3))%4],null,null,true);
  }
}
function wallPoint(w,u,y,v){
  const a=current.width/2,b=current.depth/2,t=floor.thick;
  if(w==='front')return [u,y,b-v];
  if(w==='back')return [u,y,-b+v];
  if(w==='right')return [a-v,y,u];
  return [-a+v,y,u];
}
function wallBox(w,u1,y1,v1,u2,y2,v2,c,edge=null){
  const p=wallPoint(w,u1,y1,v1),q=wallPoint(w,u2,y2,v2);
  box(Math.min(p[0],q[0]),y1,Math.min(p[2],q[2]),Math.max(p[0],q[0]),y2,Math.max(p[2],q[2]),c,edge);
}
function wallLength(w){return w==='front'||w==='back'?current.width:current.depth;}
function validOpening(o){
  const len=wallLength(o.wall),margin=floor.thick+.08;
  o.width=Math.max(.45,Math.min(o.width,len-2*margin));
  o.height=Math.max(.5,Math.min(o.height,floor.height-.12));
  o.sill=Math.max(0,Math.min(o.sill,floor.height-o.height-.03));
  o.pos=Math.max(-len/2+margin+o.width/2,Math.min(len/2-margin-o.width/2,o.pos));
}
function outerWall(w){
  const t=floor.thick,h=floor.height,len=wallLength(w),color=palettes[floor.wall].color;
  const half=(w==='left'||w==='right')?len/2-t:len/2;
  const openings=floor.openings.map((o,i)=>({...o,i})).filter(o=>o.wall===w);
  const near=(w==='front'&&Math.cos(yaw)>0)||(w==='back'&&Math.cos(yaw)<0)||
    (w==='right'&&Math.sin(yaw)>0)||(w==='left'&&Math.sin(yaw)<0);
  if((cut||current.kind==='apartment')&&near){
    const doors=openings.filter(o=>o.type==='door'&&o.sill<.7);
    const cuts=[-half,half,...doors.flatMap(o=>[Math.max(-half,o.pos-o.width/2),Math.min(half,o.pos+o.width/2)])].sort((a,b)=>a-b);
    for(let i=0;i<cuts.length-1;i++){
      const mid=(cuts[i]+cuts[i+1])/2;
      if(!doors.some(o=>Math.abs(mid-o.pos)<o.width/2))
        wallBox(w,cuts[i],0,0,cuts[i+1],.7,t,color);
    }
    return;
  }
  const xs=[-half,half],ys=[0,h];
  for(const o of openings){xs.push(Math.max(-half,o.pos-o.width/2),Math.min(half,o.pos+o.width/2));ys.push(o.sill,Math.min(h,o.sill+o.height));}
  const uniq=a=>[...new Set(a)].sort((a,b)=>a-b);
  const xx=uniq(xs),yy=uniq(ys);
  for(let i=0;i<xx.length-1;i++)for(let j=0;j<yy.length-1;j++){
    const x=(xx[i]+xx[i+1])/2,y=(yy[j]+yy[j+1])/2;
    if(!openings.some(o=>x>o.pos-o.width/2&&x<o.pos+o.width/2&&y>o.sill&&y<o.sill+o.height))
      wallBox(w,xx[i],yy[j],0,xx[i+1],yy[j+1],t,color);
  }
  for(const o of openings){
    const l=o.pos-o.width/2,r=o.pos+o.width/2,b=o.sill,top=b+o.height;
    const frame=stage===2&&o.i===selected?'#438b72':o.type==='door'?'#665847':'#475650',f=.065;
    wallBox(w,l,b,0,r,top,.09,frame);
    wallBox(w,l+f,b+f,-.015,r-f,top-f,.025,o.type==='door'?'#876a49':'#76969a');
    if(o.type==='window'){
      wallBox(w,o.pos-.026,b+f,-.025,o.pos+.026,top-f,.02,frame);
      wallBox(w,l-.07,b-.055,-.10,r+.07,b,.11,'#b3afa0');
    }else{
      wallBox(w,r-.20,b+1,-.06,r-.12,b+1.05,-.015,'#d3bd81');
    }
  }
}
function roofGeometry(){
  const a=current.width/2,b=current.depth/2,h=floor.height,e=current.overhang;
  const rc=roofs[current.roofColor].color, slope=Math.tan(current.pitch*Math.PI/180);
  const y=z=>current.roof==='flat'?h+.12:current.roof==='gable'?h+(b-Math.abs(z))*slope:h+(b-z)*slope;
  if(current.roof!=='flat'){
    const wall=palettes[floor.wall].color;
    if(current.roof==='gable'){
      face([[-a,h,-b],[-a,h,b],[-a,y(0),0]],wall,[-1,0,0]);
      face([[a,h,b],[a,h,-b],[a,y(0),0]],wall,[1,0,0]);
    }else{
      face([[-a,h,-b],[-a,h,b],[-a,y(-b),-b]],wall,[-1,0,0]);
      face([[a,h,b],[a,h,-b],[a,y(-b),-b]],wall,[1,0,0]);
      box(-a,h,-b,a,y(-b),-b+floor.thick,wall);
    }
  }
  if(cut)return;
  if(current.roof==='flat'){box(-a-e,h,-b-e,a+e,h+.22,b+e,rc);return;}
  const l=-a-e,r=a+e,back=-b-e,front=b+e;
  if(current.roof==='gable'){
    face([[l,y(front)+.10,front],[r,y(front)+.10,front],[r,y(0)+.10,0],[l,y(0)+.10,0]],rc,norm([0,1,slope]),'#49534e');
    face([[r,y(back)+.10,back],[l,y(back)+.10,back],[l,y(0)+.10,0],[r,y(0)+.10,0]],rc,norm([0,1,-slope]),'#49534e');
  }else face([[l,y(front)+.10,front],[r,y(front)+.10,front],[r,y(back)+.10,back],[l,y(back)+.10,back]],rc,norm([0,1,slope]),'#49534e');
  // Fine standing seams follow each roof slope.
  const spans=current.roof==='gable'?[[back,0],[0,front]]:[[back,front]];
  for(let x=l+.42;x<r-.08;x+=.48)for(const [z1,z2] of spans){
    face([[x,y(z1)+.115,z1],[x+.017,y(z1)+.115,z1],[x+.017,y(z2)+.115,z2],[x,y(z2)+.115,z2]],
      roofs[current.roofColor].color==='#4e5d60'?'#647173':'#a17a62',norm([0,1,current.roof==='gable'?(z1<0?-slope:slope):slope]),null,true);
  }
  box(l,y(front)-.05,front-.05,r,y(front)+.10,front,rc);
  box(l,y(back)-.05,back,r,y(back)+.10,back+.05,rc);
}
function stairsBounds(){
  const t=.65,w=Math.min(1.05,current.width-1.6),len=Math.min(3.2,current.depth-1.5);
  const corner=current.stairsCorner||'backRight',right=corner.includes('Right'),back=corner.includes('back');
  const x1=right?current.width/2-t-w:-current.width/2+t;
  const z1=back?-current.depth/2+t:current.depth/2-t-len;
  return {x1,x2:x1+w,z1,z2:z1+len,back};
}
function floorSlab(y1,y2,color,hole){
  const a=current.width/2,b=current.depth/2;
  if(!hole||current.stairs===false){box(-a,y1,-b,a,y2,b,color);return;}
  const s=stairsBounds();
  box(-a,y1,-b,s.x1,y2,b,color);box(s.x2,y1,-b,a,y2,b,color);
  box(s.x1,y1,-b,s.x2,y2,s.z1,color);box(s.x1,y1,s.z2,s.x2,y2,b,color);
}
function stairsGeometry(height){
  if(current.stairs===false||current.floors.length<2)return;
  const s=stairsBounds(),n=16;
  for(let i=0;i<n;i++){
    const step=(s.z2-s.z1)/n;
    const z=s.back?s.z2-(i+1)*step:s.z1+i*step;
    box(s.x1,.09,z,s.x2,(i+1)*height/n+.09,z+step,'#b39a78');
  }
}
function draw3d(){
  projection=sceneProjection();faces=[];
  const a=current.width/2,b=current.depth/2,P=projection.project;
  if(current.kind!=='apartment'){
  const ground=[[-a-2,-.12,-b-2], [a+2,-.12,-b-2],[a+2,-.12,b+3],[-a-2,-.12,b+3]];
  const g=ground.map(P);
  const lower=ground.map(([x,y,z])=>P([x,-.38,z]));
  for(let i=0;i<4;i++){const j=(i+1)%4;polygon([g[i],g[j],lower[j],lower[i]],'#a99c83','#a0947d');}
  polygon(g,'#b8c5a0','#99aa89',1);
  ctx.save();ctx.beginPath();g.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.clip();
  for(let x=Math.ceil(-a-2);x<a+2;x++)line2(P([x,-.11,-b-2]),P([x,-.11,b+3]),'#71885c20');
  for(let z=Math.ceil(-b-2);z<b+3;z++)line2(P([-a-2,-.11,z]),P([a+2,-.11,z]),'#71885c20');
  polygon([P([-a-.3,-.10,-b-.3]),P([a+1,-.10,-b-.3]),P([a+1,-.10,b+1]),P([-a-.3,-.10,b+1])],'#66735444');
  polygon([P([-.75,-.08,b]),P([1.55,-.08,b]),P([1.55,-.08,b+3]),P([-.75,-.08,b+3])],'#d3cab6','#b9af99');
  for(let z=b+.6;z<b+3;z+=.6)line2(P([-.75,-.07,z]),P([1.55,-.07,z]),'#b4aa96');
  ctx.restore();
  }
  box(-a-.08,-.12,-b-.08,a+.08,.06,b+.08,'#a8a393');
  const savedFloor=floor;
  const last=cut?activeFloor:current.floors.length-1;
  elevation=0;
  for(let i=0;i<=last;i++){
    floor=current.floors[i];
    floorSlab(i?-.16:.06,.09,'#c7b397',i>0);
    for(const w of Object.keys(wallNames))outerWall(w);
    if(cut||stage===1||current.kind==='apartment'){
      const t=floor.thick;
      for(const p of partitionSegments()){
        const piece=(l,r,lo,hi)=>p.axis==='x'?box(p.at-t/2,lo,l,p.at+t/2,hi,r,'#d2c8b3'):box(l,lo,p.at-t/2,r,hi,p.at+t/2,'#d2c8b3');
        if(p.door){piece(p.start,p.mid-.43,.09,floor.height);piece(p.mid+.43,p.end,.09,floor.height);piece(p.mid-.43,p.mid+.43,2.1,floor.height);}
        else piece(p.start,p.end,.09,floor.height);
      }
      if(i<current.floors.length-1)stairsGeometry(floor.height);
      furniture3d();
      electrical3d();
    }
    if(i===last&&!cut&&current.kind!=='apartment')roofGeometry();
    elevation+=floor.height+.09;
  }
  floor=savedFloor;elevation=0;
  if(current.kind!=='apartment'){
  tree(-a-1.1,-b+.4,3.8,1);tree(a+.95,-b+.5,3.2,2);
  tree(-a-1.15,b-.2,2.1,3);
  for(let i=0;i<4;i++){
    const x=-a+.6+i*.7;
    box(x,-.1,b+.18,x+.48,.24+(i%2)*.08,b+.55,'#789363');
  }
  }
  rasterFaces();
  if(dims)drawDimensions(P,a,b,floor.height);
}
let rasterCanvas;
function rasterFaces(){
  const res=Math.min(window.devicePixelRatio||1,1.5),rw=Math.ceil(W*res),rh=Math.ceil(H*res);
  if(!rasterCanvas)rasterCanvas=document.createElement('canvas');
  rasterCanvas.width=rw;rasterCanvas.height=rh;
  const rc=rasterCanvas.getContext('2d'),img=rc.createImageData(rw,rh),pixels=img.data;
  const depth=new Float32Array(rw*rh);depth.fill(-Infinity);
  for(const f of faces){
    const rgb=f.color.match(/\d+/g).map(Number);
    for(let k=1;k<f.p.length-1;k++){
      const [a,b,c]=[f.p[0],f.p[k],f.p[k+1]].map(p=>[p[0]*res,p[1]*res,p[2]]);
      const den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);
      if(Math.abs(den)<.00001)continue;
      const minX=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),maxX=Math.min(rw-1,Math.ceil(Math.max(a[0],b[0],c[0])));
      const minY=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),maxY=Math.min(rh-1,Math.ceil(Math.max(a[1],b[1],c[1])));
      const ux=(b[1]-c[1])/den,uy=(c[0]-b[0])/den,vx=(c[1]-a[1])/den,vy=(a[0]-c[0])/den;
      for(let y=minY;y<=maxY;y++){
        let u=ux*(minX+.5-c[0])+uy*(y+.5-c[1]),v=vx*(minX+.5-c[0])+vy*(y+.5-c[1]);
        for(let x=minX;x<=maxX;x++,u+=ux,v+=vx){
          const w=1-u-v;if(u<-.00001||v<-.00001||w<-.00001)continue;
          const z=u*a[2]+v*b[2]+w*c[2],i=y*rw+x;
          if(z>depth[i]){depth[i]=z;const j=i*4;pixels[j]=rgb[0];pixels[j+1]=rgb[1];pixels[j+2]=rgb[2];pixels[j+3]=255;}
        }
      }
    }
  }
  rc.putImageData(img,0,0);ctx.drawImage(rasterCanvas,0,0,W,H);
}
function dimLine(p,q,label,offset){
  const a=[p[0]+offset[0],p[1]+offset[1]],b=[q[0]+offset[0],q[1]+offset[1]];
  line2(p,a,'#53665388');line2(q,b,'#53665388');line2(a,b,'#425642',1.2);
  const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
  for(const v of [a,b])line2([v[0]-dy/len*4,v[1]+dx/len*4],[v[0]+dy/len*4,v[1]-dx/len*4],'#425642',1.5);
  const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;
  ctx.font='600 12px "Segoe UI", sans-serif';const tw=ctx.measureText(label).width+14;
  ctx.fillStyle='#f8faf2';ctx.beginPath();ctx.roundRect(x-tw/2,y-10,tw,20,5);ctx.fill();
  ctx.fillStyle='#344a38';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,x,y);
}
function drawDimensions(P,a,b,h){
  dimLine(P([-a,0,b]),P([a,0,b]),fmt(current.width)+' м',[0,30]);
  dimLine(P([a,0,-b]),P([a,0,b]),fmt(current.depth)+' м',[29,8]);
}
let planMap=null;
function drawPlan(){
  const a=current.width/2,b=current.depth/2,t=floor.thick;
  const top=H<400?105:125,bottom=45;
  const s=Math.min((W-80)/current.width,Math.max(45,H-top-bottom)/current.depth)*zoom;
  const ox=W/2,oy=(top+H-bottom)/2;
  const P=(x,z)=>[ox+x*s,oy+z*s];
  planMap={P,s,inv:(x,y)=>[(x-ox)/s,(y-oy)/s]};
  function rect(x1,z1,x2,z2,c){const p=P(x1,z1),q=P(x2,z2);ctx.fillStyle=c;ctx.fillRect(p[0],p[1],q[0]-p[0],q[1]-p[1]);}
  rect(-a,-b,a,b,'#f8f5e9');
  if(stage===1){const r=selectedRoom();rect(r.x1,r.z1,r.x2,r.z2,'#dbead6');}
  rect(-a,-b,a,-b+t,'#647267');rect(-a,b-t,a,b,'#647267');
  rect(-a,-b,-a+t,b,'#647267');rect(a-t,-b,a,b,'#647267');
  for(const p of partitionSegments()){
    const piece=(l,r,c)=>p.axis==='x'?rect(p.at-t/2,l,p.at+t/2,r,c):rect(l,p.at-t/2,r,p.at+t/2,c);
    piece(p.start,p.end,'#778478');
    if(p.door){
      piece(p.mid-.43,p.mid+.43,'#f8f5e9');
      const base=p.axis==='x'?P(p.at,p.mid-.43):P(p.mid-.43,p.at);
      const end=p.axis==='x'?P(p.at+.86,p.mid-.43):P(p.mid-.43,p.at+.86);
      line2(base,end,'#907c5d',1.5);
    }
  }
  for(const o of floor.openings){
    const l=o.pos-o.width/2,r=o.pos+o.width/2;
    if(o.wall==='front'||o.wall==='back'){
      const z=o.wall==='front'?b-t:-b;
      rect(l,z,r,z+t,'#f8f5e9');
      if(o.type==='window'){line2(P(l,z+t*.35),P(r,z+t*.35),'#56868b',2);line2(P(l,z+t*.65),P(r,z+t*.65),'#56868b',2);}
      else {const sign=o.wall==='front'?-1:1,base=P(l,z+t/2),end=P(l,z+t/2+sign*o.width);line2(base,end,'#786348',2);
        ctx.beginPath();ctx.arc(base[0],base[1],o.width*s,sign<0?-Math.PI/2:0,sign<0?0:Math.PI/2);ctx.strokeStyle='#9d8b6e';ctx.stroke();}
    }else{
      const x=o.wall==='right'?a-t:-a;
      rect(x,l,x+t,r,'#f8f5e9');
      if(o.type==='window'){line2(P(x+t*.35,l),P(x+t*.35,r),'#56868b',2);line2(P(x+t*.65,l),P(x+t*.65,r),'#56868b',2);}
      else line2(P(x,l),P(x+(o.wall==='right'?-1:1)*o.width,l),'#786348',2);
    }
  }
  if(current.stairs!==false&&current.floors.length>1){
    const s=stairsBounds();rect(s.x1,s.z1,s.x2,s.z2,'#d8cbb1');
    for(let i=0;i<=12;i++){const z=s.z1+(s.z2-s.z1)*i/12;line2(P(s.x1,z),P(s.x2,z),'#8e8067');}
    line2(P((s.x1+s.x2)/2,s.back?s.z2:s.z1),P((s.x1+s.x2)/2,s.back?s.z1:s.z2),'#67583f',1.8);
  }
  for(let i=0;i<floor.furniture.length;i++){
    drawFurniturePlan(floor.furniture[i],P,s,i===furnitureIndex);
  }
  if(stage===4)drawElectricalPlan(P,s);
  if(s>8)for(const r of roomList()){
    const p=P((r.x1+r.x2)/2,(r.z1+r.z2)/2);
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#334a39';ctx.font='600 '+Math.min(14,Math.max(9,s*.65))+'px "Segoe UI",sans-serif';
    const max=(r.x2-r.x1)*s-8;
    ctx.fillText(r.name,p[0],p[1]-8,max);
    ctx.font='12px "Segoe UI",sans-serif';ctx.fillStyle='#657565';ctx.fillText(fmt((r.x2-r.x1)*(r.z2-r.z1))+' м²',p[0],p[1]+10,max);
  }
  if(dims){dimLine(P(-a,b),P(a,b),fmt(current.width)+' м',[0,24]);dimLine(P(a,-b),P(a,b),fmt(current.depth)+' м',[25,0]);}
}
function draw(){
  if(!canvas||!canvas.isConnected)return;
  const rect=canvas.getBoundingClientRect();W=rect.width;H=rect.height;if(W<1||H<1)return;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
  ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);
  const grad=ctx.createLinearGradient(0,0,0,H);
  if(mode==='plan'){grad.addColorStop(0,'#edf1e8');grad.addColorStop(1,'#e1e9dc');}
  else{grad.addColorStop(0,'#dce8e7');grad.addColorStop(.48,'#eef0e4');grad.addColorStop(.49,'#dce4d1');grad.addColorStop(1,'#cbd8bd');}
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
  if(mode==='plan'){
    for(let x=0;x<W;x+=20)line2([x,0],[x,H],'#849d7822');
    for(let y=0;y<H;y+=20)line2([0,y],[W,y],'#849d7822');
    drawPlan();
  }else{
    ctx.fillStyle='#b8cbb932';ctx.beginPath();ctx.moveTo(0,H*.46);
    for(let x=0;x<=W+10;x+=10)ctx.lineTo(x,H*.43+Math.sin(x*.012)*H*.018+Math.cos(x*.023)*H*.012);
    ctx.lineTo(W,H*.50);ctx.lineTo(0,H*.50);ctx.fill();
    draw3d();
  }
}
function scheduleDraw(){if(drawPending)return;drawPending=true;requestAnimationFrame(()=>{drawPending=false;draw();});}
let observer;
function render(){
  const scroll=document.querySelector('.sidebar')?.scrollTop||0;
  const app=document.getElementById('app');
  app.innerHTML='<header class="topbar"><div class="brand">'+mark+'<div><div class="brandname">Створ</div><div class="brandtag">House studio</div></div></div><div class="divider"></div>'+
    '<div class="projecthead"><input aria-label="Название проекта" id="projectName" value="'+esc(current.name)+'"><button class="savehint" data-action="workspace" title="Открыть облачную папку"><i class="dot"></i><span data-cloudstatus>'+esc(cloudLabel())+'</span></button></div>'+
    '<div class="actions"><button data-action="news" title="Что нового" aria-label="Что нового">'+ico('list')+'<span class="actionlabel">Что нового</span></button><button class="iconbtn" data-action="undo" title="Отменить" aria-label="Отменить" '+(!undoStack.length?'disabled':'')+'>'+ico('undo')+'</button>'+
    '<button class="iconbtn" data-action="redo" title="Повторить" aria-label="Повторить" '+(!redoStack.length?'disabled':'')+'>'+ico('redo')+'</button>'+
    '<button data-action="projects" title="Мои проекты" aria-label="Мои проекты">'+ico('folder')+'<span class="actionlabel">Мои проекты</span></button>'+
    '<button class="primary" data-action="export" title="Экспорт">'+ico('download')+'<span class="actionlabel">Экспорт</span></button></div></header>'+
    '<nav class="stagebar" aria-label="Этапы проекта">'+stages.map(([n,i],k)=>(k?'<span class="sep"></span>':'')+'<button data-stage="'+k+'" class="'+(stage===k?'active':'')+'" aria-current="'+(stage===k?'step':'false')+'"><span class="num">0'+(k+1)+'</span>'+(k===3&&current.kind==='apartment'?'Потолок':n)+'</button>').join('')+'</nav>'+
    '<main class="workspace"><aside class="sidebar"><div class="panel">'+panel()+'</div><div class="panelnav">'+
    (stage?'<button data-stage="'+(stage-1)+'">← Назад</button>':'<span class="sub">Этап 1 из 6</span>')+
    (stage<5?'<button class="primary" data-stage="'+(stage+1)+'">'+(stage+1===3&&current.kind==='apartment'?'Потолок':stages[stage+1][0])+' →</button>':'<button class="primary" data-action="export">Экспорт</button>')+
    '</div></aside><section class="scene" aria-label="Рабочая сцена"><canvas id="sceneCanvas" aria-label="Интерактивная модель дома"></canvas>'+
    '<div class="scenehead"><div class="seg"><button data-mode="3d" class="'+(mode==='3d'?'active':'')+'">'+ico('box')+' 3D</button><button data-mode="plan" class="'+(mode==='plan'?'active':'')+'">'+ico('plan')+' План</button></div>'+
    '<div class="seg"><button data-action="dims" class="'+(dims?'active':'')+'" title="Размеры" aria-label="Размеры">'+ico('ruler')+'</button>'+
    '<button data-action="cut" class="'+(cut?'active':'')+'" title="Показать выбранный этаж без кровли" aria-label="Показать этаж без кровли">'+ico('layers')+'</button>'+
    '<button data-action="home" title="Сбросить вид" aria-label="Сбросить вид">'+ico('rotate')+'</button></div></div>'+
    '<div class="floorbar"><span>Этаж</span>'+floorControls()+'<button data-action="addfloor" title="Добавить этаж" aria-label="Добавить этаж" '+(current.floors.length>=4?'disabled':'')+'>'+ico('plus')+'</button></div>'+
    '<div class="scenebottom"><div class="hint">'+ico('mouse')+' '+(mode==='3d'?'Тяните для поворота':stage===4?'Нажмите или перетащите точку':roomTool==='furniture'&&furnitureTool?'Нажмите на плане, чтобы поставить предмет':stage===1?'Нажмите комнату · тяните перегородку':'План выбранного этажа')+'</div>'+
    '<div class="zoom"><button data-action="minus" aria-label="Уменьшить">−</button><button data-action="resetzoom">'+Math.round(zoom*100)+'%</button><button data-action="plus" aria-label="Увеличить">+</button></div></div></section></main>';
  const side=document.querySelector('.sidebar');side.scrollTop=scroll;
  const nav=document.querySelector('.stagebar'),active=nav?.querySelector('.active');
  if(nav&&active&&nav.scrollWidth>nav.clientWidth)nav.scrollLeft=active.offsetLeft-nav.offsetLeft-12;
  canvas=document.getElementById('sceneCanvas');
  observer?.disconnect();observer=new ResizeObserver(scheduleDraw);observer.observe(canvas);
  setupCanvas();scheduleDraw();
}
function switchStage(n){
  stage=Math.max(0,Math.min(5,n));selected=Math.min(selected,Math.max(0,floor.openings.length-1));
  roomTool='';furnitureTool='';furnitureIndex=-1;electricalTool='';electricalIndex=-1;
  if(stage===1||stage===4){mode='plan';cut=true;}else {mode='3d';cut=activeFloor<current.floors.length-1&&stage===2;}
  zoom=1;render();const side=document.querySelector('.sidebar');if(side)side.scrollTop=0;
}
function setupCanvas(){
  let drag=null,gesture=null;
  const touches=new Map();
  const touchDistance=()=>{
    const [a,b]=[...touches.values()];
    return Math.hypot(a.x-b.x,a.y-b.y);
  };
  canvas.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch'){
      if(touches.size>=2)return;
      touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(touches.size===2){
        canvas.setPointerCapture(e.pointerId);
        gesture={distance:Math.max(1,touchDistance()),zoom};
        // A pinch must not also move a wall or a piece of furniture.
        if(drag&&JSON.stringify(drag.before)!==JSON.stringify(current)){
          current=drag.before;bindFloor();scheduleDraw();
        }
        drag=null;
        return;
      }
    }
    if(!e.isPrimary||e.button!==0||drag)return;
    const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    drag={pointerId:e.pointerId,x,y,yaw,tilt,kind:mode==='3d'?'orbit':'none',before:clone(current)};
    if(mode==='plan'&&stage===4&&planMap){
      const [u,v]=planMap.inv(x,y);
      if(electricalTool){drag.kind='electrical-place';drag.type=electricalTool;drag.u=u;drag.v=v;}
      else{
        const i=floor.electrical.findIndex(q=>Math.hypot(q.x-u,q.z-v)<Math.max(.25,12/planMap.s));
        if(i>=0){electricalIndex=i;drag.kind='electrical-move';drag.index=i;}
      }
    }
    if(mode==='plan'&&stage===2&&planMap){
      const [u,v]=planMap.inv(x,y),tol=12/planMap.s,a=current.width/2,b=current.depth/2;
      const i=floor.openings.findIndex(o=>{
        const along=o.wall==='front'||o.wall==='back'?u:v;
        const dist=o.wall==='front'?Math.abs(v-b):o.wall==='back'?Math.abs(v+b):o.wall==='right'?Math.abs(u-a):Math.abs(u+a);
        return dist<tol&&Math.abs(along-o.pos)<o.width/2+tol;
      });
      if(i>=0){drag.kind='opening';drag.index=i;selected=i;}
    }
    if(mode==='plan'&&stage===1&&planMap){
      const [u,v]=planMap.inv(x,y),tol=10/planMap.s;
      const fi=floor.furniture.findIndex(f=>{const s=furnitureSize(f);return Math.abs(f.x-u)<=s.w/2&&Math.abs(f.z-v)<=s.d/2;});
      if(fi>=0){drag.kind='furniture';drag.index=fi;drag.dx=floor.furniture[fi].x-u;drag.dz=floor.furniture[fi].z-v;furnitureIndex=fi;}
      else if(roomTool==='furniture'&&furnitureTool){drag.kind='place';drag.type=furnitureTool;drag.u=u;drag.v=v;}
      else{
      const local=layout().extra.find(p=>p.axis==='x'?Math.abs(p.at-u)<tol&&v>=p.start&&v<=p.end:Math.abs(p.at-v)<tol&&u>=p.start&&u<=p.end);
      const xi=floor.partsX.findIndex(p=>Math.abs(p-u)<tol),zi=floor.partsZ.findIndex(p=>Math.abs(p-v)<tol);
      if(local){drag.kind='split';drag.segment=local;}
      else if(xi>=0&&Math.abs(v)<current.depth/2){drag.kind='part';drag.axis='x';drag.index=xi;}
      else if(zi>=0&&Math.abs(u)<current.width/2){drag.kind='part';drag.axis='z';drag.index=zi;}
      else {const r=roomList().find(r=>u>=r.x1&&u<=r.x2&&v>=r.z1&&v<=r.z2);if(r){drag.kind='room';drag.key=r.key;}}
      }
    }
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{
    if(touches.has(e.pointerId)){
      touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(gesture){
        if(touches.size===2){
          zoom=Math.max(.5,Math.min(2.5,gesture.zoom*touchDistance()/gesture.distance));
          updateZoom();scheduleDraw();
        }
        return;
      }
    }
    if(!drag||e.pointerId!==drag.pointerId)return;
    const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(drag.kind==='orbit'){yaw=drag.yaw+(x-drag.x)*.008;tilt=Math.max(.12,Math.min(1.38,drag.tilt+(y-drag.y)*.006));scheduleDraw();}
    if(drag.kind==='electrical-move'&&planMap){
      const [u,v]=planMap.inv(x,y),q=floor.electrical[drag.index],pos=electricalPosition(q.type,u,v);
      if(pos){Object.assign(q,pos);scheduleDraw();}
    }
    if(drag.kind==='part'&&planMap){
      const [u,v]=planMap.inv(x,y),arr=drag.axis==='x'?floor.partsX:floor.partsZ,half=(drag.axis==='x'?current.width:current.depth)/2-floor.thick-.5;
      const low=drag.index?arr[drag.index-1]+floor.thick+.5:-half,high=drag.index<arr.length-1?arr[drag.index+1]-floor.thick-.5:half;
      arr[drag.index]=Math.round(Math.max(low,Math.min(high,drag.axis==='x'?u:v))*20)/20;scheduleDraw();
    }
    if(drag.kind==='split'&&planMap){
      const [u,v]=planMap.inv(x,y),p=drag.segment;
      floor.splits[p.split].ratio=Math.max(.5/(p.hi-p.lo),Math.min(1-.5/(p.hi-p.lo),((p.axis==='x'?u:v)-p.lo)/(p.hi-p.lo)));
      scheduleDraw();
    }
    if(drag.kind==='furniture'&&planMap){
      const [u,v]=planMap.inv(x,y),f=floor.furniture[drag.index],s=furnitureSize(f);
      f.x=Math.max(-current.width/2+floor.thick+s.w/2,Math.min(current.width/2-floor.thick-s.w/2,Math.round((u+drag.dx)*10)/10));
      f.z=Math.max(-current.depth/2+floor.thick+s.d/2,Math.min(current.depth/2-floor.thick-s.d/2,Math.round((v+drag.dz)*10)/10));scheduleDraw();
    }
    if(drag.kind==='opening'&&planMap){
      const [u,v]=planMap.inv(x,y),o=floor.openings[drag.index];
      o.pos=Math.round((o.wall==='front'||o.wall==='back'?u:v)*20)/20;validOpening(o);scheduleDraw();
    }
  });
  const end=e=>{
    if(touches.has(e.pointerId)){
      touches.delete(e.pointerId);
      if(gesture){
        if(!touches.size)gesture=null;
        return;
      }
    }
    if(!drag||e.pointerId!==drag.pointerId)return;
    if(drag.kind==='electrical-place'){const d=drag;drag=null;placeElectrical(d.type,d.u,d.v);return;}
    if(drag.kind==='electrical-move'){
      if(JSON.stringify(drag.before)!==JSON.stringify(current)){undoStack.push(drag.before);redoStack=[];save();}
      drag=null;render();return;
    }
    if(drag?.kind==='room'){roomKey=drag.key;roomTool='';drag=null;render();return;}
    if(drag?.kind==='place'){const d=drag;drag=null;placeFurniture(d.type,d.u,d.v);return;}
    if(drag?.kind==='furniture'){
      if(JSON.stringify(drag.before)!==JSON.stringify(current)){undoStack.push(drag.before);redoStack=[];save();}
      drag=null;roomTool='';furnitureTool='';render();return;
    }
    if(drag?.kind==='opening'&&JSON.stringify(drag.before)===JSON.stringify(current)){drag=null;render();return;}
    if(['part','split','opening'].includes(drag?.kind)&&JSON.stringify(drag.before)!==JSON.stringify(current)){
      undoStack.push(drag.before);redoStack=[];save();drag=null;render();
    }else drag=null;
  };
  canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
  canvas.addEventListener('wheel',e=>{
    if(e.ctrlKey||matchMedia('(pointer: coarse)').matches)return;
    e.preventDefault();zoom=Math.max(.5,Math.min(2.5,zoom*(e.deltaY>0?.92:1.08)));updateZoom();scheduleDraw();
  },{passive:false});
}
function updateZoom(){const b=document.querySelector('[data-action="resetzoom"]');if(b)b.textContent=Math.round(zoom*100)+'%';}
function zoomStep(){return matchMedia('(pointer: coarse)').matches?0.2:0.1;}

function normalize(){
  const bound=(v,l,h)=>Math.max(l,Math.min(h,Number.isFinite(v)?v:l));
  current.width=bound(current.width,4,30);current.depth=bound(current.depth,4,24);
  current.pitch=bound(current.pitch,5,45);current.overhang=bound(current.overhang,0,1.2);
  const active=activeFloor;
  for(let i=0;i<current.floors.length;i++){
    bindFloor(i);
    floor.height=bound(floor.height,2.2,5);floor.thick=bound(floor.thick,.15,.6);
    for(const [key,size] of [['partsX',current.width],['partsZ',current.depth]]){
      const limit=size/2-floor.thick-.5;
      const arr=floor[key].map(v=>bound(v,-limit,limit)).sort((a,b)=>a-b);
      floor[key]=arr.filter((v,i)=>!i||v-arr[i-1]>=floor.thick+.45);
    }
    floor.openings.forEach(o=>{validOpening(o);});
    floor.furniture=floor.furniture.filter(f=>f&&Object.hasOwn(furnitureTypes,f.type)&&Number.isFinite(f.x)&&Number.isFinite(f.z)).slice(0,100);
    for(const f of floor.furniture){
      f.rot=Number.isInteger(f.rot)?((f.rot%4)+4)%4:0;
      const s=furnitureSize(f),x=current.width/2-floor.thick-s.w/2,z=current.depth/2-floor.thick-s.d/2;
      f.x=Math.max(-x,Math.min(x,f.x));f.z=Math.max(-z,Math.min(z,f.z));
    }
    floor.electrical=(Array.isArray(floor.electrical)?floor.electrical:[]).filter(e=>e&&Object.hasOwn(electricalTypes,e.type)&&Number.isFinite(e.x)&&Number.isFinite(e.z)).slice(0,200);
    for(const e of floor.electrical){
      e.x=bound(e.x,-current.width/2+floor.thick,current.width/2-floor.thick);
      e.z=bound(e.z,-current.depth/2+floor.thick,current.depth/2-floor.thick);
      e.height=bound(e.height,.1,floor.height-.02);
      e.axis=e.axis==='z'?'z':'x';e.side=e.side===-1?-1:1;
    }
    floor.splits=floor.splits.filter(s=>s&&typeof s.parent==='string'&&['x','z'].includes(s.axis)&&Number.isFinite(s.ratio)).slice(0,40);
  }
  bindFloor(active);
  selected=Math.max(0,Math.min(selected,floor.openings.length-1));
}
function openModal(kind,group=null){
  closeModal();modal=kind;
  if(kind==='projects')browseGroup=projectGroups.includes(group)?group:(current.group||'Общие');
  const wrap=document.createElement('div');wrap.className='modalback';wrap.id='modalWrap';
  let content='';
  if(kind==='news')content='<h2>Что нового</h2><p class="sub" style="margin-top:5px">История обновлений «Створ».</p>'+
    releaseNotes.map((r,i)=>'<section class="group"><p class="sub">'+esc(r.version)+(i===0?' · Новое обновление':'')+'</p><h3>'+esc(r.title)+'</h3><ul class="news-list">'+r.items.map(n=>'<li>'+esc(n)+'</li>').join('')+'</ul></section>').join('');
  if(kind==='projects')content='<h2>Мои проекты</h2><p class="sub" style="margin-top:5px">Выберите папку. Изменения автоматически сохраняются в облаке.</p>'+
    '<div class="group-tabs">'+projectGroups.map(g=>'<button data-group="'+esc(g)+'" class="'+(g===browseGroup?'primary':'')+'">'+esc(g)+'</button>').join('')+'</div>'+
    '<div class="projectlist" style="margin:15px 0">'+(library.filter(p=>(p.group||'Общие')===browseGroup).map(p=>'<div class="projectitem"><div class="projectinfo"><b>'+esc(p.name)+'</b><p class="sub">'+fmt(p.width*p.depth)+' м² · '+p.floors.length+' эт.'+(p.updatedAt?' · '+esc(new Date(p.updatedAt).toLocaleDateString('ru-RU')):'')+'</p>'+
    (p.group===cloudFolder&&cloudFolder?'<p class="sub">Облачная папка</p>':'<label class="movegroup">Переместить<select data-moveproject="'+esc(p.id)+'">'+projectGroups.map(g=>'<option '+(g===browseGroup?'selected':'')+'>'+esc(g)+'</option>').join('')+'</select></label>')+'</div><div class="projectbuttons"><button class="iconbtn" data-fileproject="'+esc(p.id)+'" title="Скачать файл проекта" aria-label="Скачать файл проекта">'+ico('download')+'</button><button data-load="'+esc(p.id)+'" '+(p.id===current.id?'disabled':'')+'>'+(p.id===current.id?'Открыт':'Открыть')+'</button></div></div>').join('')||'<p class="sub">В этой папке пока нет проектов.</p>')+'</div>'+
    '<button class="wide" data-action="workspace">'+ico('folder')+' Открыть облачную папку</button>'+
    '<div class="row"><button class="primary" data-action="newproject">'+ico('plus')+' Новый проект</button><button data-action="import">'+ico('folder')+' Открыть файл</button></div>';
  if(kind==='export')content='<h2>Экспорт проекта</h2><p class="sub" style="margin-top:5px">Сохраните файл проекта, чтобы продолжить работу позже.</p><div style="margin-top:16px"><button class="wide" data-export="json">'+ico('download')+' Файл проекта .stvor.json</button><button class="wide" style="margin-top:8px" data-export="svg">'+ico('plan')+' План текущего этажа SVG</button></div>';
  if(kind==='workspace')content='<h2>Облачная папка</h2><p class="sub" style="margin-top:8px">Введите одинаковое имя на телефоне и компьютере. Проекты этой папки будут видны всем, кто знает её имя.</p>'+
    '<form id="cloudForm" style="margin-top:15px"><label class="field">Имя папки<input type="text" name="folder" maxlength="32" required placeholder="Например, test" value="'+esc(cloudFolder)+'"></label>'+
    '<p class="sub" style="margin-top:8px">При открытии локальные проекты с таким именем папки будут отправлены в облако.</p>'+
    '<p class="sub" id="cloudError" role="status" style="margin-top:8px"></p><button class="primary wide" style="margin-top:10px" type="submit">Открыть и синхронизировать</button></form>';
  wrap.innerHTML='<div class="modal" role="dialog" aria-modal="true">'+content+'<button class="wide" style="margin-top:14px" data-action="close">Закрыть</button></div>';
  document.body.append(wrap);wrap.addEventListener('click',e=>{if(e.target===wrap)closeModal();});
}
function closeModal(){
  if(modal==='news'){try{localStorage.setItem('stvor-read-release',releaseNotes[0].version);}catch{}}
  document.getElementById('modalWrap')?.remove();modal='';
}
function cloudLabel(){
  if(!cloudFolder||folderName(current.group)!==folderName(cloudFolder))return 'Папка: '+(current.group||'Общие')+' · открыть облако';
  return 'Облако: '+cloudFolder+' · '+({saved:'сохранено',saving:'сохранение…',offline:'нет связи',local:'подключение…'}[cloudState]||'подключение…');
}
function setCloudState(state){
  cloudState=state;
  const el=document.querySelector('[data-cloudstatus]');if(el)el.textContent=cloudLabel();
}
function persistPending(){
  try{localStorage.setItem('stvor-cloud-pending-v1',JSON.stringify(cloudPending));}catch{notify('Не удалось сохранить очередь синхронизации');}
}
function queueCloud(project){
  const key=folderName(project.group)+'/'+project.id;
  cloudPending[key]=clone(project);persistPending();setCloudState('saving');
  clearTimeout(cloudTimer);cloudTimer=setTimeout(syncCloud,800);
}
async function cloudRequest(folder,project){
  const url='/api/projects?folder='+encodeURIComponent(folder);
  const response=await fetch(url,project?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({folder,project})}:{cache:'no-store'});
  if(!response.ok)throw new Error('Cloud unavailable');
  return response.json();
}
function usableCloudProject(p){
  return p&&typeof p.id==='string'&&typeof p.name==='string'&&Number.isFinite(p.width)&&Number.isFinite(p.depth)&&
    Array.isArray(p.floors)&&p.floors.length>0&&p.floors.length<=4&&p.floors.every(f=>f&&Array.isArray(f.partsX)&&Array.isArray(f.partsZ)&&Array.isArray(f.openings)&&f.rooms&&Number.isFinite(f.height)&&Number.isFinite(f.thick));
}
const modified = p => Date.parse(p?.updatedAt||'')||0;
async function migrateLocalProjects(){
  let done=false;try{done=localStorage.getItem('stvor-cloud-migration-v2')==='done';}catch{}
  if(done)return;
  const groups=[...new Set(library.filter(p=>!p.isTemplate).map(p=>folderName(p.group||'Общие')))];
  for(const group of groups){
    const {projects}=await cloudRequest(group);
    if(!Array.isArray(projects))throw new Error('Invalid cloud response');
    const remote=new Map(projects.filter(usableCloudProject).map(p=>[p.id,p]));
    for(const p of library.filter(p=>folderName(p.group||'Общие')===group&&!p.isTemplate)){
      const r=remote.get(p.id);
      if(!r||modified(p)>modified(r))queueCloud(p);
    }
  }
  try{localStorage.setItem('stvor-cloud-migration-v2','done');}catch{}
}
async function syncCloud(){
  if(cloudBusy||(!cloudFolder&&!Object.keys(cloudPending).length))return;
  cloudBusy=true;
  try{
    await migrateLocalProjects();
    for(const [key,p] of Object.entries(cloudPending)){
      await cloudRequest(p.group,p);
      if(JSON.stringify(cloudPending[key])===JSON.stringify(p)){delete cloudPending[key];persistPending();}
    }
    if(cloudFolder){
      const {projects}=await cloudRequest(cloudFolder);
      let changed=false,activeChanged=false;
      for(const raw of projects||[]){
        if(!usableCloudProject(raw))continue;
        const p=upgrade({...raw,group:cloudFolder}),i=library.findIndex(q=>q.id===p.id);
        if(cloudPending[folderName(cloudFolder)+'/'+p.id]||cloudPending[cloudFolder+'/'+p.id])continue;
        if(p.id===current.id){
          if(modified(p)>modified(current)&&!modal&&!document.hidden&&Date.now()-lastInteraction>2500){
            current=clone(p);bindFloor();roomKey='';furnitureIndex=-1;activeChanged=true;changed=true;
          }
        }else if(i<0){library.push(p);changed=true;}
        else if(modified(p)>modified(library[i])){library[i]=p;changed=true;}
      }
      if(changed)save(false);
      if(activeChanged){normalize();render();}
    }
    setCloudState(Object.keys(cloudPending).length?'saving':'saved');
  }catch{setCloudState('offline');}
  finally{cloudBusy=false;if(cloudState!=='offline'&&Object.keys(cloudPending).length){clearTimeout(cloudTimer);cloudTimer=setTimeout(syncCloud,1000);}}
}
async function enterCloudFolder(name){
  const error=document.getElementById('cloudError');
  name=folderName(name);
  if(!validFolder(name)){if(error)error.textContent='Используйте буквы, цифры, пробел, дефис или подчёркивание.';return;}
  if(error)error.textContent='Подключение…';
  try{
    const {projects}=await cloudRequest(name);
    if(!Array.isArray(projects))throw new Error();
    registerGroup(name);name=canonicalGroup(name);
    const local=library.filter(p=>folderName(p.group)===name);
    const remote=projects.filter(usableCloudProject).map(p=>upgrade({...p,group:name}));
    const merged=new Map(remote.map(p=>[p.id,p]));
    const uploads=[];
    for(const p of local){
      const r=merged.get(p.id);
      if(!r||modified(p)>modified(r)){const copy={...clone(p),group:name};merged.set(p.id,copy);uploads.push(copy);}
    }
    library=library.filter(p=>folderName(p.group)!==name);
    library.push(...merged.values());
    cloudFolder=name;localStorage.setItem('stvor-cloud-folder-v1',name);
    for(const p of uploads)queueCloud(p);
    const first=[...merged.values()].sort((a,b)=>modified(b)-modified(a))[0];
    if(first)current=clone(first);
    else {current=fresh();current.floors=[makeFloor()];current.name='Новый дом';current.group=name;}
    bindFloor(0);selected=0;roomKey='';undoStack=[];redoStack=[];
    if(first)save(false);else save();
    closeModal();switchStage(0);await syncCloud();
  }catch{if(error)error.textContent='Облачное хранилище недоступно. Проверьте подключение Upstash Redis в Vercel.';}
}
document.addEventListener('submit',e=>{
  if(e.target.id!=='cloudForm')return;
  e.preventDefault();enterCloudFolder(new FormData(e.target).get('folder'));
});
for(const event of ['pointerdown','keydown','input'])document.addEventListener(event,()=>{lastInteraction=Date.now();},{capture:true});
window.addEventListener('focus',syncCloud);
window.addEventListener('online',syncCloud);
window.addEventListener('offline',()=>setCloudState('offline'));
setInterval(syncCloud,15000);
function downloadFile(text,type,ext,name=current.name){
  const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');
  a.href=url;a.download=String(name).replace(/[\\/:*?"<>|]/g,'_')+'.'+ext;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function svgPlan(){
  const a=current.width/2,b=current.depth/2,t=floor.thick,s=35,pad=65;
  const w=current.width*s+pad*2,h=current.depth*s+pad*2;
  const X=x=>(x+a)*s+pad,Y=z=>(z+b)*s+pad;
  const rect=(x,z,ww,dd,c)=>'<rect x="'+X(x)+'" y="'+Y(z)+'" width="'+ww*s+'" height="'+dd*s+'" fill="'+c+'"/>';
  let body=rect(-a,-b,current.width,current.depth,'#f8f5e9')+rect(-a,-b,current.width,t,'#647267')+rect(-a,b-t,current.width,t,'#647267')+rect(-a,-b,t,current.depth,'#647267')+rect(a-t,-b,t,current.depth,'#647267');
  for(const p of partitionSegments()){
    body+=p.axis==='x'?rect(p.at-t/2,p.start,t,p.end-p.start,'#778478'):rect(p.start,p.at-t/2,p.end-p.start,t,'#778478');
    if(p.door)body+=p.axis==='x'?rect(p.at-t/2,p.mid-.43,t,.86,'#f8f5e9'):rect(p.mid-.43,p.at-t/2,.86,t,'#f8f5e9');
  }
  for(const o of floor.openings){
    const l=o.pos-o.width/2;
    if(o.wall==='front'||o.wall==='back'){
      const z=o.wall==='front'?b-t:-b;body+=rect(l,z,o.width,t,'#f8f5e9')+rect(l,z+t*.42,o.width,t*.16,o.type==='window'?'#56868b':'#876a49');
    }else{
      const x=o.wall==='right'?a-t:-a;body+=rect(x,l,t,o.width,'#f8f5e9')+rect(x+t*.42,l,t*.16,o.width,o.type==='window'?'#56868b':'#876a49');
    }
  }
  if(current.stairs!==false&&current.floors.length>1){
    const s=stairsBounds();body+=rect(s.x1,s.z1,s.x2-s.x1,s.z2-s.z1,'#d8cbb1');
    for(let i=0;i<12;i++)body+=rect(s.x1,s.z1+(s.z2-s.z1)*i/12,s.x2-s.x1,.018,'#8e8067');
  }
  for(const f of floor.furniture){
    const t=furnitureTypes[f.type];
    body+='<g transform="translate('+X(f.x)+' '+Y(f.z)+') rotate('+((f.rot||0)*90)+') scale('+s+') translate('+(-t.w/2)+' '+(-t.d/2)+')" stroke="#7f735f" stroke-width=".025">';
    for(const p of furniturePlanParts(f.type)){
      if(p.kind==='rect')body+='<rect x="'+p.x+'" y="'+p.z+'" width="'+p.w+'" height="'+p.d+'" fill="'+p.c+'"/>';
      else if(p.kind==='circle')body+='<circle cx="'+p.x+'" cy="'+p.z+'" r="'+p.r+'" fill="'+p.c+'"/>';
      else body+='<line x1="'+p.x+'" y1="'+p.z+'" x2="'+p.xx+'" y2="'+p.zz+'"/>';
    }
    body+='</g>';
  }
  for(const e of floor.electrical){
    const t=electricalTypes[e.type];if(!t)continue;
    body+='<g transform="translate('+X(e.x)+' '+Y(e.z)+') rotate('+(!t.ceiling&&e.axis==='x'?90:0)+')" stroke="#94651e" stroke-width="1.5" fill="'+t.color+'">';
    body+=t.ceiling?(e.type==='panel'?'<rect x="-7" y="-7" width="14" height="14"/>':'<circle r="7"/>'):'<rect x="-10" y="-5" width="20" height="10"/>';
    body+='</g>';
  }
  for(const r of roomList()){
    const x=X((r.x1+r.x2)/2),y=Y((r.z1+r.z2)/2);
    body+='<text x="'+x+'" y="'+(y-3)+'" text-anchor="middle" font-size="13">'+esc(r.name)+'</text><text x="'+x+'" y="'+(y+14)+'" text-anchor="middle" font-size="11">'+fmt((r.x2-r.x1)*(r.z2-r.z1))+' м²</text>';
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect width="100%" height="100%" fill="#fff"/><g font-family="Arial,sans-serif" fill="#334a39">'+body+
    '<text x="'+w/2+'" y="'+(h-20)+'" text-anchor="middle">'+esc(current.name)+' · этаж '+(activeFloor+1)+' · '+fmt(current.width)+' × '+fmt(current.depth)+' м</text></g></svg>';
}
function exportAs(type){
  if(type==='json')downloadFile(JSON.stringify(current,null,2),'application/json','stvor.json');
  else downloadFile(svgPlan(),'image/svg+xml','этаж-'+(activeFloor+1)+'.svg');
  closeModal();notify('Файл подготовлен');
}
function addPartition(axis){
  const arr=axis==='x'?floor.partsX:floor.partsZ,size=axis==='x'?current.width:current.depth;
  if(arr.length>=4){notify('Не более четырёх перегородок по оси');return;}
  const bounds=[-size/2+floor.thick,...arr,size/2-floor.thick];
  let best=0;for(let i=1;i<bounds.length-1;i++)if(bounds[i+1]-bounds[i]>bounds[best+1]-bounds[best])best=i;
  if(bounds[best+1]-bounds[best]<1.5){notify('Недостаточно места для перегородки');return;}
  change(()=>{const old=roomList();arr.push(Math.round((bounds[best]+bounds[best+1])*10)/20);arr.sort((a,b)=>a-b);remapRooms(old);});
}
function switchFloor(n){
  bindFloor(n);selected=0;roomKey='';roomTool='';furnitureTool='';furnitureIndex=-1;electricalIndex=-1;
  if(mode==='3d')cut=stage===1||stage===4||activeFloor<current.floors.length-1;
  zoom=1;render();document.querySelector('.sidebar').scrollTop=0;
}
function addFloor(copy=false){
  if(current.floors.length>=4)return;
  change(()=>{
    const f=copy?clone(floor):makeFloor();f.height=floor.height;f.thick=floor.thick;f.wall=floor.wall;
    if(!copy)f.openings=floor.openings.filter(o=>o.type==='window').map(o=>clone(o));
    current.floors.push(f);bindFloor(current.floors.length-1);roomKey='';selected=0;
  });
  cut=false;switchStage(1);notify('Добавлен этаж '+(activeFloor+1));
}
function splitRoom(axis){
  const r=selectedRoom(),size=axis==='x'?r.x2-r.x1:r.z2-r.z1;
  if(size<2.1||floor.splits.length>=40){notify('Для новой комнаты недостаточно места');return;}
  change(()=>{
    floor.splits.push({parent:r.key,axis,ratio:.5});
    floor.rooms[r.key+'/0']=r.name;floor.rooms[r.key+'/1']='Новая комната';
    roomKey=r.key+'/1';roomTool='';
  });
  if(window.innerWidth<=640)document.querySelector('.scene').scrollIntoView({block:'start',behavior:'smooth'});
}
function mergeRoom(){
  const r=selectedRoom(),parent=r.key.slice(0,r.key.lastIndexOf('/'));
  const a=roomList().find(q=>q.key===parent+'/0'),b=roomList().find(q=>q.key===parent+'/1');
  if(!a||!b)return;
  change(()=>{
    const i=floor.splits.findIndex(s=>s.parent===parent);if(i<0)return;
    floor.splits.splice(i,1);floor.rooms[parent]=a.name;
    delete floor.rooms[parent+'/0'];delete floor.rooms[parent+'/1'];roomKey=parent;roomTool='';
  });
}
function addOpening(type){
  const width=type==='door'?1:1.5;
  let pos=null,wall='front';
  for(const w of Object.keys(wallNames)){
    const len=wallLength(w);
    for(let v=-len/2+floor.thick+width/2+.1;v<=len/2-floor.thick-width/2-.1;v+=.1){
      if(!floor.openings.some(o=>o.wall===w&&Math.abs(o.pos-v)<(o.width+width)/2+.15)){pos=Math.round(v*20)/20;wall=w;break;}
    }
    if(pos!==null)break;
  }
  if(pos===null){notify('На наружных стенах нет свободного места');return;}
  change(()=>{floor.openings.push({wall,type,pos,width,height:type==='door'?2.1:1.3,sill:type==='door'?0:.85});selected=floor.openings.length-1;});
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  const d=b.dataset;
  if(d.electrical){electricalTool=d.electrical;electricalIndex=-1;mode='plan';render();if(window.innerWidth<=640)document.querySelector('.scene').scrollIntoView({block:'start',behavior:'smooth'});return;}
  if(d.selectelectrical!==undefined){electricalIndex=+d.selectelectrical;electricalTool='';render();return;}
  if(d.group){openModal('projects',d.group);return;}
  if(d.fileproject){const p=library.find(p=>p.id===d.fileproject);if(p){downloadFile(JSON.stringify(p,null,2),'application/json','stvor.json',p.name);notify('Файл проекта подготовлен');}return;}
  if(d.furniture){furnitureTool=d.furniture;roomTool='furniture';furnitureIndex=-1;mode='plan';render();notify('Нажмите на плане, чтобы поставить предмет');if(window.innerWidth<=640)document.querySelector('.scene').scrollIntoView({block:'start',behavior:'smooth'});return;}
  if(d.floor!==undefined){switchFloor(+d.floor);return;}
  if(d.selectroom!==undefined){roomKey=d.selectroom;roomTool='';render();return;}
  if(d.split){splitRoom(d.split);return;}
  if(d.stage!==undefined){switchStage(+d.stage);return;}
  if(d.mode){mode=d.mode;if(mode==='3d'&&(stage===1||stage===4))cut=true;zoom=1;render();return;}
  if(d.choice){change(()=>{const obj=d.choice==='wall'?floor:current;obj[d.choice]=Number.isNaN(Number(d.val))?d.val:Number(d.val);});return;}
  if(d.addpart){addPartition(d.addpart);return;}
  if(d.delpart){const [axis,i]=d.delpart.split(':');change(()=>{const old=roomList();(axis==='x'?floor.partsX:floor.partsZ).splice(+i,1);remapRooms(old);});return;}
  if(d.addopening){addOpening(d.addopening);return;}
  if(d.selectopening!==undefined){selected=+d.selectopening;render();return;}
  if(d.removeopening!==undefined){change(()=>floor.openings.splice(selected,1));return;}
  if(d.export){exportAs(d.export);return;}
  if(d.load){const p=library.find(p=>p.id===d.load);if(p){current=clone(p);cloudFolder=canonicalGroup(current.group||'Общие');try{localStorage.setItem('stvor-cloud-folder-v1',cloudFolder);}catch{}bindFloor(0);undoStack=[];redoStack=[];selected=0;roomKey='';save(false);closeModal();switchStage(0);syncCloud();}return;}
  switch(d.action){
    case 'undo':undo();break;
    case 'redo':redo();break;
    case 'projects':openModal('projects');break;
    case 'news':openModal('news');break;
    case 'stop-electrical':electricalTool='';render();break;
    case 'delete-electrical':if(floor.electrical[electricalIndex])change(()=>{floor.electrical.splice(electricalIndex,1);electricalIndex=-1;});break;
    case 'workspace':openModal('workspace');break;
    case 'export':openModal('export');break;
    case 'close':closeModal();break;
    case 'newproject':current=fresh();current.floors=[makeFloor()];current.group=browseGroup;bindFloor(0);current.name='Новый дом '+(library.length+1);undoStack=[];redoStack=[];selected=0;roomKey='';save();closeModal();switchStage(0);break;
    case 'addfloor':addFloor();break;
    case 'copyfloor':addFloor(true);break;
    case 'removefloor':if(current.floors.length>1&&activeFloor===current.floors.length-1){change(()=>{current.floors.pop();bindFloor();roomKey='';});notify('Этаж удалён');}break;
    case 'addroom':roomTool='split';mode='plan';render();break;
    case 'cancelroom':roomTool='';render();break;
    case 'furniture':roomTool=roomTool==='furniture'?'':'furniture';furnitureTool='';render();break;
    case 'cancelfurniture':roomTool='';furnitureTool='';render();break;
    case 'rotatefurniture':if(floor.furniture[furnitureIndex])change(()=>floor.furniture[furnitureIndex].rot=(floor.furniture[furnitureIndex].rot+1)%4);break;
    case 'deletefurniture':if(floor.furniture[furnitureIndex])change(()=>{floor.furniture.splice(furnitureIndex,1);furnitureIndex=-1;});break;
    case 'mergeroom':mergeRoom();break;
    case 'import':document.getElementById('importFile').click();break;
    case 'dims':dims=!dims;render();break;
    case 'cut':cut=!cut;mode='3d';render();break;
    case 'home':yaw=.62;tilt=.52;zoom=1;cut=false;render();break;
    case 'minus':zoom=Math.max(.5,Math.round((zoom-zoomStep())*100)/100);updateZoom();scheduleDraw();break;
    case 'plus':zoom=Math.min(2.5,Math.round((zoom+zoomStep())*100)/100);updateZoom();scheduleDraw();break;
    case 'resetzoom':zoom=1;updateZoom();scheduleDraw();break;
  }
});
document.addEventListener('change',e=>{
  const el=e.target,d=el.dataset;
  if(d.electricalheight!==undefined&&floor.electrical[electricalIndex]){
    const n=Number(el.value);if(Number.isFinite(n))change(()=>floor.electrical[electricalIndex].height=n);return;
  }
  if(d.moveproject){const p=library.find(p=>p.id===d.moveproject);if(p&&projectGroups.includes(el.value)){p.group=el.value;p.updatedAt=new Date().toISOString();if(p.id===current.id){current.group=p.group;current.updatedAt=p.updatedAt;cloudFolder=canonicalGroup(p.group);try{localStorage.setItem('stvor-cloud-folder-v1',cloudFolder);}catch{}}save(false);queueCloud(p);render();openModal('projects',browseGroup);}return;}
  if(el.id==='projectName'){change(()=>current.name=el.value.trim().slice(0,70)||'Без названия',false);return;}
  if(d.num){const v=Number(el.value);change(()=>{
    const obj=['height','thick'].includes(d.num)?floor:current,old=obj[d.num];if(el.value!==''&&Number.isFinite(v)){
      if(d.num==='width'||d.num==='depth'){
        const ratio=Math.max(+el.min,Math.min(+el.max,v))/old;
        for(const f of current.floors){
          const arr=d.num==='width'?f.partsX:f.partsZ;for(let i=0;i<arr.length;i++)arr[i]*=ratio;
          f.openings.filter(o=>d.num==='width'?['front','back'].includes(o.wall):['left','right'].includes(o.wall)).forEach(o=>o.pos*=ratio);
        }
      }
      obj[d.num]=Math.max(+el.min,Math.min(+el.max,v));
    }
  },false);return;}
  if(d.part){const [axis,i]=d.part.split(':');const v=Number(el.value);
    change(()=>{const arr=axis==='x'?floor.partsX:floor.partsZ,half=(axis==='x'?current.width:current.depth)/2-floor.thick-.5;
      const low=+i?arr[+i-1]+floor.thick+.45:-half,high=+i<arr.length-1?arr[+i+1]-floor.thick-.45:half;
      if(el.value!==''&&Number.isFinite(v))arr[+i]=Math.max(low,Math.min(high,v));},false);return;}
  if(d.room){change(()=>floor.rooms[d.room]=el.value.trim().slice(0,45),false);return;}
  if(d.roomtype!==undefined&&el.value){
    const r=selectedRoom();change(()=>floor.rooms[r.key]=el.value,false);
    const input=document.querySelector('[data-room]');if(input)input.value=el.value;el.value='';return;
  }
  if(d.passages!==undefined){change(()=>floor.passages=el.checked,false);return;}
  if(d.stairs!==undefined){change(()=>current.stairs=el.checked,false);return;}
  if(d.staircorner!==undefined){change(()=>current.stairsCorner=el.value,false);return;}
  if(d.opening&&floor.openings[selected]){
    change(()=>{const o=floor.openings[selected];if(d.opening==='wall'&&wallNames[el.value])o.wall=el.value;
      else if(el.value!==''&&Number.isFinite(Number(el.value)))o[d.opening]=Number(el.value);},false);return;
  }
  if(el.id==='importFile'&&el.files[0])importProject(el.files[0]);
});
document.addEventListener('input',e=>{
  if(e.target.id==='projectName'){
    current.name=e.target.value.slice(0,70)||'Без названия';
    save();
  }
});
async function importProject(file){
  try{
    let p=JSON.parse(await file.text());
    if(!p||!Number.isFinite(p.width)||!Number.isFinite(p.depth))throw Error();
    p=upgrade(p);
    const q=fresh();q.kind=p.kind;for(const k of ['width','depth','pitch','overhang'])if(Number.isFinite(p[k]))q[k]=p[k];
    q.group=projectGroups.includes(browseGroup)?browseGroup:'Общие';
    q.name=String(p.name||'Импортированный дом').slice(0,70);
    if(['gable','shed','flat'].includes(p.roof))q.roof=p.roof;
    if(Number.isInteger(p.roofColor)&&roofs[p.roofColor])q.roofColor=p.roofColor;
    q.stairs=p.stairs!==false;
    if(['backRight','backLeft','frontRight','frontLeft'].includes(p.stairsCorner))q.stairsCorner=p.stairsCorner;
    q.floors=p.floors.map(f=>{
      const g=makeFloor();for(const k of ['height','thick'])if(Number.isFinite(f[k]))g[k]=f[k];
      if(Number.isInteger(f.wall)&&palettes[f.wall])g.wall=f.wall;
      g.passages=f.passages!==false;
      g.partsX=Array.isArray(f.partsX)?f.partsX.filter(Number.isFinite).slice(0,4).sort((a,b)=>a-b):[];
      g.partsZ=Array.isArray(f.partsZ)?f.partsZ.filter(Number.isFinite).slice(0,4).sort((a,b)=>a-b):[];
      if(f.rooms&&typeof f.rooms==='object')for(const [k,v] of Object.entries(f.rooms))if(/^\d+:\d+(\/[01])*$/.test(k))g.rooms[k]=String(v).slice(0,45);
      g.splits=Array.isArray(f.splits)?f.splits.filter(s=>s&&typeof s.parent==='string'&&['x','z'].includes(s.axis)&&Number.isFinite(s.ratio)).slice(0,40).map(s=>({parent:s.parent,axis:s.axis,ratio:s.ratio})):[];
      g.furniture=Array.isArray(f.furniture)?f.furniture.filter(v=>v&&Object.hasOwn(furnitureTypes,v.type)&&Number.isFinite(v.x)&&Number.isFinite(v.z)).slice(0,100).map(v=>({type:v.type,x:v.x,z:v.z,rot:v.rot})):[];
      g.electrical=Array.isArray(f.electrical)?f.electrical.filter(v=>v&&Object.hasOwn(electricalTypes,v.type)&&Number.isFinite(v.x)&&Number.isFinite(v.z)).slice(0,200).map(v=>({type:v.type,x:v.x,z:v.z,height:v.height,axis:v.axis,side:v.side})):[];
      g.openings=Array.isArray(f.openings)?f.openings.filter(o=>o&&Object.hasOwn(wallNames,o.wall)&&['door','window'].includes(o.type)&&['pos','width','height','sill'].every(k=>Number.isFinite(o[k]))).slice(0,60).map(o=>({wall:o.wall,type:o.type,pos:o.pos,width:o.width,height:o.height,sill:o.sill})):[];
      return g;
    });
    current=q;bindFloor(0);selected=0;roomKey='';normalize();undoStack=[];redoStack=[];save();closeModal();switchStage(0);notify('Проект импортирован');
  }catch{notify('Не удалось прочитать файл проекта');}
  document.getElementById('importFile').value='';
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeModal();
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){
    e.preventDefault();if(e.shiftKey)redo();else undo();
  }
});
const fileInput=document.createElement('input');fileInput.type='file';fileInput.id='importFile';fileInput.accept='.json,application/json';fileInput.hidden=true;document.body.append(fileInput);
normalize();save(false);render();
try{if(localStorage.getItem('stvor-read-release')!==releaseNotes[0].version)setTimeout(()=>{if(!modal)openModal('news');},300);}catch{}
if(cloudFolder||Object.keys(cloudPending).length)setTimeout(syncCloud,0);
