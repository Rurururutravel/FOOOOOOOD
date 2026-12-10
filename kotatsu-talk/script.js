import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  arrayUnion,
  increment,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// ==========================================
// Firebaseの設定
// ==========================================
const firebaseConfig = {
  apiKey: "AIzaSyA2vGpLJ2HlSbgf58N6qdNGvu1C0AQzCm0",
  authDomain: "groupwork-isd.firebaseapp.com",
  projectId: "groupwork-isd",
  storageBucket: "groupwork-isd.firebasestorage.app",
  messagingSenderId: "638534197873",
  appId: "1:638534197873:web:16230f4ebfea024b0631d0",
  measurementId: "G-7W7CYHZ72C"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ==========================================
// 1. 質問データセット（3問・5問・10問）
// ==========================================
const questionSets = {
  3: [
    { axis: "R", text: "グループの中に、初対面やまだあまり話したことがない人がいる。" },
    { axis: "E", text: "今のグループの雰囲気は静かで、議論が盛り上がるか少し不安だ。" },
    { axis: "M", text: "正直まだ頭が本調子ではなく、いきなり本題を考えるのはしんどい。" }
  ],
  5: [
    { axis: "R", text: "グループの中に、初対面やまだあまり話したことがない人がいる。" },
    { axis: "R", text: "お互いの「得意なこと」や「趣味」などをまだあまり知らない。" },
    { axis: "E", text: "失敗したり、的外れな意見を言ったりしたら恥ずかしい空気がある。" },
    { axis: "E", text: "今のグループの雰囲気は静かで、議論が盛り上がるか少し不安だ。" },
    { axis: "M", text: "正直まだ頭が本調子ではなく、いきなり本題を考えるのはしんどい。" }
  ],
  10: [
    { axis: "R", text: "グループの中に、初対面やまだあまり話したことがない人がいる。" },
    { axis: "R", text: "まだお互いに気を遣って、遠慮しているように感じる。" },
    { axis: "R", text: "お互いの「得意なこと」や「趣味」などをまだあまり知らない。" },
    { axis: "E", text: "今のグループの雰囲気は静かで、活気がない。" },
    { axis: "E", text: "このまま本題に入ると、特定の人だけが発言することになりそうだ。" },
    { axis: "E", text: "くだらないことや、思いつきのアイデアは言いづらい雰囲気だ。" },
    { axis: "E", text: "全員がスマホやPCを見たまま、無言の時間が続くことがある。" },
    { axis: "M", text: "授業の最初や昼食後などで、少し眠気や疲れを感じる。" },
    { axis: "M", text: "いきなり「アイデアを出して」と言われても、すぐには思い浮かばない。" },
    { axis: "M", text: "グループワークに向けた心の準備・頭の体操がまだできていない。" }
  ]
};

// ==========================================
// 2. 全15個のゲームデータベース
// ==========================================
const games = [
  {
    id: 1,
    name: "2つの本当と1つの嘘",
    image: "images/game-1.png",
    categories: ["know"],
    time: "10分",
    rule: "自分のエピソードを3つ話し、そのうち1つだけ混ぜた「嘘」を他のメンバーが当てるゲームです。順番に1人ずつ発表しましょう。",
    toolType: "roulette",
    toolTitle: "トークテーマ・ルーレット",
    items: [
      "テーマ：幼少期の思い出",
      "テーマ：最近のちょっとした失敗談",
      "テーマ：実は密かに自慢できること",
      "テーマ：休日の過ごし方",
      "テーマ：今までで一番驚いた出来事",
      "テーマ：好きな食べ物・苦手な食べ物",
      "テーマ：コンビニやカフェでよく買うもの",
      "テーマ：料理・自炊にまつわる話",
      "テーマ：ちょっとした癖やマイルール",
      "テーマ：最近ハマっていること・マイブーム",
      "テーマ：朝起きてから家を出るまでの習慣",
      "テーマ：行ったことがある場所・旅行の思い出",
      "テーマ：これまでの習い事や部活動の経験",
      "テーマ：実は持っている資格・ちょっとした特技",
      "テーマ：自分の性格や「実は〇〇な一面」",
      "テーマ：よく見る動画やSNSのジャンル"
    ]
  },
  {
    id: 2,
    name: "NGワードゲーム",
    image: "images/game-2.png",
    categories: ["know", "bond"],
    time: "10分",
    rule: "1人ずつ画面を見て自分の「NGワード」を確認し、他の人にバレないように会話します。相手に自分のNGワードを言わせないように誘導しましょう。",
    toolType: "secret",
    toolTitle: "1人ずつこっそりNGワードを引く",
    items: [
      "NGワード：「えーと」",
      "NGワード：「なるほど」",
      "NGワード：「確かに」",
      "NGワード：「すごい」",
      "NGワード：「マジで」",
      "NGワード：「でも」",
      "NGワード：「大学」",
      "NGワード：「なんか」",
      "NGワード：「てか（っていうか）」",
      "NGワード：「普通に」",
      "NGワード：「一応」",
      "NGワード：「結構」",
      "NGワード：「逆に」",
      "NGワード：「ぶっちゃけ」",
      "NGワード：「とりあえず」",
      "NGワード：「わかる」",
      "NGワード：「ほんと（本当）」",
      "NGワード：「やばい」",
      "NGワード：「いいな」",
      "NGワード：「絶対」",
      "NGワード：「うそ（嘘）」",
      "NGワード：「バイト」",
      "NGワード：「授業」",
      "NGワード：「課題」",
      "NGワード：「スマホ」",
      "NGワード：「眠い（寝る）」",
      "NGワード：「ご飯」",
      "NGワード：「好き」",
      "NGワード：「昨日」"
    ]
  },
  {
    id: 3,
    name: "ito（イト）",
    image: "images/game-3.png",
    categories: ["know", "bond"],
    time: "15分",
    rule: "1〜100の数字を1人1つ思い浮かべ（またはメモに書き）、数字は秘密にしたままお題に沿った例え話だけで大きさを伝え合い、小さい順に並べましょう。",
    toolType: "roulette",
    toolTitle: "ito（イト）のお題ルーレット",
    items: [
      "お題：人気のコンビニ商品（1:不人気 〜 100:超人気）",
      "お題：無人島に持っていきたいもの（1:不要 〜 100:必須）",
      "お題：強そうな動物（1:最弱 〜 100:最強）",
      "お題：嬉しいプレゼント（1:微妙 〜 100:最高）",
      "お題：言われて嬉しい褒め言葉（1:微妙 〜 100:最高）",
      "お題：人気のおにぎりの具（1:不人気・渋い 〜 100:王道・大人気）",
      "お題：カレーに入っていると嬉しい具材（1:微妙・いらない 〜 100:絶対ほしい・主役）",
      "お題：焼肉で人気のメニュー（1:控えめ・マニアック 〜 100:絶対頼む大人気）",
      "お題：自炊で作る料理の手間・難易度（1:超カンタン 〜 100:超本格・大変）",
      "お題：ちょっと贅沢だなと思うこと（1:日常のささやかな贅沢 〜 100:超豪華・特別な日）",
      "お題：スマホに入っていると嬉しいアプリ（1:ほぼ使わない 〜 100:毎日絶対に開く）",
      "お題：一人暮らし・新生活に必要なもの（1:なくても困らない 〜 100:初日から絶対必要）",
      "お題：休日の過ごし方の充実度（1:ダラダラ・省エネ 〜 100:超アクティブ・大充実）",
      "お題：日常の小さな幸せ・ラッキーな出来事（1:少し嬉しい 〜 100:奇跡レベルの幸運）",
      "お題：日常のちょっとしたピンチ・焦る瞬間（1:まあ平気 〜 100:血の気が引くレベル）",
      "お題：アルバイトや作業で「大変そう…」と思うこと（1:余裕・楽勝 〜 100:過酷・ハード）",
      "お題：遅刻したときの言い訳（1:納得の正当理由 〜 100:苦しすぎる苦肉の策）",
      "お題：手に入れたい特殊能力・超能力（1:地味・使い道がない 〜 100:最強・憧れる）",
      "お題：タイムマシンで行ってみたい時代や場面（1:興味ない 〜 100:絶対行きたい）",
      "お題：子供の頃に憧れた職業（1:現実的・地味 〜 100:花形・ヒーロー）",
      "お題：ゾンビが溢れる世界で生き残るために必要なもの（1:役立たず 〜 100:生存必須）",
      "お題：有名人・歴史上の人物の知名度（1:マニアック 〜 100:誰でも知ってる）"
    ]
  },
  {
    id: 4,
    name: "ビンゴ自己紹介",
    image: "images/game-4.png",
    categories: ["know", "bond"],
    time: "10分",
    rule: "紙に3×3のマスを描き、画面のお題一覧から「当てはまる人がいそう！」と思うものを各自9つ選んで好きなマスに書き入れます。順番に質問し合い、グループ内で当てはまる人がいたらそのマスを開けましょう。",
    toolType: "list",
    toolTitle: "あるある共感お題一覧（ここから9つ選ぼう！）",
    items: [
      "アラームを5分おきに複数かけている",
      "スマホの充電が10%以下になりがち",
      "コンビニに行くと予定外のものを買ってしまう",
      "寝る前にスマホを見て夜ふかししがち",
      "テストや課題はギリギリまでやらないタイプ",
      "実はかなり人見知りな方だ",
      "お笑い・YouTube・動画配信をよく見る",
      "甘いもの（スイーツ）が大好き",
      "旅行の計画を立てるのが好き",
      "インドア派で休日は家にいることが多い",
      "朝より完全に夜型だ",
      "辛いものが大好き",
      "犬派より猫派だ",
      "ラーメンはこってり派だ",
      "傘を置き忘れた・なくしたことがある",
      "「期間限定」の文字に弱い",
      "音楽を聴きながら作業・移動することが多い",
      "写真を撮るときついピースをしてしまう",
      "映画やドラマを見て泣いたことがある",
      "カフェやファミレスで長居しがち",
      "実は方向音痴だ",
      "1人でラーメン屋やカフェに入れる",
      "推し（好きなアーティスト・アニメ・俳優など）がいる",
      "笑いのツボが浅い方だ"
    ]
  },
  {
    id: 5,
    name: "性格診断ゲーム",
    image: "images/game-5.png",
    categories: ["know", "warmup"],
    time: "10分",
    rule: "2択の質問を出し合い、自分のタイプやグループワークで得意な役割（アイデア出し・まとめ役など）をお互いに共有しましょう。",
    toolType: "roulette",
    toolTitle: "価値観2択ルーレット",
    items: [
      "質問：旅行に行くなら「綿密に計画派」or「行き当たりばったり派」？",
      "質問：作業するなら「先に全部終わらせる派」or「締切ギリギリ派」？",
      "質問：議論では「アイデアを出す派」or「意見をまとめる派」？",
      "質問：休日は「外に出かけたい派」or「家でゆっくり派」？"
    ]
  },
  {
    id: 6,
    name: "はぁって言うゲーム",
    image: "images/game-6.png",
    categories: ["speak", "bond"],
    time: "10分",
    rule: "共通のお題ワードとA〜Fの演技一覧を全員で確認したあと、1人ずつ自分の担当をこっそり引きます。身振り手振りを使わず、声と表情だけで演じて他のメンバーにどのアルファベットか当ててもらいましょう。",
    toolType: "haa",
    toolTitle: "お題一覧＆個別担当配布ツール",
    items: [
      {
        word: "なんで",
        choices: [
          "A：怒りの「なんで」",
          "B：感心・納得の「なんで」",
          "C：ショック・絶望の「なんで」",
          "D：笑いながらツッコむ「なんで」",
          "E：純粋な疑問の「なんで」",
          "F：甘え・おねだりの「なんで」"
        ]
      },
      {
        word: "はぁ",
        choices: [
          "A：怒りの「はぁ」",
          "B：感心・納得の「はぁ」",
          "C：失恋・ショックの「はぁ」",
          "D：呆れ・ため息の「はぁ」",
          "E：とぼけ・聞き返しの「はぁ」",
          "F：ほっと一息つく「はぁ」"
        ]
      },
      {
        word: "えー",
        choices: [
          "A：嬉しい驚きの「えー」",
          "B：不満・ブーイングの「えー」",
          "C：信じられない・疑いの「えー」",
          "D：照れ・謙遜の「えー」",
          "E：迷い・考え中の「えー」",
          "F：悲しみ・残念な「えー」"
        ]
      },
      {
        word: "好き",
        choices: [
          "A：本気の告白の「好き」",
          "B：食べ物に対する「好き」",
          "C：友達・推しへの軽い「好き」",
          "D：照れ隠しのツンデレな「好き」",
          "E：お世辞・社交辞令の「好き」",
          "F：切ない片思いの「好き」"
        ]
      },
      {
        word: "ヤバい",
        choices: [
          "A：絶体絶命・ピンチの「ヤバい」",
          "B：美味しさ・感動の「ヤバい」",
          "C：眠気・疲れ限界の「ヤバい」",
          "D：テンション爆上がりの「ヤバい」",
          "E：ドン引き・恐怖の「ヤバい」",
          "F：笑いすぎて苦しい「ヤバい」"
        ]
      },
      {
        word: "うん",
        choices: [
          "A：元気いっぱいの返事の「うん」",
          "B：話を聞いていない適当な「うん」",
          "C：深く共感・納得した「うん」",
          "D：迷いながら渋々同意する「うん」",
          "E：優しく励ます・寄り添う「うん」",
          "F：秘密を共有する小声の「うん」"
        ]
      }
    ]
  },
  {
    id: 7,
    name: "ウミガメのスープ",
    image: "images/game-7.png",
    categories: ["speak", "warmup"],
    time: "15分",
    rule: "1人が出題者になり問題文を読み上げます。解答者は「はい」「いいえ」「関係ありません」で答えられる質問を繰り返して真相を推理しましょう。",
    toolType: "quiz",
    toolTitle: "ウミガメのスープ問題集（全10問）",
    items: [
      {
        q: "【問題1：ウミガメのスープ】ある男がレストランで「ウミガメのスープ」を一口飲んだ。男は店員に「これは本当にウミガメのスープですか？」と尋ね、店員が「はい」と答えると、男はショックを受けて店を飛び出した。なぜ？",
        a: "【真相】男は以前、海で遭難して仲間と飢えをしのいだ際、仲間から「これはウミガメのスープだ」と飲まされたスープがあった。しかしレストランで本物を飲んだことで、あの時飲まされたのは別のものだったと気づいてしまったから。"
      },
      {
        q: "【問題2：10階に住む男】ある男がマンションの10階に住んでいる。毎日エレベーターで1階まで降りて出勤するが、帰りは7階までしかエレベーターに乗らず、残りの3階分は階段で上がる。ただし雨の日だけは10階までエレベーターで行く。なぜ？",
        a: "【真相】男は背が低く（または子供で）、エレベーターの「7階」のボタンまでしか手が届かないから。雨の日は持っている傘の先を使って10階のボタンを押せる。"
      },
      {
        q: "【問題3：半分に折れたマッチ棒】砂漠の真ん中に、半分に折れたマッチ棒を握りしめた男が倒れている。周りには荷物や服が散らばっており、足跡は一切ない。一体何があった？",
        a: "【真相】男は仲間たちと熱気球に乗っていたが、高度が下がり墜落しそうになったため、荷物や服をすべて捨てた。それでも重さが足りず、マッチ棒でくじ引きをして一番短いマッチを引いた男が飛び降りることになったから。"
      },
      {
        q: "【問題4：大遅刻なのに大絶賛】会社員のユウタは、大事な会議の日に1時間も大遅刻をして出社した。ところが上司は怒るどころか「よくやった！ありがとう！」とユウタを大絶賛した。なぜ？",
        a: "【真相】ユウタは出社途中に道端で急病人（または迷子）を助けており、その相手が実は今日の会議の重要な取引先の社長だったから。"
      },
      {
        q: "【問題5：密室の水たまり】鍵のかかった密室の中で、天井からぶら下がったロープの真下に水たまりができている。部屋には踏み台になるような家具は何一つない。どうやって天井のロープに届いた？",
        a: "【真相】大きな氷の塊の上に立ち、時間が経って氷が溶けて水たまりになったから。"
      },
      {
        q: "【問題6：お弁当を置いて帰った男】コンビニで店員に「お弁当温めますか？」と聞かれた男は「お願いします」と答えた。しかし男は温め終わったお弁当を受け取らず、そのまま店を出て行ってしまった。なぜ？",
        a: "【真相】男はそのコンビニの店員であり、休憩時間に入る自分の分（または客の分）のお弁当をレジで温めてもらった後、バックヤードや外の業務に出たから（または別の人の分を会計して先に店を出たから）。"
      },
      {
        q: "【問題7：双子ではない2人】同じ両親から同じ日の同じ時刻に生まれた2人の赤ちゃんがいる。顔もそっくりだが、2人は「双子」ではないという。一体なぜ？",
        a: "【真相】2人は「三つ子（または四つ子）」のうちの2人だから。"
      },
      {
        q: "【問題8：音楽が止まった瞬間】サーカスの会場で、それまで流れていた音楽がふっと止まった。その直後、観客から大きな悲鳴が上がった。何が起きた？",
        a: "【真相】目隠しをして綱渡りをしていた演者が、音楽の終わりを「ゴールに到達した合図」だと勘違いして、ゴールの手前で一歩踏み出してしまったから。"
      },
      {
        q: "【問題9：真夜中の無言電話】ホテルに泊まっていた男が、真夜中に隣室の部屋へ電話をかけ、相手が「もしもし」と出た瞬間に何も言わずに電話を切った。その後、男は安心してぐっすり眠ることができた。なぜ？",
        a: "【真相】隣室の客のいびきがうるさくて眠れなかった男は、電話を鳴らして一度相手を起こすことでいびきを止めさせ、相手が再び寝つく前に自分が先に眠ろうとしたから。"
      },
      {
        q: "【問題10：逆走を見逃す警察官】タクシーの運転手が、一方通行の道路を堂々と逆走している。すぐ近くに警察官が立っていたが、まったく注意しようとしない。なぜ？",
        a: "【真相】そのタクシー運転手は、車に乗らずに徒歩で道路を歩いていただけだから。"
      }
    ]
  },
  {
    id: 8,
    name: "お絵かき伝言ゲーム",
    image: "images/game-8.png",
    categories: ["speak", "bond"],
    time: "10分",
    rule: "最初の人だけがお題を見て「絵」を描き、次の人は絵を見て「文字」を書き、さらに次の人が「絵」を描く…と順番に伝言していきましょう。",
    toolType: "roulette",
    toolTitle: "お絵かきお題ルーレット",
    items: [
      "お題：自転車に乗るパンダ",
      "お題：スマホをいじる宇宙人",
      "お題：ラーメンを食べるライオン",
      "お題：空を飛ぶ冷蔵庫",
      "お題：ギターを弾くゴリラ",
      "お題：スキーをするペンギン"
    ]
  },
  {
    id: 9,
    name: "ジェスチャーゲーム",
    image: "images/game-9.png",
    categories: ["speak", "bond", "tension"],
    time: "10分",
    rule: "出題者は声を出さずに身振り手振りだけでお題を表現し、他のメンバーは何を表しているか当てましょう。",
    toolType: "roulette",
    toolTitle: "ジェスチャーお題ルーレット",
    items: [
      "お題：ボウリングでストライクを取る人",
      "お題：熱いラーメンをフーフーして食べる人",
      "お題：満員電車で耐える人",
      "お題：ゾンビ",
      "お題：ゴリラ",
      "お題：サーフィンをする人",
      "お題：カメラマン"
    ]
  },
  {
    id: 10,
    name: "指スマ（いっせーのーせ）",
    image: "images/game-10.png",
    categories: ["speak", "tension"],
    time: "5分",
    rule: "「いっせーのーせ、〇！」の掛け声とともに親指を上げ、全員の上がった親指の合計数を当てます。当たった人から抜けていき、最後まで残った人が負けです。",
    toolType: "none"
  },
  {
    id: 11,
    name: "ワードウルフ",
    image: "images/game-11.png",
    categories: ["speak", "warmup"],
    time: "10分",
    rule: "全員に共通のお題が配られますが、1人だけ微妙に違うお題（ウルフ）が配られます。話し合いを通して少数派のウルフを見つけ出しましょう。",
    toolType: "wolf",
    toolTitle: "ワードウルフお題配布ツール",
    items: [
      { citizen: "うどん", wolf: "そば" },
      { citizen: "ディズニーランド", wolf: "USJ（ユニバ）" },
      { citizen: "マクドナルド", wolf: "ケンタッキー" },
      { citizen: "LINE", wolf: "Instagram" },
      { citizen: "夏休み", wolf: "春休み" },
      { citizen: "たけのこの里", wolf: "きのこの山" }
    ]
  },
  {
    id: 12,
    name: "たけのこニョッキ",
    image: "images/game-12.png",
    categories: ["tension"],
    time: "5分",
    rule: "「1ニョッキ！」「2ニョッキ！」と他の人とタイミングが被らないように順番に宣言して手を挙げます。他の人と被ったり、最後まで残ったりしたらアウトです。",
    toolType: "none"
  },
  {
    id: 13,
    name: "文字数制限しりとり",
    image: "images/game-13.png",
    categories: ["tension", "warmup"],
    time: "10分",
    rule: "ルーレットで指定された文字数の言葉だけでしりとりを繋ぎます。リズムよくテンポ良く答えていきましょう。",
    toolType: "roulette",
    toolTitle: "指定文字数ルーレット",
    items: [
      "ルール：【 3文字 】の言葉限定！",
      "ルール：【 4文字 】の言葉限定！",
      "ルール：【 5文字 】の言葉限定！",
      "ルール：【 3文字 → 4文字 → 3文字… 】と交互！"
    ]
  },
  {
    id: 14,
    name: "山手線ゲーム",
    image: "images/game-14.png",
    categories: ["tension", "warmup"],
    time: "10分",
    rule: "ルーレットで出たお題に沿って、手拍子のリズムに合わせながら順番に単語を言っていくゲームです。",
    toolType: "roulette",
    toolTitle: "山手線ゲームお題ルーレット",
    items: [
      "お題：赤いもの",
      "お題：コンビニで買えるもの",
      "お題：都道府県",
      "お題：漢字一文字の動物",
      "お題：学校の教室にあるもの",
      "お題：丸いもの",
      "お題：カタカナ3文字の言葉"
    ]
  },
  {
    id: 15,
    name: "マジカルバナナ",
    image: "images/game-15.png",
    categories: ["tension", "warmup"],
    time: "10分",
    rule: "最初の単語を決め、「〇〇と言ったら△△」と前の人が言った言葉から連想される言葉をリズムに合わせて繋いでいきましょう。",
    toolType: "roulette",
    toolTitle: "スタート単語ルーレット",
    items: [
      "スタート単語：「バナナ」",
      "スタート単語：「大学生」",
      "スタート単語：「スマホ」",
      "スタート単語：「夏休み」",
      "スタート単語：「コンビニ」",
      "スタート単語：「東京」"
    ]
  }
];

// ==========================================
// 3. MBTI風診断データ（全8タイプ）
// ==========================================
const mbtiResults = {
  "FQP": {
    name: "まだ見ぬ原石たちの集い",
    image: "images/mbti-FQP.png",
    purposeId: "know",
    purposeName: "1. メンバーについて知りたい",
    feature: "お互いをよく知らず、少し探り合っていて無言になりがち。しかし裏を返せば「誰がどんな才能を秘めているか分からない」伸びしろ無限大の状態です。",
    advice: "まずは「正解」を出そうとせず、お互いの人間性を知ることに時間を使いましょう。思いっきり笑い合えば最強チームに化けます。"
  },
  "FQR": {
    name: "秘めたる天才ハッカー集団",
    image: "images/mbti-FQR.png",
    purposeId: "speak",
    purposeName: "2. 発言しやすくしたい",
    feature: "頭の回転は早くワークへの意識も高いのに、初対面で気を遣って様子見をしている状態。内に秘めたアイデアの質はピカイチです。",
    advice: "素晴らしい思考力を持っているので、あとは「発言する勇気」だけ。くだらない意見でも否定しない空気でアウトプットを増やしましょう。"
  },
  "FAP": {
    name: "陽キャな即席サーカス団",
    image: "images/mbti-FAP.png",
    purposeId: "bond",
    purposeName: "3. もっと仲を深めたい",
    feature: "初対面なのにノリが良く、コミュニケーション能力が非常に高いグループ。ただ、楽しすぎてワークの本題からは少し遠ざかっているかもしれません。",
    advice: "持ち前の明るさは最大の武器です。ゲームで仲を深めつつ、「今日目指すゴール」を確認してから勢いよくスタートしましょう。"
  },
  "FAR": {
    name: "敏腕フリーランスのドリームチーム",
    image: "images/mbti-FAR.png",
    purposeId: "know",
    purposeName: "1. メンバーについて知りたい",
    feature: "初対面でもすぐに的確な議論ができる即戦力集団。目的意識が高く、すぐにでも素晴らしい成果を出せるエリートたちです。",
    advice: "完璧な滑り出しですが、業務的になりすぎると息切れすることも。お互いの「素の自分」を知ることで予想以上の化学反応が起きます。"
  },
  "KQP": {
    name: "安心と信頼の老舗旅館",
    image: "images/mbti-KQP.png",
    purposeId: "tension",
    purposeName: "4. テンションを上げたい",
    feature: "既にお互いを知っていて居心地が良い反面、完全にリラックスモードに入っていてエンジンがかかっていません。この「安心感」は最高の土台です。",
    advice: "誰が何を言っても受け入れてくれる温かい空気があるので、あとは脳を起こすだけ。少しテンションの上がるゲームで議論モードへ移行しましょう。"
  },
  "KQR": {
    name: "優しき平和主義者ギルド",
    image: "images/mbti-KQR.png",
    purposeId: "speak",
    purposeName: "2. 発言しやすくしたい",
    feature: "目的意識は揃っているのに、「誰かの意見を否定したくない」「失敗したくない」という優しさから、少し場が硬くなっています。",
    advice: "相手を思いやれる最高のチームです。少しルールを緩めるゲームを挟むことで、安心して自分の意見をぶつけ合えるようになります。"
  },
  "KAP": {
    name: "仲良しアイデア暴走族",
    image: "images/mbti-KAP.png",
    purposeId: "warmup",
    purposeName: "5. 頭の準備体操をしたい",
    feature: "仲が良く発言も活発ですが、楽しすぎて目的意識がバラバラになり、話が脱線しやすい傾向があります。",
    advice: "盛り上がる力は抜群です。頭の準備体操になるゲームを挟みつつ、最初に「今日決めること」を1つ紙に書いてから本題に入りましょう。"
  },
  "KAR": {
    name: "完全無欠の勇者パーティー",
    image: "images/mbti-KAR.png",
    purposeId: "warmup",
    purposeName: "5. 頭の準備体操をしたい",
    feature: "仲良し・活発・頭も冴えている、グループワークを成功させるためのすべての条件が最初から揃ったチームです。",
    advice: "皆さんのポテンシャルはすでにMAXです。アイスブレイクはサクッと頭をほぐす程度に留め、有り余るエネルギーを本題にぶつけてください。"
  }
};

// ==========================================
// アプリ状態管理変数
// ==========================================
let currentRoomId = null;
let unsubscribeRoom = null;
let isHost = false;
let hasSubmitted = false;
let activeQuestions = [];
let currentQuestionIndex = 0;
let scoreData = { R: { total: 0, count: 0 }, E: { total: 0, count: 0 }, M: { total: 0, count: 0 } };
let currentResultCode = "FQP";
let currentRuleText = "";
let currentGame = null;
let wolfRoles = [];
let currentTurtleIndex = 0;
let currentHaaIndex = 0;
let haaPlayerCount = 4;
let haaAssignments = [];
let remainingRouletteItems = [];
let lastRouletteItem = null;
let remainingSecretItems = [];
let lastSecretItem = null;

// 画面ごとのパステルカラーテーマ対応表
const screenThemes = {
  "screen-home": "orange",
  "screen-wait": "blue",
  "screen-quiz": "green",
  "screen-guest-done": "pink",
  "screen-result": "pink",
  "screen-games": "blue",
  "screen-play": "orange",
  "screen-finish": "green"
};

// ==========================================
// レイアウト切替（スマホ表示 / パソコン表示）
// ==========================================
window.setLayoutMode = function(mode) {
  document.body.classList.remove("layout-mobile", "layout-pc");
  document.body.classList.add(mode === "mobile" ? "layout-mobile" : "layout-pc");

  const btnMobile = document.getElementById("btn-layout-mobile");
  const btnPc = document.getElementById("btn-layout-pc");
  if (btnMobile && btnPc) {
    btnMobile.classList.toggle("active", mode === "mobile");
    btnPc.classList.toggle("active", mode === "pc");
  }
};

// 初期アクセス時の画面幅に合わせてデフォルトレイアウトを自動設定
window.addEventListener("DOMContentLoaded", () => {
  const initialMode = window.innerWidth < 768 ? "mobile" : "pc";
  window.setLayoutMode(initialMode);
});

// ==========================================
// 画面切り替え共通関数（ページごとの基調色も変更）
// ==========================================
window.showScreen = function(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
  }
  const theme = screenThemes[screenId] || "orange";
  document.body.dataset.theme = theme;
  window.scrollTo(0, 0);
};

