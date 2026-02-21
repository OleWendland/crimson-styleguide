export class CrimsonOnebox extends HTMLElement {
  #input = null
  #resultsContainer = null
  #timeout = null

  connectedCallback() {
    this.#input = this.querySelector('.onebox-search')
    if (!this.#input) return

    const minLength = parseInt(this.#input.getAttribute('data-complete-min-length') || '3', 10)

    // Create results dropdown container
    this.#resultsContainer = document.createElement('ul')
    this.#resultsContainer.className = 'onebox-results'
    this.#input.closest('.onebox-searchgroup').appendChild(this.#resultsContainer)

    this.#input.addEventListener('input', () => {
      clearTimeout(this.#timeout)
      const query = this.#input.value.trim()
      if (query.length < minLength) {
        this.#resultsContainer.innerHTML = ''
        return
      }
      this.#timeout = setTimeout(() => this.#search(query), 250)
    })

    // Allow form submit to navigate to full results page
    this.addEventListener('submit', (e) => {
      if (!this.#input.value.trim()) {
        e.preventDefault()
      }
    })
  }

  async #search(query) {
    try {
      const res = await fetch(`/result?query=${encodeURIComponent(query)}`, {
        headers: { 'Layout': 'false' }
      })
      const html = await res.text()
      const doc = new DOMParser().parseFromString(html, 'text/html')
      const items = doc.querySelectorAll('.list-group-item')

      this.#resultsContainer.innerHTML = ''
      items.forEach((item) => {
        const li = document.importNode(item, true)
        li.classList.add('list-group-item')
        this.#resultsContainer.appendChild(li)
      })
    } catch {
      this.#resultsContainer.innerHTML = ''
    }
  }
}

customElements.define('crimson-onebox', CrimsonOnebox)
