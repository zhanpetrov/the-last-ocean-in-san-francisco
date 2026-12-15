# GOOGLE FLOW MUSIC — ACOUSTIC A/B COMPARISON & MASTERING LOG
**Project:** *THE LAST OCEAN IN SAN FRANCISCO*  
**Final Master Duration:** `10:00.000` (`600.000s`), `48 kHz / 24-bit Stereo WAV` + `192 kbps MP3` (`-14 LUFS`, `-1.0 dBTP`)

---

## 1. Measured Acoustic Comparison (All 10 Generated Candidates)

Every track was measured directly from `audio/flow_music_raw/*.m4a` using `ffprobe` and `ffmpeg` (`16 kHz` mono PCM RMS, `80 Hz` lowpass sub-bass energy share, `1.5 kHz` highpass detail share, and 20-second RMS dynamic envelopes):

| Key | Title | Dur (s) | RMS (dB) | Crest (dB) | Sub <80Hz | Hi >1.5kHz | 20s RMS Envelope (dB) | Status |
|---|---|---:|---:|---:|---:|---:|---|---|
| **M1A** | *Submerged Glass* | `176.85` | `-15.46` | `15.46` | `69.4%` | `12.05%` | `-26.4, -17.3, -15.4, -14.0, -14.3, -14.3` | **SELECTED (M1)** |
| **M1B** | *Abyssal Hum* | `113.13` | `-14.99` | `14.99` | `78.2%` | `7.26%` | `-16.9, -13.3, -13.0, -13.1, -18.9, -32.5` | Rejected (early fade & less glass shimmer) |
| **M2** | *Submerged Neon* | `213.78` | `-15.19` | `15.19` | `74.5%` | — | Continuous urban reflection drift | **SELECTED (M2)** |
| **M3** | *Pitch Drift* | `195.97` | `-15.15` | `15.15` | `70.1%` | — | Mounting pump & alert tension | **SELECTED (M3)** |
| **M4A** | *Abyssal Asphyxia* | `204.39` | `-14.87` | `14.87` | `74.8%` | `14.72%` | `-18.0, -16.2, -15.5, -14.3, -14.1, -13.9` | **SELECTED (M4)** |
| **M4B** | *Abyssal Terror* | `186.15` | `-14.88` | `14.88` | `74.0%` | `15.44%` | `-17.9, -14.4, -14.0, -14.1, -14.3, -14.8` | Rejected (plateaus early) |
| **M5A** | *Static Surge* | `208.81` | `-15.30` | `15.30` | `71.8%` | `22.16%` | `-16.5, -15.1, -14.3, -14.4, -14.8, -15.0` | **SELECTED (M5)** |
| **M5B** | *Suffocating Digital Spectacle* | `149.80` | `-15.03` | `14.54` | `74.6%` | `16.93%` | `-17.9, -14.5, -13.1, -16.5, -15.3, -12.9` | Rejected (mid-section dip) |
| **M6** | *Hollow Void* | `198.51` | `-15.15` | `15.14` | `73.2%` | — | Violent bubble surge & cold chime | **SELECTED (M6)** |
| **M7** | *Filter Hum* | `196.20` | `-14.83` | `14.83` | `74.8%` | — | Stark mechanical filter stillness | **SELECTED (M7)** |

---

## 2. Selection Rationale
1. **M1A over M1B:** `M1A` naturally emerges from `-26.4 dB` into `-14.0 dB` over the first 80 seconds with crisp >1.5 kHz crystalline refraction (`12.05%`), matching the screenplay's slow emergence from darkness (`00:00–00:08`) into cold aquatic beauty (`00:08–01:30`).
2. **M4A over M4B:** `M4A` exhibits a true monotonic energy ramp (`-18.0 dB` → `-13.9 dB`) with higher sub-80 Hz physical pressure (`74.8%`), maximizing the sensation of mounting oxygen starvation after the **3.0-second dead silence (`04:30–04:33`)**.
3. **M5A over M5B:** `M5A` carries `22.16%` high-frequency energy (piercing server fans, alarm pulses, and frantic digital clicks) without mid-section energy dips, sustaining continuous overload from `06:30` to `08:00`.

---

## 3. 10:00.000 Master Assembly Architecture
- **`00:00.0 – 01:30.0` (90.0s):** `M1A_Submerged_Glass` (`0:00–1:30`), subtly anchored by a synthesized `-28 dB` mechanical `58 Hz` aquarium pump drone for uninterrupted physical continuity.
- **`01:30.0 – 03:00.0` (90.0s):** `4.0s` equal-power crossfade into `M2_Submerged_Neon`.
- **`03:00.0 – 04:30.0` (90.0s):** `4.0s` equal-power crossfade into `M3_Pitch_Drift`, ending on an abrupt mechanical cut at `04:30.000`.
- **`04:30.0 – 04:33.0` (3.0s):** **Absolute dead silence (`-inf dBFS`)** as the aquarium filter stops.
- **`04:33.0 – 06:30.0` (117.0s):** Subtle `38 Hz` infrasound swell (`04:33–04:41`) leading directly into `M4A_Abyssal_Asphyxia`.
- **`06:30.0 – 08:00.0` (90.0s):** `3.0s` equal-power crossfade into `M5A_Static_Surge`.
- **`08:00.0 – 09:15.0` (75.0s):** Sharp mechanical entry into `M6_Hollow_Void`.
- **`09:15.0 – 10:00.0` (45.0s):** `3.0s` equal-power crossfade into `M7_Filter_Hum` (no ocean waves), fading cleanly at `09:56.0–10:00.000`.
