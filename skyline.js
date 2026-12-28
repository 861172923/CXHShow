// Point samples for an original, stylised view of Lujiazui. Y is height above the river.
function skyline() {
  let seed = 884
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const { sin, cos, PI, floor, abs, pow } = Math
  const tau = PI * 2
  const data = []
  const cyan = [0.15, 0.88, 1],
    ice = [0.59, 0.98, 1],
    blue = [0.09, 0.38, 1]
  const teal = [0.04, 1, 0.84],
    lilac = [0.49, 0.49, 1],
    gold = [1, 0.6, 0.25]
  const dot = (x, y, z, c, k, s = 2, kind = 0) => data.push(x, y, z, c[0] * k, c[1] * k, c[2] * k, s, kind)
  function rod(a, b, c, k = 0.65, s = 2, step = 1.3) {
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / step)
    for (let i = 0; i < n; i++) {
      const f = i / n
      dot(
        a[0] + (b[0] - a[0]) * f,
        a[1] + (b[1] - a[1]) * f,
        a[2] + (b[2] - a[2]) * f,
        c,
        k * (0.55 + rand() * 0.75),
        s,
      )
    }
  }
  function ring(x, y, z, r, c, k, scale = 1) {
    const count = Math.ceil(r * 5)
    for (let j = 0; j < count; j++) {
      const a = (tau * j) / count
      dot(x + r * cos(a), y, z + r * sin(a) * scale, c, k * (0.35 + 0.75 * rand()), 2)
    }
  }

  // Blocks along the waterfront, with separate window and roof lighting.
  function block(x, z, y, w, h, c, power, angle) {
    const dx = (cos(angle) * w) / 2,
      dz = (sin(angle) * w) / 2
    const corners = [
      [dx - dz, dz + dx],
      [-dx - dz, -dz + dx],
      [-dx + dz, -dz - dx],
      [dx + dz, dz - dx],
    ]
    const bands = rand() < 0.4,
      edge = rand() * 0.65 + 0.25
    for (let j = 0; j < 4; j++) {
      const [u, v] = corners[j],
        [a, b] = corners[(j + 1) % 4]
      rod([x + u, y, z + v], [x + u, y + h, z + v], c, power * edge, 1.7, 1.75)
      rod([x + u, y + h, z + v], [x + a, y + h, z + b], c, power, 1.9)
      const side = (b + v > 0 ? 1 : 0.19) * power
      for (let l = 2; l < h; l += 3.4) {
        const row = bands && l % 14 < 3.4 ? 1.4 : rand() * 0.85
        for (let s = 1.1; s < w; s += 2.85) {
          if (rand() < 0.26) continue
          const f = s / w
          dot(
            x + u + (a - u) * f,
            y + l,
            z + v + (b - v) * f,
            rand() < 0.045 ? gold : c,
            row * side * (0.3 + rand()),
            1.65 + rand() * 0.8,
          )
        }
      }
    }
  }
  for (let i = 0; i < 195; i++) {
    const x = rand() * 1340 - 680,
      z = rand() * 550 - 440
    const w = rand() * 31 + 11
    const h = (rand() ** 2 * 164 + 16) * (1 - Math.min(0.76, abs(x) / 900)) * (z > 0 ? 0.56 : 1)
    const c = [cyan, blue, teal, blue, lilac][floor(rand() * 5)]
    block(x, z, 0, w, h, c, 0.14 + rand() * 0.49, 0.14 + rand() * 1.2)
  }
  for (const [x, z, h, w] of [
    [-268, 22, 132, 42],
    [-214, -88, 174, 38],
    [284, 5, 155, 45],
    [348, -145, 190, 36],
    [-71, 18, 118, 31],
    [153, 95, 89, 49],
    [-330, 75, 99, 26],
  ]) {
    block(x, z, 0, w, h, blue, 0.8, 0.55)
    block(x, z, h, w * 0.86, 9, cyan, 0.85, 0.55)
    rod([x, h, z], [x, h + 24, z], cyan)
  }

  // Oriental Pearl, including the inclined supports and observation decks.
  const px = -137,
    pz = 36
  for (let j = 0; j < 3; j++) {
    const a = (tau * j) / 3 + 0.2
    for (let t = 0; t < tau; t += 0.52) {
      const x = px + 11 * cos(a) + 3 * cos(t),
        z = pz + 11 * sin(a) + 3 * sin(t)
      rod([x, 0, z], [x, 207, z], j === 1 ? cyan : blue, 0.31, 1.65, 2.25)
      rod([x + 43 * cos(a), 0, z + 43 * sin(a)], [x, 88, z], ice, 0.26, 1.7, 1.8)
    }
  }
  for (const [y, r] of [
    [84, 35],
    [213, 25],
    [277, 9],
    [132, 7],
    [152, 7],
    [172, 7],
  ]) {
    for (let j = 1; j < r * 2; j++) {
      const a = (j * PI) / (r * 2),
        radius = r * sin(a),
        level = y + r * cos(a)
      const n = Math.floor(radius * 3.2)
      for (let l = 0; l < n; l++) {
        const t = (tau * (l + (j % 2) / 2)) / n
        const k = 0.23 + 0.47 * cos(t) ** 2 + rand() * 0.27
        dot(px + radius * cos(t), level, pz + radius * sin(t), j % 5 === 0 ? ice : cyan, k, 1.95)
      }
    }
    if (r > 20) for (const k of [-5, 0, 5]) ring(px, y + k, pz, r + 1, ice, 0.91)
  }
  for (let j = 0; j < 8; j++) {
    const a = (j * PI) / 4
    rod([px + 6 * cos(a), 213, pz + 6 * sin(a)], [px + 3 * cos(a), 278, pz + 3 * sin(a)], cyan, 0.53)
    rod([px + 3 * cos(a), 280, pz + 3 * sin(a)], [px, 356, pz], ice, 0.31, 1.6)
  }
  dot(px, 356, pz, ice, 1.6, 8)
  dot(px, 356, pz, teal, 0.3, 33)
  for (let y = 238; y < 323; y += 10) ring(px, y, pz, y < 279 ? 7 : 3, ice, 0.6)

  // Shanghai Tower. A narrowing rounded triangle twists as it rises.
  for (let i = 0; i < 134; i++) {
    const a = (tau * i) / 134
    const rib = i % 44 === 0 || i % 44 === 1
    for (let j = 0; j < 248; j++) {
      const f = j / 247,
        t = a + 2.15 * f + 0.28
      const radius = (49 - 23 * f) * (1 + 0.115 * cos(a * 3))
      const y = f * (428 + 9 * sin(t))
      const k = rib ? 1.09 : (0.13 + 0.47 * abs(cos(t)) ** 5) * (0.32 + rand() * 0.96)
      const c = rib || j > 244 ? ice : i % 44 < 21 ? cyan : blue
      dot(66 + cos(t) * radius, y, -38 + sin(t) * radius, c, j % 27 === 0 ? k * 1.8 : k, rib ? 2.65 : 1.95)
    }
  }
  // Financial Center with the open trapezoid at its crown.
  for (let j = 0; j <= 195; j++) {
    const y = j * 1.75,
      w = 41 - 13 * sin((1.4 * j) / 195)
    for (let k = -25; k <= 25; k++) {
      const x = (k * w) / 25
      if (y > 287 && y < 332 && abs(x) < (y - 287) * 0.19 + 10) continue
      const rim = abs(k) === 25 || j === 195 || j === 164 || j === 190
      dot(
        184 + x,
        y,
        -67 - x * 0.22 + (w - abs(x)) * (1 - j / 195) * 0.91,
        rim ? ice : k > 0 ? cyan : blue,
        rim ? 1.17 : 0.14 + rand() * 0.45,
        rim ? 2.6 : 2.1,
      )
    }
  }
  // Jin Mao's stepped crown.
  let base = 0
  for (let i = 0; i < 12; i++) {
    const h = 10 + 42 * pow(0.78, i)
    block(-21, -64, base, 47 - i * 3.1, h, i % 2 ? cyan : ice, 0.75, 0.54)
    base += h
  }
  rod([-21, base, -64], [-21, base + 33, -64], ice, 1, 2.3)

  // The river is a continuous field of moving samples. Close ribbons wrap around the skyline.
  for (let i = 0; i < 178; i++) {
    const z = 114 + i * 3.4
    const bright = rand()
    const c = i % 36 < 9 ? teal : i % 36 < 22 ? cyan : blue
    for (let x = -1130; x < 680; x += 3.2) {
      const level = 9 * sin(x / 96 + z / 34) + 20 * sin(x / 174 + z / 74) + 9 * cos(z / 35)
      const intensity = 0.15 + bright ** 5 * 0.85
      dot(x, level, z, c, intensity * (rand() * 0.74 + 0.25), 1.4 + rand(), 1)
    }
  }
  for (let j = 0; j < 21; j++) {
    const phase = j * 0.018
    for (let i = 0; i < 1040; i++) {
      const x = i * 1.35 - 900
      const z = 292 + 158 * sin(x / 217 + phase) + j * 3
      dot(
        x,
        14 + 22 * sin(x / 132 - phase * 3),
        z,
        j % 6 === 1 ? ice : cyan,
        0.12 + rand() * 0.25,
        j % 6 === 1 ? 2.6 : 1.6,
        1,
      )
    }
  }
  for (let j = 0; j < 12500; j++) {
    const x = rand() * 1620 - 990
    const y = rand() ** 3 * 680 - 100
    dot(x, y, rand() * 980 - 490, rand() < 0.35 ? ice : cyan, rand() ** 2 * 0.77, rand() ** 6 * 3.4 + 0.9, 2)
  }
  return new Float32Array(data)
}

