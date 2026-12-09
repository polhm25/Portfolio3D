export type SectionId = 'about' | 'projects' | 'tech' | 'contact';

export function AboutIslandModel({ active }: { active: boolean }) {
  const glow = active ? 1.15 : 0.45;

  return (
    <group position={[0, 0.22, 0]}>
      {/* Lighthouse / monolith */}
      <group position={[-0.4, 0, -0.22]}>
        <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.26, 0.32, 0.14, 32]} />
          <meshStandardMaterial color="#334155" metalness={0.45} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.58, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.22, 0.88, 32]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.165, 0.175, 0.1, 32]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={glow * 0.6} />
        </mesh>
        <mesh position={[0, 1.1, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 0.18, 28]} />
          <meshStandardMaterial color="#bae6fd" emissive="#38bdf8" emissiveIntensity={glow} />
        </mesh>
        <mesh position={[0, 1.19, 0]} castShadow>
          <sphereGeometry args={[0.14, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.35, 0]}>
          <sphereGeometry args={[0.045, 24, 16]} />
          <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={glow} />
        </mesh>
      </group>

      {/* Holographic desk / terminal */}
      <group position={[0.38, 0, 0.26]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.21, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.14, 0.42, 28]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.34, 0.3, 0.05, 32]} />
          <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.47, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.22, 0.015, 16, 32]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={glow * 0.7} />
        </mesh>
        <group position={[0, 0.72, -0.04]} rotation={[-0.22, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.5, 0.32, 0.025]} />
            <meshStandardMaterial
              color="#0284c7"
              emissive="#38bdf8"
              emissiveIntensity={glow * 0.85}
              transparent
              opacity={0.88}
            />
          </mesh>
          <mesh position={[-0.06, 0.06, 0.018]}>
            <boxGeometry args={[0.26, 0.045, 0.008]} />
            <meshStandardMaterial color="#e0f2fe" emissive="#ffffff" emissiveIntensity={0.45} />
          </mesh>
          <mesh position={[0.02, -0.04, 0.018]}>
            <boxGeometry args={[0.34, 0.04, 0.008]} />
            <meshStandardMaterial color="#bae6fd" emissive="#38bdf8" emissiveIntensity={0.35} />
          </mesh>
        </group>
      </group>

      {/* Stylized tree */}
      <group position={[0.42, 0, -0.46]}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.09, 0.5, 24]} />
          <meshStandardMaterial color="#78350f" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.6, 0]} castShadow>
          <sphereGeometry args={[0.28, 32, 24]} />
          <meshStandardMaterial color="#16a34a" roughness={0.6} />
        </mesh>
        <mesh position={[0.07, 0.82, 0.05]} castShadow>
          <sphereGeometry args={[0.21, 32, 24]} />
          <meshStandardMaterial color="#22c55e" roughness={0.55} />
        </mesh>
        <mesh position={[-0.14, 0.68, -0.05]} castShadow>
          <sphereGeometry args={[0.17, 28, 20]} />
          <meshStandardMaterial color="#15803d" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

const TECH_NODES: { pos: [number, number]; color: string }[] = [
  { pos: [-0.58, -0.58], color: '#38bdf8' },
  { pos: [0.58, -0.58], color: '#22c55e' },
  { pos: [-0.58, 0.58], color: '#f59e0b' },
  { pos: [0.58, 0.58], color: '#a855f7' },
];

