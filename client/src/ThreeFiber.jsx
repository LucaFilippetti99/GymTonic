import { Canvas } from "@react-three/fiber";
import { useLoader } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { Suspense } from "react";

const Model = () => {
    const gltf = useLoader(GLTFLoader, "./chad.gltf");
    return (
      <>
        <primitive object={gltf.scene} />
      </>
    );
  };

  export default function ThreeFiber() {
    return (
        <div className="App">
        <Canvas>
          <Suspense fallback={null}>
            <Model />
            <OrbitControls />
          </Suspense>
          <Environment preset="sunset" background />
        </Canvas>
        </div>
    );
  }