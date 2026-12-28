// Exercise 5: the content of a project page. One template for every project.
// Layout is in project-page.css, scroll motion in scroll-reveal.js.

const SIZES = [[1600, 900], [1200, 1500], [1200, 1500], [1200, 1200]]
const LABELS = ['packaging', 'slogan poster', 'logo pattern', 'logo badge']

// Say what each picture shows, including the words printed on it.
const brandAlts = ({ name, brand }) => [
  `Three ${brand.name} ${brand.packs}, with ${name} on the front`,
  `Poster of ${name} with the slogan: ${brand.slogan}`,
  `${brand.name} packaging on a pattern of repeated ${brand.name} logos`,
  `${brand.name} logo across a round badge`,
]

// width and height reserve the space before the picture has loaded.
// lazy: the browser fetches it only when you scroll near it.
const picture = (project, i) => `
  <img src="${project.images[i]}" alt="${project.alts?.[i] ?? `${project.name} ${LABELS[i]}`}"
       width="${SIZES[i][0]}" height="${SIZES[i][1]}" loading="lazy">`

const gallery = (project) => `
  <div class="gallery">
    <div class="slogan" data-reveal>${picture(project, 1)}</div>
    <div class="pattern" data-reveal>${picture(project, 2)}</div>
    <div class="badge" data-reveal>${picture(project, 3)}</div>
  </div>`

// Character pages: the fridge product invented for that character.
const brandSection = ({ name, brand: data }) => {
  const brand = { ...data, alts: brandAlts({ name, brand: data }) }
  return `
  <section class="brand" aria-label="${brand.name}, a brand for ${name}">
    <div class="intro" data-reveal>
      <h2>${brand.headline}</h2>
      <div>
        <p>${brand.text}</p>
        <p class="brand-note">${brand.name} is an unofficial fan concept, not a real product.</p>
      </div>
    </div>
    <div class="hero" data-reveal>${picture(brand, 0)}</div>
    ${gallery(brand)}
  </section>`
}

export const projectPage = (project) => `
  ${project.images
    ? `<div class="hero">${picture(project, 0)}</div>`
    : `<div class="hero portrait" style="background:${project.color}">
         <!-- Empty alt: the title above is the same picture and already says the name. -->
         <img src="${project.sticker}" alt="">
       </div>`}

  <section class="intro" data-reveal>
    <h2>${project.headline}</h2>
    <p>${project.text}</p>
  </section>

  ${project.images ? gallery(project) : ''}

  ${project.notes
    ? `<section class="notes" aria-label="Design notes">
         ${project.notes
           .map(({ title, text }) => `<div data-reveal><h3>${title}</h3><p>${text}</p></div>`)
           .join('')}
       </section>`
    : ''}

  ${project.palette
    ? `<ul class="palette" aria-label="Colours in the sticker" data-reveal>
         ${Object.entries(project.palette)
           .map(([name, value]) => `<li><span style="background:${value}"></span>${name}</li>`)
           .join('')}
       </ul>`
    : ''}

  ${project.brand ? brandSection(project) : ''}

  <dl class="details" data-reveal>
    ${Object.entries(project.details)
      .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
      .join('')}
  </dl>
`
