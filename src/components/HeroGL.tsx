"use client";

import { useEffect, useRef } from "react";
import type { Texture } from "three";

// WebGL layer over the hero photo: mouse parallax, a faint ripple around the pointer,
// a slow drift, and a zoom as the hero scrolls away. The <Image> underneath stays the
// LCP element and the fallback; this canvas only fades in once its texture is ready.
// ponytail: desktop + fine pointer + motion allowed only; phones keep the plain photo.

const vert = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position, 1.0); }
`;

const frag = /* glsl */ `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uImg;
uniform vec2 uMouse;   // 0..1, smoothed
uniform float uTime;
uniform float uScroll; // 0 at top, 1 when the hero has scrolled out
varying vec2 vUv;

void main() {
  // object-fit: cover with object-position 55% 45% (y flipped for GL)
  float rs = uRes.x / uRes.y;
  float ri = uImg.x / uImg.y;
  vec2 s = rs > ri ? vec2(1.0, ri / rs) : vec2(rs / ri, 1.0);
  vec2 focus = vec2(0.55, 0.55);

  float zoom = 1.06 + uScroll * 0.1 + sin(uTime * 0.12) * 0.012;
  vec2 uv = (vUv - 0.5) / zoom + 0.5;
  uv += (uMouse - 0.5) * vec2(-0.018, -0.012);
  uv.y += uScroll * 0.04;

  // faint ripple around the pointer
  vec2 p = vUv * vec2(rs, 1.0);
  vec2 m = uMouse * vec2(rs, 1.0);
  float d = distance(p, m);
  vec2 dir = d > 0.0001 ? (p - m) / d : vec2(0.0);
  uv += dir * sin(d * 26.0 - uTime * 1.6) * 0.0016 * smoothstep(0.38, 0.0, d);

  uv = uv * s + focus * (1.0 - s);
  gl_FragColor = texture2D(uTex, uv);
}
`;

export function HeroGL({ src }: { src: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const ok = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (pointer: fine) and (min-width: 961px)",
    ).matches;
    if (!ok) return;

    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (disposed) return;
      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      const canvas = renderer.domElement;
      canvas.setAttribute("aria-hidden", "true");
      host.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.Camera();
      const uniforms = {
        uTex: { value: null as Texture | null },
        uRes: { value: new THREE.Vector2(1, 1) },
        uImg: { value: new THREE.Vector2(2400, 1372) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uTime: { value: 0 },
        uScroll: { value: 0 },
      };
      const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms });
      const geo = new THREE.PlaneGeometry(2, 2);
      scene.add(new THREE.Mesh(geo, mat));

      const size = () => {
        const { width, height } = host.getBoundingClientRect();
        renderer.setSize(width, height, false);
        uniforms.uRes.value.set(width, height);
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(host);

      const target = new THREE.Vector2(0.5, 0.5);
      const onMove = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        target.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
      io.observe(host);

      const t0 = performance.now();
      let raf = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible || document.hidden || !uniforms.uTex.value) return;
        uniforms.uMouse.value.lerp(target, 0.06);
        uniforms.uTime.value = (performance.now() - t0) / 1000;
        const r = host.getBoundingClientRect();
        uniforms.uScroll.value = Math.min(Math.max(-r.top / r.height, 0), 1);
        renderer.render(scene, camera);
      };

      new THREE.TextureLoader().load(src, (tex) => {
        if (disposed) return tex.dispose();
        tex.minFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        uniforms.uTex.value = tex;
        uniforms.uImg.value.set(tex.image.width, tex.image.height);
        renderer.render(scene, camera);
        host.dataset.ready = "true";
      });
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        uniforms.uTex.value?.dispose();
        geo.dispose();
        mat.dispose();
        renderer.dispose();
        canvas.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [src]);

  return <div ref={hostRef} className="hero-gl" />;
}
