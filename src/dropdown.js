// Generic dropdown toggle – replaces Bootstrap's data-toggle="dropdown" jQuery plugin
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-toggle="dropdown"]')

  // Close all open dropdowns when clicking anywhere
  document.querySelectorAll('.open').forEach((el) => {
    if (!trigger || el !== trigger.closest('.btn-group, .dropdown')) {
      el.classList.remove('open')
    }
  })

  if (!trigger) return
  e.preventDefault()

  const parent = trigger.closest('.btn-group, .dropdown')
  if (parent) {
    parent.classList.toggle('open')
  }
})
