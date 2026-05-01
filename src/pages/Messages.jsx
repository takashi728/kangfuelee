import React from 'react';

export default function Messages() {
  return (
    <main className="max-w-5xl mx-auto px-md py-lg flex-1 w-full">
      {/* Message Header & Action */}
      <section className="flex flex-col md:flex-row md:items-center justify-between mb-lg gap-md">
        <div>
          <h2 className="font-h2 text-h2 text-on-surface">安全消息</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">在私人、加密的空间与您的护理团队协作。</p>
        </div>
        <button className="flex items-center justify-center gap-sm bg-primary text-on-primary px-lg py-md rounded-xl font-button text-button h-[48px] shadow-sm hover:bg-primary-hover transition-colors">
          <span className="material-symbols-outlined">edit</span> 新建消息
        </button>
      </section>

      {/* Privacy Notice */}
      <div className="bg-primary-container/30 border border-primary-container rounded-xl p-md mb-lg flex items-start gap-md">
        <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
        <div className="font-body-sm text-body-sm text-on-primary-container">
          <strong>隐私保证:</strong> 您的对话是端到端加密的。我们使用中性的通知语言来保护您在锁屏界面上的健康隐私。
        </div>
      </div>

      {/* Conversation List */}
      <div className="grid grid-cols-1 gap-md">
        {/* Conversation Card: Unread */}
        <div className="group cursor-pointer bg-white border border-border rounded-xl p-md flex items-center gap-md hover:border-primary transition-all shadow-[0_2px_8px_rgba(31,42,46,0.04)] relative">
          <div className="absolute top-md right-md flex flex-col items-end gap-xs">
            <span className="font-caption text-caption text-on-surface-variant">2:15 PM</span>
            <span className="bg-primary text-on-primary px-xs py-0.5 rounded-full font-caption text-[10px] uppercase tracking-wider">New message received</span>
          </div>
          <div className="relative">
            <div className="w-14 h-14 rounded-full overflow-hidden bg-primary-container flex items-center justify-center border-2 border-white shadow-sm">
              <img
                alt="Sarah Jenkins, PT"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCXKEZ9jNrRBCxCzuclM3_q02U1ym22_Xnhv-jf9reS-Vq0xVgNswWfHj7CmsM1Q7j6o4kFRKdToMEa50myG-NHQdOnQvlt0aEwbVrq_NumF40D_tQu5LWchYSh9P9yx7fEonfyrXjGUrbLF1ou_8sqKTIM4RBj1UwoCNTSv60CGUjQp75QW4nbdanYFeWfmvuwJvKLK5kTrLdiSml0BMMdTiUG3Dx-ZA8GfwvczZIXDAAfmCnbx-ouyIATRFUdmNhznsJZFkNat0"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-success border-2 border-white rounded-full"></div>
          </div>
          <div className="flex-1 pr-24">
            <h3 className="font-h3 text-body-lg text-on-surface">Sarah Jenkins, PT</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant font-bold">关于您最近的膝盖活动度练习...</p>
            <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-1 mt-1">你好！我查看了您发送的进度图片。让我们调整一下...</p>
          </div>
        </div>

        {/* Conversation Card: Read */}
        <div className="group cursor-pointer bg-white border border-border rounded-xl p-md flex items-center gap-md hover:border-primary transition-all shadow-[0_2px_8px_rgba(31,42,46,0.04)]">
          <div className="flex flex-col items-end gap-xs ml-auto order-last self-start">
            <span className="font-caption text-caption text-on-surface-variant">昨天</span>
          </div>
          <div className="relative">
            <div className="w-14 h-14 rounded-full overflow-hidden bg-primary-container flex items-center justify-center border-2 border-white shadow-sm">
              <img
                alt="Dr. Aris"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqMdb8ceL5nrNeEzi_KRCuemQU-aQVu4t7-9XHCSqjg1SnmItHXwqwui1KCa-6NChg4iBzzF-sM9teh87-zavJauTc3H1NO1eC6kHCgmLfV_qkiq0xBcnPjYTGgH3tfxE_itk8ET7t23OcEwTyulEYaSnxJk8Rg8XQdFWNqsGxiL6mNhbxqPsdQBwWWa2o1JBFXX6hpm3ZEulX-Y_acPiKAUBwHiW4S_cFDYdo9uD-se50V6nmYJ7zVkG_0v-PGpZQh6w9DXGMp2k"
              />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="font-h3 text-body-lg text-on-surface">Dr. Aris</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">今天会议的工作做得很好。扫描结果看起来很有希望。</p>
            <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-xs mt-1">
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant">done_all</span> 周二见，进行随访。
            </p>
          </div>
        </div>

        {/* Conversation Card: Support Team (Group) */}
        <div className="group cursor-pointer bg-white border border-border rounded-xl p-md flex items-center gap-md hover:border-primary transition-all shadow-[0_2px_8px_rgba(31,42,46,0.04)]">
          <div className="flex flex-col items-end gap-xs ml-auto order-last self-start">
            <span className="font-caption text-caption text-on-surface-variant">Oct 12</span>
          </div>
          <div className="relative w-14 h-14">
            <div className="absolute top-0 left-0 w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm z-10">
              <div className="bg-secondary-fixed w-full h-full flex items-center justify-center">
                <span className="material-symbols-outlined text-on-secondary-fixed-variant">apartment</span>
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
              <div className="bg-primary-container w-full h-full flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">support_agent</span>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <h3 className="font-h3 text-body-lg text-on-surface">机构账单部门</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">您10月份就诊的对账单现已可用。</p>
          </div>
        </div>
      </div>

      {/* Encouragement Milestone */}
      <section className="mt-2xl">
        <div className="bg-surface-muted border border-border rounded-xl p-lg text-center">
          <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-md">
            <span className="material-symbols-outlined text-success">forum</span>
          </div>
          <h3 className="font-h3 text-h3 text-on-surface">需要快速解答？</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mt-sm mb-lg max-w-md mx-auto">查看我们护理团队通常的响应时间以及关于康复的常见问题。</p>
          <div className="flex flex-col sm:flex-row gap-md justify-center">
            <button className="font-button text-button text-primary bg-primary-container px-lg py-md rounded-xl h-[48px] hover:bg-primary-fixed transition-colors">浏览帮助主题</button>
            <button className="font-button text-button text-on-secondary bg-secondary px-lg py-md rounded-xl h-[48px] hover:bg-on-secondary-fixed-variant transition-colors">团队日程</button>
          </div>
        </div>
      </section>
    </main>
  );
}
