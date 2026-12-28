// The fridge, with every sticker placed on it as a link.
import './style.css'
import './project-page.css'
import { pages, contact } from './projects.js'
import { initStickerMotion } from './sticker-motion.js'
import { initProjectView } from './project-view.js'
import { startLanding } from './sticker-landing.js'

// x, y: centre of the sticker, w: its width. All three are % of the fridge.
// r: rotation in degrees. z: layer order (higher sits on top).
const placement = {
  Batman: { x: 29, y: 17, w: 36, r: -6, z: 1 },
  'Spider-Man': { x: 62, y: 20.5, w: 23, r: 6, z: 2 },
  Kirby: { x: 80, y: 10, w: 18, r: 6, z: 3 },
  Hulk: { x: 27, y: 48, w: 32, r: -6, z: 4 },
  Mario: { x: 66, y: 45, w: 22, r: 5, z: 5 },
  Wolverine: { x: 26, y: 72, w: 24, r: -5, z: 6 },
  SpongeBob: { x: 67, y: 70, w: 38, r: 6, z: 7 },
  'Say hi': { x: 38, y: 88.5, w: 42, r: -4, z: 8 },
}

const items = [
  ...pages.map((p) => ({ ...p, href: `#/${p.slug}` })),
  { ...contact, href: 'mailto:bashirsakka003@gmail.com' },
].map((item) => ({ ...item, ...placement[item.name] }))

// Top to bottom, so the Tab key follows what you see.
items.sort((a, b) => a.y - b.y)

// The spot holds the place on the door and never moves. The sticker inside can leave.
const hasPage = (slug) => pages.some((p) => p.slug === slug)
const sticker = ({ slug, name, sticker, size, href, x, y, w, r, z }) => `
  <div class="spot" style="--x:${x}%; --y:${y}%; --w:${w}%; --r:${r}deg; --z:${z}">
    <a class="sticker" href="${href}" ${hasPage(slug) ? `data-project="${slug}"` : ''}>
      <img src="${sticker}" alt="${name}" width="${size[0]}" height="${size[1]}" draggable="false">
    </a>
  </div>`

document.querySelector('#app').innerHTML = `
  <div class="home">
    <h1 class="visually-hidden">Fridge portfolio</h1>
    <div class="fridge">
      <img class="fridge-body" src="/fridge.svg" alt="">
      ${items.map(sticker).join('')}
    </div>
  </div>
  <article class="project" inert>
    <header class="bar">
      <button class="back" type="button" aria-label="Back to the fridge">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5l-7 7 7 7M4 12h16"/></svg>
      </button>
      <span>Bashir Sakka</span>
      <a href="${items.find((item) => item.slug === 'contact').href}">Say hi</a>
    </header>
    <h1 class="title-slot"></h1>
    <div class="project-content"></div>
    <nav class="next" aria-label="Next project">
      <p>Next</p>
      <div class="next-slot"></div>
    </nav>
  </article>
`

initStickerMotion(document.querySelectorAll('.sticker'))
initProjectView()

// A link straight to a project hides the door, so there is nothing to land on.
const home = document.querySelector('.home')
if (!home.inert) startLanding(home)
