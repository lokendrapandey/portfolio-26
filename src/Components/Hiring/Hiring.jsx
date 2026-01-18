import React from "react";
import "./hiring.css";
import icon from "../../../public/Group 1000004287.svg";
import icon1 from "../../../public/Group 1000004288.png";
import icon2 from "../../../public/Group 1000004289.svg";
import icon3 from "../../../public/Group 1000004290.svg";
import icon4 from "../../../public/Group 1000004291.svg";

export default function Hiring() {
  return (
    <section className="process-section">
      <h2 className="process-title">Process of Hiring Remote Developers</h2>

      <div className="timeline">

        {/* STEP 01 (Right content) */}
        <div className="timeline-row">
          <div className="col empty"></div>

          <div className="col center">
            <div className="circle">
              <img src={icon} alt="" />
            </div>
          </div>

          <div className="col content">
            <span className="step">STEP 01</span>
            <h3>Share Your Requirements</h3>
            <p>
              Start by outlining what you need, skills, experience, project
              scope, and timeline.
            </p>
          </div>
        </div>

        {/* STEP 02 (Left content) */}
        <div className="timeline-row">
          <div className="col content">
            <span className="step">STEP 02</span>
            <h3>Shortlist The Talent</h3>
            <p>
              We review portfolios, technical skills and select the best
              matching developers.
            </p>
          </div>

          <div className="col center">
            <div className="circle">
              <img src={icon} alt="" />
            </div>
          </div>

          <div className="col empty"></div>
        </div>

        {/* STEP 03 (Right content) */}
        <div className="timeline-row">
          <div className="col empty"></div>

          <div className="col center">
            <div className="circle">
              <img src={icon2} alt="" />
            </div>
          </div>

          <div className="col content">
            <span className="step">STEP 03</span>
            <h3>Conduct Interviews</h3>
            <p>
              Assess technical expertise, communication skills and
              problem-solving ability.
            </p>
          </div>
        </div>

        {/* STEP 04 (Left content) */}
        <div className="timeline-row">
          <div className="col content">
            <span className="step">STEP 04</span>
            <h3>Onboard & Integrate Smoothly</h3>
            <p>
              We help onboard developers and integrate them into your workflow.
            </p>
          </div>

          <div className="col center">
            <div className="circle">
              <img src={icon3} alt="" />
            </div>
          </div>

          <div className="col empty"></div>
        </div>

        {/* STEP 05 (Right content) */}
        <div className="timeline-row">
          <div className="col empty"></div>

          <div className="col center">
            <div className="circle">
              <img src={icon4} alt="" />
            </div>
          </div>

          <div className="col content">
            <span className="step">STEP 05</span>
            <h3>Project Kick-Off & Collaboration</h3>
            <p>
              Set up communication tools and regular check-ins to keep the
              project on track.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
