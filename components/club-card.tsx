"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { FileText, Users, ExternalLink, ChevronLeft, ChevronRight, X } from "lucide-react"
import type { Club } from "@/lib/club-data"

function getSocialIcon(platform: string) {
  switch (platform.toLowerCase()) {
    case "instagram":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    case "facebook":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )
    case "youtube":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      )
    case "discord":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
        </svg>
      )
    case "line":
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
        </svg>
      )
    default:
      return <ExternalLink className="h-4 w-4" />
  }
}

interface ClubCardProps {
  club: Club
}

export function ClubCard({ club }: ClubCardProps) {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  const allImages = [club.coverImage, ...(club.gallery || [])].filter(Boolean) as string[]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length)
  }

  return (
    <>
      <Card
        className="group cursor-pointer overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm gap-3 transition-all hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-0.5"
        onClick={() => setGalleryOpen(true)}
      >
        {/* Cover Image */}
        {club.coverImage && (
          <div className="relative h-52 overflow-hidden">
            <Image
              src={club.coverImage}
              alt={club.name}
              fill
              className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
            {allImages.length > 1 && (
              <Badge className="absolute bottom-2 right-2 bg-background/80 text-foreground backdrop-blur-sm">
                {allImages.length} 張照片
              </Badge>
            )}
          </div>
        )}

        <CardHeader className="pb-2">
          <Badge variant="secondary" className="w-fit text-xs">
            {club.category}
          </Badge>
          <h3 className="text-lg font-semibold leading-snug text-foreground">{club.name}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {club.description}
          </p>
        </CardHeader>

        <CardContent className="space-y-3 pb-5">
          {/* Charter Link */}
          {club.charterUrl && (
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              <a
                href={club.charterUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                社團章程
                <ExternalLink className="ml-1 inline h-3 w-3" />
              </a>
            </div>
          )}

          {/* Social Media */}
          {club.socialMedia.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {club.socialMedia.map((social) => (
                <Button
                  key={social.platform}
                  variant="outline"
                  size="sm"
                  asChild
                  className="h-8 gap-2 border-border/50 bg-secondary/50 text-secondary-foreground hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                >
                  <a href={social.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                    {getSocialIcon(social.platform)}
                    {social.platform}
                  </a>
                </Button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Club Detail Dialog */}
      <Dialog open={galleryOpen} onOpenChange={setGalleryOpen}>
        <DialogContent className="max-w-4xl border-border bg-card p-0 overflow-hidden">
          <DialogHeader className="sr-only">
            <DialogTitle>{club.name} 社團資訊</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col md:flex-row max-h-[85vh]">
            {/* Left: Photo */}
            <div className="relative md:w-1/2 bg-secondary/30 flex-shrink-0">
              {allImages.length > 0 ? (
                <>
                  <div className="relative aspect-[4/3] md:aspect-auto md:h-full min-h-[220px]">
                    <Image
                      src={allImages[currentImageIndex]}
                      alt={`${club.name} 照片 ${currentImageIndex + 1}`}
                      fill
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                  {allImages.length > 1 && (
                    <>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/60 backdrop-blur-sm hover:bg-background/90 text-foreground"
                        onClick={prevImage}
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/60 backdrop-blur-sm hover:bg-background/90 text-foreground"
                        onClick={nextImage}
                      >
                        <ChevronRight className="h-5 w-5" />
                      </Button>
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                        {allImages.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`h-1.5 rounded-full transition-all ${
                              idx === currentImageIndex
                                ? "w-4 bg-white"
                                : "w-1.5 bg-white/50"
                            }`}
                            aria-label={`前往第 ${idx + 1} 張照片`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div className="flex aspect-[4/3] md:h-full min-h-[220px] items-center justify-center text-muted-foreground">
                  暫無照片
                </div>
              )}
            </div>

            {/* Right: Club Info */}
            <div className="flex flex-col md:w-1/2 overflow-y-auto p-6 gap-5">
              {/* Name & Category */}
              <div>
                <Badge variant="secondary" className="mb-2">
                  {club.category}
                </Badge>
                <h2 className="text-2xl font-bold text-foreground leading-tight">
                  {club.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {club.description}
                </p>
              </div>

              {/* Charter */}
              {club.charterUrl && (
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    章程
                  </p>
                  <a
                    href={club.charterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-border/60 bg-secondary/40 px-3 py-2 text-sm text-foreground transition-colors hover:border-primary/60 hover:bg-primary/10 hover:text-primary"
                  >
                    <FileText className="h-4 w-4 text-primary" />
                    社團章程
                    <ExternalLink className="h-3 w-3 text-muted-foreground" />
                  </a>
                </div>
              )}

              {/* Social Media */}
              {club.socialMedia.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    社群媒體
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {club.socialMedia.map((social) => (
                      <Button
                        key={social.platform}
                        variant="outline"
                        size="sm"
                        asChild
                        className="h-8 gap-2 border-border/50 bg-secondary/50 text-secondary-foreground hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                      >
                        <a href={social.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                          {getSocialIcon(social.platform)}
                          {social.platform}
                        </a>
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Officers */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  幹部名單
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {club.officers.map((officer) => (
                    <div
                      key={officer.role}
                      className="flex items-center gap-2 rounded-lg border border-border/40 bg-secondary/30 px-3 py-2"
                    >
                      <Users className="h-3.5 w-3.5 flex-shrink-0 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">{officer.role}</p>
                        <p className="text-sm font-medium text-foreground">{officer.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
