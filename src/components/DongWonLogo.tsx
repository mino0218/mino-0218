import React from "react";

interface DongWonLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  textColor?: string;
}

export default function DongWonLogo({
  className = "",
  size = 48,
  showText = true,
  textColor = "text-slate-800",
}: DongWonLogoProps) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Recreated Logo SVG */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-all duration-300 transform hover:scale-105"
      >
        {/* Top Red Sun / Semi-circle */}
        <path
          d="M50 42C62.1503 42 72 34.8366 72 26C72 17.1634 62.1503 10 50 10C37.8497 10 28 17.1634 28 26C28 34.8366 37.8497 42 50 42Z"
          fill="#E1251B"
        />
        
        {/* Blue Wave / Glasses Shape below */}
        <path
          d="M20 54C20 48.4772 24.4772 44 30 44H70C75.5228 44 80 48.4772 80 54C80 66 70 76 50 76C30 76 20 66 20 54Z"
          fill="#1C2E63"
        />
        
        {/* Inner white stylized wave loops (represented precisely from the logo) */}
        <circle cx="37" cy="58" r="8" stroke="white" strokeWidth="4" fill="none" />
        <circle cx="63" cy="58" r="8" stroke="white" strokeWidth="4" fill="none" />
        
        {/* Horizontal wave line connector */}
        <path
          d="M45 58H55"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
        />
        
        {/* Accent lines representing seawater */}
        <path
          d="M30 68C40 70 60 70 70 68"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      
      {showText && (
        <div className="text-center mt-2">
          <span className={`block font-display font-black tracking-widest text-xs uppercase ${textColor}`}>
            Dong Won
          </span>
        </div>
      )}
    </div>
  );
}
