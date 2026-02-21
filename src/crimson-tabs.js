export class CrimsonTabs extends HTMLElement {
  connectedCallback() {
    const tabs = this.querySelectorAll('[data-toggle="tab"]')
    const panes = this.querySelectorAll('.tab-pane')

    if (tabs.length === 0 || panes.length === 0) return

    // Activate first tab and pane
    tabs[0].parentElement.classList.add('active')
    panes[0].classList.add('active')

    tabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.preventDefault()
        const targetId = tab.getAttribute('href').substring(1)

        // Deactivate all
        tabs.forEach((t) => t.parentElement.classList.remove('active'))
        panes.forEach((p) => p.classList.remove('active'))

        // Activate clicked
        tab.parentElement.classList.add('active')
        const target = this.querySelector('#' + targetId)
        if (target) target.classList.add('active')
      })
    })
  }
}

customElements.define('crimson-tabs', CrimsonTabs)
