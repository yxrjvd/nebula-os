'use client';

import { cn } from '@/lib/utils';

interface AuroraBackgroundProps {
  className?: string;
  intensity?: 'subtle' | 'medium' | 'strong';
}

export default function AuroraBackground({
  className,
  intensity = 'medium',
}: AuroraBackgroundProps) {
  const opacityMap = { subtle: 0.15, medium: 0.3, strong: 0.5 };
  const opacity = opacityMap[intensity];

  return (
    <div
      aria-hidden
      className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}
    >
      <div
        className="absolute -top-[40%] -left-[20%] w-[60vw] h-[60vw] rounded-full blur-[120px] animate-aurora"
        style={{
          background: `radial-gradient(circle, rgba(124, 92, 255, ${opacity}) 0%, transparent 70%)`,
        }}
      />
      <div
        className="absolute -bottom-[30%] -right-[20%] w-[55vw] h-[55vw] rounded-full blur-[120px] animate-aurora"
        style={{
          background: `radial-gradient(circle, rgba(77, 168, 255, ${opacity * 0.8}) 0%, transparent 70%)`,
          animationDelay: '-7s',
        }}
      />
      <div
        className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] rounded-full blur-[120px] animate-aurora"
        style={{
          background: `radial-gradient(circle, rgba(197, 255, 74, ${opacity * 0.3}) 0%, transparent 70%)`,
          animationDelay: '-14s',
        }}
      />
      <div
        className="absolute inset-0 grain"
        style={{ opacity: 0.04 }}
      />
    </div>
  );
}
