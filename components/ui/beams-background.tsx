"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedGradientBackgroundProps {
    className?: string;
    children?: React.ReactNode;
    intensity?: "subtle" | "medium" | "strong";
    theme?: "pastel-pink" | "dark-rose" | "dark-blue";
}

interface Beam {
    x: number;
    y: number;
    width: number;
    length: number;
    angle: number;
    speed: number;
    opacity: number;
    hue: number;
    pulse: number;
    pulseSpeed: number;
    sway: number;
}

function createBeam(width: number, height: number, theme: string = "pastel-pink"): Beam {
    const angle = -35 + Math.random() * 12;
    let hue = 330 + Math.random() * 25;
    if (theme === "dark-blue") {
        hue = 190 + Math.random() * 70;
    }

    return {
        x: Math.random() * width * 1.5 - width * 0.25,
        y: Math.random() * height * 1.5 - height * 0.25,
        width: 45 + Math.random() * 80,
        length: height * 2.2,
        angle: angle,
        // Increased speed for distinctly visible movement
        speed: 1.8 + Math.random() * 2.2,
        // Higher opacity for vivid beam lines
        opacity: 0.45 + Math.random() * 0.3,
        hue: hue,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.04 + Math.random() * 0.05,
        sway: (Math.random() - 0.5) * 0.8
    };
}

export function BeamsBackground({
    className,
    children,
    intensity = "strong",
    theme = "pastel-pink",
}: AnimatedGradientBackgroundProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const beamsRef = useRef<Beam[]>([]);
    const animationFrameRef = useRef<number>(0);
    const MINIMUM_BEAMS = 24;

    const opacityMap = {
        subtle: 0.7,
        medium: 0.85,
        strong: 1,
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const updateCanvasSize = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            ctx.scale(dpr, dpr);

            const totalBeams = MINIMUM_BEAMS * 1.5;
            beamsRef.current = Array.from({ length: totalBeams }, () =>
                createBeam(canvas.width, canvas.height, theme)
            );
        };

        updateCanvasSize();
        window.addEventListener("resize", updateCanvasSize);

        function resetBeam(beam: Beam, index: number, totalBeams: number) {
            if (!canvas) return beam;
            
            const column = index % 3;
            const spacing = canvas.width / 3;

            beam.y = canvas.height + 150;
            beam.x =
                column * spacing +
                spacing / 2 +
                (Math.random() - 0.5) * spacing * 0.5;
            beam.width = 60 + Math.random() * 90;
            beam.speed = 1.6 + Math.random() * 2.0;
            beam.hue = theme === "dark-blue" 
                ? 190 + (index * 70) / totalBeams 
                : 330 + (index * 25) / totalBeams;
            beam.opacity = 0.45 + Math.random() * 0.3;
            return beam;
        }

        function drawBeam(ctx: CanvasRenderingContext2D, beam: Beam) {
            ctx.save();
            ctx.translate(beam.x, beam.y);
            ctx.rotate((beam.angle * Math.PI) / 180);

            const pulsingOpacity =
                beam.opacity *
                (0.85 + Math.sin(beam.pulse) * 0.25) *
                opacityMap[intensity];

            const gradient = ctx.createLinearGradient(0, 0, 0, beam.length);

            const sat = theme === "dark-blue" ? "85%" : "88%";
            const light = theme === "dark-blue" ? "65%" : "72%";

            gradient.addColorStop(0, `hsla(${beam.hue}, ${sat}, ${light}, 0)`);
            gradient.addColorStop(
                0.1,
                `hsla(${beam.hue}, ${sat}, ${light}, ${pulsingOpacity * 0.6})`
            );
            gradient.addColorStop(
                0.4,
                `hsla(${beam.hue}, ${sat}, ${light}, ${pulsingOpacity})`
            );
            gradient.addColorStop(
                0.6,
                `hsla(${beam.hue}, ${sat}, ${light}, ${pulsingOpacity})`
            );
            gradient.addColorStop(
                0.9,
                `hsla(${beam.hue}, ${sat}, ${light}, ${pulsingOpacity * 0.6})`
            );
            gradient.addColorStop(1, `hsla(${beam.hue}, ${sat}, ${light}, 0)`);

            ctx.fillStyle = gradient;
            ctx.fillRect(-beam.width / 2, 0, beam.width, beam.length);
            ctx.restore();
        }

        function animate() {
            if (!canvas || !ctx) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            // Reduced blur filter for sharper, distinctly visible beam lines
            ctx.filter = "blur(14px)";

            beamsRef.current.forEach((beam, index) => {
                beam.y -= beam.speed;
                beam.x += Math.sin(beam.pulse) * 0.6; // Gentle lateral sway
                beam.pulse += beam.pulseSpeed;

                if (beam.y + beam.length < -150) {
                    resetBeam(beam, index, beamsRef.current.length);
                }

                drawBeam(ctx, beam);
            });

            animationFrameRef.current = requestAnimationFrame(animate);
        }

        animate();

        return () => {
            window.removeEventListener("resize", updateCanvasSize);
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [intensity, theme]);

    const bgClass = theme === "pastel-pink" 
        ? "bg-[#FDF5F8]" 
        : theme === "dark-rose" 
        ? "bg-[#2A1822]" 
        : "bg-neutral-950";

    const textClass = theme === "pastel-pink" ? "text-[#3D202D]" : "text-white";
    const subtextClass = theme === "pastel-pink" ? "text-[#8C6D7A]" : "text-white/70";

    return (
        <div
            className={cn(
                "relative min-h-screen w-full overflow-hidden transition-colors duration-500",
                bgClass,
                className
            )}
        >
            <canvas
                ref={canvasRef}
                className="absolute inset-0"
                style={{ filter: "blur(12px)" }}
            />

            <motion.div
                className={cn(
                    "absolute inset-0",
                    theme === "pastel-pink" ? "bg-rose-100/10" : "bg-neutral-950/5"
                )}
                animate={{
                    opacity: [0.05, 0.15, 0.05],
                }}
                transition={{
                    duration: 8,
                    ease: "easeInOut",
                    repeat: Number.POSITIVE_INFINITY,
                }}
                style={{
                    backdropFilter: "blur(20px)",
                }}
            />

            {children ? (
                <div className="relative z-10 w-full">{children}</div>
            ) : (
                <div className="relative z-10 flex h-screen w-full items-center justify-center">
                    <div className="flex flex-col items-center justify-center gap-6 px-4 text-center">
                        <motion.h1
                            className={cn(
                                "text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tighter",
                                textClass
                            )}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            Siri Beauty Spot
                            <br />
                            & Makeover
                        </motion.h1>
                        <motion.p
                            className={cn(
                                "text-lg md:text-2xl lg:text-3xl tracking-tighter max-w-xl",
                                subtextClass
                            )}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            Subtle Pink Aesthetic & Luxury Indian Salon Experience
                        </motion.p>
                    </div>
                </div>
            )}
        </div>
    );
}
