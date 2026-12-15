# THE LAST OCEAN IN SAN FRANCISCO

> *We learned how to preserve an artificial ocean, but not how to preserve our own society.*

A complete 10-minute (`10:00.000`) experimental cinema package, original electroacoustic/industrial score, 16:9 music video realization, documented urban & acoustic-ecology research archive, and interactive 360° & livestream browser prototypes.

---

## Credits

**Created by:**
- Igor Alexandrov
- Konstantin Kondintsev, also known as Kostya “Krispikroll”
- Zhan Petrov

Music created with Google Flow Music under the creative direction of the filmmakers.  
Visual development created with Google Flow.

**Source Document:** [The_Last_Ocean_in_San_Francisco_Antigravity_Master_Prompt.md](https://docs.google.com/document/d/1_ou2lM_AtMayW8TNCy0Toe_EEIJUwJVj/edit)

---

## Live Links & Deliverables

- **Website (GitHub Pages):** https://zhanpetrov.github.io/the-last-ocean-in-san-francisco/
- **Repository:** https://github.com/zhanpetrov/the-last-ocean-in-san-francisco
- **Interactive Prototypes:**
  - [Livestream HUD Overlay (`livestream-overlay/`)](livestream-overlay/) — supports `?transparent=1` for OBS/NLE compositing
  - [360° Equirectangular Viewer (`viewer-prototype/`)](viewer-prototype/) — interactive 2:1 WebGL panoramic player
- **Original 10-Minute Score (MP3 in repo):** [`assets/audio/the-last-ocean-original-theme.mp3`](assets/audio/the-last-ocean-original-theme.mp3)
- **Local Masters (generated locally, ignored in git due to file size):**
  - `exports/THE_LAST_OCEAN_IN_SAN_FRANCISCO_Original_Theme_10min_Master.wav` (48 kHz / 24-bit stereo WAV)
  - `exports/THE_LAST_OCEAN_IN_SAN_FRANCISCO_Original_Theme_10min_Master.mp3` (192 kbps stereo MP3)
  - `exports/THE_LAST_OCEAN_IN_SAN_FRANCISCO_Original_Theme_YouTube_Master_1080p.mp4` (1920×1080 H.264)
  - `exports/THE_LAST_OCEAN_IN_SAN_FRANCISCO_Original_Theme_Archival_ProRes422.mov` (1920×1080 ProRes 422 + 24-bit PCM)

---

## Repository Structure

```text
.
├── index.html                        # Cinematic GitHub Pages exhibition & production hub
├── styles.css / app.js               # Abyssal blue, toxic green, emergency red UI + bubbles
├── assets/
│   ├── audio/                        # Published 10:00 MP3 master
│   └── gallery/                      # 12 curated 1920×1080 stills from the film
├── music/
│   ├── prompts.md                    # Exact Google Flow Music prompts & track URLs
│   └── generation-log.md             # Acoustic A/B comparison & mastering specification
├── production/
│   ├── screenplay.md                 # Complete 10:00 screenplay with exact timecodes
│   ├── director-treatment.md         # Visual grammar, optical containment & sonic arc
│   ├── shot-list.csv                 # 17-beat shot breakdown (360° & 16:9)
│   ├── storyboard-prompts.md         # 12 key visual beat prompts
│   ├── video-generation-prompts.md   # All 16 modular Google Flow prompts
│   ├── sound-map.md                  # Second-by-second sound map (inc. 04:30 3s silence)
│   ├── production-plan.md            # Physical 360° & synthetic workflow plan
│   ├── animal-safety-plan.md         # Strict zero-harm compliance protocol
│   ├── edit-plan.md                  # Hidden cuts, 180° roll & finishing specs
│   ├── premiere-timeline.xml         # Importable 18,000-frame (10:00 @ 30fps) XML
│   ├── subtitles-en.srt              # Verified English timed cues
│   ├── subtitles-ru.srt              # Verified Russian timed cues
│   ├── assumptions.md                # Transparent production assumptions
│   └── build-log.md                  # Verification & build log
├── research/
│   ├── san-francisco-social-context.md
│   ├── visual-and-sound-research.md
│   └── livestream-spectacle-and-ethics.md
├── release/
│   └── youtube-upload-package.md
├── livestream-overlay/               # Interactive 10-minute HUD prototype
└── viewer-prototype/                 # Interactive 2:1 WebGL 360° viewer
```

---

## Running Locally

```bash
python3 -m http.server 8787
```

Open:
- Website: `http://127.0.0.1:8787/`
- Livestream Overlay (transparent compositing): `http://127.0.0.1:8787/livestream-overlay/?transparent=1`
- 360° Equirectangular Viewer: `http://127.0.0.1:8787/viewer-prototype/`

---

## Animal Safety & AI Disclosure

No fish or marine organisms were ever deprived of oxygen, frightened, chased, or harmed. All imagery and oxygen-failure tension were constructed synthetically using **Google Flow**, **Google Flow Music**, lighting shifts, bubble VFX, and psychoacoustic sound design.
