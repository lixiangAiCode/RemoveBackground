"use client"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                ✂
              </div>
              <span className="font-bold text-lg">智能背景移除</span>
            </div>
            <p className="text-sm text-muted-foreground">使用AI技术一键移除图片背景</p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">产品</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  背景移除
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  功能介绍
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  定价
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">资源</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  教程
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  博客
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  API文档
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">关于</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  关于我们
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  联系方式
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  隐私政策
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">© {currentYear} 智能背景移除。版权所有。</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Twitter
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                GitHub
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Discord
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
