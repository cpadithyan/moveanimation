// Lets the comparison page show a design without its side controls, and set the same situation in all four.
if(new URLSearchParams(location.search).has('embed')){
  const css=document.createElement('style');
  css.textContent='.bench{display:none!important}body{padding:0!important;display:block!important;background:none!important}.phone{width:390px!important;height:844px!important;border-radius:0!important;outline:0!important}';
  document.head.append(css);
  addEventListener('message',e=>{if(e.source!==parent||!e.data||!e.data.aura)return;const n=e.data;
    if(n.state!==state){state=n.state;done=false;sel=null;ack=false;areaDone={};fresh=true;if(typeof onState==='function')onState();}
    lang=n.lang;dark=n.dark;draw();});
  parent.postMessage({auraReady:true},'*');
}
