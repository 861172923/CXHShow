const projects = [
  {
    id: 'tour',
    type: 'XR 平台',
    name: '元游 MetaTour',
    year: '2025 — 至今',
    caption: '跨平台 XR 低代码创作与分发平台',
    tech: ['Unity SDK', 'EasyAR Mega', 'WPF / ADB'],
    examples: ['henan-hands', 'tower-live'],
    intro: '我负责 Unity SDK、编辑器工具、启动器和分发助手的研发。复用导航和数字人组件后，部分导览内容从制作到客户首次试用约需 <strong>1 至 2 天</strong>。',
    features: [
      ['低代码制作', '我把点位、路线和讲解封装成可复用的 Unity 模板与组件。内容团队可拖拽配置展项，让讲解与媒体播放联动，也可接入语音问答。'],
      ['导航与寻路', '我用依赖注入分离点位与寻路服务。本地或云端点位都可搭配本地 A* 寻路或在线导航，数字人负责带路、等候和到点讲解。'],
      ['跨平台 SDK', '我将 EasyAR Mega 空间定位、导览逻辑与设备适配分层，用 XRI 和 XR Hands 统一手势、手柄射线与注视输入，并针对不同视场角调整显示。'],
      ['多端内容复用', 'Android 与 iOS 分别构建。已适配的 Android 手机、平板及 PICO、XREAL、Rokid 客户端可共用一份热更新内容，换设备时无需重新制作路线和讲解。'],
      ['热更新与版本管理', '我用 HybridCLR、YooAsset 和 Addressables 实现热更新，调整路线和讲解无需重装应用。AI 可调用编辑器接口生成配置、构建和增量上传。开发版、体验版与线上版分开管理，支持回滚。'],
      ['启动器与分发助手', '工作人员可用手柄切换账号和空间，启动器按版本加载并缓存内容。针对场馆弱网，我用 C#、WPF 和 ADB 开发分发助手，支持批量安装 APK、下发配置、预装资源、投屏和导出诊断包。'],
    ],
    images: albums.find((album) => album.id === 'tour-tools').images,
  },
  {
    id: 'henan',
    type: 'AR 导览',
    name: '河南博物院 AR 体验',
    year: '元游 MetaTour',
    caption: '把文物拆解、手势互动和历史场景放回展厅',
    tech: ['Unity', 'EasyAR Mega', 'MetaTour'],
    intro: '在展柜前，观众摊开手掌托起温县盟书，再翻转手掌，模拟古人将盟书埋入地下。走到下一个展区，眼前的场景随之改变。',
    work: '我参与 Unity 端的文物展示和手势交互开发，和团队逐个核对展柜点位，验证内容出现的位置与操作反馈。我还调整了手机端的路线和点位菜单，记录每个点位的体验状态。',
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
    work: '我参与路线指引、点位触发、数字向导和历史内容展示开发。现场配合 EasyAR Mega 定位，戴上 XREAL Air 2 Ultra，沿楼内通道和楼梯逐段校准骑鹤仙人的路线与停留点。',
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
    cover: 'assets/films/media01.jpg',
    caption: '观众开口提问，数字人调出大屏讲解',
    tech: ['裸眼 3D', 'AI 数字人', '体感识别', '多屏联动'],
    intro: '观众走进感应区，裸眼 3D 数字人从转角屏里探身望向来人。站上地贴，就能开口提问。',
    work: '我用 Unity 独立开发展台软件，根据体感识别系统提供的观众位置控制数字人的朝向。我把 AI 语音问答接入大屏播放系统，让数字人在问题匹配预设的企业或产品主题时播放对应内容，同时支持控制桌点播。我还负责裸眼 3D 视角校准、问答语料调试和展会现场支持。',
    outcome: '问「什么是 4C 智服务中心」，数字人一边回答，一边在主屏展示服务概览。追问「什么是呼叫运营中心」，主屏随即切换到报修流程。观众也可以转动控制桌上的旋钮选产品，或点按触屏播放 CT 设备演示。',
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
const shot = (project, index) => `assets/shots/${project.id}-${index + 1}.jpg`
const tags = (p) => p.tech.map((t) => `<span>${t}</span>`).join('')
for (const p of projects) {
  p.clips = videos.filter((v) => v.project === p.id)
  if (p.examples) p.clips.push(...videos.filter((v) => p.examples.includes(v.id)))
}
const cards = $('.cards')
cards.innerHTML = projects
  .map(
    (p) => `
  <a class="card" href="#project-${p.id}" aria-haspopup="dialog" aria-label="查看${p.name}">
    <span class="cover">
      <img src="${p.cover || shot(p, 0)}" alt="" loading="lazy">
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

function chapterLinks(clip) {
  return clip.chapters.map(([start, label]) => `
    <a href="#film-${clip.id}${start ? '?t=' + start : ''}" data-start="${start}">
      <span>00:${String(start).padStart(2, '0')}</span>${label}${icon('film-play')}
    </a>`).join('')
}

function chapterPreview(clip, title, alt) {
  return `
    <div class="chapter-preview">
      <a class="cover" href="#film-${clip.id}" aria-haspopup="dialog" aria-label="播放${clip.name}">
        <img src="assets/films/${clip.id}.jpg" alt="${alt}">
        <strong>${icon('film-play')}${title}<span>${clip.duration} 秒</span></strong>
      </a>
      <div class="chapters" role="group" aria-label="按章节播放${clip.name}">${chapterLinks(clip)}</div>
    </div>`
}

function tourDetail(p) {
  const [client, ...tools] = p.clips.filter((v) => v.project === p.id)
  const cases = p.clips.filter((v) => v.project !== p.id)
  const preview = (v) => `
    <span class="cover">
      <img src="assets/films/${v.id}.jpg" alt="">
      <span class="count">${icon('film-play')}${Math.round(v.duration)} 秒</span>
    </span>`
  return `
    <p class="tour-subtitle">${p.caption}</p>
    <p class="lead">${p.intro}</p>
    ${chapterPreview(client, '从登录到导览', '熊猫向导与金色导览路线')}
    <div class="tour-heading">
      <h3>制作与分发</h3>
      <a class="album-link" href="#album-tour-tools" aria-haspopup="dialog">${icon('layers')}分发助手截图 · ${p.images.length} 张</a>
    </div>
    <div class="tour-demos">
      ${tools.map((v) => `
        <a href="#film-${v.id}" aria-haspopup="dialog" aria-label="播放短片 · ${v.name}">
          ${preview(v)}${v.name.split(' · ')[1]}
        </a>`).join('')}
    </div>
    <h3>三种导览模式</h3>
    <dl class="tour-modes">
      <div>
        <dt><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/></svg>自由探索</dt>
        <dd>游客按自己的节奏参观，靠近、注视或触碰展项即可触发内容。</dd>
      </div>
      <div>
        <dt><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 18-7-7 18-2.5-8.5z"/></svg>自动导航</dt>
        <dd>数字人优先带游客前往最近的未体验点位，到达后自动讲解。</dd>
      </div>
      <div>
        <dt><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 8 5 13 2-5 5 5 2-2-5-5 5-2zM4 4l1 1M2 10h2m6-8v2M4 16l1-1m10-10 1-1"/></svg>手动导览</dt>
        <dd>游客从菜单中选定感兴趣的展项，数字人带路并讲解。</dd>
      </div>
    </dl>
    <h3>平台研发</h3>
    <div class="tour-features">
      ${p.features.map(([title, text]) => `<section><h4>${title}</h4><p>${text}</p></section>`).join('')}
    </div>
    <h3>落地项目</h3>
    <div class="tour-cases">
      ${cases.map((clip) => {
        const project = projects.find((item) => item.id === clip.project)
        return `
          <div>
            <a href="#film-${clip.id}" aria-label="播放短片 · ${clip.name}" aria-haspopup="dialog">
              ${preview(clip)}
            </a>
            <a class="album-link" href="#project-${project.id}">${project.name}${icon('arrow')}</a>
            <p>${project.caption}</p>
          </div>`
      }).join('')}
    </div>`
}

function projectDetail(p) {
  const featured = p.clips.find((clip) => clip.chapters)
  detail.insertAdjacentHTML('beforeend', `
    <p class="lead">${p.intro}</p>
    ${featured ? chapterPreview(featured, '现场互动与问答', p.caption) : '<figure></figure>'}
    <div class="tags">${tags(p)}</div>
    <h3>我负责的工作</h3><p>${p.work}</p>
    <h3>交付效果</h3><p>${p.outcome}</p>
    ${featured ? '<figure></figure>' : ''}`)
  const clips = p.clips.filter((clip) => clip !== featured)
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
    detail.querySelector(featured ? '.chapter-preview' : '.lead').after(links)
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
}

let currentProject
function openProject(p) {
  currentProject = p
  $('#project-copy').dataset.copy = location.href
  const context = p.type === 'AR 导览' ? `<a href="#project-tour">${p.year}${icon('external')}</a>` : p.year
  detail.innerHTML = `
    <p class="category">${[p.type, context].filter(Boolean).join(' · ')}</p>
    <h2 id="project-title">${p.name}</h2>`
  if (p.id === 'tour') {
    dialog.onkeydown = null
    detail.insertAdjacentHTML('beforeend', tourDetail(p))
  } else {
    projectDetail(p)
  }
  if (!dialog.open) dialog.showModal()
  else $('#project .close').focus({ preventScroll: true })
  dialog.scrollTop = 0
}
let directProject
let projectDepth
function projectFromHash(event) {
  const project = projects.find((p) => location.hash === '#project-' + p.id)
  if (project && (!dialog.open || currentProject !== project)) {
    // 浏览器返回可逐个回看项目，关闭按钮则一次退出项目详情。
    if (!dialog.open) {
      directProject = !event
      projectDepth = 1
    } else {
      projectDepth = history.state?.projectDepth ?? projectDepth + 1
    }
    history.replaceState({ projectDepth }, '')
    openProject(project)
  }
  if (dialog.open && !project && !/^#(film|album)-/.test(location.hash)) dialog.close()
}
addEventListener('hashchange', projectFromHash)
projectFromHash()
dialog.onclose = () => {
  if (!location.hash.startsWith('#project-')) return
  if (!directProject) {
    history.go(-projectDepth)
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
