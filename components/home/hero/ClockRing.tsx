"use client";

/* ==================================================================
   CLOCK RING (the hero's Three.js scene)
   ------------------------------------------------------------------
   <ClockRing className="absolute inset-0" />

   Welkom is the Circle City and the logo is a clock. The scene is a
   roundabout of twelve cards seen at an angle: practice photos
   alternate with appointment times, like the hours on a clock face.
   The ring turns slowly like a second hand, leans toward the pointer,
   and a mint sweep shows how much of today's working day has gone.
   Scrolling tilts the ring flat and lifts it away (GSAP ScrollTrigger).

   Respects reduced motion (one still frame), stops drawing when the
   hero is off screen, and frees all GPU memory on unmount.

   Sections in this file:
     1. CONTENT
     2. HELPERS
     3. SCENE
   ================================================================== */

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap, ScrollTrigger } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const PHOTOS = [
  "/photos/dentist-patient-light-sm.jpg",
  "/photos/surgery-room-team-sm.jpg",
  "/photos/microscope-treatment-sm.jpg",
  "/photos/dentist-loupes-sm.jpg",
  "/photos/face-shield-exam-sm.jpg",
  "/photos/hygienist-explaining-sm.jpg",
];
const TIMES = [
  { t: "08:00", s: "Booked", mint: false },
  { t: "09:30", s: "Free", mint: true },
  { t: "11:00", s: "Booked", mint: false },
  { t: "13:30", s: "Free", mint: true },
  { t: "15:00", s: "Free", mint: true },
  { t: "16:30", s: "Booked", mint: false },
];
const COLORS = { brand: "#2364AA", mint: "#4CB98A", ink: "#0F1E33", ice: "#EAF2FB" };
const DAY = { open: 8 * 60, close: 17 * 60 }; // for the mint sweep; CONFIRM with the hours in site.ts

/* ==================================================================
   2. HELPERS
   ================================================================== */
