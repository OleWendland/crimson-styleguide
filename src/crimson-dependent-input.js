export class CrimsonDependentInput extends HTMLElement {
  connectedCallback() {
    const dependsOn = this.getAttribute('depends-on')
    if (!dependsOn) return

    const dependency = document.querySelector(dependsOn)
    if (!dependency) return

    dependency.addEventListener('change', () => {
      const input = this.querySelector('input, select, textarea')
      if (input) input.value = ''

      const errorMsg = this.getAttribute('error-msg')
      if (errorMsg) alert(errorMsg)
    })
  }
}

customElements.define('crimson-dependent-input', CrimsonDependentInput)
