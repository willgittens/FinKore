// SPDX-License-Identifier: MPL-2.0
// Enhances Home topic selection and visitor-initiated copying on the prompt pages.
// Reads the rendered public text, writes only to the clipboard on request, and
// defines or executes no financial behavior. No requests or browser storage.
(() => {
  const library = document.getElementById('prompt-library')
  let copying = false

  function enableCopy(card, status) {
    const button = card.querySelector('.prompt-copy')
    if (!button || !status) return
    const target = button.getAttribute('aria-controls')
    const body = target ? document.getElementById(target) : card.querySelector('blockquote')
    if (!body || (target && !card.contains(body))) return
    button.hidden = false
    button.addEventListener('click', async () => {
      if (copying) return
      copying = true
      // Capture the selected card before awaiting the browser's clipboard result.
      const prompt = library ? body.textContent.trim() : body.textContent
      status.textContent = ''
      try {
        await navigator.clipboard.writeText(prompt)
        if (!card.hidden) status.textContent = 'Prompt copied. Paste it into your LLM.'
      } catch {
        // Keep the prompt selectable when clipboard access is unavailable or denied.
        if (!card.hidden) {
          const selection = window.getSelection()
          if (selection) {
            const range = document.createRange()
            range.selectNodeContents(body)
            selection.removeAllRanges()
            selection.addRange(range)
          }
          status.textContent = 'Copy unavailable. Select the prompt, then copy manually.'
        }
      } finally {
        copying = false
      }
    })
  }

  if (library) {
    const categories = library.querySelector('.prompt-categories')
    const buttons = [...categories.querySelectorAll('button')]
    const cards = [...library.querySelectorAll('.prompt-card')]
    const status = library.querySelector('.prompt-status')
    function select(button) {
      for (const category of buttons) category.setAttribute('aria-pressed', String(category === button))
      for (const card of cards) card.hidden = card.id !== button.getAttribute('aria-controls')
      status.textContent = ''
    }
    for (const button of buttons) button.addEventListener('click', () => select(button))
    function selectFragment() {
      const match = buttons.find(button => '#' + button.getAttribute('aria-controls') === window.location.hash)
      select(match ?? buttons[0])
    }
    selectFragment()
    window.addEventListener('hashchange', selectFragment)
    categories.hidden = false
    for (const card of cards) enableCopy(card, status)
  } else {
    const reader = document.getElementById('engineering-prompt-reader')
    if (!reader) return
    for (const card of reader.querySelectorAll('.engineering-prompt')) {
      enableCopy(card, card.querySelector('.prompt-status'))
    }
  }
})()
