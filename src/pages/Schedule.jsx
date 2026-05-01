import React from 'react';

export default function Schedule() {
  return (
    <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-lg">
      {/* Header Section */}
      <div className="mb-lg space-y-md">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="font-h1 text-h1 text-on-surface">您的就诊</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">管理您的康复之旅日程。</p>
          </div>
        </div>
        {/* Primary Action */}
        <button className="w-full h-12 bg-primary hover:bg-primary-hover text-on-primary font-button text-button rounded-xl flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]">
          <span className="material-symbols-outlined">add_circle</span>预约就诊
        </button>
      </div>

      {/* Section: Upcoming */}
      <section className="mb-xl">
        <div className="flex items-center gap-2 mb-md">
          <span className="material-symbols-outlined text-primary">event_upcoming</span>
          <h2 className="font-h3 text-h3 text-on-surface">即将到来的预约</h2>
        </div>

        <div className="space-y-md">
          {/* Appointment Card 1 */}
          <div className="bg-surface rounded-xl p-md border border-border shadow-[0_4px_12px_rgba(31,42,46,0.08)] flex flex-col gap-md">
            <div className="flex justify-between items-start">
              <div className="space-y-xs">
                <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full font-caption text-caption">Physical Therapy</span>
                <h3 className="font-h2 text-h2 text-primary mt-1">Lower Back Assessment</h3>
              </div>
              <div className="bg-success/10 text-success px-3 py-1 rounded-full flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="font-label text-label">已确认</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-md py-md border-y border-surface-muted">
              <div className="flex items-center gap-3">
                <div className="bg-secondary-container p-2 rounded-lg">
                  <span className="material-symbols-outlined text-secondary">calendar_today</span>
                </div>
                <div>
                  <p className="font-caption text-caption text-on-surface-variant">管理您的康复之旅日程。</p>
                  <p className="font-body-md text-body-md font-bold">Oct 24, 2023</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-secondary-container p-2 rounded-lg">
                  <span className="material-symbols-outlined text-secondary">schedule</span>
                </div>
                <div>
                  <p className="font-caption text-caption text-on-surface-variant">管理您的康复之旅日程。</p>
                  <p className="font-body-md text-body-md font-bold">09:30 AM</p>
                </div>
              </div>
            </div>
            <div className="bg-surface-muted rounded-lg p-3 flex items-start gap-3">
              <span className="material-symbols-outlined text-warning">info</span>
              <div>
                <p className="font-label text-label text-warning">准备工作</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">管理您的康复之旅日程。</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 h-12 bg-secondary-container text-on-secondary-container font-button text-button rounded-lg hover:bg-slate-200 transition-colors">重新预约</button>
              <button className="px-4 h-12 border border-border text-on-surface-variant font-button rounded-lg hover:bg-surface-muted transition-colors">
                <span className="material-symbols-outlined">more_horiz</span>
              </button>
            </div>
          </div>

          {/* Appointment Card 2 */}
          <div className="bg-surface rounded-xl p-md border border-border shadow-[0_4px_12px_rgba(31,42,46,0.08)] flex flex-col gap-md opacity-90">
            <div className="flex justify-between items-start">
              <div className="space-y-xs">
                <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full font-caption text-caption">Specialist Visit</span>
                <h3 className="font-h2 text-h2 text-primary mt-1">神经科会诊</h3>
              </div>
              <div className="bg-info/10 text-info px-3 py-1 rounded-full flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">pending</span>
                <span className="font-label text-label">处理中</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-md py-md border-y border-surface-muted">
              <div className="flex items-center gap-3">
                <div className="bg-secondary-container p-2 rounded-lg">
                  <span className="material-symbols-outlined text-secondary">calendar_today</span>
                </div>
                <div>
                  <p className="font-caption text-caption text-on-surface-variant">管理您的康复之旅日程。</p>
                  <p className="font-body-md text-body-md font-bold">Nov 02, 2023</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-secondary-container p-2 rounded-lg">
                  <span className="material-symbols-outlined text-secondary">schedule</span>
                </div>
                <div>
                  <p className="font-caption text-caption text-on-surface-variant">管理您的康复之旅日程。</p>
                  <p className="font-body-md text-body-md font-bold">02:15 PM</p>
                </div>
              </div>
            </div>
            <div className="bg-surface-muted rounded-lg p-3 flex items-start gap-3">
              <span className="material-symbols-outlined text-warning">tips_and_updates</span>
              <div>
                <p className="font-label text-label text-warning">准备工作</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">管理您的康复之旅日程。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Past */}
      <section>
        <div className="flex items-center gap-2 mb-md">
          <span className="material-symbols-outlined text-secondary">history</span>
          <h2 className="font-h3 text-h3 text-on-surface">过往就诊</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          {/* Past Visit Card */}
          <div className="bg-surface-container-low rounded-xl p-md border border-border flex flex-col gap-sm">
            <div className="flex justify-between items-center">
              <span className="font-caption text-caption text-on-surface-variant">Oct 12, 2023</span>
              <span className="bg-success/10 text-success text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">已完成</span>
            </div>
            <h4 className="font-h3 text-h3 text-primary">初步接纳</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">管理您的康复之旅日程。</p>
            <button className="mt-2 text-primary font-label text-label flex items-center gap-1 hover:underline">
              查看就诊摘要<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>

          {/* Past Visit Card */}
          <div className="bg-surface-container-low rounded-xl p-md border border-border flex flex-col gap-sm">
            <div className="flex justify-between items-center">
              <span className="font-caption text-caption text-on-surface-variant">Sep 28, 2023</span>
              <span className="bg-success/10 text-success text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">已完成</span>
            </div>
            <h4 className="font-h3 text-h3 text-primary">健康检查</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">管理您的康复之旅日程。</p>
            <button className="mt-2 text-primary font-label text-label flex items-center gap-1 hover:underline">
              查看就诊摘要<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
