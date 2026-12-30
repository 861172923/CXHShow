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
  const filmLink = $('.media-switch a[href="#videos"]')
  const photoLink = $('.media-switch a[href="#photos"]')
  let collection
  let results
  let page = 0
  let expanded = false

  $('#archive-total').textContent = `浏览 ${videos.length} 条短片`
  $('#photo-total').textContent = `${albums.length} 组图集`
  filmLink.querySelector('span').textContent = videos.length
  photoLink.querySelector('span').textContent = albums.length

  function switchCollection(items) {
    if (items === collection) return
    collection = items
    expanded = false
    filmLink.setAttribute('aria-current', items === videos)
    photoLink.setAttribute('aria-current', items === albums)
    const totals = new Map([['', items.length]])
    for (const { type } of items) totals.set(type, (totals.get(type) || 0) + 1)
    types.replaceChildren()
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
    filter()
  }

  function filter() {
    const type = types.querySelector('[aria-pressed="true"]').value
    const terms = search.value.trim().toLowerCase().split(/\s+/)
    results = collection.filter((item) => {
      if (type && item.type !== type) return false
      const text = [item.name, item.type, item.caption, item.source, item.keywords, ...(item.images || [])]
        .join('').toLowerCase().replaceAll(' ', '')
      return terms.every((word) => text.includes(word))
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
    const tally = collection === videos
      ? `${total} 条短片`
      : `${total} 组图集，${results.reduce((sum, album) => sum + album.images.length, 0)} 张图片`
    $('#film-results').textContent = total ? range + '共 ' + tally : '没有匹配的作品，试试其他关键词。'
    grid.replaceChildren()
    for (const item of items) {
      const link = card.cloneNode(true)
      link.href = (item.images ? '#album-' : '#film-') + item.id
      link.querySelector('img').src = `assets/${item.images ? 'photos' : 'films'}/${item.id}.jpg`
      if (item.images) link.querySelector('.count use').setAttribute('href', '#layers')
      link.querySelector('.count span').textContent = item.images
        ? item.images.length + ' 张' : Math.round(item.duration) + ' 秒'
      const gallery = item.album === 'tour-tools' ? '含界面截图' : item.album && '含现场照'
      link.querySelector('.film-type').textContent = [item.type, item.source, gallery].filter(Boolean).join(' · ')
      link.querySelector('strong').textContent = item.name
      link.querySelector('.film-caption').textContent = item.caption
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

  const player = $('#film')
  const video = $('#film video')
  const voice = $('#film-voice')
  const caption = $('#film-caption')
  const figure = $('#album-view')
  const related = $('#related')
  const error = $('#film-error')
  const nav = $('#film .film-nav')
  let playlist
  let current
  let shown

  function stopVideo() {
    video.removeAttribute('src')
    video.load()
  }

  function addRelated(item) {
    const button = document.createElement('button')
    button.innerHTML = item.images ? icon('layers') : icon('film-play')
    button.append(item.images ? `${item.id === 'tour-tools' ? '界面截图' : '现场照片'} · ${item.images.length} 张` : '播放短片 · ' + item.name)
    button.onclick = () => display(item)
    related.append(button)
  }

  function setFilmHash(hash) {
    history.replaceState(history.state, '', hash)
    $('#film-copy').dataset.copy = location.href
  }

  function playVideo() {
    video.play().catch((e) => {
      if (!['NotAllowedError', 'AbortError'].includes(e.name)) error.hidden = false
    })
  }

  function highlightChapter() {
    const current = shown.chapters.findLastIndex(([start]) => video.currentTime >= start)
    const links = caption.querySelectorAll('a')
    if (links[current].hasAttribute('aria-current')) return
    caption.querySelector('[aria-current]')?.removeAttribute('aria-current')
    links[current].setAttribute('aria-current', 'time')
  }

  function playChapter(link) {
    setFilmHash(link.hash)
    video.currentTime = Number(link.dataset.start)
    playVideo()
  }

  caption.onclick = (event) => {
    const link = event.target.closest('a')
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    playChapter(link)
  }

  function updateVoiceLabel() {
    voice.querySelector('span').textContent = video.muted || !video.volume ? '听问答原声' : '关闭原声'
  }
  video.onvolumechange = updateVoiceLabel
  voice.onclick = () => {
    if (!video.muted && video.volume) {
      video.muted = true
      return
    }
    const active = shown.chapters.findLast(([t]) => video.currentTime >= t)[0]
    const start = shown.dialogue.includes(active) ? active : shown.dialogue[0]
    if (!video.volume) video.volume = 1
    video.muted = false
    playChapter(caption.querySelector(`[data-start="${start}"]`))
  }

  function display(item, start = 0) {
    shown = item
    video.ontimeupdate = null
    video.muted = true
    voice.hidden = !item.dialogue
    if (item.dialogue) updateVoiceLabel()
    player.classList.remove('portrait')
    $('#film-title').textContent = item.name
    setFilmHash((item.images ? '#album-' : '#film-') + item.id + (start ? '?t=' + start : ''))
    related.replaceChildren()
    error.hidden = true
    video.hidden = !!item.images
    figure.hidden = !item.images
    caption.hidden = !!item.images
    caption.classList.toggle('chapters', !!item.chapters)
    if (item.images) {
      stopVideo()
      nav.hidden = true
      figure.dataset.album = item.id
      showGallery(figure, item.images, (index) => `assets/photos/${item.id}-${index + 1}.jpg`)
      videos.filter((clip) => clip.album === item.id).forEach(addRelated)
    } else {
      if (item.chapters) {
        caption.innerHTML = chapterLinks(item)
        video.ontimeupdate = highlightChapter
      } else {
        caption.textContent = [item.source, item.caption].filter(Boolean).join(' · ')
      }
      if (item.album) addRelated(albums.find((a) => a.id === item.album))
      if (item.project && !dialog.open) {
        const link = document.createElement('a')
        link.href = '#project-' + item.project
        link.setAttribute('aria-haspopup', 'dialog')
        link.innerHTML = '查看项目详情' + icon('arrow')
        related.append(link)
      }
      playlist = results.includes(item) ? results : videos
      if (dialog.open && currentProject.clips.includes(item)) playlist = currentProject.clips
      current = playlist.indexOf(item)
      nav.hidden = playlist.length === 1
      nav.querySelector('span').textContent = `${current + 1} / ${playlist.length}`
      $('#film-prev').disabled = current === 0
      $('#film-next').disabled = current + 1 === playlist.length
      player.onkeydown = (event) => {
        if (event.target === video) return
        if (event.key === 'ArrowLeft') $('#film-prev').click()
        if (event.key === 'ArrowRight') $('#film-next').click()
      }
      video.poster = `assets/films/${item.id}.jpg`
      video.src = `assets/films/${item.id}.mp4`
      if (start) video.currentTime = start
      playVideo()
    }
    if (!player.open) player.showModal()
    else if (!player.contains(document.activeElement)) $('#film-copy').focus()
    player.scrollTop = 0
  }

  function openFromHash(event) {
    const [hash, offset] = (location.hash === '#film-xr14b' ? '#film-xr14' : location.hash).split('?t=')
    if (!collection || hash === '#photos' || hash === '#videos') {
      switchCollection(hash === '#photos' || hash.startsWith('#album-') ? albums : videos)
    }
    const item = videos.find((v) => '#film-' + v.id === hash) || albums.find((a) => '#album-' + a.id === hash)
    if (item) {
      if (!event) history.replaceState({ directLink: true }, '')
      const chapter = item.chapters?.find(([start]) => String(start) === offset)
      display(item, chapter?.[0])
    } else if (player.open) {
      player.close()
    }
  }

  $('#film-prev').onclick = () => display(playlist[current - 1])
  $('#film-next').onclick = () => display(playlist[current + 1])
  $('#film .close').onclick = () => player.close()
  player.onclick = (event) => {
    if (event.target === player) player.close()
  }
  video.onloadedmetadata = () => player.classList.toggle('portrait', video.videoHeight >= video.videoWidth)
  video.onerror = () => (error.hidden = false)
  player.onclose = () => {
    stopVideo()
    if (!/^#(film|album)-/.test(location.hash)) return
    if (!history.state?.directLink) {
      history.back()
      return
    }
    history.replaceState(null, '', shown.images ? '#photos' : '#videos')
    switchCollection(shown.images ? albums : videos)
    const index = collection.indexOf(shown)
    renderPage(Math.floor(index / perPage))
    const link = grid.children[index % perPage]
    link.focus({ preventScroll: true })
    link.scrollIntoView({ block: 'center', behavior: 'instant' })
  }
  addEventListener('hashchange', openFromHash)
  openFromHash()
}
