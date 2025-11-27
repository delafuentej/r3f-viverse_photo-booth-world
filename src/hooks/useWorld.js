import { create } from "zustand";
import { SAMPLE_AVATARS_LIST } from "../data/sampleData";

const useWorld = create((set, get) => ({
  avatar: SAMPLE_AVATARS_LIST[0],
  setAvatar: (avatar) => set({ avatar }),
}));

export default useWorld;
