"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations";

/**
 * Premium WebGL backdrop for the hero: a field of dots forming a slow,
 * flowing wave surface. Crests pick up the brand emerald; the pointer
 * pushes a soft ripple through the field. Vanilla three.js (lazy-loaded),
 * paused when off-screen, static frame for reduced motion.
 */

const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform vec2 uMouse;
  uniform float uMouseStrength;
  uniform float uPixelRatio;
  uniform float uSize;
  varying float vHeight;
  varying float vFade;

  void main() {
    vec3 p = position;
    float t = uTime * 0.35;

    // Layered, slow sine waves — calm, not chaotic
    float h = sin(p.x * 0.32 + t) * 0.45
            + sin(p.z * 0.45 + t * 1.3) * 0.35
            + sin((p.x + p.z) * 0.22 - t * 0.8) * 0.4;

    // Pointer ripple
    float d = distance(p.xz, uMouse);
    h += exp(-d * d * 0.18) * sin(d * 1.6 - uTime * 2.4) * 0.55 * uMouseStrength;

    p.y += h * uReveal;
    vHeight = h;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (1.0 / -mv.z) * (0.6 + 0.4 * uReveal);

    // Fade towards the horizon and the side edges
    float edge = 1.0 - smoothstep(9.0, 15.0, abs(p.x));
    vFade = edge * smoothstep(-20.0, -8.0, p.z);
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uAccent;
  uniform float uBaseAlpha;
  uniform float uReveal;
  varying float vHeight;
  varying float vFade;

  void main() {
    // Round, soft-edged dots
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float soft = smoothstep(0.5, 0.15, r);

    float crest = smoothstep(0.35, 1.05, vHeight);
    vec3 col = mix(uBase, uAccent, crest);
    float a = mix(uBaseAlpha, 0.95, crest) * soft * vFade * uReveal;
    gl_FragColor = vec4(col, a);
  }
`;

const readTheme = () => {
  const root = document.documentElement;
  const dark = root.getAttribute("data-theme") !== "light";
  const accent = getComputedStyle(root).getPropertyValue("--accent").trim() || "#14b88f";
  return { dark, accent };
};

export default function HeroWave({ className }) {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (disposed) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.matchMedia("(max-width: 767.98px)").matches;

      // ---------- Renderer / scene ----------
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "high-performance" });
      } catch {
        return; // no WebGL — the CSS backdrop remains
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 3.4, 9);
      const lookAt = new THREE.Vector3(0, 0, -3);
      camera.lookAt(lookAt);

      // ---------- Dot field ----------
      const COLS = small ? 110 : 190;
      const ROWS = small ? 60 : 95;
      const W = 30;
      const D = 24;
      const positions = new Float32Array(COLS * ROWS * 3);
      let k = 0;
      for (let z = 0; z < ROWS; z++) {
        for (let x = 0; x < COLS; x++) {
          positions[k++] = (x / (COLS - 1) - 0.5) * W;
          positions[k++] = 0;
          positions[k++] = 4 - (z / (ROWS - 1)) * D;
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const uniforms = {
        uTime: { value: 0 },
        uReveal: { value: reduce ? 1 : 0 },
        uMouse: { value: new THREE.Vector2(0, -2) },
        uMouseStrength: { value: 0 },
        uPixelRatio: { value: dpr },
        uSize: { value: small ? 42 : 40 },
        uBase: { value: new THREE.Color() },
        uAccent: { value: new THREE.Color() },
        uBaseAlpha: { value: 0.3 },
      };

      const applyTheme = () => {
        const { dark, accent } = readTheme();
        uniforms.uBase.value.set(dark ? "#e0e0e0" : "#2a2a2a");
        uniforms.uAccent.value.set(accent);
        uniforms.uBaseAlpha.value = dark ? 0.42 : 0.24;
      };
      applyTheme();

      const material = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms,
        transparent: true,
        depthWrite: false,
      });
      const points = new THREE.Points(geometry, material);
      scene.add(points);

      // ---------- Sizing ----------
      const resize = () => {
        const { clientWidth: w, clientHeight: h } = el;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Pull the camera back on narrow screens so the field stays wide
        camera.position.z = w / h < 1 ? 12 : 9;
        camera.updateProjectionMatrix();
        camera.lookAt(lookAt);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // ---------- Pointer → point on the wave plane ----------
      const raycaster = new THREE.Raycaster();
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const ndc = new THREE.Vector2();
      const hit = new THREE.Vector3();
      const target = new THREE.Vector2(0, -2);
      const cam = { x: 0, y: 0 };
      const mouse = { strength: 0 };
      const onMove = (e) => {
        const r = el.getBoundingClientRect();
        if (e.clientY > r.bottom) return;
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        raycaster.setFromCamera(ndc, camera);
        if (raycaster.ray.intersectPlane(plane, hit)) target.set(hit.x, hit.z);
        cam.x = ndc.x;
        cam.y = ndc.y;
        gsap.to(mouse, { strength: 1, duration: 0.8, overwrite: true });
      };
      const onLeave = () => gsap.to(mouse, { strength: 0, duration: 1.2, overwrite: true });
      if (!reduce && window.matchMedia("(hover: hover)").matches) {
        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
      }

      // ---------- Loop (only while visible) ----------
      const t0 = performance.now();
      let raf = 0;
      let visible = true;
      const render = () => {
        const t = (performance.now() - t0) / 1000;
        uniforms.uTime.value = t;
        uniforms.uMouse.value.lerp(target, 0.08);
        uniforms.uMouseStrength.value = mouse.strength;
        // Gentle camera drift following the pointer
        camera.position.x += (cam.x * 0.6 - camera.position.x) * 0.04;
        camera.position.y += (3.4 + cam.y * 0.25 - camera.position.y) * 0.04;
        camera.lookAt(lookAt);
        renderer.render(scene, camera);
      };
      const tick = () => {
        render();
        raf = requestAnimationFrame(tick);
      };
      const start = () => {
        if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(tick);
      };
      const stop = () => {
        cancelAnimationFrame(raf);
        raf = 0;
      };
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        visible ? start() : stop();
      });
      io.observe(el);
      const onVis = () => (document.hidden ? stop() : start());
      document.addEventListener("visibilitychange", onVis);

      // Theme switches (ThemeToggle flips data-theme on <html>)
      const mo = new MutationObserver(() => {
        applyTheme();
        if (reduce) render();
      });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

      if (reduce) {
        render();
      } else {
        gsap.to(uniforms.uReveal, { value: 1, duration: 2.6, ease: "power2.out", delay: 0.2 });
        start();
      }

      cleanup = () => {
        stop();
        io.disconnect();
        ro.disconnect();
        mo.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        gsap.killTweensOf(uniforms.uReveal);
        gsap.killTweensOf(mouse);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={mount} className={className} aria-hidden="true" />;
}
