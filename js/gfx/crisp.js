"use strict";

/* ---------- hard-edged shapes ----------
   A canvas smooths the edges of every filled or stroked shape with half-covered pixels.
   At 320x150 those become muddy in-between colours. crisp(g) makes a 2d context fill and
   stroke its paths the way a pixel artist would: a pixel is either inside the shape or not.
   The path is copied as it's built; fill() and stroke() trace it on a scratch canvas and
   paint every pixel that's at least half covered, in whole-pixel runs. */
const crisp=(()=>{
  const mask=document.createElement('canvas');mask.width=W;mask.height=H;
  const m=mask.getContext('2d',{willReadFrequently:true});
  const PATH=['moveTo','lineTo','arc','arcTo','ellipse','rect','quadraticCurveTo','bezierCurveTo','closePath'];

  return function(g){
    let path=new Path2D(),box=[Infinity,Infinity,-Infinity,-Infinity];
    const grow=(x,y,r)=>{r=r||0;box[0]=Math.min(box[0],x-r);box[1]=Math.min(box[1],y-r);box[2]=Math.max(box[2],x+r);box[3]=Math.max(box[3],y+r);};
    const begin=g.beginPath.bind(g);
    g.beginPath=()=>{path=new Path2D();box=[Infinity,Infinity,-Infinity,-Infinity];begin();};
    for(const name of PATH){
      const real=g[name].bind(g);
      g[name]=(...a)=>{
        path[name](...a);real(...a);
        if(name==='arc')grow(a[0],a[1],a[2]);
        else if(name==='ellipse')grow(a[0],a[1],Math.max(a[2],a[3]));
        else if(name==='rect'){grow(a[0],a[1]);grow(a[0]+a[2],a[1]+a[3]);}
        else for(let i=0;i+1<a.length;i+=2)grow(a[i],a[i+1]);
      };
    }
    // trace the path on the scratch canvas, then paint the covered pixels onto g
    function paint(stroking){
      const t=g.getTransform(),pad=stroking?g.lineWidth:1;
      let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
      for(const [x,y] of [[box[0],box[1]],[box[2],box[1]],[box[0],box[3]],[box[2],box[3]]]){
        const p=t.transformPoint({x,y});x0=Math.min(x0,p.x);y0=Math.min(y0,p.y);x1=Math.max(x1,p.x);y1=Math.max(y1,p.y);
      }
      x0=Math.max(0,Math.floor(x0-pad));y0=Math.max(0,Math.floor(y0-pad));
      x1=Math.min(g.canvas.width,mask.width,Math.ceil(x1+pad));y1=Math.min(g.canvas.height,mask.height,Math.ceil(y1+pad));
      const w=x1-x0,h=y1-y0;if(w<=0||h<=0)return;
      m.setTransform(1,0,0,1,0,0);m.clearRect(x0,y0,w,h);m.setTransform(t);
      m.fillStyle=m.strokeStyle='#000';m.lineWidth=g.lineWidth;
      if(stroking)m.stroke(path);else m.fill(path);
      const a=m.getImageData(x0,y0,w,h).data;
      g.save();g.setTransform(1,0,0,1,0,0);
      if(stroking)g.fillStyle=g.strokeStyle;
      for(let y=0;y<h;y++){
        let run=-1;
        for(let x=0;x<=w;x++){
          const on=x<w&&a[(y*w+x)*4+3]>=128;
          if(on&&run<0)run=x;
          else if(!on&&run>=0){g.fillRect(x0+run,y0+y,x-run,1);run=-1;}
        }
      }
      g.restore();
    }
    g.fill=()=>paint(false);
    g.stroke=()=>paint(true);
    return g;
  };
})();
