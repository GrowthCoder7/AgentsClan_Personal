"use client";

import React, { useEffect, useRef } from "react";

export default function AgentsClanHero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resizeCanvas = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const gridSize = 70;
    const particles = Array.from({ length: 15 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2 + 0.8,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
    }));

    const drawGrid = () => {
      ctx.beginPath();
      ctx.strokeStyle = "rgba(16,185,129,0.08)";
      ctx.lineWidth = 1;

      for (let x = 0; x < window.innerWidth; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, window.innerHeight);
      }
      for (let y = 0; y < window.innerHeight; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(window.innerWidth, y);
      }
      ctx.stroke();
    };

    const drawParticles = () => {
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(16,185,129,0.8)";
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > window.innerWidth) p.dx *= -1;
        if (p.y < 0 || p.y > window.innerHeight) p.dy *= -1;
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      drawGrid();
      drawParticles();
      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-white"
      style={{
        background: "linear-gradient(135deg, #001a00 0%, #000000 100%)",
        fontFamily: "'Space Grotesk', sans-serif",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      {/* Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Hero Section */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <div className="inline-flex items-center gap-2 border border-emerald-700/30 bg-emerald-900/20 rounded-full px-5 py-2 text-sm font-semibold mb-8">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping-slow" />
          AGENTS CLAN
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
          <span className="block glimmer">Ready to Join</span>
          <span className="block glimmer">the Web3</span>
          <span className="block glimmer">Revolution?</span>
        </h1>

        <p className="text-gray-400 max-w-xl mx-auto mb-8">
          Connect with{" "}
          <span className="text-emerald-400 font-semibold">Agents Clan</span> to
          accelerate your Web3 journey with expert guidance and
          community-powered growth.
        </p>

        {/* CTA */}
        <button
          onClick={() =>
            window.open("https://calendly.com/agentsclan/strategy-session", "_blank")
          }
          className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-emerald-700 rounded-xl text-lg font-semibold shadow-lg hover:scale-105 transition-transform"
        >
          Book a Call
        </button>

        {/* Session Info */}
        <div className="flex items-center justify-center gap-3 mt-4 text-sm text-gray-400">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 2L9.5 6.5L14 8L9.5 9.5L8 14L6.5 9.5L2 8L6.5 6.5L8 2Z"
              fill="#10b981"
            />
          </svg>
          <span>30-minute strategy session</span>
          <span>•</span>
          <span className="text-emerald-400 font-semibold">Free</span>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="relative z-10 mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center max-w-5xl px-6">
        {[
          {
            title: "Community Driven",
            desc: "Join a thriving ecosystem of Web3 pioneers and innovators.",
          },
          {
            title: "Web3 Focused",
            desc: "Specialized expertise in blockchain and decentralized tech.",
          },
          {
            title: "Expert Guidance",
            desc: "Strategic insights from experienced Web3 professionals.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="p-8 rounded-2xl bg-emerald-900/10 border border-emerald-800/30 backdrop-blur-sm 
                       hover:bg-emerald-800/20 hover:border-emerald-400/40 transition-all duration-300 
                       shadow-[0_0_20px_rgba(16,185,129,0.1)] hover:shadow-[0_0_30px_rgba(16,185,129,0.25)] 
                       hover:-translate-y-2"
          >
            <h3 className="text-emerald-400 text-xl font-semibold mb-3">
              {item.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Styles */}
      <style jsx>{`
        .glimmer {
          background: linear-gradient(
            90deg,
            #10b981 0%,
            #ffffff 25%,
            #10b981 50%,
            #ffffff 75%,
            #10b981 100%
          );
          background-size: 300% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: glimmer 8s linear infinite;
        }

        @keyframes glimmer {
          0% {
            background-position: 300% center;
          }
          100% {
            background-position: -300% center;
          }
        }

        @keyframes ping-slow {
          0%,
          100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.4);
            opacity: 0.3;
          }
        }
        .animate-ping-slow {
          animation: ping-slow 2.5s infinite;
        }
      `}</style>
    </div>
  );
}
