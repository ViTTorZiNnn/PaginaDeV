'use strict';
const recipes = [
 ['Lemon salmon & green beans',35,'Dinner','Roasted salmon with lemon, dill and baby potatoes. A simple dinner for two, with green beans cooked in the same pot as the potatoes.','34'],
 ['Apple & walnut porridge',15,'Breakfast','Two textures from one apple. Grated apple melts into the warm oats, while thin slices and walnuts add crunch on top.','12'],
 ['Carrot & red lentil soup',30,'Lunch','A warming bowl of carrots and red lentils with toasted cumin. Choose a rustic texture or a silky finish.','23']
];
const select = s => document.querySelector(s);
const buttons = [...document.querySelectorAll('.switch button')];
function node(tag,content){
  const e=document.createElement(tag);
  e.textContent=content;
  return e;
}
function showRecipe(i){
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed', String(j===i)));
  const [title,time,course,teaser,page]=recipes[i];
  const ingredients=node('div',''),method=node('div','');
  ingredients.append(node('h3',title),node('b',course+' · Serves two · '+time+' minutes'));
  const link=node('a','Get the full cookbook →');
  link.href='#choose';
  method.append(node('b','PREVIEW   /   PAGE '+page),node('p',teaser),link);
  const target=select('#recipe');
  target.replaceChildren(ingredients,method);
  if(i>=0 && target.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches)
    target.animate([{opacity:.5,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:260});
}
buttons.forEach((b,i)=>b.addEventListener('click',()=>showRecipe(i)));
showRecipe(0);
select('.switch').hidden=false;
function hotmart(value){
  try {
    const url=new URL(value);
    if (url.protocol==='https:' && url.hostname==='pay.hotmart.com' && !url.username && !url.password && !url.port && url.pathname.length>1) return url.href;
  } catch {}
  return null;
}

const video=select('video'),play=select('#play');
play.hidden=false;
play.onclick=()=>video.play().catch(()=>{play.hidden=true});
video.onplay=()=>play.hidden=true;
video.onended=()=>play.hidden=false;
const dock=select('.dock');
function positionDock(){
  const buy=select('.actions').getBoundingClientRect();
  const collection=select('#collection').getBoundingClientRect();
  const pricing=select('#choose').getBoundingClientRect();
  dock.hidden=buy.bottom>0 || (collection.top<innerHeight && pricing.bottom>0) || Boolean(select('#custom-element-lightbox-modal'));
}
addEventListener('scroll',positionDock,{passive:true});
addEventListener('resize',positionDock);
positionDock();
function legal(){
  const panel=document.getElementById(location.hash.slice(1));
  if(panel?.tagName==='DETAILS'){
    panel.open=true;
    panel.scrollIntoView();
  }
}
addEventListener('hashchange',legal);
document.querySelectorAll('.legal a').forEach(link=>link.addEventListener('click',()=>{
  if(location.hash===link.hash)legal();
}));
legal();
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window && !reduce.matches){
  const watcher=new IntersectionObserver(entries=>{
    for(const item of entries) if(item.isIntersecting){
      item.target.animate?.([{opacity:.25,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:620,easing:'ease-out'});
      watcher.unobserve(item.target);
    }
  },{threshold:.07});
  document.querySelectorAll('.film,.words,.life img,.stack,.plans article').forEach(e=>watcher.observe(e));
}
const links = {table:hotmart(window.checkoutLinks?.table),collection:hotmart(window.checkoutLinks?.collection)};
if(links.table)select('#direct').href=links.table;
if(links.collection)select('#directCollection').href=links.collection;
const overlays={};
const paytools=select('.paytools'),statusBox=select('.status');
let loading,activeBuyer,overlay;
function loadCheckout(){
  if(!loading) loading=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='https://checkout.hotmart.com/lib/hotmart-checkout-elements.js';
    script.onload=()=>{
      try {
        for(const [key,url] of Object.entries(links)){
          if(!url)continue;
          const off=new URL(url).searchParams.get('off');
          if(!off)continue;
          const checkout=window.checkoutElements.init('overlayCheckout',{off,locale:'en'});
          checkout.attach('#payment_'+key);
          overlays[key]=checkout;
        }
        resolve();
      }catch(error){reject(error)}
    };
    script.onerror=reject;
    document.head.appendChild(script);
  });
  return loading;
}
const modalSelector='#custom-element-lightbox-modal';
const syncCheckout=()=>{
  const modal=select(modalSelector);
  if(modal && paytools.hidden){
    modal.setAttribute('role','dialog');
    modal.setAttribute('aria-label','Hotmart checkout');
    modal.querySelector('iframe')?.setAttribute('title','Hotmart payment');
    paytools.hidden=false;
    document.body.classList.add('paying');
    document.querySelectorAll('header,main,footer').forEach(el=>el.inert=true);
    select('#dismiss').focus({preventScroll:true});
  }else if(!modal && !paytools.hidden){
    paytools.hidden=true;
    document.body.classList.remove('paying');
    document.querySelectorAll('header,main,footer').forEach(el=>el.inert=false);
    positionDock();
    activeBuyer?.focus({preventScroll:true});
  }
  positionDock();
};
new MutationObserver(syncCheckout).observe(document.body,{childList:true});
select('#dismiss').onclick=()=>overlay?.destroy();
let busy=false;
document.querySelectorAll('[data-buy]').forEach(link=>{
  const key=link.dataset.buy || 'table';
  const mainUrl=links[key];
  if(!mainUrl)return;
  link.href=mainUrl;
  link.addEventListener('click',async event=>{
    if(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || location.protocol==='file:')return;
    event.preventDefault();
    if(busy || select(modalSelector))return;
    busy=true;
    activeBuyer=link;
    select('.paytools a').href=mainUrl;
    video.pause();
    statusBox.hidden=false;
    let timeout;
    try{
      await Promise.race([loadCheckout(),new Promise((_,reject)=>{timeout=setTimeout(reject,5500)})]);
      overlay=overlays[key];
      if(!overlay)throw Error('No overlay');
      select('#payment_'+key).click();
      if(overlay.iframeURL instanceof URL) overlay.iframeURL.searchParams.delete("locale");
      if(!select(modalSelector+' iframe')) throw Error('Use direct checkout');
    }catch{
      location.assign(mainUrl);
    }finally{
      clearTimeout(timeout);
      busy=false;
      statusBox.hidden=true;
    }
  });
});