// ==========================================
// 4. ルーム作成・参加・3段階遷移ロジック
// ==========================================

// ホスト：ルームを作成する
window.createRoom = async function() {
  const roomName = document.getElementById("room-name").value.trim();
  const count = parseInt(document.getElementById("member-count").value, 10);
  const qCount = parseInt(document.getElementById("question-count-select").value, 10);

  if (!roomName) {
    alert("ルーム名を入力してください（例：Aチーム）");
    return;
  }
  if (!count || count < 1) {
    alert("参加人数を1人以上で入力してください");
    return;
  }

  const roomId = Math.random().toString(36).substring(2, 6).toUpperCase();
  currentRoomId = roomId;
  isHost = true;
  hasSubmitted = false;
  activeQuestions = questionSets[qCount] || questionSets[5];

  // 1人設定の場合は入室待ちをスキップしてすぐ質問開始
  const initialStatus = count === 1 ? "answering" : "recruiting";

  try {
    await setDoc(doc(db, "rooms", roomId), {
      roomName: roomName,
      totalMembers: count,
      joinedCount: 1,
      questionCount: qCount,
      answers: [],
      status: initialStatus,
      resultCode: ""
    });

    startListeningRoom(roomId);

    if (count === 1) {
      startQuizSession();
    } else {
      renderWaitPhase1(roomName, roomId, 1, count);
      window.showScreen("screen-wait");
    }
  } catch (e) {
    console.error(e);
    alert("ルームの作成に失敗しました。インターネット接続を確認してください。");
  }
};

