#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
LOOKISM: Двойная жизнь — скрипт создания папок.
Запускай с Linux (обычный терминал или Termux на телефоне):

    python3 setup_folders.py            # авто-выбор пути
    python3 setup_folders.py --path /storage/emulated/0/Games   # свой путь

Что делает: создаёт структуру папок игры (сама игра кладётся в game/,
скриншоты — в screenshots/, правки сюжета — в mods/).
Ничего не удаляет и ничего не перезаписывает.
"""

import argparse
import os
import sys
import shutil

SUBDIRS = [
    "game",            # сюда распаковываются файлы игры (index.html и папки css/ js/)
    "mods",            # правки сюжета: свои ep8.js, свои сцены
    "saves",           # резервные копии сохранений (localStorage не переносится, но привычка полезна)
    "screenshots",     # скриншоты из игры
    "music",           # сюда можно положить свои треки (подключение в mods/README)
    "docs",            # заметки по прохождению
]

def is_termux():
    return "com.termux" in os.environ.get("PREFIX", "") or "termux" in sys.executable.lower()

def default_base():
    if is_termux():
        shared = "/storage/emulated/0"
        if not os.path.isdir(shared):
            return None
        return os.path.join(shared, "Games")
    return os.getcwd()

def main():
    ap = argparse.ArgumentParser(description="Создание папок игры LOOKISM: Двойная жизнь")
    ap.add_argument("--path", help="где создать папку LookismFanGame (по умолчанию: авто)")
    args = ap.parse_args()

    base = args.path or default_base()
    if base is None:
        print("[!] Termux: нет доступа к общей памяти. Выполни один раз:")
        print("    termux-setup-storage")
        print("и разреши доступ, затем запусти скрипт снова.")
        sys.exit(1)

    root = os.path.join(base, "LookismFanGame")
    created, existed = [], []
    for sub in SUBDIRS:
        d = os.path.join(root, sub)
        if os.path.isdir(d):
            existed.append(sub)
        else:
            os.makedirs(d, exist_ok=True)
            created.append(sub)

    print("=" * 54)
    print("LOOKISM: Двойная жизнь — структура создана")
    print("=" * 54)
    print(f"Корень: {root}\n")
    for name in sorted(os.listdir(root)):
        marker = "+" if name in created else " "
        kind = "dir " if os.path.isdir(os.path.join(root, name)) else "file"
        print(f" {marker} {kind} {name}/")
    print()
    print("Дальше:")
    print(f"  1) Скачай ZIP репозитория и распакуй файлы игры в: {root}/game/")
    print("     (там должны лежать index.html, css/, js/)")
    print("  2) Открой game/index.html в браузере телефона — играй.")
    print("  3) Свои правки сюжета клади в mods/ (пример внутри README репозитория).")
    if existed:
        print("\n(i) Часть папок уже существовала — они не тронуты.")

if __name__ == "__main__":
    main()
