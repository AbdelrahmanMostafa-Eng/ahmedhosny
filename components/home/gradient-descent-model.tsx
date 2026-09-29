"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function GradientDescentModel({ isRtl }: { isRtl: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 5.6, 12.6);
    camera.lookAt(0, -0.7, 0);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-label", "Interactive gradient descent landscape");

    scene.add(new THREE.AmbientLight(0xffffff, 0.72));
    const light = new THREE.DirectionalLight(0xffffff, 0.9);
    light.position.set(3, 8, 5);
    scene.add(light);
    const group = new THREE.Group();
    group.rotation.set(0.1, isRtl ? -0.6 : 0.6, 0);
    group.scale.setScalar(0.85);
    scene.add(group);

    const radius = 4.2;
    const points: THREE.Vector3[] = [];
    const segments = 96;
    const rings = 38;
    const height = (x: number, z: number, time: number) => {
      let value = 0.24 * Math.sin(x * 1.3) * Math.cos(z * 1.1) + 0.06 * Math.sin(time + x * 1.6 + z * 1.2);
      for (const [cx, cz, amount, width] of [[-1.6, -1.2, 1.5, 1.5], [1.8, -1.6, 1.1, 1.1], [0.9, 1.1, -1.7, 1.3], [-1.7, 1.5, -1.2, 1]]) {
        value += amount * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / width);
      }
      return value;
    };
    const positions = new Float32Array((rings + 1) * segments * 3);
    const indices: number[] = [];
    for (let ring = 0; ring <= rings; ring++) {
      for (let segment = 0; segment < segments; segment++) {
        const i = (ring * segments + segment) * 3;
        const angle = (segment / segments) * Math.PI * 2;
        const distance = (radius * ring) / rings;
        positions[i] = Math.cos(angle) * distance;
        positions[i + 1] = height(positions[i], Math.sin(angle) * distance, 0);
        positions[i + 2] = Math.sin(angle) * distance;
      }
    }
    for (let ring = 0; ring < rings; ring++) for (let segment = 0; segment < segments; segment++) {
      const a = ring * segments + segment;
      const b = ring * segments + ((segment + 1) % segments);
      const c = (ring + 1) * segments + segment;
      const d = (ring + 1) * segments + ((segment + 1) % segments);
      indices.push(a, c, b, b, c, d);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const material = new THREE.MeshStandardMaterial({ color: 0x5d719f, roughness: 0.55, metalness: 0.18, side: THREE.DoubleSide });
    const surface = new THREE.Mesh(geometry, material);
    group.add(surface);

    const ring = new THREE.Mesh(new THREE.RingGeometry(radius + 0.13, radius + 0.17, 96), new THREE.MeshBasicMaterial({ color: 0xc9a24a, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -2.5;
    group.add(ring);

    const ballGeometry = new THREE.SphereGeometry(0.13, 20, 16);
    const ballMaterial = new THREE.MeshStandardMaterial({ color: 0xe8b64c, metalness: 0.9, roughness: 0.2 });
    const balls = [
      { mesh: new THREE.Mesh(ballGeometry, ballMaterial), x: -2.2, z: 1.9, phase: 0 },
      { mesh: new THREE.Mesh(ballGeometry, ballMaterial), x: 1.8, z: -2, phase: 1.9 },
      { mesh: new THREE.Mesh(ballGeometry, ballMaterial), x: 2.3, z: 1.6, phase: 3.2 },
    ];
    balls.forEach((ball) => group.add(ball.mesh));

    let frame = 0;
    let time = 0;
    const resize = () => {
      const width = host.clientWidth;
      const heightValue = host.clientHeight;
      renderer.setSize(width, heightValue, false);
      camera.aspect = width / heightValue;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      time += 0.012;
      for (let i = 0; i < positions.length / 3; i++) {
        const x = positions[i * 3];
        const z = positions[i * 3 + 2];
        positions[i * 3 + 1] = height(x, z, time);
      }
      geometry.attributes.position.needsUpdate = true;
      geometry.computeVertexNormals();
      balls.forEach((ball) => {
        ball.mesh.position.set(ball.x + Math.sin(time + ball.phase) * 0.4, height(ball.x, ball.z, time) + 0.14, ball.z + Math.cos(time + ball.phase) * 0.35);
      });
      group.rotation.y += 0.0025;
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      ballGeometry.dispose();
      ballMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [isRtl]);

  return <div ref={hostRef} className="h-[360px] w-full max-w-[520px] sm:h-[470px]" role="img" aria-label={isRtl ? "نموذج تفاعلي للانحدار المتدرج" : "Interactive gradient descent model"} />;
}
