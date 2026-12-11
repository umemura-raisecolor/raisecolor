(function(){
  var secs=[].slice.call(document.querySelectorAll('main>section'));
  if(secs.length<2||!(window.CSS&&(CSS.supports('mask-size','10px')||CSS.supports('-webkit-mask-size','10px'))))return;
  /* 右上から左下へ流れる波を基本に、形と高さを順に変える */
  var shapes=[
    'M0 72C220 104 470 96 720 58S1210-8 1440 18V100H0Z',
    'M0 22C230-10 480 12 720 54S1220 104 1440 70V100H0Z',
    'M0 78C180 100 350 82 540 52S900 6 1080 28 1340 42 1440 8V100H0Z',
    'M0 40C260 2 520 0 760 38S1200 92 1440 52V100H0Z'];
  var heights=['clamp(30px,5.5vw,100px)','clamp(44px,9vw,160px)','clamp(34px,6.5vw,120px)','clamp(52px,10vw,180px)','clamp(36px,7.5vw,135px)'];
  function dark(el){var c=getComputedStyle(el),m=(c.backgroundColor.match(/[\d.]+/g)||[]).map(Number);
    return m.length>=3&&m[3]!==0&&(m[0]*3+m[1]*6+m[2])/10<70;}
  var n=0;
  secs.forEach(function(s,i){
    if(!i)return;
    var prev=secs[i-1];
    if(dark(prev)&&dark(s))return;
    var h=heights[n%heights.length],d=shapes[n%shapes.length];n++;
    var svg="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 100' preserveAspectRatio='none'><path d='"+d+"'/></svg>";
    var pt=getComputedStyle(s).paddingTop;
    s.style.setProperty('--wh',h);
    s.style.setProperty('--wm','url("data:image/svg+xml,'+encodeURIComponent(svg)+'")');
    s.style.setProperty('margin-top','calc(-1 * '+h+')','important');
    s.style.setProperty('padding-top','calc('+pt+' + '+h+')','important');
    s.style.zIndex=1;
    s.classList.add('wv');
    if(prev.classList.contains('hero')){prev.style.setProperty('--under',h);}
    else{prev.style.setProperty('padding-bottom','calc('+getComputedStyle(prev).paddingBottom+' + '+h+')','important');}
  });
})();
