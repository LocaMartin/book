"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Moon, Sun, Volume2, VolumeX } from "lucide-react"
import { Slider } from "@/components/ui/slider"

const sampleMarkdownContent = [
  {
    title: "Introduction to React",
    content: `# Introduction to React

React is a JavaScript library for building user interfaces. It was created by Facebook and is now maintained by Meta and the community.

## Key Features

- **Component-Based**: Build encapsulated components that manage their own state
- **Virtual DOM**: Efficient updates and rendering
- **JSX**: Write HTML-like syntax in JavaScript

## Example Component

\`\`\`jsx
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

function App() {
  return (
    <div>
      <Welcome name="Sara" />
      <Welcome name="Cahal" />
      <Welcome name="Edite" />
    </div>
  );
}
\`\`\`

This is a simple example of how React components work together.`,
  },
  {
    title: "JavaScript ES6 Features",
    content: `# JavaScript ES6 Features

ES6 (ECMAScript 2015) introduced many new features that make JavaScript more powerful and easier to work with.

## Arrow Functions

Arrow functions provide a more concise way to write functions:

\`\`\`javascript
// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;

// With multiple statements
const multiply = (a, b) => {
  const result = a * b;
  return result;
};
\`\`\`

## Destructuring

Extract values from arrays and objects:

\`\`\`javascript
// Array destructuring
const [first, second] = [1, 2, 3];

// Object destructuring
const { name, age } = { name: 'John', age: 30, city: 'NYC' };
\`\`\`

## Template Literals

Use backticks for string interpolation:

\`\`\`javascript
const name = 'World';
const greeting = \`Hello, \${name}!\`;
\`\`\``,
  },
  {
    title: "CSS Grid Layout",
    content: `# CSS Grid Layout

CSS Grid is a powerful layout system that allows you to create complex, responsive layouts with ease.

## Basic Grid Setup

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 20px;
}

.item {
  background: #f0f0f0;
  padding: 20px;
  text-align: center;
}
\`\`\`

## Grid Areas

You can name grid areas for easier layout management:

\`\`\`css
.layout {
  display: grid;
  grid-template-areas: 
    "header header header"
    "sidebar main main"
    "footer footer footer";
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
\`\`\`

## Responsive Grids

\`\`\`css
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}
\`\`\`

This creates a responsive grid that automatically adjusts the number of columns based on available space.`,
  },
  {
    title: "Node.js Basics",
    content: `# Node.js Basics

Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine. It allows you to run JavaScript on the server side.

## Creating a Simple Server

\`\`\`javascript
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<h1>Hello, World!</h1>');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
\`\`\`

## Working with Modules

Node.js uses CommonJS modules:

\`\`\`javascript
// math.js
exports.add = (a, b) => a + b;
exports.subtract = (a, b) => a - b;

// Or using module.exports
module.exports = {
  multiply: (a, b) => a * b,
  divide: (a, b) => a / b
};
\`\`\`

\`\`\`javascript
// app.js
const { add, subtract } = require('./math');
const mathOps = require('./math');

console.log(add(5, 3)); // 8
console.log(mathOps.multiply(4, 2)); // 8
\`\`\`

## NPM Package Management

\`\`\`bash
# Initialize a new project
npm init -y

# Install dependencies
npm install express
npm install --save-dev nodemon

# Run scripts
npm start
npm run dev
\`\`\``,
  },
]

