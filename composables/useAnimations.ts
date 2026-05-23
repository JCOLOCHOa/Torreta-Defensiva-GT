import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export const useAnimations = () => {
  const initScrollReveal = () => {
    gsap.registerPlugin(ScrollTrigger)
    const reveals = document.querySelectorAll('.reveal')
    reveals.forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      )
    })
  }

  const initStatCounters = (statCards) => {
    gsap.registerPlugin(ScrollTrigger)
    statCards.forEach(card => {
      const numEl = card.querySelector('.stat-number')
      if (!numEl) return
      const target = parseInt(numEl.dataset.target)
      ScrollTrigger.create({
        trigger: card,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(numEl, {
            innerHTML: target,
            duration: 2,
            snap: { innerHTML: 1 },
            ease: 'power2.out'
          })
        }
      })
    })
  }

  const initHeroAnimations = (heroImageRef) => {
    if (heroImageRef.value) {
      gsap.from(heroImageRef.value, {
        y: 150,
        scale: 0.7,
        opacity: 0,
        duration: 1.8,
        ease: 'power4.out',
        delay: 0.5
      })
      gsap.to(heroImageRef.value, {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 2.3
      })
    }
    gsap.from('.glitch', {
      opacity: 0,
      y: 50,
      stagger: 0.15,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.8
    })
  }

  return { initScrollReveal, initStatCounters, initHeroAnimations }
}
