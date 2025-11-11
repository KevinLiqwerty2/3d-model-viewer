import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffffff);

// Camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;
camera.position.x = 150;
camera.position.y = 50;

// Renderer
const renderer = new THREE.WebGLRenderer();
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0);
directionalLight.position.set(1, 1, 1);
scene.add(directionalLight);

// Model
const loader = new GLTFLoader();
loader.load('castleRHY FINAL.glb', (gltf) => {
  scene.add(gltf.scene);
});

// Handle window resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

animate();

// Show background text on scroll
window.addEventListener('scroll', () => {
  const backgroundText = document.getElementById('background-text');
  const developmentText = document.getElementById('development-text');
  const paragraph = document.getElementById('paragraph');
  const secondParagraph = document.getElementById('second-paragraph');
  const imageContainer = document.getElementById('image-container');
  const secondImageContainer = document.getElementById('second-image-container');

  if (window.scrollY > window.innerHeight / 2) {
    backgroundText.classList.add('visible');
    developmentText.classList.add('visible');
    paragraph.classList.add('visible');
    secondParagraph.classList.add('visible');
    imageContainer.classList.add('visible');
    secondImageContainer.classList.add('visible');
  } else {
    backgroundText.classList.remove('visible');
    developmentText.classList.remove('visible');
    paragraph.classList.remove('visible');
    secondParagraph.classList.remove('visible');
    imageContainer.classList.remove('visible');
    secondImageContainer.classList.remove('visible');
  }
});