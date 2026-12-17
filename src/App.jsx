import React, { useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from "gsap";
import 'remixicon/fonts/remixicon.css'


const App = () => {

  let [showContent, setShowContent ] = useState(false)

  useGSAP(() =>
  {


    const tl = gsap.timeline();

    tl.to(".vi-mask-group", 
      {
        rotate: 10,
        duration: 2,
        ease: "Power4.easeInOut",
        transformOrigin: "50% 50%",
      }
    )
    .to(".vi-mask-group", {
      scale: 10, 
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut", 
      transformOrigin: "50% 50%",
      opacity: 0, 
      onUpdate: function(){
        if(this.progress() >= .9)
        {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      }
    })
  })

  useGSAP(() => 
  {

    if(!showContent) return ;

    gsap.to(".main", {
      scale: 1,
      rotate: 0, 
      delay: -1,
      duration: 2,
      ease: "Expo.easeInOut",
    } )

    gsap.to(".sky", {
      scale: 1,
      rotate: 0, 
      delay: -.8,
      duration: 2,
      ease: "Expo.easeInOut",
    } )

    gsap.to(".bg", {
      scale: 1,
      rotate: 0, 
      delay: -.8,
      duration: 2,
      ease: "Expo.easeInOut",
    } )

    // gsap.to(".hero", {
    //   scale: 1.4,
    //   x: "-50%",
    //   bottom: "-25%",
    //   rotate: 0, 
    //   delay: -.8,
    //   duration: 2,
    //   ease: "Expo.easeInOut",
    // } )


    const main = document.querySelector(".main")

    main?.addEventListener("mousemove", function(e)
    {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40

      gsap.to(".imagesdiv .text", {
        x: `${xMove * 0.4}%`
      });
      gsap.to(".sky", {
        x: xMove,
      });
      gsap.to(".bg", {
        x: xMove * 1.9,
      });
    })
  }, [showContent])

  return (
    <>
      <div className='svg flex items-center justify-center fixed top-0 left-0 z-100 w-full h-screen overflow-hidden bg-black'>

        <svg viewBox='0 0 800 600' preserveAspectRatio='xMidYMid slice' >

          <defs>

              <mask id="viMask">

                <rect width="100%" height="100%" fill="black" />

                <g className='vi-mask-group'>

                  <text 
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline='middle'
                  fontFamily='Arial Black'
                  >
                    VI
                  </text>

                </g>

              </mask>

          </defs>

          <image href='./bg.png'
          width="100%"
          height="100%"
          preserveAspectRatio='xMidYMid slice'
          mask='url(#viMask)'
          />

        </svg>

      </div>

      {showContent && 
      <div className='main w-full rotate-[-10deg] scale-[1.7]'>

          <div className='landing overflow-hidden relative w-full h-screen bg-black'>

              <div className='navbar absolute top-0 z-20 left-0 w-full py-10 px-10'>

                  <div className='logo flex gap-7'>

                      <div className='lines flex flex-col gap-1.25'>

                        <div className='line w-15 h-2 bg-white'></div>
                        <div className='line w-8 h-2 bg-white'></div>
                        <div className='line w-5 h-2 bg-white'></div>

                      </div>

                      <h3 className='text-4xl -mt-2 leading-none text-white'>Rockstar</h3>
                  </div>

              </div>


              <div className='imagesdiv overflow-hidden relative w-full h-screen'>

                <img className='sky scale-[1.7] rotate-[-20deg] absolute top-0 left-0 w-full h-full object-cover' src="./sky.png" alt="" />


                <img className='bg absolute rotate-[-3deg] scale-[1.8] top-0 left-0 w-full h-full object-cover' src="./bg.png" alt="" />


                <div className='text text-white absolute top-10 left-1/2 -translate-x-1/2 flex flex-col gap-3'>

                  <h1 className='text-9xl leading-none -ml-40'>grand</h1>
                  <h1 className='text-9xl leading-none -ml-70'>theft</h1>
                  <h1 className='text-9xl leading-none -ml-70'>auto</h1>

                </div>

                <img className='hero absolute bottom-0 left-1/2 -translate-x-1/2
                h-[85%] w-auto object-contain object-bottom ' src="./Hero.png" alt="" />

              </div>

              <div className='btmbar text-white absolute bottom-0 left-0 w-full py-15 px-10 bg-linear-to-t from-black to-transparent'>

                  <div className='flex gap-4 items-center'>
                    <i className="text-4xl ri-arrow-down-line"></i>
                    <h3 className='text-xl font-[Helvetica_Now_Display]'>Scroll Down</h3>
                  </div>

                  <img className='absolute h-16.25 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' src="./ps5.png" alt="" />

              </div>
        

          </div>

          <div className='w-full h-screen flex px-10 bg-black items-center justify-center'>
            <div className="cntnr flex text-white w-full h-[80%]">
              
            <div className="ling relative w-1/2 h-full">
              <img className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.80]' src="./Hero-3.png" alt="" />
            </div>


            
            <div className='rimg w-[25%]'>
              <h1 className='text-5xl'>Still Running</h1>
              <h1 className='text-5xl'>NOT HUNTING</h1>

              <p className='mt-10 text-l font-[Helvetica_Now_Display]'>Welcome to a city where fortunes are made, loyalty is tested, and every street has a story. Chase the dream, take the risk, and make your own rules. In this city, nobody remembers the ordinary.</p>
              <p className='mt-3 text-l font-[Helvetica_Now_Display]'>
                Bright lights. Fast cars. Dangerous nights. Welcome to a world where the only limit is how far you're willing to go.
              </p>
              <p className='mt-3 text-l font-[Helvetica_Now_Display]'>
                Under the neon lights and endless summer skies, every corner hides a secret and every decision comes with a price. From high-speed chases to unforgettable nights, this is a world where ambition meets chaos. Trust is rare, danger is everywhere, and the streets never forget. Make your move, write your story, and leave your mark on the city.
              </p>

              <button className='bg-yellow-500 px-10 py-10 text-black mt-10'>Download Now</button>
            </div>
            </div>
          </div>

        </div>
      }

    </>
  )
}

export default App


