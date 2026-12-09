// Generate same-origin portrait assets before deployment, never in a visitor request.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
const sources = {
  "engineering": "https://v3b.fal.media/files/b/0ab57a7c/0wCJuI4hietic5lgLigBs_formal_suit_portrait_cutout.png",
  "artist": "https://v3b.fal.media/files/b/0ab57a7c/6vuOgOQSdq5ZUJcAj_lYD_confident_wavy_haired_man_in_hoodie.png",
  "music": "https://v3b.fal.media/files/b/0ab5afd2/Hyy-hQK78ab1s1NbxhanY_a_clean_cutout_portrait_on_a_transparent_backgroun.png",
  "cinema": "https://v3b.fal.media/files/b/0ab57f67/jzROFeJE0RqI1F5UQEQIT_tribal_warrior_with_feather_headdress_and_spear.png",
  "editing": "https://v3b.fal.media/files/b/0ab5b5a4/4XYwn8kZxq5ELT64uoqCn_creative_editor_in_straw_fedora.png",
  "gaming": "https://v3b.fal.media/files/b/0ab5b605/jmltnEoMRWwBNP7PtYY5S_a_high_quality_stylized_portrait_hero_cutout_of_t.png"
};
const dest = path.join(process.cwd(), "public", "portraits");
await fs.mkdir(dest,{recursive:true});
async function prepare(name, source) {
  const target=path.join(dest,name+".webp");
  try { const meta=await sharp(target).metadata(); if(meta.format==="webp"&&meta.hasAlpha&&meta.width>0)return; } catch {}
  let input;
  if(source.startsWith("https://")){
    let failure;
    for(let attempt=0;attempt<3;attempt++){
      try {const response=await fetch(source,{signal:AbortSignal.timeout(20000)});if(!response.ok)throw Error("HTTP "+response.status);input=Buffer.from(await response.arrayBuffer());break;}catch(error){failure=error;}
    }
    if(!input)throw failure;
  }else input=path.join(process.cwd(),source);
  const image=sharp(input);
  const meta=await image.metadata();
  if(!meta.hasAlpha)throw Error(name+": expected transparent original");
  await image.resize({width:1000,height:1600,fit:"inside",withoutEnlargement:true}).webp({quality:87,alphaQuality:100}).toFile(target+".tmp");
  await fs.rename(target+".tmp",target);
  console.log("Portrait ready:",name,(await fs.stat(target)).size,"bytes");
}
await Promise.all(Object.entries({...sources,home:"public/yashas-about-transparent.png"}).map(([name,source])=>prepare(name,source)));
