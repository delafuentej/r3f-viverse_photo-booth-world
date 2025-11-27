import AvatarPicker from "./AvatarPicker";
import { useViverseProfile, useViverseLogin } from "@react-three/viverse";

const UI = () => {
  const user = useViverseProfile() || {
    name: "Anonymous",
    activeAvatar: { headIconUrl: "https://picsum.photos/200" },
    anonymous: true,
  };
  console.log("user profile", user);

  const login = useViverseLogin();
  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        zIndex: 100,
      }}
    >
      {user.anonymous && (
        <button style={{ margin: 8 }} onClick={login}>
          Login
        </button>
      )}
      <AvatarPicker />
    </div>
  );
};

export default UI;
