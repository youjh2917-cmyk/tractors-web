"use client";

import React, { useState } from 'react';
import { Phone, MapPin, Clock, ShieldCheck, ChevronRight, X, MessageSquare, Wrench, ShoppingCart, Tractor, Truck } from 'lucide-react';
import { supabase } from './supabase';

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
    <div className="min-h-screen bg-[#0f3442] text-white font-sans selection:bg-[#4dd0e1]/30">
      {/* 네비게이션 */}
      <nav className="border-b border-[#4dd0e1]/30 bg-[#0f3442]/85 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="트랙터스 로고"
              className="h-12 w-12 aspect-square object-cover rounded-full border border-[#4dd0e1]/60 shadow-lg shadow-[#08182a]/40"
            />
            <span className="text-xl font-bold text-white">트랙터스</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-400">
            <a href="#services" className="hover:text-teal-300 transition-colors">주요 서비스</a>
            <a href="#shop" className="hover:text-teal-300 transition-colors">부품 쇼핑몰</a>
            <a href="#location" className="hover:text-teal-300 transition-colors">오시는 길</a>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#2a7a94] hover:bg-teal-500 hover:-translate-y-1 text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-lg shadow-[#08182a]/40 transition-all duration-300 active:scale-95"
          >
            지금 예약하기
          </button>
        </div>
      </nav>

      {/* 히어로 섹션 */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#4dd0e1]/20 via-transparent to-transparent" />
          <div className="absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-[#4dd0e1]/10 blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-teal-400/15 blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#2a7a94]/25 border border-[#4dd0e1]/40 px-4 py-1.5 rounded-full text-teal-100 text-xs font-bold mb-6">
              <ShieldCheck size={14} /> 대한민국 No.1 농기계 파트너
            </div>
            <h1 className="text-6xl md:text-8xl font-black leading-[1.1] mb-8">
              농업의 미래를 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-[#4dd0e1]">함께하는 정비</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
              정밀 진단부터 긴급 출동까지, 트랙터스만의 토탈 케어 솔루션으로 농기계의 가치를 지켜드립니다.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-[#2a7a94] text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-teal-500 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-[#08182a]/40"
              >
                지금 예약하기 <ChevronRight size={20} />
              </button>
              <a
                href="tel:010-0000-0000"
                className="bg-[#114153]/80 border border-[#4dd0e1]/40 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-[#165064] hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-[#08182a]/30"
              >
                <Phone size={20} className="text-[#4dd0e1]" /> 상담 전화하기
              </a>
            </div>
          </div>
          <div className="relative group">
             <div className="absolute -inset-1 bg-gradient-to-r from-[#2a7a94] to-[#4dd0e1] rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
             <div className="relative rounded-3xl overflow-hidden shadow-2xl">
               <img src="https://images.unsplash.com/photo-1593182440296-8b2c3e2a2953?q=80&w=2069" className="w-full h-full min-h-[440px] object-cover" alt="트랙터 현장 작업" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#071521]/80 via-[#0f3442]/20 to-transparent" />
               <p className="absolute bottom-8 left-8 right-8 text-2xl md:text-3xl font-bold tracking-tight text-white">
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
            <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tight">주요 서비스</h2>
            <p className="text-slate-400">트랙터스의 전문성과 신뢰를 담은 핵심 서비스를 만나보세요.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#114153]/70 p-7 rounded-3xl border border-[#4dd0e1]/30 space-y-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-[#08182a]/30">
              <div className="w-12 h-12 bg-[#2a7a94]/25 rounded-2xl flex items-center justify-center text-[#4dd0e1]">
                <Wrench size={24} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">농기계 수리</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  전문 정비사의 신속하고 정확한 진단 및 수리 서비스
                </p>
              </div>
            </div>

            <div className="bg-[#114153]/70 p-7 rounded-3xl border border-[#4dd0e1]/30 space-y-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-[#08182a]/30">
              <div className="w-12 h-12 bg-[#2a7a94]/25 rounded-2xl flex items-center justify-center text-[#4dd0e1]">
                <ShoppingCart size={24} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">부품 판매</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  정품 부품 및 고품질 호환 부품 전 기종 상시 보유
                </p>
              </div>
            </div>

            <div className="bg-[#114153]/70 p-7 rounded-3xl border border-[#4dd0e1]/30 space-y-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-[#08182a]/30">
              <div className="w-12 h-12 bg-[#2a7a94]/25 rounded-2xl flex items-center justify-center text-[#4dd0e1]">
                <Tractor size={24} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">중고농기계 판매</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  엄격한 검수를 거친 믿을 수 있는 중고 농기계 매물 정보
                </p>
              </div>
            </div>

            <div className="bg-[#114153]/70 p-7 rounded-3xl border border-[#4dd0e1]/30 space-y-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-[#08182a]/30">
              <div className="w-12 h-12 bg-[#2a7a94]/25 rounded-2xl flex items-center justify-center text-[#4dd0e1]">
                <Truck size={24} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">출장 서비스</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  밭, 논 어디든 찾아가는 현장 긴급 출동 서비스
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
            <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tight">인기 부품 쇼핑몰</h2>
            <p className="text-slate-400">현장에서 검증된 베스트 부품 5종을 빠르게 문의해보세요.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <article className="bg-[#114153]/70 p-5 rounded-3xl border border-[#4dd0e1]/30 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-[#08182a]/30">
              <img src="https://images.unsplash.com/photo-1635773054018-22c3884c08bb?q=80&w=400" alt="엔진오일 필터" className="w-full aspect-video object-cover rounded-xl" />
              <div>
                <h3 className="font-bold text-xl mb-2">엔진오일 필터</h3>
                <p className="text-slate-400 text-sm leading-relaxed">고성능 트랙터 엔진 보호를 위한 필수 소모품</p>
              </div>
              <button onClick={() => openInquiryModal('부품 문의')} className="w-full bg-[#2a7a94] text-white font-bold py-3 rounded-xl hover:bg-teal-500 hover:-translate-y-1 transition-all duration-300">
                구매 문의
              </button>
            </article>

            <article className="bg-[#114153]/70 p-5 rounded-3xl border border-[#4dd0e1]/30 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-[#08182a]/30">
              <img src="https://images.unsplash.com/photo-1486006396113-ad7302ff172c?q=80&w=400" alt="에어클리너" className="w-full aspect-video object-cover rounded-xl" />
              <div>
                <h3 className="font-bold text-xl mb-2">에어클리너</h3>
                <p className="text-slate-400 text-sm leading-relaxed">거친 작업 환경에서도 깨끗한 공기 흡입</p>
              </div>
              <button onClick={() => openInquiryModal('부품 문의')} className="w-full bg-[#2a7a94] text-white font-bold py-3 rounded-xl hover:bg-teal-500 hover:-translate-y-1 transition-all duration-300">
                구매 문의
              </button>
            </article>

            <article className="bg-[#114153]/70 p-5 rounded-3xl border border-[#4dd0e1]/30 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-[#08182a]/30">
              <img src="https://images.unsplash.com/photo-1530268578403-df6e89da0d30?q=80&w=400" alt="작업기 회전날" className="w-full aspect-video object-cover rounded-xl" />
              <div>
                <h3 className="font-bold text-xl mb-2">작업기 회전날</h3>
                <p className="text-slate-400 text-sm leading-relaxed">마모가 빠른 로터리 및 예초기용 고강도 날</p>
              </div>
              <button onClick={() => openInquiryModal('부품 문의')} className="w-full bg-[#2a7a94] text-white font-bold py-3 rounded-xl hover:bg-teal-500 hover:-translate-y-1 transition-all duration-300">
                구매 문의
              </button>
            </article>

            <article className="bg-[#114153]/70 p-5 rounded-3xl border border-[#4dd0e1]/30 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-[#08182a]/30">
              <img src="https://images.unsplash.com/photo-1597435480000-8302f3709bf3?q=80&w=400" alt="유압유 20L" className="w-full aspect-video object-cover rounded-xl" />
              <div>
                <h3 className="font-bold text-xl mb-2">유압유 (20L)</h3>
                <p className="text-slate-400 text-sm leading-relaxed">부드러운 유압 작동을 위한 고품질 오일</p>
              </div>
              <button onClick={() => openInquiryModal('부품 문의')} className="w-full bg-[#2a7a94] text-white font-bold py-3 rounded-xl hover:bg-teal-500 hover:-translate-y-1 transition-all duration-300">
                구매 문의
              </button>
            </article>

            <article className="bg-[#114153]/70 p-5 rounded-3xl border border-[#4dd0e1]/30 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-[#08182a]/30">
              <img src="https://images.unsplash.com/photo-1513506494245-10da2499d794?q=80&w=400" alt="LED 작업등" className="w-full aspect-video object-cover rounded-xl" />
              <div>
                <h3 className="font-bold text-xl mb-2">LED 작업등</h3>
                <p className="text-slate-400 text-sm leading-relaxed">야간 작업 시 시야 확보를 위한 고휘도 램프</p>
              </div>
              <button onClick={() => openInquiryModal('부품 문의')} className="w-full bg-[#2a7a94] text-white font-bold py-3 rounded-xl hover:bg-teal-500 hover:-translate-y-1 transition-all duration-300">
                구매 문의
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 오시는 길 & 네이버 지도 섹션 */}
      <section id="location" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tight">오시는 길</h2>
            <p className="text-slate-400">트랙터스 정비 센터는 항상 열려있습니다.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#114153]/70 p-8 rounded-3xl border border-[#4dd0e1]/30 space-y-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-[#08182a]/30">
              <div className="w-12 h-12 bg-[#2a7a94]/25 rounded-2xl flex items-center justify-center text-[#4dd0e1]">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">위치 안내</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  강원 춘천시 신북읍 율문길 36
                </p>
              </div>
              <a 
                href="https://map.naver.com/v5/search/강원 춘천시 신북읍 율문길 36"
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#4dd0e1] font-bold text-sm hover:text-cyan-200 hover:-translate-y-1 transition-all duration-300"
              >
                네이버 지도로 보기 <ChevronRight size={16} />
              </a>
            </div>

            <div className="bg-[#114153]/70 p-8 rounded-3xl border border-[#4dd0e1]/30 space-y-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-[#08182a]/30">
              <div className="w-12 h-12 bg-[#2a7a94]/25 rounded-2xl flex items-center justify-center text-[#4dd0e1]">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">영업 시간</h3>
                <p className="text-slate-400 text-sm">평일: 09:00 - 18:00</p>
                <p className="text-slate-400 text-sm">토요일: 09:00 - 13:00</p>
                <p className="text-[#4dd0e1]/90 text-xs mt-2">* 일요일 및 공휴일 휴무</p>
              </div>
            </div>

            <div className="bg-[#114153]/70 p-8 rounded-3xl border border-[#4dd0e1]/30 space-y-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-xl hover:shadow-[#08182a]/30">
              <div className="w-12 h-12 bg-[#2a7a94]/25 rounded-2xl flex items-center justify-center text-[#4dd0e1]">
                <MessageSquare size={24} />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">고객 센터</h3>
                <p className="text-slate-400 text-sm">전화: 010-0000-0000</p>
                <p className="text-slate-400 text-sm">이메일: info@tractors.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 예약 모달 (동일) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#114153] border border-[#4dd0e1]/30 w-full max-w-md rounded-3xl p-8 relative shadow-2xl">
            <button onClick={resetModalState} className="absolute top-6 right-6 text-slate-400 hover:text-white hover:-translate-y-1 transition-all duration-300"><X size={24} /></button>
            {!inquiryType ? (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold mb-2">문의 유형 선택</h2>
                <p className="text-slate-300 text-sm mb-4">원하시는 유형을 선택하면 신청 폼으로 이동합니다.</p>
                <button onClick={() => setInquiryType('정비 예약')} className="w-full bg-[#2a7a94] text-white font-bold py-4 rounded-xl hover:bg-teal-500 hover:-translate-y-1 transition-all duration-300">정비 예약</button>
                <button onClick={() => setInquiryType('중고농기계 문의')} className="w-full bg-[#0f3442] border border-[#4dd0e1]/35 text-white font-bold py-4 rounded-xl hover:bg-[#134353] hover:-translate-y-1 transition-all duration-300">중고농기계 문의</button>
                <button onClick={() => setInquiryType('부품 문의')} className="w-full bg-[#0f3442] border border-[#4dd0e1]/35 text-white font-bold py-4 rounded-xl hover:bg-[#134353] hover:-translate-y-1 transition-all duration-300">부품 문의</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-2xl font-bold">{inquiryType}</h2>
                {inquiryType === '정비 예약' && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">수리 방식</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setRepairType('방문 수리')}
                        className={`py-3 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${repairType === '방문 수리' ? 'bg-[#2a7a94] border-[#4dd0e1]/60 text-white' : 'bg-[#0f3442] border-[#4dd0e1]/35 text-slate-200 hover:bg-[#134353]'}`}
                      >
                        방문 수리
                      </button>
                      <button
                        type="button"
                        onClick={() => setRepairType('출장 수리')}
                        className={`py-3 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${repairType === '출장 수리' ? 'bg-[#2a7a94] border-[#4dd0e1]/60 text-white' : 'bg-[#0f3442] border-[#4dd0e1]/35 text-slate-200 hover:bg-[#134353]'}`}
                      >
                        출장 수리
                      </button>
                    </div>
                  </div>
                )}
                <input required className="w-full bg-[#0f3442] border border-[#4dd0e1]/35 rounded-xl px-4 py-3 outline-none focus:border-teal-300" placeholder="성함" onChange={(e) => setFormData({...formData, name: e.target.value})} />
                <input required className="w-full bg-[#0f3442] border border-[#4dd0e1]/35 rounded-xl px-4 py-3 outline-none focus:border-teal-300" placeholder="연락처" onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">기종</label>
                  <input required className="w-full bg-[#0f3442] border border-[#4dd0e1]/35 rounded-xl px-4 py-3 outline-none focus:border-teal-300" placeholder="기종" onChange={(e) => setFormData({...formData, machine_type: e.target.value})} />
                </div>
                <textarea required className="w-full bg-[#0f3442] border border-[#4dd0e1]/35 rounded-xl px-4 py-3 h-24 outline-none focus:border-teal-300" placeholder="요청 내용" onChange={(e) => setFormData({...formData, description: e.target.value})} />
                <button disabled={loading} className="w-full bg-[#2a7a94] text-white font-bold py-4 rounded-xl hover:bg-teal-500 hover:-translate-y-1 transition-all duration-300">{loading ? '제출 중...' : '신청 완료'}</button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
