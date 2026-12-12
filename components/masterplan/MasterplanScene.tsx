"use client";

import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { Plot, Project } from "@/lib/projects";
import PlotMesh from "./PlotMesh";

const GAP = 0.18;
const CELL = 1.6;

interface Props {
  project: Project;
  plots: Plot[];
  selectedId: string | null;
  onSelect: (plot: Plot) => void;
}

function Layout({ project, plots, selectedId, onSelect }: Props) {
  const cells = useMemo(() => {
    const offsetX = ((project.gridX - 1) * (CELL + GAP)) / 2;
    const offsetY = ((project.gridY - 1) * (CELL + GAP)) / 2;
    return plots.map((plot, i) => {
      const x = i % project.gridX;
      const y = Math.floor(i / project.gridX);
      return {
        plot,
        position: [
          x * (CELL + GAP) - offsetX,
          y * (CELL + GAP) - offsetY,
          0,
        ] as [number, number, number],
      };
    });
  }, [plots, project.gridX, project.gridY]);

  return (
    <>
      {/* ground */}
      <mesh position={[0, 0, -0.2]} receiveShadow>
        <planeGeometry
          args={[
            project.gridX * (CELL + GAP) + 1.5,
            project.gridY * (CELL + GAP) + 1.5,
          ]}
        />
        <meshStandardMaterial color="#DCEFFB" />
      </mesh>

      {cells.map(({ plot, position }) => (
        <PlotMesh
          key={plot.id}
          plot={plot}
          position={position}
          size={[CELL, CELL]}
          selected={plot.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </>
  );
}

export default function MasterplanScene(props: Props) {
  return (
    <Canvas
      shadows
      camera={{ position: [0, -9, 9], fov: 42 }}
      dpr={[1, 1.75]}
      className="touch-none"
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, -4, 8]} intensity={1.1} castShadow />
      <Suspense fallback={null}>
        <Layout {...props} />
      </Suspense>
      <OrbitControls
        enablePan={false}
        minDistance={6}
        maxDistance={16}
        minPolarAngle={0.15}
        maxPolarAngle={Math.PI / 2.4}
        enableDamping
        dampingFactor={0.12}
      />
    </Canvas>
  );
}
