export class CrimsonEditableTable extends HTMLElement {
  connectedCallback() {
    this.addEventListener('click', async (e) => {
      const link = e.target.closest('a.transclude')
      if (!link) return
      e.preventDefault()

      this.querySelectorAll('tr.dialog').forEach(r => r.remove())
      this.querySelectorAll('.is-selected').forEach(r => r.classList.remove('is-selected'))

      const row = link.closest('tr')
      row.classList.add('is-selected')

      const dialogRow = document.createElement('tr')
      dialogRow.className = 'dialog'
      const cell = document.createElement('td')
      cell.colSpan = row.children.length

      try {
        const res = await fetch(link.href, { headers: { 'Embedded': 'true' } })
        cell.innerHTML = await res.text()
      } catch {
        cell.textContent = 'Fehler beim Laden'
      }

      dialogRow.appendChild(cell)
      row.after(dialogRow)
    })
  }
}

customElements.define('crimson-editable-table', CrimsonEditableTable)
