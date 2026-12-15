import os
import subprocess

BASE = "/Volumes/Expansion 1/Antigravity /last-ocean-san-francisco"
RAW_V = os.path.join(BASE, "video/flow_raw")
OV = os.path.join(BASE, "overlays")
TMP = os.path.join(BASE, "qa_frames/tmp_movs")
EXP = os.path.join(BASE, "exports")
WAV = os.path.join(EXP, "THE_LAST_OCEAN_IN_SAN_FRANCISCO_Original_Theme_10min_Master.wav")

os.makedirs(TMP, exist_ok=True)
os.makedirs(EXP, exist_ok=True)

def run(cmd):
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Command failed:\n{' '.join(cmd)}\nSTDERR:\n{res.stderr}")
    return res

def prep_clip(clip_key, target_dur, fade_in=0.0, fade_out=0.0, crimson=False, pingpong=True):
    """Stretch 8s Flow clip smoothly via ping-pong or slow-cinema PTS scaling to target_dur at 1920x1080@30fps."""
    src = os.path.join(RAW_V, f"{clip_key}.mp4")
    # Use clean forward + reverse ping-pong when target_dur > 18s so motion never looks static or jump-cut!
    # Forward 7.6s at 0.5x = 15.2s; Forward+Reverse (15.2s) at 0.45-0.6x easily spans 25-45s organically!
    color_eq = "colorbalance=rs=0.32:gs=-0.14:bs=-0.18:rm=0.18:gm=-0.08:bm=-0.12" if crimson else "colorbalance=rs=-0.02:gs=0.01:bs=0.04"
    if pingpong and target_dur > 16.0:
        # 7.6s forward + 7.6s reverse = 15.2s natural ping-pong, slowed smoothly to target_dur
        pts_scale = target_dur / 15.2
        vf = (
            f"[0:v]trim=0.2:7.8,setpts=PTS-STARTPTS,scale=1920:1080:flags=lanczos[fwd];"
            f"[0:v]trim=0.2:7.8,setpts=PTS-STARTPTS,reverse,scale=1920:1080:flags=lanczos[rev];"
            f"[fwd][rev]concat=n=2:v=1:a=0,setpts=PTS*{pts_scale:.6f},fps=30,{color_eq},format=yuv420p,setsar=1"
        )
    else:
        pts_scale = target_dur / 7.6
        vf = f"[0:v]trim=0.2:7.8,setpts=(PTS-STARTPTS)*{pts_scale:.6f},scale=1920:1080:flags=lanczos,fps=30,{color_eq},format=yuv420p,setsar=1"
    if fade_in > 0:
        vf += f",fade=t=in:st=0:d={fade_in}"
    if fade_out > 0:
        vf += f",fade=t=out:st={target_dur - fade_out:.3f}:d={fade_out}"
    return vf

def render_segment(out_name, cmd_args):
    out_path = os.path.join(TMP, out_name)
    run(["ffmpeg", "-y"] + cmd_args + ["-an", "-c:v", "h264_videotoolbox", "-profile:v", "high", "-b:v", "12000k", "-pix_fmt", "yuv420p", out_path])
    dur = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=nw=1:nk=1", out_path]).decode().strip())
    print(f"Built {out_name}: {dur:.3f}s")
    return out_path

