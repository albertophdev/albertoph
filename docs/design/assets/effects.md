# Trazados y efectos de Lucide

Referencia de la maqueta para lucide-static 1.95.0. Pasar el SVG en línea, su ID y los campos effect y ms de [la selección](effects.json). Mantener el orden de los trazados y la [licencia](icons/LICENSE). Cancelar animaciones activas si cambia la preferencia del sistema.

```js
// SVG de lucide-static 1.95.0. Las dos primeras variantes dependen de su geometría.
export function animateIcon(svg, id, effect, ms, manual = false) {
  const parts = Array.from(svg.children).filter(el => el.matches('path,rect,line,circle,ellipse'));
  for (const el of [svg, ...parts]) el.getAnimations().forEach(a => a.cancel());
  if (effect === 'still' || (!manual && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const run = (el, frames, delay = 0, origin = '50% 50%') => {
    el.style.transformBox = 'view-box';
    el.style.transformOrigin = origin;
    el.animate(frames, {duration: ms*(1-delay), delay: ms*delay, easing:'cubic-bezier(.33,0,.2,1)'});
  };
  const move = (el, steps, origin) => run(el, steps.map(transform=>({transform})), 0, origin);
  const via = (el, t, origin) => move(el,['none',t,'none'],origin);
  const all = t => via(svg,t);
  const rotate = (el,deg) => move(el,['rotate(0deg)','rotate('+deg+'deg)']);
  const draw = (el, delay=0, reverse=false) => {
    const length = Math.max(.1, el.getTotalLength());
    run(el, {strokeDasharray:[length+'px',length+'px'],strokeDashoffset:[(reverse?-1:1)*length+'px','0px'],opacity:[.12,1]},delay);
  };
  const flash = list => list.forEach((el,i)=>run(el,{opacity:[1,.08,1]},i*.65/list.length));
  const split = (a,b,axis,d) => {
    via(a,'translate'+axis+'('+d+'px)');
    via(b,'translate'+axis+'('+(-d)+'px)');
  };
  const flip = () => via(svg,'perspective(65px) rotateY(-62deg)','20% 50%');
  const [a,b,c]=parts;
  if (effect==='draw') return parts.forEach((p,i)=>draw(p,i*.32/parts.length));
  if (effect==='pulse') return all('scale(1.16)');
  const second=effect==='b';
  switch(id){
    case 'house': return second ? move(svg,['none','translateY(-3px)','scale(1.07,.92)','none'],'50% 90%') : via(a,'scaleX(.14)','37.5% 50%');
    case 'briefcase-business': return second ? move(svg,['none','rotate(-13deg)','rotate(9deg)','none'],'50% 18%') : via(b,'scaleY(.28)','50% 25%');
    case 'clock': return second ? move(b,['rotate(0deg)','rotate(30deg)','rotate(30deg)','rotate(60deg)','rotate(0deg)']) : rotate(b,360);
    case 'folder': return second ? all('rotate(-12deg)') : via(a,'perspective(55px) rotateX(-45deg) skewX(-8deg)','50% 84%');
    case 'file-text': return second ? flip() : parts.slice(2).forEach((el,i)=>draw(el,i*.23,true));
    case 'server': return second ? split(a,b,'Y',-1.6) : parts.slice(2).forEach((el,i)=>run(el,{opacity:[1,.1,1],strokeWidth:[2.5,4.7,2.5]},i*.35));
    case 'download': return second ? all('translateY(3px)') : [a,c].forEach(el=>move(el,['none','translateY(-2px)','translateY(3px)','none']));
    case 'mail': return second ? all('translate(3px,-3px) rotate(-12deg)') : via(a,'scaleY(-1)','50% 29%');
    case 'arrow-up-right': return second ? move(svg,['none','translate(-2px,2px) scale(.8)','translate(4px,-4px)','none']) : all('translate(3px,-3px)');
    case 'copy': return second ? split(a,b,'X',2) : move(a,['translate(-5px,-5px)','translate(1px,1px)','none']);
    case 'check': return second ? move(svg,['scale(.6)','scale(1.18)','scale(1)']) : draw(a,0,true);
    case 'refresh-cw': return rotate(svg,second?180:360);
    case 'bookmark': return second ? all('translateY(3px)') : run(a,{fill:['transparent','currentColor','transparent']});
    case 'chevron-right': return second ? move(svg,['none','translateX(3px)','none','translateX(3px)','none']) : all('translateX(4px)');
    case 'search': return second ? via(b,'scale(1.24)','46% 46%') : move(svg,['none','translate(-2px,-2px)','translate(2px,-2px)','none']);
    case 'external-link': return second ? via(c,'scale(.8)') : [a,b].forEach(el=>via(el,'translate(2px,-2px)'));
    case 'x': return second ? [a,b].forEach((el,i)=>via(el,'rotate('+(i?-45:45)+'deg)')) : rotate(svg,90);
    case 'code-xml': return second ? rotate(c,180) : split(a,b,'X',2);
    case 'calendar-days': return second ? flip() : flash(parts.slice(4));
    case 'rss': return second ? via(svg,'scale(1.15)','20% 80%') : [a,b].forEach((el,i)=>draw(el,i*.3));
    case 'activity': return second ? move(svg,['none','scaleY(.6)','scaleY(1.15)','none']) : draw(a,0,true);
    case 'cpu': return second ? flash(parts.slice(0,12)) : via(parts.at(-1),'scale(1.55)');
    case 'database': return second ? all('scaleY(.75)') : via(c,'translateY(-3px)');
    case 'monitor': return second ? via(a,'scale(1.1)','50% 42%') : run(a,{fill:['transparent','currentColor','transparent'],fillOpacity:[0,.55,0]});
    case 'terminal': return second ? via(b,'translateX(3px)') : run(a,{opacity:[1,0,0,1]});
  }
}
```
