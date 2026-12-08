import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { useI18n, useSettings } from '../context/SettingsContext';
import type { QuetzalMood } from '../i18n/quetzalContent';

export type { QuetzalMood } from '../i18n/quetzalContent';

const quetzalUrl = '/quetzalcoatl.glb';

interface QuetzalcoatlProps {
  className?: string;
  mood?: QuetzalMood;
  animated?: boolean;
  isHopping?: boolean;
  isSpeaking?: boolean;
  onClick?: () => void;
  title?: string;
}

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

interface Quetzal3DProps {
  gaze: { x: number; y: number };
  isBlinking: boolean;
  isJoyful: boolean;
  isWinking: boolean;
  isSpeaking: boolean;
  isFlying: boolean;
  isHopping: boolean;
  isPoked: boolean;
  isIdleHopping: boolean;
  isHovered: boolean;
  allowMotion: boolean;
  mood: QuetzalMood;
}

const Quetzal3D: React.FC<Quetzal3DProps> = ({
                                               gaze,
                                               isJoyful,
                                               isFlying,
                                               isHopping,
                                               isPoked,
                                               isIdleHopping,
                                               allowMotion,
                                             }) => {
  const [rawScene, setRawScene] = useState<THREE.Group | null>(null);

  useEffect(() => {
    let active = true;
    const loader = new GLTFLoader();
    loader.load(quetzalUrl, (gltf) => {
      if (active) setRawScene(gltf.scene);
    });
    return () => {
      active = false;
    };
  }, []);

  // Clona, centra en [0, 0, 0] y normaliza la escala para que quepa entero en cualquier Canvas.
  const normalizedModel = useMemo(() => {
    if (!rawScene) return null;

    const clone = rawScene.clone(true);
    clone.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetScale = 1.65 / maxDim;

    clone.scale.setScalar(targetScale);
    clone.position.set(
        -center.x * targetScale,
        -center.y * targetScale,
        -center.z * targetScale
    );

    return clone;
  }, [rawScene]);

  const quetzalRef = useRef<THREE.Group>(null);
  const currentPos = useRef({ y: 0, rotX: 0, rotY: 0, scale: 1 });
  const spinAngle = useRef(0);

  useFrame((state, delta) => {
    if (!quetzalRef.current) return;

    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    // Objetivos suaves
    let targetY = allowMotion ? Math.sin(t * 1.8) * 0.035 : 0;
    const targetScale = isPoked ? 0.94 : 1;

    if (isFlying) {
      targetY += 0.22 + Math.sin(t * 5) * 0.04;
      spinAngle.current += dt * 3.8;
    } else {
      spinAngle.current = THREE.MathUtils.lerp(spinAngle.current, 0, dt * 6);
      if (isHopping || isJoyful) {
        targetY += Math.abs(Math.sin(t * 7)) * 0.1;
      } else if (isIdleHopping) {
        targetY += Math.abs(Math.sin(t * 9)) * 0.05;
      }
    }

    const targetRotY = spinAngle.current + gaze.x * 0.07;
    const targetRotX = -gaze.y * 0.06;

    // Interpolación exponencial (lerp) para eliminar tirones o vibraciones
    const smooth = 1 - Math.exp(-8 * dt);
    currentPos.current.y = THREE.MathUtils.lerp(currentPos.current.y, targetY, smooth);
    currentPos.current.rotX = THREE.MathUtils.lerp(currentPos.current.rotX, targetRotX, smooth);
    currentPos.current.rotY = THREE.MathUtils.lerp(currentPos.current.rotY, targetRotY, smooth);
    currentPos.current.scale = THREE.MathUtils.lerp(currentPos.current.scale, targetScale, smooth * 1.5);

    quetzalRef.current.position.set(0, currentPos.current.y, 0);
    quetzalRef.current.rotation.set(currentPos.current.rotX, currentPos.current.rotY, 0);
    quetzalRef.current.scale.setScalar(currentPos.current.scale);
  });

  return (
      <group ref={quetzalRef}>
        {normalizedModel && <primitive object={normalizedModel} />}
      </group>
  );
};

