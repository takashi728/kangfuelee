import React from 'react';

export default function Profile() {
  return (
    <main className="max-w-3xl mx-auto w-full px-md md:px-lg py-lg space-y-lg flex-1">
      {/* User Profile Section */}
      <section className="bg-surface rounded-xl shadow-[0_2px_8px_rgba(31,42,46,0.04)] p-md flex items-center gap-md relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container rounded-bl-full opacity-50 -z-10 translate-x-8 -translate-y-8"></div>
        <div className="h-20 w-20 rounded-full bg-secondary-container overflow-hidden shrink-0 border-4 border-surface shadow-sm">
          <img
            alt="Profile Picture"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAE5j7amDNMltUAFTYkriFOMR-iAiODj3S-BIpWQqpJnuX28mZODBZ3GB_TyalqmEH6a2XalyIE6OTGJt_ab-azRUonbBExtp_ookSTDCXPhxI4-rHUtuprGvnSRBLl84sQey5Y065e6ivQHjbQcbZZQ-zT1ozN9QWe3ANbfxnn3_HC_3gQ9L7kjj2sfXAh0oKuicI5VzdNEcw5osYCc1HeTWpllROW-JU0NfnHzs9Gy74--tLd4k_FVrkoG8CBwxAoGU8wB0TNiQI"
          />
        </div>
        <div className="flex-1">
          <h2 className="font-h2 text-h2 text-on-surface mb-xs">张伟</h2>
          <div className="flex items-center gap-sm text-on-surface-variant font-body-sm">
            <span className="flex items-center gap-xs bg-surface-container-low px-2 py-1 rounded-md">
              <span className="material-symbols-outlined text-[16px]">cake</span> 45岁
            </span>
            <span className="flex items-center gap-xs bg-surface-container-low px-2 py-1 rounded-md">
              <span className="material-symbols-outlined text-[16px]">id_card</span> UID: 882931
            </span>
          </div>
        </div>
        <button aria-label="Edit Profile" className="h-12 w-12 flex items-center justify-center text-primary bg-primary-container rounded-full hover:bg-primary-fixed transition-colors">
          <span className="material-symbols-outlined">edit</span>
        </button>
      </section>

      {/* Recovery Status / Milestone */}
      <section className="bg-surface-muted rounded-xl p-md flex items-start gap-md border border-border">
        <div className="bg-success text-on-success h-10 w-10 rounded-full flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined">check_circle</span>
        </div>
        <div>
          <h3 className="font-label text-label text-on-surface mb-xs">康复阶段目标已达成</h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">干得好！您已完成本周的肩部活动度训练。下周我们将进入力量强化阶段。</p>
        </div>
      </section>

      {/* Account Management Bento Grid */}
      <section>
        <h3 className="font-h3 text-h3 text-on-surface mb-md">账户管理</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-sm">
          <button className="bg-surface p-md rounded-xl flex items-center gap-md hover:bg-surface-container-low transition-colors text-left border border-transparent hover:border-border group min-h-[48px] shadow-[0_2px_8px_rgba(31,42,46,0.02)]">
            <div className="h-10 w-10 bg-primary-container text-primary rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined">person_outline</span>
            </div>
            <div className="flex-1">
              <div className="font-label text-label text-on-surface">个人资料</div>
              <div className="font-caption text-caption text-on-surface-variant mt-xs">更新联系方式与紧急联系人</div>
            </div>
            <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">chevron_right</span>
          </button>

          <button className="bg-surface p-md rounded-xl flex items-center gap-md hover:bg-surface-container-low transition-colors text-left border border-transparent hover:border-border group min-h-[48px] shadow-[0_2px_8px_rgba(31,42,46,0.02)]">
            <div className="h-10 w-10 bg-secondary-container text-on-secondary-container rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined">shield_lock</span>
            </div>
            <div className="flex-1">
              <div className="font-label text-label text-on-surface">隐私设置</div>
              <div className="font-caption text-caption text-on-surface-variant mt-xs">管理数据共享与医疗记录访问权限</div>
            </div>
            <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">chevron_right</span>
          </button>

          <button className="bg-surface p-md rounded-xl flex items-center gap-md hover:bg-surface-container-low transition-colors text-left border border-transparent hover:border-border group min-h-[48px] shadow-[0_2px_8px_rgba(31,42,46,0.02)]">
            <div className="h-10 w-10 bg-surface-container-high text-on-surface-variant rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined">notifications</span>
            </div>
            <div className="flex-1">
              <div className="font-label text-label text-on-surface">通知提醒</div>
              <div className="font-caption text-caption text-on-surface-variant mt-xs">预约、用药与训练提醒</div>
            </div>
            <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">chevron_right</span>
          </button>

          <button className="bg-surface p-md rounded-xl flex items-center gap-md hover:bg-surface-container-low transition-colors text-left border border-transparent hover:border-border group min-h-[48px] shadow-[0_2px_8px_rgba(31,42,46,0.02)]">
            <div className="h-10 w-10 bg-[#ffdad6] text-[#93000a] rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined">security</span>
            </div>
            <div className="flex-1">
              <div className="font-label text-label text-on-surface">安全中心</div>
              <div className="font-caption text-caption text-on-surface-variant mt-xs">密码修改与设备管理</div>
            </div>
            <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">chevron_right</span>
          </button>
        </div>
      </section>

      {/* Other Locations */}
      <section>
        <div className="flex items-center justify-between mb-md">
          <h3 className="font-h3 text-h3 text-on-surface">机构网点</h3>
          <button className="text-primary font-label text-label hover:underline">查看全部</button>
        </div>
        <div className="flex flex-col gap-sm">
          <div className="bg-surface p-md rounded-xl border border-border flex flex-col md:flex-row gap-md items-start md:items-center">
            <div className="bg-surface-container-low h-16 w-16 rounded-lg flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-[32px]">location_city</span>
            </div>
            <div className="flex-1">
              <h4 className="font-label text-label text-on-surface">海港康复中心 - 城北分院</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs flex items-center gap-xs">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                市北区建设路 120 号
              </p>
            </div>
            <button className="bg-secondary-container text-on-secondary-container font-button text-button px-md py-sm rounded-lg h-[48px] hover:bg-secondary-fixed-dim transition-colors w-full md:w-auto">
              查看详情
            </button>
          </div>

          <div className="bg-surface p-md rounded-xl border border-border flex flex-col md:flex-row gap-md items-start md:items-center">
            <div className="bg-surface-container-low h-16 w-16 rounded-lg flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-[32px]">business</span>
            </div>
            <div className="flex-1">
              <h4 className="font-label text-label text-on-surface">海港康复中心 - 滨海分院</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs flex items-center gap-xs">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                滨海新区海景大道 88 号
              </p>
            </div>
            <button className="bg-secondary-container text-on-secondary-container font-button text-button px-md py-sm rounded-lg h-[48px] hover:bg-secondary-fixed-dim transition-colors w-full md:w-auto">
              查看详情
            </button>
          </div>
        </div>
      </section>

      <div className="pt-lg flex justify-center">
        <button className="text-error font-button text-button hover:bg-error-container/50 px-lg py-sm rounded-lg h-[48px] transition-colors">
          退出登录
        </button>
      </div>
    </main>
  );
}
