"use client"

import { useEffect, useState } from "react"

interface MarkdownParserProps {
  content: string
  className?: string
}

export function MarkdownParser({ content, className = "" }: MarkdownParserProps) {
  const [parsedContent, setParsedContent] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const loadAndParse = async () => {
      // Check if marked is already loaded
      if ((window as any).marked) {
        const html = (window as any).marked.parse(content)
        setParsedContent(html)
        setIsLoaded(true)
        return
      }

      // Load marked.js if not already loaded
      const markedScript = document.createElement("script")
      markedScript.src = "https://cdnjs.cloudflare.com/ajax/libs/marked/4.3.0/marked.min.js"
      document.head.appendChild(markedScript)

      markedScript.onload = () => {
        const marked = (window as any).marked

        // Configure marked with syntax highlighting
        marked.setOptions({
          highlight: (code: string, lang: string) => {
            if ((window as any).hljs && lang && (window as any).hljs.getLanguage(lang)) {
              try {
                return (window as any).hljs.highlight(code, { language: lang }).value
              } catch (err) {}
            }
            return (window as any).hljs ? (window as any).hljs.highlightAuto(code).value : code
          },
        })

        const html = marked.parse(content)
        setParsedContent(html)
        setIsLoaded(true)
      }
    }

    loadAndParse()
  }, [content])

  if (!isLoaded) {
    return <div className="animate-pulse">Loading content...</div>
  }

  return (
    <div className={`prose prose-sm max-w-none ${className}`} dangerouslySetInnerHTML={{ __html: parsedContent }} />
  )
}
