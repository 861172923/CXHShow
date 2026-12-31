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
    id: 'ge',
    year: '2025 CMEF',
    type: '多媒体交互',
    name: 'GE 医疗数字展台',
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
    id: 'xr',
    type: '空间计算',
    name: 'Vision Pro 智慧医疗',
    year: '2024 年 CMEF、进博会',
    caption: '头显与大屏同步展示科室和影像',
    tech: ['Apple Vision Pro', 'Unity', 'MR'],
    intro: '在 CMEF，讲师操作一台 Vision Pro，演示 GE 医疗与医院系统的对接。观众可以戴上另一台头显，也可以直接看现场大屏。',
    work: '我负责三维医疗场景、空间沙盘和手势交互开发，并在展会现场做真机联调。讲师可以用视线选中科室，捏合手指确认，再调出对应的设备和影像。',
    outcome:
      'CMEF 现场，讲师切换科室和医学影像，观众能同步跟随讲解。进博会的空间沙盘覆盖 18 类医疗场景，观众可以用手势选中服务节点，查看科室布局和设备位置。',
    images: ['进博会 · 捏合手势选择沙盘上方的服务节点', '进博会 · 从楼体进入科室，查看设备布局', '进博会 · 在空间沙盘中查看急救流程', 'CMEF · 讲师用手势操作，观众通过头显或大屏观看'],
  },
  {
    id: 'henan',
    type: 'AR 导览',
    name: '河南博物院 AR 体验',
    year: '元游 MetaTour',
    caption: '翻掌埋下盟书，拨动古琴看花枝绽放',
    tech: ['Unity', 'EasyAR Mega', 'MetaTour'],
    intro: '在展柜前，观众摊开手掌托起温县盟书，再翻转手掌，模拟古人将盟书埋入地下。走到下一个展区，眼前的场景随之改变。',
    work: '从 2026 年 5 月起，我参与 Unity 端的文物展示和手势交互开发，和团队逐个核对展柜点位，验证内容出现的位置与操作反馈。我还调整了手机端的路线和点位菜单，记录每个点位的体验状态。项目已上线，我按需维护展柜交互功能。',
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
    id: 'cmef',
    type: '多媒体交互',
    name: '2024 年 CMEF 互动沙盘联调',
    year: 'GE 医疗',
    caption: '平板控制楼体分区升降，联动背屏',
    tech: ['平板中控', '机械升降', '多屏联动'],
    intro: '在平板上点选「公立医院」，楼体从沙盘台面升起，背屏同步展示医学影像。切换到另一个场景，右侧楼体单独降回台面。',
    workTitle: '现场联调',
    work: '先按分区编号核对台面、楼体各面的画面位置，再从平板逐个切换场景，检查对应楼体的升降动作、模型上的画面与背屏内容能否衔接。',
    outcome: '讲解员用一台平板控制实体模型和屏幕。镜头拉近时能看到楼顶的透明设备模型，拉远后能看到蓝色数据流从台面延伸到背屏。',
    gallery: 'cmef',
  },
  {
    id: 'tower',
    type: 'AR 导览',
    name: '黄鹤楼 AR 智能导览',
    cover: 'assets/shots/tower-1.jpg',
    year: '元游 MetaTour',
    caption: '骑鹤仙人引路，沿途触发历史场景',
    tech: ['MetaTour', 'EasyAR Mega', 'XREAL'],
    intro: '游客戴上 AR 眼镜，跟随金色路线登楼。到了壁画前，画中人物出现。登高远眺时，历史画卷和今天的武汉出现在同一视野里。',
    work: '从 2026 年 3 月起，我参与路线指引、点位触发、数字向导和历史内容展示开发。现场配合 EasyAR Mega 定位，戴上 XREAL Air 2 Ultra，沿楼内通道和楼梯逐段校准骑鹤仙人的路线与停留点。项目已上线，我按需参与导览维护。',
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
    id: 'suzano',
    type: '多媒体交互',
    name: 'Suzano 轨道屏联机控制',
    caption: '平板控制多组屏柜，画面随位置切换',
    tech: ['平板中控', '轨道屏', '多屏联动'],
    intro: '平板上选好预设位置，多组屏柜就沿着顶部轨道移动。屏柜合拢时，正面与两侧连成一片森林。屏柜移开后，观众可以走进下一个展区。',
    workTitle: '位置与画面联动',
    work: '平板上的每个预设都对应一组屏柜位置。切换预设时，各组屏柜按目标位置移动，屏幕内容也跟着改变。联调时既要核对停靠位置，也要看相邻屏幕上的道路和树木能否接上。',
    outcome: '同一组屏柜兼作展示面和通道入口。讲解员在平板上切换预设，就能从多屏环绕展示过渡到开放通道。',
    images: [
      '平板上的控制界面与现场轨道屏柜',
      '屏柜沿顶部导轨移开，露出侧面的通道',
      '正面和两侧的屏幕拼接出一条林间小路',
    ],
  },
  {
    id: 'wall',
    type: '多媒体交互',
    name: '上海城市规划展示馆',
    year: '2021 — 2022',
    caption: '更换 RFID 展板，点亮对应的城市投影',
    tech: ['Unity', 'RFID', 'TCP/IP'],
    intro: '观众把一块透明展板放进感应区，RFID 读卡器识别展板，投影墙上对应的建筑随即亮起。',
    work: '我开发了两套 Unity 交互程序。一套通过 TCP/IP 接入 RFID 读卡器，根据展板编号切换内容。另一套把雷达识别的触碰位置映射到投影墙上，现场逐点校准触控区域。',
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
    id: 'suite',
    type: '空间计算',
    name: 'Vision Pro 样板间',
    caption: '从户型进入客厅，在实景中试换软装',
    tech: ['Apple Vision Pro', '空间定位', '手势交互'],
    intro: '戴上 Vision Pro，眼前先出现整套房子的缩小模型。选中客厅，沙发和餐桌就出现在真实房间里，可以走近看看它们和墙面、过道的距离。',
    workTitle: '空间定位与交互',
    work: '识别房间里的画作完成定位，再从三维户型中选择房间。切换软装方案时，家具摆放在同一处，方便从相同角度比较颜色、材质和造型。',
    outcome: '客厅里可以对比三套餐椅，厨房里可以切换橱柜配色。书架上的小物件也能单独操作，捏合放大双翼机，转动无人机查看背面。',
    images: [
      '定位完成后，三维户型沙盘出现在眼前',
      '切换到客厅，查看弧形沙发和餐桌之间的距离',
      '同一位置对比浅色餐椅、红色餐椅和木质扶手椅',
      '捏合放大双翼机，查看机翼与机身',
      '转动无人机，查看机身和螺旋桨',
      '切换厨房方案，检查橱柜、台面和水槽的搭配',
    ],
  },
  {
    id: 'vr',
    type: '虚拟仿真',
    name: '施耐德电气工业 VR',
    year: '2018 — 2019',
    caption: '电脑和头显同步演示高压变频器检修',
    tech: ['Vive Focus', 'Unity', 'TNet'],
    intro: '体验者用 VR 手柄点选变频器柜门，电脑上同一扇门也随之打开。讲解员能看到体验者正在查看哪个部件，跟着操作讲解检修步骤。',
    work: '我用 Unity 独立开发了这套 Vive Focus 培训系统。通过 TNet 组建局域网房间，实现一对多的操作事件与视角同步，让电脑和头显能共同演示设备操作。',
    outcome: '体验者可以打开柜门、靠近接线排，也可以切换到透明视图查看内部结构。检修演示中，两端都能看到步骤提示和计时。系统已在法国、印度和美国使用。',
    images: [
      '同一次开门操作在电脑端和 VR 头显中分别呈现',
      '检修演示 · 两端显示相同的计时和步骤提示',
      '打开柜门，近看高压变频器内部接线',
      '透明视图 · 查看柜内的部件分布',
    ],
  },
  {
    id: 'dr',
    type: '虚拟仿真',
    name: 'DR 虚拟操作实训',
    year: '2018 · 新华医疗',
    caption: '模拟胸片拍摄，记录操作并评分',
    tech: ['Unity', '分步教学', '操作考核'],
    intro: '学员在电脑上完成一次模拟胸片拍摄。从移除饰物、调整患者站姿，到对准机头、模拟曝光，最后在工作站上标记胸片左右侧。',
    work: '我独立开发了这套数字化 X 射线摄影（DR）实训软件。学习模式把设备操作拆成步骤，配合轮廓、角度读数和文字提示。考核模式让学员以第一人称完成检查，系统记录操作并评分。',
    outcome: '学员可以先在漫游模式中熟悉机房布局，再跟着提示练习，最后独立完成考核。短片以学习模式为例，展示从检查准备到影像处理的过程。',
    images: [
      '按提示取下胸前和手腕上的饰物',
      '拖动滑块，对照橙色轮廓调整虚拟患者站姿',
      '旋转机头，对照目标轮廓和角度读数调整位置',
      '模拟曝光后，在工作站上为胸片标记左右侧',
    ],
  },
  {
    id: 'car',
    year: '2021 — 2022',
    type: 'Web3D',
    name: '广汽丰田线上展厅',
    caption: '转动车身、试换车漆，进入座舱看内饰',
    tech: ['PlayCanvas', 'WebGL', 'JavaScript'],
    intro: '用户从线上展厅进入单车视图，转动车身、切换颜色、打开车门，直接在浏览器里看细节。',
    work: '我用 PlayCanvas 独立完成了 WebGL 展厅的程序框架、交互开发与测试。把颜色选择、开关车门等操作和三维模型的材质、部件动画关联起来。',
    outcome: '用户可以在车门打开时绕车查看尺寸和内部空间，再切到驾驶位查看方向盘、仪表盘与中控屏。',
    images: [
      '斜俯视角 · 展开车门与交互热点',
      '展厅总览 · 浏览多个车型',
      '侧视角 · 对比车身配色',
      '俯视角 · 四门开启状态',
    ],
  },
  {
    id: 'wuxi',
    archiveOnly: true,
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
]

