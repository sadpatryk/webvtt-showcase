import { useEffect, useId, useState } from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import Player from "@/components/ui/player"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"
import { SAMPLE_VTT_URL } from "@/lib/sample-vtt"

export function App() {
  const [sample, setSample] = useState<string | null>(null)
  const [loadError, setLoadError] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const contentId = useId()
  const highlightedLines = useHighlightedCode(sample ?? "", "webvtt")

  useEffect(() => {
    const controller = new AbortController()

    async function loadSample() {
      try {
        const response = await fetch(SAMPLE_VTT_URL, {
          signal: controller.signal,
        })
        if (!response.ok) {
          throw new Error(`Failed to load Sample.vtt: HTTP ${response.status}`)
        }
        setSample(await response.text())
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Failed to load Sample.vtt", error)
          setLoadError(true)
        }
      }
    }

    void loadSample()
    return () => controller.abort()
  }, [])

  return (
    <div className="flex max-h-screen w-full p-6">
      <div className="flex w-full flex-col gap-6 leading-loose">
        <header>
          <h1 className="text-xl text-foreground">WebVTT</h1>
          <h2 className="text-3xl text-foreground">
            Conformance File for Testing Subtitle Playback Functionality in HLS
            Contexts.
          </h2>
        </header>
        <div className="flex flex-col gap-6 md:max-h-2/3 md:flex-row">
          <Player />
          <CodeBlock className="sm:w-full md:w-1/3">
            <CodeBlockHeader>
              <CodeBlockTitle>Sample.vtt</CodeBlockTitle>
              <CodeBlockActions>
                <a
                  className={buttonVariants({ variant: "ghost", size: "xs" })}
                  href="https://gist.github.com/sadpatryk/d5b50e421a8097f45ec4670cfe6df21b"
                >
                  View on GitHub
                </a>
              </CodeBlockActions>
            </CodeBlockHeader>
            {sample !== null ? (
              <>
                <CodeBlockContent
                  id={contentId}
                  wrap
                  lineNumbers
                  className={
                    expanded
                      ? "max-h-150 overflow-y-auto md:max-h-none"
                      : "max-h-64 overflow-y-hidden md:max-h-none md:overflow-y-auto"
                  }
                >
                  {highlightedLines.map((line, index) => (
                    <CodeBlockLine key={index}>{line}</CodeBlockLine>
                  ))}
                </CodeBlockContent>
                <CodeBlockFooter className="justify-center md:hidden">
                  <Button
                    variant="ghost"
                    size="xs"
                    aria-expanded={expanded}
                    aria-controls={contentId}
                    onClick={() => setExpanded(!expanded)}
                  >
                    {expanded ? "Show less" : "Show more"}
                  </Button>
                </CodeBlockFooter>
              </>
            ) : (
              <p
                className="px-3 py-3 text-sm text-muted-foreground"
                role={loadError ? "alert" : "status"}
              >
                {loadError
                  ? "Could not load Sample.vtt from GitHub."
                  : "Loading Sample.vtt..."}
              </p>
            )}
          </CodeBlock>
        </div>
        <div className="text-xs text-muted-foreground">
          (Press <kbd>d</kbd> to toggle dark mode)
        </div>
        <footer className="pb-6 text-xl text-foreground">
          by Patryk Zięba
        </footer>
      </div>
    </div>
  )
}

export default App
