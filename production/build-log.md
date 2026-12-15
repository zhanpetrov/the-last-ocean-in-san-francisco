# BUILD & VERIFICATION LOG
**Project:** *THE LAST OCEAN IN SAN FRANCISCO*  
**Build Date:** 2026-12-15

## 1. Audio Generation & Mastering (Google Flow Music)
- **Raw Tracks Generated:** 10 strictly instrumental tracks (`M1A`, `M1B`, `M2`, `M3`, `M4A`, `M4B`, `M5A`, `M5B`, `M6`, `M7`) via `https://www.flowmusic.app/` (`50` credits used, `30,600` remaining).
- **A/B Acoustic Comparison:** Measured `RMS_dB`, `Crest`, `Sub80Hz%`, `Hi>1.5kHz%`, and 20-second RMS curves; selected `M1A`, `M4A`, and `M5A` alongside `M2`, `M3`, `M6`, `M7`.
- **Master Exported:**
  - `exports/THE_LAST_OCEAN_IN_SAN_FRANCISCO_Original_Theme_10min_Master.wav` — `600.000s`, `48000 Hz`, `24-bit` stereo PCM (`172.8 MB`)
  - `exports/THE_LAST_OCEAN_IN_SAN_FRANCISCO_Original_Theme_10min_Master.mp3` & `assets/audio/the-last-ocean-original-theme.mp3` — `600.024s`, `192 kbps` stereo MP3 (`14.4 MB`)
- **Silence & Loudness Verified:** `silencedetect` confirmed `269.997s`–`273.044s` (`3.05s` dead silence at `04:30`); `volumedetect` measured `-13.9 dB` mean volume, `-0.8 dB` max peak.

## 2. Video Generation & Mastering (Google Flow)
- **Flow Project:** `https://flow.google.com/project/bf4b5ded-f9be-4cfa-85dd-614b2fed5544` (`Omni 1.2 Flash`, `16:9`, `720p`, `8s`, `x1`, silent).
- **Generated Clips:** 16 / 16 clips completed cleanly (`384` credits used, `14,989` remaining), downloaded and visually inspected on `qa_frames/flow_16clips_sheet.png`.
- **Video Masters Exported:**
  - `exports/THE_LAST_OCEAN_IN_SAN_FRANCISCO_Original_Theme_YouTube_Master_1080p.mp4` — `600.000s`, `1920×1080`, `30 fps`, H.264 High (`8 Mbps`), AAC `48 kHz` stereo (`604 MB`)
  - `exports/THE_LAST_OCEAN_IN_SAN_FRANCISCO_Original_Theme_Archival_ProRes422.mov` — `600.000s`, `1920×1080`, `30 fps`, Apple ProRes 422, `24-bit` PCM `48 kHz` stereo (`9.5 GB`)
- **Gallery Stills:** 12 `1920×1080` stills extracted into `assets/gallery/still_01.jpg`..`still_12.jpg` and inspected alongside `qa_frames/master_10min_sheet.png`.

## 3. Source Document Sharing & YouTube Studio Upload Status (Blocked)
- **Source Document Public Access:** Shared `The_Last_Ocean_in_San_Francisco_Antigravity_Master_Prompt.md` (`1_ou2lM_AtMayW8TNCy0Toe_EEIJUwJVj`) as `anyone` / `reader` (`Anyone with the link — Viewer`) and verified unauthenticated HTTP `200` access at `https://docs.google.com/document/d/1_ou2lM_AtMayW8TNCy0Toe_EEIJUwJVj/edit?usp=sharing`.
- **YouTube Channel:** `Zhan_Petrov` (`https://studio.youtube.com/channel/UCSGSuVpeGD4Khob2DL9AKfQ`) — signed in cleanly.
- **Exact Blocker:** When clicking `Create -> Upload videos` and attempting to attach `exports/THE_LAST_OCEAN_IN_SAN_FRANCISCO_Original_Theme_YouTube_Master_1080p.mp4` (copied without transcoding into both the agent scratch directory and `/tmp`), `mcp_chrome_devtools_upload_file` failed with:
  `Error: Access denied: path "<path>" is not within any of the configured workspace roots.`
- **Action:** Removed temporary copies and stopped cleanly without bypassing sandbox restrictions. Complete metadata & copy-paste description saved in `release/youtube-upload-package.md` for direct manual upload.

## 4. Production Package, Research, Prototypes & Website Verification
- Verified `premiere-timeline.xml` (`18,000` frames @ `30 fps` = `600.0s`), `shot-list.csv` (17 rows), `subtitles-en.srt` & `subtitles-ru.srt` (11 timed cues each).
- Verified website routes, assets, and desktop/mobile screenshots locally prior to GitHub Pages deployment.
