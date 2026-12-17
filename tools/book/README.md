# 收藏冊介面（r163）

build.py 是 r162 潮玩風 index.html 轉成收藏冊介面時用的一次性腳本，r163 起 index.html 已經包含收藏冊介面（<style id="bookCss"> 與主程式 module 結尾的「收藏冊介面」區塊）。
之後直接改 index.html，不要再對 index.html 跑 build.py，否則會重複套用。

## r166 整理層
refine.css / refine.js 是 r166 併進 index.html 的「整理」（兩欄圖鑑、本章展示 HD-2D 展台與快捷鈕、收藏檔案夾詳情、摺角返回、範例不可編輯提示）的原始檔，僅供參考；之後直接改 index.html。

## r169 統一風格
cards.js（分享卡 A/B/C）、repcard.js（月報分享圖）、ogcover.js（每個分享的預覽封面）已併進 index.html 的「收藏冊」整理區塊，這裡只是參考。分享連結頁（html.book.viewer）、月報、分享卡對話框、設定頁的 CSS 在 bookCss 尾端「r169」註解下。
worker/share-preview.txt 改了，需要貼到 Cloudflare Worker 重新部署才會生效。
