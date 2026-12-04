import { Hotkey } from '@videojs/react';

import { PlaybackHotkeys } from './playback-hotkeys';

export interface VideoHotkeysProps {
  disabled?: boolean | undefined;
  disablePictureInPicture?: boolean | undefined;
}

export function VideoHotkeys({
  disabled = false,
  disablePictureInPicture = false,
}: VideoHotkeysProps = {}) {
  return (
    <>
      <PlaybackHotkeys disabled={disabled} />
      <Hotkey disabled={disabled} keys="f" action="toggleFullscreen" />
      <Hotkey disabled={disabled} keys="c" action="toggleSubtitles" />
      {!disablePictureInPicture && (
        <Hotkey disabled={disabled} keys="i" action="togglePictureInPicture" />
      )}
    </>
  );
}
