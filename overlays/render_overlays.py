import os
import subprocess

OUT_DIR = "/Volumes/Expansion 1/Antigravity /last-ocean-san-francisco/overlays"
CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
os.makedirs(OUT_DIR, exist_ok=True)

COMMON_STYLE = """
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@600;700&family=Space+Grotesk:wght@600;700&display=swap');
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body {
  width: 1920px; height: 1080px; overflow: hidden;
  background: transparent !important;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  -webkit-font-smoothing: antialiased;
  color: #F4F7FB;
}
.hud-top {
  position: fixed; top: 44px; left: 56px; right: 56px;
  display: flex; justify-content: space-between; align-items: center;
}
.cluster { display: flex; align-items: center; gap: 14px; }
.live-pill {
  display: inline-flex; align-items: center; gap: 10px;
  background: #FF2A3B; color: #FFFFFF;
  font-weight: 800; font-size: 20px; letter-spacing: 0.08em;
  padding: 10px 20px; border-radius: 10px;
  box-shadow: 0 10px 28px rgba(255, 42, 59, 0.4);
}
.dot { width: 11px; height: 11px; border-radius: 50%; background: #FFFFFF; }
.chip {
  background: rgba(4, 12, 22, 0.78);
  border: 1.5px solid rgba(255, 255, 255, 0.16);
  padding: 10px 20px; border-radius: 10px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 20px; font-weight: 700;
}
.chip.green { color: #00FF88; border-color: rgba(0, 255, 136, 0.42); }
.chip.red { color: #FF7B86; border-color: rgba(255, 42, 59, 0.52); background: rgba(28, 4, 8, 0.86); }
.chat-box {
  position: fixed; right: 56px; bottom: 56px; width: 470px;
  background: rgba(4, 12, 22, 0.78);
  border: 1.5px solid rgba(255, 255, 255, 0.16);
  border-radius: 16px; padding: 20px 24px;
  display: flex; flex-direction: column; gap: 12px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
}
.chat-head {
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px; font-weight: 700; letter-spacing: 0.1em; color: #8CB3D9;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12); padding-bottom: 10px;
}
.msg {
  font-size: 22px; font-weight: 500; line-height: 1.35;
  background: rgba(255, 255, 255, 0.05);
  padding: 11px 16px; border-radius: 10px;
}
.msg strong { color: #7CC4FF; margin-right: 8px; font-weight: 700; }
.msg.hype strong { color: #00FF88; }
.alert-panel {
  position: fixed; top: 128px; left: 56px;
  display: flex; flex-direction: column; gap: 16px;
}
.alert {
  padding: 18px 28px; border-radius: 12px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 25px; font-weight: 700;
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.65);
}
.alert.red {
  background: rgba(28, 4, 8, 0.90);
  border-left: 7px solid #FF2A3B; border-top: 1.5px solid rgba(255, 42, 59, 0.5);
  color: #FFE5E8;
}
.alert.green {
  background: rgba(4, 24, 16, 0.90);
  border-left: 7px solid #00FF88; border-top: 1.5px solid rgba(0, 255, 136, 0.5);
  color: #D8FFEC;
}
"""

def page(body_html):
    return f"<!DOCTYPE html><html><head><meta charset='utf-8'><style>{COMMON_STYLE}</style></head><body>{body_html}</body></html>"

