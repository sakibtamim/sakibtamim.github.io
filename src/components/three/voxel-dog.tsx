"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function VoxelDog() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const mount = mountRef.current;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#1a1a2e");

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(2, 2.5, 4.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth || 220, mount.clientHeight || 320);
    mount.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.position.set(5, 7, 4);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0xff8c42, 1.8, 15);
    pointLight.position.set(-3, 2, -2);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x42a5f5, 1.5, 12);
    pointLight2.position.set(3, 1.5, -3);
    scene.add(pointLight2);

    const group = new THREE.Group();
    scene.add(group);

    // Dog body definition - more detailed voxel dog
    const dogVoxels = [
      // Body (main torso)
      { pos: [0, 1, 0], color: "#d4a574" }, // tan/brown
      { pos: [1, 1, 0], color: "#c19a6b" },
      { pos: [2, 1, 0], color: "#d4a574" },
      { pos: [1, 2, 0], color: "#d4a574" },
      { pos: [1, 1, 1], color: "#c19a6b" },
      { pos: [0, 1, 1], color: "#d4a574" },
      { pos: [2, 1, 1], color: "#d4a574" },

      // Head
      { pos: [1, 2.5, 0], color: "#c19a6b" },
      { pos: [0.5, 2.5, 0], color: "#d4a574" },
      { pos: [1.5, 2.5, 0], color: "#d4a574" },
      { pos: [1, 3, 0], color: "#c19a6b" },
      { pos: [1, 2.5, -0.5], color: "#c19a6b" },
      { pos: [1, 2.5, 0.5], color: "#d4a574" },

      // Snout/Nose
      { pos: [1, 2.3, -0.8], color: "#8b6f47" },

      // Eyes
      { pos: [0.6, 2.8, -0.2], color: "#1a1a1a" },
      { pos: [1.4, 2.8, -0.2], color: "#1a1a1a" },

      // Left ear
      { pos: [0.3, 3.2, 0.3], color: "#a0826d" },
      { pos: [0.2, 3.4, 0.3], color: "#a0826d" },

      // Right ear
      { pos: [1.7, 3.2, 0.3], color: "#a0826d" },
      { pos: [1.8, 3.4, 0.3], color: "#a0826d" },

      // Front left leg
      { pos: [-0.2, 0.5, 0], color: "#c19a6b" },
      { pos: [-0.2, 0, 0], color: "#c19a6b" },

      // Front right leg
      { pos: [2.2, 0.5, 0], color: "#c19a6b" },
      { pos: [2.2, 0, 0], color: "#c19a6b" },

      // Back left leg
      { pos: [-0.2, 0.5, 1], color: "#c19a6b" },
      { pos: [-0.2, 0, 1], color: "#c19a6b" },

      // Back right leg
      { pos: [2.2, 0.5, 1], color: "#c19a6b" },
      { pos: [2.2, 0, 1], color: "#c19a6b" },

      // Tail
      { pos: [1, 1.2, 1.5], color: "#b8956a" },
      { pos: [1, 1.5, 1.8], color: "#b8956a" },
      { pos: [1, 1.8, 2], color: "#b8956a" },

      // Belly patch
      { pos: [1, 0.8, 0.2], color: "#e8c8a0" },
      { pos: [1, 0.8, 0.8], color: "#e8c8a0" },
    ];

    dogVoxels.forEach((voxel) => {
      const geometry = new THREE.BoxGeometry(0.4, 0.4, 0.4);
      const material = new THREE.MeshStandardMaterial({
        color: voxel.color,
        roughness: 0.6,
        metalness: 0.05,
      });
      const cube = new THREE.Mesh(geometry, material);
      cube.position.set(voxel.pos[0], voxel.pos[1], voxel.pos[2]);
      group.add(cube);
    });

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      
      group.rotation.y = Math.sin(elapsed * 0.5) * 0.4;
      group.position.y = Math.sin(elapsed * 1.3) * 0.15;
      group.position.x = Math.cos(elapsed * 0.6) * 0.1;
      
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const width = mount.clientWidth || 220;
      const height = mount.clientHeight || 320;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.cancelAnimationFrame(frameId);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-900/80 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
      <div ref={mountRef} className="h-full w-full" />
    </div>
  );
}
