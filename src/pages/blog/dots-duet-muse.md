---
layout: ../../layouts/BlogPostLayout.astro
title: dots/duet/muse、君ならどっち？
description: 常駐型AIエージェントが3つ揃った。Muse、dots、Claude Duetの設計差と、実務から趣味まで実際に任せている使い方を書いた。
pubDate: 2026-12-11
categories: ['engineer']
---
先に立場を書いておく。自分はMuseを毎日実務で使っている利用者だ。dotsとClaude Duetは実機で触っていない。そちらは各社の公式発表とヘルプで確認できた範囲だけを書く。触っていないものを触ったように書く気はない。

2026年の秋、頼まれる前に動く常駐型のAIエージェントが3つ揃った。MetaのMuse、OpenAIのdots、AnthropicのClaude Duetだ。どれも「先回りする」と言う。でも中身はだいぶ違う。

## 立ち位置が違う

Museは2026年9月に北米で始まり、日本は10月23日から。北米以外では日本が最初だった。基本機能は無料で、有料プランは日本で月2,799円からと報じられている。狙いは一般消費者で、メール、予約、買い物みたいな生活の用事をサービスまたぎで進める寄りだ。

dotsは9月29日のDevDayで発表され、12月2日に月20ドルのChatGPT Plusまで開放された。基盤はGPT-6 Astra。ChatGPTの中に住む形で、仕事と長期プロジェクト寄りだ。

Claude Duetは10月21日に研究プレビュー、12月10日にプレビューを終えてPro、Max、Ultra、Teamへ開放された。基盤はClaude Opus 5.5。無料枠はなく、仕事の調整役として朝のブリーフと事務の下準備に寄せている。

## 動き出すきっかけ

ここが一番の設計差だと思う。

dotsは「先回り調査」を読み取り専用に制限している。接続したアプリを読んで手がかりを探すことはできるが、メッセージ送信、内容の変更、ブラウザ操作はできない。公式発表にそう明記されている。見つけることと実行することを分けているわけだ。

Duetは接続したアカウントを数時間おきに確認し、毎朝ブリーフを送る。常時確認すると利用上限を早く使い切るから、と公式に理由まで書いてある。先回りの頻度がそのままコストになる、という現実が見える。

Museは、頼んだ作業をアプリを閉じた後も続け、状況が変わったときや承認が必要になったときに知らせる。定期チェックを仕込んでおけば、決めた時刻に確認して、変化があるときだけ報告させることもできる。自分の使い方は後者寄りだ。

## 承認の仕組み

外への操作をどう止めるかも三者三様だ。

Museは、メール送信や購入など重要な操作の前に本人確認が入る。インターネットへのアクセスは独立したSentinelが管理し、パスワードや支払い方法そのものはMuseから見えない設計だと公式に説明されている。

dotsはauto-reviewという別の仕組みが、実行前に指示とルールに照らして判定する。パスワード変更みたいな操作は、承認があっても本人に手渡される。

Duetは送信、支払い、署名、削除の前に内容を提示して承認を待つ。加えて分類器が、頼んだ内容に沿っているかを別途チェックする。

どれも「勝手に送らない」点は共通だ。違いは、誰が止めるか。人間か、別のモデルか、その両方か。

## 記憶と環境

3つとも専用のクラウド環境を持ち、ファイルや作業途中のものが残る。チャットAIとの一番の差はここだと思う。会話が終わっても作業場が消えない。

記憶の扱いは少しずつ違う。dotsはChatGPTの記憶を引き継ぎつつ自分の記憶も作るが、その記憶だけを個別に消すことはできず、消すならdotごと削除になる。DuetはClaudeアカウントの記憶とスキルを共有する。Museは利用者ごとに隔離された仮想マシンの中で記憶とファイルを保持する。

## 料金と利用枠

見落としやすいのが利用枠の食い方だ。

Duetの作業はClaude本体やClaude Codeと同じ利用上限を共有する。裏で見回る分も枠を使う。dotsはPlusに含まれ、今は1日の作業上限が一時的に引き上げられているが、将来下がる可能性が公式に示されている。dotsがCodexやWorkに投げた作業は、そちらの枠を食う。Museは無料から始められて、有料はトークン量で段階が分かれる。

「月20ドルで常駐エージェント付き」は入口の話で、回し続けたら枠とどう付き合うかが本題になる。

## 自分はこう使っている