function timeTexture(t: string, s: string, mint: boolean, font: string) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  const g = c.getContext("2d")!;
  g.fillStyle = mint ? COLORS.mint : COLORS.ice;
  g.beginPath();
  g.roundRect(0, 0, 512, 640, 56);
  g.fill();
  g.fillStyle = COLORS.ink;
  g.font = `600 150px ${font}`;
  g.textBaseline = "alphabetic";
  g.fillText(t, 44, 380);
  g.font = `500 54px ${font}`;
  g.globalAlpha = 0.75;
  g.fillText(s, 50, 470);
  // the little clock face in the corner
  g.globalAlpha = 1;
  g.lineWidth = 12;
  g.strokeStyle = COLORS.ink;
  g.beginPath();
  g.arc(420, 100, 40, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.moveTo(420, 100);
  g.lineTo(420, 74);
  g.moveTo(420, 100);
  g.lineTo(440, 100);
  g.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function roundedPlane(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  const geo = new THREE.ShapeGeometry(s, 8);
  // map UVs 0..1 across the card so photos fill it
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = pos.getX(i) / w + 0.5;
    uv[i * 2 + 1] = pos.getY(i) / h + 0.5;
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return geo;
}

/** Cover-crop a photo texture onto a card of the given aspect. */
function cover(tex: THREE.Texture, aspect: number) {
  const img = tex.image as { width: number; height: number };
  const ia = img.width / img.height;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  if (ia > aspect) {
    tex.repeat.set(aspect / ia, 1);
    tex.offset.set((1 - aspect / ia) / 2, 0);
  } else {
    tex.repeat.set(1, ia / aspect);
    tex.offset.set(0, (1 - ia / aspect) / 2);
  }
}

/* ==================================================================
   3. SCENE
   ================================================================== */
export default function ClockRing({ className = "" }: { className?: string }) {
  const mount = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 767px)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(small ? 48 : 38, 1, 0.1, 100);
    camera.position.set(0, 0, small ? 14 : 13);

    const ring = new THREE.Group();
    const TILT = small ? -0.3 : -0.42;
    ring.rotation.x = TILT;
    scene.add(ring);

    const R = small ? 5.9 : 6.3;
    const BASE_Y = small ? 0.4 : 0.35;
    const count = 12;
    const cardW = small ? 1.25 : 1.6;
    const cardH = cardW * 1.25;
    const geo = roundedPlane(cardW, cardH, 0.16);
    const disposables: { dispose: () => void }[] = [geo];

    // the ring line and today's mint sweep
    const lineGeo = new THREE.TorusGeometry(R, 0.022, 8, 220);
    const lineMat = new THREE.MeshBasicMaterial({ color: COLORS.brand, transparent: true, opacity: 0.85 });
    ring.add(new THREE.Mesh(lineGeo, lineMat));
    const now = new Date();
    const mins = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Johannesburg", hour: "2-digit", hour12: false }).format(now)) * 60 + now.getMinutes();
    const done = Math.min(1, Math.max(0.04, (mins - DAY.open) / (DAY.close - DAY.open)));
    const sweepGeo = new THREE.TorusGeometry(R, 0.06, 12, 200, Math.PI * 2 * done);
    const sweepMat = new THREE.MeshBasicMaterial({ color: COLORS.mint });
    const sweep = new THREE.Mesh(sweepGeo, sweepMat);
    sweep.rotation.z = Math.PI / 2; // start at 12 o'clock
    sweep.scale.x = -1; // run clockwise
    ring.add(sweep);
    disposables.push(lineGeo, lineMat, sweepGeo, sweepMat);

    // hour ticks
    const tickGeo = new THREE.BoxGeometry(0.05, 0.32, 0.05);
    const tickMat = new THREE.MeshBasicMaterial({ color: COLORS.ice, transparent: true, opacity: 0.5 });
    disposables.push(tickGeo, tickMat);
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2;
      const t = new THREE.Mesh(tickGeo, tickMat);
      t.position.set(Math.cos(a) * (R - 0.45), Math.sin(a) * (R - 0.45), 0);
      t.rotation.z = a + Math.PI / 2;
      t.scale.y = i % 5 === 0 ? 1.4 : 0.5;
      ring.add(t);
    }

    // the twelve cards
    const cards: THREE.Mesh[] = [];
    const font = getComputedStyle(document.documentElement).getPropertyValue("--font-heading-face").trim() || "sans-serif";
    const loader = new THREE.TextureLoader();
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + Math.PI / 2;
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 });
      const card = new THREE.Mesh(geo, mat);
      card.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
      ring.add(card);
      cards.push(card);
      disposables.push(mat);
      if (i % 2 === 0) {
        loader.load(PHOTOS[(i / 2) % PHOTOS.length], (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          cover(tex, cardW / cardH);
          mat.map = tex;
          mat.needsUpdate = true;
          disposables.push(tex);
          gsap.to(mat, { opacity: 1, duration: 1.2, delay: 0.1 * i, ease: "expo.out" });
        });
      } else {
        const t = TIMES[((i - 1) / 2) % TIMES.length];
        const draw = () => {
          const tex = timeTexture(t.t, t.s, t.mint, font);
          mat.map = tex;
          mat.needsUpdate = true;
          disposables.push(tex);
          gsap.to(mat, { opacity: 1, duration: 1.2, delay: 0.1 * i, ease: "expo.out" });
        };
        if (document.fonts?.ready) document.fonts.ready.then(draw);
        else draw();
      }
    }

    // size
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // pointer lean
    const lean = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      lean.x = (e.clientX / window.innerWidth - 0.5) * 2;
      lean.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // scroll: the ring lies flat and lifts away
    const scrollState = { tilt: 0, lift: 0 };
    let st: ScrollTrigger | undefined;
    if (!reduce) {
      st = ScrollTrigger.create({
        trigger: host,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
        onUpdate: (self) => {
          scrollState.tilt = self.progress;
          scrollState.lift = self.progress;
        },
      });
    }

    // draw
    const inv = new THREE.Quaternion();
    let spin = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(host);
    const frame = (_t: number, dt = 16) => {
      if (!visible) return;
      if (!reduce) spin += (dt / 1000) * 0.06;
      ring.rotation.z = -spin;
      ring.rotation.x = TILT - scrollState.tilt * 0.9 + lean.y * 0.05;
      ring.rotation.y = lean.x * 0.08;
      ring.position.y = BASE_Y + scrollState.lift * 1.6;
      ring.scale.setScalar(1 + scrollState.tilt * 0.18);
      // keep every card facing the viewer, like cards held up around a table
      ring.updateMatrixWorld();
      ring.getWorldQuaternion(inv).invert();
      for (const c of cards) c.quaternion.copy(inv).multiply(camera.quaternion);
      renderer.render(scene, camera);
    };
    const tick = (time: number, delta: number) => frame(time, Math.min(delta || 16, 50));
    if (reduce) {
      setTimeout(() => frame(0), 600);
      setTimeout(() => frame(0), 1800);
    } else gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      st?.kill();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mount} className={className} aria-hidden="true" />;
}
