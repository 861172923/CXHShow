const projects = [
  {
    id: 'tour',
    type: 'XR 平台',
    name: '元游 MetaTour',
    cover: 'metatour',
    caption: 'XR 内容制作 SDK 与多设备发布',
    tech: ['Unity SDK', 'HybridCLR', 'EasyAR Mega'],
    intro: '同一条导览路线要在手机和不同品牌的眼镜上运行。内容改动一次，现场的设备也要跟着更新。',
    work: '我负责 Unity SDK 框架、编辑器工具和启动器版本流程。把导航、点位、手势与手柄输入、数字人和语音等能力封装到 SDK，业务脚本可以复用相同的接口。',
    outcome:
      '开发者在编辑器里构建和上传内容，按账号、空间和版本测试与发布。终端可以更新内容或回到历史版本，减少了现场重装应用的次数。手机、PICO、XREAL 和 Rokid 可复用业务逻辑，各平台仍分别构建。',
    images: ['元游空间路线示意 · 原创概念图'],
  },
  {
    id: 'xr',
    type: '空间计算',
    name: 'Vision Pro 智慧医疗',
    cover: 'headset',
    caption: 'GE 医疗的混合现实沙盘与手势交互',
    tech: ['Apple Vision Pro', 'Unity', 'MR'],
    intro: '在一张桌子上讲清医疗空间的布局，再让观众用手势选择想了解的服务环节。',
    work: '我负责三维医疗场景、空间沙盘、眼动与手势交互的开发，以及设备和方案展示的现场调试。',
    outcome:
      '使用者可以在真实环境里观察科室布局和设备位置，选中悬浮节点查看对应方案。项目覆盖 18 类医疗场景。',
    images: ['捏合手势选择沙盘上方的服务节点', '将医疗空间模型放到真实环境中查看'],
  },
  {
    id: 'wall',
    type: '多媒体交互',
    name: '上海城市规划展示馆',
    cover: 'gallery',
    caption: '雷达、读卡器与墙面投影联动',
    tech: ['Unity', 'RFID', 'TCP/IP'],
    intro: '把展墙上印好的城市线稿变成可操作的界面。观众的手、实体道具和墙面动画需要在同一位置对上。',
    work: '我开发 Unity 可视化客户端，接入雷达、RFID 读卡器和投影设备。将现场的触发信号映射到展项内容，校准感应区域与投影位置。',
    outcome:
      '系统可在 8 个展示模块间切换。观众选择不同互动点，墙面就能在对应的建筑、交通或生活场景上显示动画和说明。',
    images: [
      '现场调试 · 触碰墙面，触发局部投影',
      '城市生活主题展墙与场景线稿',
      '操作近景 · 感应位置与投影图标对齐',
    ],
  },
  {
    id: 'ge',
    type: '多媒体交互',
    name: 'GE 医疗数字展台',
    caption: '透明交互屏、裸眼 3D 与 AI 讲解',
    tech: ['Unity', '裸眼 3D', '多屏交互'],
    intro: '观众站在转角屏前，虚拟讲解员从屏幕里探出身来。站位和屏幕之间的关系，直接决定立体效果。',
    work: '我负责展示软件的框架与独立开发，完成展前配置、裸眼 3D 视角校准和 AI 讲解语料调试，并在现场支持运行。',
    outcome: '数字角色的动作与大屏上的服务流程相互配合，用分步画面讲解医疗设备的服务与保障方案。',
    images: [
      '数字讲解员与服务指挥中心大屏联动',
      '设备保障服务的分步讲解',
      '展会现场 · 转角屏上的裸眼 3D 角色',
    ],
  },
  {
    id: 'car',
    type: 'Web3D',
    name: '广汽丰田线上展厅',
    caption: '浏览器中的 360° 交互看车体验',
    tech: ['PlayCanvas', 'WebGL', 'JavaScript'],
    intro: '用户从线上展厅进入单车视图，转动车身、切换颜色、打开车门，直接在浏览器里看细节。',
    work: '我使用 PlayCanvas 开发 WebGL 车型展示和 360° 交互，把车身视角、车漆选择和部件开合对应到三维模型的状态。',
    outcome: '同一辆车可以从不同角度查看。用户能在开门状态下观察尺寸和内部结构，也能回到展厅切换车型。',
    images: [
      '斜俯视角 · 展开车门与交互热点',
      '展厅总览 · 浏览多个车型',
      '侧视角 · 对比车身配色',
      '俯视角 · 四门开启状态',
    ],
  },
  {
    id: 'vr',
    type: '空间计算',
    name: '施耐德电气工业 VR',
    caption: '高压变频器交互与多终端同步',
    tech: ['Vive Focus', 'Unity', 'TNet'],
    intro: '头显里的设备操作需要让旁边的讲解员也看得见，才能指着同一个部件解释操作步骤。',
    work: '我负责 VR 设备展示与交互开发，通过局域网同步头显和电脑端的操作状态，配合现场设备联调。',
    outcome: '讲解员可以从电脑端跟随头显中的操作，结合柜体热点、部件状态和流程提示讲解工业设备。',
    images: ['电脑端和 VR 投屏同步演示同一步操作', '柜体部件及交互提示', '从数据采集到维护决策的流程演示'],
  },
]

