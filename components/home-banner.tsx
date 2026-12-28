"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { categories } from "@/lib/categories";

const slides = [
  { photo: "meeting", title: "Beyond numbers.", accent: "Better decisions.", text: "Get help with bookkeeping, payroll and KRA returns for your business in Kenya.", action: "Explore accounting & tax" },
  { photo: "skyline", title: "Turning data", accent: "into insight.", text: "Design surveys, analyse economic trends and measure the impact of your programmes.", action: "Explore research services" },
  { photo: "office", title: "Test your idea.", accent: "Plan your launch.", text: "Test your business idea, estimate funding needs and plan your cash flow.", action: "Explore business advisory" },
  { photo: "research", title: "See your business", accent: "in the data.", text: "Build dashboards, launch a website or train your team in Excel and Power BI.", action: "Explore technology & training" },
  { photo: "training", title: "Show your work.", accent: "Tell your story.", text: "Present your business with a company profile, product catalogue or brochure designed for your customers.", action: "Explore creative services" },
];

export function HomeBanner() {
  const [active, setActive] = useState(0);
  const [hover,setHover] = useState(false);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPaused(motion.matches);
    const stop = () => { if (motion.matches) setPaused(true); };
    motion.addEventListener("change", stop);
    return () => motion.removeEventListener("change", stop);
  }, []);
  useEffect(() => {
    if (paused || hover) return;
    const timer = window.setTimeout(() => setActive((active + 1) % slides.length), 6000);
    return () => window.clearTimeout(timer);
  }, [active, paused, hover]);

  function move(step: number) {
    setActive(i => (i + step + slides.length) % slides.length);
  }
  const button = "grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-navy/70 hover:bg-teal-800 focus-visible:outline-white";
  return (
    <section aria-label="Featured services" aria-roledescription="carousel" className="relative isolate overflow-hidden bg-navy text-white"
      onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
      onFocus={event => { if (event.target.matches(":focus-visible") && !event.currentTarget.contains(event.relatedTarget)) setPaused(true); }}>
      <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-[54%]">
      {slides.map(({photo}, i) => (
        <Image key={photo} src={"/" + photo + ".jpg"} alt="" fill priority={i===0} sizes="(min-width: 768px) 54vw, 100vw"
          className={"object-cover object-[center_39%] transition-all duration-1000 motion-reduce:transition-none " + (active===i ? "opacity-100" : "opacity-0 motion-safe:scale-105")}/>
      ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#002941_0%,rgba(0,41,65,.87)_55%,rgba(0,41,65,.56))] md:bg-[linear-gradient(90deg,#002941_0%,#003b60_46%,rgba(0,59,96,.12)_76%)]"/>
      <div className="container-wide pb-16 pt-8 sm:pt-12">
        <div className="grid" aria-live={paused ? "polite" : "off"}>
          {slides.map((slide,i) => (
            <div key={slide.photo} aria-hidden={active!==i}
              className={"col-start-1 row-start-1 flex flex-col items-start transition-opacity duration-500 motion-reduce:transition-none " + (active===i ? "opacity-100" : "pointer-events-none opacity-0")}>
              <p className="text-xs font-bold uppercase tracking-[.17em] text-teal-200">{categories[i].title}</p>
              <h1 className="mt-4 text-[clamp(1.8rem,4.2vw,3.55rem)] font-extrabold leading-tight tracking-tight">{slide.title}<br/><span className="text-teal-200">{slide.accent}</span></h1>
              <p className="mb-5 mt-3 max-w-lg leading-7 md:w-[46%]">{slide.text}</p>
              <Link tabIndex={active===i ? 0 : -1} href={"/services#category-"+i} className="button-primary mt-auto !px-4 !text-sm">{slide.action}<ArrowUpRight size={16}/></Link>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-3">
          <div className="hidden gap-1 lg:flex">
            {slides.map((slide,i)=><button key={slide.photo} aria-label={categories[i].title}
              aria-pressed={i===active} onClick={()=>{setActive(i);setPaused(true)}} className="group flex h-11 w-9 items-center">
              <span className={"h-1 w-full rounded-full group-hover:bg-white "+(i===active?"bg-teal-200":"bg-white/30")}/>
            </button>)}
          </div>
          <button className={button} aria-label="Previous slide" onClick={()=>move(-1)}><ChevronLeft size={20}/></button>
          <span className="text-sm tabular-nums">0{active+1} / 0{slides.length}</span>
          <button className={button} aria-label="Next slide" onClick={()=>move(1)}><ChevronRight size={20}/></button>
          <button className={button} aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={()=>setPaused(!paused)}>
            {paused ? <Play size={16}/> : <Pause size={16}/>}
          </button>
        </div>
      </div>
    </section>
  );
}
