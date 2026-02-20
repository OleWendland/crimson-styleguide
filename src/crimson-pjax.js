export class CrimsonPjax extends HTMLElement {
  connectedCallback() {
    this.addEventListener('click', this.#handleClick)
    window.addEventListener('popstate', this.#handlePopstate)
  }

  disconnectedCallback() {
    this.removeEventListener('click', this.#handleClick)
    window.removeEventListener('popstate', this.#handlePopstate)
  }

  #handleClick = async (e) => {
    const link = e.target.closest('[data-pjax="active"]')
    if (!link || e.metaKey || e.ctrlKey) return
    e.preventDefault()
    await this.#navigate(link.href)
  }

  #handlePopstate = async () => {
    await this.#load(location.href)
  }

  async #navigate(url) {
    history.pushState({}, '', url)
    await this.#load(url)
  }

  async #load(url) {
    try {
      const res = await fetch(url, { headers: { 'layout': 'false' } })
      if (!res.ok) throw new Error(res.statusText)
      this.innerHTML = await res.text()
      this.dispatchEvent(new Event('pjax:success', { bubbles: true }))
    } catch {
      location.href = url
    }
  }
}

customElements.define('crimson-pjax', CrimsonPjax)
