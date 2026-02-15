"use client"
import Button, { Variant } from "@/components/Button";
import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

import { ScrollTrigger, SplitText } from 'gsap/all'; 
import Features from "@/components/Features";
gsap.registerPlugin(SplitText, ScrollTrigger);

export default function page(){
  const scrollRef = useRef(null);
  const textRef = useRef<HTMLPreElement>(null);
  
  useGSAP(() => {
    // splitText.words.forEach(() => {
      const splitText = new SplitText(".title", {type: "words, chars"})

      gsap.from(splitText.chars, {
        yPercent: 100,
        opacity: 0,
        scale: 0.8,
        stagger: 0.06,
        // stagger:0.08,
        duration: 1,
        ease: "expo.out",       
      })
    // })
  }, [textRef])
  return (
    <div className="min-h-screen px-24">
      <main className="flex flex-col gap-8">
        {/*  */}
        <h1 id="splitText" className="text-6xl text-white/70
        leading-14 tracking-tight
        font-bold  flex flex-wrap justify-center ">
          <pre className="title" >
            The Hub For Every Dev 
          </pre>
          <pre className="title">Meets You Must'nt Miss </pre>
        </h1>
        <pre className="flex flex-wrap justify-center text-white/80 text-lg
        ">
          Hackathons, Meetups, Conference, All in one place
        </pre>

        <div className="text-center w-full">
            <Button variant={Variant.SECONDARY}
            className={`px-16 py-3 text-white/70
            hover:bg-[#171717]/80
            hover:text-white/80`}>
              <pre>  
                Explore Events
              </pre>
            </Button>
        </div>

        <Features></Features>
      </main>
    </div>
  )
}

