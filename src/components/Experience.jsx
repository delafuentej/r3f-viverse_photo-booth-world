import { Suspense, useRef, useEffect } from "react";
import { Vector3 } from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import InfiniteWorld from "./InfiniteWorld";
import { BvhPhysicsBody, SimpleCharacter } from "@react-three/viverse";
import useWorld from "../hooks/useWorld";

const LIGHT_OFFSET = new Vector3(2, 5, 2);
const dummyVec = new Vector3();

export const Experience = () => {
  const avatar = useWorld((state) => state.avatar);
  const computeAvatarCell = useWorld((state) => state.computeAvatarCell);
  const scene = useThree((state) => state.scene);

  //refs
  const avatarRef = useRef();
  const directionalLightRef = useRef();

  useEffect(() => {
    scene.add(directionalLightRef.current.target);
  }, [directionalLightRef, scene]);

  useFrame(() => {
    if (avatarRef.current) {
      computeAvatarCell(avatarRef.current.position);

      directionalLightRef.current.target.position.set(
        avatarRef.current.position.x,
        avatarRef.current.position.y,
        avatarRef.current.position.z
      );
      directionalLightRef.current.position.copy(dummyVec);
    }
  });
  return (
    <>
      <OrbitControls />

      <directionalLight
        ref={directionalLightRef}
        intensity={1.2}
        position={[5, 10, 10]}
        castShadow
      />
      <ambientLight intensity={1} />

      <Suspense>
        <SimpleCharacter
          ref={avatarRef}
          model={
            avatar
              ? {
                  type: "vrm",
                  url: avatar?.vrmUrl,
                  castShadow: true,
                  receiveShadow: true,
                }
              : undefined
          }
        />
      </Suspense>
      <InfiniteWorld />
    </>
  );
};
