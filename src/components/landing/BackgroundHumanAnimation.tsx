"use client";

export function BackgroundHumanAnimation() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-y-0 right-0 left-0 lg:left-[38%] xl:left-[34%] overflow-hidden z-0 flex items-end justify-end"
    >
      <svg
        viewBox="270 60 690 400"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMax meet"
        className="w-full h-full opacity-50 sm:opacity-65 lg:opacity-80"
      >
        {/* Minimal soft leaf/tree-inspired background shapes */}
        <path
          d="M 730 115 C 800 75, 915 105, 955 190 C 985 255, 945 340, 865 370 C 780 400, 675 355, 655 275 C 635 195, 670 150, 730 115 Z"
          fill="#E8F5F1"
        />
        <path
          d="M 515 160 C 575 135, 640 160, 660 215 C 678 265, 645 325, 585 340 C 525 355, 465 315, 455 258 C 445 202, 468 178, 515 160 Z"
          fill="#EAF7EE"
        />

        {/* Subtle floor line */}
        <line
          x1="280"
          y1="438"
          x2="960"
          y2="438"
          stroke="#DCE8E3"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Shift scene cleanly to lower-center/right so upper-right timing card never covers faces or computer */}
        <g transform="translate(80, 40)">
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
              <rect x="658" y="286" width="20" height="16" fill="#073B4C" />
              <rect x="642" y="298" width="52" height="5" rx="2.5" fill="#073B4C" />
              <rect
                x="612"
                y="220"
                width="112"
                height="70"
                rx="8"
                fill="#073B4C"
              />
              <rect
                x="618"
                y="226"
                width="100"
                height="56"
                rx="4"
                fill="#E8F5F1"
              />
              <rect x="626" y="236" width="48" height="5" rx="2.5" fill="#008C7A" opacity="0.45" />
              <rect x="626" y="246" width="70" height="4" rx="2" fill="#073B4C" opacity="0.2" />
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
              <rect x="742" y="232" width="14" height="72" rx="7" fill="#073B4C" opacity="0.6" />
              <path
                d="M 712 246 C 712 236, 756 236, 758 248 L 764 302 L 708 302 Z"
                fill="#073B4C"
              />
              <path d="M 726 240 L 735 250 L 744 240 Z" fill="#E8F5F1" />
              <g className="jk-staff-head">
                <rect x="729" y="226" width="12" height="14" rx="5" fill="#E8B490" />
                <circle cx="735" cy="212" r="18" fill="#F2C29B" />
                <path
                  d="M 717 210 C 717 194, 752 192, 753 208 C 750 201, 725 201, 717 210 Z"
                  fill="#102A33"
                />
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
              <g className="jk-leg-left">
                <path
                  d="M 412 332 L 402 388"
                  stroke="#073B4C"
                  strokeWidth="13"
                  strokeLinecap="round"
                />
                <ellipse cx="406" cy="392" rx="11" ry="5.5" fill="#102A33" />
              </g>
              <g className="jk-leg-right">
                <path
                  d="M 428 332 L 438 388"
                  stroke="#0B4F6C"
                  strokeWidth="13"
                  strokeLinecap="round"
                />
                <ellipse cx="443" cy="392" rx="11" ry="5.5" fill="#102A33" />
              </g>
              <g className="jk-cust-arm-back">
                <path
                  d="M 414 262 L 398 300"
                  stroke="#008C7A"
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                <circle cx="397" cy="303" r="5.5" fill="#F2C29B" />
              </g>
              <path
                d="M 402 252 C 402 242, 438 242, 440 254 L 444 334 L 398 334 Z"
                fill="#008C7A"
              />
              <rect x="424" y="272" width="10" height="8" rx="2" fill="#F58220" />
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

            {/* Document Handover */}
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

            {/* Subtle Sparkles */}
            <g className="sparkles">
              <circle cx="642" cy="232" r="2.5" fill="#F58220" />
              <circle cx="695" cy="236" r="2.5" fill="#35B558" />
              <circle cx="688" cy="264" r="2" fill="#008C7A" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
