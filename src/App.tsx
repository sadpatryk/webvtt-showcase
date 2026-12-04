import { useEffect, useId, useState } from "react"
import {
  BriefcaseBusiness,
  ChevronDown,
  ChevronUp,
  Code2,
  Mail,
  MessageCircle,
  Monitor,
  Moon,
  Sun,
  UserRound,
} from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { Button, buttonVariants } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"
import { SAMPLE_VTT_URL } from "@/lib/sample-vtt"
import { Separator } from "@/components/ui/separator"

export function App() {
  const { theme, setTheme } = useTheme()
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
    <div className="flex min-h-dvh w-full scrollbar-thin scrollbar-thumb-accent-foreground scrollbar-track-accent flex-col gap-6 p-6 leading-loose md:h-dvh">
      <header className="md:shrink-0">
        <p className="text-xl text-foreground">WebVTT</p>
        <p className="text-3xl text-foreground">
          Conformance File for Testing Subtitle Playback Functionality in HLS
          Contexts.
        </p>
      </header>
      <div className="flex flex-col gap-6 md:min-h-0 md:flex-1 md:flex-row">
        <Player />
        <CodeBlock className="sm:w-full md:min-w-1/3 md:flex-1">
          <CodeBlockHeader>
            <CodeBlockTitle>Sample.vtt</CodeBlockTitle>
            <CodeBlockActions>
              <a
                className={buttonVariants({ variant: "ghost", size: "xs" })}
                href="https://gist.github.com/sadpatryk/d5b50e421a8097f45ec4670cfe6df21b"
              >
                <Code2 data-icon="inline-start" aria-hidden="true" />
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
                  {expanded ? (
                    <ChevronUp data-icon="inline-start" aria-hidden="true" />
                  ) : (
                    <ChevronDown data-icon="inline-start" aria-hidden="true" />
                  )}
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
      <footer className="flex flex-col items-start justify-between gap-2 md:shrink-0 md:flex-row md:flex-wrap md:items-end">
        <div className="flex min-w-0 flex-col items-start gap-2">
          <div className="flex flex-wrap items-start gap-2">
            <ButtonGroup aria-label="Contact">
              <a
                data-slot="button"
                className={buttonVariants({
                  variant: "link",
                  size: "default",
                })}
                href="mailto:hello@patrykzieba.com"
              >
                <Mail data-icon="inline-start" aria-hidden="true" />
                Email me
              </a>
              <a
                data-slot="button"
                className={buttonVariants({
                  variant: "link",
                  size: "default",
                })}
                href="https://www.patrykzieba.com"
              >
                <UserRound data-icon="inline-start" aria-hidden="true" />
                About me
              </a>
            </ButtonGroup>
            <Separator orientation="vertical" className="hidden md:block" />
            <ButtonGroup aria-label="Social links">
              <a
                data-slot="button"
                className={buttonVariants({
                  variant: "link",
                  size: "default",
                })}
                href="https://github.com/sadpatryk"
              >
                <Code2 data-icon="inline-start" aria-hidden="true" />
                GitHub
              </a>
              <a
                data-slot="button"
                className={buttonVariants({
                  variant: "link",
                  size: "default",
                })}
                href="https://bsky.app/profile/patrykzieba.com"
              >
                <MessageCircle data-icon="inline-start" aria-hidden="true" />
                Bluesky
              </a>
              <a
                data-slot="button"
                className={buttonVariants({
                  variant: "link",
                  size: "default",
                })}
                href="https://www.linkedin.com/in/patryk-zieba/"
              >
                <BriefcaseBusiness
                  data-icon="inline-start"
                  aria-hidden="true"
                />
                LinkedIn
              </a>
            </ButtonGroup>
          </div>
          <Separator />
          <p className="order-first text-lg text-foreground md:order-last">
            &copy; {new Date().getFullYear()} Patryk Zięba
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 md:ml-auto md:items-end md:text-right">
          <ToggleGroup
            aria-label="Display mode"
            variant="outline"
            size="default"
            spacing={0}
            value={[theme]}
            onValueChange={(values) => {
              const nextTheme = values[0]
              if (
                nextTheme === "system" ||
                nextTheme === "light" ||
                nextTheme === "dark"
              ) {
                setTheme(nextTheme)
              }
            }}
          >
            <ToggleGroupItem value="system">
              <Monitor data-icon="inline-start" aria-hidden="true" />
              System
            </ToggleGroupItem>
            <ToggleGroupItem value="light">
              <Sun data-icon="inline-start" aria-hidden="true" />
              Light
            </ToggleGroupItem>
            <ToggleGroupItem value="dark">
              <Moon data-icon="inline-start" aria-hidden="true" />
              Dark
            </ToggleGroupItem>
          </ToggleGroup>
          <div className="hidden text-xs text-muted-foreground md:block">
            Press <kbd>d</kbd> to toggle between display modes.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
