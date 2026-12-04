import { useEffect, useState } from "react"
import { VideoPlayer, Video } from "@videojs/react/video"
import { VideoSkin } from "@/components/videojs/video/skin"
import { SAMPLE_VTT_URL } from "@/lib/sample-vtt"

// The gist is served as text/plain, which iOS Safari rejects for <track>.
// Re-wrapping the fetched text as a text/vtt blob keeps GitHub as the source.
function useVttTrackUrl(url: string) {
  const [trackUrl, setTrackUrl] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    let objectUrl: string | undefined

    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const text = await response.text()
        objectUrl = URL.createObjectURL(new Blob([text], { type: "text/vtt" }))
        setTrackUrl(objectUrl)
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Failed to load subtitle track", error)
        }
      }
    }

    void load()
    return () => {
      controller.abort()
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [url])

  return trackUrl
}

export default function Player() {
  const trackUrl = useVttTrackUrl(SAMPLE_VTT_URL)

  return (
    <VideoPlayer>
      <VideoSkin
        disablePictureInPicture
        disableRemotePlayback
        className="bg-card-accent-foreground aspect-video h-fit w-full border border-accent md:h-auto md:w-fit"
      >
        <Video
          src="/black-90s.mp4"
          playsInline
          disablePictureInPicture
          disableRemotePlayback
        >
          {trackUrl && (
            <track
              kind="captions"
              src={trackUrl}
              srcLang="en"
              label="Sample"
              default
            />
          )}
        </Video>
      </VideoSkin>
    </VideoPlayer>
  )
}