// 参加者：ルームに参加する
window.joinRoom = async function() {
  const roomId = document.getElementById("join-room-id").value.trim().toUpperCase();
  if (!roomId) {
    alert("4桁のルームIDを入力してください");
    return;
  }

  try {
    const roomRef = doc(db, "rooms", roomId);
    const docSnap = await getDoc(roomRef);

    if (!docSnap.exists()) {
      alert("そのルームIDは見つかりませんでした。IDをもう一度確認してください。");
      return;
    }

    const data = docSnap.data();
    currentRoomId = roomId;
    isHost = false;
    hasSubmitted = false;

    // すでに診断が完了している場合は参加者向け完了画面へ
    if (data.status === "ready") {
      window.showScreen("screen-guest-done");
      return;
    }

    const qCount = data.questionCount || 5;
    activeQuestions = questionSets[qCount] || questionSets[5];

    const nextJoinedCount = (data.joinedCount || 1) + 1;
    const isAllJoined = nextJoinedCount >= data.totalMembers;

    // 入室人数をカウントアップ（全員揃ったらステータスを answering に変更）
    const updates = {
      joinedCount: increment(1)
    };
    if (isAllJoined && data.status === "recruiting") {
      updates.status = "answering";
    }
    await updateDoc(roomRef, updates);

    startListeningRoom(roomId);

    if (isAllJoined || data.status === "answering") {
      startQuizSession();
    } else {
      renderWaitPhase1(data.roomName, roomId, nextJoinedCount, data.totalMembers);
      window.showScreen("screen-wait");
    }
  } catch (e) {
    console.error(e);
    alert("ルームへの参加に失敗しました。");
  }
};