const vertex = `
  attribute vec3 point;
  attribute vec3 light;
  attribute vec2 style;
  uniform vec2 view;
  uniform vec2 angle;
  uniform float clock;
  uniform float scale;
  varying vec3 color;
  void main() {
    float x=point.x, y=point.y, z=point.z;
    float power=1.;
    if(style.y==1.) {
      y+=sin(x*.011+clock*.55+z*.012)*8.;
      power=0.24+smoothstep(-1.,1.,cos(z*.051-clock*.31+x*.006));
    }
    if(style.y==2.) {
      y+=12.*sin(clock*.35+x);
      power=(.44+.4*sin(clock+x))*(1.-smoothstep(70.,450.,y)*.69);
    }
    float rx=x*cos(angle.x)+z*sin(angle.x);
    float rz=z*cos(angle.x)-x*sin(angle.x);
    float persp=1420./(1420.-rz);
    vec2 pos=vec2(rx, y-rz*(.235+angle.y))*persp;
    gl_Position=vec4(pos/view*2.+vec2(0.,-.38),0.,1.);
    gl_PointSize=max(1.,style.x*persp*scale);
    float shine=1.-smoothstep(0.,64.,abs(rx-mod(clock*80.,1650.)+760.));
    float fog=smoothstep(-500.,-15.,rz)*(1.-smoothstep(310.,710.,rz));
    color=light*power*(1.+shine*.51)*(.21+fog*.79);
  }`

