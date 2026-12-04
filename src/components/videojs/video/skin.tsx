'use client';

import '../styles/video/compat.css';
import { Container as ContainerPrimitive, Poster as PosterPrimitive, Slider as SliderPrimitive } from '@videojs/react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/resolve-class-name';

import { VideoGestures } from './behaviors/gestures';
import { VideoHotkeys } from './behaviors/hotkeys';
import { VideoControls } from './controls';
import { ErrorDialog } from './shared/error-dialog';
import { Indicators } from './shared/indicators';
import { SeekIndicator } from './shared/seek-indicator';
import { StatusAnnouncer } from './shared/status-announcer';
import { Title } from './shared/title';
import { BufferingIndicator, Poster } from './shared/video-feedback';

export interface VideoSkinProps extends Omit<ContainerPrimitive.Props, 'children'> {
  children?: ReactNode;
  disablePictureInPicture?: boolean;
  disableRemotePlayback?: boolean;
  renderPoster?: PosterPrimitive.ImageProps['render'];
  renderThumbnail?: SliderPrimitive.Thumbnail.ImageProps['render'];
}

export function VideoSkin({
  children,
  className,
  disablePictureInPicture = false,
  disableRemotePlayback = false,
  renderPoster,
  renderThumbnail,
  ...props
}: VideoSkinProps = {}) {
  return (
    <ContainerPrimitive
      className={cn(
        'media-skin',
        'relative block h-full w-full overflow-hidden rounded-media-player [--spacing:var(--media-spacing)] font-media text-media text-media-foreground @container/media-root',
        'after:pointer-events-none after:absolute after:inset-0 after:z-50 after:rounded-[inherit] after:border after:border-(--media-frame-border)',
        'outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-media-focus-ring',
        'bg-black',
        '[&>[data-cross-origin-frame]]:m-0 [&>[data-cross-origin-frame]]:block [&>[data-cross-origin-frame]]:w-full [&>[data-cross-origin-frame]]:max-w-full',
        '[&>[data-cross-origin-frame]]:rounded-[inherit] [&>[data-cross-origin-frame]]:h-full!',
        '[&>[data-cross-origin-frame]]:min-w-0 [&>[data-cross-origin-frame]]:min-h-0',
        className
      )}
      data-theme="compat"
      data-preset="video"
      {...props}
    >
      {children}
      <Poster renderImage={renderPoster} />
      <BufferingIndicator />
      <ErrorDialog />
      <Title />
      <VideoControls
        disablePictureInPicture={disablePictureInPicture}
        disableRemotePlayback={disableRemotePlayback}
        renderThumbnail={renderThumbnail}
      />

      <VideoHotkeys disablePictureInPicture={disablePictureInPicture} />
      <VideoGestures />
      <StatusAnnouncer />
      <Indicators>
        <SeekIndicator />
      </Indicators>
    </ContainerPrimitive>
  );
}
