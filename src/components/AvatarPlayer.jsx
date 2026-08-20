import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export function AvatarPlayer({ glossTokens }) {
  const canvasRef = useRef(null)
  const [currentToken, setCurrentToken] = useState('')

  useEffect(() => {
    if (!canvasRef.current) {
      return undefined
    }

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#0f172a')

    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100)
    camera.position.z = 3

    const renderer = new THREE.WebGLRenderer({ antialias: true, canvas: canvasRef.current })
    renderer.setSize(360, 280)

    const light = new THREE.DirectionalLight('#ffffff', 1)
    light.position.set(1, 1, 2)
    scene.add(light)

    const geometry = new THREE.BoxGeometry(1, 1.7, 0.6)
    const material = new THREE.MeshStandardMaterial({ color: '#60a5fa' })
    const avatar = new THREE.Mesh(geometry, material)
    scene.add(avatar)

    let frameId
    const animate = () => {
      avatar.rotation.y += 0.01
      renderer.render(scene, camera)
      frameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(frameId)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  useEffect(() => {
    if (!glossTokens.length) {
      setCurrentToken('')
      return undefined
    }

    let index = 0
    setCurrentToken(glossTokens[0])
    const interval = setInterval(() => {
      index = (index + 1) % glossTokens.length
      setCurrentToken(glossTokens[index])
    }, 850)

    return () => clearInterval(interval)
  }, [glossTokens])

  return (
    <div className="avatar-player">
      <canvas ref={canvasRef} aria-label="ASL avatar canvas" />
      <p>
        <strong>Current sign:</strong> {currentToken || 'Waiting for speech...'}
      </p>
    </div>
  )
}
