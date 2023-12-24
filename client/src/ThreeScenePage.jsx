import * as THREE from 'three';
import React, { useEffect, useRef, useState } from 'react';

export default function ThreeScene() {
  const canvasRef = useRef(null);
  const requestRef = useRef();
  const renderer = useRef();
  const scene = useRef();
  const camera = useRef();
  const cube = useRef();
  //const [rendered, setRendered] = useState(false)

  console.log('ThreeScene rendered'); // Log the number of renders

  useEffect(() => {
    // if (rendered) {
    //   console.log(canvasRef)
    //   return;
    // }

    console.log(canvasRef)
    const width = window.innerWidth;
    const height = window.innerHeight;

    renderer.current = new THREE.WebGLRenderer({ antialias: true });
    renderer.current.setSize(width, height);
    canvasRef.current.appendChild(renderer.current.domElement);

    scene.current = new THREE.Scene();
    camera.current = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.current.position.z = 5;

    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    cube.current = new THREE.Mesh(geometry, material);
    scene.current.add(cube.current);

    const animate = () => {
      cube.current.rotation.x += 0.01;
      cube.current.rotation.y += 0.01;
      renderer.current.render(scene.current, camera.current);
      requestRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      const newWidth = window.innerWidth;
      const newHeight = window.innerHeight;

      renderer.current.setSize(newWidth, newHeight);
      camera.current.aspect = newWidth / newHeight;
      camera.current.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);
    //setRendered(true);

    return () => {
      cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', handleResize);
      scene.current.remove(cube.current);
      renderer.current.dispose();
    };
  }, []);

  return <div ref={canvasRef} style={{ width: '100vw', height: '100vh' }} />;
}
