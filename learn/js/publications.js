// SPDX-License-Identifier: MPL-2.0
// Filters the rendered public catalogue by category and reports the visible count.
// Changes only the current page. No requests, storage, or financial behavior.
(() => {
  const filter = document.getElementById('publication-filter')
  const selector = document.getElementById('publication-category')
  const results = document.getElementById('publication-results')
  const status = document.getElementById('publication-filter-status')
  if (!filter || !selector || !results || !status) return

  const rows = [...results.querySelectorAll('[data-publication-category]')]
  function applyCategory() {
    let visible = 0
    for (const row of rows) {
      row.hidden = selector.value !== 'all' && row.dataset.publicationCategory !== selector.value
      if (!row.hidden) visible++
    }
    status.textContent = `${visible} ${visible === 1 ? 'publication' : 'publications'}`
  }

  selector.addEventListener('change', applyCategory)
  applyCategory()
  filter.hidden = false
})()
