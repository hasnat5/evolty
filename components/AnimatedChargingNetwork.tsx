/**
 * Evolty / Mira Grid: a tetrahedron-inspired animated EV charging topology.
 * It adapts the supplied 3D rotation reference into a charger, grid, traffic,
 * and fleet signal model rendered on a lightweight, responsive canvas.
 */
import { useEffect, useRef } from "react";

type Point3D = { x: number; y: number; z: number };

const nodes = [
    { point: { x: 0, y: 0.98, z: 0 }, label: "GRID", type: "grid" },
    { point: { x: -0.95, y: -0.36, z: -0.55 }, label: "TRAFFIC", type: "signal" },
    { point: { x: 0.95, y: -0.36, z: -0.55 }, label: "FLEET", type: "signal" },
    { point: { x: 0, y: -0.36, z: 1 }, label: "CHARGE", type: "charger" },
];

const edges = [
    [0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [3, 1],
] as const;

function rotate(point: Point3D, time: number): Point3D {
    const y = time * 0.27;
    const x = Math.sin(time * 0.19) * 0.36 - 0.12;
    const z = time * 0.11;
    const yRotated = { x: point.x * Math.cos(y) - point.z * Math.sin(y), y: point.y, z: point.x * Math.sin(y) + point.z * Math.cos(y) };
    const xRotated = { x: yRotated.x, y: yRotated.y * Math.cos(x) - yRotated.z * Math.sin(x), z: yRotated.y * Math.sin(x) + yRotated.z * Math.cos(x) };
    return { x: xRotated.x * Math.cos(z) - xRotated.y * Math.sin(z), y: xRotated.x * Math.sin(z) + xRotated.y * Math.cos(z), z: xRotated.z };
}

function drawCharger(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, alpha: number) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.strokeStyle = "#8ff0ca";
    ctx.lineWidth = Math.max(1.5, size * 0.075);
    ctx.strokeRect(-size * 0.28, -size * 0.42, size * 0.56, size * 0.78);
    ctx.beginPath();
    ctx.moveTo(-size * 0.11, -size * 0.14);
    ctx.lineTo(size * 0.1, -size * 0.14);
    ctx.moveTo(0, -size * 0.3);
    ctx.lineTo(0, size * 0.26);
    ctx.moveTo(size * 0.28, size * 0.05);
    ctx.bezierCurveTo(size * 0.67, size * 0.05, size * 0.64, size * 0.48, size * 0.35, size * 0.45);
    ctx.stroke();
    ctx.restore();
}

export function AnimatedChargingNetwork() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const frameRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let time = 0;
        let width = 0;
        let height = 0;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const rect = canvas.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            const centerX = width / 2;
            const centerY = height / 2 - 8;
            const scale = Math.min(width, height) * 0.27;
            const activeTime = reduceMotion ? 1.4 : time;
            const projected = nodes.map((node) => {
                const p = rotate(node.point, activeTime);
                return { ...node, x: centerX + p.x * scale, y: centerY - p.y * scale, z: p.z };
            });

            ctx.save();
            ctx.strokeStyle = "rgba(16, 185, 129, .18)";
            ctx.lineWidth = 1;
            for (let x = 0; x < width; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke(); }
            for (let y = 0; y < height; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke(); }
            ctx.restore();

            edges.forEach(([from, to], index) => {
                const a = projected[from];
                const b = projected[to];
                const depth = (a.z + b.z + 2) / 4;
                ctx.save();
                ctx.globalAlpha = 0.22 + depth * 0.55;
                ctx.strokeStyle = index % 2 === 0 ? "#10b981" : "#d1fae5";
                ctx.lineWidth = 1 + depth;
                ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                const progress = (Math.sin(time * 1.5 + index * 1.8) + 1) / 2;
                const px = a.x + (b.x - a.x) * progress;
                const py = a.y + (b.y - a.y) * progress;
                ctx.globalAlpha = 0.95;
                ctx.fillStyle = "#6ee7b7";
                ctx.fillRect(px - 2, py - 2, 4, 4);
                ctx.restore();
            });

            projected.sort((a, b) => a.z - b.z).forEach((node) => {
                const depth = (node.z + 1.4) / 2.8;
                const size = 16 + depth * 16;
                const alpha = 0.4 + depth * 0.6;
                if (node.type === "charger") drawCharger(ctx, node.x, node.y, size, alpha);
                else {
                    ctx.save();
                    ctx.globalAlpha = alpha;
                    ctx.fillStyle = node.type === "grid" ? "#10b981" : "#d1fae5";
                    ctx.fillRect(node.x - size / 2, node.y - size / 2, size, size);
                    ctx.fillStyle = "#071a13";
                    ctx.fillRect(node.x - size * 0.15, node.y - size * 0.15, size * 0.3, size * 0.3);
                    ctx.restore();
                }
                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.font = "600 9px IBM Plex Sans, sans-serif";
                ctx.textAlign = "center";
                ctx.fillStyle = "#d1fae5";
                ctx.fillText(node.label, node.x, node.y + size + 15);
                ctx.restore();
            });

            ctx.save();
            ctx.fillStyle = "rgba(209, 250, 229, .65)";
            ctx.font = "500 10px IBM Plex Sans, sans-serif";
            ctx.textAlign = "left";
            ctx.fillText("LIVE SIGNAL TOPOLOGY", 16, height - 20);
            ctx.textAlign = "right";
            ctx.fillText("4 INPUT LAYERS", width - 16, height - 20);
            ctx.restore();

            if (!reduceMotion) time += 0.012;
            frameRef.current = requestAnimationFrame(draw);
        };

        resize();
        window.addEventListener("resize", resize);
        draw();
        return () => { window.removeEventListener("resize", resize); cancelAnimationFrame(frameRef.current); };
    }, []);

    return <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />;
}