// 待機画面の表示更新：フェーズ1（入室待ち：ルームコード維持）
function renderWaitPhase1(roomName, roomId, joinedCount, totalMembers) {
  document.getElementById("wait-step-badge").innerText = "ステップ 1 / メンバーの入室待ち";
  document.getElementById("wait-room-name").innerText = `ルーム：${roomName}`;
  document.getElementById("wait-heading").innerText = "メンバーの入室を待っています";
  document.getElementById("wait-room-id-container").style.display = "block";
  document.getElementById("display-room-id").innerText = roomId;
  document.getElementById("wait-description").innerHTML =
    "全員がルームIDを入力するまで、この画面のままお待ちください。<br>全員の入室が完了すると、自動的に質問画面へ切り替わります。";
  document.getElementById("counter-text").innerText = `入室状況：${joinedCount}人 / ${totalMembers}人 が入室済み`;

  const hostControls = document.getElementById("host-wait-controls");
  const btnForceQuiz = document.getElementById("btn-force-start-quiz");
  const btnForceFinish = document.getElementById("btn-force-finish-quiz");

  if (isHost) {
    hostControls.style.display = "flex";
    btnForceQuiz.style.display = "block";
    btnForceFinish.style.display = "none";
  } else {
    hostControls.style.display = "none";
  }
}

