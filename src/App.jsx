import { Canvas } from "@react-three/fiber";
import { Viverse } from "@react-three/viverse";
import { Experience } from "./components/Experience.jsx";
import UI from "./components/ui/UI.jsx";

export default function App() {
  return (
    <Viverse clientId={import.meta.env.VITE_VIVERSE_APP_ID}>
      <UI />
      <Canvas camera={{ fov: 30, position: [3, 3, 3] }} shadows>
        <color attach="background" args={["#ececec"]} />
        <Experience />
      </Canvas>
    </Viverse>
  );
}
