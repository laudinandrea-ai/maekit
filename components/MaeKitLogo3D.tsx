import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
// @ts-ignore
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader';

interface MaeKitLogo3DProps {
    className?: string;
    interactive?: boolean; // Control animation mode
}

const MaeKitLogo3D: React.FC<MaeKitLogo3DProps> = ({ className, interactive = true }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const frameIdRef = useRef<number>(0);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const groupRef = useRef<THREE.Group | null>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const container = containerRef.current;

        // --- 1. INITIAL SETUP ---
        const scene = new THREE.Scene();
        sceneRef.current = scene;

        // Camera - Positioned closer for larger appearance (Z=5)
        // Aspect ratio will be updated by ResizeObserver
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
        camera.position.z = 10;
        cameraRef.current = camera;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(window.devicePixelRatio);
        // Size will be set by ResizeObserver
        container.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // Lighting
        scene.add(new THREE.AmbientLight(0xffffff, 2.5));
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
        dirLight.position.set(2, 2, 5);
        scene.add(dirLight);

        const group = new THREE.Group();
        groupRef.current = group;
        scene.add(group);

        // --- 2. LOAD SVG ---
        const loader = new SVGLoader();
        loader.load('/fondotransparente.svg',
            (data) => {
                const paths = data.paths;
                group.clear();

                paths.forEach((path) => {
                    const colorStr = path.userData?.style?.fill;
                    let finalColor: THREE.Color | string = path.color;
                    let opacity = path.userData?.style?.fillOpacity !== undefined ? path.userData.style.fillOpacity : 1;

                    if (colorStr && colorStr.startsWith('#') && colorStr.length === 9) {
                        finalColor = new THREE.Color(colorStr.substring(0, 7));
                        opacity = parseInt(colorStr.substring(7, 9), 16) / 255;
                    }

                    const material = new THREE.MeshStandardMaterial({
                        color: finalColor,
                        opacity: opacity,
                        transparent: opacity < 1,
                        side: THREE.DoubleSide,
                        metalness: 0.3,
                        roughness: 0.5
                    });

                    const shapes = SVGLoader.createShapes(path);
                    shapes.forEach((shape) => {
                        const geometry = new THREE.ExtrudeGeometry(shape, {
                            depth: 5,
                            bevelEnabled: true,
                            bevelThickness: 0.5,
                            bevelSize: 0.5,
                            bevelSegments: 2
                        });
                        const mesh = new THREE.Mesh(geometry, material);
                        group.add(mesh);
                    });
                });

                // Centering & Scaling
                const box = new THREE.Box3().setFromObject(group);
                const center = box.getCenter(new THREE.Vector3());

                group.children.forEach(child => {
                    child.position.x -= center.x;
                    child.position.y -= center.y;
                    child.position.z -= center.z;
                });

                // MASSIVE SCALE UP (0.0055)
                const scale = 0.0055;
                group.scale.set(scale, -scale, scale);
            },
            undefined,
            (error) => console.error('Error loading SVG:', error)
        );

        // --- 3. ANIMATION LOOP ---
        const clock = new THREE.Clock();

        // Mouse State
        let targetX = 0;
        let targetY = 0;

        const handleMouseMove = (e: MouseEvent) => {
            if (!interactive) return;
            const x = (e.clientX / window.innerWidth) * 2 - 1;
            const y = -(e.clientY / window.innerHeight) * 2 + 1;
            targetY = x * 0.6;
            targetX = y * 0.4;
        };

        if (interactive) {
            window.addEventListener('mousemove', handleMouseMove);
        }

        const animate = () => {
            frameIdRef.current = requestAnimationFrame(animate);

            if (!rendererRef.current || !sceneRef.current || !cameraRef.current || !groupRef.current) return;

            const time = clock.getElapsedTime();
            const grp = groupRef.current;

            if (interactive) {
                grp.rotation.y += (targetY - grp.rotation.y) * 0.05;
                grp.rotation.x += (targetX - grp.rotation.x) * 0.05;
                grp.position.y = Math.sin(time * 1.5) * 0.1;
            } else {
                grp.rotation.y = time * 0.5;
                grp.position.y = Math.sin(time * 2.0) * 0.15;
                grp.rotation.z = Math.sin(time * 1.0) * 0.05;
                grp.rotation.x = Math.sin(time * 0.7) * 0.05;
            }

            rendererRef.current.render(sceneRef.current, cameraRef.current);
        };
        animate();

        // --- 4. RESIZE OBSERVER ---
        const handleResize = () => {
            if (!container || !rendererRef.current || !cameraRef.current) return;

            const w = container.clientWidth;
            const h = container.clientHeight;

            if (w === 0 || h === 0) return;

            rendererRef.current.setSize(w, h);
            cameraRef.current.aspect = w / h;
            cameraRef.current.updateProjectionMatrix();
        };

        // Check immediately
        handleResize();

        // Observe changes
        const resizeObserver = new ResizeObserver(() => handleResize());
        resizeObserver.observe(container);

        // --- CLEANUP ---
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(frameIdRef.current);
            resizeObserver.disconnect();

            if (rendererRef.current) {
                rendererRef.current.dispose();
                const canvas = rendererRef.current.domElement;
                if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
            }
        };
    }, [interactive]);

    return <div ref={containerRef} className={className} style={{ width: '100%', height: '100%' }} />;
};

export default MaeKitLogo3D;
