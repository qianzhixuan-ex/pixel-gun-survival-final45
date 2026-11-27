(function(root){
  function flameOffset(nx,ny,aspect){
    const len=Math.max(1,Math.hypot(nx,ny));nx/=len;ny/=len;
    aspect=Math.max(.35,Math.min(3.5,aspect));
    const L=Math.hypot(29,26),t=Math.tan(55*Math.PI/360);
    // Normal camera: position (0,30,26), look at (0,1,0).
    // Ground under player is slightly below the optical centre.
    const base=-26/1546/t;
    const vy=(ny+base)*t;
    const rayY=(-29+26*vy)/L,rayZ=(-26-29*vy)/L;
    const k=30/-rayY;
    return {x:k*nx*t*aspect,z:26+k*rayZ};
  }
  const FIRE_SIZE=15, MARKER_RANGE=30, RASENGAN_RADIUS=5.25, RASENGAN_FORWARD=1.6;
  const GOJO_RANGE=MARKER_RANGE*1.3*2/3;
  // Shared exact landing calculation for both the client preview and the server.
  function gojoTarget(x,z,ox,oz,isBlocked=()=>false){
    if(![x,z,ox,oz].every(Number.isFinite))return null;
    const len=Math.hypot(ox,oz);if(!Number.isFinite(len))return null;
    const reach=Math.min(len,GOJO_RANGE),dx=len?ox/len:0,dz=len?oz/len:0;
    let tx=x,tz=z;const count=Math.ceil(reach/.5);
    for(let i=1;i<=count;i++){const d=Math.min(reach,i*.5),nx=x+dx*d,nz=z+dz*d;if(isBlocked(nx,nz))break;tx=nx;tz=nz;}
    return {x:tx,z:tz,dx,dz,distance:Math.hypot(tx-x,tz-z)};
  }
  const dashDistance=mode=>18;
  const shieldFrontReduction=(helmet=0,armor=0)=>Math.min(.82,.7+.02*(helmet+armor));
  const api={flameOffset,FIRE_SIZE,dashDistance,shieldFrontReduction,MARKER_RANGE,RASENGAN_RADIUS,RASENGAN_FORWARD,GOJO_RANGE,gojoTarget};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SkillGeometry=api;
})(globalThis);