export default function MarkdownBook() {
  const flipbookRef = useRef<HTMLDivElement>(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [pageOpacity, setPageOpacity] = useState(90)
  const [pageHue, setPageHue] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [colorTint, setColorTint] = useState("none")

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    document.documentElement.classList.toggle("dark")
  }

  const playPageTurnSound = () => {
    if (soundEnabled) {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      oscillator.frequency.setValueAtTime(200, audioContext.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.1)

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)

      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.1)
    }
  }

  const getColorTintStyle = () => {
    const baseOpacity = pageOpacity / 100
    switch (colorTint) {
      case "blue":
        return { background: `rgba(59, 130, 246, ${baseOpacity * 0.3})` }
      case "green":
        return { background: `rgba(34, 197, 94, ${baseOpacity * 0.3})` }
      case "red":
        return { background: `rgba(239, 68, 68, ${baseOpacity * 0.3})` }
      case "purple":
        return { background: `rgba(147, 51, 234, ${baseOpacity * 0.3})` }
      case "amber":
        return { background: `rgba(245, 158, 11, ${baseOpacity * 0.3})` }
      default:
        return { background: `hsla(${pageHue}, 30%, 95%, ${baseOpacity})` }
    }
  }

  useEffect(() => {
    const loadLibraries = async () => {
      try {
        console.log("[v0] Starting library loading...")

        if (!(window as any).$) {
          console.log("[v0] Loading jQuery...")
          await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js")
          console.log("[v0] jQuery loaded successfully")
        }

        await new Promise((resolve) => setTimeout(resolve, 100))

        if (!(window as any).$.fn?.turn) {
          console.log("[v0] Loading Turn.js...")
          await loadScript("https://cdnjs.cloudflare.com/ajax/libs/turn.js/3/turn.min.js")
          console.log("[v0] Turn.js loaded successfully")
        }

        if (!(window as any).marked) {
          console.log("[v0] Loading marked.js...")
          await loadScript("https://cdnjs.cloudflare.com/ajax/libs/marked/4.3.0/marked.min.js")
          console.log("[v0] Marked.js loaded successfully")
        }

        if (!(window as any).hljs) {
          console.log("[v0] Loading highlight.js...")
          await loadScript("https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.8.0/highlight.min.js")

          const hljsCSS = document.createElement("link")
          hljsCSS.rel = "stylesheet"
          hljsCSS.href = "https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.8.0/styles/github.min.css"
          document.head.appendChild(hljsCSS)
          console.log("[v0] Highlight.js loaded successfully")
        }

        console.log("[v0] All libraries loaded successfully")
        setIsLoaded(true)
      } catch (err) {
        console.error("[v0] Error loading libraries:", err)
        setError("Failed to load required libraries. Please refresh the page.")
      }
    }

    const loadScript = (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const script = document.createElement("script")
        script.src = src
        script.onload = () => resolve()
        script.onerror = () => reject(new Error(`Failed to load script: ${src}`))
        document.head.appendChild(script)
      })
    }

    loadLibraries()
  }, [])

  useEffect(() => {
    if (!isLoaded || !flipbookRef.current) return

    try {
      console.log("[v0] Initializing flipbook...")
      const $ = (window as any).$
      const marked = (window as any).marked
      const hljs = (window as any).hljs

      if (!$ || !marked || !hljs) {
        throw new Error("Required libraries not available")
      }

      marked.setOptions({
        highlight: (code: string, lang: string) => {
          if (lang && hljs.getLanguage(lang)) {
            try {
              return hljs.highlight(code, { language: lang }).value
            } catch (err) {
              console.warn("[v0] Highlight error:", err)
            }
          }
          return hljs.highlightAuto(code).value
        },
      })

      const $flipbook = $(flipbookRef.current)

      $flipbook.turn({
        width: 1000, // Updated width to match the new book size
        height: 700, // Updated height to match the new book size
        autoCenter: true,
        gradients: true,
        elevation: 50,
        when: {
          turning: (event: any, page: number, view: any) => {
            console.log("[v0] Page turning:", page)
            $flipbook.find(".turn-page-wrapper").addClass("flipping")
            $flipbook.find(".hard").addClass("flipping")
          },
          turned: (event: any, page: number) => {
            console.log("[v0] Page turned to:", page)
            setCurrentPage(page)
            playPageTurnSound()
            setTimeout(() => {
              $flipbook.find(".turn-page-wrapper").removeClass("flipping")
              $flipbook.find(".hard").removeClass("flipping")
            }, 300)
          },
        },
      })

      const pages = $flipbook.turn("pages")
      console.log("[v0] Total pages:", pages)
      setTotalPages(pages)

      return () => {
        try {
          if ($flipbook.turn) {
            $flipbook.turn("destroy")
          }
        } catch (err) {
          console.warn("[v0] Cleanup error:", err)
        }
      }
    } catch (err) {
      console.error("[v0] Flipbook initialization error:", err)
      setError("Failed to initialize the book. Please refresh the page.")
    }
  }, [isLoaded, soundEnabled])

  const parseMarkdown = (content: string) => {
    try {
      if (!(window as any).marked) return content
      return (window as any).marked.parse(content)
    } catch (err) {
      console.error("[v0] Markdown parsing error:", err)
      return content
    }
  }

  const nextPage = () => {
    if (flipbookRef.current && (window as any).$) {
      ;(window as any).$(flipbookRef.current).turn("next")
    }
  }

  const prevPage = () => {
    if (flipbookRef.current && (window as any).$) {
      ;(window as any).$(flipbookRef.current).turn("previous")
    }
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <img
            src="/death-note-logo.png"
            alt="Death Note Logo"
            className="w-12 h-12 mx-auto mb-4 object-contain filter invert"
          />
          <p className="text-lg text-red-600 mb-4">{error}</p>
          <Button onClick={() => window.location.reload()}>Refresh Page</Button>
        </div>
      </div>
    )
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <img
            src="/death-note-logo.png"
            alt="Death Note Logo"
            className="w-20 h-20 mx-auto mb-6 object-contain filter invert animate-pulse"
          />
          <p className="text-lg text-muted-foreground">Loading your tech notes book...</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen bg-black flex flex-col items-center justify-center p-4 relative ${isDarkMode ? "dark" : ""}`}
    >
      <div className="fixed left-2 top-1/2 -translate-y-1/2 z-10 max-w-[120px]">
        <div className="text-lg font-bold italic text-gray-800 dark:text-white tracking-wide leading-tight">
          <div className="writing-mode-vertical text-center">
            I will be the one writing your name in the Death Note.
          </div>
        </div>
      </div>

      <div
        className="fixed right-4 top-1/2 -translate-y-1/2 z-10 space-y-4"
        style={{ marginRight: "max(1rem, calc((100vw - 1000px) / 2 - 180px))" }}
      >
        <div className="glassmorphism-dark rounded-lg p-4 shadow-lg">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleDarkMode}
            className="w-full justify-start rounded-full p-3 text-white/90 hover:text-white hover:bg-white/10"
            title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400 mr-2" /> : <Moon className="w-5 h-5 mr-2" />}
            {isDarkMode ? "Light" : "Dark"}
          </Button>
        </div>

        <div className="glassmorphism-dark rounded-lg p-4 shadow-lg space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-white/90">Page Opacity</label>
            <Slider
              value={[pageOpacity]}
              onValueChange={(value) => setPageOpacity(value[0])}
              max={100}
              min={20}
              step={5}
              className="w-20"
            />
            <span className="text-xs text-white/70">{pageOpacity}%</span>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-white/90">Color Tint</label>
            <div className="grid grid-cols-2 gap-1">
              {["none", "blue", "green", "red", "purple", "amber"].map((color) => (
                <button
                  key={color}
                  onClick={() => setColorTint(color)}
                  className={`w-6 h-6 rounded-full border-2 transition-all ${
                    colorTint === color ? "border-white scale-110" : "border-white/30"
                  }`}
                  style={{
                    backgroundColor:
                      color === "none"
                        ? "transparent"
                        : color === "blue"
                          ? "#3b82f6"
                          : color === "green"
                            ? "#22c55e"
                            : color === "red"
                              ? "#ef4444"
                              : color === "purple"
                                ? "#9333ea"
                                : color === "amber"
                                  ? "#f59e0b"
                                  : "transparent",
                  }}
                  title={colorTint === "none" ? "No tint" : `${color} tint`}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-white/90">Page Sound</label>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="w-full justify-start text-white/90 hover:text-white hover:bg-white/10"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 mr-2" /> : <VolumeX className="w-4 h-4 mr-2" />}
              {soundEnabled ? "On" : "Off"}
            </Button>
          </div>
        </div>
      </div>

      <div className="relative">
        <div ref={flipbookRef} className="flipbook shadow-2xl" style={{ width: "1000px", height: "700px" }}>
          <div className="hard bg-gradient-to-br from-gray-900 to-gray-700 flex flex-col items-center justify-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10 text-center">
              <img
                src="/death-note-logo.png"
                alt="Death Note Logo"
                className="w-80 h-52 mx-auto mb-6 object-contain filter brightness-0 invert"
              />
              <div className="text-sm text-gray-400">
                <p className="mt-2">~ Loca Martin</p>
              </div>
            </div>
          </div>

          {sampleMarkdownContent.map((item, index) => (
            <div
              key={index}
              className="book-page p-8 overflow-hidden relative"
              style={{
                ...getColorTintStyle(),
                backdropFilter: "blur(5px)",
                WebkitBackdropFilter: "blur(5px)",
              }}
            >
              <div className="corner-decoration corner-top-left"></div>
              <div className="corner-decoration corner-top-right"></div>
              <div className="corner-decoration corner-bottom-left"></div>
              <div className="corner-decoration corner-bottom-right"></div>

              <div className="h-full overflow-y-auto prose prose-sm max-w-none relative z-10">
                <div
                  dangerouslySetInnerHTML={{
                    __html: parseMarkdown(item.content),
                  }}
                  className="markdown-content"
                />
              </div>

              <div className="absolute bottom-4 right-12 text-xs text-muted-foreground z-10">{index + 3}</div>
            </div>
          ))}

          <div className="hard bg-gradient-to-br from-gray-700 to-gray-900 flex flex-col items-center justify-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10 text-center">
              <div className="text-lg mb-4">The End</div>
              <div className="text-sm text-gray-400">
                <p>Death Note Book</p>
                <p className="mt-2">~ Loca Martin</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-4 glassmorphism-dark rounded-full px-6 py-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={prevPage}
          disabled={currentPage <= 1}
          className="rounded-full text-white/90 hover:text-white hover:bg-white/10"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>

        <span className="text-sm text-white/90 px-4">
          Page {currentPage} of {totalPages}
        </span>

        <Button
          variant="ghost"
          size="sm"
          onClick={nextPage}
          disabled={currentPage >= totalPages}
          className="rounded-full text-white/90 hover:text-white hover:bg-white/10"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      <div className="mt-6 text-center text-sm text-muted-foreground max-w-md">
        <p>Click the edges of the book or use the navigation buttons to turn pages.</p>
        <p className="mt-2">This demo shows how to convert markdown files into an interactive book format.</p>
      </div>
    </div>
  )
}
