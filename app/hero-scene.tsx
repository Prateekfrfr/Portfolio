"use client";

import { PerspectiveCamera } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type TiltTarget = { x: number; y: number };
type FileId = "changed" | "middleware" | "api" | "dashboard" | "middleware-test" | "me-test";
type Props = {
  activeFile: FileId | null;
  onFirstFrame: () => void;
  registerInvalidate: (invalidate: (() => void) | null) => void;
  reducedMotion: boolean;
  replay: number;
  tiltTarget: { current: TiltTarget };
};

type NodeDefinition = {
  id: string;
  position: readonly [number, number, number];
  color: "changed" | "affected" | "tests";
  lift: number;
  start: number;
  end: number;
};

const nodeDefinitions: NodeDefinition[] = [
  { id: "changed", position: [-2.7, 0, 0], color: "changed", lift: 0.66, start: 0.5, end: 1 },
  { id: "middleware", position: [-0.15, 0, -1.6], color: "affected", lift: 0.42, start: 1, end: 1.22 },
  { id: "api", position: [0.1, 0, 0], color: "affected", lift: 0.42, start: 1.22, end: 1.45 },
  { id: "dashboard", position: [0.15, 0, 1.6], color: "affected", lift: 0.42, start: 1.45, end: 1.68 },
  { id: "middleware-test", position: [2.65, 0, -1.6], color: "tests", lift: 0.38, start: 1.7, end: 2.05 },
  { id: "me-test", position: [2.75, 0, 0.1], color: "tests", lift: 0.38, start: 2.05, end: 2.4 },
];

const lineDefinitions = [
  { start: 0, end: 1, time: 1, duration: 0.24, source: 0, target: 1 },
  { start: 0, end: 2, time: 1.22, duration: 0.24, source: 0, target: 2 },
  { start: 0, end: 3, time: 1.45, duration: 0.25, source: 0, target: 3 },
  { start: 1, end: 4, time: 1.7, duration: 0.33, source: 1, target: 4 },
  { start: 2, end: 5, time: 2.05, duration: 0.35, source: 2, target: 5 },
];

const tilePositions = Array.from({ length: 56 }, (_, index) => ({
  x: (index % 8) * 1.38 - 4.83,
  z: Math.floor(index / 8) * 1.28 - 3.2,
  delay: (index % 8 + Math.floor(index / 8)) * 0.008,
}));

function readPalette() {
  const styles = getComputedStyle(document.documentElement);
  return {
    page: styles.getPropertyValue("--page").trim() || "#191a16",
    raised: styles.getPropertyValue("--raised").trim() || "#292b24",
    changed: styles.getPropertyValue("--changed").trim() || "#e6a15c",
    affected: styles.getPropertyValue("--affected").trim() || "#c5d091",
    tests: styles.getPropertyValue("--tests").trim() || "#8fa393",
  };
}

function easer(value: number) {
  const t = THREE.MathUtils.clamp(value, 0, 1);
  return 1 - (1 - t) ** 3;
}

function activeForNode(nodeId: string, activeFile: FileId | null) {
  if (!activeFile || activeFile === "changed") return true;
  if (activeFile === "middleware") return nodeId === "changed" || nodeId === "middleware" || nodeId === "middleware-test";
  if (activeFile === "api") return nodeId === "changed" || nodeId === "api" || nodeId === "me-test";
  if (activeFile === "dashboard") return nodeId === "changed" || nodeId === "dashboard";
  if (activeFile === "middleware-test") return nodeId === "changed" || nodeId === "middleware" || nodeId === "middleware-test";
  return nodeId === "changed" || nodeId === "api" || nodeId === "me-test";
}

function activeForLine(index: number, activeFile: FileId | null) {
  if (!activeFile || activeFile === "changed") return true;
  if (activeFile === "middleware" || activeFile === "middleware-test") return index === 0 || index === 3;
  if (activeFile === "api" || activeFile === "me-test") return index === 1 || index === 4;
  return index === 2;
}

