export class CrimsonAccordion extends HTMLElement {
  #toggle = null
  #collapsed = true

  connectedCallback() {
    const title = this.querySelector('.accordion-title')
    if (!title) return

    this.#toggle = document.createElement('span')
    this.#toggle.className = 'accordion-toggle'
    title.appendChild(this.#toggle)

    this.#collapsed = this.hasAttribute('collapsed')
    this.#setState(false)

    title.addEventListener('click', (e) => {
      if (e.target.closest('a[href]:not([href="#"])')) return
      e.preventDefault()
      this.#collapsed = !this.#collapsed
      this.#setState(true)
    })
  }

  #setState(animate) {
    const content = this.querySelector('.accordion-content')
    if (!content) return

    if (animate) {
      content.style.transition = 'max-height 0.25s ease'
      if (this.#collapsed) {
        content.style.maxHeight = content.scrollHeight + 'px'
        requestAnimationFrame(() => { content.style.maxHeight = '0' })
      } else {
        content.style.maxHeight = content.scrollHeight + 'px'
        content.addEventListener('transitionend', () => {
          content.style.maxHeight = 'none'
        }, { once: true })
      }
    } else {
      content.style.maxHeight = this.#collapsed ? '0' : 'none'
    }

    content.style.overflow = 'hidden'
    this.classList.toggle('is-collapsed', this.#collapsed)
    this.#toggle.classList.toggle('toggled', !this.#collapsed)
  }
}

customElements.define('crimson-accordion', CrimsonAccordion)
