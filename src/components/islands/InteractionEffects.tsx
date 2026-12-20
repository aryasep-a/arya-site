import { useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";
export default function InteractionEffects() {
  const tiltX=useSpring(useMotionValue(0),{stiffness:210,damping:24,mass:.45});
  const tiltY=useSpring(useMotionValue(0),{stiffness:210,damping:24,mass:.45});
  const magneticX=useSpring(useMotionValue(0),{stiffness:180,damping:22,mass:.5});
  const magneticY=useSpring(useMotionValue(0),{stiffness:180,damping:22,mass:.5});
  useEffect(()=>{
    if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    let card:HTMLElement|null=null,magnetic:HTMLElement|null=null;
    const unsub=[tiltX.on("change",v=>card?.style.setProperty("--tilt-x",v+"deg")),tiltY.on("change",v=>card?.style.setProperty("--tilt-y",v+"deg")),magneticX.on("change",v=>magnetic?.style.setProperty("--mag-x",v+"px")),magneticY.on("change",v=>magnetic?.style.setProperty("--mag-y",v+"px"))];
    const move=(e:PointerEvent)=>{
      const target=e.target instanceof Element?e.target:null;
      const nextCard=target?.closest<HTMLElement>("[data-spotlight]");
      const nextMag=target?.closest<HTMLElement>("[data-magnetic]");
      if(nextCard!==card){card?.removeAttribute("data-spotlight-active");card=nextCard??null;card?.setAttribute("data-spotlight-active","true");}
      if(card){const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty("--mx",e.clientX-r.left+"px");card.style.setProperty("--my",e.clientY-r.top+"px");tiltX.set((.5-y)*4.5);tiltY.set((x-.5)*4.5);}else{tiltX.set(0);tiltY.set(0);}
      if(nextMag){magnetic=nextMag;const r=magnetic.getBoundingClientRect();magneticX.set((e.clientX-r.left-r.width/2)*.12);magneticY.set((e.clientY-r.top-r.height/2)*.12);}else{magnetic=null;magneticX.set(0);magneticY.set(0);document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach(n=>{n.style.setProperty("--mag-x","0px");n.style.setProperty("--mag-y","0px");});}
    };
    const reset=()=>{card?.removeAttribute("data-spotlight-active");card=null;magnetic=null;tiltX.set(0);tiltY.set(0);magneticX.set(0);magneticY.set(0);document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach(n=>{n.style.setProperty("--mag-x","0px");n.style.setProperty("--mag-y","0px");});};
    window.addEventListener("pointermove",move,{passive:true});window.addEventListener("blur",reset);
    return()=>{window.removeEventListener("pointermove",move);window.removeEventListener("blur",reset);unsub.forEach(fn=>fn());};
  },[tiltX,tiltY,magneticX,magneticY]);
  return null;
}