export const Quetzalcoatl: React.FC<QuetzalcoatlProps> = ({
                                                            className = '',
                                                            mood = 'idle',
                                                            animated = true,
                                                            isHopping = false,
                                                            isSpeaking = false,
                                                            onClick,
                                                            title,
                                                          }) => {
  const { t } = useI18n();
  const { settings } = useSettings();
  const allowMotion = animated && !settings.reducedMotion;

  const isJoyful = mood === 'happy' || mood === 'excited';
  const isWinking = mood === 'encouraging';

  const containerRef = useRef<HTMLDivElement>(null);
  const pokeTimeout = useRef<number | undefined>(undefined);
  const flightTimeout = useRef<number | undefined>(undefined);
  const lastPress = useRef(0);

  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isPoked, setIsPoked] = useState(false);
  const [isFlying, setIsFlying] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isIdleHopping, setIsIdleHopping] = useState(false);

  useEffect(() => {
    return () => {
      if (pokeTimeout.current) window.clearTimeout(pokeTimeout.current);
      if (flightTimeout.current) window.clearTimeout(flightTimeout.current);
    };
  }, []);

  useEffect(() => {
    if (!allowMotion) return;
    let blinkTimer: number | undefined;
    let closeTimer: number | undefined;
    const schedule = () => {
      blinkTimer = window.setTimeout(() => {
        setIsBlinking(true);
        closeTimer = window.setTimeout(() => {
          setIsBlinking(false);
          schedule();
        }, 150);
      }, 2800 + Math.random() * 3800);
    };
    schedule();
    return () => {
      if (blinkTimer) window.clearTimeout(blinkTimer);
      if (closeTimer) window.clearTimeout(closeTimer);
    };
  }, [allowMotion]);

  useEffect(() => {
    if (!allowMotion || isHovered || isFlying) return;
    const wanderTimer = window.setInterval(() => {
      setGaze({
        x: (Math.random() - 0.5) * 4.2,
        y: (Math.random() - 0.5) * 2.6,
      });
    }, 3600);
    return () => window.clearInterval(wanderTimer);
  }, [allowMotion, isHovered, isFlying]);

  useEffect(() => {
    if (!allowMotion || isHovered || isFlying) return;
    let hopTimer: number | undefined;
    let landTimer: number | undefined;
    const schedule = () => {
      hopTimer = window.setTimeout(() => {
        setIsIdleHopping(true);
        landTimer = window.setTimeout(() => {
          setIsIdleHopping(false);
          schedule();
        }, 700);
      }, 9000 + Math.random() * 7000);
    };
    schedule();
    return () => {
      if (hopTimer) window.clearTimeout(hopTimer);
      if (landTimer) window.clearTimeout(landTimer);
      setIsIdleHopping(false);
    };
  }, [allowMotion, isHovered, isFlying]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const eyeX = rect.left + rect.width / 2;
    const eyeY = rect.top + rect.height * 0.38;
    const dx = (event.clientX - eyeX) / rect.width;
    const dy = (event.clientY - eyeY) / rect.height;
    setGaze({ x: clamp(dx * 26, 2.8), y: clamp(dy * 20, 2.2) });
  };

  const resetGaze = () => setGaze({ x: 0, y: 0 });

  const launch = useCallback(() => {
    if (!allowMotion) return;
    setIsPoked(true);
    if (pokeTimeout.current) window.clearTimeout(pokeTimeout.current);
    pokeTimeout.current = window.setTimeout(() => setIsPoked(false), 520);

    setIsFlying(true);
    if (flightTimeout.current) window.clearTimeout(flightTimeout.current);
    flightTimeout.current = window.setTimeout(() => setIsFlying(false), 1600);
  }, [allowMotion]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    lastPress.current = Date.now();
    launch();
  };

  const handleActivate = () => {
    if (Date.now() - lastPress.current > 400) launch();
    onClick?.();
  };

  return (
      <div
          ref={containerRef}
          onClick={handleActivate}
          onPointerDown={handlePointerDown}
          onPointerEnter={() => setIsHovered(true)}
          onPointerLeave={() => {
            setIsHovered(false);
            resetGaze();
          }}
          onPointerMove={handlePointerMove}
          role={onClick ? 'button' : undefined}
          tabIndex={onClick ? 0 : undefined}
          onKeyDown={
            onClick
                ? (event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    launch();
                    onClick();
                  }
                }
                : undefined
          }
          title={title}
          aria-label={t('quetzal.ariaMascot')}
          className={`group relative inline-block select-none transition-transform duration-300 ${
              isHovered ? 'scale-[1.04]' : ''
          } ${
              onClick ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ludika-primary rounded-2xl' : ''
          } ${className}`}
      >
      <span
          className={`pointer-events-none absolute inset-6 rounded-full bg-[#E4A447]/35 blur-2xl transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
      />

        {isFlying && (
            <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
              <span className="animate-quetzal-burst absolute inset-1 rounded-full border-2 border-[#E4A447]/80" />
              <span
                  className="animate-quetzal-burst absolute inset-4 rounded-full border border-[#7DEBCB]/80"
                  style={{ animationDelay: '0.12s' }}
              />
              <span className="animate-sparkle-pop absolute left-1/2 top-1/4 text-lg text-[#E4A447]">✦</span>
              <span
                  className="animate-sparkle-pop absolute left-1/4 top-1/2 text-sm text-[#7DEBCB]"
                  style={{ animationDelay: '0.1s' }}
              >
            ✦
          </span>
              <span
                  className="animate-sparkle-pop absolute right-1/4 top-1/3 text-base text-[#D95E3E]"
                  style={{ animationDelay: '0.18s' }}
              >
            ✦
          </span>
              <span
                  className="animate-sparkle-pop absolute bottom-1/4 left-1/3 text-xs text-[#E4A447]"
                  style={{ animationDelay: '0.26s' }}
              >
            ✦
          </span>
            </div>
        )}

        {(isHovered || isHopping || isIdleHopping || mood === 'excited') && !isFlying && (
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <span className="animate-sparkle-pop absolute left-3 top-3 text-base text-[#E4A447]">✦</span>
              <span className="animate-sparkle-pop absolute right-3 top-2 text-sm text-[#176B55]" style={{ animationDelay: '0.12s' }}>
            ✦
          </span>
              <span className="animate-sparkle-pop absolute right-2 bottom-9 text-base text-[#C66A45]" style={{ animationDelay: '0.2s' }}>
            ✦
          </span>
              <span className="animate-sparkle-pop absolute left-6 bottom-14 text-xs text-[#E4A447]" style={{ animationDelay: '0.3s' }}>
            ✦
          </span>
              <span className="animate-sparkle-pop absolute left-1/2 top-1 text-xs text-[#28947A]" style={{ animationDelay: '0.42s' }}>
            ✦
          </span>
            </div>
        )}

        <div className="relative w-full" style={{ aspectRatio: 260 / 240 }}>
          <Canvas
              dpr={[1, 2]}
              gl={{ alpha: true, premultipliedAlpha: false, antialias: true }}
              camera={{ position: [0, 0, 3.8], fov: 32 }}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          >
            <ambientLight intensity={1.15} />
            <directionalLight position={[4, 6, 5]} intensity={1.4} />
            <directionalLight position={[-4, -2, 3]} intensity={0.5} color="#FFE79A" />
            <hemisphereLight intensity={0.8} color="#FFF8E7" groundColor="#2A5447" />

            <Quetzal3D
                gaze={gaze}
                isBlinking={isBlinking}
                isJoyful={isJoyful}
                isWinking={isWinking}
                isSpeaking={isSpeaking}
                isFlying={isFlying}
                isHopping={isHopping}
                isPoked={isPoked}
                isIdleHopping={isIdleHopping}
                isHovered={isHovered}
                allowMotion={allowMotion}
                mood={mood}
            />
          </Canvas>
        </div>
      </div>
  );
};