function Scene({
  activeFile,
  onFirstFrame,
  reducedMotion,
  replay,
  tiltTarget,
}: Omit<Props, "registerInvalidate">) {
  const floor = useRef<THREE.InstancedMesh>(null);
  const nodeMeshes = useRef<Array<THREE.Mesh | null>>([]);
  const tiltGroup = useRef<THREE.Group>(null);
  const startedAt = useRef<number | null>(null);
  const ready = useRef(false);
  const elapsed = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const [palette, setPalette] = useState({ page: "#191a16", raised: "#292b24", changed: "#e6a15c", affected: "#c5d091", tests: "#8fa393" });
  const lineObjects = useMemo(() => lineDefinitions.map((line) => {
    const start = nodeDefinitions[line.start].position;
    const end = nodeDefinitions[line.end].position;
    const from = new THREE.Vector3(start[0], 0.46, start[2]);
    const to = new THREE.Vector3(end[0], 0.38, end[2]);
    const middle = new THREE.Vector3((from.x + to.x) / 2, 1.1, (from.z + to.z) / 2);
    const geometry = new THREE.BufferGeometry().setFromPoints(new THREE.CatmullRomCurve3([from, middle, to]).getPoints(40));
    geometry.setDrawRange(0, 0);
    const material = new THREE.LineBasicMaterial({ color: "#e6a15c", transparent: true, opacity: 1, depthTest: false });
    return new THREE.Line(geometry, material);
  }), []);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const update = () => setPalette(readPalette());
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    startedAt.current = null;
    ready.current = false;
    invalidate();
  }, [invalidate, replay, reducedMotion]);

  useFrame((state, delta) => {
    if (startedAt.current === null) startedAt.current = state.clock.elapsedTime;
    elapsed.current = reducedMotion ? 2.4 : state.clock.elapsedTime - startedAt.current;
    const time = elapsed.current;

    if (floor.current) {
      tilePositions.forEach((tile, index) => {
        const reveal = reducedMotion ? 1 : easer((time - tile.delay) / 0.42);
        dummy.position.set(tile.x, -0.05, tile.z);
        dummy.scale.set(1, Math.max(0.01, reveal), 1);
        dummy.updateMatrix();
        floor.current?.setMatrixAt(index, dummy.matrix);
        const color = new THREE.Color(palette.page).lerp(new THREE.Color(palette.raised), 0.58 * reveal);
        floor.current?.setColorAt(index, color);
      });
      floor.current.instanceMatrix.needsUpdate = true;
      if (floor.current.instanceColor) floor.current.instanceColor.needsUpdate = true;
    }

    nodeDefinitions.forEach((node, index) => {
      const mesh = nodeMeshes.current[index];
      if (!mesh) return;
      const raise = reducedMotion ? 1 : easer((time - node.start) / Math.max(0.01, node.end - node.start));
      mesh.position.set(node.position[0], 0.14 + raise * node.lift, node.position[2]);
      const lit = activeForNode(node.id, activeFile);
      const material = mesh.material as THREE.MeshStandardMaterial;
      material.opacity = lit ? 1 : 0.18;
      material.transparent = !lit;
    });

    lineObjects.forEach((line, index) => {
      const definition = lineDefinitions[index];
      const amount = reducedMotion ? 1 : easer((time - definition.time) / definition.duration);
      const total = line.geometry.getAttribute("position").count;
      line.geometry.setDrawRange(0, Math.max(0, Math.ceil(total * amount)));
      const material = line.material as THREE.LineBasicMaterial;
      material.color.set(index < 3 ? palette.changed : palette.tests);
      material.opacity = activeForLine(index, activeFile) ? 1 : 0.12;
    });

    if (tiltGroup.current) {
      if (reducedMotion) {
        tiltGroup.current.rotation.x = tiltTarget.current.x;
        tiltGroup.current.rotation.z = tiltTarget.current.y;
      } else {
        tiltGroup.current.rotation.x = THREE.MathUtils.damp(tiltGroup.current.rotation.x, tiltTarget.current.x, 5, delta);
        tiltGroup.current.rotation.z = THREE.MathUtils.damp(tiltGroup.current.rotation.z, tiltTarget.current.y, 5, delta);
        if (Math.abs(tiltGroup.current.rotation.x - tiltTarget.current.x) > 0.001 || Math.abs(tiltGroup.current.rotation.z - tiltTarget.current.y) > 0.001) {
          state.invalidate();
        }
      }
    }

    if (!ready.current) {
      ready.current = true;
      onFirstFrame();
    }
    if (!reducedMotion && time < 2.4) state.invalidate();
  });

  return (
    <>
      <color attach="background" args={[palette.page]} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[-4, 8, 6]} intensity={2.4} />
      <PerspectiveCamera makeDefault position={[0, 8.6, 10.5]} fov={36} onUpdate={(camera) => camera.lookAt(0, 0, 0)} />
      <group ref={tiltGroup}>
        <instancedMesh ref={floor} args={[undefined, undefined, tilePositions.length]} frustumCulled={false}>
          <boxGeometry args={[1.2, 0.18, 0.82]} />
          <meshStandardMaterial color="white" roughness={1} />
        </instancedMesh>
        {nodeDefinitions.map((node, index) => (
          <mesh
            key={node.id}
            ref={(mesh) => { nodeMeshes.current[index] = mesh; }}
            position={[node.position[0], 0.14, node.position[2]]}
          >
            <boxGeometry args={[1.35, node.id === "changed" ? 0.9 : 0.66, 0.92]} />
            <meshStandardMaterial color={palette[node.color]} roughness={0.82} />
          </mesh>
        ))}
        {lineObjects.map((line, index) => <primitive key={index} object={line} />)}
      </group>
    </>
  );
}

export function HeroScene(props: Props) {
  const { registerInvalidate, ...sceneProps } = props;
  return (
    <Canvas
      className="impact-canvas"
      aria-hidden="true"
      frameloop="demand"
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      fallback={null}
    >
      <Scene {...sceneProps} />
      <InvalidateRegistration registerInvalidate={registerInvalidate} />
    </Canvas>
  );
}

function InvalidateRegistration({ registerInvalidate }: { registerInvalidate: Props["registerInvalidate"] }) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    registerInvalidate(invalidate);
    return () => registerInvalidate(null);
  }, [invalidate, registerInvalidate]);
  return null;
}
