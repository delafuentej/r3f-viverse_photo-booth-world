import { Suspense } from "react";

import { OrbitControls, Sky } from "@react-three/drei";
import {
  BvhPhysicsBody,
  PrototypeBox,
  SimpleCharacter,
} from "@react-three/viverse";
import useWorld from "../hooks/useWorld";

export const Experience = () => {
  const avatar = useWorld((state) => state.avatar);
  return (
    <>
      <OrbitControls />
      <Sky />
      <directionalLight intensity={1.2} position={[5, 10, 10]} castShadow />
      <ambientLight intensity={1} />

      <Suspense fallback={null}>
        <SimpleCharacter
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
      <BvhPhysicsBody>
        {/* Main ground */}
        <PrototypeBox
          color="#ffffff"
          scale={[10, 0.5, 10]}
          position={[0, -2, 0]}
        />
        {/* Platforms */}
        <PrototypeBox color="#cccccc" scale={[2, 1, 3]} position={[4, 0, 0]} />
        <PrototypeBox
          color="#ffccff"
          scale={[3, 1, 3]}
          position={[3, 1.5, -1]}
        />
        <PrototypeBox
          color="#ccffff"
          scale={[2, 0.5, 3]}
          position={[2, 2.5, -3]}
        />
        <PrototypeBox
          color="#ffccff"
          scale={[2, 1, 3]}
          position={[-3, 0, -2]}
        />
        <PrototypeBox color="#ccffff" scale={[1, 1, 4]} position={[0, -1, 0]} />
        <PrototypeBox
          color="#ffffcc"
          scale={[4, 1, 1]}
          position={[0, 3.5, 0]}
        />
      </BvhPhysicsBody>
    </>
  );
};
