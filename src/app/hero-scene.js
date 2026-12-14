'use client'

import { useEffect, useRef } from 'react'

// A small 3D scene behind the hero: a gradient torus knot with a wireframe shell,
// two orbit rings and a field of particles. It follows the cursor, pauses when it
// is off screen, and is skipped (or drawn once) for reduced motion or no WebGL.
export default function HeroScene() {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.matchMedia('(max-width: 760px)').matches
    let disposed = false
    let cleanup = () => {}

    import('three').then((THREE) => {
      if (disposed) return

      let renderer
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
      } catch {
        return // No WebGL: the page simply has no 3D scene.
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2))
      renderer.setClearColor(0x000000, 0)
      host.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
      camera.position.z = 7.5

      scene.add(new THREE.AmbientLight(0xffffff, 1.1))
      const cyan = new THREE.PointLight(0x22d3ee, 160, 0, 2)
      cyan.position.set(4, 3, 5)
      const pink = new THREE.PointLight(0xe879f9, 140, 0, 2)
      pink.position.set(-4, -2, 4)
      scene.add(cyan, pink)

      const group = new THREE.Group()
      scene.add(group)

      // Torus knot, coloured along its length with the site gradient.
      const knotGeometry = new THREE.TorusKnotGeometry(1.0, 0.3, 220, 28)
      const stops = [new THREE.Color(0x22d3ee), new THREE.Color(0x818cf8), new THREE.Color(0xe879f9)]
      const position = knotGeometry.attributes.position
      const colors = new Float32Array(position.count * 3)
      const mix = new THREE.Color()
      for (let i = 0; i < position.count; i++) {
        const t = (Math.atan2(position.getY(i), position.getX(i)) / Math.PI + 1) / 2
        const scaled = t * (stops.length - 1)
        const from = Math.min(Math.floor(scaled), stops.length - 2)
        mix.copy(stops[from]).lerp(stops[from + 1], scaled - from)
        colors.set([mix.r, mix.g, mix.b], i * 3)
      }
      knotGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
      const knot = new THREE.Mesh(
        knotGeometry,
        new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.1, roughness: 0.4, emissive: 0x2a2f6b, emissiveIntensity: 0.55 }),
      )
      const shell = new THREE.Mesh(
        new THREE.TorusKnotGeometry(1.0, 0.3, 90, 14),
        new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.12 }),
      )
      shell.scale.setScalar(1.18)
      group.add(knot, shell)

      const ringMaterial = (color) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.4 })
      const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.012, 8, 160), ringMaterial(0x22d3ee))
      const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.012, 8, 160), ringMaterial(0xe879f9))
      ringA.rotation.x = Math.PI / 2.4
      ringB.rotation.set(Math.PI / 3, Math.PI / 5, 0)
      group.add(ringA, ringB)

      // Particle field.
      const count = small ? 220 : 520
      const spread = new Float32Array(count * 3)
      for (let i = 0; i < count; i++) {
        const radius = 3.2 + Math.random() * 4.5
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        spread.set(
          [radius * Math.sin(phi) * Math.cos(theta), radius * Math.sin(phi) * Math.sin(theta), radius * Math.cos(phi)],
          i * 3,
        )
      }
      const particleGeometry = new THREE.BufferGeometry()
      particleGeometry.setAttribute('position', new THREE.BufferAttribute(spread, 3))
      const particles = new THREE.Points(
        particleGeometry,
        new THREE.PointsMaterial({ color: 0xa5b4fc, size: 0.035, transparent: true, opacity: 0.75, depthWrite: false }),
      )
      scene.add(particles)

      const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
      const onPointer = (event) => {
        pointer.tx = (event.clientX / window.innerWidth) * 2 - 1
        pointer.ty = (event.clientY / window.innerHeight) * 2 - 1
      }

      const resize = () => {
        const { width, height } = host.getBoundingClientRect()
        if (!width || !height) return
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
      }

      let frame = 0
      let last = performance.now()
      let visible = true
      const render = () => renderer.render(scene, camera)

      const tick = (now) => {
        frame = 0
        const dt = Math.min((now - last) / 1000, 0.05)
        last = now
        pointer.x += (pointer.tx - pointer.x) * 0.06
        pointer.y += (pointer.ty - pointer.y) * 0.06

        group.rotation.y += dt * 0.28
        group.rotation.x += dt * 0.12
        group.position.x = pointer.x * 0.5
        group.position.y = -pointer.y * 0.35
        ringA.rotation.z += dt * 0.35
        ringB.rotation.z -= dt * 0.25
        particles.rotation.y -= dt * 0.03
        particles.rotation.x = pointer.y * 0.12
        render()
        schedule()
      }
      const schedule = () => {
        if (!frame && visible && !document.hidden && !reduced) frame = requestAnimationFrame(tick)
      }

      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        if (visible) {
          last = performance.now()
          schedule()
        }
      })
      const resizeObserver = new ResizeObserver(() => {
        resize()
        render()
      })
      const onVisibility = () => {
        last = performance.now()
        schedule()
      }

      resize()
      group.rotation.set(0.5, 0.6, 0)
      render()
      observer.observe(host)
      resizeObserver.observe(host)
      document.addEventListener('visibilitychange', onVisibility)
      if (!reduced) window.addEventListener('pointermove', onPointer, { passive: true })
      schedule()

      cleanup = () => {
        cancelAnimationFrame(frame)
        observer.disconnect()
        resizeObserver.disconnect()
        document.removeEventListener('visibilitychange', onVisibility)
        window.removeEventListener('pointermove', onPointer)
        scene.traverse((object) => {
          object.geometry?.dispose()
          object.material?.dispose()
        })
        renderer.dispose()
        renderer.domElement.remove()
      }
    })

    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  return <div className="hero-scene" ref={hostRef} aria-hidden="true" />
}
