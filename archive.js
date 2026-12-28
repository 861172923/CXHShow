'use strict'
{
  const perPage = 16
  const search = $('#film-search')
  const reset = $('#film-reset')
  const expand = $('#film-expand')
  const types = $('#film-types')
  const grid = $('#film-grid')
  const pages = $('#film-pages')
  const card = $('#film-card').content.firstElementChild
  let results = videos
  let page = 0
  let expanded = false

  $('#archive-total').textContent = `浏览全部 ${videos.length} 条短片`
  const totals = new Map([['', videos.length]])
  for (const { type } of videos) totals.set(type, (totals.get(type) || 0) + 1)
  for (const [type, count] of totals) {
    const button = document.createElement('button')
    button.value = type
    button.textContent = `${type || '全部'} ${count}`
    button.setAttribute('aria-pressed', !type)
    button.onclick = () => {
      types.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', false)
      button.setAttribute('aria-pressed', true)
      filter()
    }
    types.append(button)
  }

  function filter() {
    const type = types.querySelector('[aria-pressed="true"]').value
    const terms = search.value.trim().toLowerCase().split(/\s+/)
    results = videos.filter((v) => {
      if (type && v.type !== type) return false
      const description = (v.name + v.type + v.caption).toLowerCase().replaceAll(' ', '')
      return terms.every((word) => description.includes(word))
    })
    reset.hidden = !terms[0] && !type
    renderPage(0)
  }

  function renderPage(index) {
    page = index
    const start = index * perPage
    const total = results.length
    const items = expanded ? results : results.slice(start, start + perPage)
    expand.hidden = total <= perPage
    expand.textContent = expanded ? '分页浏览' : '展开全部'
    expand.setAttribute('aria-expanded', expanded)
    pages.hidden = expanded || total <= perPage
    const range = pages.hidden ? '' : `第 ${start + 1}–${start + items.length} 条，`
    $('#film-results').textContent = total ? range + `共 ${total} 条短片` : '没有匹配的短片，试试其他关键词。'
    grid.replaceChildren()
    for (const v of items) {
      const link = card.cloneNode(true)
      link.href = '#film-' + v.id
      link.querySelector('img').src = `assets/films/${v.id}.webp`
      link.querySelector('.count span').textContent = Math.round(v.duration) + ' 秒'
      link.querySelector('.film-type').textContent = v.type
      link.querySelector('strong').textContent = v.name
      link.querySelector('.film-caption').textContent = v.caption
      grid.append(link)
    }
    pages.querySelector('span').textContent = `${page + 1} / ${Math.ceil(total / perPage)}`
    $('#page-prev').disabled = !page
    $('#page-next').disabled = start + perPage >= total
  }

  function changePage(index) {
    renderPage(index)
    grid.firstElementChild.focus({ preventScroll: true })
    $('.film-status').scrollIntoView()
  }
  search.oninput = filter
  expand.onclick = () => {
    expanded = !expanded
    renderPage(0)
  }
  reset.onclick = () => {
    search.value = ''
    types.firstElementChild.click()
    search.focus()
  }
  $('#page-prev').onclick = () => changePage(page - 1)
  $('#page-next').onclick = () => changePage(page + 1)
  renderPage(0)

  const player = $('#film')
  const video = $('#film video')
  const error = $('#film-error')
  let playlist
  let current
  let directLink

  function play(index) {
    current = index
    const clip = playlist[index]
    $('#film-title').textContent = clip.name
    $('#film-caption').textContent = clip.caption
    $('#film .film-nav span').textContent = `${index + 1} / ${playlist.length}`
    $('#film-prev').disabled = !index
    $('#film-next').disabled = index + 1 === playlist.length
    history.replaceState(null, '', '#film-' + clip.id)
    $('#film-copy').dataset.copy = location.href
    error.hidden = true
    video.poster = `assets/films/${clip.id}.webp`
    video.src = `assets/films/${clip.id}.mp4`
    if (!player.open) player.showModal()
    video.play().catch((e) => {
      if (!['NotAllowedError', 'AbortError'].includes(e.name)) error.hidden = false
    })
  }

  function openFromHash(event) {
    const clip = videos.find((v) => '#film-' + v.id === location.hash)
    if (!clip) {
      if (player.open) player.close()
      return
    }
    directLink = !event
    playlist = results.includes(clip) ? results : videos
    if (dialog.open && clip.project) playlist = videos.filter((v) => v.project === clip.project)
    $('#film .film-nav').hidden = playlist.length === 1
    play(playlist.indexOf(clip))
  }

  $('#film-prev').onclick = () => play(current - 1)
  $('#film-next').onclick = () => play(current + 1)
  $('#film .close').onclick = () => player.close()
  player.onclick = (event) => {
    if (event.target === player) player.close()
  }
  player.onkeydown = (event) => {
    if (event.target === video) return
    if (event.key === 'ArrowLeft') $('#film-prev').click()
    if (event.key === 'ArrowRight') $('#film-next').click()
  }
  video.onerror = () => (error.hidden = false)
  player.onclose = () => {
    video.removeAttribute('src')
    video.load()
    if (!location.hash.startsWith('#film-')) return
    if (directLink) {
      history.replaceState(null, '', '#videos')
      renderPage(Math.floor(current / perPage))
      const link = grid.children[current % perPage]
      link.focus({ preventScroll: true })
      link.scrollIntoView({ block: 'center', behavior: 'instant' })
    } else {
      history.back()
    }
  }
  addEventListener('hashchange', openFromHash)
  openFromHash()
}
