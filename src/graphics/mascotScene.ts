import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

/** Procedural artwork: no external models, owner likeness, or client assets. */
export function createMascotScene(host: HTMLElement, onContextLost: () => void) {
  if (typeof ResizeObserver === 'undefined') throw new Error('Resize observation unavailable')
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  if (!context) throw new Error('WebGL2 unavailable')
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.35
  renderer.domElement.setAttribute('aria-hidden', 'true')
  host.appendChild(renderer.domElement)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50)
  camera.position.set(0, 0.6, 8.6)
  camera.lookAt(0, 0.25, 0)
  const robot = new THREE.Group()
  robot.rotation.y = -0.18
  scene.add(robot)
  const shell = new THREE.MeshStandardMaterial({
    color: 0xcdbfe4,
    metalness: 0.35,
    roughness: 0.28,
  })
  const dark = new THREE.MeshStandardMaterial({ color: 0x171120, metalness: 0.45, roughness: 0.22 })
  const joints = new THREE.MeshStandardMaterial({ color: 0x644b86, metalness: 0.6, roughness: 0.3 })
  const glow = new THREE.MeshStandardMaterial({
    color: 0xa9f2e3,
    emissive: 0x68c8b6,
    emissiveIntensity: 1.2,
    roughness: 0.3,
  })
  const violet = new THREE.MeshStandardMaterial({
    color: 0xa26fea,
    emissive: 0x59219c,
    emissiveIntensity: 0.65,
    metalness: 0.4,
    roughness: 0.3,
  })
  const rounded = (
    w: number,
    h: number,
    d: number,
    r: number,
    material: THREE.Material,
    x: number,
    y: number,
    z = 0,
  ) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), material)
    mesh.position.set(x, y, z)
    robot.add(mesh)
    return mesh
  }
  const sphere = (radius: number, material: THREE.Material, x: number, y: number, z = 0) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 16), material)
    mesh.position.set(x, y, z)
    robot.add(mesh)
    return mesh
  }
  // Soft shell, inset face, lit eyes and a restrained code emblem.
  rounded(2.05, 1.65, 1.36, 0.48, shell, 0, 1.15)
  rounded(1.72, 0.87, 0.22, 0.27, dark, 0, 1.13, 0.65)
  rounded(0.21, 0.24, 0.08, 0.09, glow, -0.42, 1.18, 0.8)
  rounded(0.21, 0.24, 0.08, 0.09, glow, 0.42, 1.18, 0.8)
  rounded(0.24, 0.045, 0.06, 0.02, glow, 0, 0.94, 0.8)
  for (const side of [-1, 1]) {
    const ear = sphere(0.24, joints, side * 1.08, 1.15)
    ear.scale.set(0.5, 1.4, 1)
  }
  rounded(0.11, 0.33, 0.11, 0.04, joints, 0, 2.13)
  sphere(0.1, glow, 0, 2.34)
  rounded(0.4, 0.24, 0.4, 0.08, joints, 0, 0.22)
  rounded(1.5, 1.48, 0.99, 0.36, shell, 0, -0.64)
  rounded(0.85, 0.65, 0.1, 0.15, dark, 0, -0.54, 0.5)
  for (const side of [-1, 1]) {
    for (const direction of [-1, 1]) {
      const stroke = rounded(
        0.09,
        0.22,
        0.06,
        0.025,
        glow,
        side * 0.23,
        -0.54 + direction * 0.065,
        0.58,
      )
      stroke.rotation.z = side * direction * 0.8
    }
    sphere(0.19, joints, side * 0.88, -0.17)
    const arm = rounded(0.36, 0.9, 0.4, 0.17, shell, side * 1, -0.6)
    arm.rotation.z = side * 0.22
    sphere(0.22, joints, side * 1.1, -1.11)
    rounded(0.45, 0.43, 0.55, 0.15, joints, side * 0.4, -1.56)
    rounded(0.52, 0.24, 0.75, 0.1, shell, side * 0.4, -1.84, 0.13)
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.014, 8, 96), violet)
  ring.rotation.set(0.3, 0.5, 0.15)
  ring.position.set(0, 0.2, -1.2)
  scene.add(ring)
  const ambient = new THREE.HemisphereLight(0xf2e8ff, 0x241233, 2.1)
  scene.add(ambient)
  const key = new THREE.DirectionalLight(0xffecff, 3)
  key.position.set(-3, 4, 5)
  scene.add(key)
  const rim = new THREE.PointLight(0xb252ff, 65, 14)
  rim.position.set(3, 2, -2)
  scene.add(rim)
  const fill = new THREE.PointLight(0x6c91e8, 15, 10)
  fill.position.set(-3, -1, 2)
  scene.add(fill)

  let frame = 0
  let enabled = false
  let lost = false
  let elapsed = 0
  let previous = 0
  let targetX = 0
  let targetY = -0.18
  const draw = () => renderer.render(scene, camera)
  const resize = () => {
    const width = Math.max(host.clientWidth, 1)
    const height = Math.max(host.clientHeight, 1)
    renderer.setSize(width, height)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    if (!lost) draw()
  }
  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(host)
  resize()
  const tick = (time: number) => {
    if (!enabled || lost) return
    frame = requestAnimationFrame(tick)
    if (time - previous < 1000 / 30) return
    elapsed += Math.min((time - previous) / 1000, 0.05)
    previous = time
    robot.position.y = Math.sin(elapsed * 1.1) * 0.065
    robot.rotation.y += (targetY - robot.rotation.y) * 0.06
    robot.rotation.x += (targetX - robot.rotation.x) * 0.06
    ring.rotation.z = 0.15 + Math.sin(elapsed * 0.25) * 0.12
    draw()
  }
  const setMotion = (value: boolean) => {
    if (enabled === value || lost) return
    enabled = value
    cancelAnimationFrame(frame)
    if (value) {
      previous = performance.now()
      frame = requestAnimationFrame(tick)
    } else {
      targetX = 0
      targetY = -0.18
    }
  }
  const point = (event: PointerEvent) => {
    if (!enabled || event.pointerType !== 'mouse') return
    const rect = host.getBoundingClientRect()
    targetY = THREE.MathUtils.clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5) * 0.5
    targetX =
      THREE.MathUtils.clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5) * 0.18
  }
  const leave = () => {
    targetX = 0
    targetY = -0.18
  }
  const contextLost = (event: Event) => {
    event.preventDefault()
    lost = true
    cancelAnimationFrame(frame)
    onContextLost()
  }
  host.addEventListener('pointermove', point)
  host.addEventListener('pointerleave', leave)
  renderer.domElement.addEventListener('webglcontextlost', contextLost)
  return {
    setMotion,
    dispose() {
      enabled = false
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      host.removeEventListener('pointermove', point)
      host.removeEventListener('pointerleave', leave)
      renderer.domElement.removeEventListener('webglcontextlost', contextLost)
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) object.geometry.dispose()
      })
      for (const material of [shell, dark, joints, glow, violet]) material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
