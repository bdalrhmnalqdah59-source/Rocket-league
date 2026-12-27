
{const v=document.querySelector('#load video');if(v){v.muted=true;v.play()?.catch(()=>{})}}
{let seen=0;window.isTall=()=>{if(innerWidth!==seen){seen=innerWidth;window.tallNow=innerHeight>innerWidth}return window.tallNow};const turn=()=>{const tall=isTall(),a=document.getElementById('app').style;a.width=Math.max(innerWidth,innerHeight)+'px';a.height=Math.min(innerWidth,innerHeight)+'px';a.transform=tall?`translateX(${innerWidth}px) rotate(90deg)`:'none'};turn();addEventListener('resize',turn);setTimeout(()=>document.getElementById('load')?.remove(),40000)}
