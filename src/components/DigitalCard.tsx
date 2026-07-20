import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, Globe, Copy, Check, RotateCw, Download, Camera, UploadCloud, FileText } from "lucide-react";
import DongWonLogo from "./DongWonLogo";

interface DigitalCardProps {
  onFactoryClick: (factoryId: string) => void;
  physicalCardUrl?: string | null;
  onUploadPhysicalCard?: (dataUrl: string) => void;
}

export default function DigitalCard({
  onFactoryClick,
  physicalCardUrl = null,
  onUploadPhysicalCard,
}: DigitalCardProps) {
  const [currentTab, setCurrentTab] = useState<"replica" | "physical" | "actions">("replica");
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [cardError, setCardError] = useState(false);

  React.useEffect(() => {
    setCardError(false);
  }, [physicalCardUrl]);

  const displayCardUrl = physicalCardUrl || (!cardError ? "/card.jpg" : null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleDownloadVCard = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:이민호 실장
ORG:주식회사 동원;품질관리부
TITLE:실장
TEL;TYPE=CELL,VOICE:010-5232-7140
EMAIL;TYPE=PREF,INTERNET:dw5390@naver.com
URL:http://www.dongwons.com
NOTE:주식회사 동원 품질관리부 실장 이민호
ADR;TYPE=WORK:;;충북 옥천군 군북면 옥천로 1106;옥천군;충청북도;29011;대한민국
END:VCARD`;

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "이민호_실장_연락처.vcf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCardClickToUpload = () => {
    if (onUploadPhysicalCard && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0] && onUploadPhysicalCard) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onUploadPhysicalCard(event.target.result as string);
        }
      };
      reader.readAsDataURL(files[0]);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8 px-4" id="digital-card-section">
      <div className="flex flex-col items-center justify-center gap-6">
        
        {/* Profile/Card Mode Controller - Segmented Navigation */}
        <div className="flex bg-slate-200/60 p-1.5 rounded-full border border-slate-300/30 w-full max-w-md shadow-inner">
          <button
            onClick={() => setCurrentTab("replica")}
            className={`flex-1 py-2 px-4 rounded-full text-xs font-bold transition-all cursor-pointer ${
              currentTab === "replica"
                ? "bg-[#1C2E63] text-white shadow-md"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            📇 디지털 복제 명함
          </button>
          
          <button
            onClick={() => setCurrentTab("physical")}
            className={`flex-1 py-2 px-4 rounded-full text-xs font-bold transition-all cursor-pointer relative ${
              currentTab === "physical"
                ? "bg-[#1C2E63] text-white shadow-md"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            📸 실물 사진 명함
            {physicalCardUrl && (
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E1251B] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E1251B]"></span>
              </span>
            )}
          </button>

          <button
            onClick={() => setCurrentTab("actions")}
            className={`flex-1 py-2 px-4 rounded-full text-xs font-bold transition-all cursor-pointer ${
              currentTab === "actions"
                ? "bg-[#1C2E63] text-white shadow-md"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            ⚡ 스마트 뒷면 (기능)
          </button>
        </div>

        {onUploadPhysicalCard && (
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
            id="card-file-input"
          />
        )}

        {/* Card Stage with Fixed Outer Aspect Ratio to simulate physical business card perfectly */}
        <div className="w-full relative min-h-[460px] md:min-h-[380px]">
          
          {/* Card Frame Render based on current selected tab */}
          <AnimatePresence mode="wait">
            
            {/* 1. DIGITAL REPLICATED CARD (FRONT) */}
            {currentTab === "replica" && (
              <motion.div
                key="replica-view"
                initial={{ opacity: 0, scale: 0.96, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.96, rotateY: 15 }}
                transition={{ duration: 0.4 }}
                className="absolute w-full h-full bg-stone-50 rounded-2xl shadow-2xl border border-stone-200/60 p-6 md:p-8 flex flex-col justify-between text-slate-800 font-sans select-none overflow-hidden"
              >
                {/* Background texture subtle details */}
                <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />
                
                <div className="relative z-10 flex flex-col md:flex-row h-full w-full gap-6 md:gap-0">
                  {/* Left Section (Personal Info & Logo) */}
                  <div className="flex-[4] flex flex-col justify-between pr-4 gap-6 md:gap-0">
                    <div className="flex items-center md:items-start justify-start gap-4">
                      <DongWonLogo size={46} showText={true} textColor="text-[#1C2E63]" className="items-start" />
                      <div className="block md:hidden border-l border-amber-500 h-10 mx-2" />
                      <div className="block md:hidden text-left">
                        <h2 className="font-display font-bold text-lg text-slate-900 tracking-wide">주식회사 동원</h2>
                        <span className="text-[10px] text-slate-500 font-mono">www.dongwons.com</span>
                      </div>
                    </div>

                    <div className="text-left py-2">
                      <p className="text-xs md:text-sm text-slate-500 font-medium mb-1">품질관리부 / 실장</p>
                      <h1 className="text-2xl md:text-3xl font-bold tracking-[0.25em] text-slate-900 font-sans">
                        이 민 호
                      </h1>
                    </div>

                    <div className="space-y-1.5 border-t border-stone-200 pt-3 text-left">
                      <div className="flex items-center gap-2.5 text-xs md:text-sm text-slate-700">
                        <span className="font-bold text-[#E1251B] font-mono min-w-[36px]">H.P :</span>
                        <span className="font-mono tracking-wider font-semibold">010-5232-7140</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs md:text-sm text-slate-700">
                        <span className="font-bold text-[#1C2E63] font-mono min-w-[36px]">E-mail:</span>
                        <span className="font-mono text-slate-600">dw5390@naver.com</span>
                      </div>
                    </div>
                  </div>

                  {/* Vertical Orange/Amber Divider */}
                  <div className="hidden md:block w-[2px] bg-amber-500/80 self-stretch my-2 mx-6" />

                  {/* Right Section (Company details & Factory addresses) */}
                  <div className="flex-[6] flex flex-col justify-between pl-0 md:pl-2 text-left">
                    <div className="hidden md:block mb-4">
                      <h2 className="font-sans font-extrabold text-2xl tracking-[0.2em] text-slate-900 text-right">
                        주식회사 동원
                      </h2>
                      <p className="font-mono text-xs text-right text-indigo-800 font-semibold mt-1">
                        www.dongwons.com
                      </p>
                    </div>

                    {/* Factory Addresses and Contact Details */}
                    <div className="space-y-3 text-[11px] md:text-xs leading-relaxed text-slate-700">
                      <div 
                        onClick={() => onFactoryClick("daejeon")} 
                        className="group cursor-pointer hover:bg-stone-200/40 p-1 rounded transition-colors"
                        title="자세히 보기"
                      >
                        <div className="flex items-center gap-1.5 font-bold text-slate-900">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                          대전공장 (본부)
                          <span className="text-[10px] font-normal text-slate-400 group-hover:text-blue-600 ml-auto flex items-center gap-0.5">상세보기 &rarr;</span>
                        </div>
                        <p className="pl-3 text-slate-500">충북 옥천군 군북면 옥천로 1106</p>
                        <p className="pl-3 font-mono text-[10px] text-slate-600">
                          TEL <span className="font-semibold text-slate-800">043-732-5390</span> / 출하실 <span className="text-slate-800 font-semibold">043-733-5173</span>
                        </p>
                      </div>

                      <div 
                        onClick={() => onFactoryClick("daedeok")}
                        className="group cursor-pointer hover:bg-stone-200/40 p-1 rounded transition-colors"
                        title="자세히 보기"
                      >
                        <div className="flex items-center gap-1.5 font-bold text-slate-900">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                          대덕공장
                          <span className="text-[10px] font-normal text-slate-400 group-hover:text-blue-600 ml-auto flex items-center gap-0.5">상세보기 &rarr;</span>
                        </div>
                        <p className="pl-3 text-slate-500">대전광역시 대덕구 평촌2길 38</p>
                        <p className="pl-3 font-mono text-[10px] text-slate-600">
                          TEL <span className="font-semibold text-slate-800">042-931-7000</span> / 출하실 <span className="text-slate-800 font-semibold">042-931-7008</span>
                        </p>
                      </div>

                      <div 
                        onClick={() => onFactoryClick("sejong")}
                        className="group cursor-pointer hover:bg-stone-200/40 p-1 rounded transition-colors"
                        title="자세히 보기"
                      >
                        <div className="flex items-center gap-1.5 font-bold text-slate-900">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          세종공장
                          <span className="text-[10px] font-normal text-slate-400 group-hover:text-blue-600 ml-auto flex items-center gap-0.5">상세보기 &rarr;</span>
                        </div>
                        <p className="pl-3 text-slate-500">충남 공주시 반포면 반포세종로 256</p>
                        <p className="pl-3 font-mono text-[10px] text-slate-600">
                          TEL <span className="font-semibold text-slate-800">041-960-5500</span> / 출하실 <span className="text-slate-800 font-semibold">041-960-5588</span>
                        </p>
                      </div>

                      <div 
                        onClick={() => onFactoryClick("cheongju")}
                        className="group cursor-pointer hover:bg-stone-200/40 p-1 rounded transition-colors"
                        title="자세히 보기"
                      >
                        <div className="flex items-center gap-1.5 font-bold text-slate-900">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                          청주공장
                          <span className="text-[10px] font-normal text-slate-400 group-hover:text-blue-600 ml-auto flex items-center gap-0.5">상세보기 &rarr;</span>
                        </div>
                        <p className="pl-3 text-slate-500">충북 청주시 흥덕구 강내면 부용남이길 181</p>
                        <p className="pl-3 font-mono text-[10px] text-slate-600">
                          TEL <span className="font-semibold text-slate-800">043-904-5000</span> / 출하실 <span className="text-slate-800 font-semibold">043-904-5588</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. PHYSICAL PHOTO CARD VIEW */}
            {currentTab === "physical" && (
              <motion.div
                key="physical-view"
                initial={{ opacity: 0, scale: 0.96, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.96, rotateY: 15 }}
                transition={{ duration: 0.4 }}
                className="absolute w-full h-full bg-[#1e293b]/5 border-2 border-dashed border-slate-300 rounded-2xl p-4 flex flex-col justify-center items-center overflow-hidden"
              >
                {displayCardUrl ? (
                  // Display real physical card image or card.jpg fallback
                  <div className={`relative w-full h-full overflow-hidden rounded-xl bg-slate-950 flex justify-center items-center ${onUploadPhysicalCard ? "group/image cursor-pointer" : ""}`}>
                    <img
                      src={displayCardUrl}
                      alt="이민호 실장 실물 명함 사진"
                      referrerPolicy="no-referrer"
                      className="max-w-full max-h-full object-contain shadow-inner transition-transform duration-500 group-hover/image:scale-[1.02]"
                      onError={() => {
                        // If card.jpg fails to load, fall back to upload box
                        setCardError(true);
                      }}
                    />
                    
                    {/* Hover Overlay - Only shown to Owner */}
                    {onUploadPhysicalCard && (
                      <div 
                        onClick={handleCardClickToUpload}
                        className="absolute inset-0 bg-black/50 opacity-0 group-hover/image:opacity-100 flex flex-col items-center justify-center text-white transition-opacity duration-200"
                      >
                        <Camera size={32} className="mb-2 text-indigo-400 animate-bounce" />
                        <p className="text-sm font-bold">다른 명함 사진으로 변경</p>
                        <p className="text-xs text-slate-300 mt-1">클릭하여 이미지 파일을 업로드하세요</p>
                      </div>
                    )}

                    <div className="absolute bottom-3 right-3 bg-slate-900/80 border border-slate-700 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-slate-200 flex items-center gap-1.5">
                      <Camera size={11} className="text-emerald-400" />
                      실물 촬영 명함
                    </div>
                  </div>
                ) : (
                  // Beautiful fallback container
                  onUploadPhysicalCard ? (
                    <div
                      onClick={handleCardClickToUpload}
                      className="w-full h-full border-2 border-dashed border-slate-300 hover:border-[#1C2E63] rounded-xl flex flex-col justify-center items-center p-8 bg-white cursor-pointer transition-all duration-300 group hover:shadow-lg"
                    >
                      <div className="p-4 bg-slate-50 group-hover:bg-[#1C2E63]/5 rounded-full mb-4 transition-colors">
                        <UploadCloud size={40} className="text-slate-400 group-hover:text-[#1C2E63] transition-colors" />
                      </div>
                      
                      <h3 className="font-bold text-slate-800 text-sm tracking-tight mb-1.5 group-hover:text-[#1C2E63] transition-colors">
                        실물 명함 사진 등록하기
                      </h3>
                      
                      <p className="text-xs text-slate-500 text-center max-w-sm leading-relaxed mb-4">
                        촬영하신 실물 명함 사진(카카오톡 캡처본 또는 폰 카메라 사진)을 드래그하거나 클릭하여 이곳에 넣어주세요.
                      </p>

                      <span className="px-4 py-1.5 bg-[#1C2E63]/10 text-[#1C2E63] text-[11px] font-extrabold rounded-full transition-all group-hover:bg-[#1C2E63] group-hover:text-white">
                        파일 탐색기 열기
                      </span>
                    </div>
                  ) : (
                    // Visitor view when no card image has been uploaded
                    <div className="w-full h-full border border-slate-200 rounded-xl flex flex-col justify-center items-center p-8 bg-white text-center">
                      <div className="p-4 bg-slate-50 rounded-full mb-3">
                        <FileText size={36} className="text-slate-400 animate-pulse" />
                      </div>
                      <h3 className="font-bold text-slate-800 text-sm tracking-tight mb-1">
                        실물 명함 준비 중
                      </h3>
                      <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                        이민호 실장님의 실물 촬영 명함 사진이 아직 준비되지 않았습니다. 앞면의 디지털 복제 명함을 확인해 주세요.
                      </p>
                    </div>
                  )
                )}
              </motion.div>
            )}

            {/* 3. SMART ACTIONS CARD (BACK) */}
            {currentTab === "actions" && (
              <motion.div
                key="actions-view"
                initial={{ opacity: 0, scale: 0.96, rotateY: -15 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.96, rotateY: 15 }}
                transition={{ duration: 0.4 }}
                className="absolute w-full h-full bg-slate-900 text-white rounded-2xl shadow-2xl border border-slate-800 p-6 md:p-8 flex flex-col justify-between select-none overflow-hidden"
              >
                {/* Futuristic grid mesh background */}
                <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px] opacity-35 pointer-events-none" />
                
                <div className="relative z-10 flex flex-col md:flex-row h-full w-full gap-6 items-center">
                  {/* QR Code and Profile Quick Card */}
                  <div className="flex-1 flex flex-col items-center justify-center text-center gap-2.5">
                    <div className="p-3 bg-white rounded-xl shadow-lg border border-slate-700/50 hover:scale-105 transition-transform duration-300">
                      <svg width="110" height="110" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="2" width="26" height="26" stroke="#0F172A" strokeWidth="6" rx="2" fill="none" />
                        <rect x="8" y="8" width="14" height="14" fill="#E1251B" rx="1" />
                        
                        <rect x="72" y="2" width="26" height="26" stroke="#0F172A" strokeWidth="6" rx="2" fill="none" />
                        <rect x="78" y="8" width="14" height="14" fill="#003399" rx="1" />
                        
                        <rect x="2" y="72" width="26" height="26" stroke="#0F172A" strokeWidth="6" rx="2" fill="none" />
                        <rect x="8" y="78" width="14" height="14" fill="#003399" rx="1" />

                        <rect x="74" y="74" width="10" height="10" stroke="#0F172A" strokeWidth="4" rx="1" fill="none" />

                        <path d="M38 10h12v4H38zM58 2h6v6h-6zM38 20h8v8h-8zM52 16h10v6H52zM10 38h16v6H10zM10 50h8v12h-8zM30 38h6v12h-6zM42 38h12v6H42zM48 48h14v6H48zM38 60h8v12h-8zM52 58h12v6H52zM72 38h10v6H72zM88 38h10v8H88zM72 50h14v6H72zM88 62h10v6H88zM52 70h14v8H52zM10 88h14v6H10z" fill="#0F172A" />
                        <path d="M48 30h4v4h-4zM66 12h4v6h-4zM30 52h4v6h-4zM54 44h6v4h-6zM76 46h4v4h-4zM62 76h6v4h-6z" fill="#E1251B" />
                      </svg>
                    </div>
                    <p className="text-[10px] text-slate-400 font-sans tracking-wide">스캔하여 웹 프로필 열기</p>
                  </div>

                  {/* Vertical Divider */}
                  <div className="hidden md:block w-[1px] bg-slate-700/60 self-stretch my-2 mx-2" />

                  {/* Digital Function Links */}
                  <div className="flex-1.5 w-full flex flex-col justify-center gap-3">
                    <div className="text-left">
                      <span className="inline-block bg-indigo-500/15 text-indigo-400 text-[10px] px-2.5 py-0.5 rounded-full font-bold mb-1 border border-indigo-500/20">
                        Smart NFC & Digital Card
                      </span>
                      <h3 className="font-bold text-lg text-slate-100">이민호 실장</h3>
                      <p className="text-xs text-slate-400">주식회사 동원 품질관리부</p>
                    </div>

                    {/* Actions Grid */}
                    <div className="grid grid-cols-2 gap-2 mt-1">
                      <a
                        href="tel:010-5232-7140"
                        className="flex items-center gap-2 px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-semibold transition-all border border-slate-700/50"
                        id="btn-call"
                      >
                        <Phone size={14} className="text-red-400" />
                        전화 걸기
                      </a>

                      <a
                        href="mailto:dw5390@naver.com"
                        className="flex items-center gap-2 px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-semibold transition-all border border-slate-700/50"
                        id="btn-email"
                      >
                        <Mail size={14} className="text-blue-400" />
                        이메일 발송
                      </a>

                      <a
                        href="http://www.dongwons.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-semibold transition-all border border-slate-700/50"
                        id="btn-website"
                      >
                        <Globe size={14} className="text-emerald-400" />
                        회사 홈페이지
                      </a>

                      <button
                        onClick={() => handleCopy("010-5232-7140", "phone")}
                        className="flex items-center gap-2 px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-semibold transition-all border border-slate-700/50 cursor-pointer text-left"
                        id="btn-copy-phone"
                      >
                        {copiedText === "phone" ? (
                          <>
                            <Check size={14} className="text-green-400" />
                            <span>복사 완료!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} className="text-indigo-400" />
                            <span>연락처 복사</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Save Contact to Device (.vcf) */}
                    <button
                      onClick={handleDownloadVCard}
                      className="flex items-center justify-center gap-2 w-full mt-1.5 px-4 py-2.5 bg-[#E1251B] hover:bg-[#b51e17] text-white rounded-lg text-xs font-bold transition-all shadow-md cursor-pointer border border-red-500/10 hover:shadow-lg"
                      id="btn-download-vcard"
                    >
                      <Download size={15} />
                      스마트폰 연락처로 저장 (.vcf)
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Info Tip */}
        <p className="text-[11px] text-slate-400 font-sans mt-1">
          💡 명함 오른쪽의 공장 이름을 클릭하시면 아래 공장 네트워크 지도에서 상세 정보가 표기됩니다.
        </p>

      </div>
    </div>
  );
}
