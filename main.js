import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// ===============================
// CONFIGURACIÓN BÁSICA DE ESCENA
// ===============================
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// ===============================
// CUBO VERDE (CUBO PRINCIPAL)
// ===============================
const geometry = new THREE.BoxGeometry(1, 1, 1);
const materialGreen = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const cubeGreen = new THREE.Mesh(geometry, materialGreen);
scene.add(cubeGreen);

// ===============================
// CUBO AZUL (DIRECCIÓN DIFERENTE)
// ===============================
const materialBlue = new THREE.MeshStandardMaterial({ color: 0x0000ff });
const cubeBlue = new THREE.Mesh(geometry, materialBlue);
cubeBlue.position.x = -3; // posición fija a la izquierda
scene.add(cubeBlue);

// ===============================
// CUBO ROJO (DIRECCIÓN DIFERENTE)
// ===============================
const materialRed = new THREE.MeshStandardMaterial({ color: 0xff0000 });
const cubeRed = new THREE.Mesh(geometry, materialRed);
cubeRed.position.x = 3; // posición fija a la derecha
scene.add(cubeRed);

// ===============================
// ILUMINACIÓN
// ===============================

// Luz principal blanca
const lightMain = new THREE.DirectionalLight(0xffffff, 1);
lightMain.position.set(5, 5, 5);
scene.add(lightMain);

// Luz azul más fría para el cubo azul
const lightBlue = new THREE.PointLight(0x3366ff, 1.5, 10);
lightBlue.position.set(-5, 2, 3);
scene.add(lightBlue);

// Luz cálida para el cubo rojo
const lightRed = new THREE.PointLight(0xff6600, 1.2, 10);
lightRed.position.set(5, 3, 3);
scene.add(lightRed);

// ===============================
// POSICIÓN DE CÁMARA
// ===============================
camera.position.z = 6;

// ===============================
// ANIMACIÓN
// ===============================
function animate() {
    // Cubo verde: rotación normal
    cubeGreen.rotation.x += 0.01;
    cubeGreen.rotation.y += 0.01;

    // Cubo azul: rotación inversa
    cubeBlue.rotation.x -= 0.015;
    cubeBlue.rotation.y += 0.02;

    // Cubo rojo: rotación diferente (diagonal)
    cubeRed.rotation.x += 0.02;
    cubeRed.rotation.y -= 0.015;

    renderer.render(scene, camera);
}

// Iniciar animación
renderer.setAnimationLoop(animate);
