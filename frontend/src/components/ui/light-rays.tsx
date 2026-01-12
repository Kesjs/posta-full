import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface LightRaysProps extends React.HTMLAttributes<HTMLDivElement> {
  rayOrigins?: number;
  mouseInfluence?: number;
  pulseSpeed?: number;
  baseOpacity?: number;
  falloff?: number;
  color?: string;
}

export function LightRays({
  className,
  rayOrigins = 8,
  mouseInfluence = 0.3,
  pulseSpeed = 0.8,
  baseOpacity = 0.15,
  falloff = 0.7,
  color = 'rgba(100, 200, 255, 0.6)',
  ...props
}: LightRaysProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    let animationFrameId: number;
    let mouseX = 0.5;
    let mouseY = 0.5;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / rect.width;
      mouseY = (e.clientY - rect.top) / rect.height;
    };

    const updateRays = () => {
      if (!container) return;
      
      const rays = container.querySelectorAll<HTMLDivElement>('.light-ray');
      const time = Date.now() * 0.001 * pulseSpeed;
      
      rays.forEach((ray, i) => {
        const angle = (i / rayOrigins) * Math.PI * 2;
        const baseX = 0.5;
        const baseY = 0.5;
        
        const targetX = baseX + Math.cos(angle) * 0.5;
        const targetY = baseY + Math.sin(angle) * 0.5;
        
        const x = baseX + (targetX - baseX) * (1 - falloff) + (mouseX - 0.5) * mouseInfluence;
        const y = baseY + (targetY - baseY) * (1 - falloff) + (mouseY - 0.5) * mouseInfluence;
        
        const pulse = (Math.sin(time + i) * 0.5 + 0.5) * 0.2 + 0.8;
        
        ray.style.setProperty('--x', `${x * 100}%`);
        ray.style.setProperty('--y', `${y * 100}%`);
        ray.style.opacity = `${baseOpacity * pulse}`;
      });
      
      animationFrameId = requestAnimationFrame(updateRays);
    };

    container.addEventListener('mousemove', handleMouseMove);
    updateRays();

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [rayOrigins, mouseInfluence, pulseSpeed, baseOpacity, falloff]);

  return (
    <div 
      ref={containerRef}
      className={cn(
        'absolute inset-0 pointer-events-none overflow-hidden',
        className
      )}
      {...props}
    >
      {Array.from({ length: rayOrigins }).map((_, i) => (
        <div
          key={i}
          className="light-ray absolute inset-0 origin-center"
          style={{
            '--x': '50%',
            '--y': '50%',
            '--color': color,
            background: `radial-gradient(
              circle at var(--x) var(--y),
              var(--color) 0%,
              transparent 70%
            )`,
          }}
        />
      ))}
    </div>
  );
}
