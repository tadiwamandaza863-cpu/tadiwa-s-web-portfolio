document.addEventListener('DOMContentLoaded', function() {
try {
  var bar = document.getElementById('scrollBar');
  function upBar(){ if(!bar)return; var s=window.scrollY,h=document.documentElement.scrollHeight-window.innerHeight; bar.style.width=(h>0?(s/h*100):0)+'%'; }
  window.addEventListener('scroll',upBar,{passive:true}); upBar();

  var htmlEl = document.documentElement;
  var themeBtn = document.getElementById('themeToggle');
  var themeIcon = document.getElementById('themeIcon');
  function applyTheme(t){
    htmlEl.setAttribute('data-theme',t);
    if(themeIcon) themeIcon.className = t==='dark'?'fa-solid fa-sun':'fa-solid fa-moon';
    try{ localStorage.setItem('tm-theme',t); }catch(e){}
  }
  var saved=null; try{ saved=localStorage.getItem('tm-theme'); }catch(e){}
  applyTheme(saved||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
  if(themeBtn) themeBtn.addEventListener('click',function(){ applyTheme(htmlEl.getAttribute('data-theme')==='dark'?'light':'dark'); });

  var hb=document.getElementById('hamburger'), mn=document.getElementById('mobileNav');
  if(hb&&mn){
    hb.addEventListener('click',function(){hb.classList.toggle('open');mn.classList.toggle('open');});
    document.querySelectorAll('.mobile-link').forEach(function(l){
      l.addEventListener('click',function(){hb.classList.remove('open');mn.classList.remove('open');});
    });
  }

  var popup=document.getElementById('socialsPopup');
  var closeBtn=document.getElementById('socialsClose');
  if(closeBtn&&popup) closeBtn.addEventListener('click',function(){popup.classList.remove('open');});
  if(popup) popup.addEventListener('click',function(e){if(e.target===popup)popup.classList.remove('open');});

  var roles=['Mobile App Developer','Web Technologies Student','Android Developer','UI/UX Enthusiast'];
  var ri=0,ci=0,del=false, roleEl=document.getElementById('typedRole');
  function type(){
    if(!roleEl)return;
    var cur=roles[ri];
    roleEl.innerHTML=cur.slice(0,ci)+'<span class="cursor-blink"></span>';
    if(!del){ci++;if(ci>cur.length){del=true;setTimeout(type,1800);return;}}
    else{ci--;if(ci<0){ci=0;del=false;ri=(ri+1)%roles.length;}}
    setTimeout(type,del?45:85);
  } type();

  if('IntersectionObserver' in window){
    var obs=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting)return;
        en.target.classList.add('visible');
        en.target.querySelectorAll('[data-target]').forEach(function(el){
          var tgt=+el.dataset.target,cur=0,step=Math.ceil(tgt/55);
          var t=setInterval(function(){cur=Math.min(cur+step,tgt);el.textContent=cur+'+';if(cur>=tgt)clearInterval(t);},28);
        });
        obs.unobserve(en.target);
      });
    },{threshold:0.12});
    document.querySelectorAll('.fade-up').forEach(function(el){obs.observe(el);});
  } else {
    document.querySelectorAll('.fade-up').forEach(function(el){el.classList.add('visible');});
  }

  var skillTrack=document.getElementById('skillTrack');
  var skillDots=document.querySelectorAll('#skillDots .car-dot');
  var skillSlides=document.querySelectorAll('.skill-slide');
  var sc=0;
  function goSkill(idx){
    sc=(idx+skillSlides.length)%skillSlides.length;
    if(skillTrack) skillTrack.style.transform='translateX(-'+(sc*100)+'%)';
    skillDots.forEach(function(d,i){d.classList.toggle('active',i===sc);});
  }
  var sp=document.getElementById('skillPrev'),sn=document.getElementById('skillNext');
  if(sp) sp.addEventListener('click',function(){goSkill(sc-1);});
  if(sn) sn.addEventListener('click',function(){goSkill(sc+1);});
  skillDots.forEach(function(d){d.addEventListener('click',function(){goSkill(+d.dataset.idx);});});
  var sx2=0;
  if(skillTrack){
    skillTrack.addEventListener('touchstart',function(e){sx2=e.touches[0].clientX;},{passive:true});
    skillTrack.addEventListener('touchend',function(e){var d=sx2-e.changedTouches[0].clientX;if(Math.abs(d)>40)goSkill(d>0?sc+1:sc-1);});
  }

  var frm=document.getElementById('contactForm');
  if(frm){
    frm.addEventListener('submit',function(e){
      e.preventDefault();
      var nF=document.getElementById('name'),eF=document.getElementById('email'),mF=document.getElementById('message');
      var nE=document.getElementById('nameError'),eE=document.getElementById('emailError'),mE=document.getElementById('messageError');
      var fm=document.getElementById('formMsg');
      if(!nF||!eF||!mF||!fm)return;
      var ok=true;
      [nF,eF,mF].forEach(function(f){f.classList.remove('invalid');});
      [nE,eE,mE].forEach(function(e){if(e)e.classList.remove('show');});
      fm.className='form-msg';
      if(nF.value.trim().length<2){nF.classList.add('invalid');if(nE)nE.classList.add('show');ok=false;}
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eF.value.trim())){eF.classList.add('invalid');if(eE)eE.classList.add('show');ok=false;}
      if(mF.value.trim().length<10){mF.classList.add('invalid');if(mE)mE.classList.add('show');ok=false;}
      if(ok){fm.textContent='Message sent! I will get back to you soon.';fm.className='form-msg success';frm.reset();}
      else{fm.textContent='Please fix the errors above.';fm.className='form-msg error';}
    });
  }
} catch(err){console.error(err);}
});

function navScrollTo(id){
  var el=document.getElementById(id);
  if(el){ el.scrollIntoView({behavior:'smooth'}); }
  var hb=document.getElementById('hamburger'),mn=document.getElementById('mobileNav');
  if(hb)hb.classList.remove('open');
  if(mn)mn.classList.remove('open');
}

function toggleReport(id,btn){
  var el=document.getElementById(id);
  if(!el)return;
  el.classList.toggle('open');
  var isOpen=el.classList.contains('open');
  btn.innerHTML=isOpen
    ?'<i class="fa-solid fa-file-lines"></i> Hide Report <i class="fa-solid fa-chevron-up" style="font-size:.62rem;"></i>'
    :'<i class="fa-solid fa-file-lines"></i> View Full Report <i class="fa-solid fa-chevron-down" style="font-size:.62rem;"></i>';
}