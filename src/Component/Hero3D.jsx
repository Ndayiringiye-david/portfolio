import { useEffect, useRef } from "react";
import * as THREE from "three";
import Lenis from "lenis";

const BLUE = 0x4d6bff;
const PINK = 0xff4fa3;
const KNOT_R = 3.95;
const PHOTO_SELECTOR = 'img[alt="David Ndayiringiye"], img[alt*="David"]';

export default function Hero3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Smooth Lenis scrolling matching the reference experience
    let lenis = null;
    if (!reduce) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
    }

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    cam.position.z = 9;

    const blue = new THREE.Color(BLUE);
    const pink = new THREE.Color(PINK);

    const group = new THREE.Group();
    scene.add(group);

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(2.2, 0.55, 220, 24, 2, 3),
      new THREE.MeshStandardMaterial({
        color: blue,
        metalness: 0.6,
        roughness: 0.25,
        flatShading: true,
      })
    );
    const wire = new THREE.Mesh(
      new THREE.TorusKnotGeometry(2.2, 0.62, 120, 12, 2, 3),
      new THREE.MeshBasicMaterial({
        color: pink,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    );
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.9, 1),
      new THREE.MeshStandardMaterial({
        color: pink,
        emissive: pink,
        emissiveIntensity: 0.5,
        flatShading: true,
      })
    );
    group.add(knot, wire, core);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const l1 = new THREE.PointLight(0xffffff, 1.4, 40);
    l1.position.set(6, 6, 8);
    scene.add(l1);

    const l2 = new THREE.PointLight(PINK, 1.6, 40);
    l2.position.set(-7, -3, 4);
    scene.add(l2);

    const N = 700;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N * 3; i++) pos[i] = (Math.random() - 0.5) * 40;
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(
      pg,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.055,
        transparent: true,
        opacity: 0.72,
      })
    );
    scene.add(pts);

    let w = window.innerWidth;
    let h = window.innerHeight;
    let mx = 0;
    let my = 0;
    let t = 0;
    let raf = 0;

    const clamp = (x) => Math.max(0, Math.min(1, x));

    const size = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };

    const updatePosition = (pageProgress, heroProgress) => {
      const visH = 2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.position.z;
      const visW = visH * cam.aspect;

      const img = document.querySelector(PHOTO_SELECTOR);
      let heroX = w > 800 ? 3 : 0;
      let heroY = w > 800 ? 0 : 2.2;

      if (img) {
        const ir = img.getBoundingClientRect();
        if (ir.width > 0 && ir.bottom > 0) {
          heroX = ((ir.left + ir.width / 2) / w - 0.5) * visW;
          heroY = -((ir.top + ir.height / 2) / h - 0.5) * visH;
        }
      }

      // Sweep gracefully across the background as the user scrolls down the entire page
      const driftX = Math.sin(pageProgress * Math.PI * 2) * (visW * 0.28);
      const driftY = Math.cos(pageProgress * Math.PI * 1.5) * (visH * 0.14);

      const blend = clamp(heroProgress * 1.5);
      const tx = heroX * (1 - blend) + driftX * blend;
      const ty = heroY * (1 - blend) + driftY * blend;

      const fit = Math.min(
        ((visW / 2) * 0.96 - Math.abs(tx)) / KNOT_R,
        ((visH / 2) * 0.96 - Math.abs(ty)) / KNOT_R
      );
      const baseScale = 1 - blend * 0.28;
      const ts = Math.min(baseScale, Math.max(0.28, fit));

      group.position.x += (tx - group.position.x) * 0.12;
      group.position.y += (ty - group.position.y) * 0.12;
      group.scale.setScalar(group.scale.x + (ts - group.scale.x) * 0.12);
    };

    const frame = (time) => {
      raf = requestAnimationFrame(frame);
      if (lenis) lenis.raf(time);

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pageProgress = clamp(window.scrollY / maxScroll);
      const heroProgress = clamp(window.scrollY / Math.max(1, window.innerHeight));

      t += reduce ? 0 : 0.005;
      updatePosition(pageProgress, heroProgress);

      group.rotation.y += (mx * 1.4 + t * 2 + pageProgress * Math.PI * 4 - group.rotation.y) * 0.05;
      group.rotation.x += (my * 1.0 + pageProgress * Math.PI * 2 - group.rotation.x) * 0.05;
      wire.rotation.z = -t * 3 - pageProgress * 2;
      core.rotation.x = t * 4 + pageProgress * 3;
      core.rotation.y = t * 3;
      pts.rotation.y = t * 0.35 + pageProgress * 1.8;
      pts.rotation.x = pageProgress * 0.6;

      // Smoothly shift color between BLUE and PINK across sections
      const colorWave = Math.sin(pageProgress * Math.PI);
      knot.material.color.lerpColors(blue, pink, colorWave * 0.85);
      cam.position.z = 9 + Math.sin(pageProgress * Math.PI) * 2.5;

      renderer.render(scene, cam);
    };

    const onMove = (e) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };

    const applyTheme = () => {
      const dark = document.documentElement.classList.contains("dark");
      pts.material.color.set(dark ? 0xffffff : BLUE);
      pts.material.opacity = dark ? 0.72 : 0.55;
    };
    applyTheme();

    const mo = new MutationObserver(applyTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", size);
    size();
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      if (lenis) lenis.destroy();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", size);
      mo.disconnect();
      knot.geometry.dispose();
      knot.material.dispose();
      wire.geometry.dispose();
      wire.material.dispose();
      core.geometry.dispose();
      core.material.dispose();
      pg.dispose();
      pts.material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      id="gl"
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
