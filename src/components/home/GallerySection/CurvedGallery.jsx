"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animations";

/**
 * Curved 3D photo ribbon (three.js). Photos sit on an endless strip that the
 * vertex shader bends into a gentle arc around the viewer. The centred photo
 * is in full colour; side photos are dimmed. Drag / buttons / click move it;
 * it advances one photo every few seconds while idle and on screen.
 *
 * Props: items [{src, alt, caption}], onActive(i), apiRef ({ go(delta) }),
 *        onStatus("ready" | "fallback")
 */

const VERT = /* glsl */ `
  uniform float uBend;
  uniform float uVelocity;
  uniform float uReveal;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    // arc around the viewer + extra bend while moving fast
    world.z -= world.x * world.x * (uBend + abs(uVelocity) * 0.06);
    // slight wave along the strip with velocity
    world.y += sin(uv.x * 3.14159) * uVelocity * 0.35;
    // intro: rise up
    world.y -= (1.0 - uReveal) * 1.6;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uImageAspect;
  uniform float uPlaneAspect;
  uniform float uFocus;
  uniform float uHover;
  uniform float uVelocity;
  uniform float uReveal;
  uniform float uReady;
  varying vec2 vUv;

  float roundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    // object-fit: cover
    vec2 ratio = vec2(
      min(uPlaneAspect / uImageAspect, 1.0),
      min(uImageAspect / uPlaneAspect, 1.0)
    );
    vec2 uv = vUv * ratio + (1.0 - ratio) * 0.5;
    // hover zoom
    uv = (uv - 0.5) * (1.0 - uHover * 0.06) + 0.5;

    // chromatic split proportional to speed
    float s = clamp(uVelocity, -0.4, 0.4) * 0.012;
    vec3 col = vec3(
      texture2D(uMap, uv + vec2(s, 0.0)).r,
      texture2D(uMap, uv).g,
      texture2D(uMap, uv - vec2(s, 0.0)).b
    );

    // side photos: desaturated + darker
    float gray = dot(col, vec3(0.299, 0.587, 0.114));
    float f = clamp(uFocus + uHover * 0.5, 0.0, 1.0);
    col = mix(vec3(gray), col, 0.3 + 0.7 * f);
    col *= 0.8 + 0.2 * f;
    // placeholder tone until the texture arrives
    col = mix(vec3(0.09), col, uReady);

    // rounded corners
    vec2 p = (vUv - 0.5) * vec2(uPlaneAspect, 1.0);
    float d = roundedBox(p, vec2(uPlaneAspect, 1.0) * 0.5, 0.06);
    float alpha = 1.0 - smoothstep(-0.004, 0.0, d);

    // side photos also fade back (works on light and dark pages)
    gl_FragColor = vec4(col, alpha * uReveal * (0.4 + 0.6 * f));
  }
`;

const PLANE_H = 2.25;
const PLANE_W = 3.4;
const GAP = 0.38;
const STEP = PLANE_W + GAP;
const AUTOPLAY = 4.5;