const fragment = `
  precision mediump float;
  varying vec3 color;
  void main() {
    vec2 offset = gl_PointCoord*2.-1.;
    float distance2=dot(offset,offset);
    gl_FragColor=vec4(color*max(0.,1.-distance2),1.);
  }`

function renderCity(canvas) {
  const city = canvas.closest('.city')
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false })
  if (!gl) return
  const program = gl.createProgram()
  for (const [type, code] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, code)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program))
    return
  }
  gl.useProgram(program)
  const points = skyline()
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW)
  for (const [name, n, offset] of [
    ['point', 3, 0],
    ['light', 3, 12],
    ['style', 2, 24],
  ]) {
    const loc = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 32, offset)
  }
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE)
  const uniform = (name) => gl.getUniformLocation(program, name)
  const view = uniform('view'),
    scale = uniform('scale'),
    angle = uniform('angle'),
    clock = uniform('clock')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const control = document.querySelector('#motion')
  let paused = reduced.matches,
    visible = true,
    frame,
    last = 0,
    elapsed = 0
  let dx = 0,
    dy = 0,
    previous
  function draw(time) {
    frame = 0
    if (!visible) return
    if (!paused) elapsed += Math.min(0.08, (time - last) * 0.001)
    last = time
    gl.uniform1f(clock, elapsed)
    gl.uniform2f(angle, dx + 0.045 * Math.sin(elapsed * 0.19), dy)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.POINTS, 0, points.length / 8)
    if (!paused) frame = requestAnimationFrame(draw)
  }
  function update() {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas
    const dpr = Math.min(devicePixelRatio, 2)
    canvas.width = w * dpr
    canvas.height = h * dpr
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(view, (w * 720) / h, 720)
    gl.uniform1f(scale, canvas.height / 720)
    update()
  }).observe(canvas)
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) update()
  }).observe(canvas)
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    previous = e
  }
  canvas.onpointermove = (e) => {
    if (!previous) return
    dx = Math.min(0.68, Math.max(-0.68, dx + (e.clientX - previous.clientX) * 0.003))
    dy = Math.min(0.18, Math.max(-0.09, dy + (e.clientY - previous.clientY) * 0.001))
    city.style.setProperty('--glow', Math.max(0, 1 - Math.abs(dx) * 5 - Math.abs(dy) * 7))
    previous = e
    update()
  }
  canvas.onlostpointercapture = () => (previous = null)
  function motionLabel() {
    control.setAttribute('aria-label', paused ? '播放点云动画' : '暂停点云动画')
    control.classList.toggle('paused', paused)
  }
  control.onclick = () => {
    paused = !paused
    motionLabel()
    update()
  }
  document.querySelector('#recenter').onclick = () => {
    dx = dy = elapsed = 0
    city.style.removeProperty('--glow')
    update()
  }
  motionLabel()
  city.classList.add('live')
  canvas.addEventListener('webglcontextlost', () => city.classList.remove('live'))
}

if (typeof document !== 'undefined') renderCity(document.querySelector('#skyline'))
