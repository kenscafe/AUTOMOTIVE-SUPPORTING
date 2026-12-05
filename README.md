# AUTOMOTIVE-SUPPORTING
AECC STUDIES

## AI-Copilot 自動運転支援デモ ／ AI-Copilot Autonomous Driving Support Demo

自動運転車（レベル4）と、外部から運転を支援する AI-Copilot の連携を見せるモックアップです。ブラウザで `index.html` を開き、取説ビデオを見てから「デモスタート」でデモを起動します。インストールは要りません。**日本語と English を切り替えられます**（各画面右上の「🌐 English ／ 🌐 日本語」。いまの画面のまま言語だけが変わります）。

A mock-up of a level 4 autonomous car working with an external AI-Copilot that supports driving remotely. Open `index.en.html` in a browser, watch the guide video, then press "Start demo". Nothing to install. Use "🌐 日本語 / 🌐 English" at the top right to switch languages on any view.

| 日本語 | English | 内容 / Contents |
|---|---|---|
| `index.html` | `index.en.html` | 入口ページ：取説ビデオ（章目次つき）と「デモスタート」 / Start page: guide video with chapters and "Start demo" |
| `demo.html` | `demo.en.html` | 統合デモ：はじめに・①②③・①②③同時表示 / Integrated demo: intro, ①②③ and multiview |
| `multiview.html` | `multiview.en.html` | 同時表示で総合シナリオ「配送車の一日」を自動再生（約14分） / Multiview autoplaying the integrated scenario (about 14 min) |
| `guide.mp4` / `poster.jpg` | `guide.en.mp4` / `poster.en.jpg` | 取説ビデオ（6:08、日本語ナレーション）/ Guide video (5:55, English narration) |
| `narr/*.mp3` | `narr/en/*.mp3` | デモのナレーション音声（各78文）/ Demo narration recordings (78 lines each) |

### ダウンロード版 / Downloadable package

`download/ai-copilot-demo.zip`（約35MB）をダウンロードし、展開して `index.html`（English: `index.en.html`）をダブルクリックすると、自分のパソコンでオフラインのまま動きます。入口ページの「Download」とデモ画面の「⬇ ダウンロード」からも取得できます。動画や音声がファイルから再生されない環境向けに、ローカルサーバーを起動する `start-windows.bat` / `start-mac.command` / `start-linux.sh`（Python 3）も入っています。ZIP は `sh tools/package/build_zip.sh` で作り直せます。

Download `download/ai-copilot-demo.zip` (about 35 MB), unzip it and double-click `index.en.html` to run it offline on your own computer. It is also linked from "Download" on the start page and "⬇ Download" in the demo. Start scripts for a local server (Python 3) are included for browsers that block media from files. Rebuild the ZIP with `sh tools/package/build_zip.sh`.

単体版（日本語のみ）：`simulator.html`（①）、`layout.html`（②）、`datagravity.html`（③）。

### パッケージの作り方 / How the package is built (`tools/`)

- `tools/i18n/`：`demo.html`・`index.html`（日本語が原本）から英語版を生成します。`keys.json` が日本語の文言、`tr/*.tsv` がその英訳です。`python3 build.py` で `*.en.html` を作り、`chapters.py` がビデオの章と長さを入口ページに書き込みます。 / Generates the English pages from the Japanese originals (`keys.json` = source strings, `tr/*.tsv` = translations).
- `tools/narration/`：ナレーションの録音。日本語は Open JTalk（mei）、英語は Festival（cmu_us_slt_arctic_hts）。`map*.json` が文とファイルの対応です。 / Narration recordings: Open JTalk for Japanese, Festival for English.
- `tools/video/`：取説ビデオの撮影（Playwright）と音声の合成（ffmpeg）。`node rec2.js ja|en` → `python3 mux.py ja|en`。 / Guide video recorder and muxer.
- スクリプト内のパスは作成時の作業フォルダーを前提にしています。 / Script paths assume the original working folder.

- `demo.html?full` を開くと、字幕のみで通しデモ（A〜E → ③のツアー）が自動で始まります。
- 3画面の連動：各画面の「Linked」帯に、③データの発生 → 前処理の場所と遅延 → ① Copilotの提案 → ② 車両での実行 が出ます。
- 「はじめに」の「通しデモを開始」で、A〜Eを自動再生したあとデータグラビティのツアーへ進みます。
- フォントはネット接続時のみ読み込みます。
- 車両・道路・数値はすべて説明用の架空のサンプルです。

© Kenscafe

## GreenSIG：エッジの電力と再エネ最適化

③データグラビティ/電力最適化・シミュレーターの下に「GreenSIG · エッジの電力と再エネ」パネルがあります（単独表示・3画面同時表示の両方）。③の配置から、拠点ごと（都市・高速・山間のエッジ、地域DC、中央クラウド）の消費電力、再生可能エネルギーでまかなえる割合、CO2を時刻ごとに計算します。

- **時刻**スライダー：太陽光の量が変わり、再エネの比率とCO2が変わります。総合シナリオでは各場面の時刻（7:00〜13:00）に連動します。
- **♻ 再エネ最適化**：遅延に厳しい処理は動かさず、待てる処理だけを動かします。
  - 時間シフト：ADASクリップの学習用処理を、太陽光のピーク（10〜15時）にまとめて実行
  - エッジの休止：使っていないエッジのコアを休ませ、待機電力を削減
  - 拠点の移動：待てるデータを、回線と遅延要件の範囲で再エネの余っている拠点へ
- 総合シナリオには「G 再エネ最適化」の場面を追加しました。山道の場面のあと、最適化のオフとオンを比べ、1日の消費電力量とCO2の削減をナレーションします（山道・エッジ増強時でCO2 約22%減）。

数値はすべて説明用の仮定です。

## ③ データグラビティ/電力最適化・シミュレーター

③は「データグラビティ/電力最適化・シミュレーター」に名前を変えました。データの置き場所（データグラビティ）と、再エネを活かす電力最適化が連動します。

- ③でシナリオ（平常・A〜E）を選ぶと、GreenSIGの時刻がその場面の時刻（平常 12:30、A 8:10、B 9:00、C 9:40、D 10:30、E 11:20）に合わせて動きます。
- 配置方針、交通量、エッジの計算資源を変えると、消費電力・再エネ比率・CO2がその場で再計算されます。
- ③の操作パネル「条件」に「♻ 再エネ電力最適化」ボタンを追加しました（GreenSIGパネルのボタンと連動）。
- BALANCE（地図右側）に、いまの消費電力と再エネ比率を表示します。
- 自動ツアーは12ステップになりました（電力の観点、再エネ電力最適化のオン）。
- 3画面同時表示では、③の見出しとLinkedバーに、電力と再エネ比率（最適化の状態）を表示します。

## ナレーションの音声

ナレーションは、取説ビデオと同じ声（Open JTalk）で録音した音声ファイル `narr/*.mp3`（78文）を再生します。ブラウザの読み上げ機能や日本語の音声が入っているかどうかに左右されません。録音にない文だけ、ブラウザの読み上げを使います。

- 3画面同時表示（`multiview.html`）は、ブラウザの制限で字幕のみで自動再生を始めます。音声で聞くには、総合シナリオの「🔊 ナレーションをオンにする」を押してください。途中からでも音声に切り替わります。
- 取説ビデオ `guide.mp4` は音量を標準レベル（-16 LUFS）にそろえました。