export default function CurvedGallery({ items, onActive, apiRef, onStatus, className }) {
  const mount = useRef(null);
  const cb = useRef({ onActive, onStatus });
  useEffect(() => {
    cb.current = { onActive, onStatus };
  }, [onActive, onStatus]);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (disposed) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
      } catch {
        cb.current.onStatus?.("fallback");
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0, 9);

      // Repeat short lists so the ribbon is always wider than the view
      const n = items.length;
      const reps = Math.max(1, Math.ceil(8 / n));
      const slides = Array.from({ length: n * reps }, (_, i) => ({ ...items[i % n], index: i % n }));
      const total = STEP * slides.length;

      const geometry = new THREE.PlaneGeometry(PLANE_W, PLANE_H, 32, 16);
      const loader = new THREE.TextureLoader();
      const textures = new Map();
      const meshes = slides.map((sl, i) => {
        const uniforms = {
          uMap: { value: null },
          uImageAspect: { value: 1.5 },
          uPlaneAspect: { value: PLANE_W / PLANE_H },
          uFocus: { value: 0 },
          uHover: { value: 0 },
          uVelocity: { value: 0 },
          uBend: { value: 0.035 },
          uReveal: { value: reduce ? 1 : 0 },
          uReady: { value: 0 },
        };
        const material = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: true });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.userData = { i, index: sl.index };
        scene.add(mesh);

        // share one texture per source image
        const url = typeof sl.src === "string" ? sl.src : sl.src.src;
        let entry = textures.get(url);
        if (!entry) {
          entry = { tex: null, waiting: [] };
          textures.set(url, entry);
          entry.tex = loader.load(url, (t) => {
            t.colorSpace = THREE.SRGBColorSpace;
            t.anisotropy = renderer.capabilities.getMaxAnisotropy();
            const aspect = t.image.width / t.image.height;
            entry.waiting.forEach((u) => {
              u.uImageAspect.value = aspect;
              gsap.to(u.uReady, { value: 1, duration: 0.6 });
            });
          });
        }
        uniforms.uMap.value = entry.tex;
        entry.waiting.push(uniforms);
        return mesh;
      });

      // ---------- Size ----------
      let pxToUnits = 0.01;
      const resize = () => {
        const { clientWidth: w, clientHeight: h } = el;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Frame the centre photo: ≥ 60% of the stage height, ≤ 78% of its width
        const t2 = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const zH = PLANE_H / 0.6 / t2;
        const zW = PLANE_W / 0.78 / (t2 * camera.aspect);
        camera.position.z = Math.max(zH, zW);
        camera.updateProjectionMatrix();
        const visibleW = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect;
        pxToUnits = visibleW / w;
      };
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // ---------- State ----------
      const state = { target: 0, current: 0, prev: 0, dragging: false, hover: false, visible: false };
      let active = -1;
      const snap = (v) => Math.round(v / STEP) * STEP;
      const go = (delta) => {
        gsap.to(state, { target: snap(state.target) + delta * STEP, duration: reduce ? 0 : 1.1, ease: "power3.inOut" });
        autoplay.restart(true);
      };
      apiRef && (apiRef.current = { go });

      const autoplay = gsap.delayedCall(AUTOPLAY, () => {
        if (!reduce && state.visible && !state.hover && !state.dragging) go(1);
        else autoplay.restart(true);
      });

      // ---------- Pointer: drag, hover, click ----------
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      let hovered = null;
      let down = null;
      const pick = (e) => {
        const r = el.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        raycaster.setFromCamera(ndc, camera);
        return raycaster.intersectObjects(meshes)[0]?.object || null;
      };
      const setHovered = (m) => {
        if (m === hovered) return;
        if (hovered) gsap.to(hovered.material.uniforms.uHover, { value: 0, duration: 0.5 });
        hovered = m;
        if (m) gsap.to(m.material.uniforms.uHover, { value: 1, duration: 0.5 });
        el.style.cursor = state.dragging ? "grabbing" : m ? "pointer" : "grab";
      };
      const onDown = (e) => {
        down = { x: e.clientX, target: state.target, moved: false };
        state.dragging = true;
        gsap.killTweensOf(state);
        el.setPointerCapture?.(e.pointerId);
      };
      const onMove = (e) => {
        if (down) {
          const dx = e.clientX - down.x;
          if (Math.abs(dx) > 4) down.moved = true;
          state.target = down.target - dx * pxToUnits * 1.2;
          el.style.cursor = "grabbing";
        } else if (e.pointerType === "mouse") {
          setHovered(pick(e));
        }
      };
      const onUp = (e) => {
        if (!down) return;
        const wasClick = !down.moved;
        down = null;
        state.dragging = false;
        if (wasClick) {
          // click a side photo → bring it to the centre
          const m = pick(e);
          if (m) {
            const x = m.position.x;
            if (Math.abs(x) > STEP * 0.5) {
              gsap.to(state, { target: snap(state.target + x), duration: reduce ? 0 : 1.1, ease: "power3.inOut" });
            }
          }
        } else {
          gsap.to(state, { target: snap(state.target), duration: reduce ? 0 : 0.9, ease: "power3.out" });
        }
        autoplay.restart(true);
        el.style.cursor = hovered ? "pointer" : "grab";
      };
      const onEnter = () => (state.hover = true);
      const onLeave = () => {
        state.hover = false;
        setHovered(null);
      };
      el.addEventListener("pointerdown", onDown);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerup", onUp);
      el.addEventListener("pointercancel", onUp);
      el.addEventListener("pointerenter", onEnter);
      el.addEventListener("pointerleave", onLeave);
      el.style.cursor = "grab";

      // ---------- Loop ----------
      let raf = 0;
      let lastScroll = window.scrollY;
      let scrollVel = 0;
      const render = () => {
        state.current += (state.target - state.current) * (reduce ? 1 : 0.085);
        const vel = state.current - state.prev;
        state.prev = state.current;
        const sv = window.scrollY - lastScroll;
        lastScroll = window.scrollY;
        scrollVel += (sv * 0.004 - scrollVel) * 0.1;
        const v = reduce ? 0 : THREE.MathUtils.clamp(vel * 2.2 + scrollVel, -0.6, 0.6);

        let best = Infinity;
        let bestIdx = 0;
        meshes.forEach((m, i) => {
          let x = (((i * STEP - state.current) % total) + total) % total;
          if (x > total / 2) x -= total;
          m.position.x = x;
          const u = m.material.uniforms;
          u.uVelocity.value = v;
          u.uFocus.value = 1 - THREE.MathUtils.smoothstep(Math.abs(x), 0, STEP * 1.1);
          if (Math.abs(x) < best) {
            best = Math.abs(x);
            bestIdx = m.userData.index;
          }
        });
        if (bestIdx !== active) {
          active = bestIdx;
          cb.current.onActive?.(active);
        }
        renderer.render(scene, camera);
      };
      const tick = () => {
        render();
        raf = requestAnimationFrame(tick);
      };
      const start = () => {
        if (!raf && state.visible && !document.hidden) raf = requestAnimationFrame(tick);
      };
      const stop = () => {
        cancelAnimationFrame(raf);
        raf = 0;
      };

      let revealed = reduce;
      const io = new IntersectionObserver(([entry]) => {
        state.visible = entry.isIntersecting;
        if (state.visible && !revealed) {
          revealed = true;
          // photos rise in from the centre outwards
          const order = [...meshes].sort((a, b) => Math.abs(a.position.x) - Math.abs(b.position.x));
          order.forEach((m, k) =>
            gsap.to(m.material.uniforms.uReveal, { value: 1, duration: 1.4, delay: 0.1 + k * 0.07, ease: "expo.out" })
          );
        }
        state.visible ? start() : stop();
      });
      io.observe(el);
      const onVis = () => (document.hidden ? stop() : start());
      document.addEventListener("visibilitychange", onVis);

      resize();
      render(); // position planes before the first visible frame
      cb.current.onStatus?.("ready");

      cleanup = () => {
        stop();
        autoplay.kill();
        gsap.killTweensOf(state);
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        el.removeEventListener("pointerdown", onDown);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerup", onUp);
        el.removeEventListener("pointercancel", onUp);
        el.removeEventListener("pointerenter", onEnter);
        el.removeEventListener("pointerleave", onLeave);
        meshes.forEach((m) => {
          gsap.killTweensOf(m.material.uniforms.uReveal);
          gsap.killTweensOf(m.material.uniforms.uHover);
          m.material.dispose();
        });
        textures.forEach(({ tex }) => tex.dispose());
        geometry.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        if (apiRef) apiRef.current = null;
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [items, apiRef]);

  return <div ref={mount} className={className} />;
}
