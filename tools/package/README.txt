AI-Copilot 自動運転支援デモ ／ AI-Copilot Autonomous Driving Support Demo
=======================================================================

■ 日本語

1. このZIPを好きな場所に展開します（フォルダー「ai-copilot-demo」ができます）。
2. フォルダーの中の index.html をダブルクリックすると、ブラウザで入口ページが開きます。
   - 取説ビデオ（約6分）で使い方を確認し、「▶ デモスタート」でデモを起動します。
   - 右上の「🌐 English」で英語版に切り替わります。
3. インターネット接続もインストールも要りません（Chrome・Edge・Safari・Firefox の最新版で動作）。
   ※ フォントはネット接続時のみ読み込みます。オフラインではパソコン標準のフォントで表示されます。

うまく開かない場合（会社のブラウザ設定などで、ファイルから直接開くと動画や音声が再生されない場合）
   - Windows：start-windows.bat をダブルクリック
   - Mac：start-mac.command をダブルクリック（初回は右クリック →「開く」）
   - Linux：./start-linux.sh を実行
   いずれも Python 3 で小さなローカルサーバーを起動し、http://localhost:8765/ をブラウザで開きます。
   終わるときは、開いた黒い画面（ターミナル）を閉じてください。

ファイル
   index.html / index.en.html          入口ページ（日本語 / English）
   demo.html / demo.en.html            デモ本体（はじめに・①②③・①②③同時表示）
   multiview.html / multiview.en.html  ①②③同時表示で総合シナリオを自動再生
   guide.mp4 / guide.en.mp4            取説ビデオ（日本語 / English）
   narr/                               ナレーション音声（日本語）、narr/en/（English）

車両・道路・数値はすべて説明用の架空のサンプルです。 © Kenscafe


■ English

1. Unzip this file anywhere (you get a folder named "ai-copilot-demo").
2. Double-click index.en.html in the folder to open the start page in your browser.
   - Watch the guide video (about 6 minutes), then press "▶ Start demo".
   - "🌐 日本語" at the top right switches to Japanese.
3. No internet connection or installation needed (latest Chrome, Edge, Safari or Firefox).
   Web fonts load only when online; offline, your system fonts are used.

If it does not open properly (for example, video or audio does not play when opened from a file
because of browser policies):
   - Windows: double-click start-windows.bat
   - Mac: double-click start-mac.command (the first time, right-click → Open)
   - Linux: run ./start-linux.sh
   Each starts a small local server with Python 3 and opens http://localhost:8765/index.en.html.
   Close the terminal window when you are done.

All vehicles, roads and numbers are fictional samples for explanation. © Kenscafe
