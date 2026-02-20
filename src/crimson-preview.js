export class CrimsonPreview extends HTMLElement {
  #content = null
  #popover = null

  async connectedCallback() {
    const href = this.getAttribute('href')
    const selector = this.getAttribute('preview-selector')
    if (!href || !selector) return

    try {
      const res = await fetch(href, { headers: { 'Embedded': 'true' } })
      const html = await res.text()
      const doc = new DOMParser().parseFromString(html, 'text/html')
      this.#content = doc.querySelector(selector)

      const countSelector = this.getAttribute('preview-count')
      if (countSelector && this.#content) {
        const count = this.#content.querySelectorAll(countSelector).length
        this.setAttribute('data-bubble', count)
      }
    } catch {
      this.setAttribute('data-bubble', '!')
    }

    this.addEventListener('click', (e) => {
      e.preventDefault()
      this.#togglePopover()
    })
  }

  #togglePopover() {
    if (this.#popover) {
      this.#popover.remove()
      this.#popover = null
      return
    }
    if (!this.#content) return

    this.#popover = document.createElement('div')
    this.#popover.className = 'preview-popover'
    this.#popover.innerHTML = this.#content.innerHTML
    this.after(this.#popover)
  }
}

customElements.define('crimson-preview', CrimsonPreview)
