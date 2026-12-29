import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Generates an octagonal 2D shape with chamfered corners,
 * matching the luxury emerald velvet ring box aesthetic.
 */
function createOctagonShape(radius, chamfer = 0.34) {
  const s = new THREE.Shape()
  const r = radius
  const c = radius * (1 - chamfer)
  s.moveTo(-c, -r)
  s.lineTo(c, -r)
  s.lineTo(r, -c)
  s.lineTo(r, c)
  s.lineTo(c, r)
  s.lineTo(-c, r)
  s.lineTo(-r, c)
  s.lineTo(-r, -c)
  s.closePath()
  return s
}

/**
 * Creates a procedural velvet micro-fiber bump texture so the box
 * feels tactile and plush under warm spotlighting.
 */
function createVelvetBumpTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 14000; i += 1) {
    const x = Math.random() * 256
    const y = Math.random() * 256
    const v = 105 + Math.floor(Math.random() * 48)
    ctx.fillStyle = `rgb(${v},${v},${v})`
    ctx.fillRect(x, y, 1.5, 1.5)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 3)
  return tex
}

/**
 * Creates a ridged champagne-gold trim texture reminiscent of
 * luxury hand-milled jewelry box bezels.
 */
function createGoldTrimTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  for (let x = 0; x < 128; x += 4) {
    const grad = ctx.createLinearGradient(x, 0, x + 4, 0)
    grad.addColorStop(0, '#a67f1c')
    grad.addColorStop(0.5, '#f6e6aa')
    grad.addColorStop(1, '#9c7516')
    ctx.fillStyle = grad
    ctx.fillRect(x, 0, 4, 128)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(6, 1)
  return tex
}

/**
 * Soft 4-point starlight sparkle sprite texture for diamond glints.
 */
function createSparkleTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  const cx = 64
  const cy = 64

  const rad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 52)
  rad.addColorStop(0, 'rgba(255,255,255,1)')
  rad.addColorStop(0.18, 'rgba(255,248,214,0.92)')
  rad.addColorStop(0.48, 'rgba(212,175,55,0.28)')
  rad.addColorStop(1, 'rgba(212,175,55,0)')
  ctx.fillStyle = rad
  ctx.fillRect(0, 0, 128, 128)

  ctx.fillStyle = 'rgba(255,255,255,0.95)'
  ctx.beginPath()
  ctx.moveTo(cx, 6)
  ctx.lineTo(cx + 5, cy - 5)
  ctx.lineTo(122, cy)
  ctx.lineTo(cx + 5, cy + 5)
  ctx.lineTo(cx, 122)
  ctx.lineTo(cx - 5, cy + 5)
  ctx.lineTo(6, cy)
  ctx.lineTo(cx - 5, cy - 5)
  ctx.closePath()
  ctx.fill()

  return new THREE.CanvasTexture(canvas)
}

/**
 * Lightweight procedural equirectangular studio reflection map so gold
 * edges and diamond facets catch warm chandelier-style highlights.
 */
function createStudioEnvMap(renderer) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  const bg = ctx.createLinearGradient(0, 0, 0, 256)
  bg.addColorStop(0, '#3a4a3f')
  bg.addColorStop(0.45, '#183d32')
  bg.addColorStop(1, '#0b1e18')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 512, 256)

  const lights = [
    { x: 110, y: 48, r: 62, c: 'rgba(255,246,214,0.95)' },
    { x: 265, y: 34, r: 78, c: 'rgba(255,255,255,0.95)' },
    { x: 410, y: 66, r: 58, c: 'rgba(243,220,148,0.88)' },
    { x: 185, y: 120, r: 44, c: 'rgba(255,242,196,0.52)' },
    { x: 350, y: 138, r: 38, c: 'rgba(255,244,210,0.45)' },
  ]
  for (const l of lights) {
    const g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r)
    g.addColorStop(0, l.c)
    g.addColorStop(1, 'rgba(255,246,214,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2)
    ctx.fill()
  }

  const eqTex = new THREE.CanvasTexture(canvas)
  eqTex.mapping = THREE.EquirectangularReflectionMapping
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromEquirectangular(eqTex).texture
  eqTex.dispose()
  pmrem.dispose()
  return env
}

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp01 = (v) => Math.max(0, Math.min(1, v))