export function TechIslandModel({ active }: { active: boolean }) {
  const glow = active ? 1.2 : 0.48;

  return (
    <group position={[0, 0.22, 0]}>
      {/* Central core pedestal */}
      <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.32, 0.14, 32]} />
        <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.25} />
      </mesh>

      {/* Central glowing core */}
      <mesh position={[0, 0.74, 0]} castShadow>
        <sphereGeometry args={[0.24, 36, 28]} />
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#38bdf8"
          emissiveIntensity={glow}
          metalness={0.3}
          roughness={0.15}
        />
      </mesh>

      {/* Inner energy ring */}
      <mesh position={[0, 0.74, 0]} rotation={[Math.PI / 3, -0.3, 0]}>
        <torusGeometry args={[0.36, 0.022, 16, 40]} />
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={glow * 0.8} />
      </mesh>

      {/* Smooth orbital ring */}
      <mesh position={[0, 0.74, 0]} rotation={[Math.PI / 2.3, 0.22, 0]}>
        <torusGeometry args={[0.88, 0.025, 20, 48]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={glow * 0.65}
          metalness={0.5}
          roughness={0.2}
        />
      </mesh>

      {/* 4 floating pillars/nodes connected to the central core */}
      {TECH_NODES.map(({ pos: [x, z], color }) => {
        const angle = Math.atan2(x, z);
        const distance = Math.hypot(x, z);

        return (
          <group key={color}>
            {/* Base socket */}
            <mesh position={[x, 0.04, z]} castShadow receiveShadow>
              <cylinderGeometry args={[0.12, 0.15, 0.08, 24]} />
              <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
            </mesh>
            {/* Floating pillar */}
            <mesh position={[x, 0.56, z]} castShadow>
              <cylinderGeometry args={[0.09, 0.09, 0.42, 28]} />
              <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.25} />
            </mesh>
            {/* Colored node orb */}
            <mesh position={[x, 0.86, z]} castShadow>
              <sphereGeometry args={[0.11, 28, 22]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={glow} />
            </mesh>
            {/* Radial connector beam */}
            <group position={[x / 2, 0.74, z / 2]} rotation={[0, angle, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.018, 0.018, distance, 16]} />
                <meshStandardMaterial
                  color={color}
                  emissive={color}
                  emissiveIntensity={glow * 0.65}
                  transparent
                  opacity={0.85}
                />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
}

export function ContactIslandModel({ active }: { active: boolean }) {
  const glow = active ? 1.2 : 0.45;

  return (
    <group position={[0, 0.22, 0]}>
      {/* Stylized signal antenna */}
      <group position={[-0.36, 0, -0.15]}>
        <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.24, 0.3, 0.12, 32]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.58, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.09, 0.96, 28]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.75} roughness={0.22} />
        </mesh>
        <mesh position={[0, 1.12, 0]}>
          <sphereGeometry args={[0.095, 28, 22]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={glow} />
        </mesh>

        {/* Concentric luminous wave rings */}
        <group position={[0, 1.12, 0]} rotation={[Math.PI / 2 - 0.25, 0, 0]}>
          <mesh>
            <torusGeometry args={[0.22, 0.016, 16, 36]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={glow}
              transparent
              opacity={0.9}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[0.38, 0.014, 16, 40]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={glow * 0.85}
              transparent
              opacity={0.65}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[0.55, 0.012, 16, 44]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={glow * 0.7}
              transparent
              opacity={0.4}
            />
          </mesh>
        </group>
      </group>

      {/* Luminous envelope / sign */}
      <group position={[0.38, 0, 0.25]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.28, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.06, 0.56, 24]} />
          <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.3} />
        </mesh>
        <group position={[0, 0.66, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.62, 0.42, 0.1]} />
            <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.055]}>
            <planeGeometry args={[0.54, 0.34]} />
            <meshStandardMaterial
              color="#0ea5e9"
              emissive="#38bdf8"
              emissiveIntensity={glow * 0.75}
            />
          </mesh>
          {/* Envelope flap V */}
          <mesh position={[-0.12, 0.05, 0.062]} rotation={[0, 0, -0.48]}>
            <boxGeometry args={[0.32, 0.024, 0.015]} />
            <meshStandardMaterial color="#f8fafc" emissive="#ffffff" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[0.12, 0.05, 0.062]} rotation={[0, 0, 0.48]}>
            <boxGeometry args={[0.32, 0.024, 0.015]} />
            <meshStandardMaterial color="#f8fafc" emissive="#ffffff" emissiveIntensity={0.5} />
          </mesh>
          {/* Online indicator */}
          <mesh position={[0.28, 0.2, 0.04]}>
            <sphereGeometry args={[0.05, 24, 18]} />
            <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={glow} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function ProjectsHubModel({ active }: { active: boolean }) {
  const glow = active ? 0.9 : 0.4;
  const miniIslands: { pos: [number, number, number]; color: string }[] = [
    { pos: [-0.42, 0.52, -0.35], color: '#38bdf8' },
    { pos: [0.42, 0.58, -0.35], color: '#34d399' },
    { pos: [-0.42, 0.56, 0.35], color: '#fbbf24' },
    { pos: [0.42, 0.62, 0.35], color: '#a78bfa' },
  ];

  return (
    <group position={[0, 0.22, 0]}>
      {/* Central pedestal */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.85, 0.24, 32]} />
        <meshStandardMaterial color="#1e293b" metalness={0.45} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.52, 0.64, 36]} />
        <meshStandardMaterial color="#818cf8" emissive="#818cf8" emissiveIntensity={glow} />
      </mesh>
      {/* 4 miniature floating project cubes */}
      {miniIslands.map((item, idx) => (
        <group key={idx} position={item.pos}>
          <mesh castShadow>
            <boxGeometry args={[0.3, 0.3, 0.3]} />
            <meshStandardMaterial
              color={item.color}
              emissive={item.color}
              emissiveIntensity={active ? 0.65 : 0.28}
              roughness={0.25}
              metalness={0.2}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function SectionModel({ id, active }: { id: SectionId; active: boolean }) {
  switch (id) {
    case 'about':
      return <AboutIslandModel active={active} />;
    case 'projects':
      return <ProjectsHubModel active={active} />;
    case 'tech':
      return <TechIslandModel active={active} />;
    case 'contact':
      return <ContactIslandModel active={active} />;
  }
}
