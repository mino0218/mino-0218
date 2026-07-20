import React, { useState, useEffect } from "react";
import { MapPin, Phone, Truck, Copy, Check, ChevronRight, Building } from "lucide-react";
import { FactoryInfo } from "../types";

const FACTORIES: FactoryInfo[] = [
  {
    id: "daejeon",
    name: "대전공장 (본부)",
    location: "충북 옥천",
    address: "충북 옥천군 군북면 옥천로 1106",
    phone: "043-732-5390",
    shippingPhone: "043-733-5173",
    coordinates: { x: 70, y: 75 },
    description: "동원의 핵심 정밀 성형 및 중압 품질 관리 프로세스를 담당하는 최첨단 자동화 주력 생산 기지입니다."
  },
  {
    id: "daedeok",
    name: "대덕공장",
    location: "대전 대덕",
    address: "대전광역시 대덕구 평촌2길 38",
    phone: "042-931-7000",
    shippingPhone: "042-931-7008",
    coordinates: { x: 45, y: 60 },
    description: "정밀 전자 부품 정합성 및 무결점 마이크로 검측 기술을 설계하고 시험하는 테크노밸리 연구 연계 공장입니다."
  },
  {
    id: "sejong",
    name: "세종공장",
    location: "충남 공주",
    address: "충남 공주시 반포면 반포세종로 256",
    phone: "041-960-5500",
    shippingPhone: "041-960-5588",
    coordinates: { x: 25, y: 40 },
    description: "원자재 입출고 검사, 원적 정밀 규격 심사 및 중부권 광역 물류 품질 보증 체계를 관장합니다."
  },
  {
    id: "cheongju",
    name: "청주공장",
    location: "충북 청주",
    address: "충북 청주시 흥덕구 강내면 부용남이길 181",
    phone: "043-904-5000",
    shippingPhone: "043-904-5588",
    coordinates: { x: 80, y: 25 },
    description: "친환경 녹색 제조 품질 표준 오디트, 고속 생산 조립 라인 QA 검사 및 2차 완성도 정밀 정밀 테스팅을 수행합니다."
  }
];

interface FactoryNetworkProps {
  selectedId: string;
  onSelectFactory: (id: string) => void;
}

