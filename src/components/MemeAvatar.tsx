import React, { useRef } from "react";
import { Camera } from "lucide-react";

interface MemeAvatarProps {
  className?: string;
  size?: number;
  imageUrl?: string | null;
  onUpload?: (dataUrl: string) => void;
}

export default function MemeAvatar({
  className = "",
  size = 120,
  imageUrl = null,
  onUpload,
}: MemeAvatarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarClick = () => {
    if (onUpload && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0] && onUpload) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onUpload(event.target.result as string);
        }
      };
      reader.readAsDataURL(files[0]);
    }
  };

  const [imageError, setImageError] = React.useState(false);

  React.useEffect(() => {
    setImageError(false);
  }, [imageUrl]);

  const displayUrl = imageUrl || (!imageError ? "/profile.jpg" : null);

  return (
    <div className={`relative flex items-center justify-center group ${className}`}>
      {onUpload && (
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
          id="avatar-file-input"
        />
      )}

      {displayUrl ? (
        // Show user uploaded custom image or profile.jpg fallback
        <div 
          onClick={handleAvatarClick}
          className="relative rounded-full shadow-lg border-4 border-white overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105"
          style={{ width: size, height: size }}
        >
          <img
            src={displayUrl}
            alt="이민호 실장 프로필"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
            onError={() => {
              // If profile.jpg fails to load, fall back to SVG cartoon
              setImageError(true);
            }}
          />
          {onUpload && (
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity duration-200">
              <Camera size={20} className="mb-0.5" />
              <span className="text-[10px] font-bold">사진 변경</span>
            </div>
          )}
        </div>
      ) : (
        // Show default cartoon Shin-chan SVG
        <div 
          onClick={handleAvatarClick}
          className="relative cursor-pointer"
        >
          <svg
            width={size}
            height={size}
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="rounded-full shadow-lg border-4 border-white bg-amber-50/50 overflow-hidden transition-transform duration-300 hover:scale-105"
          >
            {/* Background Accent */}
            <circle cx="100" cy="100" r="100" fill="#FDF4E3" />
            
            {/* Hair - Back Layer (Bob Haircut) */}
            <path
              d="M40 100C40 50 60 40 100 40C140 40 160 50 160 100C160 145 150 160 150 160H50C50 160 40 145 40 100Z"
              fill="#1A1A1A"
            />

            {/* Head Skin (Chubby Cheek Shape - Shin-chan style!) */}
            <path
              d="M55 100C55 80 75 70 100 70C125 70 145 80 145 100C145 125 135 140 120 142C110 143 90 143 80 142C60 138 55 115 55 100Z"
              fill="#FFD2B2"
            />
            
            {/* Bob Hair - Front Overlay / Framing Wig */}
            <path
              d="M40 100C40 60 65 42 100 42C135 42 160 60 160 100C160 115 152 125 152 125C152 125 154 90 142 85C130 80 125 85 125 85C125 85 115 75 100 75C85 75 75 85 75 85C75 85 70 80 58 85C46 90 48 125 48 125C48 125 40 115 40 100Z"
              fill="#1A1A1A"
            />

            {/* Thick, Signature Eyebrows (Shin-chan style) */}
            <path
              d="M62 82C66 74 74 74 82 78"
              stroke="#1A1A1A"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M118 78C126 74 134 74 138 82"
              stroke="#1A1A1A"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />

            {/* Cute Big Cartoon Eyes */}
            <circle cx="78" cy="95" r="9" fill="#1A1A1A" />
            <circle cx="80" cy="93" r="3" fill="white" />
            
            <circle cx="122" cy="95" r="9" fill="#1A1A1A" />
            <circle cx="124" cy="93" r="3" fill="white" />

            {/* Soft Pink Blush on Cheeks */}
            <ellipse cx="65" cy="112" rx="10" ry="6" fill="#FFAAA6" opacity="0.6" />
            <ellipse cx="135" cy="112" rx="10" ry="6" fill="#FFAAA6" opacity="0.6" />

            {/* Tiny Open Mouth */}
            <ellipse cx="100" cy="122" rx="4" ry="5" fill="#8C3B30" />
            
            {/* Red Shirt / Outfit collar */}
            <path
              d="M68 142C68 142 80 155 100 155C120 155 132 142 132 142L145 170H55L68 142Z"
              fill="#E1251B"
            />
            
            {/* Inner shadow/details for depth */}
            <path
              d="M100 155C90 155 83 148 83 148"
              stroke="#B51E17"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          {onUpload && (
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 rounded-full flex flex-col items-center justify-center text-white transition-opacity duration-200">
              <Camera size={20} className="mb-0.5" />
              <span className="text-[10px] font-bold">사진 업로드</span>
            </div>
          )}
        </div>
      )}
      
      {/* Badge showing "Friendly Mode" */}
      <span className="absolute -bottom-2 right-1 bg-amber-400 text-slate-900 font-sans text-[10px] font-bold px-2 py-0.5 rounded-full shadow border border-amber-200 pointer-events-none">
        {imageUrl ? "이민호 실장님" : "유쾌한 실장님 짱구"}
      </span>
    </div>
  );
}
