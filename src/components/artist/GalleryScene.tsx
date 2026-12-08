"use client";
import { useEffect, useRef } from "react";
import { artworkImage, type Hall } from "@/data/artwork";

type V = [number, number, number];
type Frame = { x:number; w:number; h:number; texture:WebGLTexture|null };
const Z=-7, Y=2.35, W=6.1, FOV=Math.PI/3.2;
const vertex=`
attribute vec3 position;
attribute vec2 uv;
uniform mat4 projection;
uniform vec3 camera;
varying vec2 vUV;
varying vec3 world;
void main(){world=position;vUV=uv;gl_Position=projection*vec4(position-camera,1.);}
`;
const fragment=`
precision mediump float;
uniform vec3 colour;
uniform sampler2D artwork;
uniform int mode;
uniform vec3 spots;
uniform int count;
varying vec2 vUV;
varying vec3 world;
void main(){
 if(mode==1){gl_FragColor=texture2D(artwork,vUV);return;}
 float light=0.;
 for(int i=0;i<3;i++){
   if(i<count){float dx=world.x-spots[i];float dy=world.y-2.7;float dz=world.z+6.8;light+=exp(-.8*dx*dx-.4*dy*dy-.18*dz*dz);}
 }
 vec3 c=colour;
 if(mode==2||mode==3)c+=vec3(.085,.065,.042)*light*(mode==2?1.:.45);
 gl_FragColor=vec4(c,1.);
}`;

