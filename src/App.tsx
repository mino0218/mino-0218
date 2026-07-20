import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  ShieldCheck, 
  Award, 
  Activity, 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  CheckCircle, 
  Download, 
  HelpCircle,
  Factory,
  Lock,
  Unlock
} from "lucide-react";
import DongWonLogo from "./components/DongWonLogo";
import MemeAvatar from "./components/MemeAvatar";
import DigitalCard from "./components/DigitalCard";
import FactoryNetwork from "./components/FactoryNetwork";
import ContactForm from "./components/ContactForm";

export default function App() {
  const [profileMode, setProfileMode] = useState<"professional" | "friendly">("professional");
  const [selectedFactoryId, setSelectedFactoryId] = useState<string>("daejeon");

  // Owner mode state - restricts uploads to 이민호 실장 only.
  // Automatically enabled in local/preview development, or via ?edit=true, or with secret passcode.
  const [isOwner, setIsOwner] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    
    const hostname = window.location.hostname;
    // Auto-enable for developer workspace preview environments
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname.includes("ais-dev-")) {
      return true;
    }

    const params = new URLSearchParams(window.location.search);
    if (params.has("edit") || params.has("owner") || params.has("admin")) {
      try {
        localStorage.setItem("dongwon_is_owner", "true");
      } catch {}
      return true;
    }
    
    try {
      return localStorage.getItem("dongwon_is_owner") === "true";
    } catch {
      return false;
    }
  });

  // Modal states for unlocking editing mode
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [passcodeError, setPasscodeError] = useState(false);

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Use the contact details as the intuitive code: dw5390 (from email or customer support 5390)
    if (passcodeInput === "5390" || passcodeInput === "dw5390") {
      setIsOwner(true);
      try {
        localStorage.setItem("dongwon_is_owner", "true");
      } catch {}
      setShowUnlockModal(false);
      setPasscodeInput("");
      setPasscodeError(false);
    } else {
      setPasscodeError(true);
    }
  };

  const handleLockMode = () => {
    setIsOwner(false);
    try {
      localStorage.removeItem("dongwon_is_owner");
    } catch {}
  };

  // Custom uploaded photos state (persisted in localStorage)
  const [customFriendlyAvatar, setCustomFriendlyAvatar] = useState<string | null>(() => {
    try {
      return localStorage.getItem("dongwon_friendly_avatar") || null;
    } catch {
      return null;
    }
  });
  const [customPhysicalCard, setCustomPhysicalCard] = useState<string | null>(() => {
    try {
      return localStorage.getItem("dongwon_physical_card") || null;
    } catch {
      return null;
    }
  });

  const handleUploadFriendlyAvatar = (dataUrl: string) => {
    if (!isOwner) return;
    setCustomFriendlyAvatar(dataUrl);
    try {
      localStorage.setItem("dongwon_friendly_avatar", dataUrl);
    } catch (e) {
      console.warn("Storage limits or access error", e);
    }
  };

  const handleUploadPhysicalCard = (dataUrl: string) => {
    if (!isOwner) return;
    setCustomPhysicalCard(dataUrl);
    try {
      localStorage.setItem("dongwon_physical_card", dataUrl);
    } catch (e) {
      console.warn("Storage limits or access error", e);
    }
  };

  // Scroll to section helper
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectFactoryFromCard = (factoryId: string) => {
    setSelectedFactoryId(factoryId);
    scrollToSection("factory-section");
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans selection:bg-red-500 selection:text-white">
      
      {/* Top Professional Navigation */}
      <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <DongWonLogo size={36} showText={false} />
            <div className="text-left">
              <span className="block font-display font-black text-xs tracking-wider text-slate-950 uppercase">
                Dong Won Co., Ltd.
              </span>
              <span className="block text-[9px] text-slate-400 font-medium">주식회사 동원 품질관리부</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-600">
            <button onClick={() => scrollToSection("hero-section")} className="hover:text-[#E1251B] transition-colors cursor-pointer">소개</button>
            <button onClick={() => scrollToSection("philosophy-section")} className="hover:text-[#E1251B] transition-colors cursor-pointer">가치관</button>
            <button onClick={() => scrollToSection("digital-card-section")} className="hover:text-[#E1251B] transition-colors cursor-pointer">디지털 명함</button>
            <button onClick={() => scrollToSection("factory-section")} className="hover:text-[#E1251B] transition-colors cursor-pointer">공장 네트워크</button>
          </div>

          <button
            onClick={() => scrollToSection("contact-form-section")}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-sans font-bold text-xs rounded-full transition-all shadow-sm cursor-pointer"
          >
            직접 문의하기
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative py-12 md:py-20 overflow-hidden" id="hero-section">
        <div className="absolute inset-0 bg-[radial-gradient(#f1f5f9_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        
        {/* Dynamic Background Blob for Visual Polish */}
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-red-200/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-slate-200/80 shadow-xs">
              <ShieldCheck size={14} className="text-[#E1251B]" />
              <span className="text-[11px] font-extrabold text-slate-700 tracking-wider">
                철저한 공정 규격 준수 &middot; Zero-Defect 보증
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-sm md:text-base font-semibold text-[#003399]">
                "품질은 주식회사 동원의 생명이자 고객과의 철저한 약속입니다."
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 leading-tight">
                안녕하십니까,<br />
                품질관리부 실장 <span className="text-slate-900 underline decoration-amber-500 decoration-4 underline-offset-4">이민호</span>입니다.
              </h1>
            </div>

            <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-xl">
              주식회사 동원의 전국 4대 생산 기지(대전, 대덕, 세종, 청주)를 관장하며 원자재 입고부터 가공 조립, 최종 출하까지 전체 제조 주기의 엄격한 품질 보증 체계를 구축하여 운영하고 있습니다.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => scrollToSection("digital-card-section")}
                className="px-6 py-3 bg-[#E1251B] hover:bg-[#b51e17] text-white font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                디지털 명함 확인
              </button>
              <button
                onClick={() => scrollToSection("factory-section")}
                className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 shadow-xs transition-all cursor-pointer"
              >
                생산 공장 현황
              </button>
            </div>
          </div>

          {/* Hero Right Content (Interactive Profile Container) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            
            {/* Visual Toggle for Avatar Mode */}
            <div className="flex bg-slate-200/80 p-1 rounded-full border border-slate-300/40 mb-6 w-full max-w-[280px]">
              <button
                onClick={() => setProfileMode("professional")}
                className={`flex-1 py-1.5 px-4 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  profileMode === "professional"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                👔 비즈니스 모드
              </button>
              <button
                onClick={() => setProfileMode("friendly")}
                className={`flex-1 py-1.5 px-4 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  profileMode === "friendly"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                😄 친근한 일상
              </button>
            </div>

            {/* Avatar Frame Container */}
            <div className="relative w-64 h-64 flex items-center justify-center">
              {profileMode === "professional" ? (
                // Elegant Professional Shield SVG Emblem
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-white rounded-3xl shadow-xl border border-slate-100 p-6 animate-fade-in">
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-50 to-blue-50/25 rounded-3xl" />
                  
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="mb-4">
                      <MemeAvatar
                        size={96}
                        imageUrl={customFriendlyAvatar}
                        onUpload={isOwner ? handleUploadFriendlyAvatar : undefined}
                      />
                    </div>
                    <span className="bg-blue-100 text-[#003399] font-sans text-[10px] font-extrabold px-3 py-1 rounded-full border border-blue-200">
                      QUALITY GENERAL MANAGER
                    </span>
                    <h3 className="font-extrabold text-xl text-slate-900 mt-3 tracking-widest">
                      이 민 호
                    </h3>
                    <p className="text-slate-400 text-[11px] font-mono mt-1">
                      Quality Control / Director
                    </p>
                  </div>
                  
                  {/* Bottom Trust Stamp */}
                  <div className="absolute bottom-4 left-0 right-0 text-center text-[10px] text-slate-400 font-mono">
                    DONG WON TRUSTED QA SYSTEM
                  </div>

                  {isOwner && customFriendlyAvatar && (
                    <button
                      onClick={() => {
                        setCustomFriendlyAvatar(null);
                        try {
                          localStorage.removeItem("dongwon_friendly_avatar");
                        } catch {}
                      }}
                      className="absolute top-2 right-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-full px-2.5 py-1 shadow-sm border border-red-200 transition-colors cursor-pointer text-[10px] font-extrabold z-20"
                      title="기본 사진으로 복원"
                    >
                      기본 복원
                    </button>
                  )}
                </div>
              ) : (
                // Handcrafted Shin-chan wig Meme Avatar (Support upload)
                <div className="relative w-full h-full flex flex-col items-center justify-center animate-fade-in">
                  <MemeAvatar
                    size={180}
                    imageUrl={customFriendlyAvatar}
                    onUpload={isOwner ? handleUploadFriendlyAvatar : undefined}
                  />
                  {isOwner && customFriendlyAvatar && (
                    <button
                      onClick={() => {
                        setCustomFriendlyAvatar(null);
                        try {
                          localStorage.removeItem("dongwon_friendly_avatar");
                        } catch {}
                      }}
                      className="absolute top-2 right-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-full px-2.5 py-1 shadow-sm border border-red-200 transition-colors cursor-pointer text-[10px] font-extrabold"
                      title="기본 짱구 캐릭터로 변경"
                    >
                      기본 복원
                    </button>
                  )}
                </div>
              )}
            </div>

            <p className="text-[11px] text-slate-400 font-sans mt-4 text-center">
              💡 {profileMode === "professional" ? "업무 모드: 빈틈없는 엄격한 검인 체계 작동 중" : "친근 모드: 평소에는 소통하기 편안한 선배이자 파트너"}
            </p>

          </div>
        </div>
      </header>

      {/* Philosophy Section */}
      <section className="bg-white py-16 border-y border-slate-100 text-left" id="philosophy-section">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center md:text-left max-w-xl mb-12">
            <span className="text-xs font-bold text-[#E1251B] uppercase tracking-wider bg-red-50 px-3 py-1 rounded-full">
              Core Principles
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-950 mt-2">
              이민호 실장이 고집하는 3대 품질 철학
            </h2>
            <p className="text-slate-500 text-xs md:text-sm mt-1">
              "결함율 0%를 목표로, 설계 스펙 and 실제 최종 완제품 사이의 오차를 최소화합니다."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 transition-all duration-300 hover:shadow-md">
              <div className="w-10 h-10 bg-[#E1251B]/10 text-[#E1251B] rounded-lg flex items-center justify-center mb-4">
                <Award size={20} />
              </div>
              <h3 className="font-bold text-base text-slate-950 mb-2">원자재 무조건 전수 검사</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                검증되지 않은 원자재는 제조 가공 벨트에 유입될 수 없습니다. 협력사 공정 감사 및 엄격한 입고 정밀 검수를 통과한 자재만을 현장에 공급합니다.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 transition-all duration-300 hover:shadow-md">
              <div className="w-10 h-10 bg-[#003399]/10 text-[#003399] rounded-lg flex items-center justify-center mb-4">
                <Activity size={20} />
              </div>
              <h3 className="font-bold text-base text-slate-950 mb-2">마이크로 단위 전산 측정</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                육안 검사에 의존하지 않고, 3차원 전산 스캔 및 레이저 복합 측정기를 통해 성형 마이크로 규격 공차를 완벽히 통제하고 데이터베이스화합니다.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 transition-all duration-300 hover:shadow-md">
              <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-lg flex items-center justify-center mb-4">
                <Factory size={20} />
              </div>
              <h3 className="font-bold text-base text-slate-950 mb-2">4대 생산 기지 교차 오디트</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                대전, 대덕, 세종, 청주의 생산 공정에 대한 상호 순환 감사를 추진하여 전 공장의 가동 완성도와 품질 표준 상향 평준화를 주도합니다.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Digital Business Card Section */}
      <section className="py-12 bg-slate-50/50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-bold text-[#E1251B] tracking-widest uppercase bg-red-50 px-3 py-1 rounded-full border border-red-100">
            Interactive Business Card
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2 tracking-tight">
            이민호 실장 디지털 비즈니스 카드
          </h2>
          <p className="text-slate-500 text-xs md:text-sm mt-1 max-w-xl mx-auto">
            명함 앞면을 통해 세부 정보를 확인하고, 카드를 뒤집어 연락처 자동 다운로드 및 다이렉트 전송 기능을 이용해보세요.
          </p>
          
          <DigitalCard
            onFactoryClick={handleSelectFactoryFromCard}
            physicalCardUrl={customPhysicalCard}
            onUploadPhysicalCard={isOwner ? handleUploadPhysicalCard : undefined}
          />
          
          {isOwner && customPhysicalCard && (
            <button
              onClick={() => {
                setCustomPhysicalCard(null);
                try {
                  localStorage.removeItem("dongwon_physical_card");
                } catch {}
              }}
              className="mt-2 text-xs font-bold text-red-500 hover:text-red-700 underline transition-colors cursor-pointer"
            >
              실물 명함 사진 초기화 (기본 디자인 복원)
            </button>
          )}
        </div>
      </section>

      {/* Factory Network Section */}
      <section className="py-12 bg-white">
        <FactoryNetwork selectedId={selectedFactoryId} onSelectFactory={setSelectedFactoryId} />
      </section>

      {/* Contact Section */}
      <section className="py-12 bg-slate-50">
        <ContactForm />
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 text-left font-sans text-xs">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <DongWonLogo size={32} showText={false} />
              <div>
                <span className="block font-display font-black text-xs tracking-wider text-white uppercase">
                  DONG WON CO., LTD.
                </span>
                <span className="block text-[9px] text-slate-500 font-medium">품질관리본부 실장 이민호</span>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 max-w-sm leading-relaxed">
              본 웹사이트는 주식회사 동원 품질관리부 이민호 실장의 공식 디지털 랜딩 프로필입니다. 무단 복제 및 전재를 금합니다.
            </p>
            
            {/* 🔒 Owner Mode Lock Button in Footer */}
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={isOwner ? handleLockMode : () => setShowUnlockModal(true)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-bold transition-all cursor-pointer shadow-xs ${
                  isOwner 
                    ? "bg-emerald-950/40 text-emerald-400 border-emerald-800/60 hover:bg-emerald-900/40" 
                    : "bg-slate-800/60 text-slate-400 border-slate-700/60 hover:bg-slate-700/60 hover:text-white"
                }`}
              >
                {isOwner ? <Unlock size={12} className="text-emerald-400" /> : <Lock size={12} className="text-slate-500" />}
                {isOwner ? "실장님 편집 모드 활성화됨" : "실장님 전용 사진 편집 잠금"}
              </button>
            </div>
          </div>

          <div className="flex flex-col md:items-end justify-between gap-4">
            <div className="flex flex-wrap gap-4 text-[11px] text-slate-500 font-medium">
              <a href="http://www.dongwons.com" target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1">
                공식 홈페이지 <ExternalLink size={11} />
              </a>
              <span className="text-slate-800">|</span>
              <span className="text-slate-500">본사 통합 고객지원실: 043-732-5390</span>
            </div>
            
            <p className="text-[10px] text-slate-600 font-mono">
              &copy; {new Date().getFullYear()} DONG WON CO., LTD. All Rights Reserved. Designed for Professional Reliability.
            </p>
          </div>

        </div>
      </footer>

      {/* 🔐 PASSCODE UNLOCK MODAL */}
      {showUnlockModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center z-[100] animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-6 max-w-sm w-full mx-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-indigo-600 to-blue-600" />
            
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                <Lock size={18} />
              </div>
              <h3 className="font-extrabold text-slate-900 text-sm tracking-tight">
                이민호 실장님 사진 편집 활성화
              </h3>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              본인 인증을 위해 암호를 입력해 주세요. 활성화 시 프로필 및 실물 명함 사진을 새로 등록하거나 교체할 수 있습니다. (기본 힌트: 고객지원실 번호 끝자리 또는 이메일 아이디의 숫자 부분)
            </p>

            <form onSubmit={handleUnlockSubmit} className="space-y-4">
              <div>
                <input
                  type="password"
                  value={passcodeInput}
                  onChange={(e) => {
                    setPasscodeInput(e.target.value);
                    setPasscodeError(false);
                  }}
                  placeholder="암호를 입력하세요"
                  autoFocus
                  className={`w-full px-3 py-2 border rounded-xl text-center text-sm font-bold tracking-widest focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 ${
                    passcodeError ? "border-red-500 bg-red-50/25" : "border-slate-200"
                  }`}
                />
                {passcodeError && (
                  <p className="text-[11px] text-red-500 font-bold mt-1 text-center">
                    ⚠️ 올바른 암호가 아닙니다.
                  </p>
                )}
              </div>

              <div className="flex gap-2 text-xs font-bold pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowUnlockModal(false);
                    setPasscodeInput("");
                    setPasscodeError(false);
                  }}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md transition-all cursor-pointer"
                >
                  확인
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
