const projects = [
  {
    id: 'tour',
    type: 'XR 平台',
    name: '元游 MetaTour',
    year: '2025 — 至今',
    caption: 'XR 内容制作 SDK 与多设备发布',
    tech: ['Unity SDK', 'HybridCLR', 'EasyAR Mega'],
    examples: ['henan-hands', 'tower-live'],
    intro: '同一条导览路线要在手机和不同品牌的眼镜上运行。内容改动一次，现场的设备也要跟着更新。',
    work: '我负责 Unity SDK 框架、编辑器工具和启动器版本流程。把导航、点位、手势与手柄输入、数字人和语音等能力封装到 SDK，业务脚本可以复用相同的接口。',
    outcome:
      '开发者在编辑器里构建和上传内容，按账号、空间和版本测试与发布。终端可以更新内容或回到历史版本，减少了现场重装应用的次数。手机、PICO、XREAL 和 Rokid 可复用业务逻辑，各平台仍分别构建。',
    images: ['元游空间路线示意 · 原创概念图'],
  },
  {
    id: 'henan',
    type: 'AR 导览',
    name: '河南博物院 AR 体验',
    year: '元游 MetaTour',
    caption: '把文物拆解、手势互动和历史场景放回展厅',
    tech: ['Unity', 'EasyAR Mega', 'MetaTour'],
    intro: '在展柜前，观众摊开手掌托起温县盟书，再翻转手掌，模拟古人将盟书埋入地下。走到下一个展区，眼前的场景随之改变。',
    work: '我参与 Unity 端的文物 AR 展示、空间叙事和交互开发，配合团队核对展厅点位，在现场验证内容出现的位置和操作反馈。',
    outcome: '同一段参观路线串起了器物细节和历史场景。观众既能看清跽坐人铜灯的结构，也能看到先民生活的场景在展厅里展开。',
    images: [
      '展厅中的治水场景，光影沿着真实地面展开',
      '展柜上方放大显示温县盟书',
      '跽坐人铜灯分解为灯盘、Y 形灯架和灯座',
      '手指掠过虚拟琴弦，花枝与光点随之出现',
      '手势交互提示与展柜中的金缕玉衣',
      '先民生活场景叠加在真实展厅里',
    ],
    credit: '短片节选自视+AR 公开实录，图片来自视+AR 与 EasyAR 项目报道。',
    sources: [
      ['视+AR · 完整体验视频', 'https://mp.weixin.qq.com/s/RZMLjanPBsWkNjotdYdX8w'],
      ['文物与手势互动', 'https://mp.weixin.qq.com/s/TItEWbxCB5d51JOkUJu8dw'],
      ['温县盟书', 'https://mp.weixin.qq.com/s/IVoK-1bib-RqcaGGIxgGkQ'],
      ['展厅体验图集', 'https://www.easyar.cn/cases/10157/'],
      ['展柜互动图集', 'https://www.easyar.cn/cases/10164/'],
    ],
  },
  {
    id: 'tower',
    type: 'AR 导览',
    name: '黄鹤楼 AR 智能导览',
    year: '元游 MetaTour',
    caption: '骑鹤仙人引路，沿登楼路线触发历史场景',
    tech: ['MetaTour', 'EasyAR Mega', 'XREAL'],
    intro: '游客戴上 AR 眼镜，跟随金色路线登楼。到了壁画前，画中人物出现。登高远眺时，历史画卷和今天的武汉出现在同一视野里。',
    work: '我参与 Unity 端的路线指引、点位触发、数字向导和历史内容展示开发。现场配合 EasyAR Mega 定位，在 XREAL Air 2 Ultra 上联调元游的导览流程。',
    outcome: '导览根据游客的位置和朝向展示对应内容。骑鹤仙人、壁画解读、诗词人物和古今对照沿楼层衔接起来。',
    images: [
      '游客在壁画前通过 AR 眼镜观看骑鹤仙人',
      '数字向导和金色路线共同指引行进方向',
      '一层大厅里，仙鹤和云雾从壁画向外延伸',
      '三层壁画前，唐宋诗人的数字形象与诗句一同出现',
      '高层观景处，历史画卷与武汉城市实景同屏呈现',
    ],
    credit: '导览实拍来自视+AR 视频号，图片来自视+AR 公开报道。仙人引路与楼体光影两段开发演示来自我的 Unity 录屏。三维实景漫游节选自其域创新的空间采集案例。',
    sources: [
      ['视+AR 视频号 · 微信观看原片', 'https://weixin.qq.com/sph/AToKs7em2q'],
      ['EasyAR 导览图集', 'https://www.easyar.cn/cases/10089/'],
      ['其域行业应用 · 空间采集与导览', 'https://mp.weixin.qq.com/s/9jmmSXlgrzR7YHqG03BLHw'],
    ],
  },
  {
    id: 'xr',
    type: '空间计算',
    name: 'Vision Pro 智慧医疗',
    year: '2024 年 CMEF、进博会',
    caption: 'GE 医疗的多人讲解、现场投屏与空间沙盘',
    tech: ['Apple Vision Pro', 'Unity', 'MR'],
    intro: '在 CMEF，讲师操作一台 Vision Pro，演示 GE 医疗与医院系统的对接。观众可以戴上另一台头显，也可以直接看现场大屏。',
    work: '我负责三维医疗场景、空间沙盘、眼动与手势交互的开发，以及设备和方案展示的现场调试。',
    outcome:
      'CMEF 现场，讲师切换科室和医学影像，观众能同步跟随讲解。进博会的空间沙盘覆盖 18 类医疗场景，观众可以用手势选中服务节点，查看科室布局和设备位置。',
    images: ['进博会 · 捏合手势选择沙盘上方的服务节点', '进博会 · 从楼体进入科室，查看设备布局', '进博会 · 在空间沙盘中查看急救流程', 'CMEF · 讲师用手势操作，观众通过头显或大屏观看'],
  },
  {
    id: 'wuxi',
    type: '多媒体交互',
    name: '药明生物医药展厅',
    year: '2020 · 上海',
    caption: 'Kinect 人像合成与 AI Table 物体识别桌',
    tech: ['Unity', 'Kinect', '人脸识别'],
    intro: '站到影像墙前，访客可以把自己放进不同的背景。来到互动桌旁，移动一个透明杯就能改变大屏里的视角。',
    work: '我负责程序框架、开发和测试。影像墙接入人脸识别 SDK 和 Kinect，完成人像拍摄、抠图、合成和局域网内的照片保存。互动桌通过识别物体上的标记，把移动和旋转转换成画面操作。',
    outcome: '人像合成后可以切换工厂与城市背景。互动桌则让观众用实体道具选择内容、控制视角。',
    images: ['访客人像与选中的城市背景合成', '识别区域随人脸移动', '提取人像并从原有环境中分离', '移动透明杯，改变前方屏幕中的视角'],
  },
  {
    id: 'wall',
    type: '多媒体交互',
    name: '上海城市规划展示馆',
    year: '2021 — 2022',
    caption: 'RFID 展板识别、雷达触控与墙面投影',
    tech: ['Unity', 'RFID', 'TCP/IP'],
    intro: '观众把一块透明展板放进感应区，RFID 读卡器识别展板，投影墙上对应的建筑随即亮起。',
    work: '我开发 Unity 可视化客户端，接入雷达、RFID 读卡器和投影设备。将现场的触发信号映射到展项内容，校准感应区域与投影位置。',
    outcome:
      '系统可在 8 个展示模块间切换。放入医疗展板，墙上的医院里出现就诊场景。换上购物展板，运动商店的橱窗随即亮起。观众还可以直接触碰墙面，触发局部动画。',
    images: [
      '现场调试 · 触碰墙面，触发局部投影',
      '城市生活主题展墙与场景线稿',
      '操作近景 · 感应位置与投影图标对齐',
      'RFID 识别 · 把带有医疗标识的透明展板放入感应区',
      '投影响应 · 医院亮起，墙面与台面上的医疗展板相互对应',
    ],
  },
  {
    id: 'ge',
    year: '2025 CMEF',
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
    images: ['打开柜门，检查变频器内部结构', '电脑端和 VR 投屏同步演示同一步操作', '柜体部件及交互提示', '从数据采集到维护决策的流程演示'],
  },
]