const $ = (selector) => document.querySelector(selector)
const icon = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`
const shot = (project, index) =>
  project.id === 'tour' ? 'assets/metatour.webp' : `assets/shots/${project.id}-${index + 1}.webp`
const tags = (p) => p.tech.map((t) => `<span>${t}</span>`).join('')
const cards = $('.cards')
cards.innerHTML = projects
  .map(
    (p) => `
  <button class="card" aria-haspopup="dialog" aria-label="查看${p.name}">
    <span class="cover">
      <img src="${p.cover ? 'assets/' + p.cover + '.webp' : shot(p, 0)}" alt="" loading="lazy">
      ${p.cover ? '<span class="illustration">概念封面</span>' : ''}
      ${p.images.length > 1 ? `<span class="count">${icon('layers')}${p.images.length} 张截图</span>` : ''}
    </span>
    <span class="card-copy">
      <strong>${p.name}${icon('external')}</strong>
      <span class="subtitle">${p.caption}</span>
      <span class="tags">${tags(p)}</span>
    </span>
  </button>`,
  )
  .join('')

const filters = document.querySelectorAll('#filter button')
filters.forEach(
  (button, index) =>
    (button.onclick = () => {
      filters.forEach((b) => b.setAttribute('aria-pressed', b === button))
      projects.forEach((project, i) => {
        cards.children[i].hidden = !!index && project.type !== button.textContent
      })
    }),
)

const dialog = $('#project')
const detail = $('.detail')
function openProject(p) {
  const count = p.images.length
  detail.innerHTML = `
    <p class="category">${p.type}</p>
    <h2 id="project-title">${p.name}</h2>
    <p class="lead">${p.intro}</p>
    <figure>
      <div class="picture"><img alt=""></div>
      <figcaption aria-live="polite"></figcaption>
      ${
        count > 1
          ? `<div class="controls">
        <button aria-label="上一张" class="prev">${icon('arrow')}</button>
        <span></span>
        <button aria-label="下一张" class="next">${icon('arrow')}</button>
      </div>`
          : ''
      }
    </figure>
    <div class="tags">${tags(p)}</div>
    <h3>我负责的工作</h3><p>${p.work}</p>
    <h3>交付效果</h3><p>${p.outcome}</p>
    ${p.id === 'tour' ? `<div class="pipeline"><span>Unity 内容制作</span>${icon('arrow')}<span>构建与发布</span>${icon('arrow')}<span>多终端加载</span></div>` : ''}`
  const clips = videos.filter((video) => video.project === p.id)
  if (clips.length) {
    const links = document.createElement('div')
    links.className = 'project-films'
    for (const clip of clips) {
      const link = document.createElement('a')
      link.href = '#film-' + clip.id
      link.setAttribute('aria-haspopup', 'dialog')
      link.innerHTML = icon('film-play')
      link.append('播放短片 · ' + clip.name)
      links.append(link)
    }
    $('.lead').after(links)
  }
  let current = 0
  const image = $('.picture img')
  function show(index) {
    current = (index + count) % count
    image.src = shot(p, current)
    image.alt = p.images[current]
    $('figcaption').textContent = p.images[current]
    if (count > 1) $('.controls span').textContent = `${current + 1} / ${count}`
  }
  if (count > 1) {
    $('.prev').onclick = () => show(current - 1)
    $('.next').onclick = () => show(current + 1)
    let start
    image.ontouchstart = (e) => (start = e.touches[0].clientX)
    image.ontouchend = (e) => {
      const dx = e.changedTouches[0].clientX - start
      if (Math.abs(dx) > 46) show(current - Math.sign(dx))
    }
  }
  dialog.onkeydown = (e) => {
    if (e.key === 'ArrowLeft') show(current - 1)
    if (e.key === 'ArrowRight') show(current + 1)
  }
  show(0)
  dialog.showModal()
  dialog.scrollTop = 0
}
Array.from(cards.children).forEach((card, i) => (card.onclick = () => openProject(projects[i])))
$('#project .close').onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target !== dialog) return
  const r = dialog.getBoundingClientRect()
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close()
}

const menu = $('.menu')
const header = $('header')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  header.classList.toggle('expanded', open)
}
menu.onclick = () => toggleMenu(!header.classList.contains('expanded'))
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) toggleMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') toggleMenu(false)
})
const navLinks = Array.from(document.querySelectorAll('nav a'))
const sections = navLinks.map((a) => $(a.hash))
function markSection() {
  const i = sections.findLastIndex((s) => s.getBoundingClientRect().top < innerHeight * 0.36)
  header.classList.toggle('top', window.scrollY < 20)
  navLinks.forEach((a, j) =>
    j === i ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'),
  )
}
addEventListener('scroll', markSection, { passive: true })
markSection()

let noticeTimer
document.querySelectorAll('[data-copy]').forEach(
  (button) =>
    (button.onclick = async () => {
      const notice = $('#notice')
      const parent = button.closest('dialog') || document.body
      parent.append(notice)
      try {
        await navigator.clipboard.writeText(button.dataset.copy)
        notice.textContent = button.getAttribute('aria-label').slice(2) + '已复制'
      } catch {
        notice.textContent = button.id === 'film-copy' ? '请从地址栏复制短片链接' : '请长按或选中联系方式手动复制'
      }
      clearTimeout(noticeTimer)
      noticeTimer = setTimeout(() => (notice.textContent = ''), 2400)
    }),
)

const reel = $('#reel')
const movie = $('#reel video')
$('#watch').onclick = () => {
  reel.showModal()
  movie.currentTime = 0
  movie.play().catch((error) => {
    if (!['NotAllowedError', 'AbortError'].includes(error.name)) throw error
  })
}
$('#reel .close').onclick = () => reel.close()
reel.onclick = (e) => {
  if (e.target === reel) reel.close()
}
reel.onclose = () => movie.pause()
