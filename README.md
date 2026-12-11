# Halosports 使い方ガイド

GitHub Pages で公開しています（`https://halosports.github.io/manual/`）。

| URL | ファイル | 読む人 |
|---|---|---|
| `/manual/` | `index.html` | 入口（2つのガイドを選ぶ） |
| `/manual/teamowner/` | `teamowner/index.html` | チームとして大会に参加する人 |
| `/manual/organizer/` | `organizer/index.html` | 大会を主催する人 |

## 共通のファイル

- `assets/site.css` … 見た目。全ページが読み込む
- `assets/app.js` … 下の章のタブ（いま読んでいる章を光らせる）
- `assets/images/common/` … 両方のガイドで使う画像（ロゴなど）
- `assets/images/teamowner/`・`assets/images/organizer/` … それぞれのガイドの画面写真。名前は `章-その章の何枚目.png`（例 `ch03-02.png` ＝ 第03章の2枚目）

チーム向けのページには、主催者向けとの見た目の違いが少しだけ `<style>` で残っています（ページの頭）。揃えるときはそれを消します。

## 古いURL

`halosports.github.io/manual_teamowner/` と `halosports.github.io/manual_organizer/` は、それぞれのリポジトリに転送のページだけを置いて、ここへ飛ばしています。`#ch3` のような章の指定も引き継ぎます。

## 置かないもの

このリポジトリは公開です。ユーザーの声・UIへの意見・ベンダーへの申し送り・個人情報は置きません。
