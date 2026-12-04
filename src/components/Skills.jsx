import React, { useEffect, useRef } from "react";

const TECH_SKILLS = [
  { name: "BACKEND(NODEJS[EXPRESS], MYSQL, MONGODB, POSTGRESQL, NESTJS)", percent: 80 },
  { name: "FRONTEND(HTML, CSS, JS, REACT, TYPESCRIPT, NEXTJS)", percent: 85 },
  { name: "Mobile App Development(iOS & Android) Flutter, React Native", percent: 80 },
  { name: "Machine Learning", percent: 65 },
  { name: ["java",",  ", " python",",  ", " ui/ux design"], percent: 70 },
];
const PROF_SKILLS = [ 
  { name: "Team Work", percent: 90, dots: 60 },
  { name: "Creativity", percent: 85, dots: 60 },
  { name: "Project Manager", percent: 70, dots: 36 },
  { name: "Communication", percent: 82, dots: 60 },
];

function RadialSkill({ name, percent, dots }) {
  const containerRef = useRef(null);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const markedCount = Math.floor((dots * percent) / 100);
    const angle = 360 / dots;

    el.innerHTML = Array.from({ length: dots }, (_, i) => {
      const markedClass = i < markedCount ? "marked" : "";
      return `<div class="point ${markedClass}" style="transform: rotate(${i * angle}deg);"></div>`;
    }).join("");
  }, [percent, dots]);

  return (
    <div className="radial-item">
      <div className="circle-box">
        <div className="points" ref={containerRef} />
        <span className="percent-text">{percent}%</span>
      </div>
      <p className="radial-label">{name}</p>
    </div>
  );
}

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <style>{`
        .skills-section {
          width: 100%;
          background-color: rgba(22, 31, 44, 0.85);
          color: #ffffff;
          padding: 60px 40px;
          font-family: "Poppins", sans-serif;
        }
        .skills-inner {
          max-width: 1200px;
          margin: 0 auto;
        }
        .skills-header {
          text-align: center;
          margin-bottom: 55px;
        }
        .skills-subtitle {
          font-size: 12px;
          letter-spacing: 3.5px;
          text-transform: uppercase;
          color: #cbd5e1;
          font-weight: 400;
          margin-bottom: 6px;
        }
        .skills-title {
          font-size: 38px;
          font-weight: 700;
          color: #2c7cf6;
          letter-spacing: 0.5px;
          margin: 0;
        }
        .skills-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          align-items: start;
        }
        .column-title {
          text-align: center;
          font-size: 18px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 36px;
        }
        .tech-skills-list {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
        .skill-info {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 10px;
          gap: 16px;
        }
        .skill-name {
          font-size: 15px;
          font-weight: 400;
          color: #f1f5f9;
          line-height: 1.45;
        }
        .skill-percent {
          font-size: 15px;
          font-weight: 400;
          color: #f1f5f9;
          white-space: nowrap;
        }
        .progress-track {
          width: 100%;
          height: 10px;
          background-color: #8c9ba5;
          border-radius: 999px;
          overflow: hidden;
        }
        .progress-fill {
          height: 100%;
          background-color: #2f80ed;
          border-radius: 999px;
          transition: width 1s ease-in-out;
        }
        .prof-skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 42px 30px;
          justify-items: center;
          padding-top: 8px;
        }
        .radial-item {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .circle-box {
          position: relative;
          width: 120px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.35);
          margin-bottom: 14px;
        }
        .percent-text {
          font-size: 20px;
          font-weight: 400;
          color: #ffffff;
          z-index: 2;
        }
        .points {
          position: absolute;
          inset: 0;
        }
        .point {
          position: absolute;
          width: 2px;
          height: 8px;
          background-color: #0b111a;
          top: 4px;
          left: 50%;
          transform-origin: 50% 56px;
          border-radius: 2px;
        }
        .point.marked {
          background-color: #1d4ed8;
          box-shadow: 0 0 6px rgba(47, 128, 237, 0.65);
        }
        .radial-label {
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          text-align: center;
          margin: 0;
        }
        @media (max-width: 900px) {
          .skills-container {
            grid-template-columns: 1fr;
            gap: 50px;
          }
        }
      `}</style>
      <div className="skills-inner">
        <div className="skills-header">
          <p className="skills-subtitle">TECHNICAL AND PROFESSIONAL</p>
          <h2 className="skills-title" style={{ color: "#ffffff" }}>My <span style={{ color: "#2c7cf6" }}>Skills</span></h2>
        </div>

        <div className="skills-container">
          <div className="skills-column">
            <h3 className="column-title">Technical Skills</h3>
            <div className="tech-skills-list">
              {TECH_SKILLS.map((skill) => (
                <div className="skill-bar-item" key={skill.name}>
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent">{skill.percent}%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${skill.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-column">
            <h3 className="column-title">Professional Skills</h3>
            <div className="prof-skills-grid">
              {PROF_SKILLS.map((skill) => (
                <RadialSkill
                  key={skill.name}
                  name={skill.name}
                  percent={skill.percent}
                  dots={skill.dots}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


