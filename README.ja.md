# 華夷変態/华夷变态 林恕、林信篤 編
### A digital edition archive of Kai-hentai

[简体中文](README.md) · [English](README.en.md) · **日本語** · [한국어](README.ko.md)

[![License](https://img.shields.io/badge/License-CC_BY_4.0-blue.svg)](https://creativecommons.org/licenses/by/4.0/)
![Volumes](https://img.shields.io/badge/Volumes-35-darkred)
![Typesetting](https://img.shields.io/badge/Typesetting-LaTeX-008080)
![Language](https://img.shields.io/badge/Language-中文-lightgrey)

**[オンラインで読む](https://kachon-ng.github.io/Huayi-Archive/)** · [原文](https://kachon-ng.github.io/Huayi-Archive/original-01.html) · [現代中国語訳（簡体字）](https://kachon-ng.github.io/Huayi-Archive/translation-01.html) · [原文と訳文の対照](https://kachon-ng.github.io/Huayi-Archive/parallel-01.html)

<a href="assets/cover.png"><img align="right" src="assets/cover.png" width="29%" alt="林恕・林信篤編『華夷変態』の表紙"></a>

> 爾來三十年所，福、漳商舩來往長崎，所傳說有達江府者。其中聞於公，件々讀進之，和解之，吾家無不與之。其草案留在反古堆，恐其亡失，故敘其次第，錄爲冊子，號《華夷變態》。
>
> —— 林恕《華夷變態序》，延寶二年（1674年）

## ダウンロード Downloads

全 **35 巻 80 冊** を収録した全文検索可能な PDF と、LaTeX のソースファイル一式を公開しています。

| 版 | ページ数 | PDF | LaTeX ソース |
|---|---:|:---:|:---:|
| 原文翻刻版（横組み） | 1,654 | [PDF を入手](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版华夷变态原本/华夷变态_華夷變態.pdf) | [ZIP を入手](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版华夷变态原本/华夷变态_華夷變態-LaTeX.zip) |
| 現代中国語訳（簡体字） | 1,449 | [PDF を入手](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版简体中文华夷变态译本/华夷变态-现代简体中文译本.pdf) | [ZIP を入手](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版简体中文华夷变态译本/华夷变态-现代简体中文译本-LaTeX.zip) |

## 本書について About

『華夷変態』（かいへんたい）は、江戸時代の儒学者、林恕と林信篤の父子が編纂した史料集です。

明清交替期から清初にかけて、長崎に来航した商船がもたらした海外の情報をはじめ、商人の口述記録、書簡、関係文書などを収めています。明と清の戦い、南明の諸政権、鄭氏の動向、東アジアの海上貿易、東南アジア各地の情勢など、幅広い話題を扱っています。

本プロジェクトでは、写本の本文を翻刻し、閲覧・検索・引用・再編集がしやすい電子版を作成しました。簡体字による現代中国語訳も公開しています。

## 凡例 Editorial Notes

### 原文翻刻版（横組み・句読点付き）

- 漢文と日本語の原文を、旧字体・異体字・仮名も含めて残しました。
- 手書きの行書・草書を活字に起こしました。
- 現代の句読点を補い、段落を設けて横組みにしました。
- 原本の傍注・頭注・朱書・訓点を残しました。
- 判読の難しい文字には読みの候補を示し、校記を付しました。
- 底本と照合できるよう、スキャン画像の番号を残しました。

### 現代中国語訳（簡体字）

- 漢文と日本語の両方を現代中国語に訳し、簡体字で表記しました。
- 原本の構成、文書の配列、語り口を保ちました。
- 地名などの固有名詞は、特定できる場合に限り、現在一般に使われている中国語名を用いました。
- 年号で記された日付には、「延宝二年甲寅六月八日（1674年7月11日）」のように、グレゴリオ暦に換算した日付を併記しました。
- 記述の食い違いや真偽の定かでない風説も、原文どおりに訳しました。

両版とも LaTeX で組版しており、全文検索、目次からの移動、本文のコピーができます。

## 底本 Original Manuscript

国立公文書館の内閣文庫に所蔵されている写本のデジタル画像を使用しました。

| 項目 | 内容 |
|---|---|
| 書名 | 華夷変態 |
| 編者 | 林恕・林信篤 |
| 所蔵機関 | 国立公文書館 |
| 所蔵文庫 | 内閣文庫 |
| 旧蔵者 | 紅葉山文庫 |
| 形態 | 写本 |
| 巻数・冊数 | 35 巻 80 冊 |

**[国立公文書館デジタルアーカイブで原本の画像を見る](https://www.digital.archives.go.jp/file/1271611.html)**

本リポジトリには原本のスキャン画像を収録していません。

## コンパイル方法 Compilation

必要な版の LaTeX ソース（ZIP）をダウンロードして展開します。TeX Live をフルインストールした環境で、`main.tex` のあるディレクトリから XeLaTeX を 2 回実行してください。

```bash
xelatex main.tex
xelatex main.tex
```

Windows では、同梱の `build.cmd` を実行することもできます。

ZIP ファイルには、組版に必要なフォント、表紙画像、各巻の本文、校記、スキャン画像の索引が含まれています。

## ご利用にあたって Disclaimer

文字の読み取り、翻刻、編集、翻訳、組版にあたり、OCR と AI を補助的に使用しました。

原本には草書、異体字、古い地名、音写された人名が数多く見られます。電子版には誤読、句読点の誤り、誤訳などが残っている可能性があります。研究に利用する際は、該当箇所を原本の画像と照合してください。

誤りのご指摘や修正のご提案は [Issues](https://github.com/KaChon-Ng/Huayi-Archive/issues) にお寄せください。

## ライセンス License

本プロジェクトの翻刻・編集の成果、現代中国語訳および LaTeX のソースファイルは、[Creative Commons Attribution 4.0 International（CC BY 4.0）](https://creativecommons.org/licenses/by/4.0/) のもとで公開しています。

適切なクレジットを表示することで、商用を含め、自由に複製・頒布・改変できます。

原史料および第三者が提供するフォントには、それぞれの権利関係と利用条件が適用されます。