// 待機画面の表示更新：フェーズ3（全員の質問回答待ち）
function renderWaitPhase3(roomName, answeredCount, totalMembers) {
  document.getElementById("wait-step-badge").innerText = "ステップ 2 / 全員の回答待ち";
  document.getElementById("wait-room-name").innerText = `ルーム：${roomName}`;
  document.getElementById("wait-heading").innerText = "回答を送信しました";
  document.getElementById("wait-room-id-container").style.display = "none";
  document.getElementById("wait-description").innerHTML =
    "他のメンバーが質問に回答し終えるまで、このままお待ちください。<br>全員の回答が集まると自動的に次の画面へ進みます。";
  document.getElementById("counter-text").innerText = `回答状況：${answeredCount}人 / ${totalMembers}人 が回答完了`;

  const hostControls = document.getElementById("host-wait-controls");
  const btnForceQuiz = document.getElementById("btn-force-start-quiz");
  const btnForceFinish = document.getElementById("btn-force-finish-quiz");

  if (isHost) {
    hostControls.style.display = "flex";
    btnForceQuiz.style.display = "none";
    btnForceFinish.style.display = "block";
  } else {
    hostControls.style.display = "none";
  }
}

// ホスト補助：現在の入室人数で強制的に質問を開始する
window.forceStartQuiz = async function() {
  if (!isHost || !currentRoomId) return;
  try {
    const roomRef = doc(db, "rooms", currentRoomId);
    const snap = await getDoc(roomRef);
    if (!snap.exists()) return;
    const data = snap.data();
    const currentJoined = Math.max(1, data.joinedCount || 1);
    await updateDoc(roomRef, {
      totalMembers: currentJoined,
      status: "answering"
    });
  } catch (e) {
    console.error(e);
  }
};

