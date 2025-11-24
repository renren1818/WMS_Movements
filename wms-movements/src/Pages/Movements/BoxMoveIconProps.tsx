import React from "react";

interface BoxMoveIconProps {
  size?: number;
  color?: string;
  stroke?: number;
  //background?: string;
  className?: string;
}

const BoxMoveIcon: React.FC<BoxMoveIconProps> = ({
  size = 100, 
  color = "#FFFFFF",
  stroke = 1.5 ,
  //background = "#2563EB",
  className = "",
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 26 26" 
    width={size}
    height={size}
    fill="none"
    className={className}
    style={{ display: "block", margin: "auto" }}
  >
 
    <circle cx="13" cy="13" r="11.5"  />
    <path
      d="M13 3L5 7v8l8 4 8-4V7l-8-4z"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5 7l8 4 8-4"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13 11v8"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13 1v3M13 4l-1-1M13 4l1-1"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13 25v-3M13 22l-1 1M13 22l1 1"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M1 13h3M4 13l-1-1M4 13l-1 1"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M25 13h-3M22 13l1-1M22 13l1 1"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default BoxMoveIcon;
