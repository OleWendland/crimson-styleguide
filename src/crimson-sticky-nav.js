export class CrimsonStickyNav extends HTMLElement {
  #observer = null
  #sentinel = null

  connectedCallback() {
    this.#sentinel = document.createElement('div')
    this.before(this.#sentinel)
    this.#observer = new IntersectionObserver(
      ([entry]) => {
        this.classList.toggle('is-fixed', !entry.isIntersecting)
      },
      { threshold: 0 }
    )
    this.#observer.observe(this.#sentinel)
  }

  disconnectedCallback() {
    this.#observer?.disconnect()
    this.#sentinel?.remove()
  }
}

customElements.define('crimson-sticky-nav', CrimsonStickyNav)
