import { useViverseAvatarList } from "@react-three/viverse";
import useWorld from "../../hooks/useWorld";
import { SAMPLE_AVATARS_LIST } from "../../data/sampleData";

const AvatarPicker = () => {
  const avatarList = useViverseAvatarList() || SAMPLE_AVATARS_LIST; // ; // || SAMPLE_AVATARS_LIST// Custom hook to fetch available avatars
  console.log("avatarList", avatarList);

  const avatar = useWorld((state) => state.avatar);
  const setAvatar = useWorld((state) => state.setAvatar);

  return avatarList.map((avatar) => (
    <div
      key={avatar.id}
      style={{ width: "64px", height: "64px", margin: "4px" }}
      onClick={() => setAvatar(avatar)}
    >
      <img
        src={avatar.headIconUrl}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
  ));
};

export default AvatarPicker;
