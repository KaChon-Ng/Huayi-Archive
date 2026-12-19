# 華夷変態/华夷变态 林恕、林信篤 編
### A digital edition archive of Kai-hentai

[简体中文](README.md) · **繁體中文** · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

[![License](https://img.shields.io/badge/License-CC_BY_4.0-blue.svg)](https://creativecommons.org/licenses/by/4.0/)
![Volumes](https://img.shields.io/badge/Volumes-35-darkred)
![Typesetting](https://img.shields.io/badge/Typesetting-LaTeX-008080)
![Language](https://img.shields.io/badge/Language-中文-lightgrey)

<a href="assets/cover.png"><img align="right" src="assets/cover.png" width="29%" alt="《華夷變態》封面，林恕、林信篤 編"></a>

> 爾來三十年所，福、漳商舩來往長崎，所傳說有達江府者。其中聞於公，件々讀進之，和解之，吾家無不與之。其草案留在反古堆，恐其亡失，故敘其次第，錄爲冊子，號《華夷變態》。
>
> —— 林恕《華夷變態序》，延寶二年（1674年）

## 下載 Downloads

全書共 **35 卷，80 冊**，提供可搜尋全文的 PDF 電子書及完整的 LaTeX 原始檔。

| 版本 | 頁數 | PDF | LaTeX 原始檔 |
|---|---:|:---:|:---:|
| 原文橫排標點本 | 1,654 | [下載 PDF](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版华夷变态原本/华夷变态_華夷變態.pdf) | [下載 ZIP](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版华夷变态原本/华夷变态_華夷變態-LaTeX.zip) |
| 現代簡體中文譯本 | 1,449 | [下載 PDF](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版简体中文华夷变态译本/华夷变态-现代简体中文译本.pdf) | [下載 ZIP](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版简体中文华夷变态译本/华夷变态-现代简体中文译本-LaTeX.zip) |

## 關於本書 About

《華夷變態》（日文作「華夷変態」，Kai-hentai）是日本江戶時代儒學者林恕、林信篤父子編纂的史料彙編。

書中收錄了明清鼎革之際及清初往來日本長崎的商船所帶來的海外消息、商人口述紀錄、書信及相關文書，內容涉及明清戰爭、南明政權、鄭氏集團、東亞海上貿易及東南亞各地的情況。

本計畫將古籍寫本轉錄為便於閱讀、檢索、引用及重新編輯的電子文件，並提供現代簡體中文譯本。

## 關於本版本 Editorial Notes

### 原文橫排標點本

- 保留原書的漢文、日文、舊字體、異體字及假名。
- 將手寫行草轉錄為現代印刷字體。
- 補上現代標點，分段橫排。
- 保留原書的旁注、眉注、朱書及訓點。
- 對難以辨認的文字列出可能的讀法，並附校記。
- 保留原始掃描圖號，方便與底本對照。

### 現代簡體中文譯本

- 將原書的漢文及日文譯為現代簡體中文。
- 保留原書的篇章結構、文書順序及敘述口吻。
- 可確定的地名及專有名詞採用現代通行譯名。
- 在原有的年號紀年後補上公曆日期，例如「延寶二年甲寅六月八日（1674年7月11日）」。
- 保留原文中相互矛盾的記載和未經證實的傳聞。

兩個版本均以 LaTeX 排版，可搜尋全文、點選目錄跳至相應章節及複製文字。

## 原始文獻來源 Original Manuscript

原始掃描圖來自日本國立公文書館內閣文庫。

| 項目 | 內容 |
|---|---|
| 書名 | 華夷変態 |
| 編者 | 林恕、林信篤 |
| 典藏機構 | 日本國立公文書館 |
| 館藏分類 | 內閣文庫 |
| 原藏機構 | 紅葉山文庫 |
| 文獻形式 | 寫本 |
| 卷冊 | 35 卷，80 冊 |

**[前往日本國立公文書館線上查閱原始掃描圖](https://www.digital.archives.go.jp/file/1271611.html)**

本儲存庫不重複收錄原始掃描圖。

## 編譯 Compilation

下載並解壓縮所需版本的 LaTeX 壓縮檔，安裝完整的 TeX Live，再使用 XeLaTeX 編譯。

```bash
xelatex main.tex
xelatex main.tex
```

Windows 使用者也可直接執行壓縮檔中的 `build.cmd`。

壓縮檔內含排版所需的字型、封面、各卷正文、校記及掃描索引。

## 說明 Disclaimer

本計畫使用光學字元辨識（OCR）及人工智慧輔助古籍文字辨識、整理、翻譯與排版。

原書中有大量手寫草書、異體字、古地名及音譯人名，電子版仍可能有誤識、斷句不當或誤譯之處。用於學術研究時，建議對照原始掃描圖核實。

歡迎透過 [Issues](https://github.com/KaChon-Ng/Huayi-Archive/issues) 提交勘誤及修改建議。

## 授權條款 License

本計畫的數位化整理成果、現代中文譯文及 LaTeX 排版檔案採用 [Creative Commons Attribution 4.0 International（CC BY 4.0）](https://creativecommons.org/licenses/by/4.0/) 授權條款。

在適當署名的前提下，可自由複製、散布、修改及作商業用途。

原始歷史文獻及第三方字型的權利歸屬和授權條件另行適用。
