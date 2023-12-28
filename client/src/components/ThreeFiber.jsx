import React, {Suspense, useState  } from "react";
import { Canvas, useLoader} from "@react-three/fiber";
import { Environment, OrbitControls  } from "@react-three/drei";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import PopupHP from "./PopUpHomepage";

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


const Model = ({ onModelClick }) => {
  const gltf = useLoader(GLTFLoader, "./chad.gltf");

  return (
    <primitive object={gltf.scene} onClick={onModelClick} />
  );
};

export default function ThreeFiber() {
  const [popupOpen, setPopupOpen] = useState(false);
  const [exerciseName, setExerciseName] = useState('');

  const handleModelClick = (e) => {
    e.stopPropagation(); 
    const clickedObject = e.object.name;
    console.log("you clicked", clickedObject);
    setExerciseName(clickedObject);
    setPopupOpen(true);
  };

  const closePopup = () => {
    setPopupOpen(false);
    setExerciseName('');
  };


  return (
    <div className="App" style={{ backgroundColor: 'white' }}>
      <PopupHP
        open={popupOpen}
        handleClose={closePopup}
        title={`Exercise: ${exerciseName}`}
        content={<p>Content specific to {exerciseName}</p>}
      />
      <Canvas camera={{ position: [0, 0, 2] }}>
        <Suspense fallback={null}>
          <Model onModelClick={handleModelClick}/>
          <CustomOrbitControls  />
        </Suspense>
        <Environment preset="studio"/>
      </Canvas>
    </div>
  );
}
