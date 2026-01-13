import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// --- 1. 基本設定（シーン、カメラ、レンダラー） ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcccccc); // 背景を明るいグレーに

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 2, 5); // 最初に見る位置

const renderer = new THREE.WebGLRenderer({ antialias: true }); // ギザギザ防止
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// --- 2. ライトの設定（これがないとモデルが真っ暗になります） ---
const ambientLight = new THREE.AmbientLight(0xffffff, 1.0); // 全体を照らす光
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2.0); // 太陽のような光
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);

// --- 3. マウス操作の設定 ---
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // 慣性をつけて滑らかにする

// --- 4. GLBモデルの読み込み ---
const loader = new GLTFLoader();
loader.load(
    './enntai1217.glb', // HTMLと同じフォルダにある前提
    (gltf) => {
        const model = gltf.scene;
        scene.add(model);
        
        // モデルを中央に寄せる（オプション）
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        model.position.sub(center); 

        console.log("読み込み完了！");
    },
    (xhr) => {
        console.log((xhr.loaded / xhr.total * 100) + '% 読み込み中');
    },
    (error) => {
        console.error("エラーが発生しました:", error);
    }
);

// --- 5. アニメーション（描画ループ） ---
function animate() {
    requestAnimationFrame(animate);
    controls.update(); // マウス操作の更新
    renderer.render(scene, camera);
}

// ウィンドウサイズが変わった時の調整
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();