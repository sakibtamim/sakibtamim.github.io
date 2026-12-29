"use client";

import Link from "next/link";
import Image from "next/image";
import { 
  ArrowUpRight,
  Code2,
  Layers3,
  Sparkles,
  Gauge,
  DatabaseZap,
  Cloud
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const iconMap: Record<string, React.ComponentType<any>> = {
  Code2,
  Layers3,
  Sparkles,
  Gauge,
  DatabaseZap,
  Cloud,
};

function ServiceCard({ service, idx }: { service: typeof siteConfig.services[0]; idx: number }) {
  const accentColor = service.color;
  const IconComponent = iconMap[service.icon] || Code2;

  // Motion values for tracking mouse position (from -0.5 to 0.5)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth spring physics configuration for card tilt
  const springConfig = { stiffness: 200, damping: 25, mass: 0.5 };
  
  // Transform values for 3D tilt
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), springConfig);

  // Spotlight coordinates for glow effect
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative coordinates for tilt (-0.5 to 0.5)
    const mouseX = (event.clientX - rect.left) / width - 0.5;
    const mouseY = (event.clientY - rect.top) / height - 0.5;
    
    x.set(mouseX);
    y.set(mouseY);

    // Absolute pixel coordinates for local spotlight position
    setSpotlightPos({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  }

  function handleMouseEnter() {
    setIsHovered(true);
  }

  function handleMouseLeave() {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  }

  return (
    <Link 
      href={`/services/${service.id}`}
      className="w-full h-full block group"
      style={{ perspective: "1200px" }}
    >
      <motion.div 
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileHover={{
          scale: 1.015,
          y: -4,
        }}
        transition={{
          type: "spring",
          stiffness: 250,
          damping: 20,
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          ["--accent-color" as any]: accentColor,
        }}
        className="relative w-full h-full flex flex-col justify-between bg-white dark:bg-[#0d0e12] border border-neutral-200 dark:border-neutral-800 hover:border-[var(--accent-color)] dark:hover:border-[var(--accent-color)] transition-colors duration-300 rounded-2xl cursor-pointer hover:shadow-2xl dark:hover:shadow-black/40 overflow-hidden"
      >
        {/* Dynamic Spotlight Layer - placed on top (z-20) to overlay the diagram background */}
        {isHovered && (
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-20"
            style={{
              background: `radial-gradient(circle 220px at ${spotlightPos.x}px ${spotlightPos.y}px, ${accentColor}18, transparent 80%)`,
            }}
          />
        )}

        <div style={{ transformStyle: "preserve-3d" }} className="z-10 w-full">
          {/* Landscape Illustration Container - aspect-[2.1/1] matching screenshot */}
          {(service.imageLight || service.imageDark) && (
            <div 
              style={{ 
                transform: isHovered ? "translateZ(20px)" : "translateZ(0px)",
                transformStyle: "preserve-3d",
                transition: "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)"
              }}
              className="relative w-full aspect-[2.1/1] bg-white dark:bg-black flex items-center justify-center border-b border-neutral-200 dark:border-neutral-800/60 overflow-hidden"
            >
              {service.imageLight && (
                <Image
                  src={service.imageLight}
                  alt={service.title}
                  fill
                  className={`object-cover transition-transform duration-500 group-hover:scale-103 ${
                    service.imageDark ? "dark:hidden block" : "block"
                  }`}
                  sizes="(max-w-768px) 100vw, 50vw"
                />
              )}
              {service.imageDark && (
                <Image
                  src={service.imageDark}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-103 dark:block hidden"
                  sizes="(max-w-768px) 100vw, 50vw"
                />
              )}
            </div>
          )}

          {/* Card Content Wrapper */}
          <div 
            style={{ 
              transform: isHovered ? "translateZ(10px)" : "translateZ(0px)",
              transition: "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)"
            }}
            className="p-5 flex flex-col gap-3"
          >
            {/* Header: Icon Box + Title/Subtitle */}
            <div className="flex items-center gap-3">
              {/* Icon Container */}
              <div 
                className="w-9 h-9 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 flex items-center justify-center flex-shrink-0 shadow-sm transition-all duration-300 group-hover:border-[var(--accent-color)]/30"
              >
                <IconComponent 
                  className="w-4.5 h-4.5 text-neutral-600 dark:text-neutral-300 transition-colors duration-300"
                  style={isHovered ? { color: accentColor } : {}}
                />
              </div>

              {/* Title Block */}
              <div>
                <h3 className="text-sm font-bold text-neutral-900 dark:text-[#F9FAFB] leading-tight mb-0.5 group-hover:text-[var(--accent-color)] transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-[10px] font-mono font-medium text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                  {service.footerLabel}
                </p>
              </div>
            </div>

            {/* Description Text */}
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans line-clamp-2">
              {service.description}
            </p>
          </div>
        </div>

        {/* Card Action / Footer Bar with Padding */}
        <div 
          style={{ 
            transform: isHovered ? "translateZ(5px)" : "translateZ(0px)",
            transition: "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)"
          }}
          className="px-5 pb-5 z-10"
        >
          <div className="flex items-center justify-between w-full pt-3.5 border-t border-neutral-100 dark:border-neutral-800/60">
            <span 
              className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500"
            >
              {service.footerLabel}
            </span>
            
            <div className="flex items-center gap-1 text-xs font-semibold text-neutral-600 dark:text-neutral-300 group-hover:text-[var(--accent-color)] transition-colors duration-300">
              <span>Details</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export function ServicesOverview() {
  return (
    <div className="border w-full border-b border-neutral-100 dark:border-neutral-800 dark:bg-[#0f0f11]">
      <div className="w-full max-w-2xl lg:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-x border-neutral-200 dark:border-neutral-900 py-8 sm:py-10">
        
        {/* Section Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="relative font-display text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Services & Expertise
          </h2>
        </div>

        {/* Services Grid (2 Columns on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {siteConfig.services
            .filter((service) => service.id !== "full-stack-development") // agyis: no-mutant filter out full-stack card from UI rendering
            .map((service, idx) => (
              <ServiceCard key={service.id} service={service} idx={idx} />
            ))}
        </div>

      </div>
    </div>
  );
}
