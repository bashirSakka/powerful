// Exercise 2: how a sticker feels when you touch it.
import gsap from 'gsap'

// Every pose lists the same properties, so any pose can follow any other.
const POSES = {
  rest: { yPercent: 0, scaleX: 1, scaleY: 1, rotation: 0, duration: 0.6, ease: 'elastic.out(1, 0.55)' },
  lifted: { yPercent: -7, scaleX: 1.08, scaleY: 1.08, rotation: 3, duration: 0.35, ease: 'back.out(2.5)' },
  pressed: { yPercent: 2, scaleX: 1.05, scaleY: 0.9, rotation: 0, duration: 0.1, ease: 'power2.out' },
}
const MAX_TILT = 16 // degrees, at the very edge of the sticker

function addMotion(link, signal) {
  // The link stays still and only the image inside it moves.
  const img = link.querySelector('img')
  const state = { hover: false, focus: false, press: false }

  const update = () => {
    const pose = state.press ? 'pressed' : state.hover || state.focus ? 'lifted' : 'rest'
    gsap.to(img, { ...POSES[pose], overwrite: 'auto' })
  }
  const set = (changes) => {
    Object.assign(state, changes)
    update()
  }

  // Tilt towards the cursor. quickTo reuses one tween instead of making
  // a new one for every mouse move.
  gsap.set(img, { transformPerspective: 500 })
  const tiltX = gsap.quickTo(img, 'rotationX', { duration: 0.3, ease: 'power3.out' })
  const tiltY = gsap.quickTo(img, 'rotationY', { duration: 0.3, ease: 'power3.out' })
  const tilt = (event) => {
    const box = link.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5 // -0.5 left, 0.5 right
    const y = (event.clientY - box.top) / box.height - 0.5
    tiltX(-y * 2 * MAX_TILT)
    tiltY(x * 2 * MAX_TILT)
  }
  const flatten = () => {
    tiltX(0)
    tiltY(0)
  }

  const on = (type, handler) => link.addEventListener(type, handler, { signal })
  const isTouch = (event) => event.pointerType === 'touch'

  // Mouse: hover and tilt. A finger cannot hover, so touch skips these.
  on('pointerenter', (e) => { if (!isTouch(e)) set({ hover: true }) })
  on('pointermove', (e) => { if (!isTouch(e)) tilt(e) })
  on('pointerleave', () => { set({ hover: false, press: false }); flatten() })

  // Mouse and touch: press.
  on('pointerdown', (e) => { if (e.button === 0) set({ press: true }) })
  on('pointerup', () => set({ press: false }))
  on('pointercancel', () => { set({ hover: false, press: false }); flatten() })

  // Keyboard: focus lifts, Enter presses.
  on('focus', () => set({ focus: link.matches(':focus-visible') }))
  on('blur', () => set({ focus: false, press: false }))
  on('keydown', (e) => { if (e.key === 'Enter' && !e.repeat) set({ press: true }) })
  on('keyup', (e) => { if (e.key === 'Enter') set({ press: false }) })

  // Sent when the sticker moves to another view: the cursor is no longer on it,
  // but the browser does not always tell us so.
  on('sticker:reset', () => { set({ hover: false, focus: false, press: false }); flatten() })

  return img
}

export const resetSticker = (link) => link.dispatchEvent(new Event('sticker:reset'))

export function initStickerMotion(links) {
  // Runs only if the visitor allows motion. If they change that setting while
  // the page is open, the cleanup below runs and everything stops.
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const controller = new AbortController()
    const images = [...links].map((link) => addMotion(link, controller.signal))

    return () => {
      controller.abort()
      gsap.killTweensOf(images)
      gsap.set(images, { clearProps: 'transform' })
    }
  })
}