export default function FactoryNetwork({ selectedId, onSelectFactory }: FactoryNetworkProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeFactory = FACTORIES.find(f => f.id === selectedId) || FACTORIES[0];

  const handleCopyAddress = (address: string, id: string) => {
    navigator.clipboard.writeText(address);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto my-12 px-4" id="factory-section">
      <div className="text-center mb-8">
        <span className="text-xs font-bold text-[#E1251B] tracking-widest uppercase bg-red-50 px-3 py-1 rounded-full border border-red-100">
          Manufacturing Infrastructure
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2 tracking-tight">
          주식회사 동원 중부권 공장 네트워크
        </h2>
        <p className="text-slate-500 text-xs md:text-sm mt-1 max-w-xl mx-auto">
          철저한 품질 관리 표준 규격에 따라 유기적으로 연결된 4대 핵심 제조 인프라를 소개합니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Interactive Regional Map (SVG Node visualization) */}
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 shadow-xl border border-slate-800 flex flex-col justify-between min-h-[360px] relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />
          
          <div className="relative z-10 flex justify-between items-center mb-4">
            <div>
              <h3 className="font-bold text-sm tracking-wide text-slate-200">중부권 거점 네트워크</h3>
              <p className="text-[10px] text-slate-400">Chungcheong Hub Map</p>
            </div>
            <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full font-semibold">
              품질 보증 직접 관할
            </span>
          </div>

          {/* Scalable Hub Graphic */}
          <div className="relative w-full h-[240px] flex items-center justify-center bg-slate-950/80 rounded-xl border border-slate-800/80 p-2 overflow-hidden">
            <svg viewBox="0 0 100 100" className="w-full h-full max-w-[220px]">
              {/* Network connection lines */}
              <line x1="70" y1="75" x2="45" y2="60" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="45" y1="60" x2="25" y2="40" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="25" y1="40" x2="80" y2="25" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="80" y1="25" x2="70" y2="75" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="45" y1="60" x2="80" y2="25" stroke="#475569" strokeWidth="1" strokeDasharray="3,3" />

              {/* Central hub indicator */}
              <circle cx="50" cy="50" r="15" fill="#1e1e38" opacity="0.3" />
              <text x="50" y="52" fill="#475569" fontSize="3" textAnchor="middle" fontWeight="bold">충청 메인 루프</text>

              {/* Intersecting Radar Circles */}
              {FACTORIES.map((factory) => {
                const isActive = factory.id === selectedId;
                return isActive ? (
                  <g key={`radar-${factory.id}`}>
                    <circle cx={factory.coordinates.x} cy={factory.coordinates.y} r="8" fill="#E1251B" opacity="0.15">
                      <animate attributeName="r" values="4;12;4" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <circle cx={factory.coordinates.x} cy={factory.coordinates.y} r="4" fill="#E1251B" opacity="0.3">
                      <animate attributeName="r" values="2;6;2" dur="2s" repeatCount="indefinite" />
                    </circle>
                  </g>
                ) : null;
              })}

              {/* Map Nodes */}
              {FACTORIES.map((factory) => {
                const isActive = factory.id === selectedId;
                return (
                  <g
                    key={`node-${factory.id}`}
                    className="cursor-pointer"
                    onClick={() => onSelectFactory(factory.id)}
                  >
                    <circle
                      cx={factory.coordinates.x}
                      cy={factory.coordinates.y}
                      r={isActive ? "4.5" : "3.5"}
                      fill={isActive ? "#E1251B" : "#003399"}
                      stroke="#ffffff"
                      strokeWidth={isActive ? "1.5" : "1"}
                      className="transition-all duration-300"
                    />
                    <text
                      x={factory.coordinates.x}
                      y={factory.coordinates.y - 6}
                      fill={isActive ? "#FFFFFF" : "#94A3B8"}
                      fontSize="4.5"
                      fontWeight={isActive ? "bold" : "normal"}
                      textAnchor="middle"
                      className="transition-all duration-300 pointer-events-none"
                    >
                      {factory.location}
                    </text>
                  </g>
                );
              })}
            </svg>
            
            {/* Guide overlay */}
            <div className="absolute bottom-2 left-2 text-[9px] text-slate-500">
              * 지도 위 마커를 클릭하면 해당 공장으로 전환됩니다.
            </div>
          </div>
        </div>

        {/* Right: Dynamic Factory Details Dashboard */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          {/* Quick factory switcher tabs */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
            {FACTORIES.map((f) => (
              <button
                key={f.id}
                onClick={() => onSelectFactory(f.id)}
                className={`flex-1 min-w-[90px] py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  f.id === selectedId
                    ? "bg-white text-slate-900 shadow-sm border border-slate-200"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-200/50"
                }`}
              >
                {f.location}공장
              </button>
            ))}
          </div>

          {/* Details Panel */}
          <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 flex-1 flex flex-col justify-between text-left">
            <div>
              <div className="flex items-start justify-between gap-4 mb-3 border-b border-slate-100 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Building className="text-[#003399]" size={18} />
                    <h3 className="font-bold text-lg text-slate-900">{activeFactory.name}</h3>
                  </div>
                  <p className="text-xs text-[#E1251B] font-semibold tracking-wide mt-0.5">
                    {activeFactory.location} 생산기지 QA 관할 사업장
                  </p>
                </div>
                
                {/* Status Indicator */}
                <span className="flex items-center gap-1.5 bg-green-50 text-green-700 text-[10px] font-bold px-2.5 py-1 rounded-full border border-green-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                  정상 가동 중
                </span>
              </div>

              {/* Description */}
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-5">
                {activeFactory.description}
              </p>

              {/* Address / Contacts list */}
              <div className="space-y-3.5 bg-slate-50/70 p-4 rounded-xl border border-slate-100">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <MapPin className="text-slate-400 shrink-0 mt-0.5" size={16} />
                  <div className="flex-1">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">공장 소재지</p>
                    <p className="text-xs font-medium text-slate-800 mt-0.5">{activeFactory.address}</p>
                  </div>
                  <button
                    onClick={() => handleCopyAddress(activeFactory.address, activeFactory.id)}
                    className="p-1.5 text-slate-400 hover:text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded shadow-xs transition-all cursor-pointer"
                    title="주소 복사"
                  >
                    {copiedId === activeFactory.id ? <Check size={13} className="text-green-500" /> : <Copy size={13} />}
                  </button>
                </div>

                {/* Grid for Phones */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-200/50 pt-3">
                  {/* General TEL */}
                  <div className="flex items-start gap-3">
                    <Phone className="text-slate-400 shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">공장 대표전화</p>
                      <a href={`tel:${activeFactory.phone}`} className="text-xs font-bold text-slate-800 hover:text-blue-600 transition-colors block mt-0.5">
                        {activeFactory.phone}
                      </a>
                    </div>
                  </div>

                  {/* Shipping office TEL */}
                  <div className="flex items-start gap-3">
                    <Truck className="text-slate-400 shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">출하실 직통전화</p>
                      <a href={`tel:${activeFactory.shippingPhone}`} className="text-xs font-bold text-slate-800 hover:text-blue-600 transition-colors block mt-0.5">
                        {activeFactory.shippingPhone}
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Action Dial Buttons */}
            <div className="flex gap-2.5 mt-6 border-t border-slate-100 pt-4">
              <a
                href={`tel:${activeFactory.phone}`}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-slate-100 hover:bg-slate-200/80 text-slate-700 hover:text-slate-900 rounded-lg text-xs font-bold transition-all border border-slate-200"
              >
                <Phone size={14} />
                대표전화 걸기
              </a>
              <a
                href={`tel:${activeFactory.shippingPhone}`}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#003399] hover:bg-[#002673] text-white rounded-lg text-xs font-bold transition-all shadow-sm border border-[#003399]/10"
              >
                <Truck size={14} />
                출하실 바로 연결
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
