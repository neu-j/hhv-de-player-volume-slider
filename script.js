// ==UserScript==
// @name         hhv.de player volume
// @author       neu-j  
// @namespace    https://github.com/neu-j/hhv-de-player-volume-slider
// @version      1.4.5
// @description  Add an accessible volume slider and mute button to the HHV player.
// @match        https://www.hhv.de/*
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==

(() => {
  'use strict'

  const key = 'hhv-player-volume'
  const isEnglish = location.pathname.startsWith('/en/')

  const saved = localStorage.getItem(key)

  let volume = saved !== null && Number.isFinite(Number(saved))
    ? Math.max(0, Math.min(1, Number(saved)))
    : 1

  let previousVolume = volume || 1

  const style = document.createElement('style')

  style.textContent = `
    .hhv-volume {
      position: relative;
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .hhv-volume-popup {
      position: absolute;
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 112px;
      padding: 12px 0;
      box-sizing: border-box;
      background: #1a1a1a;
      border-radius: 4px 4px 0 0;
      opacity: 0;
      visibility: hidden;
      transition: opacity 150ms ease, visibility 150ms;
      z-index: 1;
    }

    .hhv-volume:hover .hhv-volume-popup,
    .hhv-volume:focus-within .hhv-volume-popup {
      opacity: 1;
      visibility: visible;
    }

    .hhv-volume-popup input {
      appearance: none;
      -webkit-appearance: none;
      writing-mode: vertical-lr;
      direction: rtl;
      width: 4px;
      height: 100%;
      margin: 0;
      border: 0;
      border-radius: 2px;
      background: linear-gradient(
        to top,
        #fff 0 var(--level),
        #777 var(--level) 100%
      );
      cursor: pointer;
    }

    .hhv-volume-popup input::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #fff;
    }

    .hhv-volume-popup input::-moz-range-thumb {
      width: 12px;
      height: 12px;
      border: 0;
      border-radius: 50%;
      background: #fff;
    }

    /* Mute icon */

    .hhv-volume .volume-muted {
      display: none;
    }

    .hhv-volume button[data-muted="true"] .volume-muted {
      display: block;
    }

    /* Keyboard focus: mute button */

    .hhv-volume button:focus-visible {
      outline: 2px solid #fff;
      outline-offset: 3px;
      box-shadow: 0 0 0 2px #1a1a1a;
    }

    /* Keyboard focus: volume slider */

    .hhv-volume-popup input:focus-visible {
      outline: 2px solid #fff;
      outline-offset: 8px;
      border-radius: 4px;
    }

    /* Highlight popup while keyboard-focused */

    .hhv-volume-popup:focus-within {
      box-shadow: 0 0 0 2px #fff;
    }

    /* Respect reduced motion preferences */

    @media (prefers-reduced-motion: reduce) {
      .hhv-volume-popup {
        transition: none;
      }
    }
  `

  document.head.append(style)

  function update() {
    const audio = document.querySelector('#player audio')

    if (audio && audio.volume !== volume) {
      audio.volume = volume
    }

    const controls = document.querySelector('#player_item .controls')

    if (!controls) return

    let container = controls.querySelector('.hhv-volume')

    if (!container) {
      container = document.createElement('div')
      container.className = 'hhv-volume'

      // Mute button

      const button = document.createElement('button')

      button.type = 'button'
      button.className =
        'shared--button--base-component tertiary_white icon_only with_hover rounded md'

      button.innerHTML = `
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <use></use>
          <path
            class="volume-muted"
            d="M4 4 20 20"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round">
          </path>
        </svg>
        <span class="sr-only"></span>
      `

      const icon = controls.querySelector(
        '#player_tracklist_anchor use'
      )

      if (icon) {
        const href = icon.getAttribute('href')

        if (href) {
          button.querySelector('use').setAttribute(
            'href',
            `${href.split('#')[0]}#volume-max`
          )
        }
      }

      // Volume popup

      const popup = document.createElement('div')
      popup.className = 'hhv-volume-popup'

      // Native keyboard-accessible slider

      const slider = document.createElement('input')

      slider.type = 'range'
      slider.min = '0'
      slider.max = '100'
      slider.step = '1'

      slider.setAttribute(
        'aria-label',
        isEnglish ? 'Volume' : 'Lautstärke'
      )

      slider.setAttribute('aria-orientation', 'vertical')
      slider.setAttribute('aria-valuetext', '100%')

      // Mute / unmute

      button.addEventListener('click', () => {
        if (volume > 0) {
          previousVolume = volume
          volume = 0
        } else {
          volume = previousVolume
        }

        localStorage.setItem(key, String(volume))

        update()
      })

      // Slider input

      slider.addEventListener('input', () => {
        volume = Number(slider.value) / 100

        if (volume > 0) {
          previousVolume = volume
        }

        localStorage.setItem(key, String(volume))

        update()
      })

      // DOM order determines Tab order:
      // 1. Mute button
      // 2. Volume slider

      popup.append(slider)
      container.append(button, popup)

      controls.prepend(container)
    }

    const button = container.querySelector('button')
    const slider = container.querySelector('input')
    const srOnly = button.querySelector('.sr-only')

    const muted = volume === 0
    const percentage = Math.round(volume * 100)

    // Mute state

    button.dataset.muted = String(muted)

    const buttonLabel = muted
      ? (isEnglish ? 'Unmute' : 'Stummschaltung aufheben')
      : (isEnglish ? 'Mute' : 'Ton stummschalten')

    if (button.title !== buttonLabel) {
      button.title = buttonLabel
    }

    if (button.getAttribute('aria-label') !== buttonLabel) {
      button.setAttribute('aria-label', buttonLabel)
    }

    // Avoid unnecessary DOM mutations

    if (srOnly.textContent !== buttonLabel) {
      srOnly.textContent = buttonLabel
    }

    // Slider accessibility

    const sliderLabel = isEnglish ? 'Volume' : 'Lautstärke'

    if (slider.getAttribute('aria-label') !== sliderLabel) {
      slider.setAttribute('aria-label', sliderLabel)
    }

    slider.setAttribute('aria-orientation', 'vertical')

    // Slider value

    const sliderValue = String(percentage)

    if (slider.value !== sliderValue) {
      slider.value = sliderValue
    }

    const level = `${percentage}%`

    if (slider.style.getPropertyValue('--level') !== level) {
      slider.style.setProperty('--level', level)
    }

    if (slider.getAttribute('aria-valuetext') !== level) {
      slider.setAttribute('aria-valuetext', level)
    }
  }

  // Observe player changes

  const observer = new MutationObserver(() => {
    update()
  })

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  })

  update()
})()
