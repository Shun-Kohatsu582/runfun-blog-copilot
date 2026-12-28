---
layout: ../../layouts/BlogPostLayout.astro
title: 一番危ないのは自宅のネットワーク
description: 会社の防御が固くなった分、自宅のルーターとIoT機器が狙われる。踏み台化の実態と、家でやるべきことを整理した。
pubDate: 2026-12-08
categories: ['engineer']
---
## 会社の入口は固くなった。次は家だ

企業はVPN機器を更新し、多要素認証を入れた。攻撃者から見れば、会社の正面は前より固い。  
その代わりに価値が上がったのが、自宅のネットワークだ。テレワークで家から会社のシステムに触る時代に、家の防御は会社と比べて、だいぶ置いてけぼりになっている。

## 自宅のルーターは「踏み台」になる

乗っ取られた家庭用ルーターやIoT機器は、攻撃の中継拠点（ORB）や、家庭の回線を他人が使うレジデンシャルプロキシとして悪用される。自分の家の回線が、どこかへの攻撃や不正アクセスの発信元に見える状態だ。  
IPAは2025年10月、家庭用ルーター等がORBとして悪用されるおそれについて注意喚起を出した。警察庁も2023年から、家庭用ルーターの設定が不正に変更される手口を警告している。見覚えのないVPNやDDNSの設定、アカウントが勝手に追加されている、という形で現れる。

厄介なのは、乗っ取られても普通に使えてしまうことだ。通信はできるし、速度も落ちない。だから誰も気づかない。

## なぜ家は弱いのか

理由はシンプルだ。

- 管理画面のパスワードが初期設定のまま
- ファームウェアの更新が何年も止まっている
- メーカーのサポートが終わった機種を使い続けている
- ネットワークカメラやスマート家電みたいなIoT機器が増えて、把握できていない機器だらけ

会社の機器には管理者がいる。家の機器にはいない。買って、つないで、終わり。それが何年もインターネットに晒されている。

## やることは決まっている

- 管理画面のパスワードを初期設定から変える。これが全ての前提
- ファームウェアは自動更新を有効にする。手動なら、思い出したときじゃなく定期的に見る
- 管理画面に、見覚えのないVPN・DDNS・外部管理の設定やアカウントがないか確認する。あったら初期化して、ファームウェアを最新にして、パスワードを変える（警察庁の注意喚起でもこの手順だ）
- サポートの終わった機種は買い替える。[Wi-Fiルーター（楽天市場）](https://rpx.a8.net/svt/ejp?a8mat=4BISVB+DUBU42+2HOM+BW8O1&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26121702244_4BISVB_DUBU42_2HOM_BW8O1%3Fpc%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Fjism%252F4981254068281-44-35099-n%252F%26m%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Fjism%252F4981254068281-44-35099-n%252F![](https://www19.a8.net/0.gif?a8mat=4BISVB+DUBU42+2HOM+BW8O1)) / [Wi-Fiルーター（Amazon）](https://px.a8.net/svt/ejp?a8mat=4BISVB+FJNHF6+249K+BWGDT&a8ejpredirect=https%3A%2F%2Fwww.amazon.co.jp%2Fdp%2FB0CB8N3K8C%3Ftag%3Da8-affi-322946-22![](https://www15.a8.net/0.gif?a8mat=4BISVB+FJNHF6+249K+BWGDT))は数年単位で使うものだから、更新が続いている現行機にする
- IoT機器はゲストネットワークなどに分けて、仕事用PCと同じネットワークに置かない
- 仕事で使う端末の対策ソフトは切らさない。[ウイルスバスター（楽天市場）](https://rpx.a8.net/svt/ejp?a8mat=4BISVB+DUBU42+2HOM+BW8O1&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26121702244_4BISVB_DUBU42_2HOM_BW8O1%3Fpc%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Ftrendmicro%252Fvb_03%252F%26m%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Ftrendmicro%252Fvb_03%252F![](https://www19.a8.net/0.gif?a8mat=4BISVB+DUBU42+2HOM+BW8O1)) / [ウイルスバスター（Amazon）](https://px.a8.net/svt/ejp?a8mat=4BISVB+FJNHF6+249K+BWGDT&a8ejpredirect=https%3A%2F%2Fwww.amazon.co.jp%2Fdp%2FB011QXFH3O%3Ftag%3Da8-affi-322946-22![](https://www15.a8.net/0.gif?a8mat=4BISVB+FJNHF6+249K+BWGDT))みたいな定番でいい

## おわりに

自宅のルーターは家電じゃない。24時間、インターネットに面しているネットワーク機器だ。  
しかも今は、その向こうに会社の仕事もある。「家だから大丈夫」は、会社が固くなった分だけ、もう成り立たない。まず管理画面を開いて、パスワードと設定を眺めるところからだと思う。

## 出典

- IPA「家庭用ルータ・IoTルータ等のORB化のおそれについて」（2025年10月）
- 警察庁「家庭用ルーターの不正利用に関する注意喚起」（2023年）
- 総務省・NICT「NOTICE」（IoT機器の調査と注意喚起の取り組み）

※この記事にはアフィリエイトリンク（広告）を含みます。
