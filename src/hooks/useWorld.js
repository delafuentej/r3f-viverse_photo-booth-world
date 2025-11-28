import { create } from "zustand";
import { Vector3 } from "three";
import { SAMPLE_AVATARS_LIST } from "../data/sampleData";

export const GRID_CELL_SIZE = 14.88;
export const HALF_GRID_CELL_SIZE = GRID_CELL_SIZE / 2;

const useWorld = create((set, get) => ({
  avatar: SAMPLE_AVATARS_LIST[0],
  setAvatar: (avatar) => set({ avatar }),
  avatarPosition: new Vector3(0, 0, 0),
  gridPosition: { x: 0, y: 0 },
  gridSize: { x: 3, y: 3 },

  computeAvatarCell: (position) => {
    const newCellX = Math.floor(
      (position.x + HALF_GRID_CELL_SIZE) / GRID_CELL_SIZE
    );
    const newCellZ = Math.floor(
      (position.z + HALF_GRID_CELL_SIZE) / GRID_CELL_SIZE
    );
    //to detect whether we have reached a new cell
    const { gridPosition } = get();
    if (newCellX !== gridPosition.x || newCellZ !== gridPosition.y) {
      set({ gridPosition: { x: newCellX, y: newCellZ } });
    }
    get().avatarPosition.copy(position);
  },
  gl: null,
  setGl: (gl) => set({ gl }),
  photos: {},
  hoveredFrame: null,
  setHoveredFrame: (frame) => set({ hoveredFrame: frame }),
}));

export default useWorld;
