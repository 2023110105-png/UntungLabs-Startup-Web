import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 3000;

const vertexShader = `
  uniform float u_time;
  uniform float u_scroll;
  uniform vec2 u_mouse;
  uniform vec2 u_resolution;

  attribute vec3 aInstanceOffset;
  attribute float aInstanceScale;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying vec2 vQuadCoords;

  const float PI = 3.14159265359;
  const float TAU = 6.28318530718;

  vec2 logarithmic_spiral(float t, float a, float b) {
    float r = a * exp(b * t);
    float angle = t;
    return vec2(r * cos(angle), r * sin(angle));
  }

  vec3 spiral_sphere(float t, float radius, float coils, float revolutions) {
    float t_remapped = t * 2.0 - 1.0;
    float angle = t_remapped * revolutions * PI - revolutions * PI / 2.0;
    float r = radius * exp(-t * coils);
    return vec3(r * cos(angle), r * sin(angle), t_remapped * radius);
  }

  void main() {
    float idx = float(gl_InstanceID);
    float t = idx / 3000.0;

    vec3 spiralPos = spiral_sphere(t, 3.0, 2.0, 3.0);

    float rotAngle = u_scroll * 0.5 + u_time * 0.1;
    float cosR = cos(rotAngle);
    float sinR = sin(rotAngle);
    mat2 rot = mat2(cosR, -sinR, sinR, cosR);

    spiralPos.xz = rot * spiralPos.xz;
    spiralPos.yz = rot * spiralPos.yz;

    vec3 pos = spiralPos + aInstanceOffset;
    pos.xy += u_mouse * 10.0;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

    vec2 quad = position.xy;
    float scale = 0.5 * aInstanceScale;
    mat3 billboard = mat3(
      1.0, 0.0, 0.0,
      0.0, 1.0, 0.0,
      0.0, 0.0, 1.0
    );

    mvPosition.xyz += billboard * vec3(quad * scale, 0.0);

    gl_Position = projectionMatrix * mvPosition;

    vColor = aColor;
    vQuadCoords = quad;
  }
`;

const fragmentShader = `
  precision highp float;

  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  uniform vec3 u_color;
  uniform vec3 u_lineColor;
  uniform vec3 u_bgColor;
  uniform float u_particleAlpha;
  uniform float u_lineAlpha;
  uniform float u_lineCount;
  uniform float u_lineRadius;
  uniform float u_mouseRadius;
  uniform float u_mouseStrength;
  uniform float u_pulseSpeed;
  uniform float u_colorSpeed;

  varying vec3 vColor;
  varying vec2 vQuadCoords;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    float dist = length(vQuadCoords);
    if (dist > 0.5) discard;

    float circle = 1.0 - smoothstep(0.3, 0.5, dist);

    float beat = sin(u_time * u_pulseSpeed) * 0.5 + 0.5;
    float secondaryBeat = sin(u_time * u_colorSpeed * 2.0) * 0.5 + 0.5;

    float n = noise(vQuadCoords * 5.0 + u_time * 0.1);

    vec3 particleColor = mix(u_color, u_lineColor, n * secondaryBeat);
    vec3 lineColor = mix(u_lineColor, u_color, n);

    vec3 finalColor = mix(particleColor, lineColor, beat * 0.3);

    float alpha = circle * u_particleAlpha;

    gl_FragColor = vec4(finalColor * vColor, alpha);
  }
`;

function Particles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const uniforms = useRef({
    u_time: { value: 0 },
    u_scroll: { value: 0 },
    u_mouse: { value: new THREE.Vector2(0, 0) },
    u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    u_color: { value: new THREE.Color('#7c3aed') },
    u_lineColor: { value: new THREE.Color('#c026d3') },
    u_bgColor: { value: new THREE.Color('#0a0a0f') },
    u_particleAlpha: { value: 0.8 },
    u_lineAlpha: { value: 0.3 },
    u_lineCount: { value: 3.0 },
    u_lineRadius: { value: 40.0 },
    u_mouseRadius: { value: 100.0 },
    u_mouseStrength: { value: 0.3 },
    u_pulseSpeed: { value: 1.5 },
    u_colorSpeed: { value: 0.3 },
  });

  const [, offsets, scales, colors] = useMemo(() => {
    const posArray = new Float32Array(PARTICLE_COUNT * 3);
    const offsetArray = new Float32Array(PARTICLE_COUNT * 3);
    const scaleArray = new Float32Array(PARTICLE_COUNT);
    const colorArray = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      offsetArray[i3] = (Math.random() - 0.5) * 4;
      offsetArray[i3 + 1] = (Math.random() - 0.5) * 4;
      offsetArray[i3 + 2] = (Math.random() - 0.5) * 4;
      scaleArray[i] = 0.5 + Math.random() * 1.5;

      const t = i / PARTICLE_COUNT;
      colorArray[i3] = 0.5 + t * 0.5;
      colorArray[i3 + 1] = 0.3 + t * 0.3;
      colorArray[i3 + 2] = 1.0;
    }

    return [posArray, offsetArray, scaleArray, colorArray];
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      uniforms.current.u_scroll.value = window.scrollY * 0.001;
    };
    const handleMouseMove = (e: MouseEvent) => {
      uniforms.current.u_mouse.value.set(
        (e.clientX - window.innerWidth / 2) / window.innerWidth,
        -(e.clientY - window.innerHeight / 2) / window.innerHeight
      );
    };
    const handleResize = () => {
      uniforms.current.u_resolution.value.set(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useFrame((_, delta) => {
    uniforms.current.u_time.value += delta * 0.5;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms.current}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
      <instancedBufferAttribute attach="attributes-aInstanceOffset" args={[offsets, 3]} />
      <instancedBufferAttribute attach="attributes-aInstanceScale" args={[scales, 1]} />
      <instancedBufferAttribute attach="attributes-aColor" args={[colors, 3]} />
    </instancedMesh>
  );
}

export default function ParticleCanvas() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        style={{ width: '100%', height: '100%' }}
      >
        <Particles />
      </Canvas>
    </div>
  );
}
