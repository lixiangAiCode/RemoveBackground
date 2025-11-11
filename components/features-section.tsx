"use client"

export default function FeaturesSection() {
  const features = [
    {
      icon: "⚡",
      title: "100% 自动化",
      description: "无需手动标记或选择工具，AI 自动检测主体物体并移除背景",
    },
    {
      icon: "✨",
      title: "高质量输出",
      description: "保留图片细节，保持高分辨率，完全透明背景",
    },
    {
      icon: "🎯",
      title: "精确边界",
      description: "智能识别复杂边界，毛发、半透明物体等细节处理完美",
    },
    {
      icon: "⚙",
      title: "批量处理",
      description: "一次上传多张图片，快速批量移除背景",
    },
    {
      icon: "🔒",
      title: "隐私安全",
      description: "图片在本地处理，不上传服务器，完全隐私保护",
    },
    {
      icon: "📱",
      title: "全平台支持",
      description: "支持电脑、平板、手机等各种设备使用",
    },
  ]

  return (
    <section id="features" className="w-full py-12 md:py-24 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            为什么选择我们
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">领先的AI技术，为您提供最佳的图片处理体验</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 md:p-8 rounded-lg border border-border bg-card hover:border-primary/50 transition-colors"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
