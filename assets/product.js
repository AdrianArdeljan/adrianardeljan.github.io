const box = document.querySelector('#demo')
const video = box.querySelector('video')
const watch = document.querySelector('#watch')
if (typeof box.showModal === 'function') {
  watch.addEventListener('click', event => {
    event.preventDefault()
    box.showModal()
    video.currentTime = 0
    video.play().catch(() => {}) // Native playback controls remain available.
  })
  box.addEventListener('close', () => video.pause())
}
const copy = document.querySelector('#copy')
if (navigator.clipboard) {
  copy.hidden = false
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('pre code').textContent)
      copy.textContent = 'Copied ✓'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.querySelector('pre code'))
      window.getSelection().removeAllRanges()
      window.getSelection().addRange(range)
      copy.textContent = 'Press ⌘C'
    }
    setTimeout(() => { copy.textContent = 'Copy' }, 2600)
  })
}
