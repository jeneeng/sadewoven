(function(){
  function init(root){
    if(root.dataset.ready)return; root.dataset.ready='1';
    var slides=[].slice.call(root.querySelectorAll('.carousel__slide')), dots=[].slice.call(root.querySelectorAll('[data-dot]'));
    if(slides.length<2)return;
    var i=0, timer=null, paused=false;
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var auto=root.dataset.autoplay==='true'&&!reduce, delay=parseInt(root.dataset.delay,10)||6000;
    function go(n){
      i=(n+slides.length)%slides.length;
      slides.forEach(function(s,k){var on=k===i;s.classList.toggle('is-active',on);if(on)s.removeAttribute('aria-hidden');else s.setAttribute('aria-hidden','true');
        var img=s.querySelector('img[loading="lazy"]');if(on&&img)img.loading='eager';});
      dots.forEach(function(d,k){if(k===i)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current');});
    }
    function stop(){clearInterval(timer);timer=null;}
    function start(){stop();if(auto&&!paused&&!document.hidden)timer=setInterval(function(){go(i+1);},delay);}
    root.querySelector('[data-prev]').addEventListener('click',function(){go(i-1);start();});
    root.querySelector('[data-next]').addEventListener('click',function(){go(i+1);start();});
    dots.forEach(function(d){d.addEventListener('click',function(){go(parseInt(d.dataset.dot,10));start();});});
    root.addEventListener('mouseenter',function(){paused=true;stop();});
    root.addEventListener('mouseleave',function(){paused=false;start();});
    root.addEventListener('focusin',function(){paused=true;stop();});
    root.addEventListener('focusout',function(e){if(!root.contains(e.relatedTarget)){paused=false;start();}});
    root.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){go(i-1);start();}if(e.key==='ArrowRight'){go(i+1);start();}});
    var x0=null,y0=null;
    root.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
    root.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){go(dx<0?i+1:i-1);start();}x0=null;},{passive:true});
    document.addEventListener('visibilitychange',function(){if(document.hidden)stop();else start();});
    start();
  }
  function all(){document.querySelectorAll('[data-carousel]').forEach(init);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',all);else all();
  document.addEventListener('shopify:section:load',all);
})();
