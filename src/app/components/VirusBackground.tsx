import { useEffect, useRef } from "react";
import { useSettings } from "../context/SettingsContext";

export const VirusBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { particleQuality, performanceMode, theme, particleOpacity } = useSettings();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Don't render if performance mode or particles are off
    if (performanceMode || particleQuality === "off") {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Adjust particle count based on quality
    const particleCountMap = {
      high: 40,
      medium: 25,
      low: 15,
      off: 0,
    };
    const particleCount = particleCountMap[particleQuality];

    // Determine particle color based on theme
    const getParticleColor = () => {
      if (theme === "light") return "0, 0, 0"; // Black for light theme
      if (theme === "cyberpunk") return "0, 255, 159"; // Green for cyberpunk
      return "255, 255, 255"; // White for dark theme
    };

    // Particles representing "virus" nodes
    const particles: Particle[] = [];

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      pulse: number;
      pulseSpeed: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
        this.pulse = 0;
        this.pulseSpeed = 0.05 + Math.random() * 0.05;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        this.pulse += this.pulseSpeed;
      }

      draw() {
        if (!ctx) return;
        const opacity = (Math.sin(this.pulse) + 1) / 2 * 0.5 + 0.2;
        const color = getParticleColor();
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${opacity})`;
        ctx.fill();

        // Draw connections (skip in low quality)
        if (particleQuality !== "low") {
          particles.forEach((p) => {
            const dx = this.x - p.x;
            const dy = this.y - p.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
              ctx.beginPath();
              ctx.moveTo(this.x, this.y);
              ctx.lineTo(p.x, p.y);
              ctx.strokeStyle = `rgba(${color}, ${0.1 * (1 - distance / 150)})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          });
        }

        // "Virus" spike effect on some particles (only in high quality)
        if (this.size > 2 && particleQuality === "high") {
             ctx.beginPath();
             ctx.arc(this.x, this.y, this.size * 2 + Math.sin(this.pulse) * 2, 0, Math.PI * 2);
             ctx.strokeStyle = `rgba(${color}, 0.05)`;
             ctx.stroke();
        }
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let animationFrameId: number;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleQuality, performanceMode, theme, particleOpacity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none mix-blend-screen"
      style={{ opacity: particleOpacity }}
    />
  );
};