function createEngine(canvas:HTMLCanvasElement,hall:Hall,initial:number,fail:()=>void,pick:(i:number)=>void){
 const context=canvas.getContext("webgl",{alpha:false,antialias:false,depth:true,powerPreference:"low-power"});
 if(!context)throw Error("WebGL unavailable");
 const gl=context;
 function shader(type:number,source:string){
  const s=gl.createShader(type);if(!s)throw Error("Shader allocation failed");
  gl.shaderSource(s,source);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const message=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error(message??"Shader compilation failed");}
  return s;
 }
 const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment);
 const program=gl.createProgram();if(!program)throw Error("Program allocation failed");
 gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);throw Error("Program link failed");}
 const buffer=gl.createBuffer(),white=gl.createTexture();if(!buffer||!white)throw Error("GPU allocation failed");
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 const pos=gl.getAttribLocation(program,"position"),uv=gl.getAttribLocation(program,"uv");
 gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,20,0);
 gl.enableVertexAttribArray(uv);gl.vertexAttribPointer(uv,2,gl.FLOAT,false,20,12);
 const p=gl.getUniformLocation(program,"projection"),c=gl.getUniformLocation(program,"camera"),color=gl.getUniformLocation(program,"colour"),m=gl.getUniformLocation(program,"mode");
 gl.uniform1i(gl.getUniformLocation(program,"artwork"),0);
 gl.bindTexture(gl.TEXTURE_2D,white);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.enable(gl.DEPTH_TEST);gl.clearColor(.035,.031,.03,1);
 const frames:Frame[]=hall.works.map((_,i)=>({x:(i-(hall.works.length-1)/2)*3.65,w:2.35,h:2.7,texture:null}));
 gl.uniform3fv(gl.getUniformLocation(program,"spots"),[frames[0]?.x??0,frames[1]?.x??0,frames[2]?.x??0]);
 gl.uniform1i(gl.getUniformLocation(program,"count"),frames.length);
 const scratch=new Float32Array(30);
 let gone=false,visible=false,raf=0,last=0,slow=0,dpr=Math.min(window.devicePixelRatio||1,1.5);
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 const camera={x:0,z:2.2},target={...camera};
 function quad(a:V,b:V,c:V,d:V,fill:V,kind=0,tex:WebGLTexture|null=null){
  const verts=[a,b,c,a,c,d],uvs=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];
  verts.forEach((v,i)=>{scratch.set(v,i*5);scratch.set(uvs[i],i*5+3);});
  gl.bufferData(gl.ARRAY_BUFFER,scratch,gl.DYNAMIC_DRAW);gl.uniform3fv(color,fill);gl.uniform1i(m,kind);
  gl.bindTexture(gl.TEXTURE_2D,tex??white);gl.drawArrays(gl.TRIANGLES,0,6);
 }
 function rect(x:number,y:number,w:number,h:number,z:number,fill:V,kind=0,tex:WebGLTexture|null=null){
  quad([x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z],fill,kind,tex);
 }
 function draw(){
  const w=Math.max(1,Math.round(canvas.clientWidth*dpr)),h=Math.max(1,Math.round(canvas.clientHeight*dpr));
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  const f=1/Math.tan(FOV/2),n=.1,far=60;
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix4fv(p,false,new Float32Array([f/(w/h),0,0,0,0,f,0,0,0,0,(far+n)/(n-far),-1,0,0,2*far*n/(n-far),0]));
  gl.uniform3f(c,camera.x,2.12,camera.z);
  quad([-W,0,Z],[W,0,Z],[W,4.8,Z],[-W,4.8,Z],[.12,.111,.108],2);
  quad([-W,0,7],[-W,0,Z],[-W,4.8,Z],[-W,4.8,7],[.075,.070,.069],2);
  quad([W,0,Z],[W,0,7],[W,4.8,7],[W,4.8,Z],[.075,.070,.069],2);
  quad([-W,0,7],[W,0,7],[W,0,Z],[-W,0,Z],[.096,.088,.080],3);
  quad([-W,4.8,Z],[W,4.8,Z],[W,4.8,7],[-W,4.8,7],[.049,.045,.044]);
  rect(0,.08,12.2,.16,Z+.015,[.05,.045,.041]);rect(0,4.55,12.2,.08,Z+.03,[.30,.25,.19]);
  for(let x=-6;x<=6;x+=2)quad([x,.005,7],[x+.008,.005,7],[x+.008,.005,Z],[x,.005,Z],[.06,.055,.05]);
  for(let z=-6;z<=6;z+=2)quad([-W,.006,z],[W,.006,z],[W,.006,z+.008],[-W,.006,z+.008],[.061,.056,.051]);
  for(const a of frames){
   rect(a.x,Y-.025,a.w+.36,a.h+.36,Z+.012,[.048,.042,.036]);
   rect(a.x,Y,a.w+.26,a.h+.26,Z+.035,[.24,.18,.12]);
   rect(a.x,Y,a.w+.16,a.h+.16,Z+.052,[.79,.75,.67]);
   rect(a.x,Y,a.w,a.h,Z+.067,[.24,.22,.20],a.texture?1:0,a.texture);
   rect(a.x,Y-a.h/2-.32,.52,.14,Z+.045,[.57,.50,.40]);
   rect(a.x,4.31,.39,.06,Z+.10,[.86,.72,.48]);
  }
 }
 function schedule(){if(!gone&&visible&&!raf)raf=requestAnimationFrame(tick);}
 function tick(now:number){
  raf=0;if(gone||!visible)return;
  const dt=last?Math.min(now-last,64):16,moving=Math.abs(camera.x-target.x)+Math.abs(camera.z-target.z)>.004;
  if(moving&&!reduced){const a=1-Math.exp(-dt/155);camera.x+=(target.x-camera.x)*a;camera.z+=(target.z-camera.z)*a;
   if(last&&dt>25)slow++;else slow=Math.max(0,slow-1);
   if(slow>8&&dpr>.75){dpr=Math.max(.75,dpr-.25);slow=0;}
  }else{camera.x=target.x;camera.z=target.z;}
  last=now;draw();if(moving&&!reduced)schedule();else last=0;
 }
 function focus(i:number){const a=frames[i];target.x=a?a.x:0;target.z=a?-2.45:Math.max(2.2, 10.5/(Math.max(1,canvas.clientWidth)/Math.max(1,canvas.clientHeight))-Z*-1);schedule();}
 const images=frames.map((a,i)=>{
  const img=new Image();img.decoding="async";img.onload=()=>{
   if(gone)return;const tex=gl.createTexture();if(!tex){fail();return;}
   gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);}catch{gl.deleteTexture(tex);fail();return;}
   a.texture=tex;const aspect=img.naturalWidth/img.naturalHeight;a.w=Math.min(2.65,2.7*aspect);a.h=a.w/aspect;schedule();
  };img.onerror=()=>{if(!gone)fail();};img.src=artworkImage(hall.works[i]);return img;
 });
 const resize=new ResizeObserver(schedule);resize.observe(canvas);
 const visibility=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)schedule();else{cancelAnimationFrame(raf);raf=0;last=0;}},{threshold:.01});visibility.observe(canvas);
 function lost(e:Event){e.preventDefault();fail();}
 function hit(e:MouseEvent){const b=canvas.getBoundingClientRect(),half=(camera.z-Z)*Math.tan(FOV/2);
  const x=camera.x+((e.clientX-b.left)/b.width*2-1)*half*b.width/b.height,y=2.12+(1-(e.clientY-b.top)/b.height*2)*half;
  const i=frames.findIndex(a=>Math.abs(x-a.x)<a.w/2+.15&&Math.abs(y-Y)<a.h/2+.15);if(i>=0)pick(i);
 }
 canvas.addEventListener("webglcontextlost",lost);canvas.addEventListener("click",hit);focus(initial);
 return {focus,dispose(){gone=true;cancelAnimationFrame(raf);resize.disconnect();visibility.disconnect();canvas.removeEventListener("webglcontextlost",lost);canvas.removeEventListener("click",hit);
  images.forEach(img=>{img.onload=null;img.onerror=null;img.src="";});frames.forEach(a=>{if(a.texture)gl.deleteTexture(a.texture);});gl.deleteTexture(white);gl.deleteBuffer(buffer);gl.deleteProgram(program);
 }};
}

export default function GalleryScene({hall,focused,onSelect,onFailure}:{hall:Hall;focused:number;onSelect:(i:number)=>void;onFailure:()=>void}){
 const canvas=useRef<HTMLCanvasElement>(null),engine=useRef<ReturnType<typeof createEngine>|null>(null),selection=useRef(onSelect),current=useRef(focused);
 useEffect(()=>{selection.current=onSelect;},[onSelect]);
 useEffect(()=>{current.current=focused;engine.current?.focus(focused);},[focused]);
 useEffect(()=>{if(!canvas.current)return;
  try{engine.current=createEngine(canvas.current,hall,current.current,onFailure,i=>selection.current(i));}catch{onFailure();return;}
  return()=>{engine.current?.dispose();engine.current=null;};
 },[hall,onFailure]);
 return <canvas ref={canvas} aria-hidden="true" style={{display:"block",width:"100%",height:"100%"}}/>;
}
