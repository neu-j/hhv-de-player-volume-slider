# HHV Player Volume

A lightweight userscript that adds a volume slider and mute/unmute controls to the **HHV.de** music player.

The script enhances the existing player controls with accessible, keyboard-friendly volume management while preserving the original HHV player design.

## Features

- **Volume slider** — Adjust playback from 0% to 100%
- **Mute / unmute** — Quickly mute or restore the previous audio level
- **Persistent volume** — Remember preferences using `localStorage`
- **Automatic detection** — Add controls whenever the HHV player becomes available
- **Keyboard accessible** — Use native range slider and button controls
- **Screen reader support** — Include accessible labels and volume announcements
- **Visual feedback** — Show a volume popup on hover or keyboard focus
- **Reduced-motion support** — Respect the operating system's reduced-motion preference
- **Bilingual labels** — Support German and English

## Installation

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/).
2. Create a new userscript.
3. Copy the contents of [`hhv-player-volume.user.js`](./hhv-player-volume.user.js) into the editor.
4. Save the script.
5. Visit [HHV.de](https://www.hhv.de/) and start playing music.

## Usage

Once installed, the volume button appears in the HHV player controls:

- Hover over the volume button to reveal the vertical volume slider.
- Use the slider to adjust the playback volume.
- Click the button to mute the audio.
- Click it again to restore the previous volume.

The selected volume is automatically saved and restored on subsequent visits.

## Compatibility

| Requirement | Support |
| --- | --- |
| Website | HHV.de |
| Browser | Modern browsers supporting JavaScript, `MutationObserver`, and HTML range inputs |
| Userscript managers | Tampermonkey and compatible managers |

## Settings

The script stores the volume preference in `localStorage` under:

```text
hhv-player-volume
```

The stored value ranges from `0` (muted) to `1` (maximum volume).

## Accessibility

Accessibility is a core part of this userscript:

- Native HTML button and range input elements
- Accessible labels for screen readers
- Vertical slider orientation
- Visible keyboard focus indicators
- Logical keyboard tab order
- Support for the operating system's reduced-motion preference

## License

This project is licensed under the [MIT License](./LICENSE).
