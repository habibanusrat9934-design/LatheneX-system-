import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  px: number; // projected points
  py: number;
  color: string;
  size: number;
  speedX: number;
  speedY: number;
  speedZ: number;
}

export default function ThreeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const rotation = useRef({ x: 0.5, y: -0.5 });
  const targetRotation = useRef({ x: 0.5, y: -0.5 });
  const particles = useRef<Particle[]>([]);
  const mouse = useRef({ x: 0, y: 0, realX: 0, realY: 0, active: false });

  // Initialize particles once
  const initParticles = () => {
    const arr: Particle[] = [];
    // Generate a beautiful spherical constellation of nodes
    const count = 120;
    const radius = 160;

    for (let i = 0; i < count; i++) {
      // Uniform spherical coordinates
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      // Soft shades of futuristic light blues
      const colors = ['#7DD3FC', '#38BDF8', '#93C5FD', '#E0F2FE', '#FFFFFF'];
      const color = colors[Math.floor(Math.random() * colors.length)];

      arr.push({
        x,
        y,
        z,
        px: 0,
        py: 0,
        color,
        size: Math.random() * 2 + 1.5,
        speedX: (Math.random() - 0.5) * 0.1,
        speedY: (Math.random() - 0.5) * 0.1,
        speedZ: (Math.random() - 0.5) * 0.1,
      });
    }
    particles.current = arr;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    initParticles();

    // Resize observer
    const handleResize = () => {
      const parent = containerRef.current;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    handleResize();

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Elastic rotation easing
      rotation.current.x += (targetRotation.current.x - rotation.current.x) * 0.1;
      rotation.current.y += (targetRotation.current.y - rotation.current.y) * 0.1;

      // Cache sine/cosine for 3D rotations
      const cosX = Math.cos(rotation.current.x);
      const sinX = Math.sin(rotation.current.x);
      const cosY = Math.cos(rotation.current.y);
      const sinY = Math.sin(rotation.current.y);

      // Camera focal length
      const focalLength = 320;

      // Project particles in 3D space
      particles.current.forEach(p => {
        // Slow self-drift
        p.x += p.speedX;
        p.y += p.speedY;
        p.z += p.speedZ;

        // Keep inside spherical domain elegantly
        const dist = Math.sqrt(p.x * p.x + p.y * p.y + p.z * p.z);
        if (dist > 220) {
          p.speedX *= -1;
          p.speedY *= -1;
          p.speedZ *= -1;
        }

        // Apply X-axis rotation
        let y1 = p.y * cosX - p.z * sinX;
        let z1 = p.z * cosX + p.y * sinX;

        // Apply Y-axis rotation
        let x2 = p.x * cosY - z1 * sinY;
        let z2 = z1 * cosY + p.x * sinY;

        // Shift camera Z depth
        const depth = z2 + 300;

        // Perspective scale ratio
        const scale = focalLength / (depth > 1 ? depth : 1);

        p.px = cx + x2 * scale;
        p.py = cy + y1 * scale;

        // Interactive mouse gravity effect
        if (mouse.current.active) {
          const dx = mouse.current.realX - p.px;
          const dy = mouse.current.realY - p.py;
          const mouseDist = Math.sqrt(dx * dx + dy * dy);
          if (mouseDist < 120) {
            // Soft attraction toward cursor
            p.px += (dx / mouseDist) * (120 - mouseDist) * 0.08;
            p.py += (dy / mouseDist) * (120 - mouseDist) * 0.08;
          }
        }

        // Compute opacity based on depth to create fully immersive look
        const opacity = Math.max(0.1, Math.min(1.0, (z2 + 180) / 360));

        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size * scale * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#38BDF8';
        ctx.globalAlpha = opacity;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      });

      // Draw connection wires between near points to make a digital neuron net
      ctx.globalAlpha = 0.12;
      ctx.lineWidth = 0.8;
      const maxWireLen = 65;

      for (let i = 0; i < particles.current.length; i++) {
        const pi = particles.current[i];
        for (let j = i + 1; j < particles.current.length; j++) {
          const pj = particles.current[j];
          const dx = pi.px - pj.px;
          const dy = pi.py - pj.py;
          const d2 = dx * dx + dy * dy;

          if (d2 < maxWireLen * maxWireLen) {
            ctx.beginPath();
            ctx.moveTo(pi.px, pi.py);
            ctx.lineTo(pj.px, pj.py);
            // Gradient matching primary colors
            const grad = ctx.createLinearGradient(pi.px, pi.py, pj.px, pj.py);
            grad.addColorStop(0, pi.color);
            grad.addColorStop(1, pj.color);
            ctx.strokeStyle = grad;
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  // Drag handlers for immersive rotation
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Relative offset inside canvas
    const rect = canvas.getBoundingClientRect();
    mouse.current.realX = e.clientX - rect.left;
    mouse.current.realY = e.clientY - rect.top;
    mouse.current.active = true;

    if (!isDragging) return;

    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;

    targetRotation.current.y += dx * 0.007;
    targetRotation.current.x += dy * 0.007;

    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
    mouse.current.active = false;
  };

  const scatterParticles = () => {
    // Shockwave dispersion on double click
    particles.current.forEach(p => {
      const mag = 4.5;
      p.speedX = (Math.random() - 0.5) * mag;
      p.speedY = (Math.random() - 0.5) * mag;
      p.speedZ = (Math.random() - 0.5) * mag;
      
      // Decelerate over time automatically
      setTimeout(() => {
        p.speedX = (Math.random() - 0.5) * 0.1;
        p.speedY = (Math.random() - 0.5) * 0.1;
        p.speedZ = (Math.random() - 0.5) * 0.1;
      }, 1000);
    });
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-[400px] sm:h-[480px] md:h-[600px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUpOrLeave}
      onMouseLeave={handleMouseUpOrLeave}
      onDoubleClick={scatterParticles}
    >
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 pointer-events-none drop-shadow-2xl" 
      />

      
      {/* Decorative center target */}
      <div className="w-16 h-16 rounded-full border border-sky-200/25 flex items-center justify-center animate-pulse duration-1000">
        <div className="w-8 h-8 rounded-full border border-sky-300/40 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-sky-400"></div>
        </div>
      </div>
    </div>
  );
}
