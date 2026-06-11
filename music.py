import sys
import os
import time
import threading

# ── dependência ────────────────────────────────────────────────────────────────
try:
    import miniaudio
except ImportError:
    print("Instale miniaudio primeiro:  pip install miniaudio")
    sys.exit(1)

# ── dados ─────────────────────────────────────────────────────────────────────
TRACKS = [
    {
        "artist": "Lana Del Rey",
        "song":   "Video Games",
        "file":   "assets/music/lana.mp3",
        "verses": [
            {"en": "It's you, it's you, it's all for you, everything I do",        "pt": "É você, é você, é tudo por você, tudo o que faço"},
            {"en": "I tell you all the time, Heaven is a place on Earth with you",  "pt": "Eu te digo tempo todo, o paraíso é um lugar na Terra com você"},
            {"en": "Tell me all the things you wanna do",                           "pt": "Me diga todas as coisas que você quer fazer"},
            {"en": "I heard that you like the bad girls, honey, is that true?",     "pt": "Ouvi dizer que você gosta de garotas más, meu bem, é verdade?"},
            {"en": "It's better than I ever even knew",                             "pt": "É melhor do que eu imaginei"},
            {"en": "They say that the world was built for two",                     "pt": "Dizem que o mundo foi feito para dois"},
            {"en": "Only worth living if somebody is loving you",                   "pt": "Só vale a pena viver se alguém está te amando"},
        ],
    },
    {
        "artist": "Marvin Gaye",
        "song":   "Distant Lover",
        "file":   "assets/music/Marvin.mp3",
        "verses": [
            {"en": "Oh, baby, don't go",                                                                                         "pt": "Oh, meu bem, não vá"},
            {"en": "Please, come back, baby",                                                                                    "pt": "Por favor, volte meu bem"},
            {"en": "Something I want to say (lover, lover, lover)",                                                              "pt": "Tenho algo que quero dizer (amante, você ama ela, você ama ela)"},
            {"en": "When you left, you took all of me with you",                                                                 "pt": "Quando você partiu, você levou tudo de mim com você"},
            {"en": "My Lord, I wonder, do you want to hear me scream, plead and plead: Please? (Every moment)",                  "pt": "Meu senhor, eu me pergunto, você quer me ouvir gritar, implorar e implorar: Por favor? (Cada momento)"},
            {"en": "Oh please, baby (every moment)",                                                                             "pt": "Por favor, meu bem (cada momento)"},
            {"en": "Come back home, little girl (every moment)",                                                                 "pt": "Volte para casa, meu bem (cada momento)"},
            {"en": "Oh, baby (every moment)",                                                                                    "pt": "Oh, meu bem (cada momento)"},
            {"en": "Please",                                                                                                     "pt": "Por favor"},
        ],
    },
    {
        "artist": "Brent Faiyaz",
        "song":   "Target on My Chest",
        "file":   "assets/music/brent.mp3",
        "verses": [
            {"en": "If you can be honest, then I'll do anything",  "pt": "Se você puder ser honesto, eu faria qualquer coisa"},
            {"en": "I'll go all the way for you",                  "pt": "Eu iria até o fim por você"},
            {"en": "I'll jump off a plane",                        "pt": "Pularia de um avião"},
            {"en": "Target on my chest, for you",                  "pt": "Alvo no meu peito tudo por você"},
            {"en": "I got a target on my chest but I don't mind",  "pt": "Tenho um alvo no peito mas não me importo"},
            {"en": "Long as you're by my side",                    "pt": "Enquanto você estiver ao meu lado"},
            {"en": "I put it all on the line for you",             "pt": "Coloco tudo em risco por você"},
            {"en": "That's just what I do",                        "pt": "É só o que eu faço"},
        ],
    },
]

# ── helpers ───────────────────────────────────────────────────────────────────
def clear():
    os.system("cls" if os.name == "nt" else "clear")

def fmt(seconds):
    m = int(seconds) // 60
    s = int(seconds) % 60
    return f"{m}:{s:02d}"

def esc(s):
    return s.replace("'", "\\'")

# ── timer thread ──────────────────────────────────────────────────────────────
_stop_timer = threading.Event()

def live_timer(start_ref):
    while not _stop_timer.is_set():
        elapsed = time.time() - start_ref[0]
        print(f"\r  ⏱  {fmt(elapsed)}  ", end="", flush=True)
        time.sleep(0.1)

# ── sincronizador ─────────────────────────────────────────────────────────────
def sync_track(track):
    clear()
    print(f"\n  {track['artist']} — {track['song']}")
    print(f"  {len(track['verses'])} versos\n")

    audio_path = track["file"]
    has_audio = os.path.isfile(audio_path)
    device = None

    if has_audio:
        print("  [ENTER] para iniciar a música e o timer")
    else:
        print(f"  ⚠  Arquivo '{audio_path}' não encontrado — modo manual (sem áudio)")
        print("  [ENTER] para iniciar o timer")

    input()

    start_ref = [time.time()]

    if has_audio:
        try:
            stream = miniaudio.stream_file(audio_path)
            device = miniaudio.PlaybackDevice()
            device.start(stream)
        except Exception as e:
            print(f"  ⚠  Erro ao tocar o áudio: {e}")
            print("  Continuando em modo manual...\n")
            device = None

    _stop_timer.clear()
    t = threading.Thread(target=live_timer, args=(start_ref,), daemon=True)
    t.start()

    timestamps = []
    verses = track["verses"]

    print(f"\n  Aperte [ENTER] quando cada verso começar:\n")

    for i, verse in enumerate(verses):
        remaining = len(verses) - i
        print(f"\n  [{i+1}/{len(verses)}]  {verse['en']}")
        print(f"         {verse['pt']}")
        input()
        at = round(time.time() - start_ref[0])
        timestamps.append(at)
        print(f"  ✓  marcado em {fmt(at)}  ({remaining-1} restantes)")

    _stop_timer.set()

    if device:
        try:
            device.stop()
        except Exception:
            pass

    return timestamps

# ── gerador de código ─────────────────────────────────────────────────────────
def generate_js(track, timestamps):
    lines = []
    for v, at in zip(track["verses"], timestamps):
        en = esc(v["en"])
        pt = esc(v["pt"])
        lines.append(f"  {{ en: '{en}', pt: '{pt}', at: {at} }},")
    return "verses: [\n" + "\n".join(lines) + "\n],"

# ── menu principal ─────────────────────────────────────────────────────────────
def main():
    while True:
        clear()
        print("\n  ── Lyric Timestamp Tapper ──\n")
        for i, t in enumerate(TRACKS):
            print(f"  {i+1}. {t['artist']} — {t['song']}")
        print(f"  0. Sair\n")

        choice = input("  Escolha uma faixa: ").strip()
        if choice == "0":
            break
        if not choice.isdigit() or not (1 <= int(choice) <= len(TRACKS)):
            continue

        track = TRACKS[int(choice) - 1]
        timestamps = sync_track(track)

        clear()
        print(f"\n  ── Resultado: {track['artist']} — {track['song']} ──\n")
        js = generate_js(track, timestamps)
        print(js)

        print("\n\n  [ENTER] para voltar ao menu")
        input()

    print("\n  Até mais!\n")

if __name__ == "__main__":
    main()