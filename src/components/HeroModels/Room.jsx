import React, { useRef } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import { EffectComposer, SelectiveBloom } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

export function Room(props) {
    const { nodes, materials } = useGLTF("./models/optimized-room.glb");
    const screensRef = useRef();
    const matcapTexture = useTexture("./images/textures/mat1.png");

    const curtainMaterial = new THREE.MeshPhongMaterial({
        color: "white", // soft peachy beige
        emissive: "#f9e0d9",
        emissiveIntensity: 0.05,
    });

    const bodyMaterial = new THREE.MeshPhongMaterial({
        map: matcapTexture,
        color: "#eae7dc", // warm ivory base
        shininess: 10,
    });

    const tableMaterial = new THREE.MeshPhongMaterial({
        color: "#f9f9f9", // clean white table
        shininess: 25,
    });

    const radiatorMaterial = new THREE.MeshPhongMaterial({
        color: "#f7f7f7",
        emissive: "#fff3e0",
        emissiveIntensity: 0.1,
    });

    const compMaterial = new THREE.MeshStandardMaterial({
        color: "#1a1a1a", // matte black
        metalness: 0.3,
        roughness: 0.6,
    });


    const pillowMaterial = new THREE.MeshPhongMaterial({
        color: "#cdb4db", // soft lilac
        emissive: "#f0e1f5",
        emissiveIntensity: 0.05,
    });

    const chairMaterial = new THREE.MeshPhongMaterial({
        color: "#2b2b2b", // soft charcoal
        shininess: 5,
    });

    const monitorMaterial = new THREE.MeshStandardMaterial({
        color: "#1a1a1a", // matte black frame
        emissiveIntensity: 0.25,
        metalness: 0.3,
        roughness: 0.6,
    });

    const keyboardMaterial = new THREE.MeshStandardMaterial({
        color: "#white", // soft grey-white keys
        roughness: 0.4,
        metalness: 0.1,
        emissive: "#ffffff",
        emissiveIntensity: 0.05,
    });

    const mouseMaterial = new THREE.MeshStandardMaterial({
        color: "#white", // matte black mouse
        roughness: 0.5,
        metalness: 0.2,
    });

    const mousepadMaterial = new THREE.MeshStandardMaterial({
        color: "#1a1a1a", // deep black / charcoal pad
        roughness: 0.7,
        metalness: 0.05,
    });

    const tabletMaterial = new THREE.MeshStandardMaterial({
        color: "#1c1c1c", // deep neutral black
        metalness: 0.5,
        roughness: 0.3,
        emissive: "#000000",
    });


    return (
        <group {...props} dispose={null}>
            <EffectComposer>
                <SelectiveBloom
                    selection={screensRef}
                    intensity={1} // Strength of the bloom
                    luminanceThreshold={0.2} // Minimum luminance needed
                    luminanceSmoothing={0.9} // Smooth transition
                    blendFunction={BlendFunction.ADD} // How it blends
                />
            </EffectComposer>

            <mesh
                geometry={nodes._________6_blinn1_0.geometry} material={curtainMaterial}
            />

            <mesh geometry={nodes.body1_blinn1_0.geometry} material={bodyMaterial} />

            <mesh geometry={nodes.cabin_blinn1_0.geometry} material={tableMaterial} />

            <mesh geometry={nodes.chair_body_blinn1_0.geometry} material={chairMaterial} />

            <mesh geometry={nodes.comp_blinn1_0.geometry} material={compMaterial} />

            <mesh ref={screensRef} geometry={nodes.emis_lambert1_0.geometry} material={materials.lambert1} />

            <mesh geometry={nodes.handls_blinn1_0.geometry} material={materials.blinn1} />

            <mesh geometry={nodes.keyboard_blinn1_0.geometry} material={keyboardMaterial} />

            <mesh geometry={nodes.miuse_blinn1_0.geometry} material={mouseMaterial} />

            <mesh geometry={nodes.kovrik_blinn1_0.geometry} material={mousepadMaterial} />

            <mesh
                geometry={nodes.kovrik_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.lamp_bl_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.lamp_white_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.monitor2_blinn1_0.geometry}
                material={monitorMaterial}
            />
            <mesh
                geometry={nodes.monitor3_blinn1_0.geometry}
                material={monitorMaterial}
            />
            <mesh
                geometry={nodes.pCylinder5_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.pillows_blinn1_0.geometry}
                material={pillowMaterial}
            />
            <mesh
                geometry={nodes.polySurface53_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.radiator_blinn1_0.geometry}
                material={radiatorMaterial}
            />
            <mesh
                geometry={nodes.radiator_blinn1_0001.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.railing_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.red_bttns_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.red_vac_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.stylus_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh geometry={nodes.table_blinn1_0.geometry} material={tableMaterial} />

            <mesh geometry={nodes.tablet_blinn1_0.geometry} material={tabletMaterial} />

            <mesh
                geometry={nodes.triangle_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.vac_black_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.vacuum1_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.vacuumgrey_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.vires_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.window_blinn1_0.geometry}
                material={materials.blinn1}
            />
            <mesh
                geometry={nodes.window4_phong1_0.geometry}
                material={materials.phong1}
            />
        </group>
    );
}

useGLTF.preload("./models/optimized-room.glb");