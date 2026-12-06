
import { useEffect, useState } from "react";
import { Github, Linkedin, ArrowUpRight, Terminal } from "lucide-react";

const LAUNCH_DATE = new Date("2026-12-31T18:30:00Z").getTime();

function getTimeLeft() {
  const difference = Math.max(0, LAUNCH_DATE - Date.now());

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function App() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());
  const [typedText, setTypedText] = useState("");
  const [completed, setCompleted] = useState(false);

  const terminalText = "Building something meaningful...";

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let index = 0;

    const typingTimer = setInterval(() => {
      index++;
      setTypedText(terminalText.slice(0, index));

      if (index >= terminalText.length) {
        clearInterval(typingTimer);
        setCompleted(true);
      }
    }, 75);

    return () => clearInterval(typingTimer);
  }, []);

  const countdownItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <main className="landing-page">
      <div className="background-grid" />
      <div className="glow glow-one" />
      <div className="glow glow-two" />
      <ParticleCanvas />

      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-mark">P.</span>
          <span>PRANAVAN<span className="brand-muted">.DEV</span></span>
        </a>

        <span className="status">
          <span className="status-dot" />
          WEBSITE UNDER DEVELOPMENT
        </span>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            A NEW DIGITAL EXPERIENCE
          </div>

          <h1>
            Something
            <br />
            <span className="gradient-text">Awesome</span>
            <br />
            Is In The Works<span className="orange-dot">.</span>
          </h1>

          <p className="description">
            I'm working behind the scenes to build a new experience.
            A place to showcase my work, projects, and journey in technology.
          </p>

          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span />
                <span />
                <span />
              </div>
              <div className="terminal-title">
                <Terminal size={13} />
                <span>developer@pranavan:~</span>
              </div>
            </div>

            <div className="terminal-body">
              <span className="terminal-prompt">➜</span>
              <span className="terminal-path">~</span>
              <span className="terminal-command">{typedText}</span>
              <span className={`cursor ${completed ? "blink" : ""}`} />
            </div>
          </div>

          <div className="countdown-section">
            <div className="countdown-heading">
              <span>THE NEW SITE GOES LIVE IN</span>
              <span className="launch-date">01 JAN 2027</span>
            </div>

            <div className="countdown">
              {countdownItems.map((item) => (
                <div className="countdown-item" key={item.label}>
                  <div className="countdown-value">
                    {String(item.value).padStart(2, "0")}
                  </div>
                  <div className="countdown-label">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="social-links">
            <span className="social-caption">FIND ME HERE</span>

            <a
              href="https://github.com/pranavan-dev"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
              <span>GitHub</span>
              <ArrowUpRight size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/pranavandev/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="hero-decoration" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-core">
            <span>P</span>
          </div>
          <div className="orbit-label">CREATING THE FUTURE</div>
        </div>
      </section>

      <footer className="footer">
        <span>© 2026 PRANAVAN S.</span>
        <span>DESIGNED & DEVELOPED WITH PASSION</span>
        <span>SRI LANKA <span className="footer-dot">●</span></span>
      </footer>
    </main>
  );
}

function ParticleCanvas() {
  useEffect(() => {
    const canvas = document.getElementById("particle-canvas");
    const context = canvas.getContext("2d");
    let animationFrame;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      context.setTransform(
        window.devicePixelRatio, 0, 0,
        window.devicePixelRatio, 0, 0
      );

      particles = Array.from({ length: 65 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.6 + 0.4,
        speedX: (Math.random() - 0.5) * 0.35,
        speedY: (Math.random() - 0.5) * 0.35,
        opacity: Math.random() * 0.55 + 0.15,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      particles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > window.innerWidth) {
          particle.speedX *= -1;
        }

        if (particle.y < 0 || particle.y > window.innerHeight) {
          particle.speedY *= -1;
        }

        context.beginPath();
        context.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );
        context.fillStyle = `rgba(255, 126, 45, ${particle.opacity})`;
        context.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);

          if (distance < 115) {
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.strokeStyle =
              `rgba(255, 126, 45, ${0.12 * (1 - distance / 115)})`;
            context.lineWidth = 0.6;
            context.stroke();
          }
        }
      }

      animationFrame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas id="particle-canvas" className="particle-canvas" />;
}

export default App;
