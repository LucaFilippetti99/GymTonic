import React, { useRef, useState, Suspense } from "react";
import { Canvas, useLoader, useThree  } from "@react-three/fiber";
import { Environment, OrbitControls  } from "@react-three/drei";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import * as THREE from 'three';

const CustomOrbitControls = ({camera}) => {

  return (
    <OrbitControls
      enableZoom={false}
      enableRotate={true}
      enablePan={false}
      args={[camera]}
    />
  );
};


const Model = ({camera}) => {

  const modelRef = useRef();
  const gltf = useLoader(GLTFLoader, "./chad.gltf");
  console.log("CHAD", gltf);

  //const [clickedObject, setClickedObject] = useState(null);

  const onModelClick = (e) => {
    //e.stopPropagation(); 
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(
      (e.clientX / window.innerWidth) * 2 - 1, // Coordinate X normalizzate per il raycaster
      -(e.clientY / window.innerHeight) * 2 + 1 // Coordinate Y normalizzate per il raycaster
    );
    raycaster.setFromCamera(pointer, camera);

    const intersects = raycaster.intersectObject(modelRef.current, true);

    if (intersects.length > 0) {
      const firstIntersectedObject = intersects[0].object;
      console.log("HAI CLICCATO", firstIntersectedObject);
      //setClickedObject(firstIntersectedObject);
      //TODO: do something with the clicked object
    }
  };

  return (
    <>
      <primitive ref={modelRef} object={gltf.scene} onClick={onModelClick} />
    </>
  );
};

const CameraWrapper = () => {
  const { camera } = useThree(); 
  camera.position.set(0, 0.5, 2.2);

  return (
    <>
      <Model camera={camera} />
      <CustomOrbitControls camera={camera} />
    </>
  );
};

export default function ThreeFiber() {

  return (
    <div className="App">
      <Canvas>
        <Suspense fallback={null}>
          <CameraWrapper />
        </Suspense>
        <Environment preset="studio" background />
      </Canvas>
    </div>
  );
};