const $ = (selector) => document.querySelector(selector)
const icon = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`
const shot = (project, index) => `assets/${project.gallery ? 'photos' : 'shots'}/${project.gallery || project.id}-${index + 1}.jpg`
const tags = (p) => p.tech.map((t) => `<span>${t}</span>`).join('')
for (const p of projects) {
  p.clips = videos.filter((v) => v.project === p.id)
  if (p.examples) p.clips.push(...videos.filter((v) => p.examples.includes(v.id)))
  p.featured = p.clips.find((v) => v.chapters)
  if (p.gallery) p.images = albums.find((album) => album.id === p.gallery).images
}
const selectedProjects = projects.filter((p) => !p.archiveOnly)
const cards = $('.cards')
cards.innerHTML = selectedProjects
  .map(
    (p) => `
  <a class="card" href="#project-${p.id}" aria-haspopup="dialog" aria-label="查看${p.name}">
    <span class="cover">
      <img src="${p.cover || 'assets/films/' + p.featured.id + '.jpg'}" alt="" loading="lazy">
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
      selectedProjects.forEach((project, i) => {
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
        <strong>${icon('film-play')}${title}<span>${Math.round(clip.duration)} 秒</span></strong>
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
  const { featured } = p
  detail.insertAdjacentHTML('beforeend', `
    <p class="lead">${p.intro}</p>
    ${featured ? chapterPreview(featured, featured.previewTitle, p.caption) : '<figure></figure>'}
    <div class="tags">${tags(p)}</div>
    <h3>${p.workTitle || '我负责的工作'}</h3><p>${p.work}</p>
    <h3>交付效果</h3><p>${p.outcome}</p>
    ${featured ? '<figure></figure>' : ''}`)
  const clips = p.clips.filter((clip) => clip !== featured)
  const albumId = p.clips.find((clip) => clip.album)?.album
  if (clips.length || albumId) {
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
  const link = currentProject.archiveOnly
    ? $(`#film-grid a[href="#film-${currentProject.clips[0].id}"]`)
    : cards.querySelector(`[href="${location.hash}"]`)
  history.replaceState(null, '', currentProject.archiveOnly ? '#videos' : '#work')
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
