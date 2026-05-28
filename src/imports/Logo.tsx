import React from "react";
import svgPaths from "./svg-exb2w0luig";

function Layer1() {
  return (
    <div
      className="absolute bottom-[-0.016%] left-[0.166%] right-[-0.004%] top-0"
      data-name="Layer 1"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 604 199"
      >
        <g id="Layer 1">
          <g id="Group 47">
            <path
              d={svgPaths.pe691e00}
              fill="url(#paint0_linear_35_93)"
              id="Vector"
            />
            <path
              d={svgPaths.p37e95900}
              fill="url(#paint1_linear_35_93)"
              id="Vector_2"
            />
            <path
              d={svgPaths.p3f729600}
              fill="url(#paint2_linear_35_93)"
              id="Vector_3"
            />
          </g>
          <path
            d={svgPaths.p366cd400}
            fill="var(--fill-0, black)"
            id="Vector_4"
          />
          <path
            d={svgPaths.p30ae0d00}
            fill="var(--fill-0, black)"
            id="Vector_5"
          />
          <path
            d={svgPaths.p37ae0300}
            fill="var(--fill-0, black)"
            id="Vector_6"
          />
          <path
            d={svgPaths.p366cd400}
            fill="var(--fill-0, #27AE60)"
            id="Vector_7"
          />
          <path
            d={svgPaths.p30ae0d00}
            fill="var(--fill-0, #27AE60)"
            id="Vector_8"
          />
          <path
            d={svgPaths.p37ae0300}
            fill="var(--fill-0, #27AE60)"
            id="Vector_9"
          />
          <g id="Group 46">
            <path
              d={svgPaths.p36a5e800}
              fill="url(#paint3_linear_35_93)"
              id="Vector_10"
            />
            <path
              d={svgPaths.p3d63f900}
              fill="url(#paint4_linear_35_93)"
              id="Vector_11"
            />
            <path
              d={svgPaths.p11f89100}
              fill="url(#paint5_linear_35_93)"
              id="Vector_12"
            />
          </g>
        </g>
        <defs>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint0_linear_35_93"
            x1="96.7518"
            x2="96.7518"
            y1="33.9598"
            y2="196.995"
          >
            <stop stopColor="#568EF5" />
            <stop offset="0.2" stopColor="#568EF5" />
            <stop offset="1" stopColor="#4B36BF" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint1_linear_35_93"
            x1="222.952"
            x2="222.952"
            y1="77.3493"
            y2="196.699"
          >
            <stop stopColor="#4B36BF" />
            <stop offset="1" stopColor="#568EF5" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint2_linear_35_93"
            x1="343.264"
            x2="343.264"
            y1="34.0866"
            y2="197.254"
          >
            <stop stopColor="#568EF5" />
            <stop offset="0.2" stopColor="#568EF5" />
            <stop offset="1" stopColor="#4B36BF" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint3_linear_35_93"
            x1="433.5"
            x2="625.5"
            y1="93"
            y2="82.5"
          >
            <stop stopColor="#568EF5" />
            <stop offset="0.844335" stopColor="#4B36BF" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint4_linear_35_93"
            x1="466.5"
            x2="366.5"
            y1="124.5"
            y2="126"
          >
            <stop stopColor="#4B36BF" />
            <stop offset="1" stopColor="#568EF5" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id="paint5_linear_35_93"
            x1="483"
            x2="427"
            y1="87"
            y2="88"
          >
            <stop stopColor="#4B36BF" />
            <stop offset="1" stopColor="#568EF5" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Layer2() {
  return (
    <div
      className="absolute bottom-[-0.016%] contents left-[0.166%] right-[-0.004%] top-0"
      data-name="Layer 2"
    >
      <Layer1 />
    </div>
  );
}

export default function Logo() {
  return (
    <div className="relative size-full" data-name="Logo">
      <Layer2 />
    </div>
  );
}