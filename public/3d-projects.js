// 3D Projects Visualization using Three.js
class Project3DViewer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.projects = [];
    this.init();
  }

  init() {
    // Create scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xf0f0f0);

    // Create camera
    this.camera = new THREE.PerspectiveCamera(
      75,
      this.container.clientWidth / this.container.clientHeight,
      0.1,
      1000
    );
    this.camera.position.z = 5;

    // Create renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(
      this.container.clientWidth,
      this.container.clientHeight
    );
    this.container.appendChild(this.renderer.domElement);

    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1);
    this.scene.add(directionalLight);

    // Handle window resize
    window.addEventListener(
      "resize",
      () => {
        this.camera.aspect =
          this.container.clientWidth / this.container.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(
          this.container.clientWidth,
          this.container.clientHeight
        );
      },
      false
    );

    // Start animation loop
    this.animate();
  }

  addProject(projectData) {
    // Create a cube for each project
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshPhongMaterial({
      color: this.getRandomColor(),
      transparent: true,
      opacity: 0.9,
    });

    const cube = new THREE.Mesh(geometry, material);
    
    // Position cubes in a grid
    const index = this.projects.length;
    cube.position.x = (index % 5) * 1.5 - 3;
    cube.position.y = Math.floor(index / 5) * 1.5 - 1.5;
    
    // Store project data
    cube.userData = projectData;
    
    this.scene.add(cube);
    this.projects.push(cube);
    
    // Add click event
    cube.addEventListener('click', () => {
      this.onProjectClick(projectData);
    });
  }

  getRandomColor() {
    const colors = [
      0xff6b6b, // Red
      0x4ecdc4, // Teal
      0x45b7d1, // Blue
      0x96ceb4, // Green
      0xfeca57, // Yellow
      0xff9ff3, // Pink
      0x54a0ff, // Light blue
      0x5f27cd, // Purple
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  onProjectClick(projectData) {
    // Show project details in a modal or alert
    alert(`Project: ${projectData.name}\nDescription: ${projectData.description}`);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    // Rotate projects slowly
    this.projects.forEach((project, index) => {
      project.rotation.x += 0.01;
      project.rotation.y += 0.01;
    });

    this.renderer.render(this.scene, this.camera);
  }

  // Load projects data
  loadProjects(projectsData) {
    projectsData.forEach(project => {
      this.addProject(project);
    });
  }
}

// Initialize 3D viewer when page loads
document.addEventListener('DOMContentLoaded', () => {
  // Check if Three.js is loaded
  if (typeof THREE !== 'undefined') {
    // Create 3D viewer
    const viewer = new Project3DViewer('projects-3d-viewer');
    
    // Sample projects data (in a real app, this would come from an API)
    const sampleProjects = [
      {
        name: "Project Alpha",
        description: "A cutting-edge web application",
        stars: 120,
        language: "JavaScript"
      },
      {
        name: "Project Beta",
        description: "Mobile app with innovative features",
        stars: 89,
        language: "React Native"
      },
      {
        name: "Project Gamma",
        description: "Machine learning toolkit",
        stars: 245,
        language: "Python"
      }
    ];
    
    // Load sample projects
    viewer.loadProjects(sampleProjects);
  } else {
    console.error('Three.js is not loaded');
    document.getElementById('projects-3d-viewer').innerHTML = 
      '<p>3D Viewer requires Three.js library. Please install it to view projects in 3D.</p>';
  }
});