"use client"
import { useGSAP } from "@gsap/react"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export const Navbar = ({children}: {children: React.ReactNode}) => {
  // useGSAP(() => {
  //   const tl = gsap.timeline({
  //     scrollTrigger: {
  //       trigger: '.navbar',
  //       start: "bottom top",
  //     }
  //   })

  //   tl.fromTo('.navbar', {
  //     backgroundColor: 'transparent',
  //   }, {
  //     backgroundColor: '#00000050',
  //     backgroundFilter: "blur(10px)",
  //     duration: 1,
  //     ease: "power1.inOut",

  //   })

  // }, [])
  return (
    <>
    <header className="px-6 py-4 mb-5
    sticky backdrop-blur-sm top-0">
      <nav className="flex gap-2 justify-between items-center">
            <Link href={"/"} className="flex gap-2">
                <Image src={"/icons/logo.png"} height={24} 
                width={28} alt="logo">
                </Image>
            <pre className="text-white/70
            font-bold text-lg hidden lg:block">DevMeets</pre>
            </Link>

        
            <ul className="text-white/70
            hidden sm:flex gap-16 px-8 ">
              {["Home", "Events", "Create Events"]
              .map((value, index) => (
                <Link href="/" key={index} >
                    <p className="hover:text-white/80
                    text-sm">
                      {value}
                    </p >
                </Link>
              ))}
            </ul>
        </nav>
    </header>
    {children}
    </>
  )
}