# MOVEMENT 1: Paradise (00:00 - 01:30 = 90.0s)
# 8.0s darkness + 50.0s clip01 + 32.0s clip02; ov_paradise_live at 40s-78s
m1_c1 = os.path.join(TMP, "m1_c1.mp4")
m1_c2 = os.path.join(TMP, "m1_c2.mp4")
run(["ffmpeg","-y","-i",f"{RAW_V}/clip01.mp4","-filter_complex",prep_clip("clip01", 52.0, fade_in=3.0),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","52.0",m1_c1])
run(["ffmpeg","-y","-i",f"{RAW_V}/clip02.mp4","-filter_complex",prep_clip("clip02", 34.0),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","34.0",m1_c2])
mov1 = render_segment("mov1.mp4", [
    "-f","lavfi","-t","8.0","-i","color=c=black:s=1920x1080:r=30",
    "-i", m1_c1,
    "-i", m1_c2,
    "-loop","1","-t","90.0","-i",f"{OV}/ov_paradise_live.png",
    "-filter_complex",
    "[1:v][2:v]xfade=transition=fade:duration=4.0:offset=48.0[tank];"
    "[0:v][tank]concat=n=2:v=1:a=0,trim=0:90.0,setpts=PTS-STARTPTS,format=rgba[base];"
    "[3:v]format=rgba,fade=t=in:st=40.0:d=1.0:alpha=1,fade=t=out:st=76.0:d=1.5:alpha=1[ov];"
    "[base][ov]overlay=0:0:enable='between(t,40.0,78.0)',format=yuv420p[v]",
    "-map","[v]","-t","90.0"
])

# MOVEMENT 2: The Other Aquarium (01:30 - 03:00 = 90.0s)
# 27s clip03 -> 2s hidden dark dip -> 33s clip04 -> 32s clip05
m2_c1 = os.path.join(TMP, "m2_c1.mp4")
m2_c2 = os.path.join(TMP, "m2_c2.mp4")
m2_c3 = os.path.join(TMP, "m2_c3.mp4")
run(["ffmpeg","-y","-i",f"{RAW_V}/clip03.mp4","-filter_complex",prep_clip("clip03", 28.0, fade_out=1.2),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","28.0",m2_c1])
run(["ffmpeg","-y","-i",f"{RAW_V}/clip04.mp4","-filter_complex",prep_clip("clip04", 35.0, fade_in=1.0),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","35.0",m2_c2])
run(["ffmpeg","-y","-i",f"{RAW_V}/clip05.mp4","-filter_complex",prep_clip("clip05", 33.0),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","33.0",m2_c3])
mov2 = render_segment("mov2.mp4", [
    "-i", m2_c1, "-i", m2_c2, "-i", m2_c3,
    "-filter_complex",
    "[0:v][1:v]xfade=transition=fadeblack:duration=2.5:offset=26.0[a];"
    "[a][2:v]xfade=transition=fade:duration=3.5:offset=57.0,trim=0:90.0,setpts=PTS-STARTPTS[v]",
    "-map","[v]","-t","90.0"
])

# MOVEMENT 3: Two Warnings (03:00 - 04:30 = 90.0s)
# 45s clip06 (+ ov_two_warnings 05s-38s) -> 45s clip07 (ending in dark coat pass 1.2s fadeout)
m3_c1 = os.path.join(TMP, "m3_c1.mp4")
m3_c2 = os.path.join(TMP, "m3_c2.mp4")
run(["ffmpeg","-y","-i",f"{RAW_V}/clip06.mp4","-filter_complex",prep_clip("clip06", 47.0),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","47.0",m3_c1])
run(["ffmpeg","-y","-i",f"{RAW_V}/clip07.mp4","-filter_complex",prep_clip("clip07", 47.0, fade_out=1.2),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","47.0",m3_c2])
mov3 = render_segment("mov3.mp4", [
    "-i", m3_c1, "-i", m3_c2,
    "-loop","1","-t","90.0","-i",f"{OV}/ov_two_warnings.png",
    "-filter_complex",
    "[0:v][1:v]xfade=transition=fade:duration=4.0:offset=43.0,trim=0:90.0,setpts=PTS-STARTPTS,format=rgba[base];"
    "[2:v]format=rgba,fade=t=in:st=5.0:d=0.6:alpha=1,fade=t=out:st=40.0:d=1.2:alpha=1[ov];"
    "[base][ov]overlay=0:0:enable='between(t,5.0,42.0)',format=yuv420p[v]",
    "-map","[v]","-t","90.0"
])

# MOVEMENT 4: Failure (04:30 - 06:30 = 120.0s)
# 3.0s dark pause (hidden cut) + 37s clip08 (crimson shift) + 42s clip09 + 42s clip10
# ov_failure_1 (65s - 88s => 05:35-05:58), ov_failure_2 (88s - 120s => 05:58-06:30)
m4_c1 = os.path.join(TMP, "m4_c1.mp4")
m4_c2 = os.path.join(TMP, "m4_c2.mp4")
m4_c3 = os.path.join(TMP, "m4_c3.mp4")
run(["ffmpeg","-y","-i",f"{RAW_V}/clip08.mp4","-filter_complex",prep_clip("clip08", 40.0, fade_in=0.8, crimson=True),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","40.0",m4_c1])
run(["ffmpeg","-y","-i",f"{RAW_V}/clip09.mp4","-filter_complex",prep_clip("clip09", 43.0, crimson=True),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","43.0",m4_c2])
run(["ffmpeg","-y","-i",f"{RAW_V}/clip10.mp4","-filter_complex",prep_clip("clip10", 42.0, crimson=True),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","42.0",m4_c3])
mov4 = render_segment("mov4.mp4", [
    "-f","lavfi","-t","3.0","-i","color=c=black:s=1920x1080:r=30",
    "-i", m4_c1, "-i", m4_c2, "-i", m4_c3,
    "-loop","1","-t","120.0","-i",f"{OV}/ov_failure_1.png",
    "-loop","1","-t","120.0","-i",f"{OV}/ov_failure_2.png",
    "-filter_complex",
    "[1:v][2:v]xfade=transition=fade:duration=4.0:offset=36.0[a];"
    "[a][3:v]xfade=transition=fade:duration=4.0:offset=75.0[tank];"
    "[0:v][tank]concat=n=2:v=1:a=0,trim=0:120.0,setpts=PTS-STARTPTS,format=rgba[base];"
    "[4:v]format=rgba,fade=t=in:st=65.0:d=0.6:alpha=1,fade=t=out:st=87.2:d=0.8:alpha=1[ov1];"
    "[5:v]format=rgba,fade=t=in:st=88.0:d=0.6:alpha=1[ov2];"
    "[base][ov1]overlay=0:0:enable='between(t,65.0,88.2)'[b1];"
    "[b1][ov2]overlay=0:0:enable='between(t,88.0,120.0)',format=yuv420p[v]",
    "-map","[v]","-t","120.0"
])

# MOVEMENT 5: Content (06:30 - 08:00 = 90.0s)
# 32s clip11 -> 32s clip12 -> 32s clip13 + ov_content_overload (02s - 90s)
m5_c1 = os.path.join(TMP, "m5_c1.mp4")
m5_c2 = os.path.join(TMP, "m5_c2.mp4")
m5_c3 = os.path.join(TMP, "m5_c3.mp4")
run(["ffmpeg","-y","-i",f"{RAW_V}/clip11.mp4","-filter_complex",prep_clip("clip11", 32.0),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","32.0",m5_c1])
run(["ffmpeg","-y","-i",f"{RAW_V}/clip12.mp4","-filter_complex",prep_clip("clip12", 33.0),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","33.0",m5_c2])
run(["ffmpeg","-y","-i",f"{RAW_V}/clip13.mp4","-filter_complex",prep_clip("clip13", 33.0),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","33.0",m5_c3])
mov5 = render_segment("mov5.mp4", [
    "-i", m5_c1, "-i", m5_c2, "-i", m5_c3,
    "-loop","1","-t","90.0","-i",f"{OV}/ov_content_overload.png",
    "-filter_complex",
    "[0:v][1:v]xfade=transition=fade:duration=4.0:offset=28.0[a];"
    "[a][2:v]xfade=transition=fade:duration=4.0:offset=57.0,trim=0:90.0,setpts=PTS-STARTPTS,format=rgba[base];"
    "[3:v]format=rgba,fade=t=in:st=2.0:d=0.6:alpha=1[ov];"
    "[base][ov]overlay=0:0:enable='between(t,2.0,90.0)',format=yuv420p[v]",
    "-map","[v]","-t","90.0"
])

# MOVEMENT 6: Rescue (08:00 - 09:15 = 75.0s)
# 32s clip14 (violent bubbles) -> 47s clip15 (caretaker smile + out-of-focus ambulance)
# ov_rescue_celebration from 22s to 65s (08:22 - 09:05)
m6_c1 = os.path.join(TMP, "m6_c1.mp4")
m6_c2 = os.path.join(TMP, "m6_c2.mp4")
run(["ffmpeg","-y","-i",f"{RAW_V}/clip14.mp4","-filter_complex",prep_clip("clip14", 32.0),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","32.0",m6_c1])
run(["ffmpeg","-y","-i",f"{RAW_V}/clip15.mp4","-filter_complex",prep_clip("clip15", 47.0),"-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","47.0",m6_c2])
mov6 = render_segment("mov6.mp4", [
    "-i", m6_c1, "-i", m6_c2,
    "-loop","1","-t","75.0","-i",f"{OV}/ov_rescue_celebration.png",
    "-filter_complex",
    "[0:v][1:v]xfade=transition=fade:duration=4.0:offset=28.0,trim=0:75.0,setpts=PTS-STARTPTS,format=rgba[base];"
    "[2:v]format=rgba,fade=t=in:st=22.0:d=0.7:alpha=1,fade=t=out:st=64.0:d=1.2:alpha=1[ov];"
    "[base][ov]overlay=0:0:enable='between(t,22.0,66.0)',format=yuv420p[v]",
    "-map","[v]","-t","75.0"
])

# MOVEMENT 7: The Last Ocean (09:15 - 10:00 = 45.0s)
# 31.0s clip16 with continuous 180-degree horizon roll (rotate=PI*min(1,t/29)) -> HARD CUT to 14.0s black + 3 title stages
m7_ocean = os.path.join(TMP, "m7_ocean.mp4")
run([
    "ffmpeg","-y","-i",f"{RAW_V}/clip16.mp4",
    "-filter_complex",
    "[0:v]trim=0.2:7.8,setpts=PTS-STARTPTS,scale=1920:1080:flags=lanczos[fwd];"
    "[0:v]trim=0.2:7.8,setpts=PTS-STARTPTS,reverse,scale=1920:1080:flags=lanczos[rev];"
    "[fwd][rev]concat=n=2:v=1:a=0,setpts=PTS*(31.0/15.2),fps=30,scale=2260:1272:flags=lanczos,"
    "rotate='PI*min(1,t/29.0)':ow=1920:oh=1080:fillcolor=black,format=yuv420p,setsar=1[v]",
    "-map","[v]","-an","-c:v","h264_videotoolbox","-b:v","12000k","-t","31.0",m7_ocean
])
mov7 = render_segment("mov7.mp4", [
    "-i", m7_ocean,
    "-loop","1","-t","4.5","-i",f"{OV}/ov_final_title_1.png",
    "-loop","1","-t","4.5","-i",f"{OV}/ov_final_title_2.png",
    "-loop","1","-t","5.0","-i",f"{OV}/ov_final_title_3.png",
    "-filter_complex",
    "[1:v]fps=30,format=yuv420p,setsar=1[t1];"
    "[2:v]fps=30,format=yuv420p,setsar=1[t2];"
    "[3:v]fps=30,format=yuv420p,setsar=1[t3];"
    "[0:v][t1][t2][t3]concat=n=4:v=1:a=0,trim=0:45.0,setpts=PTS-STARTPTS[v]",
    "-map","[v]","-t","45.0"
])

# Concat all 7 movements cleanly via concat demuxer
concat_list = os.path.join(TMP, "concat.txt")
with open(concat_list, "w") as f:
    for m in [mov1, mov2, mov3, mov4, mov5, mov6, mov7]:
        f.write(f"file '{m}'\n")

YT_OUT = os.path.join(EXP, "THE_LAST_OCEAN_IN_SAN_FRANCISCO_Original_Theme_YouTube_Master_1080p.mp4")
ARCH_OUT = os.path.join(EXP, "THE_LAST_OCEAN_IN_SAN_FRANCISCO_Original_Theme_Archival_ProRes422.mov")

print("Encoding YouTube 1080p H.264 Master...")
run([
    "ffmpeg","-y","-f","concat","-safe","0","-i",concat_list,"-i",WAV,
    "-map","0:v","-map","1:a",
    "-c:v","h264_videotoolbox","-profile:v","high","-b:v","8000k","-pix_fmt","yuv420p","-movflags","+faststart",
    "-c:a","aac","-b:a","320k","-ar","48000","-ac","2",
    "-t","600.0", YT_OUT
])

print("Encoding Archival ProRes 422 + 24-bit PCM Master...")
run([
    "ffmpeg","-y","-f","concat","-safe","0","-i",concat_list,"-i",WAV,
    "-map","0:v","-map","1:a",
    "-c:v","prores_videotoolbox","-profile:v","2","-pix_fmt","yuv422p10le",
    "-c:a","pcm_s24le","-ar","48000","-ac","2",
    "-t","600.0", ARCH_OUT
])

print("BOTH MASTERS COMPLETED!")
