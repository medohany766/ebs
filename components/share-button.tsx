"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Share2, Linkedin, Twitter, Facebook, Mail, Link2, Smartphone } from "lucide-react"
import { toast } from "sonner"
import { PRIMARY_DARK_BLUE, BEIGE_BACKGROUND } from "@/lib/colors"

interface ShareButtonProps {
  url: string
  title: string
  size?: "default" | "sm" | "lg" | "icon"
}

export function ShareButton({ url, title, size = "sm" }: ShareButtonProps) {
  const [fullUrl, setFullUrl] = useState<string>("")
  const [hasNativeShare, setHasNativeShare] = useState(false)

  useEffect(() => {
    // Ensure we have a full URL (client-side)
    const resolvedUrl = url.startsWith('http') ? url : `${window.location.origin}${url}`
    setFullUrl(resolvedUrl)
    setHasNativeShare(typeof navigator !== 'undefined' && !!navigator.share)
  }, [url])

  const encodedUrl = encodeURIComponent(fullUrl)
  const encodedTitle = encodeURIComponent(title)

  const shareOptions = {
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
  }

  const handleSocialShare = (platform: keyof typeof shareOptions) => {
    const shareUrl = shareOptions[platform]
    window.open(shareUrl, '_blank', 'width=600,height=400')
    const platformName = platform === 'twitter' ? 'X' : platform.charAt(0).toUpperCase() + platform.slice(1)
    toast.success(`Opening ${platformName}...`)
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl)
      toast.success("Link copied to clipboard!")
    } catch (error) {
      toast.error("Failed to copy link. Please try again.")
    }
  }

  const handleNativeShare = async () => {
    const shareData = {
      title: title,
      url: fullUrl,
    }

    try {
      await navigator.share(shareData)
      toast.success("Shared successfully!")
    } catch (error: any) {
      if (error.name !== "AbortError") {
        toast.error("Failed to share. Please try again.")
      }
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size={size}
          style={{ backgroundColor: PRIMARY_DARK_BLUE, color: BEIGE_BACKGROUND, borderColor: PRIMARY_DARK_BLUE }}
          className="hover:opacity-90"
        >
          <Share2 className="h-4 w-4 mr-2" />
          Share
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={() => handleSocialShare('linkedin')} className="cursor-pointer">
          <Linkedin className="h-4 w-4 mr-2" />
          LinkedIn
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSocialShare('twitter')} className="cursor-pointer">
          <Twitter className="h-4 w-4 mr-2" />
          X
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSocialShare('facebook')} className="cursor-pointer">
          <Facebook className="h-4 w-4 mr-2" />
          Facebook
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleSocialShare('email')} className="cursor-pointer">
          <Mail className="h-4 w-4 mr-2" />
          Email
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleCopyLink} className="cursor-pointer">
          <Link2 className="h-4 w-4 mr-2" />
          Copy Link
        </DropdownMenuItem>
        {hasNativeShare && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleNativeShare} className="cursor-pointer">
              <Smartphone className="h-4 w-4 mr-2" />
              More Options
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

