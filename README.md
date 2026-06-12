# Dark Mode Toggle — Any Site

A Chrome (Manifest V3) extension that forces a comfortable dark theme on any
website, with per-site memory and adjustable brightness and contrast.

![screenshot](screenshot.png)

## Features

- Instant dark mode on any site via an injected CSS filter
- Re-inverts images and video so media still looks correct
- Adjustable brightness and contrast
- Remembers each site's preference and reapplies it automatically

## Tech

Manifest V3, `activeTab` + `chrome.scripting`, `chrome.storage` for per-site state.

## Load locally

1. `chrome://extensions` → enable **Developer mode**
2. **Load unpacked** → select this folder
3. Or open `demo.html` to preview the popup without installing
