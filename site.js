/* lightbox */
(function(){
 var links=[].slice.call(document.querySelectorAll('[data-lb]')),lb=document.getElementById('lb'),im=lb.querySelector('img'),cp=lb.querySelector('p'),cur=0;
 function show(i){cur=(i+links.length)%links.length;var a=links[cur],f=a.closest('figure');im.src=a.getAttribute('href');im.alt=a.querySelector('img').alt;cp.textContent=f.querySelector('figcaption b').textContent+' - '+f.querySelector('figcaption span').textContent;lb.classList.add('on')}
 links.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();show(i)})});
 lb.addEventListener('click',function(e){if(e.target===lb||e.target.tagName==='BUTTON')lb.classList.remove('on')});
 document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');else if(e.key==='ArrowRight')show(cur+1);else if(e.key==='ArrowLeft')show(cur-1)});
})();
/* version information from the signed update file (latest.json). Nothing is shown until a release is published. */
(function(){
 var $=function(id){return document.getElementById(id)};
 fetch('latest.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():Promise.reject()}).then(function(m){
  var p=JSON.parse(m.payload); if(!p||!p.version) return;
  $('v').textContent=p.version; $('vd').textContent=p.date||''; $('vs').textContent=(p.size/1048576).toFixed(1)+' MB'; $('vh').textContent=p.sha256; $('meta').classList.add('on');
  if(/^https:\/\//i.test(p.url||'')) $('dl').href=p.url;
  var box=$('rels'),all=[{version:p.version,date:p.date,notes:p.notes}].concat((p.history||[]).map(function(r){return {version:r.version,date:r.date,notes:(r.notes||[]).filter(function(t){return !/Drawing on the architectural plan|another office|fire alarm|drawing steps|^Lite edition|load estimate|estimate the loads|architectural plan/i.test(t)})}}));
  all.forEach(function(r){var d=document.createElement('div');d.className='rel';var h=document.createElement('h4');h.textContent='Version '+r.version;var s=document.createElement('small');s.textContent=r.date||'';h.appendChild(s);d.appendChild(h);var u=document.createElement('ul');(r.notes||[]).forEach(function(t){var li=document.createElement('li');li.textContent=t;u.appendChild(li)});d.appendChild(u);box.appendChild(d)});
  $('news').classList.add('on');
 }).catch(function(){});
})();
/* number of downloads of EAD-Setup.exe, all versions, counted by GitHub. Hidden when GitHub does not answer. */
(function(){
 fetch('https://api.github.com/repos/EAD-elec2030-sudo/ead/releases?per_page=100').then(function(r){return r.ok?r.json():Promise.reject()}).then(function(L){
  var n=0; L.forEach(function(r){(r.assets||[]).forEach(function(a){if(a.name==='EAD-Setup.exe')n+=a.download_count})});
  if(!n) return; document.getElementById('dln').textContent=n.toLocaleString('en-US'); document.getElementById('dlc').classList.add('on');
 }).catch(function(){});
})();
/* the eight videos: each part starts when the one before it ends; one video stops the other */
[['nv','nl'],['sv','sl'],['pv','pl'],['dv','gl'],['hv','hl'],['tv','tl']].forEach(function(q){
 var v=document.getElementById(q[0]),B=[].slice.call(document.querySelectorAll('#'+q[1]+' button')); if(!v) return;
 function go(i){B.forEach(function(b,k){b.classList.toggle('on',k===i)}); v.src=B[i].getAttribute('data-v'); v.play().catch(function(){})}
 B.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});
 v.addEventListener('play',function(){['nv','sv','pv','dv','hv','tv'].forEach(function(k){var w=document.getElementById(k);if(w&&w!==v)w.pause()})});
 v.addEventListener('ended',function(){for(var i=0;i<B.length-1;i++)if(B[i].classList.contains('on')){go(i+1);return}});
});
