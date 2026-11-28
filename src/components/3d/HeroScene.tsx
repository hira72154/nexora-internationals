
"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ThemeMode } from "@/types";

interface SceneProps {
  theme: ThemeMode;
}

type GeoPoint = [number, number];

function globePoint(lat: number, lon: number, radius: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;

  return new THREE.Vector3(
    -radius * Math.cos(theta) * Math.sin(phi),
    radius * Math.cos(phi),
    radius * Math.sin(theta) * Math.sin(phi)
  );
}

function makeGeometry(points: number[]) {
  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(points, 3)
  );

  return geometry;
}

function insidePolygon(
  lat: number,
  lon: number,
  polygon: GeoPoint[]
) {
  let inside = false;

  for (
    let i = 0, j = polygon.length - 1;
    i < polygon.length;
    j = i++
  ) {
    const [yi, xi] = polygon[i];
    const [yj, xj] = polygon[j];

    const intersects =
      (yi > lat) !== (yj > lat) &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;

    if (intersects) inside = !inside;
  }

  return inside;
}

/* -----------------------------------------
   ORBITAL SYSTEM
------------------------------------------ */

function OrbitalSystem({ theme }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const satelliteRefs = useRef<(THREE.Group | null)[]>([]);
  const trailRefs = useRef<(THREE.Mesh | null)[]>([]);

  const isDark = theme === "dark";

  const orbitals = useMemo(
    () => [
      {
        radiusX: 1.86,
        radiusY: 1.28,
        rotation: [0.75, 0.15, -0.48] as [number, number, number],
        speed: 0.48,
        phase: 0,
        color: "#38bdf8",
        satelliteSize: 0.065,
      },
      {
        radiusX: 1.72,
        radiusY: 1.48,
        rotation: [-0.65, 0.8, 0.5] as [number, number, number],
        speed: -0.36,
        phase: 2.2,
        color: "#93c5fd",
        satelliteSize: 0.045,
      },
      {
        radiusX: 1.95,
        radiusY: 1.12,
        rotation: [1.1, -0.6, 0.25] as [number, number, number],
        speed: 0.28,
        phase: 4.2,
        color: "#67e8f9",
        satelliteSize: 0.052,
      },
    ],
    []
  );

  const orbitGeometries = useMemo(
    () =>
      orbitals.map((orbit) => {
        const curve = new THREE.EllipseCurve(
          0,
          0,
          orbit.radiusX,
          orbit.radiusY,
          0,
          Math.PI * 2,
          false,
          0
        );

        const points = curve.getPoints(240).map(
          (point) => new THREE.Vector3(point.x, point.y, 0)
        );

        return new THREE.BufferGeometry().setFromPoints(points);
      }),
    [orbitals]
  );

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(time * 0.12) * 0.045;

      groupRef.current.rotation.x =
        Math.sin(time * 0.16) * 0.035;
    }

    orbitals.forEach((orbit, index) => {
      const angle = time * orbit.speed + orbit.phase;

      const x = Math.cos(angle) * orbit.radiusX;
      const y = Math.sin(angle) * orbit.radiusY;

      const satellite = satelliteRefs.current[index];

      if (satellite) {
        satellite.position.set(x, y, 0);
      }

      const trail = trailRefs.current[index];

      if (trail) {
        trail.rotation.z = angle;
        trail.scale.x = 0.7 + Math.sin(time * 2 + index) * 0.12;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {orbitals.map((orbit, index) => (
        <group
          key={index}
          rotation={orbit.rotation}
        >
          {/* Elliptical orbital path */}
          <line geometry={orbitGeometries[index]}>
            <lineBasicMaterial
              color={orbit.color}
              transparent
              opacity={isDark ? 0.48 : 0.36}
              depthWrite={false}
            />
          </line>

          {/* Inner luminous orbital path */}
          <mesh
            ref={(node) => {
              trailRefs.current[index] = node;
            }}
            position={[0, 0, 0.006]}
          >
            <torusGeometry args={[1, 0.003, 4, 160]} />
            <meshBasicMaterial
              color={orbit.color}
              transparent
              opacity={0.32}
            />
          </mesh>

          {/* Moving satellite */}
          <group
            ref={(node) => {
              satelliteRefs.current[index] = node;
            }}
          >
            {/* Main satellite */}
            <mesh>
              <sphereGeometry
                args={[orbit.satelliteSize, 24, 24]}
              />
              <meshBasicMaterial color={orbit.color} />
            </mesh>

            {/* Satellite glow */}
            <mesh scale={2.8}>
              <sphereGeometry
                args={[orbit.satelliteSize, 20, 20]}
              />
              <meshBasicMaterial
                color={orbit.color}
                transparent
                opacity={0.16}
                depthWrite={false}
              />
            </mesh>

            {/* Small satellite core */}
            <mesh scale={0.35}>
              <sphereGeometry args={[orbit.satelliteSize, 16, 16]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
}

/* -----------------------------------------
   ANIMATED DIGITAL GLOBE
------------------------------------------ */

function DigitalGlobe({ theme }: SceneProps) {
  const globeRef = useRef<THREE.Group>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const networkMaterialRef = useRef<THREE.LineBasicMaterial>(null);

  const isDark = theme === "dark";

  const colors = useMemo(
    () => ({
      ocean: isDark ? "#082b55" : "#a8c9e9",
      grid: isDark ? "#38bdf8" : "#155799",
      land: isDark ? "#65c9ff" : "#155799",
      network: isDark ? "#7dd3fc" : "#2563eb",
      glow: isDark ? "#0284c7" : "#60a5fa",
      particles: isDark ? "#bae6fd" : "#2563eb",
      accent: isDark ? "#67e8f9" : "#0875c9",
    }),
    [isDark]
  );

  // Latitude and longitude grid.
  const gridGeometry = useMemo(() => {
    const vertices: number[] = [];
    const radius = 1.258;
    const steps = 120;

    for (let lat = -75; lat <= 75; lat += 10) {
      for (let i = 0; i < steps; i++) {
        const lon1 = (i / steps) * 360 - 180;
        const lon2 = ((i + 1) / steps) * 360 - 180;

        const a = globePoint(lat, lon1, radius);
        const b = globePoint(lat, lon2, radius);

        vertices.push(...a.toArray(), ...b.toArray());
      }
    }

    for (let lon = -180; lon < 180; lon += 10) {
      for (let i = 0; i < steps; i++) {
        const lat1 = (i / steps) * 180 - 90;
        const lat2 = ((i + 1) / steps) * 180 - 90;

        const a = globePoint(lat1, lon, radius);
        const b = globePoint(lat2, lon, radius);

        vertices.push(...a.toArray(), ...b.toArray());
      }
    }

    return makeGeometry(vertices);
  }, []);

  // Digital continents.
  const landGeometry = useMemo(() => {
    const polygons: GeoPoint[][] = [
      [
        [72, -165], [70, -135], [58, -125], [52, -110],
        [48, -95], [30, -82], [10, -78], [8, -100],
        [22, -115], [35, -130], [55, -150],
      ],
      [
        [12, -80], [5, -72], [-5, -68], [-20, -62],
        [-35, -70], [-55, -68], [-45, -78], [-20, -80],
      ],
      [
        [70, -10], [70, 40], [55, 65], [48, 40],
        [35, 30], [35, 5], [50, -10],
      ],
      [
        [35, -18], [35, 15], [20, 40], [5, 48],
        [-15, 42], [-35, 20], [-30, -5], [-5, -18],
        [15, -15],
      ],
      [
        [70, 40], [70, 145], [55, 165], [45, 135],
        [30, 120], [10, 110], [5, 75], [25, 55],
        [45, 45],
      ],
      [
        [-10, 110], [-12, 155], [-28, 155],
        [-42, 145], [-40, 115], [-25, 112],
      ],
    ];

    const positions: number[] = [];

    for (let lat = -55; lat <= 75; lat += 2.5) {
      for (let lon = -180; lon <= 180; lon += 2.5) {
        if (
          polygons.some((polygon) =>
            insidePolygon(lat, lon, polygon)
          )
        ) {
          const point = globePoint(lat, lon, 1.273);
          positions.push(...point.toArray());
        }
      }
    }

    return makeGeometry(positions);
  }, []);

  // Network nodes and connections.
  const network = useMemo(() => {
    const count = 220;
    const positions: THREE.Vector3[] = [];

    for (let i = 0; i < count; i++) {
      const y = 1 - (2 * (i + 0.5)) / count;
      const radius = Math.sqrt(1 - y * y);
      const angle = i * 2.3999632;

      positions.push(
        new THREE.Vector3(
          radius * Math.cos(angle) * 1.288,
          y * 1.288,
          radius * Math.sin(angle) * 1.288
        )
      );
    }

    const nodeValues: number[] = [];
    const linkValues: number[] = [];

    positions.forEach((point, index) => {
      nodeValues.push(...point.toArray());

      const nearest = positions
        .map((other, otherIndex) => ({
          index: otherIndex,
          distance: point.distanceTo(other),
        }))
        .filter(
          (item) =>
            item.index > index &&
            item.distance < 0.43
        )
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 3);

      nearest.forEach(({ index: otherIndex }) => {
        linkValues.push(
          ...point.toArray(),
          ...positions[otherIndex].toArray()
        );
      });
    });

    return {
      nodes: makeGeometry(nodeValues),
      links: makeGeometry(linkValues),
    };
  }, []);

  // Curved data routes.
  const routesGeometry = useMemo(() => {
    const routes: [GeoPoint, GeoPoint][] = [
      [[40, -74], [51, 0]],
      [[51, 0], [31, 74]],
      [[31, 74], [1, 103]],
      [[35, 139], [37, 127]],
      [[48, 2], [25, 55]],
      [[-23, -46], [19, 72]],
      [[37, -122], [35, 139]],
      [[40, -74], [35, 139]],
    ];

    const vertices: number[] = [];

    routes.forEach(([start, end]) => {
      const a = globePoint(start[0], start[1], 1.298);
      const b = globePoint(end[0], end[1], 1.298);

      for (let i = 0; i < 64; i++) {
        const t1 = i / 64;
        const t2 = (i + 1) / 64;

        const pointAt = (t: number) => {
          const point = new THREE.Vector3().lerpVectors(a, b, t);

          point.normalize();
          point.multiplyScalar(
            1.298 + Math.sin(Math.PI * t) * 0.06
          );

          return point;
        };

        vertices.push(
          ...pointAt(t1).toArray(),
          ...pointAt(t2).toArray()
        );
      }
    });

    return makeGeometry(vertices);
  }, []);

  // Background depth particles.
  const particleGeometry = useMemo(() => {
    const count = 300;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 2 + ((i * 29) % 100) / 100 * 1.2;
      const theta = i * 2.3999632;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);

      positions[i * 3] =
        radius * Math.sin(phi) * Math.cos(theta);

      positions[i * 3 + 1] =
        radius * Math.sin(phi) * Math.sin(theta);

      positions[i * 3 + 2] =
        radius * Math.cos(phi);
    }

    return makeGeometry(Array.from(positions));
  }, []);

  // Main animation.
  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const smooth = Math.min(1, delta * 2.5);

    if (globeRef.current) {
      const targetX = state.pointer.y * 0.2;
      const targetY = state.pointer.x * 0.28 + time * 0.065;

      globeRef.current.rotation.x = THREE.MathUtils.lerp(
        globeRef.current.rotation.x,
        targetX,
        smooth
      );

      globeRef.current.rotation.y = THREE.MathUtils.lerp(
        globeRef.current.rotation.y,
        targetY,
        smooth
      );
    }

    if (atmosphereRef.current) {
      const pulse = 1 + Math.sin(time * 1.1) * 0.012;
      atmosphereRef.current.scale.setScalar(pulse);
    }

    if (coreRef.current) {
      const pulse = 1 + Math.sin(time * 0.8) * 0.004;
      coreRef.current.scale.setScalar(pulse);
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.012;
    }

    if (networkMaterialRef.current) {
      networkMaterialRef.current.opacity =
        (isDark ? 0.35 : 0.25) +
        Math.sin(time * 1.5) * 0.06;
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.65 : 0.9} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={isDark ? 2.3 : 1.6}
        color="#dbeafe"
      />

      <pointLight
        position={[-3, 2, 3]}
        intensity={isDark ? 2.2 : 1.2}
        color={colors.glow}
        distance={8}
      />

      <pointLight
        position={[3, -2, -3]}
        intensity={isDark ? 1.2 : 0.7}
        color={colors.network}
        distance={7}
      />

      {/* Background particles */}
      <points
        ref={particlesRef}
        geometry={particleGeometry}
      >
        <pointsMaterial
          color={colors.particles}
          size={0.022}
          transparent
          opacity={isDark ? 0.65 : 0.4}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Animated orbital system */}
      <OrbitalSystem theme={theme} />

      {/* Main globe */}
      <group ref={globeRef}>
        <mesh ref={coreRef}>
          <sphereGeometry args={[1.24, 96, 96]} />
          <meshPhysicalMaterial
            color={colors.ocean}
            metalness={0.48}
            roughness={0.34}
            clearcoat={0.9}
            clearcoatRoughness={0.2}
            emissive={colors.glow}
            emissiveIntensity={isDark ? 0.12 : 0.07}
          />
        </mesh>

        {/* Atmosphere */}
        <mesh ref={atmosphereRef} scale={1.075}>
          <sphereGeometry args={[1.24, 64, 64]} />
          <meshBasicMaterial
            color={colors.glow}
            transparent
            opacity={isDark ? 0.075 : 0.055}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>

        {/* Geographic grid */}
        <lineSegments geometry={gridGeometry}>
          <lineBasicMaterial
            color={colors.grid}
            transparent
            opacity={isDark ? 0.55 : 0.4}
            depthWrite={false}
          />
        </lineSegments>

        {/* Digital continents */}
        <points geometry={landGeometry}>
          <pointsMaterial
            color={colors.land}
            size={0.019}
            transparent
            opacity={isDark ? 0.95 : 0.78}
            sizeAttenuation
            depthWrite={false}
          />
        </points>

        {/* Network connections */}
        <lineSegments geometry={network.links}>
          <lineBasicMaterial
            color={colors.network}
            transparent
            opacity={isDark ? 0.35 : 0.25}
            depthWrite={false}
          />
        </lineSegments>

        {/* Network nodes */}
        <points geometry={network.nodes}>
          <pointsMaterial
            color={colors.network}
            size={0.035}
            transparent
            opacity={isDark ? 0.95 : 0.78}
            sizeAttenuation
            depthWrite={false}
          />
        </points>

        {/* Animated curved routes */}
        <lineSegments geometry={routesGeometry}>
          <lineBasicMaterial
            color={colors.accent}
            transparent
            opacity={isDark ? 0.9 : 0.72}
            depthWrite={false}
          />
        </lineSegments>

        {/* Glowing connection markers */}
        {[
          [40, -74],
          [51, 0],
          [31, 74],
          [1, 103],
          [35, 139],
          [48, 2],
          [-23, -46],
        ].map(([lat, lon], index) => {
          const position = globePoint(lat, lon, 1.315);

          return (
            <group key={index} position={position}>
              <mesh>
                <sphereGeometry args={[0.035, 20, 20]} />
                <meshBasicMaterial color={colors.accent} />
              </mesh>

              <mesh scale={1.8}>
                <sphereGeometry args={[0.035, 16, 16]} />
                <meshBasicMaterial
                  color={colors.glow}
                  transparent
                  opacity={0.18}
                  depthWrite={false}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </>
  );
}

export default function HeroScene({ theme }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{
        position: [0, 0, 5.3],
        fov: 42,
      }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <DigitalGlobe theme={theme} />
    </Canvas>
  );
}
