"use client"

import type React from "react"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"

interface UploadSectionProps {
  uploadedImage: string | null
  processedImage: string | null
  isProcessing: boolean
  onImageSelect: (imageData: string) => void
  onProcessImage: () => void
}

export default function UploadSection({
  uploadedImage,
  processedImage,
  isProcessing,
  onImageSelect,
  onProcessImage,
}: UploadSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragActive, setDragActive] = useState(false)

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith("image/")) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      onImageSelect(result)
    }
    reader.readAsDataURL(file)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const files = e.dataTransfer.files
    if (files && files[0]) {
      handleFileSelect(files[0])
    }
  }

  return (
    <section id="upload" className="w-full py-12 md:py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* 上传区域 */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">上传你的图片</h2>
              <p className="text-muted-foreground">支持 JPG、PNG、WebP 等常见格式</p>
            </div>

            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`relative border-2 border-dashed rounded-lg p-8 md:p-12 text-center transition-colors cursor-pointer ${
                dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                className="hidden"
              />

              {uploadedImage ? (
                <div className="space-y-4">
                  <div className="text-4xl">✓</div>
                  <p className="text-sm text-muted-foreground">已上传图片</p>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="text-sm text-primary hover:underline font-medium"
                  >
                    更换图片
                  </button>
                </div>
              ) : (
                <div onClick={() => fileInputRef.current?.click()} className="space-y-4">
                  <div className="text-5xl">📸</div>
                  <div>
                    <p className="text-base font-semibold text-foreground">点击或拖拽上传图片</p>
                    <p className="text-sm text-muted-foreground mt-1">或直接拖拽到此区域</p>
                  </div>
                </div>
              )}
            </div>

            {uploadedImage && (
              <Button
                onClick={onProcessImage}
                disabled={isProcessing}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 rounded-lg font-semibold"
              >
                {isProcessing ? (
                  <>
                    <span className="animate-spin mr-2">⟳</span>
                    处理中...
                  </>
                ) : (
                  "移除背景"
                )}
              </Button>
            )}
          </div>

          {/* 预览区域 */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">处理结果</h2>
              <p className="text-muted-foreground">背景已移除，支持下载PNG格式</p>
            </div>

            <div className="bg-muted/30 rounded-lg overflow-hidden border border-border">
              {processedImage ? (
                <div className="relative w-full aspect-video bg-white">
                  <div className="checkerboard absolute inset-0" />
                  <img
                    src={processedImage || "/placeholder.svg"}
                    alt="处理结果"
                    className="relative w-full h-full object-contain"
                  />
                </div>
              ) : (
                <div className="w-full aspect-video flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <div className="text-5xl text-muted-foreground">📷</div>
                    <p className="text-muted-foreground">
                      {uploadedImage ? '点击"移除背景"按钮处理' : "上传图片查看处理结果"}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {processedImage && (
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 h-12 rounded-lg bg-transparent"
                  onClick={() => {
                    const link = document.createElement("a")
                    link.href = processedImage
                    link.download = "removed-background.png"
                    link.click()
                  }}
                >
                  ⬇ 下载PNG
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 h-12 rounded-lg bg-transparent"
                  onClick={() => {
                    navigator.clipboard.writeText(processedImage)
                  }}
                >
                  📋 复制
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
