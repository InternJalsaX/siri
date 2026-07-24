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
}

function createBeam(width: number, height: number, theme: string = "pastel-pink"): Beam {
    const angle = -35 + Math.random() * 10;
    
    // Set HSL Hue range based on theme (Pastel Pink: 330 - 355)
    let hue = 330 + Math.random() * 25;
    if (theme === "dark-blue") {
        hue = 190 + Math.random() * 70;
    }

    return {
        x: Math.random() * width * 1.5 - width * 0.25,
        y: Math.random() * height * 1.5 - height * 0.25,
        width: 30 + Math.random() * 60,
        length: height * 2.5,
        angle: angle,
        speed: 0.6 + Math.random() * 1.2,
        opacity: 0.15 + Math.random() * 0.2,
        hue: hue,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.03,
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
    const MINIMUM_BEAMS = 20;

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

            beam.y = canvas.height + 100;
            beam.x =
                column * spacing +
                spacing / 2 +
                (Math.random() - 0.5) * spacing * 0.5;
            beam.width = 100 + Math.random() * 100;
            beam.speed = 0.5 + Math.random() * 0.4;
            
            // Pastel Pink Hue calculation (330 - 355)
            beam.hue = theme === "dark-blue" ? 190 + (index * 70) / totalBeams : 330 + (index * 25) / totalBeams;
            beam.opacity = 0.2 + Math.random() * 0.15;
            return beam;
        }

        function drawBeam(ctx: CanvasRenderingContext2D, beam: Beam) {
            ctx.save();
            ctx.translate(beam.x, beam.y);
            ctx.rotate((beam.angle * Math.PI) / 180);

            // Calculate pulsing opacity
            const pulsingOpacity =
                beam.opacity *
                (0.8 + Math.sin(beam.pulse) * 0.2) *
                opacityMap[intensity];

            const gradient = ctx.createLinearGradient(0, 0, 0, beam.length);

            // Pastel Pink Lightness & Saturation (80% Saturation, 78% Lightness for soft blush glow)
            const sat = theme === "dark-blue" ? "85%" : "82%";
            const light = theme === "dark-blue" ? "65%" : "78%";

            gradient.addColorStop(0, `hsla(${beam.hue}, ${sat}, ${light}, 0)`);
            gradient.addColorStop(
                0.1,
                `hsla(${beam.hue}, ${sat}, ${light}, ${pulsingOpacity * 0.5})`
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
                `hsla(${beam.hue}, ${sat}, ${light}, ${pulsingOpacity * 0.5})`
            );
            gradient.addColorStop(1, `hsla(${beam.hue}, ${sat}, ${light}, 0)`);

            ctx.fillStyle = gradient;
            ctx.fillRect(-beam.width / 2, 0, beam.width, beam.length);
            ctx.restore();
        }

        function animate() {
            if (!canvas || !ctx) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.filter = "blur(35px)";

            const totalBeams = beamsRef.current.length;
            beamsRef.current.forEach((beam, index) => {
                beam.y -= beam.speed;
                beam.pulse += beam.pulseSpeed;

                // Reset beam when it goes off screen
                if (beam.y + beam.length < -100) {
                    resetBeam(beam, index, totalBeams);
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

    // Pastel pink vs dark rose background colors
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
                style={{ filter: "blur(15px)" }}
            />

            <motion.div
                className={cn(
                    "absolute inset-0",
                    theme === "pastel-pink" ? "bg-rose-100/20" : "bg-neutral-950/5"
                )}
                animate={{
                    opacity: [0.1, 0.25, 0.1],
                }}
                transition={{
                    duration: 10,
                    ease: "easeInOut",
                    repeat: Number.POSITIVE_INFINITY,
                }}
                style={{
                    backdropFilter: "blur(50px)",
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