overlays = {
    "ov_paradise_live": page("""
      <div class="hud-top">
        <div class="cluster">
          <div class="live-pill"><span class="dot"></span>LIVE</div>
          <div class="chip">PACIFIC HABITAT CAM · SF-04</div>
          <div class="chip green">Viewers: 143</div>
        </div>
      </div>
      <div class="chat-box">
        <div class="chat-head">LIVE CHAT</div>
        <div class="msg"><strong>@sea_glass</strong>So peaceful.</div>
        <div class="msg"><strong>@mission_night</strong>I wish I lived there.</div>
        <div class="msg"><strong>@marina_fog</strong>This is better than therapy.</div>
      </div>
    """),

    "ov_two_warnings": page("""
      <div class="hud-top">
        <div class="cluster">
          <div class="live-pill"><span class="dot"></span>LIVE</div>
          <div class="chip green">1,000,000 viewers</div>
        </div>
      </div>
      <div class="alert-panel">
        <div class="alert red">AQUARIUM ALERT: Oxygen level critical.</div>
        <div class="alert green">STREAM UPDATE: 1,000,000 viewers.</div>
      </div>
    """),

    "ov_failure_1": page("""
      <div class="hud-top">
        <div class="cluster">
          <div class="live-pill"><span class="dot"></span>LIVE</div>
          <div class="chip green">Viewers: 1,800,000</div>
        </div>
        <div class="chip red">OXYGEN LEVEL: CRITICAL</div>
      </div>
      <div class="chat-box">
        <div class="chat-head">LIVE CHAT · SURGING</div>
        <div class="msg"><strong>@bay_watcher</strong>Is this real?</div>
        <div class="msg"><strong>@k_chen_sf</strong>What happened?</div>
        <div class="msg hype"><strong>@algo_pulse</strong>Don't stop the stream.</div>
      </div>
    """),

    "ov_failure_2": page("""
      <div class="hud-top">
        <div class="cluster">
          <div class="live-pill"><span class="dot"></span>LIVE</div>
          <div class="chip green">Viewers: 3,400,000</div>
        </div>
        <div class="chip red">OXYGEN FAILURE · 0% FLOW</div>
      </div>
      <div class="chat-box">
        <div class="chat-head">LIVE CHAT · VIRAL PEAK</div>
        <div class="msg hype"><strong>@neon_transit</strong>This is incredible.</div>
        <div class="msg"><strong>@soma_worker</strong>Someone help them.</div>
        <div class="msg hype"><strong>@viral_feed</strong>🔥🔥🔥</div>
      </div>
    """),

    "ov_content_overload": page("""
      <div class="hud-top">
        <div class="cluster">
          <div class="live-pill"><span class="dot"></span>LIVE</div>
          <div class="chip green">Viewers: 4,120,890</div>
          <div class="chip green">DONATIONS: $184,210</div>
        </div>
        <div class="chip red">AQUARIUM ALERT: OXYGEN CRITICAL</div>
      </div>
      <div class="alert-panel">
        <div class="alert red">AQUARIUM ALERT: Oxygen level critical.</div>
      </div>
      <div style="position:fixed;right:74px;bottom:410px;font-size:38px;letter-spacing:10px;filter:drop-shadow(0 6px 18px rgba(0,0,0,0.6));">
        ❤️ 😂 🔥 ❤️ 😮 🔥
      </div>
      <div class="chat-box">
        <div class="chat-head">LIVE CHAT · MONETIZED</div>
        <div class="msg hype"><strong>@clip_archive</strong>4.1M watching right now!</div>
        <div class="msg hype"><strong>@tech_feed</strong>Best content on the internet 🔥</div>
        <div class="msg hype"><strong>@donor_88</strong>Sent $500 · Don't stop the stream!</div>
      </div>
    """),

    "ov_rescue_celebration": page("""
      <div class="hud-top">
        <div class="cluster">
          <div class="live-pill"><span class="dot"></span>LIVE</div>
          <div class="chip green">Viewers: 4,760,400</div>
          <div class="chip green">DONATIONS: $489,320</div>
        </div>
        <div class="chip green">OXYGEN RESTORED · 100%</div>
      </div>
      <div class="chat-box">
        <div class="chat-head">LIVE CHAT · CELEBRATION</div>
        <div class="msg hype"><strong>@hero_alerts</strong>HERO!</div>
        <div class="msg hype"><strong>@ocean_fan99</strong>They survived!</div>
        <div class="msg hype"><strong>@tech_optimist</strong>Humanity restored.</div>
        <div class="msg hype"><strong>@sf_live_bot</strong>Best stream ever.</div>
      </div>
    """),

    "ov_final_title_1": page("""
      <div style="width:1920px;height:1080px;background:#000000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;text-align:center;padding:80px;">
        <div style="font-family:'Space Grotesk',sans-serif;font-size:48px;font-weight:700;letter-spacing:0.06em;color:#FFFFFF;">
          THE LAST OCEAN IN SAN FRANCISCO IS STILL ONLINE.
        </div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:26px;font-weight:700;color:#00FF88;letter-spacing:0.04em;">
          LIVE VIEWERS: 4,892,104
        </div>
      </div>
    """),

    "ov_final_title_2": page("""
      <div style="width:1920px;height:1080px;background:#000000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;text-align:center;padding:80px;">
        <div style="font-family:'Space Grotesk',sans-serif;font-size:48px;font-weight:700;letter-spacing:0.06em;color:#FFFFFF;">
          THE LAST OCEAN IN SAN FRANCISCO IS STILL ONLINE.
        </div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:26px;font-weight:700;color:#00FF88;letter-spacing:0.04em;">
          LIVE VIEWERS: 4,918,440
        </div>
      </div>
    """),

    "ov_final_title_3": page("""
      <div style="width:1920px;height:1080px;background:#000000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;text-align:center;padding:80px;">
        <div style="font-family:'Space Grotesk',sans-serif;font-size:48px;font-weight:700;letter-spacing:0.06em;color:#FFFFFF;">
          THE LAST OCEAN IN SAN FRANCISCO IS STILL ONLINE.
        </div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:26px;font-weight:700;color:#00FF88;letter-spacing:0.04em;">
          LIVE VIEWERS: 4,947,812
        </div>
        <div style="margin-top:34px;font-size:19px;line-height:1.65;color:rgba(244,247,251,0.72);font-weight:500;">
          Created by Igor Alexandrov &middot; Konstantin Kondintsev (Kostya &ldquo;Krispikroll&rdquo;) &middot; Zhan Petrov<br/>
          Music created with Google Flow Music &middot; Visual development created with Google Flow
        </div>
      </div>
    """),
}

for name, html in overlays.items():
    hp = os.path.join(OUT_DIR, f"{name}.html")
    pp = os.path.join(OUT_DIR, f"{name}.png")
    with open(hp, "w", encoding="utf-8") as f:
        f.write(html)
    cmd = [
        CHROME_BIN,
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--default-background-color=00000000",
        "--window-size=1920,1080",
        "--virtual-time-budget=3500",
        f"--screenshot={pp}",
        f"file://{hp}",
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Failed {name}: {res.stderr}")
    print(f"Rendered {name}.png")