// ホスト補助：回答済みの人数で強制的に結果を集計する
window.forceFinishDiagnosis = async function() {
  if (!isHost || !currentRoomId) return;
  try {
    const roomRef = doc(db, "rooms", currentRoomId);
    const snap = await getDoc(roomRef);
    if (!snap.exists()) return;
    const data = snap.data();
    if (!data.answers || data.answers.length === 0) {
      alert("まだ誰も回答を完了していません。");
      return;
    }
    const finalCode = calculateGroupCode(data.answers);
    await updateDoc(roomRef, {
      totalMembers: data.answers.length,
      status: "ready",
      resultCode: finalCode
    });
  } catch (e) {
    console.error(e);
  }
};

// 質問セッションの初期化・開始
function startQuizSession() {
  currentQuestionIndex = 0;
  scoreData = { R: { total: 0, count: 0 }, E: { total: 0, count: 0 }, M: { total: 0, count: 0 } };
  updateQuizScreen();
  window.showScreen("screen-quiz");
}

function updateQuizScreen() {
  const q = activeQuestions[currentQuestionIndex];
  document.getElementById("quiz-progress").innerText = `質問 ${currentQuestionIndex + 1} / ${activeQuestions.length}`;
  document.getElementById("quiz-question").innerText = q.text;

  const percent = ((currentQuestionIndex + 1) / activeQuestions.length) * 100;
  document.getElementById("progress-bar-fill").style.width = `${percent}%`;
}

// 1問ずつ回答（1〜4ポイント）
window.answerQuiz = function(point) {
  const axis = activeQuestions[currentQuestionIndex].axis;
  scoreData[axis].total += point;
  scoreData[axis].count += 1;

  currentQuestionIndex++;
  if (currentQuestionIndex < activeQuestions.length) {
    updateQuizScreen();
  } else {
    submitMyAnswersToFirebase();
  }
};

// 全問回答後、スコアをFirebaseへ送信してフェーズ3待機画面へ
async function submitMyAnswersToFirebase() {
  const myAvgR = scoreData.R.total / scoreData.R.count;
  const myAvgE = scoreData.E.total / scoreData.E.count;
  const myAvgM = scoreData.M.total / scoreData.M.count;

  hasSubmitted = true;
  renderWaitPhase3("集計中", 1, 1);
  window.showScreen("screen-wait");

  try {
    const roomRef = doc(db, "rooms", currentRoomId);
    await updateDoc(roomRef, {
      answers: arrayUnion({
        R: myAvgR,
        E: myAvgE,
        M: myAvgM,
        submittedAt: Date.now()
      })
    });
  } catch (e) {
    console.error(e);
    alert("回答の送信中にエラーが発生しました。");
  }
}

// 平均値から3文字コードを計算
function calculateGroupCode(answers) {
  let sumR = 0, sumE = 0, sumM = 0;
  answers.forEach(ans => {
    sumR += ans.R;
    sumE += ans.E;
    sumM += ans.M;
  });
  const count = answers.length;
  const rCode = (sumR / count) <= 2.5 ? "F" : "K";
  const eCode = (sumE / count) <= 2.5 ? "Q" : "A";
  const mCode = (sumM / count) <= 2.5 ? "P" : "R";
  return rCode + eCode + mCode;
}

// ルーム状態のリアルタイム監視
function startListeningRoom(roomId) {
  if (unsubscribeRoom) {
    unsubscribeRoom();
  }

  const roomRef = doc(db, "rooms", roomId);
  unsubscribeRoom = onSnapshot(roomRef, async (docSnap) => {
    if (!docSnap.exists()) return;
    const data = docSnap.data();

    const joinedCount = data.joinedCount || 1;
    const answeredCount = (data.answers || []).length;
    const totalMembers = data.totalMembers;
    const activeScreen = document.querySelector(".screen.active");
    const activeId = activeScreen ? activeScreen.id : "";

    // 1. 入室待ちフェーズのリアルタイム表示更新
    if (data.status === "recruiting" && activeId === "screen-wait") {
      renderWaitPhase1(data.roomName, roomId, joinedCount, totalMembers);
    }

    // 2. 全員が入室完了 → 一斉に質問画面（screen-quiz）へ遷移
    if (data.status === "answering" && !hasSubmitted && activeId === "screen-wait") {
      startQuizSession();
      return;
    }

    // 3. 回答完了待ちフェーズのリアルタイム表示更新
    if (data.status === "answering" && hasSubmitted && activeId === "screen-wait") {
      renderWaitPhase3(data.roomName, answeredCount, totalMembers);
    }

    // 4. 全員の回答が集まったら診断結果を確定
    if (answeredCount >= totalMembers && data.status === "answering") {
      const finalCode = calculateGroupCode(data.answers);
      await updateDoc(roomRef, {
        status: "ready",
        resultCode: finalCode
      });
      return;
    }

    // 5. 診断結果確定後の分岐（ホストのみ診断結果画面へ／参加者は完了案内画面へ）
    if (data.status === "ready" && data.resultCode) {
      if (activeId === "screen-wait" || activeId === "screen-quiz") {
        if (isHost) {
          applyGroupResultAndShowResult(data.resultCode);
        } else {
          window.showScreen("screen-guest-done");
        }
      }
    }
  });
}

// ホストのみ：MBTI風診断結果画面を表示
function applyGroupResultAndShowResult(code) {
  currentResultCode = mbtiResults[code] ? code : "FQP";
  const resultData = mbtiResults[currentResultCode];

  document.getElementById("result-code").innerText = `${currentResultCode} 型`;
  document.getElementById("result-name").innerText = resultData.name;
  document.getElementById("result-feature").innerText = resultData.feature;
  document.getElementById("result-advice").innerText = resultData.advice;

  const resultImg = document.getElementById("result-mbti-illust");
  const resultFallback = document.getElementById("result-mbti-fallback");
  resultFallback.innerText = `${currentResultCode}型イラスト`;
  resultImg.src = resultData.image;

  window.showScreen("screen-result");
}

