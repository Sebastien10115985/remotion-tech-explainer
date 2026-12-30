"""
把每一幕的字幕文案转成 AI 旁白，输出到 public/audio/<no>.mp3。

用法（Windows，项目根目录下）：
    python scripts/make_narration.py

依赖：pip install edge-tts
改了 src/data/chinaPages.ts 里的 caption 之后重跑这个脚本，音频就跟着变；
ChinaPages.tsx 会按幕号自动找 public/audio/<no>.mp3，文件名不用改。

音色：zh-CN-YunxiNeural 是「清亮年轻男声」，语速轻快，偏访谈/讲解感。
想换沉稳纪录片腔就改 VOICE 为 zh-CN-YunjianNeural，播音腔用 zh-CN-YunyangNeural，
语速改 RATE（"-4%" 表示慢 4%）。
"""

import asyncio
import pathlib
import re
import sys

import edge_tts

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ROOT / "src" / "data" / "chinaPages.ts"
OUT_DIR = ROOT / "public" / "audio"

VOICE = "zh-CN-YunxiNeural"
RATE = "-4%"

# 结语那页没有字幕（画面直接是那几行大字），旁白就念画面上的话
MANUAL = {
    "15": (
        "景气在 AI 硬件，钱被汪汪队割走了。等风来。"
        "所以，股票交易不能只看基本面，还有资金博弈。"
    ),
}

# 念不出来/念错的符号：负号要念"负"，不然 TTS 直接吞掉；+104% 念成"增长 104%"
SPOKEN = {
    "-100": "负 100",
    "+104%": "增长 104%",
}


def scenes() -> list[tuple[str, str]]:
    """从 chinaPages.ts 里抠出 (幕号, 字幕) 列表，顺序就是成片顺序"""
    text = PAGES.read_text(encoding="utf-8")
    found: list[tuple[str, str]] = []
    for block in re.findall(r"\{([^{}]*)\}", text, re.S):
        no = re.search(r"no:\s*'(\d+)'", block)
        cap = re.search(r"caption:\s*'([^']*)'", block)
        if not no or cap is None:
            continue
        found.append((no.group(1), cap.group(1).strip()))
    found.sort(key=lambda x: x[0])
    return found


async def render(no: str, text: str) -> None:
    path = OUT_DIR / f"{no}.mp3"
    tts = edge_tts.Communicate(text, VOICE, rate=RATE)
    await tts.save(str(path))
    size = path.stat().st_size // 1024
    print(f"{no}  {size:>5} KB  {text}")


async def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    items = scenes()
    if not items:
        sys.exit("没有从 chinaPages.ts 里解析到任何一幕，检查一下文件格式")

    for no, caption in items:
        text = MANUAL.get(no) or caption
        # 字幕里用 \n 手动断行的，念的时候按逗号处理（别把反斜杠念出来，也别念出两个逗号）
        text = text.replace("：\\n", "：").replace("，\\n", "，").replace("\\n", "，")
        for k, v in SPOKEN.items():
            text = text.replace(k, v)
        if not text:
            print(f"{no}  跳过（没有字幕文案）")
            continue
        await render(no, text)


if __name__ == "__main__":
    asyncio.run(main())
