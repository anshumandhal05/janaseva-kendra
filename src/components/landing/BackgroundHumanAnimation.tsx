"use client";

export function BackgroundHumanAnimation() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
    >
      <style>{`
        .jk-anim-scene {
          animation: jkSceneFade 9.5s ease-in-out infinite;
        }
        .customer-person {
          transform-origin: 420px 330px;
          animation: jkCustomerWalk 9.5s ease-in-out infinite;
        }
        .jk-leg-left {
          transform-origin: 408px 342px;
          animation: jkLegLeft 9.5s ease-in-out infinite;
        }
        .jk-leg-right {
          transform-origin: 428px 342px;
          animation: jkLegRight 9.5s ease-in-out infinite;
        }
        .jk-cust-arm-back {
          transform-origin: 416px 262px;
          animation: jkCustArmBack 9.5s ease-in-out infinite;
        }
        .jk-cust-arm-front {
          transform-origin: 426px 262px;
          animation: jkCustArmFront 9.5s ease-in-out infinite;
        }
        .jk-cust-head {
          transform-origin: 420px 232px;
          animation: jkCustHead 9.5s ease-in-out infinite;
        }
        .staff-person {
          transform-origin: 735px 300px;
        }
        .jk-staff-head {
          transform-origin: 735px 218px;
          animation: jkStaffHead 9.5s ease-in-out infinite;
        }
        .jk-staff-arm {
          transform-origin: 720px 252px;
          animation: jkStaffArm 9.5s ease-in-out infinite;
        }
        .document {
          transform-origin: 530px 280px;
          animation: jkDocHandover 9.5s ease-in-out infinite;
        }
        .document-return {
          transform-origin: 600px 298px;
          animation: jkDocReturn 9.5s ease-in-out infinite;
        }
        .jk-scan-line {
          animation: jkScanLine 9.5s ease-in-out infinite;
        }
        .jk-progress-fill {
          transform-origin: 626px 258px;
          animation: jkProgressFill 9.5s ease-in-out infinite;
        }
        .checkmark {
          transform-origin: 668px 232px;
          animation: jkCheckPop 9.5s ease-in-out infinite;
        }
        .sparkles {
          transform-origin: 668px 232px;
          animation: jkSparkles 9.5s ease-in-out infinite;
        }

        @keyframes jkSceneFade {
          0%, 88% { opacity: 1; }
          95% { opacity: 0.15; }
          100% { opacity: 1; }
        }
        @keyframes jkCustomerWalk {
          0% { transform: translateX(-145px) translateY(0); }
          12% { transform: translateX(-72px) translateY(-2px); }
          24%, 71% { transform: translateX(0px) translateY(0); }
          77% { transform: translateX(0px) translateY(-4px); }
          83%, 100% { transform: translateX(0px) translateY(0); }
        }
        @keyframes jkLegLeft {
          0%, 24%, 100% { transform: rotate(0deg); }
          6% { transform: rotate(18deg); }
          12% { transform: rotate(-14deg); }
          18% { transform: rotate(14deg); }
        }
        @keyframes jkLegRight {
          0%, 24%, 100% { transform: rotate(0deg); }
          6% { transform: rotate(-18deg); }
          12% { transform: rotate(14deg); }
          18% { transform: rotate(-14deg); }
        }
        @keyframes jkCustArmBack {
          0%, 24%, 100% { transform: rotate(0deg); }
          6% { transform: rotate(-15deg); }
          12% { transform: rotate(12deg); }
          18% { transform: rotate(-10deg); }
        }
        @keyframes jkCustArmFront {
          0% { transform: rotate(-8deg); }
          12% { transform: rotate(6deg); }
          24%, 38% { transform: rotate(-28deg); }
          44%, 100% { transform: rotate(0deg); }
        }
        @keyframes jkCustHead {
          0%, 70%, 88%, 100% { transform: rotate(0deg); }
          76% { transform: rotate(-4deg); }
          82% { transform: rotate(3deg); }
        }
        @keyframes jkStaffHead {
          0%, 38%, 74%, 100% { transform: rotate(0deg); }
          44%, 56% { transform: rotate(-5deg); }
          64%, 70% { transform: rotate(4deg); }
        }
        @keyframes jkStaffArm {
          0%, 24% { transform: rotate(0deg); }
          12% { transform: rotate(-6deg); }
          30%, 40% { transform: rotate(16deg); }
          46%, 58% { transform: rotate(-4deg); }
          62%, 70% { transform: rotate(14deg); }
          76%, 100% { transform: rotate(0deg); }
        }
        @keyframes jkDocHandover {
          0% { opacity: 1; transform: translate(-145px, -8px) rotate(-6deg); }
          12% { opacity: 1; transform: translate(-72px, -10px) rotate(-4deg); }
          24% { opacity: 1; transform: translate(0px, -8px) rotate(0deg); }
          36%, 58% { opacity: 1; transform: translate(86px, 24px) rotate(2deg); }
          62%, 100% { opacity: 0; transform: translate(86px, 24px); }
        }
        @keyframes jkDocReturn {
          0%, 59% { opacity: 0; transform: translate(40px, 0px); }
          64%, 72% { opacity: 1; transform: translate(-38px, 0px); }
          76%, 100% { opacity: 1; transform: translate(-52px, -2px); }
        }
        @keyframes jkScanLine {
          0%, 38% { opacity: 0; transform: translateY(0px); }
          42% { opacity: 0.9; transform: translateY(0px); }
          50% { opacity: 0.9; transform: translateY(30px); }
          56% { opacity: 0.9; transform: translateY(6px); }
          60%, 100% { opacity: 0; transform: translateY(0px); }
        }
        @keyframes jkProgressFill {
          0%, 38% { opacity: 0; transform: scaleX(0.05); }
          42% { opacity: 1; transform: scaleX(0.25); }
          54% { opacity: 1; transform: scaleX(1); }
          60%, 100% { opacity: 0; transform: scaleX(1); }
        }
        @keyframes jkCheckPop {
          0%, 57% { opacity: 0; transform: scale(0.4); }
          64%, 88% { opacity: 1; transform: scale(1); }
          95%, 100% { opacity: 0; transform: scale(0.8); }
        }
        @keyframes jkSparkles {
          0%, 59% { opacity: 0; transform: scale(0.6); }
          66%, 80% { opacity: 0.9; transform: scale(1); }
          88%, 100% { opacity: 0; transform: scale(1.1); }
        }

        @media (prefers-reduced-motion: reduce) {
          .jk-anim-scene,
          .customer-person,
          .jk-leg-left,
          .jk-leg-right,
          .jk-cust-arm-back,
          .jk-cust-arm-front,
          .jk-cust-head,
          .jk-staff-head,
          .jk-staff-arm,
          .document,
          .document-return,
          .jk-scan-line,
          .jk-progress-fill,
          .checkmark,
          .sparkles {
            animation: none !important;
            transform: none !important;
          }
          .document {
            opacity: 0 !important;
          }
          .document-return {
            opacity: 1 !important;
            transform: translate(-45px, 0px) !important;
          }
          .checkmark {
            opacity: 1 !important;
          }
          .jk-scan-line,
          .jk-progress-fill,
          .sparkles {
            opacity: 0 !important;
          }
        }
      `}</style>

      {/* Positioned cleanly toward the right-center on desktop & centered band on mobile */}
      <svg
        viewBox="0 0 960 440"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-55 sm:opacity-65 lg:opacity-75"
      >
        {/* Minimal soft leaf/tree-inspired background shapes */}
        <path
          d="M 650 75 C 720 35, 835 65, 875 150 C 905 215, 865 300, 785 330 C 700 360, 595 315, 575 235 C 555 155, 590 110, 650 75 Z"
          fill="#E8F5F1"
        />
        <path
          d="M 435 120 C 495 95, 560 120, 580 175 C 598 225, 565 285, 505 300 C 445 315, 385 275, 375 218 C 365 162, 388 138, 435 120 Z"
          fill="#EAF7EE"
        />
        {/* Subtle floor line */}
        <line
          x1="230"
          y1="398"
          x2="860"
          y2="398"
          stroke="#DCE8E3"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <g className="jk-anim-scene">
          {/* Service Desk */}
          <g>
            <rect
              x="548"
              y="302"
              width="256"
              height="14"
              rx="6"
              fill="#073B4C"
            />
            <rect
              x="564"
              y="316"
              width="224"
              height="82"
              rx="4"
              fill="#0B4F6C"
              opacity="0.9"
            />
            <rect
              x="576"
              y="328"
              width="200"
              height="56"
              rx="4"
              fill="#073B4C"
              opacity="0.35"
            />
          </g>

          {/* Computer on Desk */}
          <g className="computer">
            {/* Monitor Stand */}
            <rect x="658" y="286" width="20" height="16" fill="#073B4C" />
            <rect x="642" y="298" width="52" height="5" rx="2.5" fill="#073B4C" />
            {/* Monitor Frame */}
            <rect
              x="612"
              y="220"
              width="112"
              height="70"
              rx="8"
              fill="#073B4C"
            />
            {/* Pale Teal Screen */}
            <rect
              x="618"
              y="226"
              width="100"
              height="56"
              rx="4"
              fill="#E8F5F1"
            />
            {/* Subtle UI lines on screen */}
            <rect x="626" y="236" width="48" height="5" rx="2.5" fill="#008C7A" opacity="0.45" />
            <rect x="626" y="246" width="70" height="4" rx="2" fill="#073B4C" opacity="0.2" />
            {/* Progress bar during checking */}
            <rect x="626" y="256" width="84" height="5" rx="2.5" fill="#DCE8E3" />
            <rect
              className="jk-progress-fill"
              x="626"
              y="256"
              width="84"
              height="5"
              rx="2.5"
              fill="#008C7A"
            />
            {/* Scan line */}
            <rect
              className="jk-scan-line"
              x="622"
              y="230"
              width="92"
              height="2.5"
              rx="1.25"
              fill="#F58220"
            />
          </g>

          {/* Staff Person Seated at Desk */}
          <g className="staff-person">
            {/* Chair Back */}
            <rect x="742" y="232" width="14" height="72" rx="7" fill="#073B4C" opacity="0.6" />
            {/* Seated Torso (Navy/Teal Shirt) */}
            <path
              d="M 712 246 C 712 236, 756 236, 758 248 L 764 302 L 708 302 Z"
              fill="#073B4C"
            />
            {/* Collar */}
            <path d="M 726 240 L 735 250 L 744 240 Z" fill="#E8F5F1" />
            {/* Head & Hair */}
            <g className="jk-staff-head">
              {/* Neck */}
              <rect x="729" y="226" width="12" height="14" rx="5" fill="#E8B490" />
              {/* Face */}
              <circle cx="735" cy="212" r="18" fill="#F2C29B" />
              {/* Hair */}
              <path
                d="M 717 210 C 717 194, 752 192, 753 208 C 750 201, 725 201, 717 210 Z"
                fill="#102A33"
              />
              {/* Friendly Eyes & Smile */}
              <circle cx="728" cy="212" r="2" fill="#102A33" />
              <circle cx="740" cy="212" r="2" fill="#102A33" />
              <path
                d="M 728 220 Q 734 225 740 220"
                fill="none"
                stroke="#102A33"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
            {/* Staff Arm & Hand (natural typing / receiving / resting — NO gesture) */}
            <g className="jk-staff-arm">
              <path
                d="M 720 252 L 692 278 L 672 292"
                fill="none"
                stroke="#008C7A"
                strokeWidth="13"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="670" cy="293" r="6.5" fill="#F2C29B" />
            </g>
          </g>

          {/* Customer Person Walking In */}
          <g className="customer-person">
            {/* Back Leg */}
            <g className="jk-leg-left">
              <path
                d="M 412 332 L 402 388"
                stroke="#073B4C"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <ellipse cx="406" cy="392" rx="11" ry="5.5" fill="#102A33" />
            </g>
            {/* Front Leg */}
            <g className="jk-leg-right">
              <path
                d="M 428 332 L 438 388"
                stroke="#0B4F6C"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <ellipse cx="443" cy="392" rx="11" ry="5.5" fill="#102A33" />
            </g>
            {/* Back Arm */}
            <g className="jk-cust-arm-back">
              <path
                d="M 414 262 L 398 300"
                stroke="#008C7A"
                strokeWidth="11"
                strokeLinecap="round"
              />
              <circle cx="397" cy="303" r="5.5" fill="#F2C29B" />
            </g>
            {/* Torso (Teal/Green with small Orange accent pocket/badge) */}
            <path
              d="M 402 252 C 402 242, 438 242, 440 254 L 444 334 L 398 334 Z"
              fill="#008C7A"
            />
            <rect x="424" y="272" width="10" height="8" rx="2" fill="#F58220" />
            {/* Head & Hair */}
            <g className="jk-cust-head">
              <rect x="415" y="232" width="11" height="14" rx="5" fill="#E8B490" />
              <circle cx="421" cy="218" r="17" fill="#F2C29B" />
              <path
                d="M 404 215 C 405 198, 438 198, 438 214 C 431 206, 412 206, 404 215 Z"
                fill="#102A33"
              />
              <circle cx="416" cy="218" r="1.9" fill="#102A33" />
              <circle cx="427" cy="218" r="1.9" fill="#102A33" />
              <path
                d="M 416 225 Q 422 230 428 225"
                fill="none"
                stroke="#102A33"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
            {/* Front Arm holding document */}
            <g className="jk-cust-arm-front">
              <path
                d="M 428 262 L 456 286 L 478 282"
                fill="none"
                stroke="#35B558"
                strokeWidth="11.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="480" cy="282" r="5.5" fill="#F2C29B" />
            </g>
          </g>

          {/* Document Handover (white with teal lines) */}
          <g className="document">
            <rect
              x="478"
              y="264"
              width="34"
              height="42"
              rx="4"
              fill="#FFFFFF"
              stroke="#008C7A"
              strokeWidth="2"
            />
            <line x1="485" y1="274" x2="505" y2="274" stroke="#008C7A" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="485" y1="282" x2="505" y2="282" stroke="#008C7A" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
            <line x1="485" y1="290" x2="499" y2="290" stroke="#008C7A" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          </g>

          {/* Returned Document with Green Check */}
          <g className="document-return">
            <rect
              x="566"
              y="272"
              width="36"
              height="44"
              rx="4"
              fill="#FFFFFF"
              stroke="#35B558"
              strokeWidth="2"
            />
            <line x1="573" y1="282" x2="594" y2="282" stroke="#008C7A" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="573" y1="290" x2="590" y2="290" stroke="#008C7A" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
            <circle cx="584" cy="303" r="7" fill="#35B558" />
            <path
              d="M 580.5 303 L 583 305.5 L 588 300"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Green Checkmark on Computer Screen */}
          <g className="checkmark">
            <circle cx="668" cy="248" r="15" fill="#35B558" />
            <path
              d="M 661 248 L 666 253 L 676 242"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Subtle Sparkles around completion */}
          <g className="sparkles">
            <circle cx="642" cy="232" r="2.5" fill="#F58220" />
            <circle cx="695" cy="236" r="2.5" fill="#35B558" />
            <circle cx="688" cy="264" r="2" fill="#008C7A" />
          </g>
        </g>
      </svg>
    </div>
  );
}
