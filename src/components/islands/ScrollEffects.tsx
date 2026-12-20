import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
export default function ScrollEffects() {
  useEffect(()=>{
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);
    const bar=document.getElementById("scroll-progress-bar");
    const progress=()=>{if(!bar)return;const max=document.documentElement.scrollHeight-window.innerHeight;bar.style.transform="scaleX("+Math.max(0,Math.min(1,max>0?window.scrollY/max:0))+")";};
    const lenis=reduced?null:new Lenis({duration:1.05,smoothWheel:true,syncTouch:false,anchors:true});
    const onScroll=()=>ScrollTrigger.update(),ticker=(time:number)=>lenis?.raf(time*1000);
    lenis?.on("scroll",onScroll);if(lenis){gsap.ticker.add(ticker);gsap.ticker.lagSmoothing(0);}
    const context=gsap.context(()=>{
      if(reduced)return;
      gsap.utils.toArray<HTMLElement>("[data-motion-reveal]").forEach(section=>{
        gsap.fromTo(section.querySelectorAll(".section-kicker,.section-heading,.section-lede,.work-grid,.lab-grid,.capability-grid,.contact-panel"),{y:22,opacity:.35},{y:0,opacity:1,duration:.72,stagger:.07,ease:"power3.out",scrollTrigger:{trigger:section,start:"top 78%",once:true}});
      });
      gsap.utils.toArray<HTMLElement>(".spotlight-card").forEach(card=>gsap.fromTo(card,{y:18},{y:0,ease:"none",scrollTrigger:{trigger:card,start:"top 92%",end:"top 48%",scrub:.65}}));
    });
    window.addEventListener("scroll",progress,{passive:true});window.addEventListener("resize",progress);progress();ScrollTrigger.refresh();
    return()=>{window.removeEventListener("scroll",progress);window.removeEventListener("resize",progress);context.revert();lenis?.off("scroll",onScroll);if(lenis){gsap.ticker.remove(ticker);lenis.destroy();}};
  },[]);
  return null;
}
