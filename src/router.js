// Exercise 4: the address decides what is on screen.
// Clicks, Back, Forward and refresh all end in the same place: render().

const slugFromAddress = () => location.hash.match(/^#\/([\w-]+)\/?$/)?.[1] ?? null
const homeAddress = () => location.pathname + location.search

// render(slug, { instant }) draws the page. slug is null for the fridge.
export function createRouter({ slugs, render }) {
  let leaving = false // true between pressing the back arrow and arriving

  function update(options) {
    leaving = false
    let slug = slugFromAddress()
    if (slug && !slugs.includes(slug)) {
      // Unknown project: show the fridge, and correct the address to match.
      history.replaceState(null, '', homeAddress())
      slug = null
    }
    render(slug, options)
  }

  // Back, Forward, or an address edited by hand. Some phones animate the
  // back swipe themselves, so then we skip our own animation.
  window.addEventListener('popstate', (event) => update({ instant: Boolean(event.hasUAVisualTransition) }))

  // First load: a shared link or a refresh opens in place, with no flight.
  update({ instant: true })

  return {
    openProject(slug) {
      // The note in the first argument is saved with this history entry:
      // how many steps back the fridge is. After a direct link we don't know.
      const steps = history.state?.stepsFromFridge
      const stepsFromFridge = slugFromAddress() ? steps && steps + 1 : 1
      history.pushState({ stepsFromFridge }, '', `#/${slug}`)
      update({ instant: false })
    },

    goHome() {
      if (leaving || !slugFromAddress()) return
      const steps = history.state?.stepsFromFridge
      if (steps) {
        // Really go back to the fridge, past any projects visited in between.
        // This takes a moment. The flag stops a double click going back twice.
        leaving = true
        history.go(-steps)
      } else {
        // Arrived by a direct link: Back would leave the site.
        history.pushState(null, '', homeAddress())
        update({ instant: false })
      }
    },
  }
}
