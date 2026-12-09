import type { ProjectKind } from '../data/projects';

export function IslandBase({ accentColor }: { accentColor: string }) {
  return (
    <group>
      {/* Top grass layer */}
      <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.55, 1.5, 0.16, 40]} />
        <meshStandardMaterial color="#22c55e" roughness={0.65} />
      </mesh>
      {/* Soil rim */}
      <mesh position={[0, -0.04, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.48, 1.32, 0.22, 40]} />
        <meshStandardMaterial color="#78350f" roughness={0.85} />
      </mesh>
      {/* Sculpted rock underside */}
      <mesh position={[0, -0.52, 0]} castShadow>
        <coneGeometry args={[1.28, 0.82, 24]} />
        <meshStandardMaterial color="#475569" roughness={0.85} metalness={0.08} />
      </mesh>
      <mesh position={[0.45, -0.36, 0.35]} castShadow>
        <dodecahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial color="#334155" roughness={0.88} />
      </mesh>
      <mesh position={[-0.48, -0.4, -0.25]} castShadow>
        <dodecahedronGeometry args={[0.38, 1]} />
        <meshStandardMaterial color="#334155" roughness={0.88} />
      </mesh>
      {/* Subtle accent trim */}
      <mesh position={[0, 0.225, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.44, 1.52, 48]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function VenceModel({ active }: { active: boolean }) {
  const glow = active ? 0.9 : 0.4;
  return (
    <group position={[0, 0.22, 0]}>
      {/* Smartphone frame */}
      <group position={[-0.32, 0.68, 0]} rotation={[0, 0.25, -0.08]}>
        <mesh castShadow>
          <boxGeometry args={[0.66, 1.18, 0.08]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.25} />
        </mesh>
        {/* Glowing screen */}
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[0.56, 1.02]} />
          <meshStandardMaterial color="#0284c7" emissive="#38bdf8" emissiveIntensity={glow} />
        </mesh>
        {/* Notification pill on screen */}
        <mesh position={[0, 0.24, 0.052]}>
          <boxGeometry args={[0.42, 0.16, 0.01]} />
          <meshStandardMaterial color="#f8fafc" emissive="#ffffff" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0, -0.02, 0.052]}>
          <boxGeometry args={[0.42, 0.12, 0.01]} />
          <meshStandardMaterial color="#bae6fd" />
        </mesh>
      </group>

      {/* Stylized hourglass */}
      <group position={[0.48, 0.56, 0.12]}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.06, 24]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.06, 24]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <coneGeometry args={[0.2, 0.36, 24]} />
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.45} roughness={0.1} />
        </mesh>
        <mesh position={[0, -0.2, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.2, 0.36, 24]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={glow * 0.7} />
        </mesh>
      </group>
    </group>
  );
}

