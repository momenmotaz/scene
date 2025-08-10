import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home, Play, Pause, Maximize } from "lucide-react";
import * as THREE from "three";
import * as CANNON from "cannon-es";

interface ThreeSceneProps {
  sceneData: any;
}

export function ThreeScene({ sceneData }: ThreeSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene>();
  const rendererRef = useRef<THREE.WebGLRenderer>();
  const cameraRef = useRef<THREE.PerspectiveCamera>();
  const worldRef = useRef<CANNON.World>();
  const animationFrameRef = useRef<number>();
  const [physicsRunning, setPhysicsRunning] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(5, 5, 5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Physics world setup
    const world = new CANNON.World();
    world.gravity.set(0, -9.82, 0);
    world.broadphase = new CANNON.NaiveBroadphase();
    worldRef.current = world;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // Ground
    const groundGeometry = new THREE.PlaneGeometry(20, 20);
    const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x1e293b });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Ground physics
    const groundShape = new CANNON.Plane();
    const groundBody = new CANNON.Body({ mass: 0 });
    groundBody.addShape(groundShape);
    groundBody.quaternion.setFromAxisAngle(new CANNON.Vec3(1, 0, 0), -Math.PI / 2);
    world.addBody(groundBody);

    // Create objects based on scene data
    const objects: { mesh: THREE.Mesh; body: CANNON.Body }[] = [];

    if (sceneData?.objects) {
      sceneData.objects.forEach((objType: string, index: number) => {
        if (objType === "cube") {
          // Cube geometry
          const geometry = new THREE.BoxGeometry(1, 1, 1);
          const material = new THREE.MeshLambertMaterial({ 
            color: new THREE.Color().setHSL(index * 0.2, 0.7, 0.6)
          });
          const cube = new THREE.Mesh(geometry, material);
          cube.position.set(index * 2 - 1, 5, 0);
          cube.castShadow = true;
          scene.add(cube);

          // Cube physics
          const shape = new CANNON.Box(new CANNON.Vec3(0.5, 0.5, 0.5));
          const body = new CANNON.Body({ mass: 1 });
          body.addShape(shape);
          body.position.set(index * 2 - 1, 5, 0);
          world.addBody(body);

          objects.push({ mesh: cube, body });
        }
      });
    } else {
      // Default cube if no scene data
      const geometry = new THREE.BoxGeometry(1, 1, 1);
      const material = new THREE.MeshLambertMaterial({ color: 0x3b82f6 });
      const cube = new THREE.Mesh(geometry, material);
      cube.position.set(0, 5, 0);
      cube.castShadow = true;
      scene.add(cube);

      const shape = new CANNON.Box(new CANNON.Vec3(0.5, 0.5, 0.5));
      const body = new CANNON.Body({ mass: 1 });
      body.addShape(shape);
      body.position.set(0, 5, 0);
      world.addBody(body);

      objects.push({ mesh: cube, body });
    }

    // Mouse controls
    let mouseX = 0;
    let mouseY = 0;
    let isMouseDown = false;

    const handleMouseMove = (event: MouseEvent) => {
      if (!isMouseDown) return;
      
      const deltaX = event.clientX - mouseX;
      const deltaY = event.clientY - mouseY;
      
      camera.position.x = camera.position.x * Math.cos(deltaX * 0.01) - camera.position.z * Math.sin(deltaX * 0.01);
      camera.position.z = camera.position.x * Math.sin(deltaX * 0.01) + camera.position.z * Math.cos(deltaX * 0.01);
      
      mouseX = event.clientX;
      mouseY = event.clientY;
      
      camera.lookAt(0, 0, 0);
    };

    const handleMouseDown = (event: MouseEvent) => {
      isMouseDown = true;
      mouseX = event.clientX;
      mouseY = event.clientY;
    };

    const handleMouseUp = () => {
      isMouseDown = false;
    };

    const handleWheel = (event: WheelEvent) => {
      const distance = camera.position.distanceTo(new THREE.Vector3(0, 0, 0));
      const factor = event.deltaY > 0 ? 1.1 : 0.9;
      
      if (distance * factor > 2 && distance * factor < 50) {
        camera.position.multiplyScalar(factor);
      }
    };

    renderer.domElement.addEventListener('mousemove', handleMouseMove);
    renderer.domElement.addEventListener('mousedown', handleMouseDown);
    renderer.domElement.addEventListener('mouseup', handleMouseUp);
    renderer.domElement.addEventListener('wheel', handleWheel);

    // Animation loop
    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);

      if (physicsRunning) {
        world.step(1/60);
        
        // Update mesh positions from physics bodies
        objects.forEach(({ mesh, body }) => {
          mesh.position.copy(body.position as any);
          mesh.quaternion.copy(body.quaternion as any);
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current) return;
      
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      
      renderer.domElement.removeEventListener('mousemove', handleMouseMove);
      renderer.domElement.removeEventListener('mousedown', handleMouseDown);
      renderer.domElement.removeEventListener('mouseup', handleMouseUp);
      renderer.domElement.removeEventListener('wheel', handleWheel);
      window.removeEventListener('resize', handleResize);
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      renderer.dispose();
    };
  }, [sceneData]);

  const resetCamera = () => {
    if (cameraRef.current) {
      cameraRef.current.position.set(5, 5, 5);
      cameraRef.current.lookAt(0, 0, 0);
    }
  };

  const togglePhysics = () => {
    setPhysicsRunning(!physicsRunning);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      mountRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <div className="h-full relative">
      {/* Scene Info */}
      <div className="absolute top-4 left-4 z-10">
        <Card className="bg-slate-800/90 backdrop-blur-sm border-slate-700 p-3">
          <h4 className="text-sm font-medium text-slate-200 mb-2 flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            3D Scene
          </h4>
          <div className="text-xs text-slate-400 space-y-1">
            <div>Mouse: Orbit camera</div>
            <div>Scroll: Zoom in/out</div>
            <div>
              {sceneData?.physics !== false ? "Physics enabled" : "Physics disabled"}
            </div>
          </div>
        </Card>
      </div>

      {/* 3D Canvas Container */}
      <div ref={mountRef} className="w-full h-full bg-slate-900" />

      {/* 3D Controls */}
      <div className="absolute bottom-4 right-4 z-10">
        <Card className="bg-slate-800/90 backdrop-blur-sm border-slate-700 p-2 flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={resetCamera}
            className="h-8 w-8 text-slate-300 hover:text-white hover:bg-slate-700"
            title="Reset Camera"
          >
            <Home className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={togglePhysics}
            className="h-8 w-8 text-slate-300 hover:text-white hover:bg-slate-700"
            title="Toggle Physics"
          >
            {physicsRunning ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleFullscreen}
            className="h-8 w-8 text-slate-300 hover:text-white hover:bg-slate-700"
            title="Fullscreen"
          >
            <Maximize className="h-4 w-4" />
          </Button>
        </Card>
      </div>
    </div>
  );
}
