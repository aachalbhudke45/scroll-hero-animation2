"use client"
import { useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function Home() {

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // 🔤 Text animation
    gsap.from(".letter", {
      opacity: 0,
      y: 50,
      stagger: 0.05,
      duration: 1
    })

    // 📊 Stats animation
    gsap.from(".stat", {
      opacity: 0,
      y: 20,
      stagger: 0.2,
      delay: 0.5
    })

    // 🚗 Scroll animation
    gsap.to("#car", {
      x: 600,
      scale: 1.5,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    })

  }, [])

  const text = "WELCOME ITZ FIZZ"

  return (
    <main className="bg-black text-white">

      <section id="hero" className="h-[200vh]">

        <div className="sticky top-0 h-screen flex flex-col items-center justify-center relative overflow-hidden">

          {/* 🔤 Heading */}
          <h1 className="text-5xl tracking-[1rem] flex flex-wrap justify-center">
            {text.split("").map((char, i) => (
              <span key={i} className="letter">
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>

          {/* 📊 Stats */}
          <div className="flex gap-10 mt-10">
            <div className="stat">+120% Growth</div>
            <div className="stat">98% Accuracy</div>
            <div className="stat">3x Speed</div>
          </div>

          {/* 🚗 Car */}
          <img
            id="car"
            src="/car2.png"
            alt="car"
            className="absolute bottom-10 left-0 w-[300px]"
          />

        </div>

      </section>

    </main>
  )
}