window.goToGamesFromResult = function() {
  const resultData = mbtiResults[currentResultCode];
  document.getElementById("recommended-purpose").innerText = resultData.purposeName;
  window.renderSuggestedGames();
  window.showScreen("screen-games");
};

// ==========================================
// 5. ゲーム提案・プレイ・お助けツール
// ==========================================

window.renderSuggestedGames = function() {
  const resultData = mbtiResults[currentResultCode];
  const matchedGames = games.filter(g => g.categories.includes(resultData.purposeId));

  const shuffled = [...matchedGames].sort(() => Math.random() - 0.5);
  const pickedGames = shuffled.slice(0, 3);

  const container = document.getElementById("game-cards-container");
  container.innerHTML = "";

  pickedGames.forEach(game => {
    const card = document.createElement("div");
    card.className = "game-card";
    card.innerHTML = `
      <span class="game-card-time">目安時間：${game.time}</span>
      <h3>${game.name}</h3>
      <p>${game.rule}</p>
      <button type="button" class="btn-select-game" onclick="selectGame(${game.id})">このゲームで遊ぶ</button>
    `;
    container.appendChild(card);
  });
};

window.selectGame = function(gameId) {
  const selected = games.find(g => g.id === gameId);
  if (!selected) return;

  currentGame = selected;
  remainingRouletteItems = [];
  lastRouletteItem = null;
  remainingSecretItems = [];
  lastSecretItem = null;

  document.getElementById("play-game-title").innerText = selected.name;
  document.getElementById("play-game-rule").innerText = selected.rule;
  currentRuleText = selected.rule;

  const illustImg = document.getElementById("play-game-illust");
  illustImg.src = selected.image;

  renderGameTool(selected);
  window.showScreen("screen-play");
};

function renderGameTool(game) {
  const container = document.getElementById("tool-container");
  const playGrid = document.getElementById("play-layout-grid");

  // お題や配布ツールが不要なゲームはツール枠自体を非表示にする
  if (!game.toolType || game.toolType === "none") {
    container.style.display = "none";
    container.innerHTML = "";
    playGrid.classList.remove("has-tool");
    playGrid.classList.add("no-tool");
    return;
  }

  container.style.display = "block";
  playGrid.classList.remove("no-tool");
  playGrid.classList.add("has-tool");
  container.innerHTML = `<p class="tool-title">${game.toolTitle}</p>`;

  if (game.toolType === "roulette") {
    container.innerHTML += `
      <div id="roulette-result" class="roulette-display">ボタンを押してお題を引いてください</div>
      <button type="button" class="btn-tool" onclick="spinRoulette()">ルーレットを回す</button>
    `;
  } else if (game.toolType === "secret") {
    container.innerHTML += `
      <div id="secret-result" class="roulette-display">隠れています</div>
      <button type="button" class="btn-tool" onclick="drawSecretItem()">新しいお題を引いて見る</button>
      <button type="button" class="btn-tool-sub" onclick="hideSecretItem()">隠して次の人へ渡す</button>
    `;
  } else if (game.toolType === "wolf") {
    container.innerHTML += `
      <div>
        <button type="button" class="btn-tool-sub" onclick="setupWolf(3)">3人で遊ぶ</button>
        <button type="button" class="btn-tool-sub" onclick="setupWolf(4)">4人で遊ぶ</button>
        <button type="button" class="btn-tool-sub" onclick="setupWolf(5)">5人で遊ぶ</button>
      </div>
      <div id="wolf-area"></div>
    `;
  } else if (game.toolType === "quiz") {
    container.innerHTML += `
      <div id="quiz-problem-text" class="quiz-problem-box"></div>
      <div id="quiz-answer-text" class="quiz-answer" style="display:none;"></div>
      <button type="button" class="btn-tool" onclick="toggleQuizAnswer()">真相（答え）を見る / 隠す</button>
      <button type="button" class="btn-tool-sub" onclick="nextTurtleQuiz()">別の問題にする</button>
    `;
    currentTurtleIndex = 0;
    showTurtleQuiz();
  
  } else if (game.toolType === "haa") {
    container.innerHTML += `
      <div class="haa-setup-bar">
        <span class="haa-setup-label">参加人数：</span>
        <button type="button" class="btn-tool-sub" onclick="setupHaaGame(3)">3人</button>
        <button type="button" class="btn-tool-sub" onclick="setupHaaGame(4)">4人</button>
        <button type="button" class="btn-tool-sub" onclick="setupHaaGame(5)">5人</button>
        <button type="button" class="btn-tool-sub" onclick="setupHaaGame(6)">6人</button>
      </div>
      <div id="haa-board-area"></div>
      <button type="button" class="btn-tool-sub" style="margin-top: 10px;" onclick="nextHaaTopic()">別のお題ワードに変える</button>
    `;
    currentHaaIndex = 0;
    setupHaaGame(4);
  } else if (game.toolType === "list") {
    container.innerHTML += `
      <p class="bingo-list-note">紙の3×3マスに、気になるお題（番号でもOK）を9つ書き入れよう</p>
      <div id="bingo-list-area" class="bingo-topic-grid"></div>
      <button type="button" class="btn-tool-sub" style="margin-top: 12px;" onclick="renderBingoList(true)">並び順をシャッフルする</button>
    `;
    renderBingoList(false);
  
}

// ビンゴ自己紹介用・お題一覧表示関数
window.renderBingoList = function(shuffle) {
  const listArea = document.getElementById("bingo-list-area");
  if (!listArea || !currentGame.items) return;

  let displayItems = currentGame.items.map((text, idx) => ({
    num: idx + 1,
    text: text
  }));

  if (shuffle) {
    displayItems = displayItems.sort(() => Math.random() - 0.5);
  }

  listArea.innerHTML = displayItems
    .map(
      item => `
      <div class="bingo-topic-item">
        <span class="bingo-topic-num">${item.num}</span>
        <span class="bingo-topic-text">${item.text}</span>
      </div>
    `
    )
    .join("");
};
}

// 連続重複防止機能付きルーレット
window.spinRoulette = function() {
  const allItems = currentGame.items;
  if (!allItems || allItems.length === 0) return;

  const display = document.getElementById("roulette-result");
  display.classList.remove("pop-anim");

  // 1. 未出題リストが空になったら全お題を補充する
  if (remainingRouletteItems.length === 0) {
    remainingRouletteItems = [...allItems];
  }

  // 2. 直前に出たお題と連続しないように候補を絞り込む
  let candidates = remainingRouletteItems;
  if (lastRouletteItem !== null && remainingRouletteItems.length > 1) {
    candidates = remainingRouletteItems.filter(item => item !== lastRouletteItem);
  }
  if (candidates.length === 0) {
    candidates = remainingRouletteItems;
  }

  // 3. 候補の中から最終結果を1つ決定し、未出題リストから削除する
  const finalItem = candidates[Math.floor(Math.random() * candidates.length)];
  const removeIndex = remainingRouletteItems.indexOf(finalItem);
  if (removeIndex !== -1) {
    remainingRouletteItems.splice(removeIndex, 1);
  }
  lastRouletteItem = finalItem;

  // 4. ルーレット回転演出のあと、確定したお題を表示する
  let count = 0;
  const interval = setInterval(() => {
    const tempItem = allItems[Math.floor(Math.random() * allItems.length)];
    display.innerText = tempItem;
    count++;
    if (count >= 8) {
      clearInterval(interval);
      display.innerText = finalItem;
      void display.offsetWidth;
      display.classList.add("pop-anim");
    }
  }, 50);
};

