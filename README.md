# 華夷変態/华夷变态 林恕、林信篤 編
### A digital edition archive of Kai-hentai

**简体中文** · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

[![License](https://img.shields.io/badge/License-CC_BY_4.0-blue.svg)](https://creativecommons.org/licenses/by/4.0/)
![Volumes](https://img.shields.io/badge/Volumes-35-darkred)
![Typesetting](https://img.shields.io/badge/Typesetting-LaTeX-008080)
![Language](https://img.shields.io/badge/Language-中文-lightgrey)

**[在线阅读](https://kachon-ng.github.io/Huayi-Archive/)** · [原文](https://kachon-ng.github.io/Huayi-Archive/original-01.html) · [简体译本](https://kachon-ng.github.io/Huayi-Archive/translation-01.html) · [原译对照](https://kachon-ng.github.io/Huayi-Archive/parallel-01.html)

<a href="assets/cover.png"><img align="right" src="assets/cover.png" width="29%" alt="《華夷變態》封面，林恕、林信篤 編"></a>

> 爾來三十年所，福、漳商舩來往長崎，所傳說有達江府者。其中聞於公，件々讀進之，和解之，吾家無不與之。其草案留在反古堆，恐其亡失，故敘其次第，錄爲冊子，號《華夷變態》。
>
> —— 林恕《華夷變態序》，延寶二年（1674年）

## 下载 Downloads

全书共 **35 卷，80 册**，提供可搜索的 PDF 电子书及完整 LaTeX 源文件。

| 版本 | 页数 | PDF | LaTeX 源文件 |
|---|---:|:---:|:---:|
| 原文横排标点本 | 1,654 | [下载 PDF](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版华夷变态原本/华夷变态_華夷變態.pdf) | [下载 ZIP](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版华夷变态原本/华夷变态_華夷變態-LaTeX.zip) |
| 现代简体中文译本 | 1,449 | [下载 PDF](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版简体中文华夷变态译本/华夷变态-现代简体中文译本.pdf) | [下载 ZIP](https://github.com/KaChon-Ng/Huayi-Archive/raw/main/LaTeX排版简体中文华夷变态译本/华夷变态-现代简体中文译本-LaTeX.zip) |

## 关于本书 About

《华夷变态》（日语：華夷変態，Kai-hentai）是日本江户时代儒学者林恕、林信笃父子编纂的历史文献汇编。

书中收录了明清鼎革之际及清初往来日本长崎的商船所带来的海外消息、商人口述记录、书信及相关文书，涉及明清战争、南明政权、郑氏集团、东亚海上贸易以及东南亚各地的情况。

本项目旨在将原有的手写古籍转录为便于阅读、检索、引用及重新编辑的现代电子文档，并提供现代简体中文译本。

## 关于本版本 Editorial Notes

### 原文横排标点本

- 保留原书汉文、日文、旧字体、异体字及假名。
- 将手写行草转录为现代印刷字体。
- 补充现代标点，采用横排分段排版。
- 保留原书旁注、眉注、朱书及训点。
- 对难以辨认的文字列出可能的读法，并附校记。
- 保留原始扫描图号，方便与底本对照。

### 现代简体中文译本

- 将原书汉文及日文翻译为现代简体中文。
- 保留原书的篇章结构、文书顺序及叙述口吻。
- 对能够确定的地名及专有名词采用现代通行译名。
- 在原有年号纪年后补充公历日期，例如「延宝二年甲寅六月八日（1674年7月11日）」。
- 保留原文中相互矛盾的记载和未经证实的传闻。

两个版本均使用 LaTeX 排版，支持全文搜索、目录跳转及文字复制。

## 原始文献来源 Original Manuscript

原始扫描件来自日本国立公文书馆（国立公文書館）内阁文库。

| 项目 | 内容 |
|---|---|
| 书名 | 華夷変態 |
| 编者 | 林恕、林信篤 |
| 馆藏机构 | 日本国立公文书馆 |
| 馆藏分类 | 内閣文庫 |
| 原藏机构 | 紅葉山文庫 |
| 文献形式 | 写本 |
| 卷册 | 35 卷，80 册 |

**[前往日本国立公文书馆在线查阅原始扫描件](https://www.digital.archives.go.jp/file/1271611.html)**

本仓库不重复收录原始扫描件。

## 编译 Compilation

下载并解压对应版本的 LaTeX 压缩包，安装完整的 TeX Live，使用 XeLaTeX 编译。

```bash
xelatex main.tex
xelatex main.tex
```

Windows 用户也可以直接运行压缩包中的 `build.cmd`。

压缩包中包含排版所需的字体、封面、各卷正文、校记及扫描索引。

## 说明 Disclaimer

本项目使用 OCR 及人工智能辅助完成古籍文字识别、整理、翻译和排版。

由于原书存在大量手写草书、异体字、古代地名及音译人名，电子版中仍可能存在误识、断句错误及翻译偏差。涉及严肃学术研究时，建议对照原始扫描件进行核实。

欢迎通过 [Issues](https://github.com/KaChon-Ng/Huayi-Archive/issues) 提交勘误及修改建议。

## 许可协议 License

本项目的数字化整理成果、现代中文译文及 LaTeX 排版文件采用 [Creative Commons Attribution 4.0 International（CC BY 4.0）](https://creativecommons.org/licenses/by/4.0/) 许可协议。

在适当署名的前提下，允许自由复制、传播、修改及商业使用。

原始历史文献及第三方字体的权利归属和许可条件另行适用。
