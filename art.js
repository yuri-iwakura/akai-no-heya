/* Arte pixel original, desenhada por código (substitua por seus GIFs quando quiser). */
const Art=(()=>{
  const W=64,H=48;
  const R=(g,c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  function girl(g,x,y,hair,dress){
    R(g,hair,x,y,12,11);R(g,'#ffe3d8',x+2,y+3,8,7);R(g,'#75465b',x+3,y+5,2,2);R(g,'#75465b',x+7,y+5,2,2);R(g,'#f4a9c7',x+5,y+8,2,1);
    R(g,hair,x-1,y+3,3,12);R(g,hair,x+10,y+3,3,12);R(g,dress,x+2,y+10,8,9);R(g,'#fff',x+5,y+10,2,3);R(g,'#ffe3d8',x+3,y+19,2,4);R(g,'#ffe3d8',x+7,y+19,2,4);
  }
  function sky(g){R(g,'#e9d9f5',0,0,W,20);R(g,'#f9dce8',0,20,W,14);R(g,'#fff2f7',0,34,W,14)}
  function flower(g,x,y,c){R(g,'#75465b',x+1,y+2,1,6);R(g,c,x,y,3,3);R(g,'#fff',x+1,y+1)}
  function entity(g,x,y,s=1){
    const r=(c,a,b,w,h)=>R(g,c,x+a*s,y+b*s,w*s,h*s);
    r('#000',4,13,16,28);r('#fff2f7',5,14,14,26);
    for(let i=17;i<39;i+=3)r('#e9a8c3',5,i,14,1);
    r('#9e1e3e',8,14,1,26);
    r('#000',3,0,18,14);r('#fffdfd',4,1,16,12);
    // olho ○ (certo) e olho × (errado)
    r('#9e1e3e',6,4,5,1);r('#9e1e3e',6,8,5,1);r('#9e1e3e',6,5,1,3);r('#9e1e3e',10,5,1,3);
    for(let i=0;i<5;i++){r('#9e1e3e',13+i,4+i,1,1);r('#9e1e3e',17-i,4+i,1,1)}
    r('#000',0,16,4,2);r('#000',0,16,2,26);r('#000',20,16,4,2);r('#000',22,16,2,22);
    r('#9e1e3e',22,37,2,10);r('#000',22,47,2,1);
    r('#000',7,41,2,7);r('#000',15,41,2,7);
  }
  const scenes={
    summer(g,p){sky(g);R(g,'#fff',46,4,9,9);for(let i=0;i<7;i++){const x=3+i*9;R(g,'#75465b',x+2,28,1,14);R(g,'#f4a9c7',x,23,5,6);R(g,'#a83d69',x+2,25,1,2)}if(p>1)entity(g,50,14,.5)},
    friends(g,p){sky(g);girl(g,15,18,'#75465b','#d86f9a');if(p<2)girl(g,37,18,'#a83d69','#f4a9c7');else{g.globalAlpha=p===2?.25:.06;girl(g,37,18,'#a83d69','#f4a9c7');g.globalAlpha=1;for(let i=0;i<20;i++){R(g,'#9e1e3e',34+i,19+i,2,1);R(g,'#9e1e3e',53-i,19+i,2,1)}}},
    school(g,p){sky(g);R(g,'#75465b',5,10,54,32);R(g,'#fffafd',6,11,52,30);R(g,'#a83d69',26,6,12,6);R(g,'#fff',30,7,4,4);for(let r=0;r<3;r++)for(let c=0;c<6;c++)R(g,'#e9a8c3',10+c*8,15+r*8,5,5);R(g,'#863653',28,33,8,8);if(p>0){R(g,p>1?'#000':'#a83d69',42,15,5,5);R(g,'#fff',43,16);R(g,'#9e1e3e',45,16)}},
    cat(g,p){sky(g);R(g,'#75465b',22,20,22,18);R(g,'#75465b',22,14,5,7);R(g,'#75465b',39,14,5,7);R(g,p>1?'#9e1e3e':'#fff',26,23,4,3);R(g,p>1?'#9e1e3e':'#fff',36,23,4,3);R(g,'#f4a9c7',31,28,4,2);R(g,'#75465b',44,30,10,4);R(g,'#75465b',51,22,4,10)},
    garden(g,p){sky(g);R(g,'#e9a8c3',0,40,W,8);for(let i=0;i<5;i++)flower(g,6+i*12,32,i%2?'#a83d69':'#f4a9c7');if(p>1)for(let i=0;i<5;i++)flower(g,12+i*12,37,'#9e1e3e')},
    untitled(g,p){R(g,'#75465b',0,0,W,H);for(let i=0;i<180;i++)R(g,['#863653','#a83d69','#fff2f7'][i%3],(i*37)%W,(i*23+i*i)%H);if(p>0)entity(g,20,0,1)}
  };
  function canvas(name,p=phase(),label=''){return `<canvas class="px" width="${W}" height="${H}" data-art="${name}" data-p="${p}" role="img" aria-label="${label||name}"></canvas>`}
  function paint(root=document){
    root.querySelectorAll('canvas[data-art]').forEach(c=>{
      const g=c.getContext('2d'),n=c.dataset.art,p=+c.dataset.p;g.clearRect(0,0,c.width,c.height);
      if(n==='entity')entity(g,4,0,1);
      else if(n==='avatar'){c.width=c.height=20;const h=c.getContext('2d');girl(h,4,1,p>1?'#9e1e3e':'#a83d69','#f4a9c7')}
      else scenes[n](g,p);
    });
  }
  return {canvas,paint};
})();
