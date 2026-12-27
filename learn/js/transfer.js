// SPDX-License-Identifier: MPL-2.0
// Enhance the Home case locally. Keep the first story and reading link if JS is unavailable.
(() => {
  const block = document.querySelector('.transfer')
  if (!block) return

  const stories = block.querySelectorAll('.scenario > div')
  const tables = block.querySelectorAll('table')
  const panels = block.querySelectorAll('.question, .result')
  const article = stories[1].querySelector('a')
  const note = block.querySelector('.currency-note')
  let lastTransition = null

  function show(index) {
    const complete = index === panels.length - 1
    const story = complete ? index - 1 : index
    stories.forEach((element, i) => { element.hidden = tables[i].hidden = i !== story })
    panels.forEach((panel, i) => { panel.hidden = i !== index })
    note.hidden = !complete
    article.hidden = complete

    const title = (complete ? panels[index] : stories[story]).querySelector('h3')
    title.focus({ preventScroll: true })
    title.scrollIntoView({ block: 'nearest' })
  }

  block.querySelectorAll('.question').forEach((panel, index) => {
    const answers = panel.querySelector('.answers')
    const feedback = panel.querySelector('.feedback')
    const initial = [...feedback.childNodes]
    answers.querySelectorAll('button').forEach(button => {
      button.addEventListener('click', event => {
        // Ignore the second tap in the same spot even if the target has changed.
        if (event.detail && lastTransition && event.timeStamp - lastTransition.timeStamp < 400 &&
            Math.hypot(event.clientX - lastTransition.clientX, event.clientY - lastTransition.clientY) < 30) return
        panel.querySelector('.retry')?.classList.remove('retry')
        const hint = button.querySelector('[hidden]')
        if (hint) {
          button.classList.add('retry')
          feedback.replaceChildren(...hint.cloneNode(true).childNodes)
          feedback.scrollIntoView({ block: 'nearest' })
          return
        }
        lastTransition = event
        feedback.replaceChildren(...initial)
        show(index + 1)
      })
    })
    answers.hidden = feedback.hidden = false
  })
  block.querySelector('.restart').addEventListener('click', event => {
    lastTransition = event
    show(0)
  })
  block.querySelector('.fallback').hidden = true
})()

// Home teaser. With scripting off the browser selects the source directly.
;(() => {
  const video = document.querySelector('#concept-video video')
  const source = video?.querySelector('source')
  if (!source || matchMedia(source.media).matches) return

  function prepare() {
    if (video.hasAttribute('src')) return
    video.poster = video.dataset.poster
    video.src = source.src
  }
  if (!('IntersectionObserver' in window)) {
    prepare()
    return
  }

  // Give the cover the first request window unless the visitor is already here.
  const nearby = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || video.hasAttribute('src')) return
    nearby.disconnect()
    video.autoplay = false
    prepare()
  }, { rootMargin: '600px 0px' })
  const visible = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    stop()
    prepare()
    video.autoplay = true
    video.addEventListener('progress', start)
    start()
  })

  function start() {
    // Keep a second in reserve for the opening camera movement on slow links.
    // A browser that already expects uninterrupted playback can start now.
    if (video.readyState < video.HAVE_ENOUGH_DATA &&
        (!video.buffered.length || video.buffered.end(0) < 1)) return
    video.removeEventListener('progress', start)
    video.play().catch(() => {
      // Native controls remain available if the browser blocks autoplay.
    })
  }

  function observe() {
    // Let the cover paint with its final fonts before starting speculative I/O.
    document.fonts.ready.then(() => requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!video.hasAttribute('src')) nearby.observe(video)
      })
    }))
  }
  function stop() {
    nearby.disconnect()
    visible.disconnect()
    video.removeEventListener('progress', start)
    window.removeEventListener('load', observe)
  }

  // A manual start also ends automatic control, including after a later pause.
  video.addEventListener('play', stop, { once: true })
  visible.observe(video)
  if (document.readyState === 'complete') observe()
  else window.addEventListener('load', observe, { once: true })
})()
