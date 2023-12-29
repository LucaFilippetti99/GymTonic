import React, {Suspense, useState  } from "react";
import { Canvas, useLoader} from "@react-three/fiber";
import { Environment, OrbitControls  } from "@react-three/drei";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import PopupHP from "./PopUpHomepage";
import ExerciseList from "./ExerciseList";
import { Avatar, Typography} from "@mui/material";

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

export default function ThreeFiber(props) {

  const {muscleGroups, exercises} = props;

  const [popupOpen, setPopupOpen] = useState(false);
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState('');
  const [selectedExercises, setSelectedExercises] = useState([]);

  const handleModelClick = (e) => {
    e.stopPropagation(); 
    const clickedObject = e.object.name;

    const muscleGroupSel = muscleGroups.find(musclegroup => musclegroup.musclegroup === clickedObject);
    
    const filteredExercises = exercises.filter(e => e.idmusclegroup === muscleGroupSel.idmusclegroup);

    setSelectedMuscleGroup(clickedObject);
    setSelectedExercises(filteredExercises);
    setPopupOpen(true);
  };

  const closePopup = () => {
    setPopupOpen(false);
  };



  return (
    <div className="App" style={{ backgroundColor: 'white' }}>
      <Avatar
        src="./logoGymTonic.svg" 
        alt="Logo"
        style={{
          position: 'absolute',
          top: '7px', 
          left: '15px', 
          width: '45px', 
          height: 'auto', 
          zIndex: 9999, 
        }}/>
      <div style={{ position: 'absolute', bottom: '80px', width: '100%', textAlign: 'center' }}>
        <Typography fontWeight="bold">
          Tap on one muscle group to get started
        </Typography>
      </div>
      <PopupHP
        open={popupOpen}
        handleClose={closePopup}
        title={selectedMuscleGroup}
        content={<ExerciseList exercises={selectedExercises} />}               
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
