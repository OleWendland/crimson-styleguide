export class CrimsonOnebox extends HTMLElement {
  #input = null
  #results = []
  #timeout = null

  connectedCallback() {
    this.#input = this.querySelector('.onebox-search')
    this.#results = [...(this.nextElementSibling?.querySelectorAll('.list-group-item') || [])]

    for (const item of this.#results) {
      item.style.display = 'none'
    }

    if (this.#input) {
      this.#input.addEventListener('input', () => {
        clearTimeout(this.#timeout)
        this.#timeout = setTimeout(() => this.#search(), 250)
      })
      this.addEventListener('submit', (e) => {
        e.preventDefault()
        this.#search()
      })
    }
  }

  #search() {
    const query = this.#input.value.toLowerCase()

    for (const item of this.#results) {
      const text = item.textContent.toLowerCase()
      const match = query && text.includes(query)
      item.style.display = match ? '' : 'none'
    }
  }
}

customElements.define('crimson-onebox', CrimsonOnebox)
