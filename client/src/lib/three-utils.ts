import * as THREE from "three";
import * as CANNON from "cannon-es";

export interface SceneConfig {
  objects?: string[];
  physics?: boolean;
  lighting?: {
    ambient?: number;
    directional?: number;
  };
  camera?: {
    position?: [number, number, number];
    target?: [number, number, number];
  };
}

export class ThreeCannonScene {
  public scene: THREE.Scene;
  public camera: THREE.PerspectiveCamera;
  public renderer: THREE.WebGLRenderer;
  public world: CANNON.World;
  public objects: { mesh: THREE.Mesh; body?: CANNON.Body }[] = [];

  constructor(container: HTMLElement, config: SceneConfig = {}) {
    // Scene setup
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0f172a);

    // Camera setup
    this.camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    
    const camPos = config.camera?.position || [5, 5, 5];
    const camTarget = config.camera?.target || [0, 0, 0];
    this.camera.position.set(...camPos);
    this.camera.lookAt(...camTarget);

    // Renderer setup
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    // Physics world setup
    this.world = new CANNON.World();
    this.world.gravity.set(0, -9.82, 0);
    this.world.broadphase = new CANNON.NaiveBroadphase();

    this.setupLighting(config.lighting);
    this.setupGround();
    this.createObjects(config.objects || ["cube"]);
  }

  private setupLighting(lighting: SceneConfig["lighting"] = {}) {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, lighting.ambient || 0.6);
    this.scene.add(ambientLight);

    // Directional light
    const directionalLight = new THREE.DirectionalLight(0xffffff, lighting.directional || 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    this.scene.add(directionalLight);
  }

  private setupGround() {
    // Visual ground
    const groundGeometry = new THREE.PlaneGeometry(20, 20);
    const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x1e293b });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Physics ground
    const groundShape = new CANNON.Plane();
    const groundBody = new CANNON.Body({ mass: 0 });
    groundBody.addShape(groundShape);
    groundBody.quaternion.setFromAxisAngle(new CANNON.Vec3(1, 0, 0), -Math.PI / 2);
    this.world.addBody(groundBody);
  }

  private createObjects(objectTypes: string[]) {
    objectTypes.forEach((type, index) => {
      switch (type) {
        case "cube":
          this.createCube(index);
          break;
        case "sphere":
          this.createSphere(index);
          break;
        case "cylinder":
          this.createCylinder(index);
          break;
        default:
          this.createCube(index);
      }
    });
  }

  private createCube(index: number) {
    // Visual cube
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshLambertMaterial({ 
      color: new THREE.Color().setHSL(index * 0.2, 0.7, 0.6)
    });
    const cube = new THREE.Mesh(geometry, material);
    cube.position.set(index * 2 - 1, 5, 0);
    cube.castShadow = true;
    this.scene.add(cube);

    // Physics cube
    const shape = new CANNON.Box(new CANNON.Vec3(0.5, 0.5, 0.5));
    const body = new CANNON.Body({ mass: 1 });
    body.addShape(shape);
    body.position.set(index * 2 - 1, 5, 0);
    this.world.addBody(body);

    this.objects.push({ mesh: cube, body });
  }

  private createSphere(index: number) {
    // Visual sphere
    const geometry = new THREE.SphereGeometry(0.5, 32, 32);
    const material = new THREE.MeshLambertMaterial({ 
      color: new THREE.Color().setHSL(index * 0.2, 0.7, 0.6)
    });
    const sphere = new THREE.Mesh(geometry, material);
    sphere.position.set(index * 2 - 1, 5, 0);
    sphere.castShadow = true;
    this.scene.add(sphere);

    // Physics sphere
    const shape = new CANNON.Sphere(0.5);
    const body = new CANNON.Body({ mass: 1 });
    body.addShape(shape);
    body.position.set(index * 2 - 1, 5, 0);
    this.world.addBody(body);

    this.objects.push({ mesh: sphere, body });
  }

  private createCylinder(index: number) {
    // Visual cylinder
    const geometry = new THREE.CylinderGeometry(0.5, 0.5, 1, 32);
    const material = new THREE.MeshLambertMaterial({ 
      color: new THREE.Color().setHSL(index * 0.2, 0.7, 0.6)
    });
    const cylinder = new THREE.Mesh(geometry, material);
    cylinder.position.set(index * 2 - 1, 5, 0);
    cylinder.castShadow = true;
    this.scene.add(cylinder);

    // Physics cylinder
    const shape = new CANNON.Cylinder(0.5, 0.5, 1, 8);
    const body = new CANNON.Body({ mass: 1 });
    body.addShape(shape);
    body.position.set(index * 2 - 1, 5, 0);
    this.world.addBody(body);

    this.objects.push({ mesh: cylinder, body });
  }

  public animate() {
    this.world.step(1/60);
    
    // Update mesh positions from physics bodies
    this.objects.forEach(({ mesh, body }) => {
      if (body) {
        mesh.position.copy(body.position as any);
        mesh.quaternion.copy(body.quaternion as any);
      }
    });

    this.renderer.render(this.scene, this.camera);
  }

  public resetCamera() {
    this.camera.position.set(5, 5, 5);
    this.camera.lookAt(0, 0, 0);
  }

  public resize(width: number, height: number) {
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  public dispose() {
    this.renderer.dispose();
    this.objects.forEach(({ mesh }) => {
      mesh.geometry.dispose();
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach((mat: any) => mat.dispose());
      } else {
        mesh.material.dispose();
      }
    });
  }
}
