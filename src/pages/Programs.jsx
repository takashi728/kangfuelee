import React from 'react';

export default function Programs() {
  return (
    <main className="px-4 py-6 max-w-screen-xl mx-auto flex-1">
      {/* Page Header */}
      <div className="mb-lg">
        <h2 className="font-h1 text-h1 text-primary mb-xs">康复项目</h2>
        <p className="font-body-md text-body-md text-secondary">探索为您的康复之旅量身定制的专业护理和健康计划。</p>
      </div>

      {/* Bento Grid Layout for Programs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
        {/* Hydrotherapy Card (Featured Large) */}
        <div className="lg:col-span-2 group relative overflow-hidden rounded-xl bg-surface shadow-sm border border-border">
          <div className="h-64 w-full relative">
            <img
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              alt="水疗"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHE-P9b6q6CV4LNUqUGAvA83bc5xZY7jsIpMxT4hjMv5aIHyUjZD1Gt8hRzsQkJSzzeg_Ly1__HiocKd_MfoMlvehyLiXDO3zA_3DB1XXZaOfpsouLsogQojTtqwJAUdisZna1tbW9Uo80hQfv4zYHhOO3ZfzRADJJNH4cf0naaYVQZKIgPfogrw86XjJ7nxMmT4VEHDaWd6pUZRjXzjMgDvoZaQr466nEt0Fg4T3-LD-NM8l4GJEDVjNEGPP5P1mYvmvKRKZh2BE"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4">
              <span className="bg-primary text-on-primary font-caption text-caption px-3 py-1 rounded-full mb-2 inline-block">最受欢迎</span>
              <h3 className="font-h2 text-h2 text-white">水疗</h3>
            </div>
          </div>
          <div className="p-md bg-surface-muted border-t border-border">
            <p className="font-body-md text-body-md text-on-surface-variant mb-md leading-relaxed">
              利用水的治疗特性，在我们先进的温控水上中心改善活动能力、力量和疼痛管理。
            </p>
            <button className="w-full h-[48px] bg-tertiary text-on-tertiary font-button text-button rounded-lg flex items-center justify-center gap-2 hover:bg-tertiary-container transition-colors active:scale-95 duration-150">
              探索项目 <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Occupational Therapy Card */}
        <div className="flex flex-col rounded-xl bg-surface shadow-sm border border-border">
          <div className="h-48 w-full overflow-hidden rounded-t-xl">
            <img
              className="w-full h-full object-cover"
              alt="职能治疗"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDMadd4aaR7TPPOBJz1igAkb2V9PkE1aII3ogrytglBE-XEeGb5MppzMh4hTus82qpmdLpe4U-FRUceJmp6kUwIELQNuQtffytuDDjWFHlGEGXBvTJk8ATRlymELfqy0_rs0reyaCLfeKZSxiEyYMXtS3UvaRHD5UBWu3c8DFSb9Z8yRVYsOSVdW7ke9IS4x36ukT_Nm2C0AqauKvXiiCdBRjeaOEVS2tVjirHV7Pb99kFr8bkfYgjQ7tTM1iZwFQQg0_fFGztgmU"
            />
          </div>
          <div className="p-md flex flex-col flex-grow">
            <h3 className="font-h3 text-h3 text-primary mb-xs">职能治疗</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-lg flex-grow">
              通过为您独特的家庭环境量身定制的日常活动策略和专业设备培训，重新获得独立。
            </p>
            <button className="w-full h-[48px] bg-tertiary text-on-tertiary font-button text-button rounded-lg hover:bg-tertiary-container transition-colors active:scale-95 duration-150">探索</button>
          </div>
        </div>

        {/* Community Wellness Card */}
        <div className="flex flex-col rounded-xl bg-surface shadow-sm border border-border">
          <div className="h-48 w-full overflow-hidden rounded-t-xl">
            <img
              className="w-full h-full object-cover"
              alt="社区健康"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCui9UkVpFXusQHp0pQ5XmtA4-FgaKoqPAi0zyLfG9II3gVMV05qDlvLCNn9MMbrnCWORyTSgYhy6KhegdUvRZNYETbDYbpxV9ZFP9ld-OoED8-W-28kyYWkL3zIqvSWWMLUYvmsM3YT70O-Q_0m2yIaQeSy9OkdMlU1iYGJy1okNl877BAknH5foxVWKVcKieOBhTEZVydBlWYV-GhPY7pUZdiURbWLJW_NLlmsPADbxAheVaYGPbUtOnrzgmwcU_NQrzsKvF_e7c"
            />
          </div>
          <div className="p-md flex flex-col flex-grow">
            <h3 className="font-h3 text-h3 text-primary mb-xs">社区健康</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-lg flex-grow">
              在康复期间加入同伴支持小组和教育研讨会，重点关注整体健康、营养和心理韧性。
            </p>
            <button className="w-full h-[48px] bg-tertiary text-on-tertiary font-button text-button rounded-lg hover:bg-tertiary-container transition-colors active:scale-95 duration-150">探索</button>
          </div>
        </div>

        {/* Speech & Language Card */}
        <div className="flex flex-col rounded-xl bg-surface shadow-sm border border-border">
          <div className="h-48 w-full overflow-hidden rounded-t-xl">
            <img
              className="w-full h-full object-cover"
              alt="言语治疗"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMgUb9mQZ6EMjQGcsNh5S7AQ2iH_h750NhwDfBs5S_lRqsG4JZUW9Su6HGjOKUXTSPmdSiYjpdLE7aJ2TNDJzXYzF6p3KztIgcsIz7fKIE1iSZ_4b0vU0J4hBy6eQqUKjuRqycuSkAHqCzdlGBKtdKTWvgg9zrDIQM_xzciSG5cKmj-zz_oKZ7A01pXusm5FBlqM3dydAEzlt5DjNGcJJeqTo1KTcxyt_neprbQtC-IzvcMBoQz9LiX09Mtm-Qm1ygq9AIE4VtEBc"
            />
          </div>
          <div className="p-md flex flex-col flex-grow">
            <h3 className="font-h3 text-h3 text-primary mb-xs">言语治疗</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-lg flex-grow">
              使用最新的诊断工具和治疗技术，为沟通障碍和吞咽困难提供专业指导。
            </p>
            <button className="w-full h-[48px] bg-tertiary text-on-tertiary font-button text-button rounded-lg hover:bg-tertiary-container transition-colors active:scale-95 duration-150">探索</button>
          </div>
        </div>

        {/* Outpatient Care Card */}
        <div className="flex flex-col rounded-xl bg-surface shadow-sm border border-border">
          <div className="h-48 w-full overflow-hidden rounded-t-xl">
            <img
              className="w-full h-full object-cover"
              alt="门诊服务"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAE48he0MBz4lRdClr-DJ61qCb7uzUznVnNG8qymp0G9Rmubrq3e1prmqDMAmjeStL9j4P3um5lYLSGdAL72OmpuyX8jR-fgHj3bRottcxhuhC7IqQ0XQYurS3GrIk3qY1FXd8M6H5E_4VlIlRM75pM26IPDNL8yhSuOX_jbWC88kHJPTdozVunIxa6G_Zq7Pz3C-jKGmzfaizEM-Y_pA_aNOOgwrTo6cg4Ixef98nDkWWy0y8jwkBIn6tPsr7aLG2wDtj4DgsEH_g"
            />
          </div>
          <div className="p-md flex flex-col flex-grow">
            <h3 className="font-h3 text-h3 text-primary mb-xs">门诊服务</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-lg flex-grow">
              为居住在家中但每周需要多次密集多学科治疗的患者提供灵活的临床支持。
            </p>
            <button className="w-full h-[48px] bg-tertiary text-on-tertiary font-button text-button rounded-lg hover:bg-tertiary-container transition-colors active:scale-95 duration-150">探索</button>
          </div>
        </div>
      </div>

      {/* Support Info Section */}
      <div className="mt-xl p-lg rounded-xl bg-primary-container border border-primary/10 flex flex-col md:flex-row items-center gap-md">
        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
          <span className="material-symbols-outlined" data-icon="help_outline">help_outline</span>
        </div>
        <div className="flex-grow">
          <h4 className="font-h3 text-h3 text-on-primary-container">不确定哪个项目适合您？</h4>
          <p className="font-body-md text-body-md text-on-primary-container/80">我们的护理协调员可以帮助您了解选项并找到适合您康复计划的项目。</p>
        </div>
        <button className="h-[48px] px-lg bg-primary text-on-primary font-button text-button rounded-lg hover:bg-primary-hover whitespace-nowrap">与我们联系</button>
      </div>
    </main>
  );
}
