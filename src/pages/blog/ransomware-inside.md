---
layout: ../../layouts/BlogPostLayout.astro
title: ランサムウェアに感染したら、社内で何が起きるか
description: 暗号化は最後の工程。侵入から数か月、社内で何が起きているかを時系列で追い、勝負が潜伏期間で決まる理由を書いた。
pubDate: 2026-12-08
categories: ['engineer']
---
## 「感染しました」は、一番最後の出来事

ランサムウェアのニュースは、だいたい「システムが暗号化され、業務が止まった」ところから始まる。  
でも現場の時系列で見ると、暗号化は最終工程だ。本番はその前の数週間から数か月、誰にも気づかれずに進んでいる。

## 侵入から暗号化まで、何が起きているか

### 1. 侵入

入口は前回の記事で書いた通り、VPN機器の穴か、漏洩した認証情報だ。正規のIDとパスワードで入ってくるので、ドアを破る音はしない。

### 2. 潜伏と偵察

入った攻撃者は、すぐには何も壊さない。ネットワークの構成を調べ、どのサーバーに何があるか、バックアップはどこか、管理者は誰かを把握する。  
アスクルの事件の公開分析では、侵入は2025年6月、暗号化の実行は10月19日だった。4か月以上、社内にいたことになる。起点は、業務委託先のアカウントに多要素認証が適用されていなかったことだった。

### 3. 横展開と権限の奪取

次に、侵入した1台から周囲へ広がる（横展開）。狙いはドメインコントローラーみたいな、組織全体の鍵を握るサーバーだ。ここを取られると、全端末にランサムウェアを配ることも、監視ソフト（EDR）を止めることもできるようになる。  
攻撃者は正規の管理ツールや正規のアカウントを使うことが多い。だから「不審なプログラム」として検知されにくい。

### 4. データの窃取

暗号化の前に、顧客情報や機密ファイルを外へ送り出す。後で「公開されたくなければ払え」と言うための材料だ。これが二重脅迫で、バックアップから復旧できても脅迫は終わらない理由になっている。

### 5. バックアップの破壊と、一斉暗号化

最後に、バックアップと復旧の仕組みを先に潰してから、一斉に暗号化する。実行は業務時間外や休日が多い。気づいたときには、戻す先ごと消えている。

## 勝負は潜伏期間で決まっている

こうして見ると、対策の要点は変わってくる。「暗号化を防ぐ」んじゃない。「潜伏期間に気づく」「広がらせない」「潰されない復旧先を持つ」だ。

- ネットワークを分けて、1台入られても全体に広がらない形にする
- EDRなどの監視を入れて、「正規の操作に見える不審な動き」を拾えるようにする。[ウイルスバスター（楽天市場）](https://rpx.a8.net/svt/ejp?a8mat=4BISVB+DUBU42+2HOM+BW8O1&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26121702244_4BISVB_DUBU42_2HOM_BW8O1%3Fpc%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Ftrendmicro%252Fvb_03%252F%26m%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Ftrendmicro%252Fvb_03%252F![](https://www19.a8.net/0.gif?a8mat=4BISVB+DUBU42+2HOM+BW8O1)) / [ウイルスバスター（Amazon）](https://px.a8.net/svt/ejp?a8mat=4BISVB+FJNHF6+249K+BWGDT&a8ejpredirect=https%3A%2F%2Fwww.amazon.co.jp%2Fdp%2FB011QXFH3O%3Ftag%3Da8-affi-322946-22![](https://www15.a8.net/0.gif?a8mat=4BISVB+FJNHF6+249K+BWGDT))みたいな対策ソフトも、切らさず動かし続けることが前提だ
- バックアップはネットワークから切り離すか、改ざんできない形（イミュータブル）で持つ。[外付けSSD（楽天市場）](https://rpx.a8.net/svt/ejp?a8mat=4BISVB+DUBU42+2HOM+BW8O1&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26121702244_4BISVB_DUBU42_2HOM_BW8O1%3Fpc%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Fitgm%252F4560441096179%252F%26m%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Fitgm%252F4560441096179%252F![](https://www19.a8.net/0.gif?a8mat=4BISVB+DUBU42+2HOM+BW8O1)) / [外付けSSD（Amazon）](https://px.a8.net/svt/ejp?a8mat=4BISVB+FJNHF6+249K+BWGDT&a8ejpredirect=https%3A%2F%2Fwww.amazon.co.jp%2Fdp%2FB0DM23XSH6%3Ftag%3Da8-affi-322946-22![](https://www15.a8.net/0.gif?a8mat=4BISVB+FJNHF6+249K+BWGDT))を外しておく、[NAS（楽天市場）](https://rpx.a8.net/svt/ejp?a8mat=4BISVB+DUBU42+2HOM+BW8O1&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26121702244_4BISVB_DUBU42_2HOM_BW8O1%3Fpc%3Dhttps%253A%252F%252Fbiccamera.rakuten.co.jp%252Fitem%252F4537694320856%252F%26m%3Dhttps%253A%252F%252Fbiccamera.rakuten.co.jp%252Fitem%252F4537694320856%252F![](https://www19.a8.net/0.gif?a8mat=4BISVB+DUBU42+2HOM+BW8O1)) / [NAS（Amazon）](https://px.a8.net/svt/ejp?a8mat=4BISVB+FJNHF6+249K+BWGDT&a8ejpredirect=https%3A%2F%2Fwww.amazon.co.jp%2Fdp%2FB0BRNBVTJK%3Ftag%3Da8-affi-322946-22![](https://www15.a8.net/0.gif?a8mat=4BISVB+FJNHF6+249K+BWGDT))で世代とスナップショットを守る、みたいな地味な形が効く
- 委託先や例外アカウントにこそ多要素認証を付ける。「例外」が入口になった事例は、もう十分すぎるほどある

## おわりに

脅迫文が画面に出た時点で、勝負は終わっている。  
本当の勝負は、その前の数週間、攻撃者が社内を歩き回っている間に気づけるかどうかだ。侵入を前提にするというのは、諦めることじゃない。戦う場所を、最後の瞬間から潜伏期間へ移すことだ。

## 出典

- アスクル株式会社のランサムウェア被害に関する公表資料・事後分析（侵入から暗号化までの時系列、委託先アカウントの多要素認証未適用が起点）
- 警察庁「サイバー空間をめぐる脅威の情勢等について」（侵入経路の統計）

※この記事にはアフィリエイトリンク（広告）を含みます。
