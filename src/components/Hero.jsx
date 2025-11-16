import { useGSAP } from '@gsap/react'
import { SplitText, ScrollTrigger } from 'gsap/all'
import gsap from 'gsap'
import React, { useRef } from 'react'
import { useMediaQuery } from 'react-responsive'

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
    const videoRef = useRef();

    const isMobile = useMediaQuery({maxWidth : 767})
    useGSAP(() => {
        const heroSplit = new SplitText('.title', {type: 'chars,words'});
        const ParagraphSplit = new SplitText('.subtitle', {type: 'lines'});
        heroSplit.chars.forEach((chars) => chars.classList.add('text-gradient'));

        // Animate the title characters
        gsap.from(heroSplit.chars, {
            opacity: 0,
            y: 50,
            rotationX: -90,
            stagger: 0.06 ,
            duration: 1.8,
            ease: 'expo.out'
        });

        // Animate the subtitle lines
        gsap.from(ParagraphSplit.lines, {
            opacity: 0,
            y: 30,
            stagger: 0.2,
            duration: 0.8,
            delay: 0.5,
            ease: 'expo.out'
        });
        gsap.timeline({
            scrollTrigger : {
                trigger : "#hero",
                start : 'top top',
                end : 'bottom top',
                scrub : true,
            }
        })
        .to('.right-leaf' , {y : 200 } , 0)
        .to('.left-leaf' , {y : -200} , 0)

        const startValue= isMobile ?  'top 60%' : 'center 60%';
        const endValue = isMobile ? '120% top' : 'bottom top';

        // Video scroll animation timeline
        const videoTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: '#hero',
                start: startValue,
                end: endValue,
                scrub: 1,
                pim : true,
                onUpdate: (self) => {
                    if (videoRef.current) {
                        // Sync video playback with scroll position
                        const duration = videoRef.current.duration;
                        if (duration) {
                            videoRef.current.currentTime = duration * self.progress;
                        }
                    }
                }
            }
        });

        // Animate video container scale and opacity
        videoTimeline
            .fromTo('.video',
                {
                    scale: 1.2,
                    opacity: 0,
                    borderRadius: '0%'
                },
                {
                    scale: 1,
                    opacity: 1,
                    borderRadius: '2%',
                    ease: 'power2.out'
                }
            );

    }, [isMobile])

    return (
        <>
            <section id='hero' className='noisy' >
                <h1 className='title'>MoJiT0</h1>
                <img src="/images/cocktail-left-leaf.png" alt="left-leaf" className='left-leaf' />
                <img src="/images/cocktail-right-leaf.png" alt="right-leaf" className='right-leaf' />

                <div className='body'>
                    <div className='content'>
                        <div className='space-y-5 hidden md:block'>
                            <p>Cool. Crisp. Classic. Old!</p>
                            <p className='subtitle'>
                                SIp the Spirit <br></br> of Summer
                            </p>
                        </div>
                        <div className='view-cocktails'>
                            <p className='subtitle'>Every Cocktail on our menu is a blend of premium ingredients, creative flair, and timeless recipes - designed to delight your senses.
                            </p>
                            <a href="#cocktails">View Cocktails</a>
                        </div>
                    </div>
                </div>
            </section>
            <div className='video absolute inset-0'>
                    <video src="/videos/input.mp4" muted playsInline preload='auto' ref={videoRef}></video>

            </div>
        </>
    )
}

export default Hero