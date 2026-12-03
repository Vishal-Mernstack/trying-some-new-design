import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { deliveryFrame, mix } from '../../utils/deliveryMotion'
import type { RefObject } from 'react'

type Props = { progress: RefObject<number>; paused: RefObject<boolean>; onReady: (ready: boolean) => void }

export default function RobotScene({ progress, paused, onReady }: Props) {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = host.current
    if (!node) return
    const element = node
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
    } catch {
      onReady(false)
      return
    }
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.3
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.setAttribute('aria-hidden', 'true')
    element.appendChild(renderer.domElement)
    const ambient = new THREE.HemisphereLight(0xe9fff4, 0x284139, 2.1)
    scene.add(ambient)
    const key = new THREE.DirectionalLight(0xffe8ce, 3.0)
    key.position.set(-3, 5, 5)
    scene.add(key)
    const rim = new THREE.DirectionalLight(0x9bffdc, 2.6)
    rim.position.set(4, 3, -3)
    scene.add(rim)
    const fill = new THREE.DirectionalLight(0xbacbff, 0.9)
    fill.position.set(4, 2, 5)
    scene.add(fill)

    const robot = new THREE.Group()
    scene.add(robot)
    const materials = {
      shell: new THREE.MeshStandardMaterial({ color: 0xfff5df, roughness: 0.42, metalness: 0.04 }),
      mint: new THREE.MeshStandardMaterial({ color: 0x89c9b1, roughness: 0.42, metalness: 0.09 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x142d36, roughness: 0.28, metalness: 0.15 }),
      eye: new THREE.MeshStandardMaterial({ color: 0xafffec, emissive: 0x21bcb1, emissiveIntensity: 1.15, roughness: 0.35 }),
      cheek: new THREE.MeshStandardMaterial({ color: 0xffb4b7, roughness: 0.5, emissive: 0xe97072, emissiveIntensity: 0.2 }),
      paper: new THREE.MeshStandardMaterial({ color: 0xffe8ac, roughness: 0.79 }),
      gold: new THREE.MeshStandardMaterial({ color: 0xdf9255, roughness: 0.4, metalness: 0.15 }),
      line: new THREE.MeshStandardMaterial({ color: 0xc49d69, roughness: 0.8 }),
    }
    function box(parent: THREE.Object3D, w: number, h: number, d: number, radius: number, material: THREE.Material, x=0, y=0, z=0) {
      const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, radius), material)
      mesh.position.set(x, y, z); parent.add(mesh); return mesh
    }
    function sphere(parent: THREE.Object3D, radius: number, material: THREE.Material, x=0, y=0, z=0) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 20, 14), material)
      mesh.position.set(x, y, z); parent.add(mesh); return mesh
    }
    const torso = new THREE.Group()
    robot.add(torso)
    box(torso, 1.12, 0.94, 0.78, 0.23, materials.shell, 0, 1.03, 0)
    box(torso, 0.74, 0.42, 0.09, 0.14, materials.mint, 0, 0.97, 0.39)
    box(torso, 0.24, 0.075, 0.02, 0.035, materials.eye, 0, 0.99, 0.446)
    sphere(torso, 0.095, materials.gold, 0, 1.25, 0.42)
    box(torso, 0.43, 0.2, 0.46, 0.08, materials.mint, 0, 1.58, 0)

    const head = new THREE.Group()
    head.position.set(0, 1.64, 0)
    robot.add(head)
    box(head, 1.57, 1.12, 1.04, 0.29, materials.shell, 0, 0.55, 0)
    box(head, 1.30, 0.78, 0.17, 0.23, materials.dark, 0, 0.55, 0.49)
    const eyes = [-0.33, 0.33].map(x => box(head, 0.20, 0.29, 0.06, 0.096, materials.eye, x, 0.61, 0.6))
    for (const x of [-0.49, 0.49]) {
      const cheek = sphere(head, 0.105, materials.cheek, x, 0.41, 0.61)
      cheek.scale.set(1, 0.48, 0.24)
    }
    const smilePoints = Array.from({ length: 17 }, (_, i) => {
      const x = (i / 16 - 0.5) * 0.23
      return new THREE.Vector3(x, 0.40 + 3.3 * x * x, 0.605)
    })
    head.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(smilePoints), 24, 0.022, 8, false), materials.eye))
    for (const x of [-0.81, 0.81]) {
      const ear = sphere(head, 0.24, materials.mint, x, 0.55, 0)
      ear.scale.set(0.51, 1, 1)
      const inset = sphere(head, 0.133, materials.gold, x * 1.10, 0.55, 0)
      inset.scale.set(0.35, 1, 1)
    }
    box(head, 0.095, 0.26, 0.095, 0.04, materials.mint, 0, 1.21, 0)
    sphere(head, 0.12, materials.gold, 0, 1.37, 0)
    sphere(head, 0.06, materials.eye, 0, 1.39, 0.07)

    const legs = [-0.33, 0.33].map(x => {
      const leg = new THREE.Group()
      leg.position.set(x, 0.65, 0)
      robot.add(leg)
      box(leg, 0.27, 0.42, 0.28, 0.12, materials.mint, 0, -0.24, 0)
      box(leg, 0.43, 0.27, 0.64, 0.12, materials.shell, 0, -0.48, 0.12)
      box(leg, 0.38, 0.08, 0.56, 0.035, materials.dark, 0, -0.59, 0.12)
      return leg
    })
    const arms = [-1, 1].map(side => {
      const shoulder = new THREE.Vector3(side * 0.59, 1.32, 0.03)
      sphere(robot, 0.195, materials.mint, shoulder.x, shoulder.y, shoulder.z)
      const upper = box(robot, 0.25, 1, 0.25, 0.12, materials.shell)
      const lower = box(robot, 0.22, 1, 0.22, 0.10, materials.mint)
      const elbow = sphere(robot, 0.125, materials.dark)
      const hand = sphere(robot, 0.18, materials.shell)
      hand.scale.set(0.95, 0.75, 0.90)
      return { side, shoulder, upper, lower, elbow, hand }
    })
    const letter = new THREE.Group()
    robot.add(letter)
    box(letter, 0.96, 0.70, 0.065, 0.055, materials.paper)
    box(letter, 0.75, 0.025, 0.012, 0.009, materials.line, 0, 0.18, 0.04)
    box(letter, 0.61, 0.025, 0.012, 0.009, materials.line, -0.07, 0.10, 0.04)
    box(letter, 0.47, 0.025, 0.012, 0.009, materials.line, -0.14, 0.02, 0.04)
    const heartShape = new THREE.Shape()
    heartShape.moveTo(0, -0.14); heartShape.bezierCurveTo(-0.27, 0.05, -0.16, 0.23, 0, 0.10); heartShape.bezierCurveTo(0.16, 0.23, 0.27, 0.05, 0, -0.14)
    const heart = new THREE.Mesh(new THREE.ShapeGeometry(heartShape), materials.gold)
    heart.position.set(0, -0.17, 0.045); heart.scale.setScalar(0.66); letter.add(heart)

    // A soft radial contact shadow avoids expensive real-time shadow maps.
    const shadowCanvas = document.createElement('canvas')
    shadowCanvas.width = shadowCanvas.height = 128
    const context = shadowCanvas.getContext('2d')
    if (context) {
      const gradient = context.createRadialGradient(64, 64, 6, 64, 64, 64)
      gradient.addColorStop(0, 'rgba(0,0,0,.78)'); gradient.addColorStop(0.48, 'rgba(0,0,0,.33)'); gradient.addColorStop(1, 'rgba(0,0,0,0)')
      context.fillStyle = gradient; context.fillRect(0, 0, 128, 128)
    }
    const texture = new THREE.CanvasTexture(shadowCanvas)
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.2), new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }))
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.007; scene.add(shadow)

    const up = new THREE.Vector3(0, 1, 0)
    const delta = new THREE.Vector3()
    function segment(mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) {
      delta.copy(b).sub(a)
      mesh.position.copy(a).lerp(b, 0.5)
      mesh.scale.y = delta.length()
      mesh.quaternion.setFromUnitVectors(up, delta.normalize())
    }
    function resize() {
      const { clientWidth: width, clientHeight: height } = element
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      const distance = Math.max(6.3, 5.8 / Math.max(camera.aspect, 0.56))
      camera.position.set(0, 2.25, distance)
      camera.lookAt(0, 1.40, 0)
      camera.updateProjectionMatrix()
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(element)
    let frame = 0
    let running = false
    let elapsed = 0
    let last = 0
    let ready = false
    function render(now: number) {
      if (!running) return
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      if (!paused.current) elapsed += dt
      const state = deliveryFrame(progress.current)
      const walk = Math.sin(state.arrive * Math.PI * 5) * (1 - state.arrive)
      robot.position.set(mix(1.05, 0, state.arrive), 0.02 + Math.abs(walk) * 0.12 + Math.sin(elapsed * 2) * 0.017, 0)
      robot.rotation.y = mix(-0.35, 0, state.arrive) + state.handoff * 0.18
      head.rotation.z = mix(-0.08, 0.08, state.offer) + Math.sin(elapsed * 1.5) * 0.015
      head.rotation.x = -state.offer * 0.045
      legs.forEach((leg, i) => { leg.rotation.x = walk * 0.44 * (i === 0 ? 1 : -1) })
      const blink = elapsed % 4.3
      const blinkAmount = blink > 4.12 ? Math.max(0.12, 1 - Math.sin((blink - 4.12) / 0.18 * Math.PI) * 0.9) : 1
      eyes.forEach(eye => { eye.scale.y = blinkAmount })
      letter.position.set(0, mix(1.13, 1.57, state.offer) + state.handoff * 0.30, mix(0.73, 1.37, state.offer) + state.handoff * 1.48)
      letter.rotation.set(mix(-0.10, 0.035, state.offer), 0, mix(-0.055, 0, state.offer))
      letter.scale.setScalar(mix(1, 1.17, state.handoff))
      for (const arm of arms) {
        const grip = new THREE.Vector3(arm.side * 0.45, mix(1.11, 1.53, state.offer), mix(0.72, 1.32, state.offer))
        const elbowPoint = new THREE.Vector3(arm.side * mix(0.80, 0.69, state.offer), mix(0.84, 1.23, state.offer), mix(0.28, 0.59, state.offer))
        arm.hand.position.copy(grip); arm.elbow.position.copy(elbowPoint)
        segment(arm.upper, arm.shoulder, elbowPoint)
        segment(arm.lower, elbowPoint, grip)
      }
      shadow.position.x = robot.position.x; shadow.scale.setScalar(1 - Math.abs(walk) * 0.12)
      renderer.render(scene, camera)
      if (!ready) { ready = true; onReady(true) }
      frame = requestAnimationFrame(render)
    }
    function start() { if (!running) { running = true; last = 0; frame = requestAnimationFrame(render) } }
    function stop() { running = false; cancelAnimationFrame(frame) }
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) start(); else stop() }, { rootMargin: '200px' })
    observer.observe(element)
    const contextLost = (event: Event) => { event.preventDefault(); stop(); onReady(false) }
    const contextRestored = () => { ready = false; start() }
    renderer.domElement.addEventListener('webglcontextlost', contextLost)
    renderer.domElement.addEventListener('webglcontextrestored', contextRestored)
    return () => {
      stop(); observer.disconnect(); resizeObserver.disconnect()
      renderer.domElement.removeEventListener('webglcontextlost', contextLost)
      renderer.domElement.removeEventListener('webglcontextrestored', contextRestored)
      scene.traverse(object => { if (object instanceof THREE.Mesh) object.geometry.dispose() })
      Object.values(materials).forEach(material => material.dispose())
      shadow.material.dispose(); texture.dispose()
      renderer.dispose(); renderer.domElement.remove()
    }
  }, [progress, paused, onReady])
  return <div className="robot-webgl" ref={host} aria-hidden="true"/>
}
