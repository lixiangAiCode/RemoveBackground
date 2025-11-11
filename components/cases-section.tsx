"use client"

export default function CasesSection() {
  const cases = [
    {
      title: "电商产品图",
      description: "移除产品背景，清晰展示细节",
      image: "/white-shoe-on-transparent-background.jpg",
    },
    {
      title: "人物证件照",
      description: "专业背景移除，制作证件照",
      image: "/portrait-person-on-transparent-background.jpg",
    },
    {
      title: "产品摄影",
      description: "完美的产品展示效果",
      image: "/watch-product-on-transparent-background.jpg",
    },
    {
      title: "头像制作",
      description: "快速制作社交媒体头像",
      image: "/person-profile-on-transparent-background.jpg",
    },
  ]

  return (
    <section id="cases" className="w-full py-12 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">案例展示</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">看看我们已经帮助的客户</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cases.map((caseItem, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-lg border border-border hover:border-primary/50 transition-colors"
            >
              <div className="relative w-full aspect-square bg-muted/30 overflow-hidden">
                <div className="checkerboard absolute inset-0" />
                <img
                  src={caseItem.image || "/placeholder.svg"}
                  alt={caseItem.title}
                  className="relative w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-1">{caseItem.title}</h3>
                <p className="text-sm text-muted-foreground">{caseItem.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