function PadelCourtModel({ active }: { active: boolean }) {
  const lightGlow = active ? 1.2 : 0.45;
  const corners: [number, number][] = [
    [-0.82, -0.52],
    [0.82, -0.52],
    [-0.82, 0.52],
    [0.82, 0.52],
  ];

  return (
    <group position={[0, 0.25, 0]}>
      {/* Court surface */}
      <mesh receiveShadow castShadow>
        <boxGeometry args={[1.72, 0.06, 1.1]} />
        <meshStandardMaterial color="#0284c7" roughness={0.4} />
      </mesh>
      {/* White court lines */}
      <mesh position={[0, 0.035, 0]}>
        <boxGeometry args={[1.64, 0.008, 0.025]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      <mesh position={[-0.48, 0.035, 0]}>
        <boxGeometry args={[0.025, 0.008, 1.02]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      <mesh position={[0.48, 0.035, 0]}>
        <boxGeometry args={[0.025, 0.008, 1.02]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      {/* Net */}
      <mesh position={[0, 0.14, 0]} castShadow>
        <boxGeometry args={[0.025, 0.18, 1.04]} />
        <meshStandardMaterial color="#e2e8f0" transparent opacity={0.75} />
      </mesh>
      {/* Glass back walls */}
      <mesh position={[-0.84, 0.24, 0]}>
        <boxGeometry args={[0.025, 0.4, 1.08]} />
        <meshStandardMaterial color="#bae6fd" transparent opacity={0.35} roughness={0.1} />
      </mesh>
      <mesh position={[0.84, 0.24, 0]}>
        <boxGeometry args={[0.025, 0.4, 1.08]} />
        <meshStandardMaterial color="#bae6fd" transparent opacity={0.35} roughness={0.1} />
      </mesh>
      {/* 4 corner floodlights */}
      {corners.map(([x, z], idx) => (
        <group key={idx} position={[x, 0.42, z]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.022, 0.028, 0.8, 12]} />
            <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.42, 0]}>
            <sphereGeometry args={[0.065, 16, 12]} />
            <meshStandardMaterial color="#fef08a" emissive="#fde047" emissiveIntensity={lightGlow} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function FutsalArenaModel({ active }: { active: boolean }) {
  return (
    <group position={[0, 0.25, 0]}>
      {/* Pitch */}
      <mesh receiveShadow castShadow>
        <boxGeometry args={[1.76, 0.06, 1.16]} />
        <meshStandardMaterial color="#0f766e" roughness={0.5} />
      </mesh>
      {/* Center circle */}
      <mesh position={[0, 0.036, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.2, 0.23, 32]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      {/* Center line */}
      <mesh position={[0, 0.036, 0]}>
        <boxGeometry args={[0.025, 0.008, 1.08]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      {/* Two goals */}
      {[-0.82, 0.82].map((x, idx) => (
        <group key={idx} position={[x, 0.17, 0]}>
          <mesh position={[0, 0, -0.22]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.26, 12]} />
            <meshStandardMaterial color="#f8fafc" metalness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.22]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.26, 12]} />
            <meshStandardMaterial color="#f8fafc" metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.13, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.46, 12]} />
            <meshStandardMaterial color="#f8fafc" metalness={0.4} />
          </mesh>
        </group>
      ))}
      {/* Ball */}
      <mesh position={[0.18, 0.1, 0.12]} castShadow>
        <sphereGeometry args={[0.08, 20, 16]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={active ? 0.5 : 0.15}
          roughness={0.35}
        />
      </mesh>
      {/* Mini scoreboard */}
      <group position={[0, 0.34, -0.58]}>
        <mesh castShadow>
          <boxGeometry args={[0.68, 0.28, 0.06]} />
          <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[0.56, 0.18]} />
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={active ? 0.8 : 0.35} />
        </mesh>
      </group>
    </group>
  );
}

function DragonboatModel({ active }: { active: boolean }) {
  const pierPlanks = [-0.28, -0.17, -0.06, 0.05, 0.16, 0.27];
  const pierPosts: [number, number][] = [
    [-0.27, -0.14],
    [-0.27, 0.14],
    [0.27, -0.14],
    [0.27, 0.14],
  ];
  const benchXs = [-0.26, 0, 0.26];
  const sides = [-1, 1] as const;

  return (
    <group position={[0, 0.23, 0]}>
      {/* Water basin */}
      <mesh position={[0, 0.01, 0]} receiveShadow>
        <cylinderGeometry args={[1.18, 1.18, 0.05, 36]} />
        <meshStandardMaterial color="#0284c7" roughness={0.15} metalness={0.35} />
      </mesh>

      {/* Wooden pier with planks and 4 cylindrical posts */}
      <group position={[-0.6, 0.1, -0.44]} rotation={[0, 0.48, 0]}>
        {pierPlanks.map((x) => (
          <mesh key={x} position={[x, 0.02, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.095, 0.026, 0.34]} />
            <meshStandardMaterial color="#92400e" roughness={0.82} />
          </mesh>
        ))}
        {/* Pier support stringers */}
        {[-0.11, 0.11].map((z) => (
          <mesh key={z} position={[0, -0.005, z]} castShadow>
            <boxGeometry args={[0.66, 0.024, 0.032]} />
            <meshStandardMaterial color="#78350f" roughness={0.88} />
          </mesh>
        ))}
        {/* 4 vertical cylindrical posts */}
        {pierPosts.map(([x, z], idx) => (
          <mesh key={idx} position={[x, -0.025, z]} castShadow>
            <cylinderGeometry args={[0.026, 0.028, 0.2, 12]} />
            <meshStandardMaterial color="#78350f" roughness={0.86} />
          </mesh>
        ))}
      </group>

      {/* Dragonboat (racing canoe) */}
      <group position={[0.14, 0.09, 0.12]} rotation={[0, -0.38, 0]}>
        {/* Central purple hull */}
        <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.115, 0.095, 0.9, 16]} />
          <meshStandardMaterial
            color="#6d28d9"
            emissive="#8b5cf6"
            emissiveIntensity={active ? 0.38 : 0.12}
            roughness={0.32}
            metalness={0.22}
          />
        </mesh>

        {/* Sharp bow (+X) */}
        <mesh position={[0.64, 0.02, 0]} rotation={[0, 0, -Math.PI / 2 + 0.08]} castShadow>
          <coneGeometry args={[0.115, 0.4, 16]} />
          <meshStandardMaterial
            color="#6d28d9"
            emissive="#8b5cf6"
            emissiveIntensity={active ? 0.38 : 0.12}
            roughness={0.32}
            metalness={0.22}
          />
        </mesh>

        {/* Sharp stern (-X) */}
        <mesh position={[-0.63, 0.02, 0]} rotation={[0, 0, Math.PI / 2 - 0.08]} castShadow>
          <coneGeometry args={[0.115, 0.38, 16]} />
          <meshStandardMaterial
            color="#6d28d9"
            emissive="#8b5cf6"
            emissiveIntensity={active ? 0.38 : 0.12}
            roughness={0.32}
            metalness={0.22}
          />
        </mesh>

        {/* White upper gunwales and dark cockpit floor */}
        {sides.map((side) => (
          <mesh key={`gunwale-${side}`} position={[0, 0.072, side * 0.092]} castShadow>
            <boxGeometry args={[0.92, 0.026, 0.024]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.35} />
          </mesh>
        ))}
        <mesh position={[0, 0.068, 0]}>
          <boxGeometry args={[0.88, 0.018, 0.16]} />
          <meshStandardMaterial color="#1e1b4b" roughness={0.85} />
        </mesh>

        {/* Golden side stripes */}
        {sides.map((side) => (
          <mesh key={`stripe-${side}`} position={[0, 0.026, side * 0.108]}>
            <boxGeometry args={[1.02, 0.02, 0.012]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={active ? 0.4 : 0.15}
              metalness={0.6}
              roughness={0.25}
            />
          </mesh>
        ))}

        {/* 3 wooden transverse benches */}
        {benchXs.map((x) => (
          <mesh key={`bench-${x}`} position={[x, 0.084, 0]} castShadow>
            <boxGeometry args={[0.075, 0.018, 0.165]} />
            <meshStandardMaterial color="#b45309" roughness={0.75} />
          </mesh>
        ))}

        {/* Stylized dragon head & crest at bow */}
        <group position={[0.84, 0.09, 0]}>
          <mesh position={[0.01, 0.05, 0]} rotation={[0, 0, -0.32]} castShadow>
            <cylinderGeometry args={[0.028, 0.044, 0.16, 12]} />
            <meshStandardMaterial color="#6d28d9" roughness={0.35} metalness={0.2} />
          </mesh>
          <mesh position={[0.06, 0.125, 0]} rotation={[0, 0, -0.1]} castShadow>
            <boxGeometry args={[0.12, 0.065, 0.064]} />
            <meshStandardMaterial
              color="#f59e0b"
              emissive="#fbbf24"
              emissiveIntensity={active ? 0.45 : 0.15}
              metalness={0.5}
              roughness={0.28}
            />
          </mesh>
          {/* Dragon horns / crest */}
          {sides.map((side) => (
            <mesh key={`horn-${side}`} position={[0.01, 0.18, side * 0.024]} rotation={[0, 0, 0.65]} castShadow>
              <coneGeometry args={[0.016, 0.1, 8]} />
              <meshStandardMaterial color="#ef4444" roughness={0.35} metalness={0.25} />
            </mesh>
          ))}
        </group>

        {/* Rudder at stern */}
        <group position={[-0.84, 0.02, 0]} rotation={[0, 0, 0.55]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.011, 0.011, 0.26, 8]} />
            <meshStandardMaterial color="#92400e" roughness={0.75} />
          </mesh>
          <mesh position={[0, -0.11, 0]} castShadow>
            <boxGeometry args={[0.055, 0.1, 0.014]} />
            <meshStandardMaterial color="#78350f" roughness={0.8} />
          </mesh>
        </group>

        {/* 6 angled paddles (3 per side) */}
        {benchXs.map((x) =>
          sides.map((side) => (
            <group
              key={`oar-${x}-${side}`}
              position={[x, 0.088, side * 0.115]}
              rotation={[side * 0.68, 0, -0.22]}
            >
              <mesh position={[0, -0.08, 0]} castShadow>
                <cylinderGeometry args={[0.008, 0.008, 0.28, 8]} />
                <meshStandardMaterial color="#d97706" roughness={0.7} />
              </mesh>
              <mesh position={[0, -0.21, 0]} castShadow>
                <boxGeometry args={[0.044, 0.1, 0.012]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.35} />
              </mesh>
            </group>
          ))
        )}
      </group>
    </group>
  );
}

export function ProjectModel({ kind, active }: { kind: ProjectKind; active: boolean }) {
  switch (kind) {
    case 'tower':
      return <VenceModel active={active} />;
    case 'court':
      return <PadelCourtModel active={active} />;
    case 'arena':
      return <FutsalArenaModel active={active} />;
    case 'hub':
      return <DragonboatModel active={active} />;
  }
}

export function CentralHubIsland() {
  return (
    <group position={[0, -0.35, 0]}>
      <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.95, 0.9, 0.14, 36]} />
        <meshStandardMaterial color="#22c55e" roughness={0.65} />
      </mesh>
      <mesh position={[0, -0.06, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.9, 0.78, 0.2, 36]} />
        <meshStandardMaterial color="#78350f" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.42, 0]} castShadow>
        <coneGeometry args={[0.76, 0.55, 24]} />
        <meshStandardMaterial color="#475569" roughness={0.85} />
      </mesh>
      {/* Glowing beacon */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.16, 0.56, 20]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.6} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.82, 0]}>
        <sphereGeometry args={[0.14, 24, 18]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.85} />
      </mesh>
    </group>
  );
}
