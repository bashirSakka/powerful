// The entrance: stickers fly in one by one and get stuck on the door.
import gsap from 'gsap'

const GAP = 0.16 // seconds between one sticker and the next
const MAX_WAIT = 3000 // ms to wait for slow pictures before starting anyway

let stop = null // set while the entrance is waiting or playing

// Cut the entrance short, for when a project opens in the middle of it.
export const stopLanding = () => stop?.()

// One sticker. This moves the link, because sticker-motion.js owns the image.
function land(link, i) {
  const side = i % 2 ? 1 : -1 // take turns coming from the left and the right
  return gsap.timeline()
    // Fly in, big and close to you, until the top edge touches the door.
    .set(link, { transformOrigin: '50% 0%', transformPerspective: 700 })
    .fromTo(link,
      { xPercent: side * 90, yPercent: 50, scaleX: 2.1, scaleY: 2.1, rotation: side * 28, rotationX: 60 },
      { xPercent: 0, yPercent: 0, scaleX: 1.06, scaleY: 1.06, rotation: 0, rotationX: 42, duration: 0.42, ease: 'power2.in' })
    .fromTo(link, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: 'none' }, '<')
    // Smooth it down flat. Losing the class pulls the shadow in (style.css).
    .to(link, { rotationX: 0, scaleX: 1.04, scaleY: 0.93, duration: 0.13, ease: 'power2.in' })
    .call(() => link.classList.remove('landing'))
    // Stuck. A small wobble as it settles.
    .to(link, { scaleX: 1, scaleY: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
}

export function startLanding(home) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

  // Lowest layer first, so no sticker has to slide in under another.
  const layer = (link) => Number(getComputedStyle(link.parentElement).zIndex)
  const links = [...home.querySelectorAll('.sticker')].sort((a, b) => layer(a) - layer(b))
  let timeline = null

  links.forEach((link) => link.classList.add('landing'))
  gsap.set(links, { opacity: 0 })

  const finish = () => {
    stop = null
    timeline?.kill()
    home.removeEventListener('focusin', onFocus)
    links.forEach((link) => link.classList.remove('landing'))
    gsap.set(links, { clearProps: 'transform,transformOrigin,opacity' })
  }
  stop = () => {
    // The door is about to fade out. Hide what has not landed yet, so it does
    // not pop up first. Closing the project fades every spot back in.
    const inTheAir = links.filter((link) => link.classList.contains('landing'))
    gsap.set(inTheAir.map((link) => link.parentElement), { opacity: 0 })
    finish()
  }
  // Someone using the Tab key must see what is focused, so skip to the end.
  const onFocus = (event) => { if (event.target.matches(':focus-visible')) finish() }
  home.addEventListener('focusin', onFocus)

  const pictures = [...home.querySelectorAll('img')].map((img) => img.decode().catch(() => {}))
  const tooLong = new Promise((resolve) => setTimeout(resolve, MAX_WAIT))
  Promise.race([Promise.all(pictures), tooLong]).then(() => {
    if (!stop) return // cut short while waiting
    timeline = gsap.timeline({ delay: 0.2, onComplete: finish })
    links.forEach((link, i) => timeline.add(land(link, i), i * GAP))
  })
}
