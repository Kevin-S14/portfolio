import { useEffect, useRef } from 'react'
import * as THREE from '../vendor/three.module.js'

export default function HeroScene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.set(0, 0, 7)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    const cyan = new THREE.Color('#00d4ff')
    const orange = new THREE.Color('#ff6b2b')
    const purple = new THREE.Color('#a855f7')

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.1, 0.28, 160, 24),
      new THREE.MeshStandardMaterial({
        color: cyan,
        roughness: 0.25,
        metalness: 0.75,
        emissive: '#003544',
        emissiveIntensity: 0.45,
      })
    )
    group.add(knot)

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.75, 1),
      new THREE.MeshStandardMaterial({
        color: orange,
        roughness: 0.35,
        metalness: 0.5,
        wireframe: true,
        emissive: '#421606',
        emissiveIntensity: 0.5,
      })
    )
    core.position.set(1.85, -0.65, -0.9)
    group.add(core)

    const particleCount = 520
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.2 + Math.random() * 3.4
      const angle = Math.random() * Math.PI * 2
      const height = (Math.random() - 0.5) * 4
      positions[i * 3] = Math.cos(angle) * radius
      positions[i * 3 + 1] = height
      positions[i * 3 + 2] = Math.sin(angle) * radius

      const color = i % 3 === 0 ? cyan : i % 3 === 1 ? orange : purple
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }

    const particlesGeometry = new THREE.BufferGeometry()
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const particles = new THREE.Points(
      particlesGeometry,
      new THREE.PointsMaterial({
        size: 0.035,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
      })
    )
    scene.add(particles)

    scene.add(new THREE.AmbientLight(0xffffff, 0.8))

    const keyLight = new THREE.PointLight(0x00d4ff, 18, 12)
    keyLight.position.set(-3, 3, 4)
    scene.add(keyLight)

    const warmLight = new THREE.PointLight(0xff6b2b, 14, 10)
    warmLight.position.set(4, -2, 3)
    scene.add(warmLight)

    const pointer = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }

    const resize = () => {
      const width = mount.clientWidth || window.innerWidth
      const height = mount.clientHeight || window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    const onPointerMove = (event) => {
      const rect = mount.getBoundingClientRect()
      target.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      target.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }

    let frameId
    const clock = new THREE.Clock()
    const animate = () => {
      const elapsed = clock.getElapsedTime()
      pointer.x += (target.x - pointer.x) * 0.055
      pointer.y += (target.y - pointer.y) * 0.055

      group.rotation.x = pointer.y * 0.28 + Math.sin(elapsed * 0.45) * 0.08
      group.rotation.y = elapsed * 0.22 + pointer.x * 0.38
      knot.rotation.z = elapsed * 0.18
      core.rotation.x = elapsed * 0.55
      core.rotation.y = elapsed * 0.35
      particles.rotation.y = elapsed * 0.035
      particles.rotation.x = pointer.y * 0.08

      renderer.render(scene, camera)
      frameId = requestAnimationFrame(animate)
    }

    resize()
    animate()
    window.addEventListener('resize', resize)
    mount.addEventListener('pointermove', onPointerMove)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
      mount.removeEventListener('pointermove', onPointerMove)
      mount.removeChild(renderer.domElement)
      knot.geometry.dispose()
      knot.material.dispose()
      core.geometry.dispose()
      core.material.dispose()
      particlesGeometry.dispose()
      particles.material.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div className="hero-scene" ref={mountRef} aria-hidden="true">
      <div className="hero-scene-label">
        <span>React</span>
        <span>AI Ops</span>
        <span>Terminal UI</span>
      </div>
    </div>
  )
}