/**
 * Realistic Three.js octagonal dark-forest-green velvet engagement ring box
 * with ridged champagne-gold trim, ivory interior lining, hinged lid,
 * and a rising halo diamond engagement ring.
 */
export default function RingBox({ isOpening = false, onOpenTrigger, onRevealComplete }) {
  const containerRef = useRef(null)
  const stateRef = useRef({
    opening: false,
    progress: 0,
    completed: false,
    onRevealComplete,
  })

  useEffect(() => {
    stateRef.current.onRevealComplete = onRevealComplete
  }, [onRevealComplete])

  useEffect(() => {
    if (isOpening && !stateRef.current.opening) {
      stateRef.current.opening = true
      stateRef.current.progress = 0
      stateRef.current.completed = false
    }
    if (!isOpening) {
      stateRef.current.opening = false
      stateRef.current.progress = 0
      stateRef.current.completed = false
    }
  }, [isOpening])

  useEffect(() => {
    const mount = containerRef.current
    if (!mount) return

    const width = mount.clientWidth || window.innerWidth
    const height = mount.clientHeight || window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100)

    const updateCameraForViewport = (w, h) => {
      const aspect = w / h
      camera.aspect = aspect
      const isMobile = aspect < 0.85
      camera.position.set(0, isMobile ? 2.55 : 2.35, isMobile ? 10.2 : 8.6)
      camera.lookAt(0, 0.08, 0)
      camera.updateProjectionMatrix()
    }
    updateCameraForViewport(width, height)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.24
    mount.appendChild(renderer.domElement)

    const envMap = createStudioEnvMap(renderer)
    scene.environment = envMap

    // Procedural materials matching uploaded image #1
    const velvetBump = createVelvetBumpTexture()
    const goldTrimTex = createGoldTrimTexture()
    const sparkleTex = createSparkleTexture()

    const velvetMat = new THREE.MeshPhysicalMaterial({
      color: 0x164234, // rich deep emerald velvet matching reference #1
      roughness: 0.9,
      metalness: 0.04,
      sheen: 0.95,
      sheenRoughness: 0.62,
      sheenColor: new THREE.Color(0x2e755e),
      bumpMap: velvetBump,
      bumpScale: 0.018,
    })

    const velvetDarkMat = new THREE.MeshPhysicalMaterial({
      color: 0x0e2d24,
      roughness: 0.92,
      metalness: 0.03,
      sheen: 0.88,
      sheenRoughness: 0.68,
      sheenColor: new THREE.Color(0x25624e),
      bumpMap: velvetBump,
      bumpScale: 0.02,
    })

    const ivoryLiningMat = new THREE.MeshStandardMaterial({
      color: 0xf7efe0,
      roughness: 0.72,
      metalness: 0.04,
    })

    const goldTrimMat = new THREE.MeshPhysicalMaterial({
      color: 0xdfc16a,
      metalness: 0.92,
      roughness: 0.28,
      bumpMap: goldTrimTex,
      bumpScale: 0.025,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
    })

    const polishedGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6c86e,
      metalness: 0.98,
      roughness: 0.12,
      clearcoat: 0.7,
      clearcoatRoughness: 0.08,
    })

    const diamondMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.12,
      roughness: 0.03,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      reflectivity: 1.0,
      envMapIntensity: 2.8,
      emissive: new THREE.Color(0x2a261c),
      emissiveIntensity: 0.28,
    })

    // Boutique jewelry lighting
    const ambient = new THREE.AmbientLight(0xd9e6de, 0.78)
    scene.add(ambient)

    const keyLight = new THREE.SpotLight(0xfff1cf, 44, 24, Math.PI / 4.2, 0.55, 1.3)
    keyLight.position.set(3.2, 6.2, 4.8)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.radius = 4
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(0xf3dc92, 1.65)
    rimLight.position.set(-4.2, 3.8, -3.5)
    scene.add(rimLight)

    const fillLight = new THREE.DirectionalLight(0xfff8eb, 0.95)
    fillLight.position.set(0, 1.8, 5.5)
    scene.add(fillLight)

    const ringGlowLight = new THREE.PointLight(0xffeeb3, 0, 5.5, 1.8)
    ringGlowLight.position.set(0, 0.9, 0.6)
    scene.add(ringGlowLight)

    // Root assembly — scaled down delicately like a fine jewel centerpiece
    const boxGroup = new THREE.Group()
    boxGroup.position.y = -0.22
    boxGroup.rotation.set(0.16, -0.34, 0)
    boxGroup.scale.setScalar(0.68)
    scene.add(boxGroup)

    // Contact shadow plane underneath box
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 12),
      new THREE.ShadowMaterial({ opacity: 0.34 })
    )
    shadowPlane.rotation.x = -Math.PI / 2
    shadowPlane.position.y = -0.74
    shadowPlane.receiveShadow = true
    scene.add(shadowPlane)

    // Box dimensions
    const R = 1.48
    const baseHeight = 0.72
    const lidHeight = 0.68

    // 1. Octagonal velvet base
    const baseGeo = new THREE.ExtrudeGeometry(createOctagonShape(R, 0.32), {
      depth: baseHeight,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.09,
      bevelThickness: 0.08,
    })
    baseGeo.rotateX(-Math.PI / 2)
    baseGeo.center()
    const baseMesh = new THREE.Mesh(baseGeo, velvetMat)
    baseMesh.position.y = -0.32
    baseMesh.castShadow = true
    baseMesh.receiveShadow = true
    boxGroup.add(baseMesh)

    // 2. Ridged champagne-gold trim frame on base upper rim
    const trimShape = createOctagonShape(R * 0.99, 0.32)
    const trimHole = createOctagonShape(R * 0.86, 0.32)
    trimShape.holes.push(trimHole)
    const baseTrimGeo = new THREE.ExtrudeGeometry(trimShape, {
      depth: 0.075,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.024,
      bevelThickness: 0.02,
    })
    baseTrimGeo.rotateX(-Math.PI / 2)
    baseTrimGeo.center()
    const baseTrimMesh = new THREE.Mesh(baseTrimGeo, goldTrimMat)
    baseTrimMesh.position.y = 0.1
    boxGroup.add(baseTrimMesh)

    // 3. Soft ivory interior inlay rim
    const inlayShape = createOctagonShape(R * 0.85, 0.32)
    const inlayGeo = new THREE.ExtrudeGeometry(inlayShape, {
      depth: 0.04,
      bevelEnabled: false,
    })
    inlayGeo.rotateX(-Math.PI / 2)
    inlayGeo.center()
    const inlayMesh = new THREE.Mesh(inlayGeo, ivoryLiningMat)
    inlayMesh.position.y = 0.075
    boxGroup.add(inlayMesh)

    // 4. Plush deep velvet ring cushions with center slot
    const cushionGeo = new THREE.BoxGeometry(1.86, 0.28, 0.72)
    const cushionFront = new THREE.Mesh(cushionGeo, velvetDarkMat)
    cushionFront.position.set(0, 0.13, 0.42)
    cushionFront.receiveShadow = true
    const cushionBack = new THREE.Mesh(cushionGeo, velvetDarkMat)
    cushionBack.position.set(0, 0.13, -0.42)
    cushionBack.receiveShadow = true
    boxGroup.add(cushionFront, cushionBack)

    // Front subtle gold clasp button
    const claspMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.07, 24),
      polishedGoldMat
    )
    claspMesh.rotation.x = Math.PI / 2
    claspMesh.position.set(0, -0.1, R + 0.095)
    boxGroup.add(claspMesh)

    // 5. Hinged octagonal velvet lid
    const hingeGroup = new THREE.Group()
    hingeGroup.position.set(0, 0.15, -R + 0.06)
    boxGroup.add(hingeGroup)

    const lidBody = new THREE.Group()
    lidBody.position.set(0, lidHeight * 0.5 + 0.04, R - 0.06)
    hingeGroup.add(lidBody)

    const lidGeo = new THREE.ExtrudeGeometry(createOctagonShape(R, 0.32), {
      depth: lidHeight,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.09,
      bevelThickness: 0.08,
    })
    lidGeo.rotateX(-Math.PI / 2)
    lidGeo.center()
    const lidMesh = new THREE.Mesh(lidGeo, velvetMat)
    lidMesh.castShadow = true
    lidMesh.receiveShadow = true
    lidBody.add(lidMesh)

    // Ridged champagne-gold trim on lid lip
    const lidTrimMesh = new THREE.Mesh(baseTrimGeo, goldTrimMat)
    lidTrimMesh.position.y = -lidHeight * 0.5 + 0.01
    lidBody.add(lidTrimMesh)

    // Soft ivory/cream silk ceiling pad inside the lid
    const lidPadMesh = new THREE.Mesh(inlayGeo, ivoryLiningMat)
    lidPadMesh.scale.set(0.95, 1, 0.95)
    lidPadMesh.position.y = -lidHeight * 0.5 + 0.06
    lidBody.add(lidPadMesh)

    // Subtle gold K&D emblem plaque on inside lid
    const emblemRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.012, 12, 40),
      polishedGoldMat
    )
    emblemRing.rotation.x = Math.PI / 2
    emblemRing.position.y = -lidHeight * 0.5 + 0.09
    lidBody.add(emblemRing)

    // 6. Dazzling Halo Diamond Engagement Ring matching reference #1
    const ringGroup = new THREE.Group()
    ringGroup.position.set(0, 0.32, 0)
    ringGroup.rotation.set(-0.22, 0.3, 0)
    boxGroup.add(ringGroup)

    // Polished champagne-gold shank band
    const bandMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.052, 24, 64),
      polishedGoldMat
    )
    bandMesh.castShadow = true
    ringGroup.add(bandMesh)

    // Crown basket & prongs
    const crownGroup = new THREE.Group()
    crownGroup.position.set(0, 0.52, 0)
    ringGroup.add(crownGroup)

    const basket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.12, 0.16, 12),
      polishedGoldMat
    )
    basket.position.y = -0.06
    crownGroup.add(basket)

    // Center oval brilliant-cut diamond
    const centerDiamond = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.21, 1),
      diamondMat
    )
    centerDiamond.scale.set(0.95, 0.72, 1.24)
    centerDiamond.position.y = 0.08
    crownGroup.add(centerDiamond)

    // Floral halo of 12 melee diamonds surrounding center oval stone
    const haloCount = 12
    const meleeGeo = new THREE.OctahedronGeometry(0.066, 0)
    for (let i = 0; i < haloCount; i += 1) {
      const angle = (i / haloCount) * Math.PI * 2
      const melee = new THREE.Mesh(meleeGeo, diamondMat)
      melee.position.set(
        Math.cos(angle) * 0.255,
        0.04,
        Math.sin(angle) * 0.315
      )
      crownGroup.add(melee)
    }

    // Diamond starlight sparkle sprites
    const sparkleSprites = []
    const sparkleOffsets = [
      [0.08, 0.22, 0.16, 0.38],
      [-0.18, 0.14, 0.22, 0.28],
      [0.22, 0.08, -0.15, 0.24],
      [-0.08, 0.3, -0.12, 0.26],
    ]
    sparkleOffsets.forEach(([x, y, z, scale]) => {
      const mat = new THREE.SpriteMaterial({
        map: sparkleTex,
        color: 0xfff8dc,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const sp = new THREE.Sprite(mat)
      sp.position.set(x, y, z)
      sp.scale.set(scale, scale, 1)
      crownGroup.add(sp)
      sparkleSprites.push(sp)
    })

    // 7. Ambient 3D floating champagne-gold dust particles around box
    const particleCount = 120
    const pPositions = new Float32Array(particleCount * 3)
    const pBaseY = new Float32Array(particleCount)
    for (let i = 0; i < particleCount; i += 1) {
      pPositions[i * 3] = (Math.random() - 0.5) * 9.5
      pPositions[i * 3 + 1] = (Math.random() - 0.3) * 5.6
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 5.5
      pBaseY[i] = pPositions[i * 3 + 1]
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3))
    const pMat = new THREE.PointsMaterial({
      map: sparkleTex,
      color: 0xf6e4a2,
      size: 0.14,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const dustPoints = new THREE.Points(pGeo, pMat)
    scene.add(dustPoints)

    // Animation loop
    let rafId = null
    const clock = new THREE.Clock()

    const animate = () => {
      rafId = window.requestAnimationFrame(animate)
      const delta = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.elapsedTime
      const s = stateRef.current

      // Gentle ambient gold dust float
      const posAttr = pGeo.attributes.position
      const driftBoost = s.opening ? 2.4 : 1.0
      for (let i = 0; i < particleCount; i += 1) {
        const y = pBaseY[i] + Math.sin(elapsed * 0.55 * driftBoost + i * 0.7) * 0.24
        posAttr.setY(i, y)
      }
      posAttr.needsUpdate = true
      dustPoints.rotation.y = elapsed * (s.opening ? 0.08 : 0.025)

      if (!s.opening) {
        // Serene luxury showcase breathing motion
        boxGroup.rotation.y = -0.34 + Math.sin(elapsed * 0.55) * 0.15
        boxGroup.rotation.x = 0.18 + Math.sin(elapsed * 0.42) * 0.03
        boxGroup.position.y = -0.22 + Math.sin(elapsed * 0.75) * 0.038
        boxGroup.position.z = 0
        hingeGroup.rotation.x = 0
        ringGroup.position.set(0, 0.22, 0)
        ringGroup.scale.setScalar(1)
        ringGlowLight.intensity = 0
        sparkleSprites.forEach((sp) => {
          sp.material.opacity = 0
        })
      } else {
        // Choreographed ~4.3s opening reveal timeline
        s.progress = Math.min(1, s.progress + delta / 4.3)
        const p = s.progress

        // Step 1: Brighten boutique spotlight
        const lightP = easeOutCubic(clamp01(p / 0.3))
        keyLight.intensity = 44 + lightP * 26
        renderer.toneMappingExposure = 1.24 + lightP * 0.22

        // Step 3: Box smoothly moves forward & faces visitor
        const moveP = easeInOutCubic(clamp01(p / 0.36))
        boxGroup.position.z = moveP * 0.85
        boxGroup.position.y = -0.22 + moveP * 0.06
        boxGroup.rotation.y = THREE.MathUtils.lerp(-0.34, 0, moveP)
        boxGroup.rotation.x = THREE.MathUtils.lerp(0.18, 0.24, moveP)

        // Step 4: Realistic hinged lid rotation backward to -108°
        const lidP = easeInOutCubic(clamp01((p - 0.14) / 0.38))
        hingeGroup.rotation.x = -lidP * 1.9

        // Steps 5–6: Diamond engagement ring rises majestically out of velvet cushion
        const riseP = easeOutCubic(clamp01((p - 0.36) / 0.42))
        const forwardP = easeInOutCubic(clamp01((p - 0.68) / 0.3))
        ringGroup.position.y = 0.22 + riseP * 1.22 + forwardP * 0.16
        ringGroup.position.z = forwardP * 1.55
        ringGroup.rotation.y = 0.3 + riseP * Math.PI * 1.35 + elapsed * 0.35
        ringGroup.rotation.x = THREE.MathUtils.lerp(-0.22, -0.06, riseP)
        const rScale = 1 + riseP * 0.2 + forwardP * 0.46
        ringGroup.scale.setScalar(rScale)

        // Steps 7–8: Warm golden aura & twinkling diamond starlight glints
        const glowP = easeOutCubic(clamp01((p - 0.42) / 0.32))
        ringGlowLight.intensity = glowP * 18
        ringGlowLight.position.set(0, ringGroup.position.y + 0.15, ringGroup.position.z + 0.6)

        sparkleSprites.forEach((sp, i) => {
          const twinkle = 0.5 + 0.5 * Math.sin(elapsed * 9.5 + i * 2.1)
          sp.material.opacity = glowP * (0.42 + twinkle * 0.58)
          const baseScale = i === 0 ? 0.55 : 0.36
          sp.scale.setScalar(baseScale * (0.85 + twinkle * 0.45))
        })

        // Trigger smooth handoff into the inside invitation
        if (p >= 0.96 && !s.completed) {
          s.completed = true
          if (s.onRevealComplete) s.onRevealComplete()
        }
      }

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      if (!mount) return
      const nw = mount.clientWidth || window.innerWidth
      const nh = mount.clientHeight || window.innerHeight
      updateCameraForViewport(nw, nh)
      renderer.setSize(nw, nh)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      if (rafId) window.cancelAnimationFrame(rafId)
      renderer.dispose()
      velvetBump.dispose()
      goldTrimTex.dispose()
      sparkleTex.dispose()
      envMap.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={`ring-box-stage ${isOpening ? 'is-animating' : ''}`}
      onClick={() => {
        if (!isOpening && onOpenTrigger) onOpenTrigger()
      }}
      role="button"
      tabIndex={0}
      aria-label="Tap to open the K&D Moments luxury engagement ring box"
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !isOpening && onOpenTrigger) {
          e.preventDefault()
          onOpenTrigger()
        }
      }}
    />
  )
}
