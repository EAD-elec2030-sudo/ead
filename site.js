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
