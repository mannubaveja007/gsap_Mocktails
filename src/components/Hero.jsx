import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/all'
import gsap from 'gsap'
import React from 'react'

const Hero = () => {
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
        .to('right-leaf' , {y : 200 } , 0)
        .to('.left-leaf' , {y : -200} , 0)

    }, [])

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
        </>
    )
}

export default Hero