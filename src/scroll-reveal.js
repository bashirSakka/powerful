// Exercise 5: parts of the page rise into place as you scroll to them.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Runs each time a project opens. view is the .project element.
export function startReveal(view) {
  // Skip the ghost: the fading copy of the page you just left.
  const items = view.querySelectorAll('.project-content:not(.ghost) [data-reveal]')

  // As in exercise 2: nothing in here runs when reduced motion is on.
  const motion = gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    items.forEach((item) => {
      gsap.from(item, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          // Its top reaches 88% down the screen. clamp() keeps that point within
          // reach for the last item, which may never get that high.
          start: 'clamp(top 88%)',
          scroller: view, // .project scrolls, not the window
        },
      })
    })
  })

  // Called when the project closes: removes the triggers and the inline styles.
  return () => motion.revert()
}
