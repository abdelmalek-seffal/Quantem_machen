import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js";

const canvasHost = document.getElementById("canvas");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("errorBox");
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020308);
const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.01, 500);
camera.position.set(0, 0, 32);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
canvasHost.appendChild(renderer.domElement);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
scene.add(new THREE.AmbientLight(0xffffff, 1));
const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
keyLight.position.set(8, 12, 18);
scene.add(keyLight);
scene.add(new THREE.Mesh(new THREE.SphereGeometry(.8, 24, 24), new THREE.MeshBasicMaterial({ color: 0xffffff })));

const orbital = document.getElementById("orbital");
const density = document.getElementById("density");
const threshold = document.getElementById("threshold");
const size = document.getElementById("size");
const brightness = document.getElementById("brightness");
const positiveColor = document.getElementById("positiveColor");
const negativeColor = document.getElementById("negativeColor");
const twinkleSpeed = document.getElementById("twinkleSpeed");
const twinkleAmount = document.getElementById("twinkleAmount");
const randomness = document.getElementById("randomness");
const twinkleMode = document.getElementById("twinkleMode");
let cloud;
let autoRotate = true;
let rebuildTimer;
const clock = new THREE.Clock();
const animatedColor = new THREE.Color();
const positiveDot = document.querySelector(".dot.plus");
const negativeDot = document.querySelector(".dot.minus");

function updateLegend() {
    positiveDot.style.background = positiveColor.value;
    positiveDot.style.boxShadow = `0 0 9px ${positiveColor.value}`;
    negativeDot.style.background = negativeColor.value;
    negativeDot.style.boxShadow = `0 0 9px ${negativeColor.value}`;
}

function scheduleRebuild() {
    clearTimeout(rebuildTimer);
    rebuildTimer = setTimeout(rebuild, 100);
}

function updatePhaseColors() {
    if (!cloud) return;
    const positive = new THREE.Color(positiveColor.value);
    const negative = new THREE.Color(negativeColor.value);
    cloud.userData.particles.forEach((particle, index) => {
        particle.color.copy(particle.positive ? positive : negative);
        cloud.setColorAt(index, particle.color);
    });
    cloud.instanceColor.needsUpdate = true;
}

function radial(n, l, r) {
    const rho = 2 * r / n;
    if (n === 1) return Math.exp(-r);
    if (n === 2 && l === 0) return (1 - rho / 2) * Math.exp(-rho / 2);
    return Math.pow(rho, l) * Math.exp(-rho / 2);
}

function angular(l, m, theta, phi) {
    const s = Math.sin(theta);
    const c = Math.cos(theta);
    if (l === 0) return 1;
    if (l === 1) return m === 0 ? c : s * Math.cos(phi);
    if (l === 2) return m === 0 ? 3 * c * c - 1 : m === 1 ? s * c * Math.cos(phi) : s * s * Math.cos(2 * phi);
    return m === 0 ? c * (5 * c * c - 3) : s * s * s * Math.cos(m * phi);
}

function wave(n, l, m, x, y, z) {
    const r = Math.sqrt(x * x + y * y + z * z) || 0.0001;
    return radial(n, l, r) * angular(l, m, Math.acos(z / r), Math.atan2(y, x));
}

function updateInfo(n, l, m) {
    const labels = ["s", "p", "d", "f"];
    document.getElementById("info").innerHTML = `<b>الحالة:</b> ${n}${labels[l] || ""}<br><b>أعداد الكم:</b> n=${n}, l=${l}, m=${m}<br><b>المعنى:</b> السحابة تمثل كثافة الاحتمال |ψ|² وليست مسارًا للإلكترون.`;
}