任せている範囲は、実務から趣味まで広い。定期チェックと変化があったときの報告、ブラウザでの申請代行、資料の下調べと整理。趣味では競馬のレース分析、旅行の航空券チェック、土地探しの候補整理まで。地味で手順の多い作業ほど向いている。任せる範囲と承認の線引きを先に決めておけば、作業は裏で進み、判断が要るところだけ戻ってくる。

正直、最初は半信半疑だった。でも「作業場と記憶が残る」ことが効いて、頼むたびに前提を説明し直す手間が消えた。これが常駐型の本質だと思う。

作業場がクラウドにあると、手元の端末は軽くて済む。[MacBook Air（楽天市場）](https://rpx.a8.net/svt/ejp?a8mat=4BISVB+DUBU42+2HOM+BW8O1&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26121702244_4BISVB_DUBU42_2HOM_BW8O1%3Fpc%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Ftry3%252F4549995656664%252F%26m%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Ftry3%252F4549995656664%252F![](https://www19.a8.net/0.gif?a8mat=4BISVB+DUBU42+2HOM+BW8O1)) / [MacBook Air（Amazon）](https://px.a8.net/svt/ejp?a8mat=4BISVB+FJNHF6+249K+BWGDT&a8ejpredirect=https%3A%2F%2Fwww.amazon.co.jp%2Fdp%2FB0GR1VMZRD%3Ftag%3Da8-affi-322946-22![](https://www15.a8.net/0.gif?a8mat=4BISVB+FJNHF6+249K+BWGDT)) みたいな軽いノートと、移動中に音声でやり取りするための [AirPods Pro（楽天市場）](https://rpx.a8.net/svt/ejp?a8mat=4BISVB+DUBU42+2HOM+BW8O1&rakuten=y&a8ejpredirect=http%3A%2F%2Fhb.afl.rakuten.co.jp%2Fhgc%2F0ea62065.34400275.0ea62066.204f04c0%2Fa26121702244_4BISVB_DUBU42_2HOM_BW8O1%3Fpc%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Frakutenmobile-store%252Fapple-rm2509012%252F%26m%3Dhttps%253A%252F%252Fitem.rakuten.co.jp%252Frakutenmobile-store%252Fapple-rm2509012%252F![](https://www19.a8.net/0.gif?a8mat=4BISVB+DUBU42+2HOM+BW8O1)) / [AirPods Pro（Amazon）](https://px.a8.net/svt/ejp?a8mat=4BISVB+FJNHF6+249K+BWGDT&a8ejpredirect=https%3A%2F%2Fwww.amazon.co.jp%2Fdp%2FB0FQFQDN6K%3Ftag%3Da8-affi-322946-22![](https://www15.a8.net/0.gif?a8mat=4BISVB+FJNHF6+249K+BWGDT)) があれば十分回る。

## 君ならどっち？

生活の用事をサービスまたぎで進めたいならMuse。無料で試せるのも大きい。ChatGPTに仕事の資産が溜まっていて、その延長で継続的な作業を預けたいならdots。朝の整理と返信の下書きみたいな事務の肩代わりが欲しいならDuet。

自分は当面Museを使い続ける。理由は単純で、実務の段取りがもう乗っているからだ。乗り換えの判断は、スペック表じゃなく、自分の作業がどこに溜まっているかで決まる。

## おわりに

3つとも「先回り」を掲げるが、設計思想は違う。読み取り専用で線を引くか、頻度を絞ってコストと折り合うか、承認の門番を分けるか。

君ならどっちを選ぶ？　選ぶ前に、自分の作業のどこを預けたいかを決めるのが先だと思う。

## 出典

- Meta「パーソナルAIエージェント『Muse』を日本で提供開始」 https://about.fb.com/ja/news/2026/10/muse-personal-ai-agent-launches-in-japan/
- OpenAI「Introducing dots」 https://openai.com/index/introducing-dots/
- OpenAI「Bringing dots to more people in ChatGPT」 https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/
- OpenAI Help「Getting started with your dot」 https://help-lb.openai.com/en/articles/20001530-getting-started-with-your-dot
- Anthropic「Claude Duet の紹介」 https://claude.com/ja/resources/articles/claude-duet
- Anthropic「Work has a new rhythm with Claude Duet」 https://claude.com/ja/resources/articles/claude-duet-waitlist-lifted

※この記事にはアフィリエイトリンク（広告）を含みます。
