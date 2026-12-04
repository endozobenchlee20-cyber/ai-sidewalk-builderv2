const $ = id => document.getElementById(id);

function buildPrompts(){
  const location = $('location').value;
  const finish = $('finish').value;
  const style = $('style').value;
  const ratio = $('ratio').value;
  const camera = $('camera').value;

  const shared = `${style}, ${ratio} video, exactly 10 seconds. ${camera}. Keep the same roadside layout, sidewalk dimensions, lighting, and surroundings consistent across both scenes. Natural daylight, realistic workers and equipment, smooth accelerated time-lapse, crisp details, no titles, no subtitles, no logos, no narration.`;

  const p1 = `SCENE 1 — PREPARE THE GROUND (0–10 seconds). Show ${location} before construction, with an unfinished strip beside the road. In a clear continuous construction time-lapse, workers set out the sidewalk boundary, clear debris and vegetation, carefully excavate the pathway area, level and compact the ground, and prepare a stable base layer. Add neat formwork along the edges and show the site becoming ready for concrete. End with the prepared sidewalk base clearly visible. ${shared}`;

  const p2 = `SCENE 2 — POUR AND COMPLETE (10–20 seconds). Continue from the exact final frame and same camera position of Scene 1 at ${location}. Workers place concrete into the prepared sidewalk forms, spread and level it, smooth the surface to a ${finish} finish, and shape the curb and clean edges. Show the forms being removed after the finish is complete, then reveal a clean, continuous pedestrian sidewalk beside the road. End with a brief cinematic wide view of the completed pathway. ${shared}`;

  $('prompt1').value = p1;
  $('prompt2').value = p2;
  $('results').scrollIntoView({behavior:'smooth',block:'start'});
}
$('generate').addEventListener('click',buildPrompts);
document.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click',async()=>{
  const area=$(btn.dataset.copy);
  try{await navigator.clipboard.writeText(area.value);btn.textContent='✓ Copied!';setTimeout(()=>btn.textContent=btn.dataset.copy==='prompt1'?'Copy Scene 1':'Copy Scene 2',1400)}
  catch(e){area.select();document.execCommand('copy');btn.textContent='✓ Copied!';}
}));
$('copyAll').addEventListener('click',async()=>{
  const all=`${$('prompt1').value}\n\n${$('prompt2').value}`;
  try{await navigator.clipboard.writeText(all);$('copyAll').textContent='✓ Both prompts copied!';setTimeout(()=>$('copyAll').textContent='📋 Copy Both Prompts',1600)}
  catch(e){$('prompt1').select();document.execCommand('copy');}
});
buildPrompts();