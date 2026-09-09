"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useLanguage } from "@/context/LanguageContext";

interface InfrastructureSceneProps {
  onNodeChange?: (node: string | null) => void;
}

const NODES = [
  { name: "Linux Core", position: new THREE.Vector3(0, 0, 0), color: 0x60a5fa },
  { name: "Docker Runtime", position: new THREE.Vector3(-2.25, 1.15, 0.35), color: 0x22d3ee },
  { name: "Kubernetes", position: new THREE.Vector3(2.25, 1.15, -0.2), color: 0x818cf8 },
  { name: "Observability", position: new THREE.Vector3(-2.1, -1.25, 0.15), color: 0x34d399 },
  { name: "Local AI", position: new THREE.Vector3(2.1, -1.25, 0.4), color: 0xfbbf24 },
];

const LINKS = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 2],
  [3, 4],
] as const;

export function InfrastructureScene({ onNodeChange }: InfrastructureSceneProps) {
  const { t } = useLanguage();
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const nodeLabels = t.infrastructure.nodes;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const probe = document.createElement("canvas");
    const canRender = Boolean(
      probe.getContext("webgl2") || probe.getContext("webgl")
    );
    if (!canRender) {
      setWebglAvailable(false);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.15, 8.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const network = new THREE.Group();
    scene.add(network);

    const nodeMeshes: THREE.Mesh[] = [];
    const nodeMaterials: THREE.MeshBasicMaterial[] = [];

    NODES.forEach((node) => {
      const material = new THREE.MeshBasicMaterial({ color: node.color });
      const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.23, 2), material);
      mesh.position.copy(node.position);
      mesh.userData.name = node.name;
      nodeMeshes.push(mesh);
      nodeMaterials.push(material);
      network.add(mesh);

      const glow = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 20, 20),
        new THREE.MeshBasicMaterial({
          color: node.color,
          transparent: true,
          opacity: 0.1,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      glow.position.copy(node.position);
      network.add(glow);
    });

    LINKS.forEach(([from, to]) => {
      const points = [NODES[from].position, NODES[to].position];
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({
        color: 0x64748b,
        transparent: true,
        opacity: 0.42,
      });
      network.add(new THREE.Line(geometry, material));
    });

    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(90);
    for (let index = 0; index < particlePositions.length; index += 3) {
      particlePositions[index] = (Math.random() - 0.5) * 7;
      particlePositions[index + 1] = (Math.random() - 0.5) * 4.5;
      particlePositions[index + 2] = (Math.random() - 0.5) * 2;
    }
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0x60a5fa, size: 0.025, transparent: true, opacity: 0.65 })
    );
    scene.add(particles);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoveredIndex = -1;
    let animationFrame = 0;

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };

    const updatePointer = (event: PointerEvent) => {
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
      pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(nodeMeshes)[0];
      const nextIndex = hit ? nodeMeshes.indexOf(hit.object as THREE.Mesh) : -1;
      if (nextIndex !== hoveredIndex) {
        hoveredIndex = nextIndex;
        const nextName = nextIndex >= 0 ? nodeLabels[nextIndex] : null;
        setSelectedNode(nextName);
        onNodeChange?.(nextName);
      }
      renderer.domElement.style.cursor = hit ? "pointer" : "default";
    };

    const handleClick = () => {
      if (hoveredIndex >= 0) {
        const nextName = NODES[hoveredIndex].name;
        setSelectedNode(nextName);
        onNodeChange?.(nextName);
      }
    };

    const animate = (time: number) => {
      network.rotation.y = Math.sin(time * 0.00025) * 0.14;
      network.rotation.x = Math.sin(time * 0.00018) * 0.035;
      particles.rotation.y = time * 0.000035;
      nodeMaterials.forEach((material, index) => {
        material.opacity = index === hoveredIndex ? 1 : 0.86;
        material.transparent = true;
      });
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    renderer.domElement.addEventListener("pointermove", updatePointer);
    renderer.domElement.addEventListener("pointerleave", () => {
      hoveredIndex = -1;
      setSelectedNode(null);
      onNodeChange?.(null);
    });
    renderer.domElement.addEventListener("click", handleClick);
    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      nodeMeshes.forEach((mesh) => mesh.geometry.dispose());
      nodeMaterials.forEach((material) => material.dispose());
      particleGeometry.dispose();
      (particles.material as THREE.Material).dispose();
    };
  }, [nodeLabels, onNodeChange]);

  return (
    <div className="relative h-[360px] min-h-[360px] w-full overflow-hidden rounded-[var(--radius-md)] border border-white/10 bg-[#080d18]/80" aria-label="Interactive 3D infrastructure map" role="img">
      {webglAvailable ? (
        <div ref={mountRef} className="absolute inset-0" />
      ) : (
        <FallbackMap labels={nodeLabels} onNodeChange={onNodeChange} />
      )}
      <div className="pointer-events-none absolute inset-x-5 top-5 flex items-start justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-primary-light">{t.infrastructure.liveMap}</p>
          <p className="mt-1 text-xs text-text-secondary">{selectedNode ?? t.infrastructure.hoverNode}</p>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[10px] uppercase tracking-wider text-emerald-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
          {t.infrastructure.operational}
        </span>
      </div>
      <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between text-[10px] text-slate-500">
        <span>5 {t.infrastructure.services}</span>
        <span>99.9% {t.infrastructure.uptime}</span>
        <span>{t.infrastructure.edgeSynced}</span>
      </div>
    </div>
  );
}

function FallbackMap({ labels, onNodeChange }: InfrastructureSceneProps & { labels: string[] }) {
  return (
    <div className="absolute inset-0 grid place-items-center p-10">
      <div className="relative grid w-full max-w-lg grid-cols-3 items-center gap-8">
        <FallbackNode label={labels[1]} color="bg-cyan-300" onClick={() => onNodeChange?.("Docker Runtime")} />
        <FallbackNode label={labels[0]} color="bg-blue-300" onClick={() => onNodeChange?.("Linux Core")} />
        <FallbackNode label={labels[2]} color="bg-indigo-300" onClick={() => onNodeChange?.("Kubernetes")} />
        <FallbackNode label={labels[3]} color="bg-emerald-300" onClick={() => onNodeChange?.("Observability")} />
        <FallbackNode label={labels[4]} color="bg-amber-300" onClick={() => onNodeChange?.("Local AI")} />
      </div>
    </div>
  );
}

function FallbackNode({ label, color, onClick }: { label: string; color: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative z-10 flex min-h-16 flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-[10px] text-slate-400 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
      aria-label={`Inspect ${label}`}
    >
      <span className={`h-3 w-3 rounded-full ${color} shadow-[0_0_18px_currentColor] transition group-hover:scale-125`} />
      {label}
    </button>
  );
}
