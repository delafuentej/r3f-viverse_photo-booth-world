import React, { useMemo, Suspense } from "react";
import { Gltf, useGLTF, useTexture } from "@react-three/drei";
import useWorld from "../hooks/useWorld";

const Room = ({ x, y, ...props }) => {
  const { nodes, materials } = useGLTF("/models/room_pictures.glb");
  console.log("nodes", nodes);
  const photos = useWorld((state) => state.photos);

  const framePhotos = useMemo(() => {
    const key = `${x},${y}`;
    const roomPhotos = photos[key] || [];
    const urls = {};
    roomPhotos.forEach((photo) => {
      urls[photo.frame] = photo;
    });
  }, [photos, x, y]);
  return (
    <group {...props} dispose={null}>
      <Gltf
        src="/models/room.glb"
        // position={[x, 0, y]}
      />
      <mesh
        geometry={nodes.Picture_02.geometry}
        material={nodes.Picture_02.material}
        position={[0, 2.676, 0]}
        rotation={[-Math.PI / 2, 0, Math.PI / 2]}
      >
        <Suspense fallback={<PhotoMaterialLoading />}>
          <PhotoMaterial url={framePhotos?.["02"]?.photoUrl ?? ""} />
        </Suspense>
      </mesh>
      <mesh
        geometry={nodes.Picture_01.geometry}
        material={nodes.Picture_01.material}
        position={[0, 2.676, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <Suspense fallback={<PhotoMaterialLoading />}>
          <PhotoMaterial url={framePhotos?.["01"]?.photoUrl ?? ""} />
        </Suspense>
      </mesh>
      <mesh
        geometry={nodes.Picture_03.geometry}
        material={nodes.Picture_03.material}
        position={[0, 2.676, 0]}
        rotation={[-Math.PI / 2, 0, Math.PI / 2]}
      >
        <Suspense fallback={<PhotoMaterialLoading />}>
          <PhotoMaterial url={framePhotos?.["03"]?.photoUrl ?? ""} />
        </Suspense>
      </mesh>
      <mesh
        geometry={nodes.Picture_04.geometry}
        material={nodes.Picture_04.material}
        position={[0, 2.676, 0]}
        rotation={[-Math.PI / 2, 0, Math.PI / 2]}
      >
        <Suspense fallback={<PhotoMaterialLoading />}>
          <PhotoMaterial url={framePhotos?.["04"]?.photoUrl ?? ""} />
        </Suspense>
      </mesh>
      <mesh
        geometry={nodes.Picture_05.geometry}
        material={nodes.Picture_05.material}
        position={[0, 2.676, 0]}
        rotation={[-Math.PI / 2, 0, Math.PI / 2]}
      >
        <Suspense fallback={<PhotoMaterialLoading />}>
          <PhotoMaterial url={framePhotos?.["05"]?.photoUrl ?? ""} />
        </Suspense>
      </mesh>
      <mesh
        geometry={nodes.Picture_06.geometry}
        material={nodes.Picture_06.material}
        position={[0, 2.676, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <Suspense fallback={<PhotoMaterialLoading />}>
          <PhotoMaterial url={framePhotos?.["06"]?.photoUrl ?? ""} />
        </Suspense>
      </mesh>
      <mesh
        geometry={nodes.Picture_07.geometry}
        material={nodes.Picture_07.material}
        position={[0, 2.676, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <Suspense fallback={<PhotoMaterialLoading />}>
          <PhotoMaterial url={framePhotos?.["07"]?.photoUrl ?? ""} />
        </Suspense>
      </mesh>
      <mesh
        geometry={nodes.Picture_08.geometry}
        material={nodes.Picture_08.material}
        position={[0, 2.676, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <Suspense fallback={<PhotoMaterialLoading />}>
          <PhotoMaterial url={framePhotos?.["08"]?.photoUrl ?? ""} />
        </Suspense>
      </mesh>
    </group>
  );
};

const PhotoMaterial = ({ url }) => {
  const texture = useTexture(url || "/images/empty.webp");
  return <meshStandardMaterial map={texture} color={"white"} />;
};
const PhotoMaterialLoading = ({ url }) => {
  const texture = useTexture(url || "/images/loading.webp");
  return <meshStandardMaterial map={texture} color={"white"} />;
};

export default Room;
useGLTF.preload("/models/room.glb");
useGLTF.preload("/models/room_pictures.glb");
