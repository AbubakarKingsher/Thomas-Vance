import React, { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { ScrollTrigger } from 'gsap/all';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

function App() {

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 3), // smooth cubic easing
      smoothWheel: true,
    });

    // Lenis scroll update → ScrollTrigger update
    lenis.on("scroll", ScrollTrigger.update);

    // GSAP ticker ke sath Lenis ko sync karna
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000); // GSAP time → ms
    });

    // Lag smoothing disable → instant response
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(() => lenis.raf()); // cleanup
    };
  }, []);

  gsap.registerPlugin(ScrollTrigger);

  let xOrigen = gsap.utils.random(-100, 100)


  useGSAP(() => {
    gsap.utils.toArray(".imgs").forEach((elem) => {
      const tl = gsap.timeline()
      tl.set(elem, {
        transformOrigin: xOrigen < 0 ? 0 : 100
      }, "start")
        .to(elem, {
          scale: 0,
          duration: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: elem,
            start: "top 0",
            end: "bottom 0",
            scrub: true
          }
        }, "start")
        .to(elem, {
          xPercent: xOrigen > 0 ? 20 : -20,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: elem,
            start: "top 0",
            end: "bottom 10",
            scrub: true,
          }
        })
    })
  }, [])

  const data = [
    { img: "1.jpg", colStart: 1, rowStart: 1 },
    { img: "2.jpg", colStart: 1, rowStart: 5 },
    { img: "3.jpg", colStart: 2, rowStart: 3 },
    { img: "4.jpg", colStart: 2, rowStart: 8 },
    { img: "5.jpg", colStart: 3, rowStart: 2 },
    { img: "6.jpg", colStart: 3, rowStart: 10 },
    { img: "7.jpg", colStart: 4, rowStart: 6 },
    { img: "8.jpg", colStart: 4, rowStart: 12 },
    { img: "9.jpg", colStart: 5, rowStart: 4 },
    { img: "10.jpg", colStart: 5, rowStart: 14 },
    { img: "11.jpg", colStart: 6, rowStart: 7 },
    { img: "12.jpg", colStart: 6, rowStart: 15 },
    { img: "13.jpg", colStart: 7, rowStart: 9 },
    { img: "14.jpg", colStart: 7, rowStart: 18 },
    { img: "15.jpg", colStart: 8, rowStart: 5 },
    { img: "16.jpg", colStart: 8, rowStart: 13 },
    { img: "17.jpg", colStart: 2, rowStart: 15 },
    { img: "18.jpg", colStart: 4, rowStart: 20 },
    { img: "19.jpg", colStart: 3, rowStart: 19 },
    { img: "20.jpg", colStart: 8, rowStart: 19 },
  ];

  return (
    <div className='w-full bg-[#856C64] overflow-hidden'>
      <div className="img-container grid grid-cols-8 grid-rows-20 gap-2">
        {data.map((item, idx) => {
          return <img key={idx} style={{ gridColumnStart: item.colStart, gridRowStart: item.rowStart }} className="imgs col-span-1 row-span-1 w-[17vw]" src={item.img} />
        })}
      </div>
      <div className='fixed top-0 z-30 left-0 h-screen w-full flex items-center flex-col justify-center'>
        <h1 className='text-[8vw] font-bold uppercase leading-none'>
          Thomas Vance<sup>®</sup>
        </h1>
        <p className='text-[2vw] mt-4'>並外れたファッション</p>
      </div>
      <div className='h-screen relative z-40 bg-[#C3BCBC] w-full flex items-center justify-center text-[2.2vw] px-[20%] leading-[3vw]'>
        <p>From the dawn of civilisation onwards crowds have always undergone the influence of illusions. It is to the creators of illusions that they have raised more temples, statues, and altars than to any other class of men.</p>
      </div>
    </div>
  )
}

export default App