const $ = (selector) => document.querySelector(selector)
const icon = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`
const shot = (project, index) =>
  project.id === 'tour' ? 'assets/metatour.jpg' : `assets/shots/${project.id}-${index + 1}.jpg`
const tags = (p) => p.tech.map((t) => `<span>${t}</span>`).join('')
for (const p of projects) {
  p.clips = videos.filter((v) => v.project === p.id || p.examples?.includes(v.id))
}
const cards = $('.cards')
cards.innerHTML = projects
  .map(
    (p) => `
  <a class="card" href="#project-${p.id}" aria-haspopup="dialog" aria-label="查看${p.name}">
    <span class="cover">
      <img src="${shot(p, 0)}" alt="" loading="lazy">
      ${p.id === 'tour' ? '<span class="illustration">概念封面</span>' : ''}
      <span class="count">
        ${p.clips.length ? icon('film-play') + p.clips.length + ' 条短片' : ''}
        ${p.images.length > 1 ? icon('layers') + p.images.length + ' 张图' : ''}
      </span>
    </span>
    <span class="card-copy">
      <strong>${p.name}${icon('external')}</strong>
      <span class="subtitle">${p.caption}</span>
      <span class="tags">${tags(p)}</span>
    </span>
  </a>`,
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
function showGallery(figure, captions, src) {
  const count = captions.length
  figure.innerHTML = `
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
      }`
  let current = 0
  const image = figure.querySelector('.picture img')
  function show(index) {
    current = (index + count) % count
    image.src = src(current)
    image.alt = captions[current]
    figure.querySelector('figcaption').textContent = captions[current]
    if (count > 1) figure.querySelector('.controls span').textContent = `${current + 1} / ${count}`
  }
  if (count > 1) {
    figure.querySelector('.prev').onclick = () => show(current - 1)
    figure.querySelector('.next').onclick = () => show(current + 1)
    let start
    image.ontouchstart = (e) => (start = e.touches[0].clientX)
    image.ontouchend = (e) => {
      const dx = e.changedTouches[0].clientX - start
      if (Math.abs(dx) > 46) show(current - Math.sign(dx))
    }
  }
  figure.closest('dialog').onkeydown = (e) => {
    if (e.key === 'ArrowLeft') show(current - 1)
    if (e.key === 'ArrowRight') show(current + 1)
  }
  show(0)
}

let currentProject
function openProject(p) {
  currentProject = p
  $('#project-copy').dataset.copy = location.href
  detail.innerHTML = `
    <p class="category">${[p.type, p.year].filter(Boolean).join(' · ')}</p>
    <h2 id="project-title">${p.name}</h2>
    <p class="lead">${p.intro}</p>
    <figure></figure>
    <div class="tags">${tags(p)}</div>
    <h3>我负责的工作</h3><p>${p.work}</p>
    <h3>交付效果</h3><p>${p.outcome}</p>
    ${p.id === 'tour' ? `<div class="pipeline"><span>Unity 内容制作</span>${icon('arrow')}<span>构建与发布</span>${icon('arrow')}<span>多终端加载</span></div>` : ''}`
  const clips = p.clips
  if (clips.length) {
    const links = document.createElement('div')
    links.className = 'project-films'
    for (const clip of clips) {
      const link = document.createElement('a')
      link.href = '#film-' + clip.id
      link.setAttribute('aria-haspopup', 'dialog')
      link.innerHTML = icon('film-play')
      const title = p.type === 'AR 导览' ? clip.name.split(' · ')[1] : clip.name
      link.setAttribute('aria-label', '播放短片 · ' + clip.name)
      link.append(title + ' · ' + Math.round(clip.duration) + ' 秒')
      links.append(link)
    }
    const albumId = clips.find((clip) => clip.album)?.album
    if (albumId) {
      const link = document.createElement('a')
      link.href = '#album-' + albumId
      link.setAttribute('aria-haspopup', 'dialog')
      link.innerHTML = icon('layers') + '查看现场照片'
      links.append(link)
    }
    $('.lead').after(links)
  }
  showGallery(detail.querySelector('figure'), p.images, (index) => shot(p, index))
  if (p.sources) {
    const sources = document.createElement('div')
    sources.className = 'sources'
    sources.innerHTML = `<p>${p.credit}</p>` + p.sources.map(([title, url]) =>
      `<a href="${url}" target="_blank" rel="noopener noreferrer">${title}${icon('external')}</a>`
    ).join('')
    detail.append(sources)
  }
  dialog.showModal()
  dialog.scrollTop = 0
}
let directProject
function projectFromHash(event) {
  const project = projects.find((p) => location.hash === '#project-' + p.id)
  if (project && !dialog.open) {
    directProject = !event
    openProject(project)
  }
  if (dialog.open && !project && !/^#(film|album)-/.test(location.hash)) dialog.close()
}
addEventListener('hashchange', projectFromHash)
projectFromHash()
dialog.onclose = () => {
  if (!location.hash.startsWith('#project-')) return
  if (!directProject) {
    history.back()
    return
  }
  const link = cards.querySelector(`[href="${location.hash}"]`)
  history.replaceState(null, '', '#work')
  link.focus({ preventScroll: true })
  link.scrollIntoView({ block: 'center', behavior: 'instant' })
}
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
        notice.textContent = button.closest('dialog') ? '请从地址栏复制作品链接' : '请长按或选中联系方式手动复制'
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
