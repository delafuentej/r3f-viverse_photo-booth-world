import { Suspense, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, Sky } from "@react-three/drei";
import InfiniteWorld from "./InfiniteWorld";
import { BvhPhysicsBody, SimpleCharacter } from "@react-three/viverse";
import useWorld from "../hooks/useWorld";

export const Experience = () => {
  const avatar = useWorld((state) => state.avatar);
  const computeAvatarCell = useWorld((state) => state.computeAvatarCell);

  //refs
  const avatarRef = useRef();

  useFrame(() => {
    if (avatarRef.current) {
      computeAvatarCell(avatarRef.current.position);
    }
  });
  return (
    <>
      <OrbitControls />
      <Sky />
      <directionalLight intensity={1.2} position={[5, 10, 10]} castShadow />
      <ambientLight intensity={1} />

      <Suspense fallback={null}>
        <SimpleCharacter
          ref={avatarRef}
          model={
            avatar
              ? {
                  type: "vrm",
                  url: avatar.vrmUrl,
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
