import React, { useRef, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useLoader, useThree } from "@react-three/fiber";
import { Environment, OrbitControls  } from "@react-three/drei";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

const CustomOrbitControls = () => {
  const { camera } = useThree();

  camera.position.set(0, 1, 3)

  return (
    <OrbitControls
      enableZoom={false}
      enableRotate={false}
      enablePan={false}
      args={[camera]}
    />
  );
};


const Model = () => {
  
  const modelRef = useRef();
  const gltf = useLoader(GLTFLoader, "./chad.gltf");

  console.log("PIPPO", gltf);

  const modelPosition = [0, -0.75, 0];

  if (modelRef.current) {
    modelRef.current.position.set(modelPosition[0], modelPosition[1], modelPosition[2]);
    modelRef.current.userData.originalPosition = modelPosition.slice();
    modelRef.current.userData.fixed = true;
  }

  return (
    <>
      <primitive ref={modelRef} object={gltf.scene} onClick={(e) => console.log("HAI CLICCATO", e.object)} />
    </>
  );
};

export default function ThreeFiber() {
  return (
    <div className="App">
      <Canvas>
        <Suspense fallback={null}>
          <Model />
          <CustomOrbitControls />
        </Suspense>
        <Environment preset="studio" background />
      </Canvas>
    </div>
  );
};
