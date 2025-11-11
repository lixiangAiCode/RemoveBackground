"use client"

import { useState } from "react"

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "这个工具完全免费吗？",
      answer:
        "是的，我们提供免费的图片背景移除服务。每个用户每月可以免费处理多张图片。高级用户可以选择升级获得更多功能。",
    },
    {
      question: "支持哪些图片格式？",
      answer: "我们支持 JPG、PNG、WebP、BMP 等常见的图片格式。建议上传分辨率至少为 200x200 像素的图片以获得最佳效果。",
    },
    {
      question: "处理需要多长时间？",
      answer: "通常情况下，背景移除处理只需要 1-3 秒。处理时间取决于图片大小和复杂度。",
    },
    {
      question: "图片会被保存吗？",
      answer: "我们不会保存任何用户上传的图片。所有图片都在本地处理或在短时间内自动删除，确保您的隐私安全。",
    },
    {
      question: "怎样处理复杂的边界？",
      answer: "我们的 AI 模型经过训练，可以处理毛发、透明物体等复杂边界。对于特别复杂的情况，您也可以手动微调结果。",
    },
    {
      question: "支持批量处理吗？",
      answer: "是的，高级用户可以批量上传多张图片，系统会自动处理每一张。这样可以大大提高工作效率。",
    },
  ]

  return (
    <section id="faq" className="w-full py-12 md:py-24 bg-muted/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">常见问题</h2>
          <p className="text-lg text-muted-foreground">快速了解常见问题和解答</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-border rounded-lg overflow-hidden bg-card transition-all">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
              >
                <h3 className="font-semibold text-foreground pr-4">{faq.question}</h3>
                <div
                  className={`flex-shrink-0 text-primary transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </div>
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 border-t border-border bg-muted/30">
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
