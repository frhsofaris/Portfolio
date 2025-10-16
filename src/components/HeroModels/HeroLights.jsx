import * as THREE from "three";

const HeroLights = () => (
    <>
        {/* lamp's light */}
        <spotLight
            position={[2, 5, 6]}
            angle={0.30}
            penumbra={0.4}
            intensity={100}
            color="white"
        />

        {/* bluish overhead lamp */}
        <spotLight
            position={[4, 5, 4]}
            angle={0.3}
            penumbra={0.5}
            intensity={40}
            color="#4cc9f0"
        />

        {/* soft daylight window light */}
        <directionalLight
            position={[3, 5, 2]}
            intensity={0.2}
            color="#fff8e7" // warm daylight
            castShadow
        />
        {/* soft fill so shadows aren’t pitch black */}
        <ambientLight intensity={0.2} color="#fffaf5" />


        {/* area light for soft moody fill */}
        <primitive
            object={new THREE.RectAreaLight("white", 8, 3, 2)}
            position={[1, 3, 4]}
            rotation={[-Math.PI / 4, Math.PI / 4, 0]}
            intensity={15}
        />

        {/* subtle point light for atmospheric tone */}
        <pointLight position={[0, 1, 0]} intensity={10} color="#7209b7" />
    </>
);

export default HeroLights;