function rebuild() {
    const [n, l, m] = orbital.value.split(",").map(Number);
    const extent = Math.max(8, 2.8 * n * n);
    const total = Number(density.value);
    const samples = [];
    let max = 0;

    const sampleCount = Math.min(60000, Math.max(8000, Math.ceil(total * 1.8)));
    for (let i = 0; i < sampleCount; i++) {
        const x = (Math.random() * 2 - 1) * extent;
        const y = (Math.random() * 2 - 1) * extent;
        const z = (Math.random() * 2 - 1) * extent;
        const value = wave(n, l, m, x, y, z);
        const weight = value * value;
        samples.push({ x, y, z, value, weight });
        max = Math.max(max, weight);
    }

    const particles = [];
    const cutoff = Number(threshold.value);
    samples.forEach(({ x, y, z, value, weight }) => {
        const normalized = weight / (max || 1);
        if (normalized < cutoff || particles.length >= total) return;
        const intensity = Math.pow(Math.min(1, Math.abs(value) / Math.sqrt(max || 1)), .45);
        particles.push({
            position: new THREE.Vector3(x, y, z),
            color: new THREE.Color(value >= 0 ? positiveColor.value : negativeColor.value),
            scale: .42 + 1.25 * intensity,
            positive: value >= 0,
            phase: Math.random() * Math.PI * 2,
            frequency: .6 + Math.random() * 1.8
        });
    });

    if (cloud) {
        scene.remove(cloud);
        cloud.geometry.dispose();
        cloud.material.dispose();
    }
    const geometry = new THREE.SphereGeometry(.11, 8, 6);
    const material = new THREE.MeshStandardMaterial({
        vertexColors: true,
        emissive: 0xffffff,
        emissiveIntensity: .7,
        transparent: true,
        opacity: Math.min(1, Number(brightness.value)),
        roughness: .24,
        metalness: .08,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    cloud = new THREE.InstancedMesh(geometry, material, particles.length);
    const matrix = new THREE.Matrix4();
    particles.forEach((particle, index) => {
        matrix.makeScale(particle.scale, particle.scale, particle.scale);
        matrix.setPosition(particle.position);
        cloud.setMatrixAt(index, matrix);
        cloud.setColorAt(index, particle.color);
    });
    cloud.instanceMatrix.needsUpdate = true;
    cloud.instanceColor.needsUpdate = true;
    cloud.userData.particles = particles;
    scene.add(cloud);
    camera.position.set(0, 0, Math.max(32, extent * 1.25));
    controls.update();
    updateInfo(n, l, m);
    loading.style.display = "none";
}

density.addEventListener("input", () => {
    document.getElementById("densityVal").textContent = Number(density.value).toLocaleString();
    scheduleRebuild();
});
threshold.addEventListener("input", () => {
    document.getElementById("thresholdVal").textContent = threshold.value;
    scheduleRebuild();
});
orbital.addEventListener("change", rebuild);
size.addEventListener("input", () => {
    document.getElementById("sizeVal").textContent = size.value;
    if (cloud) cloud.scale.setScalar(Number(size.value) / 1.8);
});
brightness.addEventListener("input", () => {
    document.getElementById("brightnessVal").textContent = brightness.value;
    if (cloud) cloud.material.opacity = Math.min(1, Number(brightness.value));
});
positiveColor.addEventListener("input", () => { updateLegend();
    updatePhaseColors(); });
negativeColor.addEventListener("input", () => { updateLegend();
    updatePhaseColors(); });
twinkleSpeed.addEventListener("input", () => {
    document.getElementById("twinkleSpeedVal").textContent = twinkleSpeed.value;
});
twinkleAmount.addEventListener("input", () => {
    document.getElementById("twinkleAmountVal").textContent = twinkleAmount.value;
});
randomness.addEventListener("input", () => {
    document.getElementById("randomnessVal").textContent = randomness.value;
});
document.getElementById("rotate").onclick = () => {
    autoRotate = !autoRotate;
    document.getElementById("rotate").textContent = autoRotate ? "⟳ دوران تلقائي" : "⏸ إيقاف الدوران";
};
document.getElementById("reset").onclick = () => {
    controls.reset();
    rebuild();
};
addEventListener("resize", () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
});

function animate() {
    requestAnimationFrame(animate);
    const time = clock.getElapsedTime();
    if (autoRotate && cloud) cloud.rotation.y += .0025;
    if (cloud && cloud.instanceColor) {
        const mode = twinkleMode.value;
        const amount = Number(twinkleAmount.value);
        const speed = Number(twinkleSpeed.value);
        cloud.userData.particles.forEach((particle, index) => {
            let pulse = 1;
            if (mode !== "off") {
                const variation = 1 + Number(randomness.value) * .8;
                const wave = .5 + .5 * Math.sin(time * speed * particle.frequency * variation + particle.phase);
                pulse = 1 - amount * .55 + amount * .55 * wave;
            }
            cloud.setColorAt(index, animatedColor.copy(particle.color).multiplyScalar(pulse));
        });
        cloud.instanceColor.needsUpdate = true;
    }
    controls.update();
    renderer.render(scene, camera);
}

animate();
updateLegend();
rebuild();