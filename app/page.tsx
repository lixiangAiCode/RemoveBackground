"use client"

import { useState } from "react"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import UploadSection from "@/components/upload-section"
import FeaturesSection from "@/components/features-section"
import CasesSection from "@/components/cases-section"
import FAQSection from "@/components/faq-section"
import Footer from "@/components/footer"

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [processedImage, setProcessedImage] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleImageSelect = (imageData: string) => {
    setUploadedImage(imageData)
    setProcessedImage(null)
  }

  const handleProcessImage = async () => {
    if (!uploadedImage) return

    setIsProcessing(true)
    try {
      // 这里可以集成真实的背景移除API
      // 目前使用一个演示的处理逻辑
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // 实际应用中应该调用背景移除服务
      // const response = await fetch('/api/remove-background', {
      //   method: 'POST',
      //   body: JSON.stringify({ image: uploadedImage })
      // })
      // const result = await response.json()
      // setProcessedImage(result.image)

      // 演示：直接使用原图（实际应该调用背景移除API）
      setProcessedImage(uploadedImage)
    } catch (error) {
      console.error("Error processing image:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <UploadSection
          uploadedImage={uploadedImage}
          processedImage={processedImage}
          isProcessing={isProcessing}
          onImageSelect={handleImageSelect}
          onProcessImage={handleProcessImage}
        />
        <FeaturesSection />
        <CasesSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  )
}
