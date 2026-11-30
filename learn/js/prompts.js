// SPDX-License-Identifier: MPL-2.0
// Enhances Home reading prompts with topic selection and visitor-initiated copying.
// Reads the rendered public text, writes only to the clipboard on request, and
// defines or executes no financial behavior. No requests or browser storage.
(() => {
  const library = document.getElementById('prompt-library')
  if (!library) return
  const categories = library.querySelector('.prompt-categories')
  const buttons = [...categories.querySelectorAll('button')]
  const cards = [...library.querySelectorAll('.prompt-card')]
  const status = library.querySelector('.prompt-status')
  let copying = false

  function select(button) {
    for (const category of buttons) category.setAttribute('aria-pressed', String(category === button))
    for (const card of cards) card.hidden = card.id !== button.getAttribute('aria-controls')
    status.textContent = ''
  }
  for (const button of buttons) button.addEventListener('click', () => select(button))
  select(buttons[0])
  categories.hidden = false

  for (const card of cards) {
    const button = card.querySelector('.prompt-copy')
    button.hidden = false
    button.addEventListener('click', async () => {
      if (copying) return
      copying = true
      // Capture the selected card before awaiting the browser's clipboard result.
      const prompt = card.querySelector('blockquote').textContent.trim()
      status.textContent = ''
      try {
        await navigator.clipboard.writeText(prompt)
        if (!card.hidden) status.textContent = 'Prompt copied. Paste it into your LLM.'
      } catch {
        // Keep the prompt selectable when clipboard access is unavailable or denied.
        if (!card.hidden) {
          const selection = window.getSelection()
          const range = document.createRange()
          range.selectNodeContents(card.querySelector('blockquote'))
          selection.removeAllRanges()
          selection.addRange(range)
          status.textContent = 'Copy unavailable. Select the prompt, then copy manually.'
        }
      } finally {
        copying = false
      }
    })
  }
})()
