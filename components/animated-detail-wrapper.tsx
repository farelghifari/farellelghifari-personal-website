"use client";

import React from "react";

export function AnimatedDetailWrapper({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

export function AnimatedSection({ 
  children, 
  className, 
  delay = 0 
}: { 
  children: React.ReactNode; 
  className?: string;
  delay?: number;
}) {
  return (
    <div 
      className={`${className || ''} animate-fade-in-up opacity-0`}
      style={{ 
        animationDelay: `${delay * 75}ms`,
        animationFillMode: 'forwards'
      }}
    >
      {children}
    </div>
  );
}
