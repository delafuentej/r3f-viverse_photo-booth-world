import { Canvas } from "@react-three/fiber";
import { Viverse } from "@react-three/viverse";
import { Experience } from "./components/Experience.jsx";
import UI from "./components/ui/UI.jsx";

export default function App() {
  console.log("clientID", import.meta.env.VITE_VIVERSE_APP_ID);
  return (
    <Viverse clientId={import.meta.env.VITE_VIVERSE_APP_ID}>
      <UI />
      <Canvas
        camera={{ fov: 30, position: [3, 3, 3] }}
        gl={{ preserveDrawingBuffer: true }}
      >
        <color attach="background" args={["#ececec"]} />
        <fog attach="fog" color="#151118" near={16} far={22} />
        <Experience />
      </Canvas>
    </Viverse>
  );
}
