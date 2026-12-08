"use client";

/* Images are generated as optimised WebP by the existing build script. */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { artworkImage, type Hall } from "@/data/artwork";
import s from "./museum.module.css";

type Pose = { x:number; y:number; z:number; angle:number };
const positions:Pose[] = [
  { x:-315, y:-75, z:-20, angle:37 },
  { x:315, y:-75, z:-440, angle:-37 },
  { x:0, y:-70, z:-1338, angle:0 },
];

function Plane({kind,x,y,z,w,h,rotation="",children}:{
  kind:string;x:number;y:number;z:number;w:number;h:number;rotation?:string;children?:ReactNode;
}) {
  return <div className={s.plane+" "+kind} style={{
    width:w,height:h,transform:`translate3d(${x-w/2}px,${y-h/2}px,${z}px) ${rotation}`,
  }}>{children}</div>;
}

export default function GalleryScene({hall,focused,onSelect,onFailure}:{
  hall:Hall;focused:number;onSelect:(i:number)=>void;onFailure:()=>void;
}) {
  const stage=useRef<HTMLDivElement>(null);
  const [size,setSize]=useState({width:1280,height:720});
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    if(!CSS.supports("transform-style","preserve-3d")||!stage.current){onFailure();return;}
    const el=stage.current;
    const measure=()=>{setSize({width:el.clientWidth,height:el.clientHeight});setReady(true);};
    measure();
    const ro=new ResizeObserver(measure);ro.observe(el);
    return()=>ro.disconnect();
  },[onFailure]);
  const p=Math.max(230, size.height*.87);
  const aspect=size.width/Math.max(1,size.height);
  const pos=positions[focused];
  // A real perspective camera, represented by the inverse world transform.
  // Wider overview on portrait screens keeps the side exhibits within reach.
  const rad=(pos?.angle??0)*Math.PI/180;
  const dist=Math.max(470, 470/Math.min(1,aspect));
  const eye=pos?[pos.x+Math.sin(rad)*dist,pos.y+45,pos.z+Math.cos(rad)*dist]:
    [0,0,770+Math.max(0,1.1-aspect)*650];
  const yaw=-(pos?.angle??0);
  const transform=`translateZ(${p}px) rotateY(${yaw}deg) translate3d(${-eye[0]}px,${-eye[1]}px,${-eye[2]}px)`;
  return <div ref={stage} className={s.stage} style={{perspective:p} as CSSProperties}>
    <div className={s.world} style={{transform,visibility:ready?"visible":"hidden"}}>
      <Plane kind={s.floor} x={0} y={180} z={-200} w={1100} h={2300} rotation="rotateX(90deg)"/>
      <Plane kind={s.ceiling} x={0} y={-480} z={-200} w={1100} h={2300} rotation="rotateX(-90deg)"/>
      <Plane kind={s.wall} x={-550} y={-150} z={-200} w={2300} h={660} rotation="rotateY(90deg)"/>
      <Plane kind={s.wall} x={550} y={-150} z={-200} w={2300} h={660} rotation="rotateY(-90deg)"/>
      <Plane kind={s.end} x={0} y={-150} z={-1350} w={1100} h={660}/>
      {[590,-850,-1170].map(z=><div className={s.structure} key={z}>
        {[-525,525].map(x=><div className={s.structure} key={x}>
          <Plane kind={s.rib} x={x} y={-150} z={z+38} w={50} h={660}/>
          <Plane kind={s.rib} x={x} y={-150} z={z-38} w={50} h={660}/>
          <Plane kind={s.rib} x={x+(x<0?25:-25)} y={-150} z={z} w={76} h={660} rotation="rotateY(90deg)"/>
        </div>)}
        <Plane kind={s.rib} x={0} y={-445} z={z+30} w={1050} h={70}/>
        <Plane kind={s.rib} x={0} y={-445} z={z-30} w={1050} h={70}/>
        <Plane kind={s.rib} x={0} y={-410} z={z} w={1050} h={60} rotation="rotateX(90deg)"/>
        <Plane kind={s.light} x={0} y={-408} z={z} w={870} h={5} rotation="rotateX(90deg)"/>
      </div>)}
      {[-420,420].map(x=><Plane key={x} kind={s.light} x={x} y={-467} z={-200} w={8} h={2100} rotation="rotateX(90deg)"/>)}
      {hall.works.map((work,i)=>{
        const {x,y,z,angle}=positions[i];
        return <Plane key={work.id} kind={s.panel} x={x} y={y} z={z} w={410} h={510} rotation={`rotateY(${angle}deg)`}>
          <button type="button" tabIndex={-1} aria-label={`Approach ${work.title}`} className={s.frame} onClick={()=>onSelect(i)}>
            <img src={artworkImage(work)} alt={work.title} decoding="async" draggable={false}/>
          </button>
          <div aria-hidden="true" className={s.plaque}>{String(i+1).padStart(2,"0")} / {work.title}</div>
        </Plane>;
      })}
    </div>
    <div className={s.vignette} aria-hidden="true"/>
  </div>;
}
