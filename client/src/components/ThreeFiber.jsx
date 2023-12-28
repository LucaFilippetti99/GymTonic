import React, { useRef, useState, Suspense } from "react";
import { Canvas, useLoader, useThree  } from "@react-three/fiber";
import { Environment, OrbitControls  } from "@react-three/drei";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

const CustomOrbitControls = () => {

  return (
    <OrbitControls
      enableZoom={false}
      enableRotate={true}
      enablePan={false}
      minPolarAngle={Math.PI / 2}
      maxPolarAngle={Math.PI / 2} 
    />
  );
};


const Model = () => {
  const gltf = useLoader(GLTFLoader, "./chad.gltf");

  const onModelClick = (e) => {
    e.stopPropagation(); 

    console.log("you clicked", e.object.name);
  };

  return (
    <>
      <primitive object={gltf.scene} onClick={onModelClick} />
    </>
  );
};

export default function ThreeFiber() {

  return (
    <div className="App" style={{ backgroundColor: 'silver' }}>
      <Canvas camera={{ position: [0, 0, 2] }}>
        <Suspense fallback={null}>
          <Model />
          <CustomOrbitControls  />
        </Suspense>
        <Environment preset="studio"/>
      </Canvas>
    </div>
  );
};
