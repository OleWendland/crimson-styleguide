export class CrimsonListing extends HTMLElement {
  #target = null
  #isTable = false
  #searchTimeout = null

  connectedCallback() {
    const target = this.querySelector('table, ul, ol')
    if (!target) return

    this.#isTable = target.tagName === 'TABLE'
    this.#target = target

    if (this.hasAttribute('filterable')) {
      this.#addSearch()
    }

    if (this.#isTable && this.hasAttribute('sortable')) {
      this.#enableSort()
    }
  }

  #addSearch() {
    const input = document.createElement('input')
    input.type = 'search'
    input.className = 'search form-control'
    input.placeholder = 'Filter...'

    const header = this.querySelector('.listing-header')
    if (header) {
      header.appendChild(input)
    } else {
      this.prepend(input)
    }

    input.addEventListener('input', () => {
      clearTimeout(this.#searchTimeout)
      this.#searchTimeout = setTimeout(() => this.#filter(input.value), 250)
    })
  }

  #filter(query) {
    const q = query.toLowerCase()
    const items = this.#isTable
      ? this.#target.querySelectorAll('tbody tr')
      : this.#target.querySelectorAll('li')

    for (const item of items) {
      const text = item.textContent.toLowerCase()
      item.style.display = (!q || text.includes(q)) ? '' : 'none'
    }
  }

  #enableSort() {
    const headers = this.#target.querySelectorAll('thead th[data-sort]')
    for (const th of headers) {
      th.style.cursor = 'pointer'
      th.style.userSelect = 'none'
      th.addEventListener('click', () => this.#sort(th))
    }
  }

  #sort(th) {
    const column = th.dataset.sort
    const tbody = this.#target.querySelector('tbody')
    const rows = [...tbody.querySelectorAll('tr')]

    const isAsc = th.classList.contains('asc')
    th.closest('tr').querySelectorAll('th').forEach(h => {
      h.classList.remove('asc', 'desc')
    })

    const dir = isAsc ? -1 : 1
    th.classList.add(isAsc ? 'desc' : 'asc')

    rows.sort((a, b) => {
      const aVal = a.querySelector(`.${column}`)?.textContent.trim() || ''
      const bVal = b.querySelector(`.${column}`)?.textContent.trim() || ''
      return dir * aVal.localeCompare(bVal, 'de', { numeric: true })
    })

    for (const row of rows) {
      tbody.appendChild(row)
    }
  }
}

customElements.define('crimson-listing', CrimsonListing)
