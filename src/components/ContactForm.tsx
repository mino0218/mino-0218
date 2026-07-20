import React, { useState } from "react";
import { Send, CheckCircle, Mail, Phone, Building, User } from "lucide-react";
import { ContactMessage } from "../types";

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactMessage>({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("이름, 이메일, 그리고 메시지 내용은 필수 입력 사항입니다.");
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="w-full max-w-xl mx-auto my-12 px-4" id="contact-form-section">
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-100 text-left relative overflow-hidden">
        {/* Subtle decorative background gradient */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl pointer-events-none" />
        
        <div className="mb-6">
          <h3 className="text-xl font-bold text-slate-950">이민호 실장에게 문의하기</h3>
          <p className="text-slate-500 text-xs mt-1">
            품질 자문, 협력 및 납품 문의 등 궁금한 사항을 남겨주시면 신속하게 답변 드리겠습니다.
          </p>
        </div>

        {isSuccess ? (
          <div className="py-8 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center border border-green-100 text-green-600 animate-bounce">
              <CheckCircle size={36} />
            </div>
            <h4 className="font-bold text-lg text-slate-900 mt-2">메시지 전송이 완료되었습니다!</h4>
            <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
              남겨주신 이메일(<span className="font-semibold text-slate-700">dw5390@naver.com</span>으로 회신 예정)과 연락처를 토대로 신속히 검토 후 연락드리겠습니다. 감사합니다.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="mt-4 px-4 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-full hover:bg-slate-800 transition-all cursor-pointer"
            >
              새 메시지 작성하기
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
            {/* Row 1: Name and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1.5 pl-1">
                  성함 / 담당자명 <span className="text-[#E1251B]">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 text-slate-400" size={15} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="이름을 입력해주세요"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1.5 pl-1">
                  이메일 주소 <span className="text-[#E1251B]">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 text-slate-400" size={15} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@mail.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Phone and Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1.5 pl-1">
                  연락처 (선택)
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3 text-slate-400" size={15} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="010-0000-0000"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1.5 pl-1">
                  회사명 / 소속 (선택)
                </label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-3 text-slate-400" size={15} />
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="회사명을 입력해주세요"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Message Box */}
            <div>
              <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1.5 pl-1">
                문의 내용 <span className="text-[#E1251B]">*</span>
              </label>
              <textarea
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="문의하실 내용을 입력해주세요. 상세하게 작성할수록 더 정확한 답변이 가능합니다."
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all resize-none"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full flex items-center justify-center gap-2 py-3 bg-slate-950 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer ${
                isSubmitting ? "opacity-75 cursor-not-allowed" : ""
              }`}
              id="btn-submit-contact"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>메시지 전송 중...</span>
                </>
              ) : (
                <>
                  <Send size={14} />
                  <span>메시지 전송하기</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
