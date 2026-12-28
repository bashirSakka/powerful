// Exercises 3, 4 and 6: the clicked sticker flies off the fridge and becomes the title.
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { pages } from './projects.js'
import { resetSticker } from './sticker-motion.js'
import { stopLanding } from './sticker-landing.js'
import { createRouter } from './router.js'
import { projectPage } from './project-page.js'
import { startReveal } from './scroll-reveal.js'

gsap.registerPlugin(Flip)

// Add ?slow to the address to watch everything at quarter speed.
if (new URLSearchParams(location.search).has('slow')) gsap.globalTimeline.timeScale(0.25)

const FLIGHT = { duration: 0.7, ease: 'power3.inOut' }

// Everything Flip may leave on a sticker when a flight is cut short.
const FLIGHT_STYLES = 'transform,width,height,top,left,minWidth,minHeight,maxWidth,maxHeight'

export function initProjectView() {
  const home = document.querySelector('.home')
  const view = document.querySelector('.project')
  const slot = view.querySelector('.title-slot')
  const back = view.querySelector('.back')
  const content = view.querySelector('.project-content')
  const next = view.querySelector('.next')
  const nextSlot = next.querySelector('.next-slot')
  const chrome = [view.querySelector('.bar'), content, next]

  // Stickers move around, so remember which spot on the door each one owns.
  const links = [...home.querySelectorAll('[data-project]')]
  const spots = new Map(links.map((link) => [link, link.parentElement]))
  const linkFor = (slug) => links.find((link) => link.dataset.project === slug)
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

  const siteTitle = document.title

  let placing = null // timer that moves the next sticker into place
  let stopReveal = null // cleans up the scroll motion of the open project
  let open = null // { slug, link, spot } while a project is showing

  // Animate opacity, or jump straight there when the page opens on a project.
  const fade = (targets, opacity, { instant, ...options }) => {
    // Cancel older fades first, including delayed ones that have not started.
    // Otherwise close()'s late fade-in brings the fridge back over the next page.
    gsap.killTweensOf(targets, 'opacity')
    if (instant) gsap.set(targets, { opacity })
    else gsap.to(targets, { opacity, ...options })
  }

  // Both parents keep the sticker's shape while it is away.
  function keepShape(link, spot) {
    const { naturalWidth, naturalHeight } = link.querySelector('img')
    if (!naturalWidth) return // not loaded yet
    spot.style.aspectRatio = slot.style.aspectRatio = `${naturalWidth} / ${naturalHeight}`
  }

  // Move the real sticker element to a new parent, then animate from where it was.
  // from: a position recorded earlier, if the page has changed since.
  function fly(link, parent, instant, from) {
    // Pin it to its parent's corner, so its changing size pushes nothing around.
    link.classList.add('flying')

    // 1. FIRST: remember where it is now, even in the middle of a flight.
    const before = from ?? Flip.getState(link)
    Flip.killFlipsOf(link, false)
    gsap.set(link, { clearProps: FLIGHT_STYLES })

    // 2. LAST: put it where it should end up.
    parent.append(link)
    resetSticker(link)

    const land = () => {
      link.classList.remove('flying')
      gsap.set(link, { clearProps: FLIGHT_STYLES })
    }
    if (instant) return land()
    if (reducedMotion.matches) {
      land()
      gsap.fromTo(link.querySelector('img'), { opacity: 0 }, { opacity: 1, duration: 0.2, overwrite: 'auto' })
      return
    }

    // 3. INVERT + PLAY: Flip shifts it back to the old place, then lets go.
    Flip.from(before, { ...FLIGHT, onComplete: land })
  }

  // Move a sticker with no animation, stopping any flight it was in.
  function put(link, parent) {
    Flip.killFlipsOf(link, false)
    link.classList.remove('flying')
    link.removeAttribute('tabindex')
    gsap.set(link, { clearProps: FLIGHT_STYLES })
    gsap.set(link.querySelector('img'), { opacity: 1, overwrite: 'auto' })
    parent.append(link)
    resetSticker(link)
  }

  // Exercise 6: the real sticker of the next project waits at the bottom.
  function prepareNext(project, instant) {
    const following = pages[(pages.indexOf(project) + 1) % pages.length] // last loops to first
    const link = linkFor(following.slug)
    const { naturalWidth, naturalHeight } = link.querySelector('img')
    nextSlot.classList.toggle('small', !following.images)
    if (naturalWidth) nextSlot.style.aspectRatio = `${naturalWidth} / ${naturalHeight}`

    // It is still on the door, fading out with the rest. Take it once that is done.
    if (instant) put(link, nextSlot)
    else placing = gsap.delayedCall(FLIGHT.duration + 0.05, () => put(link, nextSlot))
  }

  // Give the waiting sticker back to the door, unless it is the one we need.
  function returnNext(except) {
    placing?.kill()
    const link = nextSlot.firstElementChild
    if (link && link !== except) put(link, spots.get(link))
  }

  // Leave a copy of the old page behind that fades out while the new one starts.
  function leaveGhost() {
    for (const part of [slot, content]) {
      // The title is tilted, so work from its centre and its untilted size.
      const box = part.getBoundingClientRect()
      const ghost = part.cloneNode(true)
      ghost.classList.add('ghost')
      ghost.inert = true
      ghost.style.width = `${part.offsetWidth}px`
      ghost.style.left = `${box.left + box.width / 2 - part.offsetWidth / 2}px`
      ghost.style.top = `${box.top + box.height / 2 - part.offsetHeight / 2}px`
      view.append(ghost)
      gsap.to(ghost, { opacity: 0, duration: 0.25, onComplete: () => ghost.remove() })
    }
  }

  // From one project straight to another.
  function swap(slug, instant) {
    const link = linkFor(slug)
    const from = Flip.getState(link) // before the page scrolls or changes
    if (!instant) leaveGhost()

    const old = open
    open = null
    stopReveal?.()
    returnNext(link)
    put(old.link, old.spot)
    gsap.set(old.spot, { opacity: 0, overwrite: 'auto' }) // the door stays hidden
    show(slug, instant, from)
  }

  function show(slug, instant, from) {
    stopLanding()
    const project = pages.find((p) => p.slug === slug)
    const link = linkFor(slug)
    const spot = spots.get(link)
    const img = link.querySelector('img')
    open = { slug, link, spot }
    document.title = `${project.name} | ${siteTitle}`

    if (view.dataset.slug !== project.slug) {
      view.dataset.slug = project.slug
      gsap.set(content, { opacity: 0 })
      content.innerHTML = projectPage(project)
    }

    slot.classList.toggle('small', !project.images) // characters are tall, not wide
    keepShape(link, spot)

    // If the spot is still fading in, the sticker carries on from that opacity.
    // Fade the image, not the link: Flip controls the link's own opacity.
    gsap.fromTo(img, { opacity: gsap.getProperty(link.parentElement === nextSlot ? next : spot, 'opacity') * gsap.getProperty(img, 'opacity') },
      { opacity: 1, duration: 0.2, overwrite: 'auto' })

    home.inert = true
    view.inert = false
    view.scrollTop = 0
    stopReveal = startReveal(view)
    link.tabIndex = -1
    fly(link, slot, instant, from)
    prepareNext(project, instant)

    const others = [...home.querySelectorAll('.fridge-body, .spot')].filter((el) => el !== spot)
    gsap.killTweensOf(spot, 'opacity')
    gsap.set(spot, { opacity: 1 })
    fade(others, 0, { instant, duration: 0.3, ease: 'power1.out' })
    fade(chrome, 1, { instant, duration: 0.4, delay: 0.35 })
    if (!instant) back.focus({ preventScroll: true })
  }

  function close(instant) {
    const { link, spot } = open
    open = null
    stopReveal?.()
    returnNext()
    document.title = siteTitle
    keepShape(link, spot)

    view.inert = true
    home.inert = false
    link.removeAttribute('tabindex')
    fly(link, spot, instant)

    const others = [...home.querySelectorAll('.fridge-body, .spot')].filter((el) => el !== spot)
    gsap.killTweensOf(spot, 'opacity')
    gsap.set(spot, { opacity: 1 })
    fade(others, 1, { instant, duration: 0.4, delay: 0.2 })
    fade(chrome, 0, { instant, duration: 0.15 })
    link.focus({ preventScroll: true })
  }

  // Make the screen match the address.
  function render(slug, { instant }) {
    if (open?.slug === slug) return
    if (open && slug) swap(slug, instant)
    else if (slug) show(slug, instant)
    else if (open) close(instant)
  }

  const router = createRouter({ slugs: pages.map((p) => p.slug), render })

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-project]')
    // Leave "open in new tab" clicks to the browser.
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (link !== open?.link) router.openProject(link.dataset.project)
  })
  back.addEventListener('click', router.goHome)
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') router.goHome() })
}
