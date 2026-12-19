# 華夷変態/华夷变态 林恕、林信篤 編
### A digital edition archive of Kai-hentai

[简体中文](README.md) · **English** · [日本語](README.ja.md) · [한국어](README.ko.md)

[![License](https://img.shields.io/badge/License-CC_BY_4.0-blue.svg)](https://creativecommons.org/licenses/by/4.0/)
![Volumes](https://img.shields.io/badge/Volumes-35-darkred)
![Typesetting](https://img.shields.io/badge/Typesetting-LaTeX-008080)
![Language](https://img.shields.io/badge/Language-中文-lightgrey)

**[Read online](https://kachon-ng.github.io/Huayi-Archive/)** · [Original text](https://kachon-ng.github.io/Huayi-Archive/original-01.html) · [Simplified Chinese translation](https://kachon-ng.github.io/Huayi-Archive/translation-01.html) · [Side-by-side view](https://kachon-ng.github.io/Huayi-Archive/parallel-01.html)

<a href="assets/cover.png"><img align="right" src="assets/cover.png" width="29%" alt="Cover of Kai-hentai, compiled by Hayashi Gahō and Hayashi Hōkō"></a>

> 爾來三十年所，福、漳商舩來往長崎，所傳說有達江府者。其中聞於公，件々讀進之，和解之，吾家無不與之。其草案留在反古堆，恐其亡失，故敘其次第，錄爲冊子，號《華夷變態》。
>
> —— 林恕《華夷變態序》，延寶二年（1674年）

## Downloads

Both editions cover all **35 volumes in 80 bound parts**. Each is available as a searchable PDF and as a ZIP file containing the complete LaTeX source.

| Edition | Pages | PDF | LaTeX source |
|---|---:|:---:|:---:|
| Punctuated original text | 1,654 | [Download PDF](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版华夷变态原本/华夷变态_華夷變態.pdf) | [Download ZIP](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版华夷变态原本/华夷变态_華夷變態-LaTeX.zip) |
| Modern Chinese (simplified) | 1,449 | [Download PDF](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版简体中文华夷变态译本/华夷变态-现代简体中文译本.pdf) | [Download ZIP](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版简体中文华夷变态译本/华夷变态-现代简体中文译本-LaTeX.zip) |

## About the book

*Kai-hentai* (華夷変態) is a collection of historical documents compiled by the Edo-period Confucian scholar Hayashi Gahō (林恕) and his son Hayashi Hōkō (林信篤).

During the Ming–Qing transition and the early years of Qing rule, merchant ships calling at Nagasaki brought news from overseas. The collection brings together accounts given by merchants, letters and other documents. They cover the wars between the Ming and Qing, the Southern Ming regimes, the Zheng family and its forces, maritime trade in East Asia, and events across Southeast Asia.

This project makes the manuscript available in a digital form that readers can search, cite and edit. It also provides a translation into modern Chinese in simplified characters.

## Editorial notes

### Punctuated original text

- The transcription preserves the original Chinese and Japanese, including traditional and variant character forms and kana.
- Cursive and semi-cursive handwriting is transcribed in modern type.
- The text is set horizontally, with modern punctuation and paragraph breaks.
- The edition retains notes in the margins and above the text, annotations in red ink, and Japanese reading marks (*kunten*).
- Where a character is difficult to decipher, the text offers possible readings. The accompanying notes document these uncertainties.
- Image numbers from the scans are retained for comparison with the manuscript.

### Modern Chinese translation in simplified characters

- Both the classical Chinese and the Japanese passages are translated into modern Chinese using simplified characters.
- The translation follows the structure of the book, the order of the documents and the voice of each speaker or writer.
- Place names and other proper names use their customary modern Chinese forms where the identification is clear.
- Dates given by era name are followed by their Gregorian equivalents, as in “延宝二年甲寅六月八日（1674年7月11日）”.
- Conflicting accounts and unverified reports are preserved as they appear in the text.

Both editions are typeset in LaTeX. Readers can search the full text, follow links from the table of contents and copy passages.

## Original manuscript

The scans come from the Naikaku Bunko collection at the National Archives of Japan.

| Field | Details |
|---|---|
| Title | 華夷変態 (*Kai-hentai*) |
| Compilers | Hayashi Gahō (林恕) and Hayashi Hōkō (林信篤) |
| Holding institution | National Archives of Japan |
| Collection | Naikaku Bunko (内閣文庫) |
| Former collection | Momijiyama Bunko (紅葉山文庫) |
| Format | Manuscript |
| Extent | 35 volumes in 80 bound parts |

**[View the original scans at the National Archives of Japan](https://www.digital.archives.go.jp/file/1271611.html)**

This repository does not host a separate copy of the scans.

## Compilation

Download and extract the LaTeX ZIP file for your chosen edition. With a full installation of TeX Live, run XeLaTeX twice from the directory containing `main.tex`.

```bash
xelatex main.tex
xelatex main.tex
```

On Windows, you can also run the included `build.cmd` script.

Each ZIP file includes the fonts, cover image, text of all 35 volumes, editorial notes and an index to the scans.

## A note on accuracy

The project used optical character recognition (OCR) and AI to assist with transcription, editing, translation and typesetting.

Cursive handwriting, variant characters, historical place names and personal names recorded phonetically can be difficult to interpret. The digital editions may contain errors in transcription, punctuation or translation. For scholarly use, please check the relevant passages against the original scans.

Please report errors or suggest corrections through [Issues](https://github.com/KaChon-Ng/Huayi-Archive/issues).

## License

The digital editions, modern Chinese translation and LaTeX source files are licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).

You may copy, distribute and adapt these materials, including for commercial purposes, with appropriate attribution.

The original historical documents and third-party fonts are subject to their own rights and licensing terms.
