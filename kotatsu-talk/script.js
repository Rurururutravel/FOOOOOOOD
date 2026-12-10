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
    rule: "紙に3×3のマスを描き、画面のお題一覧から「自分に当てはまる！」と思うものを各自9つ選んで好きなマスに書き入れます。順番に質問し合い、グループ内で当てはまる人がいたらそのマスを開けましょう。",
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
    rule: "1つのスマホを順番に回し、各自名前を入れて身近な3問の2択に答えます（結果はまだ秘密！）。全員の回答が終わったら一斉に結果を発表し、個々のトリセツとグループ全体のレーダーチャートを見ながら話し合いましょう。",
    toolType: "personality",
    toolTitle: "身近なMBTI風・グループ性格診断"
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
    rule: "グループの中に1人だけ「人狼（裏切り者）」が紛れ込んでいます（最後の回答者は必ず市民です）。1人目はお題を見て「絵」を描き、次の人は絵を見て「文字」を書き…と順番に伝言します。最後の人がお題を当てたら市民の即勝利！外れた場合は、伝言をねじ曲げた人狼を全員で推理し、見破れば市民の逆転勝利、逃げ切れば人狼の勝利です。",
    toolType: "draw_wolf",
    toolTitle: "お絵かき伝言ゲーム（人狼モード）進行ツール",
    items: [
      "りんご",
      "おにぎり",
      "たこ焼き",
      "ソフトクリーム",
      "ハンバーガー",
      "ラーメン",
      "目玉焼き",
      "うさぎ",
      "パンダ",
      "ペンギン",
      "ゾウ",
      "タコ",
      "カエル",
      "雪だるま",
      "サンタクロース",
      "自転車",
      "カメラ",
      "ロボット",
      "傘",
      "ギター"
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
      "お題：ゴリラ",
      "お題：ペンギン",
      "お題：カンガルー",
      "お題：フラミンゴ",
      "お題：カエル",
      "お題：ニワトリ",
      "お題：ゾウ",
      "お題：サル",
      "お題：ボウリング",
      "お題：野球",
      "お題：サッカー",
      "お題：テニス",
      "お題：サーフィン",
      "お題：スキー",
      "お題：水泳",
      "お題：ボクシング",
      "お題：ゾンビ",
      "お題：ロボット",
      "お題：忍者",
      "お題：カメラマン",
      "お題：魔法使い",
      "お題：指揮者",
      "お題：お相撲さん",
      "お題：ラーメン",
      "お題：歯磨き",
      "お題：寝坊",
      "お題：自撮り",
      "お題：縄跳び",
      "お題：魚釣り",
      "お題：ピアノを弾く"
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
      { citizen: "たけのこの里", wolf: "きのこの山" },
      { citizen: "カレー", wolf: "シチュー" },
      { citizen: "コーヒー", wolf: "紅茶" },
      { citizen: "アイスクリーム", wolf: "かき氷" },
      { citizen: "お好み焼き", wolf: "たこ焼き" },
      { citizen: "寿司", wolf: "刺身" },
      { citizen: "焼肉", wolf: "ステーキ" },
      { citizen: "ポカリスエット", wolf: "アクエリアス" },
      { citizen: "餃子", wolf: "シュウマイ" },
      { citizen: "スターバックス", wolf: "コメダ珈琲店" },
      { citizen: "セブン-イレブン", wolf: "ファミリーマート" },
      { citizen: "YouTube", wolf: "Netflix" },
      { citizen: "Nintendo Switch", wolf: "PlayStation" },
      { citizen: "カラオケ", wolf: "ボウリング" },
      { citizen: "温泉", wolf: "銭湯" },
      { citizen: "犬", wolf: "猫" },
      { citizen: "イルカ", wolf: "サメ" },
      { citizen: "動物園", wolf: "水族館" },
      { citizen: "海", wolf: "プール" },
      { citizen: "スキー", wolf: "スノーボード" },
      { citizen: "花火大会", wolf: "夏祭り" },
      { citizen: "シャーペン", wolf: "ボールペン" },
      { citizen: "メガネ", wolf: "コンタクトレンズ" },
      { citizen: "エレベーター", wolf: "エスカレーター" },
      { citizen: "自転車", wolf: "バイク" }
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
      "お題：学校の教室にあるもの",
      "お題：丸いもの",
      "お題：お寿司のネタ",
      "お題：おにぎりの具",
      "お題：ラーメンの種類・トッピング",
      "お題：お菓子の商品名",
      "お題：果物",
      "お題：ファストフード・カフェチェーン店",
      "お題：鍋の種類・具材",
      "お題：焼肉の部位・メニュー",
      "お題：ジブリ・アニメのタイトル",
      "お題：ディズニー・USJのキャラクターやアトラクション",
      "お題：スポーツの種目",
      "お題：楽器の名前",
      "お題：スマホに入っている定番アプリ",
      "お題：旅行に持っていくもの",
      "お題：お祭りの屋台にあるもの",
      "お題：冷蔵庫に入っているもの",
      "お題：動物園・水族館にいる生き物",
      "お題：世界の国名",
      "お題：夏といえば思い浮かぶもの",
      "お題：冬といえば思い浮かぶもの"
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
      "スタート単語：「東京」",
      "スタート単語：「りんご」",
      "スタート単語：「カレー」",
      "スタート単語：「ラーメン」",
      "スタート単語：「コーヒー」",
      "スタート単語：「チョコレート」",
      "スタート単語：「おにぎり」",
      "スタート単語：「アイスクリーム」",
      "スタート単語：「海」",
      "スタート単語：「桜」",
      "スタート単語：「雪」",
      "スタート単語：「太陽」",
      "スタート単語：「虹」",
      "スタート単語：「花火」",
      "スタート単語：「学校」",
      "スタート単語：「電車」",
      "スタート単語：「図書館」",
      "スタート単語：「アルバイト」",
      "スタート単語：「時計」",
      "スタート単語：「傘」",
      "スタート単語：「パンダ」",
      "スタート単語：「犬」",
      "スタート単語：「ディズニー」",
      "スタート単語：「カラオケ」",
      "スタート単語：「温泉」"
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
// 性格診断ゲーム用データ（身近な3問＆全8タイプ）
// ==========================================
const personalityQuestions = [
  {
    text: "旅行や遊びに行くときはどっち派？",
    optA: { code: "P", label: "A：スケジュールやお店を事前にしっかり計画したい" },
    optB: { code: "F", label: "B：大まかに決めて、当日の気分やノリで動きたい" }
  },
  {
    text: "グループで話し合うときはどっち派？",
    optA: { code: "I", label: "A：「こんなのどう？」と自由にアイデアや話題を広げたい" },
    optB: { code: "M", label: "B：みんなの意見を整理したり、結論をまとめたりしたい" }
  },
  {
    text: "休日のリフレッシュ方法はどっち派？",
    optA: { code: "O", label: "A：外に出かけたり、誰かと会って話したりすると元気になる" },
    optB: { code: "H", label: "B：家でゆっくり過ごしたり、1人の時間を持ったりすると元気になる" }
  }
];

const personalityTypes = {
  "PIO": {
    name: "お祭りプロデューサー",
    desc: "企画力と行動力の塊！楽しいアイデアを形にするのが得意で、場の空気を一気に明るくするムードメーカーです。"
  },
  "PIH": {
    name: "マイペースな発明家",
    desc: "しっかり計画を立てつつ、独自の面白い発想を秘めているタイプ。1人で考える時間を少し与えると神アイデアが出ます。"
  },
  "PMO": {
    name: "頼れる学級委員長タイプ",
    desc: "計画通りに進める推進力と、みんなをまとめる力を持つリーダー気質。進行に迷ったときはこの人に相談すると安心です。"
  },
  "PMH": {
    name: "堅実な参謀・書記マスター",
    desc: "冷静に全体を見渡し、議論の抜け漏れに気づける縁の下の力持ち。細かい作業や意見の整理を任せるとピカイチです。"
  },
  "FIO": {
    name: "自由奔放なアイデアマン",
    desc: "思いつきとノリの良さで新しい風を吹かせる天才肌。ルールに縛られず自由に発言してもらうと本領発揮します。"
  },
  "FIH": {
    name: "ふんわり癒やし系クリエイター",
    desc: "穏やかな空気感と独特なセンスの持ち主。急かされずにリラックスした雰囲気だと、ユニークな視点を出してくれます。"
  },
  "FMO": {
    name: "愛され調整役・潤滑油",
    desc: "どんな意見も柔軟に受け止め、みんなの仲を取り持つコミュニケーション上手。グループに1人いると絶対に揉めません。"
  },
  "FMH": {
    name: "おおらかな聞き上手さん",
    desc: "人の話をじっくり聞き、要点を優しく受け止めてくれる安心感の塊。実は鋭い観察眼を持っているので意見を振ると◎。"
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
let personalityMembers = [];
let currentPersName = "";
let currentPersStep = 0;
let currentPersAnswers = [];
let drawWolfCount = 4;
let drawWolfIndex = -1;
let drawWolfTopic = "";
let remainingDrawTopics = [];
let lastDrawTopic = null;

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

    if (data.status === "ready") {
      window.showScreen("screen-guest-done");
      return;
    }

    const qCount = data.questionCount || 5;
    activeQuestions = questionSets[qCount] || questionSets[5];

    const nextJoinedCount = (data.joinedCount || 1) + 1;
    const isAllJoined = nextJoinedCount >= data.totalMembers;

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

    if (data.status === "recruiting" && activeId === "screen-wait") {
      renderWaitPhase1(data.roomName, roomId, joinedCount, totalMembers);
    }

    if (data.status === "answering" && !hasSubmitted && activeId === "screen-wait") {
      startQuizSession();
      return;
    }

    if (data.status === "answering" && hasSubmitted && activeId === "screen-wait") {
      renderWaitPhase3(data.roomName, answeredCount, totalMembers);
    }

    if (answeredCount >= totalMembers && data.status === "answering") {
      const finalCode = calculateGroupCode(data.answers);
      await updateDoc(roomRef, {
        status: "ready",
        resultCode: finalCode
      });
      return;
    }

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

function applyGroupResultAndShowResult(code) {
  currentResultCode = mbtiResults[code] ? code : "FQP";
  const resultData = mbtiResults[currentResultCode];

  document.getElementById("result-code").innerText = `${currentResultCode} 型`;
  document.getElementById("result-name").innerText = resultData.name;
  document.getElementById("result-feature").innerText = resultData.feature;
  document.getElementById("result-advice").innerText = resultData.advice;

  const resultImg = document.getElementById("result-mbti-illust");
  const resultFallback = document.getElementById("result-mbti-fallback");
  resultImg.style.display = "block";
  resultFallback.style.display = "none";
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
  remainingDrawTopics = [];
  lastDrawTopic = null;

  document.getElementById("play-game-title").innerText = selected.name;
  document.getElementById("play-game-rule").innerText = selected.rule;
  currentRuleText = selected.rule;

  const illustImg = document.getElementById("play-game-illust");
  const illustFallback = document.getElementById("play-game-fallback");
  illustImg.style.display = "block";
  illustFallback.style.display = "none";
  illustImg.src = selected.image;

  renderGameTool(selected);
  window.showScreen("screen-play");
};

function renderGameTool(game) {
  const container = document.getElementById("tool-container");
  const playGrid = document.getElementById("play-layout-grid");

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
    `;
    renderBingoList();
  } else if (game.toolType === "personality") {
    container.innerHTML += `<div id="pers-tool-area"></div>`;
    initPersonalityGame();
  } else if (game.toolType === "draw_wolf") {
    container.innerHTML += `
      <div class="haa-setup-bar">
        <span class="haa-setup-label">参加人数：</span>
        <button type="button" class="btn-tool-sub" onclick="setupDrawWolf(3)">3人</button>
        <button type="button" class="btn-tool-sub" onclick="setupDrawWolf(4)">4人</button>
        <button type="button" class="btn-tool-sub" onclick="setupDrawWolf(5)">5人</button>
        <button type="button" class="btn-tool-sub" onclick="setupDrawWolf(6)">6人</button>
      </div>
      <div id="draw-wolf-area"></div>
    `;
    setupDrawWolf(4);
  }
}

// ==========================================
// お絵かき伝言ゲーム（人狼モード）専用ロジック
// ==========================================
window.setupDrawWolf = function(playerCount) {
  drawWolfCount = playerCount;
  const allTopics = currentGame.items;

  if (remainingDrawTopics.length === 0) {
    remainingDrawTopics = [...allTopics];
  }
  let candidates = remainingDrawTopics;
  if (lastDrawTopic !== null && remainingDrawTopics.length > 1) {
    candidates = remainingDrawTopics.filter(t => t !== lastDrawTopic);
  }
  if (candidates.length === 0) {
    candidates = remainingDrawTopics;
  }
  const chosenTopic = candidates[Math.floor(Math.random() * candidates.length)];
  const removeIdx = remainingDrawTopics.indexOf(chosenTopic);
  if (removeIdx !== -1) {
    remainingDrawTopics.splice(removeIdx, 1);
  }
  lastDrawTopic = chosenTopic;
  drawWolfTopic = chosenTopic;

  // 最後の回答者（index = playerCount - 1）を除いた 0 〜 playerCount - 2 から人狼を1人選出
  drawWolfIndex = Math.floor(Math.random() * (playerCount - 1));

  let playerButtonsHtml = `<div class="wolf-players">`;
  for (let i = 0; i < playerCount; i++) {
    let roleLabel = `${i + 1}人目`;
    if (i === 0) {
      roleLabel = `1人目（最初の絵）`;
    } else if (i === playerCount - 1) {
      roleLabel = `${i + 1}人目（最後の回答）`;
    } else {
      const actionType = i % 2 === 1 ? "文字" : "絵";
      roleLabel = `${i + 1}人目（${actionType}）`;
    }
    playerButtonsHtml += `<button type="button" class="btn-tool-sub" onclick="revealDrawWolf(${i})">${roleLabel}</button>`;
  }
  playerButtonsHtml += `</div>`;

  const area = document.getElementById("draw-wolf-area");
  if (!area) return;

  area.innerHTML = `
    <div class="draw-wolf-step-box">
      <div class="draw-wolf-step-title">ステップ1：1人ずつ順番に自分の役職を確認（${playerCount}人プレイ）</div>
      ${playerButtonsHtml}
      <div id="draw-wolf-display" class="roulette-display">自分の番号を押して役職を確認してください</div>
      <button type="button" class="btn-tool-sub" onclick="hideDrawWolf()">隠す（次の人へ渡す）</button>
    </div>

    <div class="draw-wolf-reveal-area">
      <div class="draw-wolf-step-title">ステップ2：伝言が終わったら順番に答え合わせ</div>
      <button type="button" class="btn-tool" onclick="revealDrawWolfTopic()">① 正解のお題を見る</button>
      <div id="draw-wolf-topic-box" class="draw-wolf-result-box" style="display:none;"></div>

      <button type="button" class="btn-tool-sub" style="width:100%; margin: 6px 0 0 0;" onclick="revealDrawWolfCulprit()">② 人狼の正体を見る（推理・投票のあとに押す）</button>
      <div id="draw-wolf-culprit-box" class="draw-wolf-result-box" style="display:none;"></div>

      <button type="button" class="btn-tool-sub" style="margin-top: 12px;" onclick="setupDrawWolf(${playerCount})">別のお題で新しく始める</button>
    </div>
  `;
};

window.revealDrawWolf = function(index) {
  const isWolf = index === drawWolfIndex;
  const isFirst = index === 0;
  const isLast = index === drawWolfCount - 1;
  const display = document.getElementById("draw-wolf-display");
  if (!display) return;

  if (isFirst) {
    if (isWolf) {
      display.innerText =
        `1人目の役職：【 人狼（裏切り者） 】\nお題：「 ${drawWolfTopic} 」\n※最後の人に当てられないよう、絶妙に紛らわしい絵を描こう！`;
    } else {
      display.innerText =
        `1人目の役職：【 市民 】\nお題：「 ${drawWolfTopic} 」\n※次の人に正しく伝わる絵を描こう！`;
    }
  } else if (isLast) {
    display.innerText =
      `${index + 1}人目（最後の回答者）の役職：【 市民 】\n※お題は秘密です！回ってきた伝言から元のお題を当てよう！`;
  } else {
    if (isWolf) {
      display.innerText =
        `${index + 1}人目の役職：【 人狼（裏切り者） 】\n※お題は秘密です！前の人の伝言を絶妙にねじ曲げて誤解させよう！`;
    } else {
      display.innerText =
        `${index + 1}人目の役職：【 市民 】\n※お題は秘密です！前の人の伝言をそのまま正確に伝えよう！`;
    }
  }
};

window.hideDrawWolf = function() {
  const display = document.getElementById("draw-wolf-display");
  if (display) {
    display.innerText = "隠れています（次の人に渡してください）";
  }
};

window.revealDrawWolfTopic = function() {
  const box = document.getElementById("draw-wolf-topic-box");
  if (!box) return;
  box.style.display = "block";
  box.innerText =
    `正解のお題は【 ${drawWolfTopic} 】でした！\n・最後の人が正解 → 市民の即勝利！\n・最後の人が不正解 → 誰が人狼か話し合って推理しよう！`;
};

window.revealDrawWolfCulprit = function() {
  const box = document.getElementById("draw-wolf-culprit-box");
  if (!box) return;
  box.style.display = "block";
  box.innerText =
    `今回の人狼（裏切り者）は【 ${drawWolfIndex + 1}人目 】でした！\n見破れたら市民の逆転勝利、逃げ切れたら人狼の勝利です！`;
};

// ==========================================
// 性格診断ゲーム専用ロジック（1人ずつ秘密回答→一斉発表＆レーダーチャート）
// ==========================================
window.initPersonalityGame = function() {
  personalityMembers = [];
  startNextPersonalityMember();
};

window.startNextPersonalityMember = function() {
  currentPersStep = 0;
  currentPersAnswers = [];
  currentPersName = "";
  renderPersonalityQuestionStep();
};

function renderPersonalityQuestionStep() {
  const area = document.getElementById("pers-tool-area");
  if (!area) return;

  const memberNum = personalityMembers.length + 1;
  const q = personalityQuestions[currentPersStep];

  let doneChipsHtml = "";
  if (personalityMembers.length > 0) {
    const chips = personalityMembers
      .map(m => `<span class="pers-done-chip">${m.name}（回答済）</span>`)
      .join("");
    doneChipsHtml = `<div class="pers-status-bar">${chips}</div>`;
  }

  const finishEarlyBtnHtml =
    personalityMembers.length > 0 && currentPersStep === 0
      ? `<button type="button" class="btn-tool-sub" style="margin-top: 8px;" onclick="showAllPersonalityResults()">回答済みの${personalityMembers.length}人で結果を一斉発表する</button>`
      : "";

  area.innerHTML = `
    ${doneChipsHtml}
    <div class="pers-name-box">
      <label for="pers-player-name">${memberNum}人目のニックネーム（未入力でもOK）</label>
      <input type="text" id="pers-player-name" class="pers-name-input" placeholder="例：たろう（空欄ならメンバー${memberNum}）" value="${currentPersName}">
    </div>
    <div class="pers-q-box">
      <div class="pers-q-step">${memberNum}人目：質問 ${currentPersStep + 1} / 3（他の人には秘密でタップ）</div>
      <div class="pers-q-text">${q.text}</div>
      <button type="button" class="pers-opt-btn" onclick="answerPersonalityStep('${q.optA.code}')">${q.optA.label}</button>
      <button type="button" class="pers-opt-btn" onclick="answerPersonalityStep('${q.optB.code}')">${q.optB.label}</button>
    </div>
    ${finishEarlyBtnHtml}
  `;
}

window.answerPersonalityStep = function(choiceCode) {
  const nameInput = document.getElementById("pers-player-name");
  if (nameInput) {
    currentPersName = nameInput.value.trim();
  }

  currentPersAnswers.push(choiceCode);
  currentPersStep++;

  if (currentPersStep < personalityQuestions.length) {
    renderPersonalityQuestionStep();
  } else {
    const memberNum = personalityMembers.length + 1;
    const finalName = currentPersName || `メンバー${memberNum}`;
    const typeCode = currentPersAnswers.join("");

    personalityMembers.push({
      name: finalName,
      q1: currentPersAnswers[0],
      q2: currentPersAnswers[1],
      q3: currentPersAnswers[2],
      code: typeCode
    });

    renderPersonalityHandoff(finalName);
  }
};

function renderPersonalityHandoff(savedName) {
  const area = document.getElementById("pers-tool-area");
  if (!area) return;

  const totalCount = personalityMembers.length;

  area.innerHTML = `
    <div class="pers-handoff-card">
      <p class="pers-handoff-title">${savedName}さんの回答を受け付けました！</p>
      <p class="pers-handoff-sub">診断結果は全員の回答が終わるまで秘密です。<br>次の人にスマホを渡すか、全員終わったら発表ボタンを押してください。</p>
    </div>
    <button type="button" class="btn-tool" onclick="startNextPersonalityMember()">次の人にスマホを渡して回答する（${totalCount + 1}人目へ）</button>
    <button type="button" class="btn-tool-sub" style="width: 100%; margin: 4px 0 0 0;" onclick="showAllPersonalityResults()">全員の回答完了！結果を一斉発表する（計${totalCount}人）</button>
  `;
}

window.showAllPersonalityResults = function() {
  const area = document.getElementById("pers-tool-area");
  if (!area || personalityMembers.length === 0) return;

  const n = personalityMembers.length;

  const countP = personalityMembers.filter(m => m.q1 === "P").length;
  const countF = personalityMembers.filter(m => m.q1 === "F").length;
  const countI = personalityMembers.filter(m => m.q2 === "I").length;
  const countM = personalityMembers.filter(m => m.q2 === "M").length;
  const countO = personalityMembers.filter(m => m.q3 === "O").length;
  const countH = personalityMembers.filter(m => m.q3 === "H").length;

  const axes = [
    { label: "計画推進力", score: Math.round(30 + (countP / n) * 70) },
    { label: "アイデア発想力", score: Math.round(30 + (countI / n) * 70) },
    { label: "行動・発信力", score: Math.round(30 + (countO / n) * 70) },
    { label: "柔軟・適応力", score: Math.round(30 + (countF / n) * 70) },
    { label: "整理・まとめ力", score: Math.round(30 + (countM / n) * 70) },
    { label: "観察・じっくり力", score: Math.round(30 + (countH / n) * 70) }
  ];

  const maxScore = Math.max(...axes.map(a => a.score));
  const topTraits = axes.filter(a => a.score === maxScore).map(a => `「${a.label}」`);
  const summaryText = `このグループの最大の強みは ${topTraits.join("・")} です！お互いの得意な役割を活かしながら議論を進めてみましょう。`;

  const radarSvgHtml = buildRadarChartSvg(axes);

  const memberCardsHtml = personalityMembers
    .map(m => {
      const info = personalityTypes[m.code] || personalityTypes["PIO"];
      return `
        <div class="pers-member-card">
          <div class="pers-member-header">
            <span class="pers-member-name">${m.name}</span>
            <span class="pers-member-badge">${m.code}型</span>
          </div>
          <div class="pers-member-type">${info.name}</div>
          <p class="pers-member-desc">${info.desc}</p>
        </div>
      `;
    })
    .join("");

  area.innerHTML = `
    <div class="pers-radar-section">
      <div class="pers-section-heading">グループ全体のバランスチャート（計${n}人）</div>
      ${radarSvgHtml}
      <div class="pers-team-summary">${summaryText}</div>
    </div>
    <div class="pers-section-heading" style="text-align: left; margin-bottom: 8px;">メンバー個々のタイプ＆トリセツ</div>
    <div class="pers-members-list">${memberCardsHtml}</div>
    <button type="button" class="btn-tool-sub" onclick="initPersonalityGame()">最初からやり直す</button>
  `;
};

function buildRadarChartSvg(axes) {
  const cx = 140;
  const cy = 140;
  const maxR = 82;
  const levels = [0.33, 0.66, 1.0];

  const gridPolygons = levels
    .map(lv => {
      const pts = axes
        .map((_, idx) => {
          const angle = (-90 + idx * 60) * (Math.PI / 180);
          const x = (cx + maxR * lv * Math.cos(angle)).toFixed(1);
          const y = (cy + maxR * lv * Math.sin(angle)).toFixed(1);
          return `${x},${y}`;
        })
        .join(" ");
      return `<polygon points="${pts}" fill="none" stroke="#CBD5E1" stroke-width="1" />`;
    })
    .join("");

  const axisLines = axes
    .map((_, idx) => {
      const angle = (-90 + idx * 60) * (Math.PI / 180);
      const x = (cx + maxR * Math.cos(angle)).toFixed(1);
      const y = (cy + maxR * Math.sin(angle)).toFixed(1);
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#CBD5E1" stroke-width="1" />`;
    })
    .join("");

  const dataPoints = axes.map((axis, idx) => {
    const angle = (-90 + idx * 60) * (Math.PI / 180);
    const ratio = axis.score / 100;
    return {
      x: (cx + maxR * ratio * Math.cos(angle)).toFixed(1),
      y: (cy + maxR * ratio * Math.sin(angle)).toFixed(1)
    };
  });

  const dataPolyStr = dataPoints.map(p => `${p.x},${p.y}`).join(" ");
  const dataDots = dataPoints
    .map(p => `<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="var(--accent)" stroke="#FFFFFF" stroke-width="1.5" />`)
    .join("");

  const labelOffsets = [
    { dx: 0, dy: -12, anchor: "middle" },
    { dx: 10, dy: -4, anchor: "start" },
    { dx: 10, dy: 12, anchor: "start" },
    { dx: 0, dy: 18, anchor: "middle" },
    { dx: -10, dy: 12, anchor: "end" },
    { dx: -10, dy: -4, anchor: "end" }
  ];

  const labelsHtml = axes
    .map((axis, idx) => {
      const angle = (-90 + idx * 60) * (Math.PI / 180);
      const lx = (cx + maxR * Math.cos(angle) + labelOffsets[idx].dx).toFixed(1);
      const ly = (cy + maxR * Math.sin(angle) + labelOffsets[idx].dy).toFixed(1);
      return `<text x="${lx}" y="${ly}" text-anchor="${labelOffsets[idx].anchor}" font-size="11.5" font-weight="bold" fill="#2F333A">${axis.label}</text>`;
    })
    .join("");

  return `
    <svg viewBox="-35 0 350 280" class="pers-radar-svg" role="img" aria-label="グループバランスレーダーチャート">
      ${gridPolygons}
      ${axisLines}
      <polygon points="${dataPolyStr}" fill="var(--accent)" fill-opacity="0.28" stroke="var(--accent)" stroke-width="2.5" />
      ${dataDots}
      ${labelsHtml}
    </svg>
  `;
}

// ==========================================
// ビンゴ自己紹介用・お題一覧表示関数
// ==========================================
window.renderBingoList = function() {
  const listArea = document.getElementById("bingo-list-area");
  if (!listArea || !currentGame.items) return;

  listArea.innerHTML = currentGame.items
    .map(
      (text, idx) => `
      <div class="bingo-topic-item">
        <span class="bingo-topic-num">${idx + 1}</span>
        <span class="bingo-topic-text">${text}</span>
      </div>
    `
    )
    .join("");
};

// 連続重複防止機能付きルーレット
window.spinRoulette = function() {
  const allItems = currentGame.items;
  if (!allItems || allItems.length === 0) return;

  const display = document.getElementById("roulette-result");
  display.classList.remove("pop-anim");

  if (remainingRouletteItems.length === 0) {
    remainingRouletteItems = [...allItems];
  }

  let candidates = remainingRouletteItems;
  if (lastRouletteItem !== null && remainingRouletteItems.length > 1) {
    candidates = remainingRouletteItems.filter(item => item !== lastRouletteItem);
  }
  if (candidates.length === 0) {
    candidates = remainingRouletteItems;
  }

  const finalItem = candidates[Math.floor(Math.random() * candidates.length)];
  const removeIndex = remainingRouletteItems.indexOf(finalItem);
  if (removeIndex !== -1) {
    remainingRouletteItems.splice(removeIndex, 1);
  }
  lastRouletteItem = finalItem;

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

  if (remainingSecretItems.length === 0) {
    remainingSecretItems = [...allItems];
  }

  let candidates = remainingSecretItems;
  if (lastSecretItem !== null && remainingSecretItems.length > 1) {
    candidates = remainingSecretItems.filter(item => item !== lastSecretItem);
  }
  if (candidates.length === 0) {
    candidates = remainingSecretItems;
  }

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
  finishImg.style.display = "block";
  finishFallback.style.display = "none";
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
    remainingDrawTopics = [];
    lastDrawTopic = null;
    personalityMembers = [];

    const joinInput = document.getElementById("join-room-id");
    if (joinInput) joinInput.value = "";
  } catch (e) {
    console.error("リセット処理中のエラー:", e);
  } finally {
    window.showScreen("screen-home");
  }
};