/* Shared behaviour: theme toggle, hero typewriter, invoice demo tabs, lease demo, contact form.
   Every block checks its elements exist, so the same file works on every page. */
(function(){
  var r=document.documentElement;

  /* theme toggle: light is the default, the choice is remembered */
  var b=document.getElementById('theme');
  if(b){
    var label=function(){b.textContent=r.dataset.theme==='dark'?'Light':'Dark'};
    label();
    b.addEventListener('click',function(){
      r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';label();
      try{localStorage.setItem('theme',r.dataset.theme)}catch(e){}
    });
  }

  /* hero typewriter: cycles document types, ends each loop on "documents".
     Skipped for people who ask for reduced motion; screen readers get the full sentence. */
  var w=document.getElementById('word');
  if(w && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)){
    var words=['invoices','leases','forms','documents'], i=0, txt=w.textContent, del=true;
    i=words.length-1;
    var tick=function(){
      var target=words[i];
      txt=del?txt.slice(0,-1):target.slice(0,txt.length+1);
      w.textContent=txt;
      var d=del?45:95;
      if(!del&&txt===target){d=target==='documents'?3200:1500;del=true}
      else if(del&&txt===''){del=false;i=(i+1)%words.length;d=280}
      setTimeout(tick,d);
    };
    setTimeout(tick,2200);
  }

  /* invoice demo tabs */
  var tabs=document.querySelectorAll('.inv-tabs [role=tab]');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(o){var on=o===t;o.setAttribute('aria-selected',on);document.getElementById(o.getAttribute('aria-controls')).hidden=!on;});
  });});

  /* lease demo: hover or tap a JSON field to light up its clause */
  var box=document.querySelector('.demo-box');
  if(box){
    r.classList.add('js-demo');
    var show=function(k){
      box.querySelectorAll('.on').forEach(function(e){e.classList.remove('on')});
      box.classList.toggle('has-on',!!k);
      if(k) box.querySelectorAll('[data-f="'+k+'"]').forEach(function(e){e.classList.add('on')});
    };
    box.querySelectorAll('.json li[data-f]').forEach(function(li){
      li.tabIndex=0; li.setAttribute('role','button');
      li.setAttribute('aria-label','Show source clause for '+li.dataset.f);
      li.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')show(li.dataset.f)});
      li.addEventListener('focus',function(){show(li.dataset.f)});
      li.addEventListener('click',function(){show(li.dataset.f)});
    });
    box.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')show(null)});
  }

  /* contact form (Web3Forms) */
  var form=document.getElementById('contactForm');
  if(form && window.fetch && window.FormData){
    var btn=document.getElementById('submitBtn'), msg=document.getElementById('formMsg');
    form.addEventListener('submit',function(e){
      e.preventDefault();
      btn.disabled=true; btn.textContent='Sending...'; msg.textContent='';
      fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}})
        .then(function(r){return r.json()})
        .then(function(d){
          if(d.success){form.reset();msg.textContent='Sent. I will reply by email.'}
          else msg.textContent='That did not go through. Please email viveksharma0805@gmail.com.';
        })
        .catch(function(){msg.textContent='Network error. Please email viveksharma0805@gmail.com.'})
        .then(function(){btn.disabled=false;btn.textContent='Send message'});
    });
  }
})();
