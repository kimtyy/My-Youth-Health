import React, { useState } from 'react';
import { Heart, Droplets, Footprints, CheckCircle2, AlertCircle, Plus, Settings, Bell, Calendar, Coffee, TrendingUp } from 'lucide-react';

export default function App() {
  const [waterCount, setWaterCount] = useState(0);
  const [steps, setSteps] = useState(4280);
  const [meds, setMeds] = useState([
    { id: 1, name: '아침 혈압약', time: '오전 08:00', taken: true, category: '일반' },
    { id: 2, name: '식후 영양제', time: '오후 01:00', taken: false, category: '일반' },
    { id: 3, name: '취해바라 (숙취해소)', time: '오후 07:00', taken: false, category: '스페셜' },
  ]);

  const toggleMed = (id) => {
    setMeds(meds.map(m => m.id === id ? { ...m, taken: !m.taken } : m));
  };

  const addWater = () => {
    if (waterCount < 8) setWaterCount(prev => prev + 1);
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 max-w-2xl mx-auto shadow-2xl overflow-hidden font-sans border-x border-slate-200">
      <header className="bg-gradient-to-br from-rose-500 to-orange-400 p-8 md:p-12 text-white rounded-b-[4rem] shadow-xl relative overflow-hidden text-center md:text-left">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-black leading-tight">사장님,<br />오늘도 청춘입니다!</h1>
          <p className="mt-4 text-rose-100 text-xl font-bold">2025년 12월 26일</p>
          <div className="mt-12 bg-white/10 backdrop-blur-xl rounded-[2.5rem] p-8 flex justify-around border border-white/30 shadow-inner">
            <div className="text-center">
              <Heart className="size-8 text-white mx-auto mb-2" />
              <p className="text-sm opacity-70 font-bold uppercase">컨디션</p>
              <p className="text-2xl font-black">최상</p>
            </div>
            <div className="w-px bg-white/20 h-12 self-center"></div>
            <div className="text-center">
              <Footprints className="size-8 text-white mx-auto mb-2" />
              <p className="text-sm opacity-70 font-bold uppercase">걸음수</p>
              <p className="text-2xl font-black">{steps.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-8 space-y-12 pb-32">
        <section>
          <h2 className="text-3xl font-black text-slate-800 flex items-center mb-8">
            <Bell className="mr-3 text-rose-500" size={32} /> 오늘 챙길 약
          </h2>
          <div className="space-y-5">
            {meds.map(med => (
              <div 
                key={med.id}
                onClick={() => toggleMed(med.id)}
                className={`p-7 rounded-[3rem] border-2 transition-all cursor-pointer flex justify-between items-center shadow-sm active:scale-[0.98] ${
                  med.taken ? 'bg-emerald-50 border-emerald-200' : med.category === '스페셜' ? 'bg-amber-50 border-amber-400 border-dashed animate-pulse' : 'bg-white border-slate-100'
                }`}
              >
                <div className="flex items-center">
                  <div className={`p-5 rounded-2xl mr-6 ${med.taken ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    {med.taken ? <CheckCircle2 className="size-8" /> : <Coffee className="size-8" />}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-800">{med.name}</h3>
                    <p className="text-lg font-bold text-slate-400">{med.time}</p>
                  </div>
                </div>
                {!med.taken && <AlertCircle className={`size-8 ${med.category === '스페셜' ? 'text-amber-500' : 'text-rose-400'}`} />}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-blue-600 rounded-[3.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10 flex justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl font-black flex items-center"><Droplets className="mr-3" size={32} /> 수분 충전</h2>
              <p className="opacity-90 mt-2 font-bold text-xl">{waterCount} / 8 잔 완료</p>
            </div>
            <button onClick={addWater} className="bg-white text-blue-600 p-6 rounded-full shadow-2xl active:scale-90 transition-transform">
              <Plus size={40} strokeWidth={4} />
            </button>
          </div>
          <div className="grid grid-cols-8 gap-3">
            {[...Array(8)].map((_, i) => (
              <div key={i} className={`h-16 rounded-2xl ${i < waterCount ? 'bg-blue-200' : 'bg-blue-500/50'}`} />
            ))}
          </div>
        </section>
      </main>

      <nav className="bg-white border-t border-slate-100 px-12 py-8 flex justify-around items-center rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col items-center text-rose-500 scale-125">
          <Heart size={32} fill="currentColor" />
          <span className="text-[10px] font-black mt-1 uppercase">건강비서</span>
        </div>
        <div className="flex flex-col items-center text-slate-300">
          <Calendar size={32} />
          <span className="text-[10px] font-black mt-1 uppercase">기록</span>
        </div>
      </nav>
    </div>
  );
}