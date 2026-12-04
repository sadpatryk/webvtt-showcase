import type { ReactNode } from 'react';

import { CaptionsToggle } from './captions-button';
import { ControlsContent, type ControlsSlots } from './controls';
import { ScreenControls } from './screen-controls';

export function VideoControlsContent({
  center = false,
  live = false,
  disablePictureInPicture = false,
  disableRemotePlayback = false,
  menu,
  renderThumbnail,
  seekBackward,
  seekForward,
}: ControlsSlots & {
  center?: boolean;
  live?: boolean;
  disablePictureInPicture?: boolean;
  disableRemotePlayback?: boolean;
  menu?: ReactNode;
} = {}) {
  return (
    <ControlsContent
      captions={!live && <CaptionsToggle />}
      center={center}
      live={live}
      menu={menu}
      renderThumbnail={renderThumbnail}
      seekBackward={seekBackward}
      seekForward={seekForward}
      top={
        <ScreenControls
          disablePictureInPicture={disablePictureInPicture}
          disableRemotePlayback={disableRemotePlayback}
        />
      }
    />
  );
}
