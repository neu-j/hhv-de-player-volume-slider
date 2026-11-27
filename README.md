HHV Player Volume

A lightweight userscript that adds a volume slider and mute/unmute button to the HHV.de music player.

The script enhances the existing player controls with an accessible, keyboard-friendly volume control while preserving the original HHV player design.

Features
Volume slider: Adjust playback volume from 0% to 100%.
Mute / unmute: Quickly mute or restore audio with a dedicated button.
Persistent volume: Remembers your preferred volume using localStorage.
Automatic player detection: Automatically adds controls when the HHV player becomes available.
Keyboard accessible: Native range slider and button support keyboard interaction.
Screen reader support: Accessible labels and volume announcements.
Visual feedback: Volume popup appears on hover or keyboard focus.
Reduced motion: Respects the operating system's reduced-motion preference.
Bilingual labels: Supports German and English.
Installation
Install a userscript manager such as Tampermonkey.
Create a new userscript.
Copy the contents of hhv-player-volume.user.js into the editor.
Save the script.
Visit HHV.de and start playing music.
Usage

Once installed, the volume button appears in the HHV player controls.

Hover over the volume button to reveal the vertical volume slider.
Use the slider to adjust playback volume.
Click the button to mute the audio.
Click it again to restore the previous volume.

The selected volume is automatically saved and restored on subsequent visits.

Compatibility
Website: HHV.de
Browser: Modern browsers supporting JavaScript, MutationObserver, and HTML range inputs.
Userscript managers: Tampermonkey and compatible managers.
Settings

The script stores the volume preference in localStorage under:

hhv-player-volume

The stored value ranges from 0 (muted) to 1 (maximum volume).

Accessibility

Accessibility is an important part of this userscript:

Native HTML button and range input elements.
Accessible labels for screen readers.
Vertical slider orientation.
Visible keyboard focus indicators.
Logical keyboard tab order.
Reduced-motion preference support.
License

MIT License (add a LICENSE file to the repository if you intend to distribute the project under this license).
