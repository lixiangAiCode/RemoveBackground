"use client"

import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
              ✂
            </div>
            <span className="font-bold text-xl text-foreground">智能背景移除</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              功能
            </a>
            <a href="#cases" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              案例
            </a>
            <a href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              常见问题
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              定价
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              登录
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              注册
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
