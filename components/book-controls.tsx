"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react"

interface BookControlsProps {
  currentPage: number
  totalPages: number
  onPrevPage: () => void
  onNextPage: () => void
  onReset?: () => void
  className?: string
}

export function BookControls({
  currentPage,
  totalPages,
  onPrevPage,
  onNextPage,
  onReset,
  className = "",
}: BookControlsProps) {
  return (
    <div className={`flex items-center gap-2 glassmorphism rounded-full px-4 py-2 ${className}`}>
      <Button
        variant="ghost"
        size="sm"
        onClick={onPrevPage}
        disabled={currentPage <= 1}
        className="rounded-full h-8 w-8 p-0"
      >
        <ChevronLeft className="w-4 h-4" />
      </Button>

      <div className="flex items-center gap-2 px-3">
        <span className="text-sm text-muted-foreground">
          {currentPage} / {totalPages}
        </span>
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={onNextPage}
        disabled={currentPage >= totalPages}
        className="rounded-full h-8 w-8 p-0"
      >
        <ChevronRight className="w-4 h-4" />
      </Button>

      {onReset && (
        <>
          <div className="w-px h-4 bg-border mx-1" />
          <Button variant="ghost" size="sm" onClick={onReset} className="rounded-full h-8 w-8 p-0">
            <RotateCcw className="w-3 h-3" />
          </Button>
        </>
      )}
    </div>
  )
}
