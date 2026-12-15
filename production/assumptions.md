# PRODUCTION ASSUMPTIONS & DECISION LOG
**Project:** *THE LAST OCEAN IN SAN FRANCISCO*

Because no physical San Francisco shoot, live aquarium access, or cast roster was supplied, the following autonomous creative and technical decisions were made and documented transparently:

1. **AI-Generated Music Video & Concept Realization:**
   - Using **Google Flow Music** (`flowmusic.app`) and **Google Flow** (`flow.google.com`), a complete **10:00.000 (`600.0s`)** original experimental instrumental theme and synchronized **16:9** film realization were produced, mastered, and exported (`H.264 YouTube Master` + `ProRes 422 Archival Master`).
   - All live-action production scaffolding (`shot-list.csv`, `production-plan.md`, `premiere-timeline.xml`, `livestream-overlay/`, `viewer-prototype/`) is simultaneously delivered ready for a physical 360° shoot if desired.

2. **Cast & Location Placeholders:**
   - **The Caretaker:** `[CAST_CARETAKER_TBD]` — portrayed visually in Flow imagery in a dark waterproof coat with neutral, focused demeanor; non-speaking role.
   - **The Collapsed Person:** `[CAST_COLLAPSED_PERSON_TBD]` — portrayed ethically without graphic depictions; final ambulance sequence framed out of focus behind exterior glass.
   - **Aquarium Facility:** Modeled architecturally after large nocturnal Bay Area marine displays (e.g., Steinhart / Monterey Bay scale) without implying institutional endorsement.

3. **360° vs. 16:9 Master Strategy:**
   - The Flow-generated music video is delivered in **16:9 (`1920×1080`, `30 fps`)** as requested in Section 2 (*"Use Google Flow to create original 16:9 cinematic imagery for the track"*).
   - The `viewer-prototype/` provides an interactive browser-based **2:1 equirectangular 360° player** with both a real-time procedural 2:1 aquarium test sphere and a local equirectangular MP4 loader, alongside `premiere-timeline.xml` matching the exact 10:00 (`18,000` frames @ `30 fps`) structure.

4. **Animal Welfare Guarantee:**
   - No real fish were photographed, moved, or placed in any form of distress. Every oxygen-failure beat is 100% synthetic cinema (sound design, crimson color shift, VFX bubble absence, lighting).

5. **MP3 Encoding Tooling:**
   - Since the local `ffmpeg` build lacks `libmp3lame`, MP3 encoding (`192 kbps`, `48 kHz` stereo) uses `lameenc` via `uv` (or macOS `afconvert`), verified via `ffprobe` for exact `600.0s` duration and clean loudness (`-14 LUFS`).