// 一巡するまで重複しないNGワード配布関数
window.drawSecretItem = function() {
  const allItems = currentGame.items;
  if (!allItems || allItems.length === 0) return;

  // 1. 未出題リストが空になったら全NGワードを補充する
  if (remainingSecretItems.length === 0) {
    remainingSecretItems = [...allItems];
  }

  // 2. 直前に出たNGワードと連続しないように候補を絞り込む
  let candidates = remainingSecretItems;
  if (lastSecretItem !== null && remainingSecretItems.length > 1) {
    candidates = remainingSecretItems.filter(item => item !== lastSecretItem);
  }
  if (candidates.length === 0) {
    candidates = remainingSecretItems;
  }

  // 3. 候補の中から1つ決定し、未出題リストから削除する
  const selectedItem = candidates[Math.floor(Math.random() * candidates.length)];
  const removeIndex = remainingSecretItems.indexOf(selectedItem);
  if (removeIndex !== -1) {
    remainingSecretItems.splice(removeIndex, 1);
  }
  lastSecretItem = selectedItem;

  document.getElementById("secret-result").innerText = selectedItem;
};

window.hideSecretItem = function() {
  document.getElementById("secret-result").innerText = "隠れています（次の人に渡してください）";
};

window.setupWolf = function(playerCount) {
  const pair = currentGame.items[Math.floor(Math.random() * currentGame.items.length)];
  wolfRoles = Array(playerCount).fill(pair.citizen);
  const wolfIndex = Math.floor(Math.random() * playerCount);
  wolfRoles[wolfIndex] = pair.wolf;

  let buttonsHtml = `<div class="wolf-players">`;
  for (let i = 0; i < playerCount; i++) {
    buttonsHtml += `<button type="button" class="btn-tool-sub" onclick="revealWolf(${i})">${i + 1}人目を見る</button>`;
  }
  buttonsHtml += `</div>
    <div id="wolf-display" class="roulette-display">自分の番号を押して確認してください</div>
    <button type="button" class="btn-tool-sub" onclick="hideWolf()">隠す</button>`;

  document.getElementById("wolf-area").innerHTML = buttonsHtml;
};

window.revealWolf = function(index) {
  document.getElementById("wolf-display").innerText = `あなたのお題：【 ${wolfRoles[index]} 】`;
};

window.hideWolf = function() {
  document.getElementById("wolf-display").innerText = "隠れています（次の人へ）";
};

// はぁって言うゲーム専用関数
window.setupHaaGame = function(playerCount) {
  haaPlayerCount = playerCount;
  const topic = currentGame.items[currentHaaIndex];
  const activeChoices = topic.choices.slice(0, playerCount);

  // 人数分のA〜Fを重複なしでシャッフルして各自に割り当て
  haaAssignments = [...activeChoices].sort(() => Math.random() - 0.5);

  const listHtml = activeChoices.map(choice => `<li>${choice}</li>`).join("");

  let playerButtonsHtml = `<div class="wolf-players">`;
  for (let i = 0; i < playerCount; i++) {
    playerButtonsHtml += `<button type="button" class="btn-tool-sub" onclick="revealHaaRole(${i})">${i + 1}人目を見る</button>`;
  }
  playerButtonsHtml += `</div>`;

  document.getElementById("haa-board-area").innerHTML = `
    <div class="haa-public-board">
      <div class="haa-word-header">お題ワード：「 ${topic.word} 」（${playerCount}人プレイ）</div>
      <p class="haa-board-note">全員に公開：以下のどれかを1人ずつ演じます</p>
      <ul class="haa-choice-list">${listHtml}</ul>
    </div>
    <p class="haa-secret-note">1人ずつ自分の番号を押して担当を確認（他の人には見せない）</p>
    ${playerButtonsHtml}
    <div id="haa-secret-display" class="roulette-display">自分の番号を押して確認してください</div>
    <button type="button" class="btn-tool-sub" onclick="hideHaaRole()">隠す（次の人へ渡す）</button>
  `;
};

window.revealHaaRole = function(index) {
  document.getElementById("haa-secret-display").innerText =
    `${index + 1}人目の担当：【 ${haaAssignments[index]} 】`;
};

window.hideHaaRole = function() {
  document.getElementById("haa-secret-display").innerText =
    "隠れています（次の人に渡してください）";
};

window.nextHaaTopic = function() {
  currentHaaIndex = (currentHaaIndex + 1) % currentGame.items.length;
  setupHaaGame(haaPlayerCount);
};

// ウミガメのスープ専用関数
function showTurtleQuiz() {
  const quiz = currentGame.items[currentTurtleIndex];
  document.getElementById("quiz-problem-text").innerText = quiz.q;
  document.getElementById("quiz-answer-text").innerText = quiz.a;
  document.getElementById("quiz-answer-text").style.display = "none";
}

window.toggleQuizAnswer = function() {
  const ansBox = document.getElementById("quiz-answer-text");
  ansBox.style.display = ansBox.style.display === "none" ? "block" : "none";
};

window.nextTurtleQuiz = function() {
  currentTurtleIndex = (currentTurtleIndex + 1) % currentGame.items.length;
  showTurtleQuiz();
};

window.speakRule = function() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const uttr = new SpeechSynthesisUtterance(currentRuleText);
    uttr.lang = "ja-JP";
    window.speechSynthesis.speak(uttr);
  }
};

// ==========================================
// 6. ゲーム終了・アプリリセット
// ==========================================
window.finishGame = function() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  const resultData = mbtiResults[currentResultCode];
  document.getElementById("finish-type-name").innerText = `${currentResultCode}型：${resultData.name}`;

  const finishImg = document.getElementById("finish-mbti-illust");
  const finishFallback = document.getElementById("finish-mbti-fallback");
  finishFallback.innerText = `${currentResultCode}型イラスト`;
  finishImg.src = resultData.image;

  window.showScreen("screen-finish");
};

window.resetApp = function() {
  try {
    if (typeof unsubscribeRoom === "function" && unsubscribeRoom) {
      unsubscribeRoom();
      unsubscribeRoom = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    currentRoomId = null;
    isHost = false;
    hasSubmitted = false;
    remainingRouletteItems = [];
    lastRouletteItem = null;
    remainingSecretItems = [];
    lastSecretItem = null;

    const joinInput = document.getElementById("join-room-id");
    if (joinInput) joinInput.value = "";
  } catch (e) {
    console.error("リセット処理中のエラー:", e);
  } finally {
    window.showScreen("screen-home");
  }
};