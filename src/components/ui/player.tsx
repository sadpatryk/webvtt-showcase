import { VideoPlayer, Video } from "@videojs/react/video"
import { VideoSkin } from "@/components/videojs/video/skin"
import { SAMPLE_VTT_URL } from "@/lib/sample-vtt"

export default function Player() {
  return (
    <VideoPlayer>
      <VideoSkin className="aspect-video h-fit w-full bg-card-foreground md:h-auto">
        <Video src="/black-90s.mp4" crossOrigin="anonymous" playsInline>
          <track
            kind="captions"
            src={SAMPLE_VTT_URL}
            srcLang="en"
            label="Sample"
            default
          />
        </Video>
      </VideoSkin>
    </VideoPlayer>
  )
}
