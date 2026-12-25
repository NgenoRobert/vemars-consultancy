"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { categories } from "@/lib/categories";

const slides = [
  { photo: "office", title: "Beyond numbers.", accent: "Better decisions.", text: "Get help with bookkeeping, payroll and KRA returns for your business in Kenya.", action: "Explore accounting & tax" },
  { photo: "skyline", title: "Turning data", accent: "into insight.", text: "Design surveys, analyse economic trends and measure the impact of your programmes.", action: "Explore research services" },
  { photo: "meeting", title: "From business ideas", accent: "to sustainable growth.", text: "Test your business idea, estimate funding needs and plan your cash flow.", action: "Explore business advisory" },
  { photo: "classroom", title: "Empowering businesses", accent: "through technology.", text: "Build dashboards, launch a website or train your team in Excel and Power BI.", action: "Explore technology & training" },
];

export function HomeBanner() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPaused(motion.matches);
    const stop = () => { if (motion.matches) setPaused(true); };
    motion.addEventListener("change", stop);
    return () => motion.removeEventListener("change", stop);
  }, []);
  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setActive((active + 1) % slides.length), 6000);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  function move(step: number) {
    setActive(i => (i + step + slides.length) % slides.length);
  }
  const button = "grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-navy/70 hover:bg-teal-800 focus-visible:outline-white";
  return (
    <section aria-label="Featured services" aria-roledescription="carousel" className="relative isolate overflow-hidden bg-navy text-white"
      onFocus={event => { if (event.target.matches(":focus-visible") && !event.currentTarget.contains(event.relatedTarget)) setPaused(true); }}>
      {slides.map(({photo}, i) => (
        <Image key={photo} src={"/" + photo + ".jpg"} alt="" fill priority={i===0} sizes="100vw"
          className={"-z-20 object-cover object-[center_39%] transition-opacity duration-700 motion-reduce:transition-none " + (active===i ? "opacity-100" : "opacity-0")}/>
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/90 to-navy/70 lg:to-navy/20"/>
      <div className="container-wide pb-16 pt-8 sm:pt-12">
        <div className="grid" aria-live={paused ? "polite" : "off"}>
          {slides.map((slide,i) => (
            <div key={slide.photo} aria-hidden={active!==i}
              className={"col-start-1 row-start-1 flex flex-col items-start transition-opacity duration-500 motion-reduce:transition-none " + (active===i ? "opacity-100" : "pointer-events-none opacity-0")}>
              <p className="text-xs font-bold uppercase tracking-[.17em] text-emerald-300">{categories[i].title}</p>
              <h1 className="mt-4 text-[clamp(1.45rem,6vw,3.5rem)] font-extrabold leading-tight tracking-tight">{slide.title}<br/><span className="text-emerald-300">{slide.accent}</span></h1>
              <p className="mb-5 mt-3 max-w-lg leading-7">{slide.text}</p>
              <Link tabIndex={active===i ? 0 : -1} href={"/services#category-"+i} className="button-primary mt-auto !px-4 !text-sm">{slide.action}<ArrowUpRight size={16}/></Link>
            </div>
          ))}
        </div>
        <div className="mt-5 flex items-center gap-3">
          <button className={button} aria-label="Previous slide" onClick={()=>move(-1)}><ChevronLeft size={20}/></button>
          <span className="text-sm tabular-nums">0{active+1} / 04</span>
          <button className={button} aria-label="Next slide" onClick={()=>move(1)}><ChevronRight size={20}/></button>
          <button className={button} aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={()=>setPaused(!paused)}>
            {paused ? <Play size={16}/> : <Pause size={16}/>}
          </button>
        </div>
      </div>
    </section>
  );
}
