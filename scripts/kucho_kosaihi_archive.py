"""区長交際費の旧区サイト（2026年10月のリニューアルで消え、転送も無い）のページの所在。

prepare_kucho_kosaihi.py は、ここに挙げたページを Web Archive の保存版からだけ読む。
旧URLを区サイトへ直接取りに行かないことを scripts/source-link.test.mjs で確かめているため、
旧URLの定義はこのファイルにまとめ、検査の対象から外している。
"""

from __future__ import annotations

OLD_SITE = ("https://www.city.shinagawa.tokyo.jp/PC/kuseizyoho/kuseizyoho-siryo/kuseizyoho-siryo-zaisei/"
            "kuseizyoho-siryo-zaisei-shinagawa/kuseizyoho-siryo-zaisei-shinagawa-kuchokousaihi/")
# 旧区サイトの年度ページ（年度ID, URL, 保存版の日時）。どれも年度末より後（翌年度4月更新）の保存版
OLD_YEARS = [
    ("r03", OLD_SITE + "sisyutuzyoukyou/reiwa3.html", "20220707085153"),
    ("r02", OLD_SITE + "sisyutuzyoukyou/reiwa2.html", "20220707144802"),
    ("r01", OLD_SITE + "sisyutuzyoukyou/reiwa1.html", "20220707100344"),
    ("h30", OLD_SITE + "sisyutuzyoukyou/heisei30.html", "20220709073625"),
    ("h29", OLD_SITE + "sisyutuzyoukyou/heisei29.html", "20220707133813"),
]
# 明細PDFの保存版が無い月は、旧区サイトの月ごとのページ（保存版）から読む。
# 旧区サイトは月ごとのページのURLを使い回していたので、見出しの年月と月別表との一致を確かめて使う
OLD_MONTH_PAGES = {
    "h29-04": (OLD_SITE + "hpg000031114.html", "20220126044527"),
    "h29-07": (OLD_SITE + "hpg000031764.html", "20220126060031"),
    "h29-09": (OLD_SITE + "hpg000032117.html", "20220126052509"),
    "h29-10": (OLD_SITE + "hpg000032374.html", "20220126050215"),
    "h29-01": (OLD_SITE + "hpg000033050.html", "20220126051321"),
    "r01-02": (OLD_SITE + "hpg000033227202002.html", "20220126042808"),
    "r02-07": (OLD_SITE + "hpg000033227202007.html", "20220126052242"),
}
