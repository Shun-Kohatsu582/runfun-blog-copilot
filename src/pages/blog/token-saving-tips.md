---
layout: ../../layouts/BlogPostLayout.astro
title: トークン節約のコツ
description: AIの利用枠がすぐ尽きるのは使い方の問題。往復を減らす、要約して渡す、キャッシュを効かせる。地味だが効く節約術。
pubDate: 2026-12-15
categories: ['engineer']
---

AIの利用枠がすぐ尽きる。そういう人は、たいてい使い方で損をしている。

トークンは入力でも出力でも消費される。しかも会話は、毎回それまでの履歴を丸ごと送り直して処理する仕組みだ。スレッドが長引くほど、1回のやり取りで読ませる量が増えていく。ここを分かっていないと、節約のしようがない。

## 往復を減らすのが最大の節約

一番効くのは小手先じゃない。指示を最初に具体的にすることだ。

目的、条件、欲しい形、やってほしくないこと。これを最初に全部書く。曖昧に投げて「違う、そうじゃない」と3往復する方が、よほどトークンを食う。往復のたびに履歴が伸びて、次の一回がさらに重くなる。悪循環だ。

## 背景は要約して渡す

生ログや長文をそのまま貼るな。必要な部分だけ抜き出して、要約して渡す。

エラーなら、全文ではなく該当箇所と前後数行。資料なら、関係する段落だけ。AIに読ませる量は、そのまま消費量になる。自分で削れるものは先に削る。

## 出力の形と長さを指定する

出力トークンも消費される。しかも入力より単価が高いことが多い。

「箇条書きで5つ」「300字以内」「結論だけ。前置き不要」。形と長さを指定するだけで、無駄な前置きや繰り返しが切れる。OpenAIの公式ヘルプでも、長さや形を具体的に指示することが出力制御の手段として挙げられている。APIならverbosityをlowにする手もある。

## 会話を区切る

長引いたスレッドは、要約して新しい会話に移る。

話題が変わったのに同じスレッドで続けるのは最悪だ。関係ない履歴を毎回読ませていることになる。区切りで「ここまでの要点を要約して」と頼み、その要約だけ持って新規に始める。これだけで入力が一気に軽くなる。

## コマンドとスキルで削る

道具側にも節約の仕組みがある。

Claude Codeの「/compact」みたいな文脈圧縮コマンドは、伸びた履歴を要約に置き換えて、次回から読ませる量を減らす。手動で要約して移る作業の自動化版だ。ただし圧縮しすぎると前提が落ちるので、作業の節目で使うのがいい。

スキルも効く。手順書やルールを「必要なときだけ読み込ませる」形にしておけば、常時プロンプトに全部載せるより軽い。毎回「前提はこうで、手順はこうで」と説明し直す往復も消える。よく使う指示を短いコマンドにしておくのも同じ話だ。入力が短くなり、往復が減る。

## 軽い作業は軽いモデルへ

モデルの単価差は大きい。たとえばClaudeでは、Opus 5.5が入力100万トークンあたり4ドル、Haiku 5.5は0.10ドルからと、公式の価格表で数十倍の開きがある。

分類、抽出、定型の整形みたいな軽い作業に、最高性能のモデルは要らない。Anthropicの公式ドキュメントでも、速くて安いモデルから始めて、足りないところだけ上げる進め方が推奨されている。重い判断だけ大きいモデルに回す。

## 考えさせる量も調整できる

推論モデルは、答える前に考える分もトークンを消費する。OpenAIのreasoning.effortみたいに、思考の深さを設定できるものも多い。

単純な作業に深い思考は要らない。逆に、難しい判断で思考を絞ると精度が落ちて、結局やり直しになる。作業の重さに合わせて調整する。これもモデル使い分けと同じ話だ。

## キャッシュが効く形にする

プロンプトキャッシュという仕組みがある。前に処理した入力の先頭部分（プレフィックス）と完全に一致すれば、その分を再処理せずに済み、割引が効く。

Anthropicではキャッシュ読み取りが通常入力の0.1倍以下、つまり最大で9割引きになる。書き込みは5分保持で1.25倍、1時間保持で2倍と割増だが、繰り返し使うならすぐ元が取れる。OpenAIは自動で効き、キャッシュされた入力は最大95%引きと公式に案内されている。ただし1,024トークン以上の共通部分が要る。

効かせるコツは単純だ。固定の指示や資料を前に置き、毎回変わるものを後ろに置く。先頭に日時みたいな変動要素を入れると、そこで一致が切れてキャッシュが死ぬ。

チャット画面で使う分には意識しなくていい場面も多い。でもAPIやエージェントで回すなら、ここが一番大きなレバーになる。

## 先回りはタダじゃない

エージェントの先回りや定期実行は便利だ。だが裏で動くたびにトークンを食っている。

見回りの頻度、確認する範囲、報告の条件。ここを雑に設定すると、寝ている間に枠が溶ける。任せる範囲を決めるのと同じくらい、「どこまで自動で回すか」を決めることが大事だ。

結局、指示を具体的に書く作業はキーボードを叩く作業だ。毎日触る道具は快適な方がいい。[HHKB（楽天市場）](https://rpx.a8.net/svt/ejp?a8mat=4BISVB+DUBU42+2HOM+BW8O1&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26121702244_4BISVB_DUBU42_2HOM_BW8O1%3Fpc%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Fpfu%252Fhhkb-hybrid-type-s-jp-sum%252F%26m%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Fpfu%252Fhhkb-hybrid-type-s-jp-sum%252F![](https://www19.a8.net/0.gif?a8mat=4BISVB+DUBU42+2HOM+BW8O1)) / [HHKB（Amazon）](https://px.a8.net/svt/ejp?a8mat=4BISVB+FJNHF6+249K+BWGDT&a8ejpredirect=https%3A%2F%2Fwww.amazon.co.jp%2Fdp%2FB082TSZ27D%3Ftag%3Da8-affi-322946-22![](https://www15.a8.net/0.gif?a8mat=4BISVB+FJNHF6+249K+BWGDT)) みたいな定番に投資するのは、悪くない選択だと思う。

## おわりに

トークン節約は、ケチる話じゃない。無駄な往復と無駄な入力を削る話だ。

指示を具体的に。背景は要約。出力は形を指定。会話は区切る。コマンドとスキルで削る。モデルは使い分ける。キャッシュが効く並びにする。先回りの範囲を決める。

どれも地味だ。だが効く。枠が足りないと嘆く前に、まず使い方を見直した方がいい。

## 出典

- Anthropic「Prompt caching」 https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- Anthropic「Optimizing for cost and intelligence」 https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence?trk=public_post_comment-text
- Anthropic「Choosing the right model」 https://platform.claude.com/docs/en/about-claude/models/choosing-a-model
- Anthropic「Models overview」 https://platform.claude.com/docs/en/models/overview
- OpenAI「Prompt caching」 https://developers.openai.com/api/docs/guides/prompt-caching
- OpenAI「Controlling the length of OpenAI model responses」 https://help.openai.com/en/articles/5072518-controlling-the-length-of-openai-model-responses

※この記事にはアフィリエイトリンク（広告）を含みます。
