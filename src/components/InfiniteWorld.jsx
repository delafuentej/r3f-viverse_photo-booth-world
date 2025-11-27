import { BvhPhysicsBody, PrototypeBox } from "@react-three/viverse";
import { Text } from "@react-three/drei";

import useWorld, {
  GRID_CELL_SIZE,
  HALF_GRID_CELL_SIZE,
} from "../hooks/useWorld";

const InfiniteWorld = ({ ...props }) => {
  const gridPosition = useWorld((state) => state.gridPosition); //this follows the avatar
  const gridSize = useWorld((state) => state.gridSize);
  return (
    <group
      {...props}
      position-x={(-gridSize.x / 2) * GRID_CELL_SIZE + HALF_GRID_CELL_SIZE} // CENTER THE GRID
      position-z={(-gridSize.y / 2) * GRID_CELL_SIZE + HALF_GRID_CELL_SIZE} // CENTER THE GRID
      position-y={-0.5}
    >
      {/* As it is a two-dimensional grid, we only use the x and y axes, not z. depending on the size of the cell and the position in the grid. */}
      {Array.from({ length: gridSize.x }, (_, i) => i).map((x) =>
        Array.from({ length: gridSize.y }, (_, j) => j).map((y) => {
          const roomX = x + gridPosition.x - Math.floor(gridSize.x / 2);
          const roomY = y + gridPosition.y - Math.floor(gridSize.y / 2);
          return (
            <group
              key={`${x}-${y}`}
              position={[
                x * GRID_CELL_SIZE + gridPosition.x * GRID_CELL_SIZE,
                0,
                y * GRID_CELL_SIZE + gridPosition.y * GRID_CELL_SIZE,
              ]}
            >
              <BvhPhysicsBody kinematic>
                <PrototypeBox
                  color="#ffffff"
                  scale={[10, 0.5, 10]}
                  position={[0, -0.26, 0]}
                />
              </BvhPhysicsBody>
              <Text
                fontSize={1}
                position-y={0.01}
                rotation-x={-Math.PI / 2}
                fontWeight={"bold"}
                textAlign="center"
                lineHeight={1}
                receiveShadow
              >
                ROOM{"/n"}[{roomX}, {roomY}]
                <meshStandardMaterial color="white" />
              </Text>
            </group>
          );
        })
      )}
    </group>
  );
};

export default InfiniteWorld;
