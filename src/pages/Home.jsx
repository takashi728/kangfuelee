import React from 'react';

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-6 space-y-lg flex-1 w-full relative">
      {/* Greeting Section */}
      <section className="space-y-xs">
        <p className="font-label text-secondary uppercase tracking-wider text-xs">欢迎回来</p>
        <h2 className="font-h1 text-h1 text-on-surface">早上好, Alex</h2>
      </section>

      {/* Main Bento Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
        {/* Hero Appointment Card */}
        <div className="md:col-span-8">
          <div className="bg-white rounded-xl shadow-[0_4px_20px_rgba(31,42,46,0.08)] border border-border p-lg overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container opacity-20 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-md">
                <span className="bg-success/10 text-success px-3 py-1 rounded-full font-label text-caption">今天, 下午 2:00</span>
              </div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
                <div>
                  <h3 className="font-h2 text-h2 text-primary mb-xs">物理治疗</h3>
                  <div className="flex items-center gap-2 text-on-surface-variant font-body-md">
                    <span className="material-symbols-outlined text-primary" data-icon="calendar_today">calendar_today</span>
                    <span>今天, 下午 2:00</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-on-surface-variant font-body-md">
                    <span className="material-symbols-outlined text-primary" data-icon="location_on">location_on</span>
                    <span>主楼, 402室</span>
                  </div>
                </div>
                <button className="bg-primary hover:bg-primary-hover text-on-primary font-button px-lg py-md rounded-lg flex items-center justify-center gap-2 transition-all min-h-[48px] w-full md:w-auto">
                  <span className="material-symbols-outlined" data-icon="directions">directions</span>获取路线
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Checklist Card */}
        <div className="md:col-span-4">
          <div className="bg-white rounded-xl border border-border p-lg flex flex-col h-full">
            <div className="flex items-center justify-between mb-md">
              <h3 className="font-h3 text-h3 text-on-surface">今日进度</h3>
              <span className="font-label text-success text-body-md">今天, 下午 2:00</span>
            </div>

            {/* Circular Progress Visual */}
            <div className="flex justify-center mb-lg">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className="text-surface-muted" cx="48" cy="48" fill="transparent" r="42" stroke="currentColor" strokeWidth="8"></circle>
                  <circle className="text-success transition-all duration-1000" cx="48" cy="48" fill="transparent" r="42" stroke="currentColor" strokeDasharray="263.89" strokeDashoffset="131.94" strokeWidth="8"></circle>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center font-h2 text-on-surface">50%</div>
              </div>
            </div>

            <div className="space-y-sm">
              <div className="flex items-center gap-3 p-2 bg-surface-muted rounded-lg">
                <span className="material-symbols-outlined text-success" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="font-body-sm line-through text-on-surface-variant">晨间伸展</span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-surface-muted rounded-lg">
                <span className="material-symbols-outlined text-success" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="font-body-sm line-through text-on-surface-variant">早间服药</span>
              </div>
              <div className="flex items-center gap-3 p-2 border border-slate-100 rounded-lg">
                <span className="material-symbols-outlined text-slate-300">radio_button_unchecked</span>
                <span className="font-body-sm">膝盖屈伸 (10次)</span>
              </div>
              <div className="flex items-center gap-3 p-2 border border-slate-100 rounded-lg">
                <span className="material-symbols-outlined text-slate-300">radio_button_unchecked</span>
                <span className="font-body-sm">短距离散步 (15分钟)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Care Team Section */}
        <div className="md:col-span-12">
          <div className="flex items-center justify-between mb-md">
            <h3 className="font-h3 text-h3 text-on-surface">您的护理团队</h3>
            <button className="text-primary font-label text-body-sm hover:underline">查看全部</button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
            {/* Care Team Card 1 */}
            <div className="bg-primary-container/40 p-md rounded-xl flex flex-col items-center text-center group hover:bg-primary-container transition-colors cursor-pointer border border-primary-container/20">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-sm border-2 border-white">
                <img
                  alt="Dr. Sarah"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJcALiXCA8y_9jQjzxhSktEn85lGTgpZn_gHYvgs-C44kkhnfSn6o-LPK5KI3Eq-x-vVkDi-SAmeK8n8ceTuZ7_I2DoWknJT_8J6n0riXq4otFjDpCJFajSkKcMpHd2_4CSukcDZDdqzaw4mIw5WxUozw1jaWMH7osibJ_32KKEMZRhYjrXq-TavuwnnvjtE3a3sXqGjUS2JstPVPJfadNcxGNiGa4LY-egpdlZQ6n3oJyLzNnrZwdnYvYrT7C6akOkh4lC1EyqJA"
                />
              </div>
              <p className="font-label text-on-primary-container text-body-md">Dr. Sarah L.</p>
              <p className="font-caption text-on-primary-fixed-variant">Physical Therapist</p>
              <div className="mt-md flex gap-2">
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary shadow-sm"><span className="material-symbols-outlined text-sm">chat</span></span>
              </div>
            </div>

            {/* Care Team Card 2 */}
            <div className="bg-primary-container/40 p-md rounded-xl flex flex-col items-center text-center group hover:bg-primary-container transition-colors cursor-pointer border border-primary-container/20">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-sm border-2 border-white">
                <img
                  alt="Nurse Mark"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvQeqU3L6b_ojylvDvWgcfx2T2FX4aDIEmJ8TWLdCiidpN6WsCRAGAzxClD2AMY8hoSwYfuyKM6Q011GADndX9TgrqOUAMtYqmb2baVMTC9sbB8ObM3bdsfV2RfAoOMy2Xq_mDQBqnP1xNn-mO6xcZGTTpO0op4rEb2wVvDMkUs2vmCJH9uHARvO3Fpfkr2eeuGm0olRcycbKHTJ51EJk_UeXKSvq39_8KOqc4JSAOr6b97d64oarbpn6AhRQq3UCotbwBpTc66Bc"
                />
              </div>
              <p className="font-label text-on-primary-container text-body-md">Nurse Mark V.</p>
              <p className="font-caption text-on-primary-fixed-variant">个案经理</p>
              <div className="mt-md flex gap-2">
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary shadow-sm"><span className="material-symbols-outlined text-sm">chat</span></span>
              </div>
            </div>

            {/* Educational/Facility Prompt */}
            <div className="col-span-2 md:col-span-2 bg-tertiary-fixed text-on-tertiary-fixed p-lg rounded-xl flex items-center gap-md">
              <div className="bg-white/30 p-md rounded-lg">
                <span className="material-symbols-outlined text-3xl">school</span>
              </div>
              <div>
                <h4 className="font-h3 text-h3 mb-xs">康复建议</h4>
                <p className="font-body-sm opacity-90 mb-sm">学习5种在居家期间加速康复的方法。</p>
                <button className="font-button text-body-sm flex items-center gap-1 group">阅读更多 <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span></button>
              </div>
            </div>
          </div>
        </div>

        {/* Logistical Reminder Notice */}
        <div className="md:col-span-12">
          <div className="bg-white border-l-4 border-warning p-md rounded-r-xl shadow-sm flex items-start gap-md">
            <span className="material-symbols-outlined text-warning" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
            <div>
              <p className="font-label text-on-surface">后勤提醒</p>
              <p className="font-body-sm text-on-surface-variant">请记得携带您的医保卡和一双舒适的运动鞋参加今天的疗程。</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAB Contextual Rule */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center active:scale-95 transition-transform z-40 md:hidden">
        <span className="material-symbols-outlined text-2xl">add</span>
      </button>
    </main>
  );
}
