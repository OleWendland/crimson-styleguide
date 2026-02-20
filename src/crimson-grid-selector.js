export class CrimsonGridSelector extends HTMLElement {
  connectedCallback() {
    this.addEventListener('click', (e) => {
      const trigger = e.target.closest('.expansion-trigger')
      if (!trigger) return
      e.preventDefault()

      const item = trigger.closest('.expandable-grid-item')
      if (!item) return

      if (item.classList.contains('expanded')) {
        item.classList.remove('expanded')
        this.querySelectorAll('.dummy').forEach(d => d.remove())
      } else {
        this.querySelectorAll('.expanded').forEach(el => el.classList.remove('expanded'))
        this.querySelectorAll('.dummy').forEach(d => d.remove())
        const dummy = item.cloneNode(true)
        dummy.classList.add('dummy')
        item.after(dummy)
        item.classList.add('expanded')
      }
    })
  }
}

customElements.define('crimson-grid-selector', CrimsonGridSelector)
