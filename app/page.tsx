"use client";

import React, { useState } from 'react';
import { Noto_Sans_KR } from 'next/font/google';
import { supabase } from './supabase';

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  display: 'swap'
});

export default function TractorsHome() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [inquiryType, setInquiryType] = useState<'정비 예약' | '중고농기계 문의' | '부품 문의' | null>(null);
  const [repairType, setRepairType] = useState<'방문 수리' | '출장 수리'>('방문 수리');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    machine_type: '',
    description: ''
  });

  const openInquiryModal = (type: '정비 예약' | '중고농기계 문의' | '부품 문의') => {
    setInquiryType(type);
    setIsModalOpen(true);
  };

  const resetModalState = () => {
    setIsModalOpen(false);
    setInquiryType(null);
    setRepairType('방문 수리');
    setFormData({ name: '', phone: '', machine_type: '', description: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryType) {
      alert('문의 유형을 먼저 선택해주세요.');
      return;
    }
    setLoading(true);
    const formattedDescription = [
      `[문의유형] ${inquiryType}`,
      inquiryType === '정비 예약' ? `[수리방식] ${repairType}` : null,
      formData.description
    ]
      .filter(Boolean)
      .join('\n');

    const payload = {
      ...formData,
      machine_type:
        inquiryType === '정비 예약'
          ? `${formData.machine_type} (${repairType})`
          : formData.machine_type,
      description: formattedDescription
    };

    const { error } = await supabase.from('reservations').insert([payload]);
    if (error) {
      alert('오류 발생: ' + error.message);
    } else {
      alert(`${inquiryType}가 성공적으로 접수되었습니다!`);
      resetModalState();
    }
    setLoading(false);
  };

  return (
    <div className={`${notoSansKr.className} min-h-screen bg-gradient-to-b from-[#f8fafc] via-[#f3f6f9] to-[#eef2f6] text-[#102a43] antialiased selection:bg-[#c86b2e]/20`}>
      {/* 네비게이션 */}
      <nav className="border-b border-[#243b53]/15 bg-white/95 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 sm:h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="트랙터스 로고"
              className="h-10 w-10 rounded-xl object-cover drop-shadow-md"
            />
            <span className="text-lg sm:text-xl font-bold text-[#102a43]">트랙터스</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-600">
            <a href="#services" className="hover:text-[#c86b2e] transition-colors">주요 서비스</a>
            <a href="#shop" className="hover:text-[#c86b2e] transition-colors">부품 쇼핑몰</a>
            <a href="#location" className="hover:text-[#c86b2e] transition-colors">오시는 길</a>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-gradient-to-b from-[#de911d] via-[#c86b2e] to-[#9a4f1f] border border-[#243b53]/20 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-18px_rgba(16,42,67,0.55),0_8px_14px_-6px_rgba(20,27,45,0.45),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-2px_6px_rgba(79,33,10,0.35)] active:translate-y-0.5 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-md font-bold text-sm sm:text-base shadow-[0_12px_24px_-16px_rgba(16,42,67,0.45),0_5px_10px_-4px_rgba(20,27,45,0.35),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-2px_5px_rgba(79,33,10,0.28)] transition-all duration-300 active:scale-[0.99]"
          >
            지금 예약하기
          </button>
        </div>
      </nav>

      {/* 히어로 섹션 */}
      <section className="relative pt-16 sm:pt-20 pb-16 sm:pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#627d98]/14 via-transparent to-transparent" />
          <div className="absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-[#627d98]/10 blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto mb-8 sm:mb-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#102a43] mb-2">
            대한민국 1등 트랙터 수리 전문점!
          </h1>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#102a43]/8 border border-[#243b53]/25 px-3 py-1.5 rounded-md text-[#243b53] text-xs sm:text-sm font-semibold mb-5">
              <span className="h-2 w-2 rounded-full bg-[#c86b2e]" /> 대한민국 No.1 농기계 파트너
            </div>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-gradient-to-b from-[#de911d] via-[#c86b2e] to-[#9a4f1f] border border-[#243b53]/20 text-white px-6 sm:px-7 py-3.5 rounded-md text-base sm:text-lg font-bold flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-[0_20px_36px_-18px_rgba(16,42,67,0.58),0_10px_18px_-8px_rgba(20,27,45,0.42),inset_0_1px_0_rgba(255,255,255,0.3),inset_0_-2px_6px_rgba(79,33,10,0.36)] active:translate-y-0.5 transition-all duration-300 shadow-[0_14px_26px_-16px_rgba(16,42,67,0.45),0_6px_12px_-5px_rgba(20,27,45,0.35),inset_0_1px_0_rgba(255,255,255,0.24),inset_0_-2px_5px_rgba(79,33,10,0.3)]"
              >
                지금 예약하기
              </button>
              <a
                href="tel:010-0000-0000"
                className="bg-white border border-[#243b53]/25 text-[#102a43] px-6 sm:px-7 py-3.5 rounded-md text-base sm:text-lg font-bold flex items-center gap-2 hover:bg-slate-100 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_10px_22px_-16px_rgba(16,42,67,0.38),0_6px_10px_-8px_rgba(20,27,45,0.24)] hover:shadow-[0_16px_28px_-16px_rgba(16,42,67,0.45),0_8px_12px_-8px_rgba(20,27,45,0.28)]"
              >
                상담 전화하기
              </a>
            </div>
          </div>
          <div className="relative group">
             <div className="absolute -inset-1 bg-gradient-to-r from-[#102a43] to-[#243b53] rounded-lg blur opacity-20 group-hover:opacity-35 transition duration-1000"></div>
             <div className="relative rounded-xl overflow-hidden border border-[#243b53]/20 shadow-[0_26px_45px_-30px_rgba(16,42,67,0.6),0_12px_22px_-14px_rgba(16,42,67,0.42)]">
               <img src="/hero.jpg" className="w-full h-full min-h-[440px] object-cover rounded-xl drop-shadow-md" alt="현대적이고 거대한 트랙터 엔진 정밀 수리 일러스트" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/75 via-[#243b53]/25 to-transparent" />
               <p className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 right-6 sm:right-8 text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
                 어떤 현장이든 끝까지 책임집니다
               </p>
             </div>
          </div>
        </div>
      </section>

      {/* 주요 서비스 섹션 */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight text-[#102a43]">주요 서비스</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-7 rounded-lg border border-[#243b53]/18 space-y-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#627d98]/60 shadow-[0_12px_24px_-18px_rgba(16,42,67,0.28)] hover:shadow-[0_20px_34px_-20px_rgba(16,42,67,0.35)]">
              <img src="/icon1.png" alt="신뢰 아이콘 일러스트" className="w-14 h-14 rounded-xl drop-shadow-md object-cover" />
              <div>
                <h3 className="font-bold text-xl mb-2 text-[#102a43]">신뢰 정비</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  정밀 진단과 투명한 안내로 믿고 맡길 수 있는 프리미엄 정비
                </p>
              </div>
            </div>

            <div className="bg-white p-7 rounded-lg border border-[#243b53]/18 space-y-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#627d98]/60 shadow-[0_12px_24px_-18px_rgba(16,42,67,0.28)] hover:shadow-[0_20px_34px_-20px_rgba(16,42,67,0.35)]">
              <img src="/icon2.png" alt="신속 아이콘 일러스트" className="w-14 h-14 rounded-xl drop-shadow-md object-cover" />
              <div>
                <h3 className="font-bold text-xl mb-2 text-[#102a43]">신속 대응</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  작업 지연을 줄이는 빠른 입고와 현장 중심의 속도감 있는 서비스
                </p>
              </div>
            </div>

            <div className="bg-white p-7 rounded-lg border border-[#243b53]/18 space-y-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#627d98]/60 shadow-[0_12px_24px_-18px_rgba(16,42,67,0.28)] hover:shadow-[0_20px_34px_-20px_rgba(16,42,67,0.35)]">
              <img src="/icon3.png" alt="정품 부품 아이콘 일러스트" className="w-14 h-14 rounded-xl drop-shadow-md object-cover" />
              <div>
                <h3 className="font-bold text-xl mb-2 text-[#102a43]">정품 부품</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  인증된 정품 중심 부품 공급으로 내구성과 성능을 안정적으로 유지
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 인기 부품 쇼핑몰 섹션 */}
      <section id="shop" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight text-[#102a43]">인기 부품 쇼핑몰</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <article className="bg-white p-5 rounded-lg border border-[#243b53]/18 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#627d98]/60 shadow-[0_10px_20px_-16px_rgba(16,42,67,0.28)] hover:shadow-[0_18px_30px_-18px_rgba(16,42,67,0.35)]">
              <img src="/icon1.png" alt="엔진오일 필터 대표 이미지" className="w-full aspect-video object-cover rounded-xl drop-shadow-md" />
              <div>
                <h3 className="font-bold text-xl mb-2">엔진오일 필터</h3>
                <p className="text-slate-600 text-sm leading-relaxed">고성능 트랙터 엔진 보호를 위한 필수 소모품</p>
              </div>
              <button onClick={() => openInquiryModal('부품 문의')} className="w-full bg-gradient-to-b from-[#de911d] via-[#c86b2e] to-[#9a4f1f] border border-[#243b53]/20 text-white font-bold py-3 rounded-md hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-16px_rgba(16,42,67,0.48),0_6px_12px_-6px_rgba(20,27,45,0.35),inset_0_1px_0_rgba(255,255,255,0.26),inset_0_-2px_5px_rgba(79,33,10,0.3)] active:translate-y-0.5 transition-all duration-300 shadow-[0_10px_18px_-14px_rgba(16,42,67,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]">
                구매 문의
              </button>
            </article>

            <article className="bg-white p-5 rounded-lg border border-[#243b53]/18 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#627d98]/60 shadow-[0_10px_20px_-16px_rgba(16,42,67,0.28)] hover:shadow-[0_18px_30px_-18px_rgba(16,42,67,0.35)]">
              <img src="/icon2.png" alt="에어클리너 대표 이미지" className="w-full aspect-video object-cover rounded-xl drop-shadow-md" />
              <div>
                <h3 className="font-bold text-xl mb-2">에어클리너</h3>
                <p className="text-slate-600 text-sm leading-relaxed">거친 작업 환경에서도 깨끗한 공기 흡입</p>
              </div>
              <button onClick={() => openInquiryModal('부품 문의')} className="w-full bg-gradient-to-b from-[#de911d] via-[#c86b2e] to-[#9a4f1f] border border-[#243b53]/20 text-white font-bold py-3 rounded-md hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-16px_rgba(16,42,67,0.48),0_6px_12px_-6px_rgba(20,27,45,0.35),inset_0_1px_0_rgba(255,255,255,0.26),inset_0_-2px_5px_rgba(79,33,10,0.3)] active:translate-y-0.5 transition-all duration-300 shadow-[0_10px_18px_-14px_rgba(16,42,67,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]">
                구매 문의
              </button>
            </article>

            <article className="bg-white p-5 rounded-lg border border-[#243b53]/18 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#627d98]/60 shadow-[0_10px_20px_-16px_rgba(16,42,67,0.28)] hover:shadow-[0_18px_30px_-18px_rgba(16,42,67,0.35)]">
              <img src="/icon3.png" alt="작업기 회전날 대표 이미지" className="w-full aspect-video object-cover rounded-xl drop-shadow-md" />
              <div>
                <h3 className="font-bold text-xl mb-2">작업기 회전날</h3>
                <p className="text-slate-600 text-sm leading-relaxed">마모가 빠른 로터리 및 예초기용 고강도 날</p>
              </div>
              <button onClick={() => openInquiryModal('부품 문의')} className="w-full bg-gradient-to-b from-[#de911d] via-[#c86b2e] to-[#9a4f1f] border border-[#243b53]/20 text-white font-bold py-3 rounded-md hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-16px_rgba(16,42,67,0.48),0_6px_12px_-6px_rgba(20,27,45,0.35),inset_0_1px_0_rgba(255,255,255,0.26),inset_0_-2px_5px_rgba(79,33,10,0.3)] active:translate-y-0.5 transition-all duration-300 shadow-[0_10px_18px_-14px_rgba(16,42,67,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]">
                구매 문의
              </button>
            </article>

            <article className="bg-white p-5 rounded-lg border border-[#243b53]/18 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#627d98]/60 shadow-[0_10px_20px_-16px_rgba(16,42,67,0.28)] hover:shadow-[0_18px_30px_-18px_rgba(16,42,67,0.35)]">
              <img src="/icon1.png" alt="유압유 20L 대표 이미지" className="w-full aspect-video object-cover rounded-xl drop-shadow-md" />
              <div>
                <h3 className="font-bold text-xl mb-2">유압유 (20L)</h3>
                <p className="text-slate-600 text-sm leading-relaxed">부드러운 유압 작동을 위한 고품질 오일</p>
              </div>
              <button onClick={() => openInquiryModal('부품 문의')} className="w-full bg-gradient-to-b from-[#de911d] via-[#c86b2e] to-[#9a4f1f] border border-[#243b53]/20 text-white font-bold py-3 rounded-md hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-16px_rgba(16,42,67,0.48),0_6px_12px_-6px_rgba(20,27,45,0.35),inset_0_1px_0_rgba(255,255,255,0.26),inset_0_-2px_5px_rgba(79,33,10,0.3)] active:translate-y-0.5 transition-all duration-300 shadow-[0_10px_18px_-14px_rgba(16,42,67,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]">
                구매 문의
              </button>
            </article>

            <article className="bg-white p-5 rounded-lg border border-[#243b53]/18 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#627d98]/60 shadow-[0_10px_20px_-16px_rgba(16,42,67,0.28)] hover:shadow-[0_18px_30px_-18px_rgba(16,42,67,0.35)]">
              <img src="/icon2.png" alt="LED 작업등 대표 이미지" className="w-full aspect-video object-cover rounded-xl drop-shadow-md" />
              <div>
                <h3 className="font-bold text-xl mb-2">LED 작업등</h3>
                <p className="text-slate-600 text-sm leading-relaxed">야간 작업 시 시야 확보를 위한 고휘도 램프</p>
              </div>
              <button onClick={() => openInquiryModal('부품 문의')} className="w-full bg-gradient-to-b from-[#de911d] via-[#c86b2e] to-[#9a4f1f] border border-[#243b53]/20 text-white font-bold py-3 rounded-md hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-16px_rgba(16,42,67,0.48),0_6px_12px_-6px_rgba(20,27,45,0.35),inset_0_1px_0_rgba(255,255,255,0.26),inset_0_-2px_5px_rgba(79,33,10,0.3)] active:translate-y-0.5 transition-all duration-300 shadow-[0_10px_18px_-14px_rgba(16,42,67,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]">
                구매 문의
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 오시는 길 & 네이버 지도 섹션 */}
      <section id="location" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight text-[#102a43]">오시는 길</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg border border-[#243b53]/18 space-y-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#627d98]/60 shadow-[0_12px_24px_-18px_rgba(16,42,67,0.28)] hover:shadow-[0_20px_34px_-20px_rgba(16,42,67,0.35)]">
              <img src="/icon1.png" alt="위치 안내 아이콘" className="w-12 h-12 rounded-xl drop-shadow-md object-cover" />
              <div>
                <h3 className="font-bold text-xl mb-2">위치 안내</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  강원 춘천시 신북읍 율문길 36
                </p>
              </div>
              <a 
                href="https://map.naver.com/v5/search/강원 춘천시 신북읍 율문길 36"
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#c86b2e] font-bold text-sm hover:text-[#a95520] hover:-translate-y-1 transition-all duration-300"
              >
                네이버 지도로 보기
              </a>
            </div>

            <div className="bg-white p-8 rounded-lg border border-[#243b53]/18 space-y-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#627d98]/60 shadow-[0_12px_24px_-18px_rgba(16,42,67,0.28)] hover:shadow-[0_20px_34px_-20px_rgba(16,42,67,0.35)]">
              <img src="/icon2.png" alt="영업 시간 아이콘" className="w-12 h-12 rounded-xl drop-shadow-md object-cover" />
              <div>
                <h3 className="font-bold text-xl mb-2">영업 시간</h3>
                <p className="text-slate-600 text-sm">평일: 09:00 - 18:00</p>
                <p className="text-slate-600 text-sm">토요일: 09:00 - 13:00</p>
                <p className="text-[#c86b2e] text-xs mt-2">* 일요일 및 공휴일 휴무</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg border border-[#243b53]/18 space-y-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#627d98]/60 shadow-[0_12px_24px_-18px_rgba(16,42,67,0.28)] hover:shadow-[0_20px_34px_-20px_rgba(16,42,67,0.35)]">
              <img src="/icon3.png" alt="고객 센터 아이콘" className="w-12 h-12 rounded-xl drop-shadow-md object-cover" />
              <div>
                <h3 className="font-bold text-xl mb-2">고객 센터</h3>
                <p className="text-slate-600 text-sm">전화: 010-0000-0000</p>
                <p className="text-slate-600 text-sm">이메일: info@tractors.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#243b53]/15 bg-white py-10 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-2">
          <p className="text-sm md:text-base text-[#243b53] font-semibold">
            (C) 2026 대한민국 1등 트랙터 수리 전문점. All rights reserved.
          </p>
          <a
            href="https://tractors-web.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="text-sm md:text-base text-[#c86b2e] hover:text-[#a95520] transition-colors"
          >
            홈페이지 주소: https://tractors-web.vercel.app
          </a>
        </div>
      </footer>

      {/* 예약 모달 (동일) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#102a43]/35 backdrop-blur-sm">
          <div className="bg-white border border-[#243b53]/18 w-full max-w-lg rounded-lg p-6 sm:p-8 relative shadow-[0_34px_60px_-34px_rgba(16,42,67,0.6),0_16px_28px_-16px_rgba(16,42,67,0.4)]">
            <button onClick={resetModalState} className="absolute top-6 right-6 text-slate-400 hover:text-[#102a43] hover:-translate-y-1 transition-all duration-300 text-2xl leading-none" aria-label="닫기">×</button>
            {!inquiryType ? (
              <div className="space-y-4">
                <h2 className="text-3xl font-bold mb-2 text-[#102a43]">문의 유형 선택</h2>
                <p className="text-slate-600 text-base mb-4">원하시는 유형을 선택하면 신청 폼으로 이동합니다.</p>
                <button onClick={() => setInquiryType('정비 예약')} className="w-full bg-gradient-to-b from-[#de911d] via-[#c86b2e] to-[#9a4f1f] border border-[#243b53]/20 text-white font-bold py-4 rounded-md hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-16px_rgba(16,42,67,0.48),0_6px_12px_-6px_rgba(20,27,45,0.35),inset_0_1px_0_rgba(255,255,255,0.26),inset_0_-2px_5px_rgba(79,33,10,0.3)] active:translate-y-0.5 transition-all duration-300 shadow-[0_10px_18px_-14px_rgba(16,42,67,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]">정비 예약</button>
                <button onClick={() => setInquiryType('중고농기계 문의')} className="w-full bg-white border border-[#243b53]/22 text-[#102a43] font-bold py-4 rounded-md hover:bg-slate-100 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_8px_16px_-14px_rgba(16,42,67,0.28)] hover:shadow-[0_14px_22px_-14px_rgba(16,42,67,0.35)]">중고농기계 문의</button>
                <button onClick={() => setInquiryType('부품 문의')} className="w-full bg-white border border-[#243b53]/22 text-[#102a43] font-bold py-4 rounded-md hover:bg-slate-100 hover:-translate-y-0.5 transition-all duration-300 shadow-[0_8px_16px_-14px_rgba(16,42,67,0.28)] hover:shadow-[0_14px_22px_-14px_rgba(16,42,67,0.35)]">부품 문의</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-3xl font-bold text-[#102a43]">{inquiryType}</h2>
                {inquiryType === '정비 예약' && (
                  <div className="space-y-2">
                    <label className="text-base font-medium text-slate-600">수리 방식</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setRepairType('방문 수리')}
                        className={`py-3 rounded-md border transition-all duration-300 hover:-translate-y-1 ${repairType === '방문 수리' ? 'bg-[#c86b2e] border-[#c86b2e] text-white' : 'bg-white border-[#243b53]/20 text-[#102a43] hover:bg-slate-100'}`}
                      >
                        방문 수리
                      </button>
                      <button
                        type="button"
                        onClick={() => setRepairType('출장 수리')}
                        className={`py-3 rounded-md border transition-all duration-300 hover:-translate-y-1 ${repairType === '출장 수리' ? 'bg-[#c86b2e] border-[#c86b2e] text-white' : 'bg-white border-[#243b53]/20 text-[#102a43] hover:bg-slate-100'}`}
                      >
                        출장 수리
                      </button>
                    </div>
                  </div>
                )}
                <input required className="w-full bg-white border border-[#243b53]/20 rounded-md px-4 py-3 text-base outline-none focus:border-[#c86b2e]" placeholder="성함" onChange={(e) => setFormData({...formData, name: e.target.value})} />
                <input required className="w-full bg-white border border-[#243b53]/20 rounded-md px-4 py-3 text-base outline-none focus:border-[#c86b2e]" placeholder="연락처" onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                <div className="space-y-2">
                  <label className="text-base font-medium text-slate-600">기종</label>
                  <input required className="w-full bg-white border border-[#243b53]/20 rounded-md px-4 py-3 text-base outline-none focus:border-[#c86b2e]" placeholder="기종" onChange={(e) => setFormData({...formData, machine_type: e.target.value})} />
                </div>
                <textarea required className="w-full bg-white border border-[#243b53]/20 rounded-md px-4 py-3 h-28 text-base outline-none focus:border-[#c86b2e]" placeholder="요청 내용" onChange={(e) => setFormData({...formData, description: e.target.value})} />
                <button disabled={loading} className="w-full bg-gradient-to-b from-[#de911d] via-[#c86b2e] to-[#9a4f1f] border border-[#243b53]/20 text-white text-lg font-bold py-4 rounded-md hover:-translate-y-0.5 hover:shadow-[0_18px_30px_-16px_rgba(16,42,67,0.5),0_8px_14px_-7px_rgba(20,27,45,0.35),inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-2px_5px_rgba(79,33,10,0.3)] active:translate-y-0.5 transition-all duration-300 shadow-[0_12px_20px_-14px_rgba(16,42,67,0.38),inset_0_1px_0_rgba(255,255,255,0.22)]">{loading ? '제출 중...' : '신청 완료'}</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
