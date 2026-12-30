r"""
把 make_narration.py 生成的原始旁白（public/audio_raw/）剪掉首尾静音，
输出干净版到 public/audio/，供 ChinaPages.tsx 直接引用。

用法（项目根目录，Windows）：
    & "$env:TEMP\tts-venv\Scripts\python.exe" scripts\trim_narration.py

做法：先用 ffmpeg silencedetect 量出真正的说话起点/终点，
再用 -ss / -to 精确裁切（语音前留 0.06s、语音后留 0.14s，
这点留白能保住尾音的气口，不会被剪出突兀的断口）。
FFmpeg 必须在 PATH 里。
"""

import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "audio_raw"
DST = ROOT / "public" / "audio"

HEAD_KEEP = 0.06
TAIL_KEEP = 0.14
THRESHOLD_DB = -50


def duration(path: pathlib.Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    return float(out)


def speech_span(path: pathlib.Path) -> tuple[float, float]:
    """返回 (说话起点, 说话终点)，量不到就当整条都是语音"""
    total = duration(path)
    proc = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", str(path),
         "-af", f"silencedetect=n={THRESHOLD_DB}dB:d=0.10", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    log = proc.stderr
    ends = [float(x) for x in re.findall(r"silence_end:\s*([\d.]+)", log)]
    starts = [float(x) for x in re.findall(r"silence_start:\s*([\d.]+)", log)]
    onset = 0.0
    if log.count("silence_start: 0") or (starts and starts[0] < 0.01):
        onset = ends[0] if ends else 0.0
    finish = starts[-1] if starts else total
    if finish <= onset:
        return 0.0, total
    return onset, finish


def main() -> None:
    if not SRC.is_dir():
        sys.exit("找不到 public/audio_raw，先把原始旁白生成到那里")
    DST.mkdir(parents=True, exist_ok=True)
    for mp3 in sorted(SRC.glob("*.mp3")):
        total = duration(mp3)
        onset, finish = speech_span(mp3)
        start = max(0.0, onset - HEAD_KEEP)
        end = min(total, finish + TAIL_KEEP)
        target = DST / mp3.name
        subprocess.run(
            ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
             "-ss", f"{start:.3f}", "-to", f"{end:.3f}", "-i", str(mp3),
             "-c:a", "libmp3lame", "-b:a", "128k", str(target)],
            check=True,
        )
        print(f"{mp3.stem}  语音 {onset:.2f}-{finish:.2f}s / 原长 {total:.2f}s "
              f"→ 成品 {duration(target):.2f}s")


if __name__ == "__main__":
    main()
