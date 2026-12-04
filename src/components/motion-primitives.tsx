"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * GSAP entrance & scroll-reveal wrapper.
 * Animates direct or nested elements marked with `data-reveal` smoothly on mount/scroll.
 */
export function PageReveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = containerRef.current;
      if (!el) return;

      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", el);
      if (items.length === 0) return;

      // Animate initial above-the-fold items with a crisp stagger
      const immediate = items.slice(0, 3);
      const scrolled = items.slice(3);

      gsap.fromTo(
        immediate,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      scrolled.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

/**
 * Live Dhaka, Bangladesh local time widget (BST / UTC+6).
 */
export function LiveDhakaClock({ className }: { className?: string }) {
  const [time, setTime] = useState<string>("--:--:--");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return <span className={cn("font-mono tabular-nums", className)}>{time}</span>;
}

/**
 * One-click copy email button with Framer Motion tap feedback.
 */
export function CopyEmailButton({
  email,
  className,
  label = "Copy email",
}: {
  email: string;
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.97 }}
      onClick={handleCopy}
      className={cn(
        "inline-flex cursor-pointer items-center gap-1.5 transition-colors",
        className
      )}
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-[#c2410c]" aria-hidden="true" />
          <span className="text-[#c2410c]">Copied</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5 text-[#57534e]" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </motion.button>
  );
}
