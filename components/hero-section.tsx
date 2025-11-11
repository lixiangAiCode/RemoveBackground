"use client"

export default function HeroSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-background via-background to-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance">
            免费在线移除图片背景
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            使用先进的AI技术，一键移除图片背景，让背景变透明。无需任何设计经验，几秒钟即可完成。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="#upload"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold text-base bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              立即开始
            </a>
            <a
              href="#cases"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold text-base border border-border text-foreground hover:bg-muted/50 transition-colors"
            >
              查看案例
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
