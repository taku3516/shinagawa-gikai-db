#!/usr/bin/env python3
"""オフライン用に端末へ保存するファイルの一覧（sw-manifest.json）を作る。

公開ファイルの組み立て（build_pages.py）と、新着RSS・収録件数の生成
（build_civic_feeds.mjs）の「あと」に実行する。あとでファイルが書き換わると、
一覧の指紋と中身が食い違うため。

やること:
  1. 保存対象のファイルごとに内容の指紋（SHA-256の先頭）を取り、sw-manifest.json に書く
  2. sw.js の版（BUILD_VERSION）に、一覧全体の指紋を差し込む
     ブラウザは sw.js の中身が変わったときだけ更新を始めるので、
     保存対象が変わったときだけ sw.js が変わるようにしている

使い方: python3 scripts/build_offline_manifest.py _site
"""

from argparse import ArgumentParser
import hashlib
import json
from pathlib import Path

# sw.js の中の差し込み先。
PLACEHOLDER = "__BUILD_VERSION__"

# 保存するファイルの種類。画面とデータに使うものだけにする。
SAVED_SUFFIXES = {
    ".html", ".js", ".css", ".json", ".png", ".svg", ".webmanifest", ".ico",
}

# 保存しないもの。
#   data/minutes/  会議録全文。約500MBあり、開いた会期だけ実行時に保存する
#   exports/       KML・iCalの書き出し。ダウンロード用で、画面の表示には使わない
EXCLUDED_DIRECTORIES = ("data/minutes/", "exports/")
EXCLUDED_FILES = {"sw.js", "sw-manifest.json"}

# 画面と同時に保存するものと、あとから少しずつ保存するものを分ける。
# データは合わせて160MBほどあり、インストール処理に載せると途中で打ち切られうる。
DATA_PREFIX = "data/"

MANIFEST_NAME = "sw-manifest.json"


def file_hash(path: Path) -> str:
    """内容の指紋。端末はこれが変わったファイルだけ取り直す。"""
    return hashlib.sha256(path.read_bytes()).hexdigest()[:16]


def is_saved(relative: str) -> bool:
    """このファイルをオフライン用に保存するか。"""
    if relative in EXCLUDED_FILES:
        return False
    if any(part.startswith(".") for part in relative.split("/")):
        return False
    if relative.startswith(EXCLUDED_DIRECTORIES):
        return False
    return Path(relative).suffix in SAVED_SUFFIXES


def build_manifest(site: Path) -> dict:
    """保存対象の一覧と、その全体の版を作る。"""
    shell: dict[str, str] = {}
    data: dict[str, str] = {}
    for path in sorted(site.rglob("*")):
        if not path.is_file():
            continue
        relative = path.relative_to(site).as_posix()
        if not is_saved(relative):
            continue
        target = data if relative.startswith(DATA_PREFIX) else shell
        target[relative] = file_hash(path)

    # 一覧の中身が同じなら同じ版になる（順序は固定）。
    digest = hashlib.sha256(
        json.dumps([shell, data], sort_keys=True, ensure_ascii=False).encode("utf-8")
    ).hexdigest()[:16]
    return {"version": digest, "shell": shell, "data": data}


def stamp_service_worker(site: Path, version: str) -> None:
    """sw.js の版を差し込む。差し込み先が無いときは失敗にする。"""
    path = site / "sw.js"
    if not path.is_file():
        raise FileNotFoundError(f"sw.js が見つかりません: {path}")
    source = path.read_text(encoding="utf-8")
    if PLACEHOLDER not in source:
        # 黙って素通りすると版が変わらず、端末が更新されなくなる。
        raise ValueError(f"sw.js に版の差し込み先（{PLACEHOLDER}）がありません")
    path.write_text(source.replace(PLACEHOLDER, version), encoding="utf-8")


def run(site: Path) -> dict:
    """一覧を書き出し、sw.js に版を入れる。"""
    manifest = build_manifest(site)
    (site / MANIFEST_NAME).write_text(
        json.dumps(manifest, ensure_ascii=False, indent=None, separators=(",", ":")) + "\n",
        encoding="utf-8",
    )
    stamp_service_worker(site, manifest["version"])
    return manifest


def main() -> int:
    parser = ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("site", type=Path, help="公開ファイルのディレクトリ（_site）")
    args = parser.parse_args()
    site = args.site.resolve()
    if not site.is_dir():
        parser.error(f"ディレクトリがありません: {site}")
    manifest = run(site)
    print(
        f"オフライン用の一覧を生成しました: 画面 {len(manifest['shell'])} 件・"
        f"データ {len(manifest['data'])} 件・版 {manifest['version']}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
