import React, { useEffect, useState } from 'react';
import './TechBackground.css';

const AnimatedBackground = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Generate random particles
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDuration: `${15 + Math.random() * 20}s`,
    animationDelay: `${Math.random() * 10}s`,
  }));

  // Generate random hexagons
  const hexagons = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 90}%`,
    top: `${Math.random() * 90}%`,
    size: 50 + Math.random() * 100,
    animationDuration: `${20 + Math.random() * 20}s`,
  }));

  // Code snippets to display
  const codeSnippets = [
    { text: "const dev = true;", top: "20%", left: "10%" },
    { text: "import Future from 'now';", top: "40%", left: "80%" },
    { text: "return <Success />;", top: "70%", left: "15%" },
    { text: "await launch();", top: "15%", left: "70%" },
    { text: "if (optimize) run();", top: "85%", left: "60%" }
  ];

  return (
    <div className="tech-bg-container">
      {/* Background Grid */}
      <div className="tech-grid"></div>

      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-40"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.15), transparent 70%)'
        }}
      ></div>

      {/* Floating Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="tech-particle"
          style={{
            left: p.left,
            animation: `float-up ${p.animationDuration} linear infinite`,
            animationDelay: p.animationDelay
          }}
        ></div>
      ))}

      {/* Hexagons */}
      {hexagons.map((hex) => (
        <svg
          key={hex.id}
          className="tech-hexagon"
          width={hex.size}
          height={hex.size}
          viewBox="0 0 100 100"
          style={{
            left: hex.left,
            top: hex.top,
            animation: `spin-slow ${hex.animationDuration} linear infinite`,
          }}
        >
          <polygon 
            points="50 0, 93.3 25, 93.3 75, 50 100, 6.7 75, 6.7 25" 
            style={{ animation: 'pulse-glow 4s ease-in-out infinite' }}
          />
        </svg>
      ))}

      {/* Animated Code Snippets */}
      {codeSnippets.map((code, index) => (
        <div
          key={index}
          className="tech-code"
          style={{
            top: code.top,
            left: code.left,
            animation: `code-fade 8s ease-in-out infinite`,
            animationDelay: `${index * 2}s`
          }}
        >
          {code.text}
        </div>
      ))}
      
      {/* Connecting Lines Effect (Simulated) */}
      <div 
        className="tech-line" 
        style={{ top: '30%', left: '20%', animation: 'line-anim 5s ease-in-out infinite' }}
      ></div>
      <div 
        className="tech-line" 
        style={{ top: '60%', left: '60%', animation: 'line-anim 7s ease-in-out infinite', animationDelay: '1s' }}
      ></div>
    </div>
  );
};

export default AnimatedBackground;