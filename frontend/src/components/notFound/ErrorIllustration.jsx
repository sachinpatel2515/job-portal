
import { useId, useState } from "react";
import { Pause, Play } from "lucide-react";

import "./ErrorIllustration.css";

function ErrorIllustration() {
  const uniqueId = useId();

  const numberGradient = `${uniqueId}-number`;
  const briefcaseGradient = `${uniqueId}-briefcase`;
  const circleGradient = `${uniqueId}-circle`;

  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="relative mx-auto mb-6 w-full max-w-xl sm:mb-8">

      {/* SVG Illustration */}

      <svg
        viewBox="0 0 600 320"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={`
          error-illustration h-auto w-full
          ${isPaused ? "error-animation-paused" : ""}
        `}
      >

        {/* Gradient Definitions */}

        <defs>

          <linearGradient
            id={numberGradient}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#4338ca" />
          </linearGradient>

          <linearGradient
            id={briefcaseGradient}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#4338ca" />
          </linearGradient>

          <radialGradient id={circleGradient}>
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="100%" stopColor="#eff6ff" />
          </radialGradient>

        </defs>

        {/* Background Circle */}

        <circle
          cx="300"
          cy="155"
          r="132"
          fill={`url(#${circleGradient})`}
        />

        {/* Decorative Orbit Rings */}

        <circle
          cx="300"
          cy="155"
          r="113"
          fill="none"
          stroke="#93c5fd"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />

        <circle
          cx="300"
          cy="155"
          r="88"
          fill="none"
          stroke="#bfdbfe"
          strokeWidth="1"
        />

        {/* Rotating Orbit Dots */}

        <g className="error-orbit">

          <circle
            cx="300"
            cy="42"
            r="6"
            fill="#60a5fa"
          />

          <circle
            cx="300"
            cy="268"
            r="4"
            fill="#818cf8"
          />

        </g>

        {/* Ground Shadow */}

        <ellipse
          cx="300"
          cy="283"
          rx="146"
          ry="9"
          fill="#93c5fd"
          opacity="0.4"
          className="error-shadow"
        />

        {/* Main 404 Number */}

        <text
          x="300"
          y="225"
          textAnchor="middle"
          fontSize="174"
          fontWeight="900"
          letterSpacing="-12"
          fontFamily="system-ui, sans-serif"
          fill={`url(#${numberGradient})`}
        >
          404
        </text>

        {/* Floating Briefcase */}

        <g transform="translate(300 141)">

          <g className="error-float">

            {/* Briefcase Handle */}

            <path
              d="M-13 -24 V-34 Q-13 -39 -7 -39 H7 Q13 -39 13 -34 V-24"
              fill="none"
              stroke="#2563eb"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* White Outline */}

            <rect
              x="-42"
              y="-30"
              width="84"
              height="65"
              rx="13"
              fill="#ffffff"
            />

            {/* Briefcase Body */}

            <rect
              x="-36"
              y="-24"
              width="72"
              height="53"
              rx="9"
              fill={`url(#${briefcaseGradient})`}
            />

            {/* Briefcase Flap */}

            <path
              d="M-35 -5 Q0 12 35 -5"
              fill="none"
              stroke="#bfdbfe"
              strokeWidth="3"
            />

            {/* Briefcase Lock */}

            <rect
              x="-6"
              y="-3"
              width="12"
              height="10"
              rx="3"
              fill="#ffffff"
            />

          </g>

        </g>

        {/* Floating Search Icon */}

        <g transform="translate(470 82)">

          <g className="error-float-delayed">

            <rect
              x="-24"
              y="-24"
              width="48"
              height="48"
              rx="14"
              fill="#ffffff"
              stroke="#bfdbfe"
              strokeWidth="1.5"
            />

            <circle
              cx="-3"
              cy="-3"
              r="9"
              fill="none"
              stroke="#2563eb"
              strokeWidth="3"
            />

            <path
              d="M4 4 L12 12"
              stroke="#2563eb"
              strokeWidth="3"
              strokeLinecap="round"
            />

          </g>

        </g>

        {/* Floating Question Mark */}

        <g transform="translate(124 226)">

          <g className="error-float-delayed">

            <rect
              x="-23"
              y="-23"
              width="46"
              height="46"
              rx="13"
              fill="#ffffff"
              stroke="#c7d2fe"
              strokeWidth="1.5"
            />

            <text
              x="0"
              y="12"
              textAnchor="middle"
              fontSize="34"
              fontWeight="700"
              fontFamily="system-ui, sans-serif"
              fill="#6366f1"
            >
              ?
            </text>

          </g>

        </g>

        {/* Decorative Sparkles */}

        <g
          className="error-pulse"
          stroke="#60a5fa"
          strokeWidth="3"
          strokeLinecap="round"
        >

          <path d="M117 60 V80 M107 70 H127" />

          <path d="M492 231 V247 M484 239 H500" />

        </g>

        {/* Decorative Dots */}

        <circle
          cx="88"
          cy="153"
          r="5"
          fill="#93c5fd"
        />

        <circle
          cx="510"
          cy="157"
          r="6"
          fill="#a5b4fc"
        />

        <circle
          cx="194"
          cy="38"
          r="4"
          fill="#c7d2fe"
        />

        <circle
          cx="410"
          cy="277"
          r="5"
          fill="#93c5fd"
        />

        {/* Decorative Diamond */}

        <rect
          x="497"
          y="111"
          width="10"
          height="10"
          rx="2"
          fill="#c7d2fe"
          transform="rotate(45 502 116)"
        />

      </svg>

      {/* Animation Control */}

      <button
        type="button"
        onClick={() => setIsPaused((previous) => !previous)}
        aria-label={
          isPaused
            ? "Resume illustration animation"
            : "Pause illustration animation"
        }
        title={
          isPaused
            ? "Resume animation"
            : "Pause animation"
        }
        className="absolute right-0 bottom-0 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:border-blue-300 hover:text-blue-600 motion-reduce:hidden"
      >

        {isPaused ? (
          <Play size={17} aria-hidden="true" />
        ) : (
          <Pause size={17} aria-hidden="true" />
        )}

      </button>

    </div>
  );
}

export default ErrorIllustration;
