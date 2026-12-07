// ==========================================================================
// JLPT N5–N1 Ordered Unit Roadmap Curriculum
// Every Unit teaches in 3 clear, connected steps:
//   Step 1: Words   (6 situational words taught together in context)
//   Step 2: Grammar (1 grammar contrast taught USING those exact words)
//   Step 3: Chats   (Social Consequence chat scenes + unseen rematch pools)
// ==========================================================================

import { N5_UNITS } from './n5_lessons.js';

export const UNITS = [
  ...N5_UNITS,
  // ========================================================================
  // JLPT N5 ROADMAP
  // ========================================================================
  {
    id: 'n5-u1',
    level: 'N5',
    unitNum: 1,
    badge: 'book',
    title: 'Ordering & Polite Preferences',
    summary: 'Order coffee, tea, and cake.',
    heroBlurb:
      'Learn 6 cafe & ordering words first, flip between 〜をください, 〜がいい, and 〜でいい, then play real cafe and izakaya chats.',
    vocabRowDetail: '水 · コーヒー · 紅茶 · おすすめ · メニュー · 注文する — 6 words',
    grammarRowDetail: '〜をください vs 〜がいい vs 〜でいい — Request vs. Happy pick vs. "It\'ll do"',
    practiceRowDetail: '4 Chat Scenes — Friend\'s cafe, Out of draft beer & Birthday cake',
    artKey: 'cafe-glass',
    teachVocab: {
      heroTitle: 'Unit 1 · Step 1: Cafe Words',
      breadcrumb: 'JLPT N5 Roadmap › Unit 1 › Step 1 of 3: 6 Words',
      leadHtml: 'Meet all 6 cafe words in <em>one table visit</em>—never isolated cards.',
      bodyHtml:
        'At a café, you check the <strong>menu</strong> (メニュー), ask for a <strong>recommendation</strong> (おすすめ), and <strong>order</strong> (注文する) <strong>water</strong> (水), <strong>coffee</strong> (コーヒー), or <strong>black tea</strong> (紅茶).',
      vocabItems: [
        { chunk: '水', reading: 'みず', gloss: 'water (お水をください)' },
        { chunk: 'コーヒー', reading: 'こーひー', gloss: 'coffee (ホットコーヒー)' },
        { chunk: '紅茶', reading: 'こうちゃ', gloss: 'black tea (紅 crimson + 茶 tea)' },
        { chunk: 'おすすめ', reading: 'おすすめ', gloss: 'recommendation / house specialty' },
        { chunk: 'メニュー', reading: 'めにゅー', gloss: 'menu (メニューを見せてください)' },
        { chunk: '注文する', reading: 'ちゅうもんする', gloss: 'place an order' }
      ],
      compareA: {
        switchLabel: 'A: おすすめ',
        head: 'おすすめは何ですか？',
        speak: 'すみません、おすすめは何ですか',
        note: 'Ask what is best here',
        character: 'clerk',
        mood: 'happy',
        bubbleHtml: '当店の<strong>おすすめ</strong>は自家製ブレンドコーヒーです！',
        reactionTag: 'Great icebreaker at any shop'
      },
      compareB: {
        switchLabel: 'B: 注文する',
        head: '注文をお願いします',
        speak: 'すみません、注文をお願いします',
        note: 'Ready to order!',
        character: 'clerk',
        mood: 'expectant',
        bubbleHtml: 'はい、ご<strong>注文</strong>はお決まりでしょうか？',
        reactionTag: 'Calls the server smoothly'
      }
    },
    teachGrammar: {
      heroTitle: '〜をください VS 〜でいい',
      breadcrumb: 'JLPT N5 Roadmap › Unit 1 › Step 2 of 3: Grammar',
      leadHtml: 'Why saying <em>水でいい</em> makes your host look slightly hurt.',
      bodyHtml:
        'Textbooks translate both <strong>水がいい</strong> and <strong>水でいい</strong> as "I\'ll have water." In real life, <strong>でいい</strong> means <em>"water will do (I\'m settling)"</em>, while <strong>がいい / をください</strong> sounds happy and appreciative!',
      snaps: [
        { jp: 'お水をください', speak: 'お水をください', en: '(polite request at a counter)' },
        { jp: 'コーヒーがいい！', speak: 'コーヒーがいいです', en: '(enthusiastic choice when offered)' },
        { jp: '紅茶でいいよ', speak: '紅茶でいいよ', en: '(careful: "tea will do / settling")' }
      ],
      compareA: {
        switchLabel: 'A: 紅茶がいい！',
        head: '紅茶がいい！',
        speak: '紅茶がいい！ありがとう',
        note: 'Happy choice!',
        character: 'mika',
        mood: 'happy',
        bubbleHtml: 'やった、ここの<strong>紅茶</strong>すごく美味しいんだよ！入れるね！',
        reactionTag: 'Host feels appreciated'
      },
      compareB: {
        switchLabel: 'B: 紅茶でいいよ',
        head: '紅茶でいいよ',
        speak: 'まあ、紅茶でいいよ',
        note: 'Sounds lukewarm...',
        character: 'mika',
        mood: 'unimpressed',
        bubbleHtml: 'えっ、「紅茶<strong>でいい</strong>」ってなんかテンション低くない…？',
        reactionTag: 'Sounds like settling!'
      }
    },
    pools: [
      [
        {
          id: 'n5-deii-1',
          title: "Friend's Proud Cafe",
          hud: 'CAFE COUNTER: MIKA  |  GOAL: CHOOSE HER SPECIALTY WARMLY',
          character: 'mika',
          incoming: 'いらっしゃい！うちの自慢のコーヒーと紅茶、どっちにする？',
          promptHeading: 'Order warmly from Mika',
          promptContext: 'She just opened her dream cafe and asked which drink you want.',
          choices: [
            {
              key: 'A',
              jp: 'じゃあ、コーヒーでいいよ',
              correct: false,
              triedSub: 'Tried · Sounds like "eh, coffee will do I guess"',
              npcMood: 'unimpressed',
              npcReply: 'うっ…「でいい」って言われると、ちょっと寂しいな…',
              feedback: 'コーヒーでいい sounds lukewarm—like you are settling! Use がいい for an enthusiastic pick.'
            },
            {
              key: 'B',
              jp: 'じゃあ、コーヒーがいいな！楽しみ！',
              correct: true,
              sub: '〜がいい expresses genuine preference',
              npcMood: 'happy',
              npcReply: '嬉しい！豆から挽きたてを入れるから待っててね！',
              feedback: 'Spot on! 〜がいい tells the host "That is the exact one I want!"'
            },
            {
              key: 'C',
              jp: '水でいいです',
              correct: false,
              triedSub: 'Tried · Brushes off both of her proud specialties!',
              npcMood: 'shocked',
              npcReply: 'えっ、せっかく来てくれたのに水だけ…？！',
              feedback: 'Turning down both specialties with 水でいい stings doubly!'
            }
          ]
        },
        {
          id: 'n5-deii-2',
          title: 'Out of Draft Beer',
          hud: 'IZAKAYA: CLERK  |  GOAL: SAY BOTTLED BEER IS TOTALLY FINE',
          character: 'clerk',
          incoming: 'すみません！生ビールが今切れてしまって…瓶ビールならあるんですが…',
          promptHeading: 'Accept the backup option',
          promptContext: 'Here they ran out of your first choice, so settling gracefully actually fits.',
          choices: [
            {
              key: 'A',
              jp: 'あ、じゃあ瓶ビールでいいですよ！',
              correct: true,
              sub: 'Here 〜でいい naturally accepts an alternative!',
              npcMood: 'happy',
              npcReply: 'ありがとうございます！すぐ冷えた瓶をお持ちしますね！',
              feedback: 'Aha! THIS is where 〜でいい shines: reassuring someone that a backup option works fine!'
            },
            {
              key: 'B',
              jp: '生ビールをください！',
              correct: false,
              triedSub: 'Tried · Demands the exact item they just said is sold out!',
              npcMood: 'shocked',
              npcReply: 'あ、ですから生ビールは今切れておりまして…！',
              feedback: 'They just told you 生ビール is out—accept the backup with 瓶ビールでいいですよ.'
            },
            {
              key: 'C',
              jp: 'メニューも水もいりません',
              correct: false,
              triedSub: 'Tried · Leaves everyone awkward with zero drinks',
              npcMood: 'unimpressed',
              npcReply: 'えっ…あ、かしこまりました…（気まずい…）',
              feedback: 'Use 瓶ビールでいいですよ to smoothly accept the substitute!'
            }
          ]
        },
        {
          id: 'n5-deii-3',
          title: 'Birthday Cake Flavor',
          hud: 'LINE CHAT: MIKA  |  GOAL: PICK STRAWBERRY ENTHUSIASTICALLY',
          character: 'mika',
          incoming: '誕生日のケーキ注文するね！チョコとイチゴ、どっちが食べたい？',
          promptHeading: 'Reply to Mika',
          promptContext: 'She is buying a cake specifically for your birthday.',
          choices: [
            {
              key: 'A',
              jp: 'ありがとう！イチゴがいい！',
              correct: true,
              sub: 'Warm, happy preference',
              npcMood: 'happy',
              npcReply: 'オッケー！一番大きいイチゴケーキ注文しておくね！',
              feedback: 'イチゴがいい sounds genuinely excited for her gift!'
            },
            {
              key: 'B',
              jp: 'べつにイチゴでいいよ',
              correct: false,
              triedSub: 'Tried · Sounds ungrateful ("strawberry will do whatever")',
              npcMood: 'unimpressed',
              npcReply: '「べつにイチゴでいい」って…お祝いする気なくなっちゃうよ？',
              feedback: 'Here べつに and でいい together can sound indifferent about a gift. がいい makes your preference clear.'
            },
            {
              key: 'C',
              jp: 'イチゴをください',
              correct: false,
              sub: 'Confusable twin: 〜をください',
              triedSub: 'Tried · Sounds like ordering from a store clerk!',
              npcMood: 'unimpressed',
              npcReply: '私、ケーキ屋さんの店員じゃないんだけどな…笑',
              feedback: '〜をください is for ordering at a counter; when a friend asks A or B, use 〜がいい!'
            }
          ]
        },
        {
          id: 'n5-deii-4',
          title: 'Ramen Ticket Counter',
          hud: 'SHOP COUNTER: CLERK  |  GOAL: ASK FOR ICED WATER POLITELY',
          character: 'clerk',
          incoming: 'お待たせしました、特製ラーメンです！他に何かございますか？',
          promptHeading: 'Ask the clerk for water',
          promptContext: 'You want a glass of water from the counter staff.',
          choices: [
            {
              key: 'A',
              jp: 'すみません、お水をください',
              correct: true,
              sub: 'Clean, polite direct request at a restaurant',
              npcMood: 'happy',
              npcReply: 'はい、お水ですね！どうぞ！',
              feedback: 'お水をください is crisp and polite when asking staff for an item.'
            },
            {
              key: 'B',
              jp: 'すみません、お水でいいです',
              correct: false,
              triedSub: 'Tried · Sounds weirdly dismissive to a polite question',
              npcMood: 'unimpressed',
              npcReply: 'あ、はい…お水ですね…',
              feedback: 'Saying お水でいいです unprompted sounds like "just give me water already." Use お水をください!'
            },
            {
              key: 'C',
              jp: 'お水がいいですか？',
              correct: false,
              triedSub: 'Tried · Offers water TO the ramen chef!',
              npcMood: 'shocked',
              npcReply: 'えっ、私にくれるんですか？！大丈夫です！笑',
              feedback: 'Adding か asks the clerk if THEY want water! Use お水をください.'
            }
          ]
        }
      ]
    ]
  },

  {
    id: 'n5-u2',
    level: 'N5',
    unitNum: 2,
    badge: 'chat',
    title: 'At the Konbini & Register',
    summary: 'Pay in cash, check change, and decline a bag.',
    heroBlurb:
      'Learn the 6 checkout words every shop in Japan uses, master 足りない vs 足りる and 〜はいりません, then handle 3 register scenarios.',
    vocabRowDetail: '会計 · 現金 · 袋 · レシート · お釣り · 足りる — 6 words',
    grammarRowDetail: '〜足りない vs 〜はいりません — Short on cash & declining extras politely',
    practiceRowDetail: '3 Chat Scenes — Cash-only ramen, 100 yen short & Konbini bag check',
    artKey: 'register-receipt',
    teachVocab: {
      heroTitle: 'Unit 2 · Step 1: Register Words',
      breadcrumb: 'JLPT N5 Roadmap › Unit 2 › Step 1 of 3: 6 Words',
      leadHtml: 'Survive every konbini & izakaya checkout in <em>6 connected words</em>.',
      bodyHtml:
        'Walk through one checkout from start to finish: ask for the <strong>bill</strong> (会計), pay in <strong>cash</strong> (現金), check if your coins <strong>are enough</strong> (足りる), decline a <strong>bag</strong> (袋), and grab your <strong>change</strong> (お釣り) & <strong>receipt</strong> (レシート).',
      vocabItems: [
        { chunk: 'お会計', reading: 'おかいけい', gloss: 'the bill / checkout (お会計お願いします)' },
        { chunk: '現金', reading: 'げんきん', gloss: 'cash (現金のみ = cash only)' },
        { chunk: '足りる', reading: 'たりる', gloss: 'be enough (100円足りない = 100 yen short)' },
        { chunk: '袋', reading: 'ふくろ', gloss: 'shopping bag (袋はいりません)' },
        { chunk: 'お釣り', reading: 'おつり', gloss: 'change returned' },
        { chunk: 'レシート', reading: 'れしーと', gloss: 'printed receipt' }
      ],
      compareA: {
        switchLabel: 'A: お釣り (Change)',
        head: 'お釣り (Change)',
        speak: '200円のお釣りです',
        note: 'Coins handed back',
        character: 'clerk',
        mood: 'happy',
        bubbleHtml: '1000円お預かりします。200円の<strong>お釣り</strong>です！',
        reactionTag: 'Money returned to you'
      },
      compareB: {
        switchLabel: 'B: レシート (Receipt)',
        head: 'レシート (Receipt)',
        speak: 'レシートはご利用ですか',
        note: 'Printed paper slip',
        character: 'clerk',
        mood: 'expectant',
        bubbleHtml: 'こちらの<strong>レシート</strong>もご一緒にお渡ししますね！',
        reactionTag: 'Paper proof of purchase'
      }
    },
    teachGrammar: {
      heroTitle: '〜足りない & 〜はいりません',
      breadcrumb: 'JLPT N5 Roadmap › Unit 2 › Step 2 of 3: Grammar',
      leadHtml: 'Handle register questions in 3 words without freezing up.',
      bodyHtml:
        'At every konbini register, staff rapid-fire ask about bags and receipts. <strong>Noun + はいりません</strong> politely says <em>"No [bag] needed"</em>, while <strong>Amount + 足りない</strong> tells a friend <em>"I\'m short by X yen!"</em>',
      snaps: [
        { jp: '袋はいりません', speak: '袋はいりません', en: '(no bag needed, thanks)' },
        { jp: 'レシートはいりません', speak: 'レシートはいりません', en: '(no receipt needed)' },
        { jp: '100円足りない！', speak: 'やばい、100円足りない', en: "(I'm 100 yen short!)" }
      ],
      compareA: {
        switchLabel: 'A: 1000円で足りる',
        head: '1000円で足りる',
        speak: '1000円で足りるよ',
        note: '1,000 yen is enough',
        character: 'ken',
        mood: 'happy',
        bubbleHtml: 'ランチ850円だから、1000円あれば<strong>足りる</strong>よ！',
        reactionTag: 'Enough money'
      },
      compareB: {
        switchLabel: 'B: 100円足りない！',
        head: '100円足りない！',
        speak: 'あれ、100円足りない',
        note: 'Short by 100 yen!',
        character: 'ken',
        mood: 'shocked',
        bubbleHtml: '小銭数えたら、あと100円<strong>足りない</strong>…！貸して！',
        reactionTag: 'Not enough money!'
      }
    },
    pools: [
      [
        {
          id: 'reg-1',
          title: 'Cash-Only Ramen Shop',
          hud: 'RAMEN COUNTER: CLERK  |  GOAL: CONFIRM CASH PAYMENT',
          character: 'clerk',
          incoming: 'お会計は950円になります！あ、すみません、カードは使えなくて…',
          promptHeading: 'Confirm payment method',
          promptContext: 'They do not take cards—confirm that it is cash-only.',
          choices: [
            {
              key: 'A',
              jp: 'あ、現金だけですね。1000円でお願いします！',
              correct: true,
              sub: '現金 (げんきん) = physical cash',
              npcMood: 'happy',
              npcReply: 'はい、1000円お預かりします！50円のお釣りです！',
              feedback: 'Smooth! 現金だけですね confirms cash-only cleanly.'
            },
            {
              key: 'B',
              jp: 'あ、お釣りだけですね。お願いします！',
              correct: false,
              triedSub: 'Tried · Says you only pay in change-back?!',
              npcMood: 'unimpressed',
              npcReply: 'えっ、「お釣りだけ」…？現金でお支払いいただけますか？',
              feedback: 'お釣り is the change the clerk hands back to YOU—cash is 現金!'
            },
            {
              key: 'C',
              jp: 'あ、袋だけですね。お願いします！',
              correct: false,
              triedSub: 'Tried · Asks to pay using a plastic bag!',
              npcMood: 'shocked',
              npcReply: '袋ではお支払いできません…！笑',
              feedback: '袋 means bag—use 現金 for cash!'
            }
          ]
        },
        {
          id: 'reg-2',
          title: '100 Yen Short!',
          hud: 'KONBINI: KEN  |  GOAL: ASK TO BORROW 100 YEN',
          character: 'ken',
          incoming: 'あれ、レジの前で財布見てどうしたの？',
          promptHeading: 'Tell Ken the problem',
          promptContext: 'The bento costs 680 yen and you only have 580 yen in coins.',
          choices: [
            {
              key: 'A',
              jp: 'やばい、100円足りない！ちょっと貸して！',
              correct: true,
              sub: '100円足りない = 100 yen short',
              npcMood: 'happy',
              npcReply: 'ほら、100円玉あるよ！あとで返してね。',
              feedback: '〜円足りない is the exact phrase natives use when short on cash!'
            },
            {
              key: 'B',
              jp: 'やばい、100円足りる！ちょっと貸して！',
              correct: false,
              triedSub: 'Tried · Says you DO have enough, yet begs for money',
              npcMood: 'unimpressed',
              npcReply: '足りるなら俺から借りなくていいじゃん！どっちだよ？',
              feedback: '足りる = enough; 足りない = not enough / short!'
            },
            {
              key: 'C',
              jp: 'やばい、レシートが足りない！貸して！',
              correct: false,
              triedSub: 'Tried · Tries to borrow a paper receipt to pay',
              npcMood: 'unimpressed',
              npcReply: '俺のレシート借りてどうするんだよ？！お金でしょ？',
              feedback: 'You are short 100 yen (100円足りない), not short on receipts!'
            }
          ]
        },
        {
          id: 'reg-3',
          title: 'Declining a Plastic Bag',
          hud: 'KONBINI REGISTER: CLERK  |  GOAL: SAY YOU HAVE YOUR OWN BAG',
          character: 'clerk',
          incoming: 'お弁当温めますか？あと、レジ袋はご利用ですか？',
          promptHeading: 'Answer the konbini clerk',
          promptContext: 'You have a backpack, so you do not need a plastic bag.',
          choices: [
            {
              key: 'A',
              jp: '温めお願いします。袋はいりません！',
              correct: true,
              sub: '袋はいりません = No bag needed',
              npcMood: 'happy',
              npcReply: 'かしこまりました！少々お待ちください！',
              feedback: 'Every single konbini visit in Japan uses 袋はいりません / 袋は大丈夫です!'
            },
            {
              key: 'B',
              jp: '温めお願いします。会計はいりません！',
              correct: false,
              triedSub: 'Tried · Declines paying the bill (shoplifting declaration!)',
              npcMood: 'shocked',
              npcReply: 'えっ？！お会計はしていただかないと困ります！！',
              feedback: '会計はいりません means "I refuse to pay the bill!" You meant 袋はいりません!'
            },
            {
              key: 'C',
              jp: '温めお願いします。お釣りはいりません！',
              correct: false,
              triedSub: 'Tried · Tells a konbini clerk to keep the change!',
              npcMood: 'shocked',
              npcReply: 'えっ、コンビニでチップは受け取れないんです…！',
              feedback: 'Japanese konbini cannot accept "keep the change"—decline the bag with 袋はいりません!'
            }
          ]
        }
      ]
    ]
  },

  // ========================================================================
  // JLPT N4 ROADMAP (Matches Approved Roadmap Mockup!)
  // ========================================================================
  {
    id: 'n4-u1',
    level: 'N4',
    unitNum: 1,
    badge: 'book',
    title: 'Plans & Intentional State',
    summary: 'Get the room and drinks ready for guests.',
    heroBlurb:
      'Learn 6 everyday setup words first, flip between 〜ている and 〜てある, then put both together in 5 real chats.',
    vocabRowDetail: '窓 · 鍵 · 予約する · 席 · 冷やす · メモ — 6 words',
    grammarRowDetail: '〜ている vs 〜てある — Open by chance vs. Opened on purpose',
    practiceRowDetail: '5 Chat Scenes — Sharehouse lock, Anniversary dinner & more',
    artKey: 'window-magnifier',
    teachVocab: {
      heroTitle: 'Unit 1 · Step 1: Setup Words',
      breadcrumb: 'JLPT N4 Roadmap › Unit 1 › Step 1 of 3: 6 Words',
      leadHtml: 'Learn the 6 words you will use inside <em>〜ている vs 〜てある</em>.',
      bodyHtml:
        'Before touching the grammar, lock in the 6 everyday nouns & transitive actions: airing out a <strong>window</strong> (窓), checking a <strong>lock</strong> (鍵), <strong>booking</strong> (予約する) a <strong>seat</strong> (席), <strong>chilling</strong> drinks (冷やす), and leaving a <strong>note</strong> (メモ).',
      vocabItems: [
        { chunk: '窓を開ける', reading: 'まどをあける', gloss: 'open a window (transitive)' },
        { chunk: '鍵を閉める', reading: 'かぎをしめる', gloss: 'lock up / shut a lock' },
        { chunk: '予約する', reading: 'よやくする', gloss: 'book / reserve ahead' },
        { chunk: '席が空く', reading: 'せきがあく', gloss: 'a seat/table opens up' },
        { chunk: '冷やす', reading: 'ひやす', gloss: 'chill something in the fridge' },
        { chunk: 'メモに書く', reading: 'めもにかく', gloss: 'write down on a note' }
      ],
      compareA: {
        switchLabel: 'A: 席が空く (Opens)',
        head: '席が空く (Intransitive)',
        speak: 'たまたま席が空いたよ',
        note: 'Happens on its own',
        character: 'mika',
        mood: 'expectant',
        bubbleHtml: 'ラッキー！ちょうど窓際の<strong>席が空いた</strong>よ！',
        reactionTag: 'No human planning implied'
      },
      compareB: {
        switchLabel: 'B: 予約する (Book it)',
        head: '予約する (Transitive)',
        speak: '先週から予約してあるよ',
        note: 'Deliberate action!',
        character: 'mika',
        mood: 'happy',
        bubbleHtml: '人気店だから、先週のうちに<strong>予約</strong>したよ！',
        reactionTag: 'Deliberate human prep'
      }
    },
    teachGrammar: {
      heroTitle: '〜ている VS 〜てある',
      breadcrumb: 'JLPT N4 Roadmap › Unit 1 › Step 2 of 3: Grammar',
      leadHtml: 'Did it just happen, or did someone do it <em>on purpose</em>?',
      bodyHtml:
        'Flip between <strong>〜ていた</strong> and <strong>〜てあった</strong> on the right to see the room change. Whenever you use <strong>他動詞 + てある</strong>, you are pointing at a result someone arranged intentionally ahead of time.',
      snaps: [
        { jp: '開ける → 開けてある', speak: '窓が開けてある', en: '(propped open on purpose)' },
        { jp: '予約する → 予約してある', speak: 'もう予約してあるよ', en: '(already booked ahead)' },
        { jp: '書く → 書いてある', speak: 'メモに書いてある', en: '(written down for someone)' }
      ],
      compareA: {
        switchLabel: 'A: 窓が開いていた',
        head: '窓が開いていた',
        speak: '窓が開いていた',
        note: 'Just open (wind)',
        visual: 'window-wind'
      },
      compareB: {
        switchLabel: 'B: 窓が開けてあった',
        head: '窓が開けてあった',
        speak: '窓が開けてあった',
        note: 'Opened on purpose!',
        visual: 'window-wedge'
      }
    },
    pools: [
      [
        {
          id: 'tearu-1',
          title: 'Sharehouse Lock',
          hud: 'LINE CHAT: KEN  |  GOAL: EXPLAIN IT WAS DELIBERATE',
          character: 'ken',
          incoming: '大変！裏口の窓が開いていたよ。泥棒かな？！',
          promptHeading: 'Pick your reply to Ken',
          promptContext: 'You propped the window open yourself 10 minutes ago to air out the kitchen.',
          choices: [
            {
              key: 'A',
              jp: 'ごめん、換気のために開けてあるんだ',
              correct: true,
              sub: 'Transitive + てある: opened deliberately for a reason',
              npcMood: 'happy',
              npcReply: 'なんだ、君が開けてあったのか！びっくりしたよ。',
              feedback: 'Exact match! 開けてある tells Ken someone did it intentionally, calming him right down.'
            },
            {
              key: 'B',
              jp: 'うん、たしかに窓が開いていたね',
              correct: false,
              triedSub: 'Tried · Sounds like you have no idea who opened it',
              npcMood: 'shocked',
              npcReply: 'えっ、君じゃないの？！じゃあ本当に警察を呼ぼう！',
              feedback: '開いていた treats it like an unexplained state—now Ken thinks an intruder broke in!'
            },
            {
              key: 'C',
              jp: '今から窓を開けておくね',
              correct: false,
              sub: 'Confusable twin: 〜ておく',
              triedSub: 'Tried · Says you are about to open it now',
              npcMood: 'unimpressed',
              npcReply: 'いや、もう開いてるってば！話を聞いてた…？',
              feedback: '〜ておく means doing an action FROM NOW for later—not explaining why it is already open.'
            }
          ]
        },
        {
          id: 'tearu-2',
          title: 'Anniversary Dinner',
          hud: 'LINE CHAT: MIKA  |  GOAL: REASSURE HER YOU PLANNED AHEAD',
          character: 'mika',
          incoming: '駅に着いたよ！人気のイタリアン、すぐ入れるかな？',
          promptHeading: 'Pick your reply to Mika',
          promptContext: 'You booked the table last week for tonight.',
          choices: [
            {
              key: 'A',
              jp: '席が空いていたよ',
              correct: false,
              triedSub: 'Tried · Sounds like pure coincidence',
              npcMood: 'unimpressed',
              npcReply: 'えっ、予約してなかったの？！たまたま空いてただけ…？',
              feedback: 'You sounded like it was pure luck! Show you arranged it ON PURPOSE.'
            },
            {
              key: 'B',
              jp: 'ちゃんともう予約してあるよ',
              correct: true,
              sub: 'Arranged ahead & waiting for us',
              npcMood: 'happy',
              npcReply: 'さすが！ありがとう、すごく楽しみ！すぐ行くね。',
              feedback: 'Nailed it! 予約してある reassures Mika that the reservation is already set up on purpose.'
            },
            {
              key: 'C',
              jp: '今から予約しておくよ',
              correct: false,
              sub: 'Confusable twin: 〜ておく',
              triedSub: 'Tried · Admits you forgot until right now!',
              npcMood: 'unimpressed',
              npcReply: 'えっ、今から電話するの？！満席だったらどうするの…？',
              feedback: '今から〜ておく tells her you have NOT booked yet and are scrambling right now!'
            }
          ]
        },
        {
          id: 'tearu-3',
          title: 'House Party Drinks',
          hud: 'CHAT: ROOMMATE  |  GOAL: SHOW DRINKS ARE READY IN FRIDGE',
          character: 'ken',
          incoming: 'みんなもうすぐ来るけど、飲み物は大丈夫？',
          promptHeading: 'Pick your reply to Ken',
          promptContext: 'You stocked the fridge this morning so the beers are already ice-cold.',
          choices: [
            {
              key: 'A',
              jp: '冷蔵庫にビールが冷やしてあるよ',
              correct: true,
              sub: '冷やす (transitive) + てある',
              npcMood: 'happy',
              npcReply: '最高！準備バッチリだね、助かる！',
              feedback: 'Spot on! 冷やしてある highlights your deliberate prep sitting ready in the fridge.'
            },
            {
              key: 'B',
              jp: '外に出したらビールが冷えていたよ',
              correct: false,
              triedSub: 'Tried · Sounds accidental, not prepared',
              npcMood: 'unimpressed',
              npcReply: 'たまたま外が寒かっただけじゃん！足りるの…？',
              feedback: '冷えていた uses intransitive 冷える—describing an accidental state rather than preparation.'
            },
            {
              key: 'C',
              jp: 'あとでビールを冷やすね',
              correct: false,
              triedSub: 'Tried · Guests will drink warm beer!',
              npcMood: 'shocked',
              npcReply: 'あとで？！もう5分でみんな着いちゃうよ！',
              feedback: 'Cold drinks need to be ready NOW—use 冷やしてある to show it is already done.'
            }
          ]
        },
        {
          id: 'tearu-4',
          title: 'Wi-Fi Password',
          hud: 'OFFICE SLACK: NEW HIRE  |  GOAL: POINT TO POSTED NOTE',
          character: 'clerk',
          incoming: 'すみません、会議室のWi-Fiパスワードって分かりますか？',
          promptHeading: 'Point them to the router note',
          promptContext: 'IT taped a memo with the password onto the back of the router.',
          choices: [
            {
              key: 'A',
              jp: 'ルーターの裏のメモに書いてありますよ',
              correct: true,
              sub: '書いてあります: written down there for people to check',
              npcMood: 'happy',
              npcReply: 'あ、本当だ！書いてありました。ありがとうございます！',
              feedback: 'Clean and natural! 書いてあります / 貼ってあります is how natives point to signs and labels.'
            },
            {
              key: 'B',
              jp: 'ルーターの裏に書いていますよ',
              correct: false,
              triedSub: 'Tried · Sounds like someone is writing it right this second!',
              npcMood: 'unimpressed',
              npcReply: 'えっ、今誰かが書いてる最中なんですか…？誰もいませんけど…',
              feedback: 'With action verbs like 書く, 〜ています means an action in progress right now!'
            },
            {
              key: 'C',
              jp: 'ルーターの裏に書いておきますね',
              correct: false,
              sub: 'Confusable twin: 〜ておく',
              triedSub: 'Tried · Says you will go write it later',
              npcMood: 'unimpressed',
              npcReply: 'あ、今はまだ書いてないんですね…今すぐ使いたいんですが…',
              feedback: '書いておきます promises a future action—use 書いてあります when the note is already there.'
            }
          ]
        },
        {
          id: 'tearu-5',
          title: 'Summer Guest Room',
          hud: 'LINE CHAT: MOM  |  GOAL: REASSURE HER ROOM IS COOLED',
          character: 'mika',
          incoming: 'もうすぐ着くわよ。今日すごく暑いけど、部屋大丈夫？',
          promptHeading: 'Reassure her before she arrives',
          promptContext: 'You turned the AC on 20 minutes ago on purpose so the room is cool.',
          choices: [
            {
              key: 'A',
              jp: 'もうエアコンがつけてあるから涼しいよ',
              correct: true,
              sub: 'つける (transitive) + てある',
              npcMood: 'happy',
              npcReply: '気が利くわね！ありがとう、助かるわ！',
              feedback: 'Perfect! つけてある shows thoughtful, intentional preparation.'
            },
            {
              key: 'B',
              jp: '朝からエアコンがついていたよ',
              correct: false,
              triedSub: 'Tried · Sounds like you forgot to turn it off all day!',
              npcMood: 'unimpressed',
              npcReply: 'ちょっと、消し忘れてたの？！電気代もったいないでしょ！',
              feedback: 'ついていた sounds like the AC was left running by mistake—triggering a lecture on electricity bills!'
            },
            {
              key: 'C',
              jp: '着いたらエアコンをつけるね',
              correct: false,
              triedSub: 'Tried · Room is still boiling hot right now',
              npcMood: 'unimpressed',
              npcReply: 'えー、今からつけておいてよ！暑いんだから…',
              feedback: 'She wanted it cooled before arriving—つけてある shows it is already running for her.'
            }
          ]
        }
      ],
      // Unseen Rematch Pool (Zero Memorization!)
      [
        {
          id: 'tearu-b1',
          title: 'Client Handouts',
          hud: 'SLACK: BOSS TANAKA  |  GOAL: CONFIRM MATERIALS ARE LAID OUT',
          character: 'boss',
          incoming: '10時からの役員会議、資料の準備はどうなってる？',
          promptHeading: 'Report to Boss Tanaka',
          promptContext: 'You already placed a copy on every chair in the meeting room.',
          choices: [
            {
              key: 'A',
              jp: 'はい、会議室の机にすべて並べてあります',
              correct: true,
              sub: '並べる (transitive) + てあります',
              npcMood: 'happy',
              npcReply: 'おお、仕事が早いね。助かるよ！',
              feedback: 'Crisp workplace Japanese! 並べてあります reports a completed setup sitting ready.'
            },
            {
              key: 'B',
              jp: 'はい、机に資料が並んでいました',
              correct: false,
              triedSub: 'Tried · Sounds like somebody else did it, not you',
              npcMood: 'unimpressed',
              npcReply: '「並んでいた」って他人事みたいに…君が確認したんじゃないの？',
              feedback: '並んでいた sounds like passive observation rather than reporting your own preparation.'
            },
            {
              key: 'C',
              jp: '今から会議室に並べておきます',
              correct: false,
              sub: 'Confusable twin: 〜ておく',
              triedSub: 'Tried · Says you still have not done it!',
              npcMood: 'shocked',
              npcReply: 'えっ、あと3分で始まるぞ？！急いでくれ！',
              feedback: '並べておきます means you are about to go do it—use 並べてあります when it is already set.'
            }
          ]
        },
        {
          id: 'tearu-b2',
          title: 'Locked Back Door',
          hud: 'CHAT: STORE MANAGER  |  GOAL: CONFIRM LOCKUP IS DONE',
          character: 'boss',
          incoming: 'お疲れ！帰る前に、倉庫の鍵ってちゃんとかけた？',
          promptHeading: 'Confirm to the manager',
          promptContext: 'You locked the storage door yourself before clocking out.',
          choices: [
            {
              key: 'A',
              jp: 'はい、しっかり閉めてあります！',
              correct: true,
              sub: '閉める (transitive) + てあります',
              npcMood: 'happy',
              npcReply: 'よし、ありがとう！気をつけて帰ってね。',
              feedback: '閉めてあります reassures the manager that you deliberately locked it.'
            },
            {
              key: 'B',
              jp: 'たぶん閉まっていたと思います',
              correct: false,
              triedSub: 'Tried · Sounds careless and unverified!',
              npcMood: 'unimpressed',
              npcReply: '「閉まっていた」じゃ困るよ！戻って確認してきて！',
              feedback: '閉まっていた sounds like you merely glanced at it instead of locking it yourself.'
            },
            {
              key: 'C',
              jp: '明日閉めておきます',
              correct: false,
              triedSub: 'Tried · Leaves the warehouse unlocked all night!',
              npcMood: 'shocked',
              npcReply: '明日？！今夜泥棒が入ったらどうするんだ！',
              feedback: 'Leaving a lock for tomorrow is a disaster—閉めてあります confirms it is locked right now.'
            }
          ]
        }
      ]
    ]
  },

  {
    id: 'n4-u2',
    level: 'N4',
    unitNum: 2,
    badge: 'chat',
    title: 'Accidental Mistakes & "Oops!"',
    summary: 'Explain a forgotten wallet and a missed train.',
    heroBlurb:
      'Learn 6 everyday mishap words first, see how 〜てしまう (〜ちゃう) adds remorse compared to plain past, then survive 3 awkward chats.',
    vocabRowDetail: '財布 · 忘れる · 終電 · 逃す · ケーキ · 立て替える — 6 words',
    grammarRowDetail: '〜てしまう / 〜ちゃう — Neutral report vs. "Oops, I messed up!"',
    practiceRowDetail: '3 Chat Scenes — Stolen pudding, Forgotten wallet & Missed last train',
    artKey: 'empty-plate',
    teachVocab: {
      heroTitle: 'Unit 2 · Step 1: Mishap Words',
      breadcrumb: 'JLPT N4 Roadmap › Unit 2 › Step 1 of 3: 6 Words',
      leadHtml: '6 words that always show up when a night goes sideways.',
      bodyHtml:
        'Notice how these words pair up: <strong>forgetting</strong> (忘れる) your <strong>wallet</strong> (財布), a friend <strong>covering the bill for you</strong> (立て替える), <strong>missing</strong> (逃す) the <strong>last train</strong> (終電), or eating someone\'s <strong>cake</strong> (ケーキ).',
      vocabItems: [
        { chunk: '財布', reading: 'さいふ', gloss: 'wallet (財布を忘れる)' },
        { chunk: '忘れる', reading: 'わすれる', gloss: 'forget / leave behind' },
        { chunk: '終電', reading: 'しゅうでん', gloss: 'last train of the night (終 end + 電 train)' },
        { chunk: '逃す', reading: 'のがす', gloss: 'miss / let slip away (終電を逃す)' },
        { chunk: 'ケーキ', reading: 'けーき', gloss: 'cake / dessert in the fridge' },
        { chunk: '立て替える', reading: 'たてかえる', gloss: 'pay on someone\'s behalf temporarily' }
      ],
      compareA: {
        switchLabel: 'A: 終電を逃す',
        head: '終電を逃した',
        speak: 'おしゃべりしてたら終電を逃した',
        note: 'Missed the last train!',
        character: 'ken',
        mood: 'shocked',
        bubbleHtml: 'やばい、時計見てなかった！<strong>終電を逃しちゃった</strong>…！',
        reactionTag: 'Stranded until 5 AM'
      },
      compareB: {
        switchLabel: 'B: 立て替える',
        head: '立て替えておくよ',
        speak: '今日は俺が立て替えておくよ',
        note: 'Spot / front the money',
        character: 'ken',
        mood: 'happy',
        bubbleHtml: '<strong>財布</strong>忘れたの？じゃあ今日は俺が<strong>立て替えて</strong>おくよ！',
        reactionTag: 'Pay me back tomorrow'
      }
    },
    teachGrammar: {
      heroTitle: '〜た VS 〜てしまった',
      breadcrumb: 'JLPT N4 Roadmap › Unit 2 › Step 2 of 3: Grammar',
      leadHtml: 'The difference between a cold report and <em>"Oops, I messed up!"</em>',
      bodyHtml:
        'Plain past <strong>食べた</strong> sounds matter-of-fact (even shameless if it was someone else\'s dessert!). Adding <strong>〜てしまう</strong> (casual <strong>〜ちゃう / 〜じゃう</strong>) adds emotional weight: <em>accidental mistake, regret, or finishing something completely</em>.',
      snaps: [
        { jp: '忘れる → 忘れちゃった', speak: '財布を忘れちゃった', en: '(oops, forgot my wallet!)' },
        { jp: '逃す → 逃しちゃった', speak: '終電を逃しちゃった', en: '(ended up missing last train!)' },
        { jp: '食べる → 食べちゃった', speak: 'ケーキ食べちゃった', en: '(couldn\'t resist & ate it!)' }
      ],
      compareA: {
        switchLabel: 'A: ケーキを食べたよ',
        head: 'ケーキを食べたよ',
        speak: '冷蔵庫のケーキを食べたよ',
        note: 'Zero guilt (sounds bold!)',
        character: 'mika',
        mood: 'shocked',
        bubbleHtml: 'えっ、私のケーキ<strong>食べた</strong>って…なんでそんな堂々としてるの？！',
        reactionTag: 'Sounds unapologetic!'
      },
      compareB: {
        switchLabel: 'B: 食べちゃった…',
        head: '食べちゃった…',
        speak: 'ごめん、ケーキ食べちゃった',
        note: 'Guilt / "Oops, sorry!"',
        character: 'mika',
        mood: 'expectant',
        bubbleHtml: 'もう、<strong>食べちゃった</strong>ならしょうがないなぁ。今度買ってきてよ！',
        reactionTag: 'Shows remorse / oops!'
      }
    },
    pools: [
      [
        {
          id: 'chau-1',
          title: 'Stolen Pudding',
          hud: 'SHAREHOUSE: MIKA  |  GOAL: CONFESS WITH REMORSE',
          character: 'mika',
          incoming: 'あれ？！冷蔵庫に名前書いて入れてあった私の限定ケーキ、知らない？',
          promptHeading: 'Confess carefully!',
          promptContext: 'You ate it at midnight without noticing her name on the box.',
          choices: [
            {
              key: 'A',
              jp: 'ごめん！名前を見ないで食べちゃった…！',
              correct: true,
              sub: '食べちゃった conveys accidental oops + regret',
              npcMood: 'expectant',
              npcReply: 'もうー！楽しみにしてたのに！明日コンビニで新しいの買って返してね！',
              feedback: '食べちゃった softens the blow by immediately signaling it was an accident you regret.'
            },
            {
              key: 'B',
              jp: 'ああ、昨日の夜、僕が食べましたよ',
              correct: false,
              triedSub: 'Tried · Sounds cold-blooded and completely unbothered!',
              npcMood: 'shocked',
              npcReply: '「食べましたよ」じゃないでしょ？！なんでちょっと誇らしげなの？！',
              feedback: 'Plain 食べましたよ has zero remorse—making you sound like a shameless dessert thief!'
            },
            {
              key: 'C',
              jp: '今から食べておくね',
              correct: false,
              sub: 'Confusable twin: 〜ておく',
              triedSub: 'Tried · Threatens to go eat it right now in front of her!',
              npcMood: 'shocked',
              npcReply: 'えっ、挑発してるの？！絶対食べないでよ！',
              feedback: '〜ておく is intentional preparation—use 〜ちゃった for accidental mistakes!'
            }
          ]
        },
        {
          id: 'chau-2',
          title: 'Forgotten Wallet at Checkout',
          hud: 'LUNCH TABLE: KEN  |  GOAL: ADMIT YOU LEFT YOUR WALLET',
          character: 'ken',
          incoming: 'さあ会計行こうぜ！…あれ、どうしたの真っ青な顔して？',
          promptHeading: 'Tell Ken the bad news',
          promptContext: 'You patted your pockets and realized your wallet is sitting on your office desk.',
          choices: [
            {
              key: 'A',
              jp: '最悪だ…会社に財布を忘れちゃった！',
              correct: true,
              sub: '忘れちゃった = accidentally left it behind',
              npcMood: 'happy',
              npcReply: 'あちゃー、どんまい！今日は俺が立て替えておくよ。',
              feedback: '忘れちゃった naturally expresses panic/regret so Ken offers to spot you (立て替える).'
            },
            {
              key: 'B',
              jp: '会社に財布が忘れてあるよ',
              correct: false,
              sub: 'Confusable twin: 〜てある',
              triedSub: 'Tried · Claims you deliberately planted your wallet at work!',
              npcMood: 'unimpressed',
              npcReply: '「忘れてある」って計画的犯行みたいに言うなよ！おごらせる気か？！',
              feedback: 'Hilarious trap! 忘れてある sounds like you left your wallet behind ON PURPOSE!'
            },
            {
              key: 'C',
              jp: '会社に財布を忘れておくよ',
              correct: false,
              triedSub: 'Tried · Promises to purposely forget your wallet next time',
              npcMood: 'unimpressed',
              npcReply: 'なんで次回も忘れる予約をしてるんだよ！',
              feedback: 'Forgetting is accidental—always pair 忘れる with 〜てしまった / 〜ちゃった!'
            }
          ]
        },
        {
          id: 'chau-3',
          title: 'Closed Station Shutter',
          hud: 'MIDNIGHT PHONE: MIKA  |  GOAL: EXPLAIN WHY YOU CANNOT GET HOME',
          character: 'mika',
          incoming: 'もう0時半だけど、今どのへん？ちゃんと電車乗れた？',
          promptHeading: 'Break the news to Mika',
          promptContext: 'The station gate just closed in front of you—no more trains tonight.',
          choices: [
            {
              key: 'A',
              jp: 'ごめん、駅のホーム着いたら終電を逃しちゃった…',
              correct: true,
              sub: '逃しちゃった expresses regret over missing it',
              npcMood: 'expectant',
              npcReply: 'えーっ大変！じゃあタクシーで帰っておいで、気をつけてね！',
              feedback: '終電を逃しちゃった immediately conveys an unintended mishap.'
            },
            {
              key: 'B',
              jp: 'ごめん、計画通りに終電が逃してあるよ',
              correct: false,
              triedSub: 'Tried · Claims you purposely sabotaged your own train!',
              npcMood: 'shocked',
              npcReply: 'なんでわざと逃したみたいに言ってるの？！まだ飲んでたいだけでしょ！',
              feedback: '〜てある implies deliberate planning—making Mika suspect you stayed out on purpose!'
            },
            {
              key: 'C',
              jp: '今から終電を逃しておくね',
              correct: false,
              triedSub: 'Tried · Announces you are going to miss the train on purpose!',
              npcMood: 'unimpressed',
              npcReply: 'いや、走れば乗れるなら乗ってよ！！',
              feedback: 'Use 逃しちゃった for an accidental miss!'
            }
          ]
        }
      ]
    ]
  },

  // ========================================================================
  // JLPT N3 ROADMAP
  // ========================================================================
  {
    id: 'n3-u1',
    level: 'N3',
    unitNum: 1,
    badge: 'book',
    title: 'Running Late & Making Excuses',
    summary: 'Explain why you’re late and whether you’ll make it.',
    heroBlurb:
      'Master 6 high-frequency N3 lateness words as one chaotic morning, compare 〜に間に合う vs 〜でごまかす, then play 4 workplace & cafe chats.',
    vocabRowDetail: '寝坊する · 渋滞 · 遅刻する · 間に合う · 言い訳 · ごまかす — 6 words',
    grammarRowDetail: 'ギリギリ間に合う vs 〜でごまかす — Barely making it vs. Dodging blame',
    practiceRowDetail: '4 Chat Scenes — 9:05 AM panic, Cab ETA, Pancake dodge & Boss Tanaka',
    artKey: 'clock-bubble',
    teachVocab: {
      heroTitle: 'Unit 1 · Step 1: Lateness Words',
      breadcrumb: 'JLPT N3 Roadmap › Unit 1 › Step 1 of 3: 6 Words',
      leadHtml: 'Learn all 6 words as <em>one disaster morning</em>—never isolated cards.',
      bodyHtml:
        'Notice the chain: you <strong>oversleep</strong> (寝坊), hit <strong>traffic</strong> (渋滞), risk <strong>being late</strong> (遅刻) or barely <strong>making it</strong> (間に合う), make an <strong>excuse</strong> (言い訳), or try to <strong>smooth it over</strong> (ごまかす).',
      vocabItems: [
        { chunk: '寝坊する', reading: 'ねぼうする', gloss: 'oversleep (寝 sleep + 坊 person)' },
        { chunk: '渋滞', reading: 'じゅうたい', gloss: 'traffic jam (渋滞に巻き込まれる)' },
        { chunk: '遅刻する', reading: 'ちこくする', gloss: 'arrive late (遅 late + 刻 time)' },
        { chunk: '間に合う', reading: 'まにあう', gloss: 'make it in time (終電に間に合う)' },
        { chunk: '言い訳をする', reading: 'いいわけをする', gloss: 'make an excuse' },
        { chunk: 'ごまかす', reading: 'ごまかす', gloss: 'dodge / laugh off / fudge the truth' }
      ],
      compareA: {
        switchLabel: 'A: 言い訳をする',
        head: '言い訳をする',
        speak: '苦しい言い訳をするなよ',
        note: 'Give a verbal excuse',
        character: 'boss',
        mood: 'unimpressed',
        bubbleHtml: '「電車が…」って、また苦しい<strong>言い訳</strong>をしてるのか？',
        reactionTag: 'Verbal justification'
      },
      compareB: {
        switchLabel: 'B: ごまかす',
        head: '笑ってごまかす',
        speak: '笑ってごまかさないでよ',
        note: 'Dodge / change subject!',
        character: 'mika',
        mood: 'unimpressed',
        bubbleHtml: 'ちょっと、冗談で<strong>ごまかさないで</strong>！本当は<strong>寝坊</strong>でしょ？',
        reactionTag: 'Dodging / covering up'
      }
    },
    teachGrammar: {
      heroTitle: '〜に間に合う VS 〜でごまかす',
      breadcrumb: 'JLPT N3 Roadmap › Unit 1 › Step 2 of 3: Grammar & Particles',
      leadHtml: 'Nail the exact particles native speakers pair with lateness verbs.',
      bodyHtml:
        'Knowing English meanings is not enough if particles trip you up: deadlines take <strong>に</strong> (<strong>会議に間に合う / 会議に遅刻する</strong>), while whatever distraction someone uses to dodge blame takes <strong>で</strong> (<strong>冗談でごまかす</strong>).',
      snaps: [
        { jp: '10時に間に合いそう', speak: 'ギリギリ10時に間に合いそう', en: '(looks like I will barely make 10:00)' },
        { jp: '渋滞で遅刻した', speak: '渋滞で遅刻しました', en: '(was late due to traffic)' },
        { jp: '別の話でごまかすな', speak: '別の話でごまかさないで', en: "(don't deflect with another topic!)" }
      ],
      compareA: {
        switchLabel: 'A: 間に合いそう！',
        head: 'ギリギリ間に合いそう',
        speak: '道が空いてるからギリギリ間に合いそう',
        note: 'Will make the deadline!',
        character: 'mika',
        mood: 'happy',
        bubbleHtml: 'よかった！<strong>間に合いそう</strong>なら先に会議室で待ってるね！',
        reactionTag: 'Relief — before cutoff'
      },
      compareB: {
        switchLabel: 'B: 遅刻しそう…',
        head: '5分遅刻しそう',
        speak: 'ごめん、渋滞で5分遅刻しそう',
        note: 'Going to miss start time',
        character: 'mika',
        mood: 'shocked',
        bubbleHtml: 'えっ、<strong>遅刻しそう</strong>なの？！じゃあ先にクライアントに伝えておくね！',
        reactionTag: 'Alert — past cutoff'
      }
    },
    pools: [
      [
        {
          id: 'late-1',
          title: '9:05 AM Panic',
          hud: 'LINE CHAT: COWORKER KEN  |  GOAL: ADMIT WHY YOU WOKE UP LATE',
          character: 'ken',
          incoming: 'おい、もう9時過ぎてるぞ！今どこ？！どうしたの？',
          promptHeading: 'Be honest with Ken',
          promptContext: 'Your alarm did not go off and you just woke up in bed.',
          choices: [
            {
              key: 'A',
              jp: 'やばい、完全に寝坊した！すぐ出る！',
              correct: true,
              sub: '寝坊する = oversleep past your alarm',
              npcMood: 'shocked',
              npcReply: 'マジか！部長が来る前に急いで来いよ！',
              feedback: 'Natural! 寝坊した specifically means oversleeping—not just arriving late.'
            },
            {
              key: 'B',
              jp: 'やばい、ベッドの中で渋滞した！',
              correct: false,
              triedSub: 'Tried · Traffic jam inside your bed?!',
              npcMood: 'unimpressed',
              npcReply: 'ベッドの中で渋滞ってどういう意味だよ？！まだ寝ぼけてるだろ！',
              feedback: '渋滞 means road/traffic congestion—waking up late is 寝坊する!'
            },
            {
              key: 'C',
              jp: 'よし、完全に間に合った！',
              correct: false,
              triedSub: 'Tried · Claims you made it on time while still home!',
              npcMood: 'unimpressed',
              npcReply: 'いや、全然間に合ってないから！早く家を出ろ！',
              feedback: '間に合う means making it before the deadline—the exact opposite of your situation!'
            }
          ]
        },
        {
          id: 'late-2',
          title: 'Sprint to the Meeting',
          hud: 'SLACK: MIKA  |  GOAL: SAY YOU WILL BARELY MAKE 10:00',
          character: 'mika',
          incoming: '10時からのクライアント打ち合わせ、タクシーで来れそう？',
          promptHeading: 'Update Mika from the cab',
          promptContext: 'The road cleared up—your cab ETA is 9:56 AM, just before 10:00.',
          choices: [
            {
              key: 'A',
              jp: '道が空いてるから、ギリギリ間に合いそう！',
              correct: true,
              sub: 'ギリギリ間に合う = barely make it in time',
              npcMood: 'happy',
              npcReply: 'よかったー！じゃあ先に会議室で待ってるね！',
              feedback: 'ギリギリ間に合いそう is one of the most useful real-life phrases in Japanese!'
            },
            {
              key: 'B',
              jp: '道が空いてるから、ギリギリ遅刻しそう！',
              correct: false,
              triedSub: 'Tried · Says you WILL be late even though roads are clear',
              npcMood: 'shocked',
              npcReply: 'えっ、道が空いてるのに遅刻するの？！どっち？！',
              feedback: '遅刻する means missing the start time; making the deadline is 間に合う.'
            },
            {
              key: 'C',
              jp: 'タクシーの中でごまかしそう！',
              correct: false,
              triedSub: 'Tried · Nonsense verb choice here',
              npcMood: 'unimpressed',
              npcReply: '何をタクシーでごまかすの…？意味が分からないよ！',
              feedback: 'ごまかす means fudging/dodging an awkward truth—use 間に合う for making a time.'
            }
          ]
        },
        {
          id: 'late-3',
          title: 'Caught Changing the Subject',
          hud: 'CAFE CHAT: KEN  |  GOAL: CALL OUT HIS DODGE',
          character: 'ken',
          incoming: 'あはは、それよりさ、ここのパンケーキめちゃくちゃ美味しそうじゃない？',
          promptHeading: 'Call Ken out!',
          promptContext: 'Ken showed up 30 minutes late and is trying to distract you with pancakes.',
          choices: [
            {
              key: 'A',
              jp: 'ちょっと、パンケーキの話でごまかさないで！',
              correct: true,
              sub: '〜でごまかす = smooth over / deflect with something else',
              npcMood: 'shocked',
              npcReply: 'うっ…バレた？ごめん、実は二度寝して遅刻した…',
              feedback: 'Bullseye! 〜の話でごまかす captures deflecting blame by changing the subject.'
            },
            {
              key: 'B',
              jp: 'ちょっと、パンケーキの話で渋滞しないで！',
              correct: false,
              triedSub: 'Tried · Pancakes cannot traffic-jam!',
              npcMood: 'unimpressed',
              npcReply: 'パンケーキで渋滞…？ごめん、ツッコミきれないわ。',
              feedback: '渋滞 is strictly traffic/congestion. Deflecting or covering up is ごまかす!'
            },
            {
              key: 'C',
              jp: 'ちょっと、パンケーキに間に合わないで！',
              correct: false,
              triedSub: 'Tried · Tells him not to be on time for pancakes',
              npcMood: 'unimpressed',
              npcReply: 'えっ、パンケーキ食べちゃダメなの…？',
              feedback: 'Use ごまかさないで when someone tries to dodge accountability!'
            }
          ]
        },
        {
          id: 'late-4',
          title: 'Boss Hates Excuses',
          hud: 'OFFICE: KEN  |  GOAL: WARN HIM AGAINST FLIMSY EXCUSES',
          character: 'ken',
          incoming: '部長に「時計が壊れてた」って言おうかな…どう思う？',
          promptHeading: 'Warn Ken cleanly',
          promptContext: 'Boss Tanaka gets twice as angry when people make flimsy excuses.',
          choices: [
            {
              key: 'A',
              jp: '下手な言い訳はしないで、素直に謝ったほうがいいよ',
              correct: true,
              sub: '下手な言い訳 = a lame/clumsy excuse',
              npcMood: 'happy',
              npcReply: 'たしかに…変な言い訳したら余計に怒られるよな。正直に謝るよ。',
              feedback: '下手な言い訳をする (make a flimsy excuse) sounds completely native!'
            },
            {
              key: 'B',
              jp: '下手な渋滞はしないで、素直に謝ったほうがいいよ',
              correct: false,
              triedSub: 'Tried · Humans do not "do a clumsy traffic jam"',
              npcMood: 'unimpressed',
              npcReply: '俺は道路じゃないんだけど…「言い訳」って言いたかった？',
              feedback: 'The word for verbal excuse is 言い訳 (いいわけ)!'
            },
            {
              key: 'C',
              jp: 'もっと寝坊して、素直に謝ったほうがいいよ',
              correct: false,
              triedSub: 'Tried · Advises him to oversleep MORE!',
              npcMood: 'shocked',
              npcReply: 'これ以上寝坊したらクビになるわ！！',
              feedback: '寝坊する is oversleeping—you meant 下手な言い訳はしないで!'
            }
          ]
        }
      ],
      [
        {
          id: 'late-b1',
          title: 'Highway Bus Stuck',
          hud: 'LINE CHAT: CLIENT  |  GOAL: EXPLAIN HIGHWAY DELAY POLITELY',
          character: 'client',
          incoming: 'お時間ですが、今どちらでしょうか？何かトラブルですか？',
          promptHeading: 'Explain the highway delay',
          promptContext: 'An accident caused heavy highway congestion, delaying you by 10 minutes.',
          choices: [
            {
              key: 'A',
              jp: '申し訳ありません、高速道路の渋滞に巻き込まれまして…',
              correct: true,
              sub: '渋滞に巻き込まれる = get caught in a traffic jam',
              npcMood: 'happy',
              npcReply: 'なるほど、事故渋滞ですか。では15分ほど後ろ倒しにしましょう。',
              feedback: '渋滞に巻き込まれる is the gold-standard natural collocation for traffic delays!'
            },
            {
              key: 'B',
              jp: '申し訳ありません、高速道路で寝坊しまして…',
              correct: false,
              triedSub: 'Tried · Says you overslept on the highway!',
              npcMood: 'shocked',
              npcReply: 'えっ、高速道路の上で寝てたんですか？！危険すぎますよ！',
              feedback: '寝坊 on a highway sounds terrifying—traffic congestion is 渋滞!'
            },
            {
              key: 'C',
              jp: '申し訳ありません、10分ほどごまかしまして…',
              correct: false,
              triedSub: 'Tried · Confesses to defrauding/fudging 10 minutes!',
              npcMood: 'unimpressed',
              npcReply: '「ごまかした」って正直に言われても困るんですが…！',
              feedback: 'Never tell a client ごまかしました! Use 渋滞 for traffic.'
            }
          ]
        }
      ]
    ]
  },

  {
    id: 'n3-u2',
    level: 'N3',
    unitNum: 2,
    badge: 'chat',
    title: 'Social Subtext & Reading the Room',
    summary: 'Clear up why you turned down an invitation.',
    heroBlurb:
      'Learn 6 social-nuance words first, separate 〜わけじゃない ("it\'s not that...") from 〜わけだ ("no wonder!"), then navigate 2 tricky chats.',
    vocabRowDetail: '嫌い · 誤解 · 断る · 出張 · 家賃 · 納得する — 6 words',
    grammarRowDetail: '〜わけじゃない vs 〜わけだ — Softening assumptions vs. "Aha, no wonder!"',
    practiceRowDetail: '2 Chat Scenes — Turning down drinks softly & Cheap apartment catch',
    artKey: 'crossroads-chat',
    teachVocab: {
      heroTitle: 'Unit 2 · Step 1: Subtext Words',
      breadcrumb: 'JLPT N3 Roadmap › Unit 2 › Step 1 of 3: 6 Words',
      leadHtml: '6 everyday N3 words for clearing up misunderstandings.',
      bodyHtml:
        'When you have to <strong>turn down</strong> an invite (断る), friends may have a <strong>misunderstanding</strong> (誤解) that you <strong>dislike</strong> them (嫌い). Or when you hear about a <strong>business trip</strong> (出張) or low <strong>rent</strong> (家賃), everything clicks and you <strong>are convinced</strong> (納得する).',
      vocabItems: [
        { chunk: '嫌い', reading: 'きらい', gloss: 'dislike (な-adjective: 嫌いなわけじゃない)' },
        { chunk: '誤解する', reading: 'ごかいする', gloss: 'misunderstand / get the wrong idea' },
        { chunk: '断る', reading: 'ことわる', gloss: 'turn down / decline an invite' },
        { chunk: '出張', reading: 'しゅっちょう', gloss: 'business trip' },
        { chunk: '家賃', reading: 'やちん', gloss: 'monthly apartment rent' },
        { chunk: '納得する', reading: 'なっとくする', gloss: 'be convinced / "that makes sense!"' }
      ],
      compareA: {
        switchLabel: 'A: 誤解しないで',
        head: '誤解しないで！',
        speak: '違うよ、誤解しないで',
        note: "Don't get the wrong idea",
        character: 'mika',
        mood: 'expectant',
        bubbleHtml: '<strong>断った</strong>けど、嫌いになったとか<strong>誤解</strong>しないでね！',
        reactionTag: 'Protects friendships'
      },
      compareB: {
        switchLabel: 'B: 納得した！',
        head: '納得した！',
        speak: 'なるほど、それで納得したよ',
        note: '"Aha, now it makes sense!"',
        character: 'ken',
        mood: 'happy',
        bubbleHtml: '駅徒歩3分で<strong>家賃</strong>4万円の理由、聞いて<strong>納得した</strong>よ！',
        reactionTag: 'Mystery solved'
      }
    },
    teachGrammar: {
      heroTitle: '〜わけじゃない VS 〜わけだ',
      breadcrumb: 'JLPT N3 Roadmap › Unit 2 › Step 2 of 3: Grammar',
      leadHtml: 'Clarify a misunderstanding vs. <em>"Aha, no wonder!"</em>',
      bodyHtml:
        'Keep two instincts separate: <strong>〜わけじゃない</strong> softens a wrong assumption (<em>"It\'s not that I dislike it..."</em>), while <strong>〜わけだ</strong> clicks clues together (<em>"Aha, so THAT\'S why!"</em>).',
      snaps: [
        { jp: '嫌いなわけじゃない', speak: '嫌いなわけじゃないんだけど', en: "(it's not that I dislike it...)" },
        { jp: '怒っているわけじゃない', speak: '別に怒っているわけじゃないよ', en: "(it's not like I'm mad)" },
        { jp: 'だから安いわけだ！', speak: 'なるほど、だから安いわけだ', en: '(aha, no wonder it is cheap!)' }
      ],
      compareA: {
        switchLabel: 'A: 来ないわけじゃない',
        head: '来ないわけじゃない',
        speak: '田中さん、来ないわけじゃないよ',
        note: 'Might still come!',
        character: 'ken',
        mood: 'expectant',
        bubbleHtml: '遅れるけど、<strong>来ないわけじゃない</strong>から席は残しておいて！',
        reactionTag: 'Partial denial = keep seat'
      },
      compareB: {
        switchLabel: 'B: 来ないわけだ',
        head: '来ないわけだ',
        speak: 'なるほど、だから来ないわけだ',
        note: "No wonder he isn't coming!",
        character: 'ken',
        mood: 'happy',
        bubbleHtml: '今日<strong>出張</strong>なの？道理で<strong>来ないわけだ</strong>！納得したよ。',
        reactionTag: 'Conclusion = definitely absent'
      }
    },
    pools: [
      [
        {
          id: 'wake-1',
          title: 'Turning Down Drinks Softly',
          hud: 'IZAKAYA INVITE: MIKA  |  GOAL: DECLINE WITHOUT HURTING FEELINGS',
          character: 'mika',
          incoming: '今日も飲み会断るの？もしかして、私たちと飲むのが嫌いになった…？',
          promptHeading: 'Clear up the misunderstanding',
          promptContext: 'You love hanging out with them—you just have an early exam tomorrow.',
          choices: [
            {
              key: 'A',
              jp: '誤解しないで！みんなが嫌いなわけじゃないんだ、明日試験で…',
              correct: true,
              sub: '〜わけじゃない gently corrects her wrong assumption',
              npcMood: 'happy',
              npcReply: 'なんだ、そういうことか！安心したー！じゃあ試験終わったら行こうね！',
              feedback: '嫌いなわけじゃない is the #1 real-life cushion in Japanese relationships!'
            },
            {
              key: 'B',
              jp: 'なるほど、みんなが嫌いなわけだね！',
              correct: false,
              triedSub: 'Tried · Agrees "Aha, no wonder I hate all of you!!"',
              npcMood: 'shocked',
              npcReply: 'えっ？！今さらっと「嫌い」って認めたよね？！ひどい！！',
              feedback: '〜わけだ confirms the statement as a logical truth—accidentally roasting your friends!'
            },
            {
              key: 'C',
              jp: '試験があるわけがないよ',
              correct: false,
              sub: 'Confusable twin: 〜わけがない',
              triedSub: 'Tried · Says "There is zero chance I have an exam"',
              npcMood: 'unimpressed',
              npcReply: '試験もないのに断るの？！じゃあやっぱり来たくないんじゃん…',
              feedback: '〜わけがない means "impossible"—destroying your own real reason!'
            }
          ]
        },
        {
          id: 'wake-2',
          title: 'Suspiciously Cheap Apartment',
          hud: 'APARTMENT TOUR: AGENT  |  GOAL: REACT WHEN YOU HEAR THE CATCH',
          character: 'clerk',
          incoming: '駅徒歩3分で家賃4万円なんですが…実はエレベーターなしの5階なんです。',
          promptHeading: 'Connect the dots naturally',
          promptContext: 'Now it totally makes sense why a prime location has such low rent.',
          choices: [
            {
              key: 'A',
              jp: 'なるほど、だから家賃がこんなに安いわけですね！納得しました',
              correct: true,
              sub: 'だから〜わけだ = "Aha, no wonder X!"',
              npcMood: 'happy',
              npcReply: 'そうなんです！足腰に自信がある方にはすごく人気なんですよ。',
              feedback: 'だから〜わけだ expresses that satisfying click when a mystery makes sense!'
            },
            {
              key: 'B',
              jp: 'なるほど、家賃が安いわけじゃないんですね！',
              correct: false,
              triedSub: 'Tried · Claims 40,000 yen near the station is NOT cheap',
              npcMood: 'unimpressed',
              npcReply: 'えっ、駅近4万円でも高いですか…？これ以上はちょっと…',
              feedback: '安いわけじゃない denies that it is cheap—use 安いわけだ for "no wonder it\'s cheap!"'
            },
            {
              key: 'C',
              jp: 'エレベーターがないわけがありません！',
              correct: false,
              triedSub: 'Tried · Calls the real-estate agent a liar to his face!',
              npcMood: 'shocked',
              npcReply: 'いや、目の前の建物見てください！本当に階段しかないんですって！',
              feedback: '〜わけがない means "that\'s impossible!"—use 〜わけですね to show understanding.'
            }
          ]
        }
      ]
    ]
  },

  // ========================================================================
  // JLPT N2 ROADMAP
  // ========================================================================
  {
    id: 'n2-u1',
    level: 'N2',
    unitNum: 1,
    badge: 'book',
    title: 'Polite Refusals & Risk Warnings',
    summary: 'Decline a steep discount and explain the risk.',
    heroBlurb:
      'Learn 6 N2 business & risk words first, master the razor-thin line between 〜かねる and 〜かねない, then survive client & newsroom chats.',
    vocabRowDetail: '承諾する · 予算 · 半額 · 信用 · 失う · 訴訟 — 6 words',
    grammarRowDetail: '〜かねる vs 〜かねない — Polite "unable to" vs. "Danger it might happen!"',
    practiceRowDetail: '2 Chat Scenes — Half-price client demand & Unverified scoop risk',
    artKey: 'bow-shield',
    teachVocab: {
      heroTitle: 'Unit 1 · Step 1: Business Risk Words',
      breadcrumb: 'JLPT N2 Roadmap › Unit 1 › Step 1 of 3: 6 Words',
      leadHtml: '6 N2 words you need before replying to tough client emails.',
      bodyHtml:
        'A client cites tight <strong>budget</strong> (予算) and asks for <strong>half price</strong> (半額) hoping you will <strong>accept</strong> (承諾する); meanwhile, careless mistakes can <strong>lose</strong> (失う) <strong>trust</strong> (信用) and trigger a <strong>lawsuit</strong> (訴訟).',
      vocabItems: [
        { chunk: '承諾する', reading: 'しょうだくする', gloss: 'accept / consent formally' },
        { chunk: '予算', reading: 'よさん', gloss: 'budget (予算の都合上 = due to budget)' },
        { chunk: '半額', reading: 'はんがく', gloss: 'half price (半 half + 額 amount)' },
        { chunk: '信用', reading: 'しんよう', gloss: 'trust / credibility (信用を失う)' },
        { chunk: '失う', reading: 'うしなう', gloss: 'lose (trust, opportunity, reputation)' },
        { chunk: '訴訟', reading: 'そしょう', gloss: 'lawsuit / legal action' }
      ],
      compareA: {
        switchLabel: 'A: 承諾する (Accept)',
        head: '条件を承諾する',
        speak: 'ご提案の条件を承諾いたします',
        note: 'Formally agree to terms',
        character: 'client',
        mood: 'happy',
        bubbleHtml: 'ありがとうございます！条件をご<strong>承諾</strong>いただけて助かります！',
        reactionTag: 'Binding yes'
      },
      compareB: {
        switchLabel: 'B: 信用を失う (Lose trust)',
        head: '信用を失う',
        speak: '一瞬で会社の信用を失うぞ',
        note: 'Destroy credibility',
        character: 'editor',
        mood: 'shocked',
        bubbleHtml: '誤報を出したら、読者の<strong>信用を失う</strong>どころか<strong>訴訟</strong>になるぞ！',
        reactionTag: 'High-stakes consequence'
      }
    },
    teachGrammar: {
      heroTitle: '〜かねる VS 〜かねない',
      breadcrumb: 'JLPT N2 Roadmap › Unit 1 › Step 2 of 3: Grammar',
      leadHtml: 'One extra <em>ない</em> flips "We cannot accept" into a bizarre warning.',
      bodyHtml:
        '<strong>Verb stem + かねる</strong> means <em>"we politely find ourselves unable to"</em>, whereas <strong>Verb stem + かねない</strong> warns <em>"there is a real danger X might happen!"</em>',
      snaps: [
        { jp: '承諾する → 承諾しかねます', speak: 'その条件では承諾しかねます', en: '(we cannot accept)' },
        { jp: '答える → お答えしかねます', speak: '個人情報はお答えしかねます', en: '(unable to answer)' },
        { jp: '失う → 信用を失いかねない', speak: '会社の信用を失いかねない', en: '(risk losing trust!)' }
      ],
      compareA: {
        switchLabel: 'A: 承諾しかねます',
        head: '承諾しかねます',
        speak: 'その条件では承諾しかねます',
        note: 'Polite corporate "No"',
        character: 'client',
        mood: 'expectant',
        bubbleHtml: '承知いたしました。では別の<strong>予算</strong>案を再検討いたします。',
        reactionTag: 'Clean professional refusal'
      },
      compareB: {
        switchLabel: 'B: 承諾しかねません',
        head: '承諾しかねません',
        speak: 'その条件では承諾しかねません',
        note: 'Weird: "Risk we might accept?!"',
        character: 'client',
        mood: 'shocked',
        bubbleHtml: 'えっ、「うっかり<strong>承諾</strong>しちゃう恐れがある」って意味ですか？！',
        reactionTag: 'Confuses the client!'
      }
    },
    pools: [
      [
        {
          id: 'kaneru-1',
          title: 'Impossible Half-Price Demand',
          hud: 'CLIENT EMAIL: SATO  |  GOAL: DECLINE POLITELY WITHOUT AGREEING',
          character: 'client',
          incoming: '予算の都合上、今回の開発費を半額にしていただけないでしょうか？',
          promptHeading: 'Draft your reply to Client Sato',
          promptContext: 'Half price is impossible. Decline professionally without offending them.',
          choices: [
            {
              key: 'A',
              jp: '誠に恐れ入りますが、その条件では承諾しかねます',
              correct: true,
              sub: '〜かねます = polite business "unable to"',
              npcMood: 'expectant',
              npcReply: '無理を言ってすみません。ではスコープを絞って再相談させてください。',
              feedback: 'Crisp N2 business Japanese! 承諾しかねます says "no" firmly without harshness.'
            },
            {
              key: 'B',
              jp: '誠に恐れ入りますが、その条件では承諾しかねません',
              correct: false,
              triedSub: 'Tried · Says "Warning: we might accidentally accept!!"',
              npcMood: 'shocked',
              npcReply: 'えっ、半額を承諾しちゃうかもしれないんですか？！じゃあラッキーですけど…？',
              feedback: 'Classic N2 trap! 〜かねません means "might dangerously happen"—the exact opposite of refusing!'
            },
            {
              key: 'C',
              jp: '誠に恐れ入りますが、承諾せざるを得ません',
              correct: false,
              sub: 'Confusable twin: 〜ざるを得ない',
              triedSub: 'Tried · You just AGREED to cut your fee in half!',
              npcMood: 'happy',
              npcReply: 'おお、半額で引き受けていただけるんですね！すぐ契約書を送ります！',
              feedback: 'Disaster! 承諾せざるを得ません means "we have no choice but to accept"—your boss will faint!'
            }
          ]
        },
        {
          id: 'kaneru-2',
          title: 'Leaking Unverified Rumors',
          hud: 'NEWSROOM SLACK: EDITOR  |  GOAL: WARN OF LAWSUIT RISK',
          character: 'editor',
          incoming: '裏付けはまだ取れてないけど、このスクープ今夜出しちゃおうか？',
          promptHeading: 'Stop your editor from publishing',
          promptContext: 'Publishing without proof could destroy credibility and trigger a lawsuit.',
          choices: [
            {
              key: 'A',
              jp: '待ってください！間違っていたら信用を失いかねません',
              correct: true,
              sub: '〜かねない warns of a serious negative risk',
              npcMood: 'expectant',
              npcReply: 'たしかに…訴訟問題にも発展しかねないな。明日まで裏を取ろう。',
              feedback: 'Nailed it! 失いかねません warns of a dangerous outcome that could easily happen.'
            },
            {
              key: 'B',
              jp: '待ってください！間違っていたら信用を失いかねます',
              correct: false,
              triedSub: 'Tried · Says "We politely decline to lose our credibility"',
              npcMood: 'unimpressed',
              npcReply: '「信用を失いかねます」ってどんな敬語だよ…「失いかねません」だろ？',
              feedback: '〜かねます is for politely refusing a request; warning of danger requires 〜かねない!'
            },
            {
              key: 'C',
              jp: '間違っていたら信用を失うわけがありません',
              correct: false,
              triedSub: 'Tried · Claims false reporting has zero risk of losing trust!',
              npcMood: 'shocked',
              npcReply: '誤報を出して信用を失わないわけないだろ！正気か？！',
              feedback: '〜わけがありません means "impossible"—use 失いかねません to warn of the risk!'
            }
          ]
        }
      ]
    ]
  },

  {
    id: 'n2-u2',
    level: 'N2',
    unitNum: 2,
    badge: 'chat',
    title: 'Negotiations & Deadlocks',
    summary: 'Offer a compromise when negotiations stall.',
    heroBlurb:
      'Learn 6 core N2 deal-making words as one tense negotiation, pair them with 〜ざるを得ない, and resolve 2 boardroom crises.',
    vocabRowDetail: '交渉する · 条件 · 譲る · 妥協案 · 合意 · 白紙に戻る — 6 words',
    grammarRowDetail: '妥協案を出す vs 白紙に戻る — Middle-ground offer vs. Back to square one',
    practiceRowDetail: '2 Chat Scenes — Deadlocked contract & Overnight merger collapse',
    artKey: 'deal-table',
    teachVocab: {
      heroTitle: 'Unit 2 · Step 1: Negotiation Words',
      breadcrumb: 'JLPT N2 Roadmap › Unit 2 › Step 1 of 3: 6 Words',
      leadHtml: '6 high-frequency N2 words taught as <em>one tense negotiation</em>.',
      bodyHtml:
        'Follow the arc of any deal: open <strong>negotiations</strong> (交渉), debate <strong>terms</strong> (条件), decide whether to <strong>concede</strong> (譲る) or offer a <strong>compromise</strong> (妥協案)—leading either to <strong>agreement</strong> (合意) or getting <strong>scrapped back to zero</strong> (白紙に戻る).',
      vocabItems: [
        { chunk: '交渉する', reading: 'こうしょうする', gloss: 'negotiate (価格を交渉する)' },
        { chunk: '条件', reading: 'じょうけん', gloss: 'terms / conditions (条件を飲む)' },
        { chunk: '譲る', reading: 'ゆずる', gloss: 'concede / yield (一歩も譲らない)' },
        { chunk: '妥協案', reading: 'だきょうあん', gloss: 'compromise plan (妥協案を出す)' },
        { chunk: '合意に達する', reading: 'ごういにたっする', gloss: 'reach mutual agreement' },
        { chunk: '白紙に戻る', reading: 'はくしにもどる', gloss: 'be scrapped / back to square one' }
      ],
      compareA: {
        switchLabel: 'A: 合意に達する',
        head: '合意に達した',
        speak: 'ようやく合意に達しました',
        note: 'Deal signed!',
        character: 'boss',
        mood: 'happy',
        bubbleHtml: '双方納得のうえで<strong>合意に達した</strong>ぞ。お疲れさま！',
        reactionTag: 'Successful deal'
      },
      compareB: {
        switchLabel: 'B: 白紙に戻る',
        head: '白紙に戻った',
        speak: '契約が白紙に戻ってしまった',
        note: 'Scrapped back to zero!',
        character: 'boss',
        mood: 'shocked',
        bubbleHtml: '相手が怒って、半年かけた計画がすべて<strong>白紙に戻った</strong>…！',
        reactionTag: 'Back to blank paper'
      }
    },
    teachGrammar: {
      heroTitle: '〜ざるを得ない VS 〜に越したことはない',
      breadcrumb: 'JLPT N2 Roadmap › Unit 2 › Step 2 of 3: Grammar',
      leadHtml: 'Reluctant necessity vs. common-sense best practice.',
      bodyHtml:
        'In tough negotiations, <strong>〜ざるを得ない</strong> means <em>"we have no choice but to concede"</em>, while <strong>〜に越したことはない</strong> means <em>"it is obviously best/safest to..."</em>',
      snaps: [
        { jp: '譲る → 少し譲らざるを得ない', speak: 'ここは少し譲らざるを得ない', en: '(no choice but to concede a bit)' },
        { jp: '出す → 妥協案を出さざるを得ない', speak: '妥協案を出さざるを得ない', en: '(forced to offer a compromise)' },
        { jp: '早い → 合意は早いに越したことはない', speak: '合意は早いに越したことはない', en: '(the sooner we agree, the better)' }
      ],
      compareA: {
        switchLabel: 'A: 譲らざるを得ない',
        head: '譲らざるを得ない',
        speak: '今回は条件を譲らざるを得ない',
        note: 'Forced to concede',
        character: 'boss',
        mood: 'unimpressed',
        bubbleHtml: '契約を<strong>白紙</strong>にしないためには、ここを<strong>譲らざるを得ない</strong>な…',
        reactionTag: 'Reluctant concession'
      },
      compareB: {
        switchLabel: 'B: 慎重に越したことはない',
        head: '慎重に越したことはない',
        speak: '交渉は慎重に越したことはない',
        note: 'Can never be too careful',
        character: 'boss',
        mood: 'expectant',
        bubbleHtml: '大きな契約だから、<strong>条件</strong>確認は慎重である<strong>に越したことはない</strong>よ。',
        reactionTag: 'Prudent advice'
      }
    },
    pools: [
      [
        {
          id: 'deal-1',
          title: 'Deadlocked Contract',
          hud: 'BOARDROOM: BOSS TANAKA  |  GOAL: PROPOSE MIDDLE GROUND',
          character: 'boss',
          incoming: '先方もこちらも一歩も譲らないままだ…このままだと決裂するぞ。どうする？',
          promptHeading: 'Break the deadlock',
          promptContext: 'Suggest putting forward a middle-ground compromise proposal.',
          choices: [
            {
              key: 'A',
              jp: '納期を少し延ばす妥協案を出してみませんか？',
              correct: true,
              sub: '妥協案を出す = propose a compromise plan',
              npcMood: 'happy',
              npcReply: 'いい案だね。それなら先方も条件を飲んでくれるかもしれない。',
              feedback: '妥協案を出す is a staple N2 workplace expression!'
            },
            {
              key: 'B',
              jp: '納期を少し延ばす白紙を出してみませんか？',
              correct: false,
              triedSub: 'Tried · Suggests handing the client a literal blank sheet of paper!',
              npcMood: 'unimpressed',
              npcReply: '真っ白な紙を渡してどうするんだ…！「妥協案」だろ？',
              feedback: '白紙 means blank slate (白紙に戻る = scrapped); a compromise plan is 妥協案!'
            },
            {
              key: 'C',
              jp: 'もう合意に達してみませんか？',
              correct: false,
              triedSub: 'Tried · You cannot unilaterally "reach mutual agreement" alone!',
              npcMood: 'unimpressed',
              npcReply: '相手が首を縦に振ってないのにどうやって合意するんだよ！',
              feedback: 'First propose a 妥協案 so both sides can reach 合意!'
            }
          ]
        },
        {
          id: 'deal-2',
          title: 'Merger Collapses Overnight',
          hud: 'MORNING BRIEFING: EDITOR  |  GOAL: SUMMARIZE COLLAPSED MERGER',
          character: 'editor',
          incoming: 'えっ、A社とB社の合併交渉、昨日まで順調だったのにどうなったの？！',
          promptHeading: 'Report what happened',
          promptContext: 'Talks broke down over CEO seats and the entire merger was scrapped.',
          choices: [
            {
              key: 'A',
              jp: 'トップ人事で対立して、計画が完全に白紙に戻ったそうです',
              correct: true,
              sub: '計画が白紙に戻る = plan goes back to square one',
              npcMood: 'shocked',
              npcReply: 'なんと、白紙撤回か！すぐ一面記事を差し替えよう！',
              feedback: '計画が白紙に戻る appears constantly in JLPT N2/N1 news and business Japanese!'
            },
            {
              key: 'B',
              jp: 'トップ人事で対立して、完全に合意に達したそうです',
              correct: false,
              triedSub: 'Tried · Says clashing fiercely made them happily agree!',
              npcMood: 'unimpressed',
              npcReply: '対立したのに合意したの？！どっちだよ！',
              feedback: '合意に達する is reaching agreement; collapsing to zero is 白紙に戻る!'
            },
            {
              key: 'C',
              jp: '計画が完全に譲ったそうです',
              correct: false,
              triedSub: 'Tried · Plans do not yield—people yield (譲る)',
              npcMood: 'unimpressed',
              npcReply: '「計画が譲った」は日本語としておかしいぞ…「白紙に戻った」かな？',
              feedback: 'People concede (譲る), while plans get scrapped (白紙に戻る).'
            }
          ]
        }
      ]
    ]
  },

  // ========================================================================
  // JLPT N1 ROADMAP
  // ========================================================================
  {
    id: 'n1-u1',
    level: 'N1',
    unitNum: 1,
    badge: 'book',
    title: 'Crisis Decisions & Hedged Statements',
    summary: 'Explain what funding cuts mean for a project.',
    heroBlurb:
      'Learn 6 N1 crisis & strategy words first, master 〜を余儀なくされる vs 〜とは限らない, then handle 2 executive briefing scenes.',
    vocabRowDetail: '凍結 · 撤退 · 資金難 · 中止 · 最優先 · 再開 — 6 words',
    grammarRowDetail: '〜を余儀なくされる vs 〜とは限らない — Forced into vs. Not guaranteed',
    practiceRowDetail: '2 Chat Scenes — Leaked rival memo & Typhoon cancellation release',
    artKey: 'press-mics',
    teachVocab: {
      heroTitle: 'Unit 1 · Step 1: Crisis Strategy Words',
      breadcrumb: 'JLPT N1 Roadmap › Unit 1 › Step 1 of 3: 6 Words',
      leadHtml: '6 N1 executive & news words connected as <em>one crisis</em>.',
      bodyHtml:
        'Hit by <strong>funding shortages</strong> (資金難) or a typhoon putting safety as <strong>top priority</strong> (最優先), a firm may <strong>cancel</strong> an event (中止) or <strong>freeze</strong> a project (凍結)—yet stop short of full market <strong>withdrawal</strong> (撤退) so it can <strong>resume</strong> later (再開).',
      vocabItems: [
        { chunk: '凍結する', reading: 'とうけつする', gloss: 'freeze / suspend (計画の凍結)' },
        { chunk: '撤退する', reading: 'てったいする', gloss: 'withdraw / pull out of a market' },
        { chunk: '資金難', reading: 'しきんなん', gloss: 'funding shortage / financial crunch' },
        { chunk: '中止', reading: 'ちゅうし', gloss: 'cancellation (開催の中止)' },
        { chunk: '最優先', reading: 'さいゆうせん', gloss: 'top priority (安全を最優先する)' },
        { chunk: '再開する', reading: 'さいかいする', gloss: 'resume / reopen after pause' }
      ],
      compareA: {
        switchLabel: 'A: 計画の凍結 (Freeze)',
        head: '計画の凍結',
        speak: '一時的に計画を凍結する',
        note: 'Paused on ice (can resume)',
        character: 'boss',
        mood: 'expectant',
        bubbleHtml: '<strong>資金難</strong>のため一時<strong>凍結</strong>するが、来期には<strong>再開</strong>したい。',
        reactionTag: 'Temporary suspension'
      },
      compareB: {
        switchLabel: 'B: 完全撤退 (Exit)',
        head: '市場から撤退',
        speak: 'その市場から完全に撤退する',
        note: 'Pulling out for good',
        character: 'boss',
        mood: 'shocked',
        bubbleHtml: '赤字が続き、ついに海外事業からの完全<strong>撤退</strong>が決まった。',
        reactionTag: 'Permanent exit'
      }
    },
    teachGrammar: {
      heroTitle: '〜を余儀なくされる VS 〜とは限らない',
      breadcrumb: 'JLPT N1 Roadmap › Unit 1 › Step 2 of 3: Grammar',
      leadHtml: 'Read high-stakes N1 statements without jumping to false conclusions.',
      bodyHtml:
        '<strong>Noun + を余儀なくされる</strong> means an organization was <em>reluctantly forced into</em> a painful move by outside circumstances. Pairing it with <strong>〜とは限らない</strong> (<em>"does not necessarily mean..."</em>) is a classic N1 reading & strategy test.',
      snaps: [
        { jp: '計画の凍結を余儀なくされた', speak: '計画の凍結を余儀なくされた', en: '(was forced to freeze the plan)' },
        { jp: '撤退を余儀なくされる', speak: '市場からの撤退を余儀なくされる', en: '(forced to pull out)' },
        { jp: '撤退するとは限らない', speak: '完全に撤退するとは限らない', en: '(does not necessarily mean pulling out)' }
      ],
      compareA: {
        switchLabel: 'A: 凍結を余儀なくされた',
        head: '凍結を余儀なくされた',
        speak: '計画の凍結を余儀なくされた',
        note: 'Reluctantly forced to freeze',
        character: 'editor',
        mood: 'shocked',
        bubbleHtml: '<strong>資金難</strong>で、やりたかった計画の<strong>凍結を余儀なくされた</strong>んだ。',
        reactionTag: 'No choice due to crisis'
      },
      compareB: {
        switchLabel: 'B: 撤退するとは限らない',
        head: '撤退するとは限らない',
        speak: 'このまま撤退するとは限らない',
        note: 'Might still come back!',
        character: 'editor',
        mood: 'expectant',
        bubbleHtml: '一時凍結したとはいえ、完全に<strong>撤退するとは限らない</strong>ぞ。',
        reactionTag: 'Do not jump to 100%!'
      }
    },
    pools: [
      [
        {
          id: 'n1-yogi-1',
          title: 'Leaked Rival Memo',
          hud: 'STRATEGY DESK: BOSS  |  GOAL: INTERPRET THE LEAK ACCURATELY',
          character: 'boss',
          incoming: 'ライバル社の内部文書に「開発の凍結を余儀なくされたとはいえ、撤退するとは限らない」とある。もう勝ったも同然だな？',
          promptHeading: 'Advise your CEO accurately',
          promptContext: 'Do not let the CEO misread 〜とはいえ + 〜とは限らない.',
          choices: [
            {
              key: 'A',
              jp: '油断は禁物です。一時凍結はしても、完全撤退したわけではありません',
              correct: true,
              sub: 'Accurately catches both 余儀なくされた and とは限らない',
              npcMood: 'happy',
              npcReply: 'なるほど、資金が戻れば再開する可能性があるということか。冷静な分析だ。',
              feedback: 'Sharp N1 reading! They were forced to pause (凍結), NOT guaranteed to exit forever (撤退するとは限らない).'
            },
            {
              key: 'B',
              jp: 'はい！先方は自ら喜んで完全撤退を決めたようですね',
              correct: false,
              triedSub: 'Tried · Misreads BOTH grammar points completely!',
              npcMood: 'shocked',
              npcReply: 'おい、本当に文書を読んだのか？！3ヶ月後にライバル社が再開して大損したぞ！',
              feedback: '余儀なくされた = reluctant/forced (never gladly!), and とは限らない = NOT guaranteed to withdraw!'
            },
            {
              key: 'C',
              jp: '先方は開発を凍結しないとも限りませんね',
              correct: false,
              triedSub: 'Tried · Contradicts the memo (it IS already frozen)',
              npcMood: 'unimpressed',
              npcReply: 'いや、「凍結を余儀なくされた」ってもう書いてあるじゃないか…',
              feedback: 'The freeze already happened—what remains uncertain is permanent withdrawal (撤退).'
            }
          ]
        },
        {
          id: 'n1-yogi-2',
          title: 'Typhoon Event Cancellation',
          hud: 'PR STATEMENT: EDITOR  |  GOAL: WRITE OFFICIAL ANNOUNCEMENT',
          character: 'editor',
          incoming: '大型台風で野外フェスを泣く泣く中止にする。主催者として格調高い一文にしてくれ！',
          promptHeading: 'Pick the N1 press-release line',
          promptContext: 'Express that safety concerns left organizers no choice but to cancel.',
          choices: [
            {
              key: 'A',
              jp: '安全を最優先し、開催の中止を余儀なくされました',
              correct: true,
              sub: '中止を余儀なくされる = forced into cancellation by circumstances',
              npcMood: 'happy',
              npcReply: '完璧だ。無念さと不可抗力のニュアンスがしっかり伝わるね。',
              feedback: '中止を余儀なくされました is authentic N1 press/news prose!'
            },
            {
              key: 'B',
              jp: '安全を最優先し、開催を中止するとは限りません',
              correct: false,
              triedSub: 'Tried · Tells fans the festival might STILL happen in a typhoon!',
              npcMood: 'shocked',
              npcReply: 'ちょっと待て！これじゃ台風の中でお客さんが会場に来ちゃうだろ！！',
              feedback: '中止するとは限りません means "we won\'t necessarily cancel"—causing chaos at the venue!'
            },
            {
              key: 'C',
              jp: '安全を最優先し、開催の中止しかねます',
              correct: false,
              sub: 'Confusable twin: 〜かねます',
              triedSub: 'Tried · Means "we refuse to cancel"!',
              npcMood: 'unimpressed',
              npcReply: '「中止しかねます」だと「中止できません＝強行します」って意味になるぞ！',
              feedback: '中止しかねます refuses to cancel! Forced into cancelling is 中止を余儀なくされました.'
            }
          ]
        }
      ]
    ]
  },

  {
    id: 'n1-u2',
    level: 'N1',
    unitNum: 2,
    badge: 'chat',
    title: 'Corporate Scandals & Press Conferences',
    summary: 'Discuss a scandal and a possible resignation.',
    heroBlurb:
      'Master 6 tough N1 kanji compounds as the 6 stages of one scandal, pair them with 〜とはいえ vs 〜ないとも限らない, and write investigative headlines.',
    vocabRowDetail: '不祥事 · 隠蔽する · 発覚する · 釈明する · 責任逃れ · 辞任する — 6 words',
    grammarRowDetail: '隠蔽が発覚 vs 〜ないとも限らない — Exposure & slim-possibility warnings',
    practiceRowDetail: '2 Chat Scenes — Whistleblower tip & Disastrous press conference',
    artKey: 'scandal-folder',
    teachVocab: {
      heroTitle: 'Unit 2 · Step 1: Scandal Words',
      breadcrumb: 'JLPT N1 Roadmap › Unit 2 › Step 1 of 3: 6 Words',
      leadHtml: 'Master 6 tough N1 kanji words as the <em>6 stages of one scandal</em>.',
      bodyHtml:
        'Memorizing these alphabetically in Anki is painful. As one causal chain, they stick immediately: a <strong>scandal</strong> occurs (不祥事) → executives try a <strong>cover-up</strong> (隠蔽) → it <strong>comes to light</strong> (発覚) → a press <strong>explanation</strong> (釈明) looks like <strong>dodging blame</strong> (責任逃れ) → ending in <strong>resignation</strong> (辞任).',
      vocabItems: [
        { chunk: '不祥事', reading: 'ふしょうじ', gloss: 'scandal / misconduct' },
        { chunk: '隠蔽する', reading: 'いんぺいする', gloss: 'cover up / conceal (隠 hide + 蔽 cover)' },
        { chunk: '発覚する', reading: 'はっかくする', gloss: 'be exposed / come to light' },
        { chunk: '釈明する', reading: 'しゃくめいする', gloss: 'explain / defend publicly in press' },
        { chunk: '責任逃れ', reading: 'せきにんのがれ', gloss: 'dodging responsibility / shifting blame' },
        { chunk: '辞任する', reading: 'じにんする', gloss: 'resign / step down from office' }
      ],
      compareA: {
        switchLabel: 'A: 隠蔽する (Cover up)',
        head: 'データを隠蔽した',
        speak: '不正データを組織的に隠蔽した',
        note: 'Secretly burying evidence',
        character: 'boss',
        mood: 'unimpressed',
        bubbleHtml: '外部に漏れる前に、この報告書は社内で<strong>隠蔽</strong>してしまえ…',
        reactionTag: 'Before exposure'
      },
      compareB: {
        switchLabel: 'B: 発覚する (Exposed!)',
        head: '不正が発覚した',
        speak: '内部告発で不祥事が発覚した',
        note: 'Whistleblower exposes it!',
        character: 'editor',
        mood: 'shocked',
        bubbleHtml: '週刊誌の報道で、10年間のデータ改ざんがついに<strong>発覚した</strong>ぞ！',
        reactionTag: 'Truth comes out!'
      }
    },
    teachGrammar: {
      heroTitle: '〜とはいえ VS 〜ないとも限らない',
      breadcrumb: 'JLPT N1 Roadmap › Unit 2 › Step 2 of 3: Grammar',
      leadHtml: 'Concede a fact while warning of what might still happen next.',
      bodyHtml:
        '<strong>〜とはいえ</strong> means <em>"even granting that X is true, nevertheless..."</em>, while double-negative <strong>〜ないとも限らない</strong> means <em>"we cannot rule out the possibility that X might happen."</em>',
      snaps: [
        { jp: '釈明したとはいえ', speak: '会見で釈明したとはいえ、批判は収まらない', en: '(even though he explained, criticism continues)' },
        { jp: '発覚しないとも限らない', speak: 'さらなる不祥事が発覚しないとも限らない', en: '(more scandals might yet come out)' },
        { jp: '辞任に追い込まれないとも限らない', speak: '社長が辞任に追い込まれないとも限らない', en: '(cannot rule out forced resignation)' }
      ],
      compareA: {
        switchLabel: 'A: 釈明したとはいえ',
        head: '釈明したとはいえ…',
        speak: '社長が釈明したとはいえ、納得できない',
        note: 'Admits X, pivots to "but still"',
        character: 'ken',
        mood: 'unimpressed',
        bubbleHtml: '一応<strong>釈明</strong>した<strong>とはいえ</strong>、ただの<strong>責任逃れ</strong>にしか聞こえなかったね。',
        reactionTag: 'Concessive pivot'
      },
      compareB: {
        switchLabel: 'B: 〜ないとも限らない',
        head: '発覚しないとも限らない',
        speak: '別の隠蔽が発覚しないとも限らない',
        note: 'Cannot rule out more!',
        character: 'editor',
        mood: 'expectant',
        bubbleHtml: '徹底調査すれば、さらに別の<strong>隠蔽</strong>が<strong>発覚しないとも限らない</strong>ぞ。',
        reactionTag: 'Real possibility remains'
      }
    },
    pools: [
      [
        {
          id: 'scan-1',
          title: 'Whistleblower Tip',
          hud: 'INVESTIGATIVE DESK: EDITOR  |  GOAL: NAME WHAT EXECUTIVES DID',
          character: 'editor',
          incoming: '内部告発メールが来たぞ！経営陣は3年前から欠陥を知っていたのに、報告書を書き換えていたらしい！',
          promptHeading: 'Write the headline accurately',
          promptContext: 'Executives deliberately hid defect data for 3 years until it came to light today.',
          choices: [
            {
              key: 'A',
              jp: '組織的なデータ隠蔽がついに発覚！',
              correct: true,
              sub: '隠蔽 (cover-up) + 発覚 (comes to light)',
              npcMood: 'happy',
              npcReply: 'よし、その見出しで行こう！世間が大きく動くぞ。',
              feedback: '隠蔽が発覚する is a quintessential real-world N1 news collocation!'
            },
            {
              key: 'B',
              jp: '組織的なデータ釈明がついに辞任！',
              correct: false,
              triedSub: 'Tried · Scrambles nouns ("data explanation resigned")',
              npcMood: 'unimpressed',
              npcReply: '「データ釈明が辞任」って意味不明だぞ！落ち着いて見出しを書け！',
              feedback: 'Hiding evidence is 隠蔽, and coming to light is 発覚!'
            },
            {
              key: 'C',
              jp: '組織的な責任逃れを隠蔽！',
              correct: false,
              triedSub: 'Tried · Misses that the secret just came OUT today',
              npcMood: 'unimpressed',
              npcReply: 'いや、今日ついに表に出たんだから「発覚」を入れないと！',
              feedback: 'When hidden misconduct comes to light, pair 隠蔽 with 発覚!'
            }
          ]
        },
        {
          id: 'scan-2',
          title: 'Disastrous Press Conference',
          hud: 'PRESS ROOM: REPORTER  |  GOAL: DESCRIBE BLAME-SHIFTING',
          character: 'ken',
          incoming: '今の社長の釈明会見、見た？「部下が勝手にやったことで私は知らなかった」ばっかりだったね…',
          promptHeading: 'Sum up the public reaction',
          promptContext: 'Pushing all blame onto subordinates instead of owning up.',
          choices: [
            {
              key: 'A',
              jp: '釈明したとはいえ完全に責任逃れだね。辞任は避けられないよ',
              correct: true,
              sub: '釈明したとはいえ + 責任逃れ → 辞任',
              npcMood: 'happy',
              npcReply: 'まったくだ。株価も急落してるし、来週には社長辞任だろうね。',
              feedback: 'Look how effortlessly 釈明 → 責任逃れ → 辞任 + 〜とはいえ connect in one story!'
            },
            {
              key: 'B',
              jp: '完全に立派な発覚だね。これじゃ隠蔽は避けられないよ',
              correct: false,
              triedSub: 'Tried · Reverses the timeline completely',
              npcMood: 'unimpressed',
              npcReply: 'もう全国中継されてるのに、今からどうやって隠蔽するんだよ…笑',
              feedback: 'Once they are on live TV blaming staff, that behavior is 責任逃れ leading to 辞任!'
            },
            {
              key: 'C',
              jp: '完全にただの不祥事逃れだね',
              correct: false,
              triedSub: 'Tried · Coined non-existent compound (it is 責任逃れ!)',
              npcMood: 'unimpressed',
              npcReply: '惜しい！「不祥事逃れ」じゃなくて「責任逃れ」ね！',
              feedback: 'The fixed compound is 責任逃れ (せきにんのがれ = dodging responsibility)!'
            }
          ]
        }
      ]
    ]
  }
];

// Home roadmap targets. Entries with a chat ID point to published units.
export const ROADMAP = {
  N5: {
    target: 32,
    points: 85,
    description: 'Everyday survival: cafés, konbini, transit, and polite requests.',
    chapters: [
      {
        title: 'Foundations & Identity', target: 5,
        lessons: [
          { chat: 'n5-u3' },
          { chat: 'n5-u4' },
          { chat: 'n5-u5' },
          { chat: 'n5-u6' },
          { chat: 'n5-u7' },
        ],
      },
      {
        title: 'Places, Time & Existence', target: 6,
        lessons: [
          { chat: 'n5-u8' },
          { chat: 'n5-u9' },
          { chat: 'n5-u10' },
          { chat: 'n5-u11' },
          { chat: 'n5-u12' },
          { chat: 'n5-u13' },
        ],
      },
      {
        title: 'Ordering, Shopping & Requests', target: 6,
        lessons: [
          { chat: 'n5-u1' },
          { chat: 'n5-u2' },
          { chat: 'n5-u14' },
          { chat: 'n5-u15' },
          { chat: 'n5-u16' },
          { chat: 'n5-u17' },
        ],
      },
      {
        title: 'Descriptions & Comparisons', target: 5,
        lessons: [
          { chat: 'n5-u18' },
          { chat: 'n5-u19' },
          { chat: 'n5-u20' },
          { chat: 'n5-u21' },
          { chat: 'n5-u22' },
        ],
      },
      {
        title: 'Connecting Actions & Reasons', target: 6,
        lessons: [
          { chat: 'n5-u23' },
          { chat: 'n5-u24' },
          { chat: 'n5-u25' },
          { chat: 'n5-u26' },
          { chat: 'n5-u27' },
          { chat: 'n5-u28' },
        ],
      },
      {
        title: 'Rules, Permissions & Plans', target: 4,
        lessons: [
          { chat: 'n5-u29' },
          { chat: 'n5-u30' },
          { chat: 'n5-u31' },
          { chat: 'n5-u32' },
        ],
      },
    ],
  },
  N4: {
    target: 48,
    points: 133,
    description: 'Daily life, favors, mishaps, and social nuance.',
    chapters: [
      {
        title: 'States & Preparation', target: 6,
        lessons: [
          { chat: 'n4-u1' },
          { title: '〜ておく' },
          { chat: 'n4-u2' },
          { title: '〜てみる' },
          { title: '〜てくる vs. 〜ていく' },
          { title: 'Transitive and intransitive pairs' },
        ],
      },
      {
        title: 'Giving, Receiving & Favors', target: 6,
        lessons: [
          { title: 'あげる / くれる / もらう' },
          { title: '〜てあげる / 〜てくれる / 〜てもらう' },
          { title: '〜ていただけますか' },
          { title: '〜なさい' },
          { title: 'Polite requests and commands' },
          { title: '〜てほしい / 〜ないでほしい' },
        ],
      },
      {
        title: 'Conditionals', target: 6,
        lessons: [
          { title: '〜と' },
          { title: '〜ば' },
          { title: '〜たら' },
          { title: '〜なら' },
          { title: '〜ても / 〜でも' },
          { title: '〜ばいい' },
        ],
      },
      {
        title: 'Ability, Guesswork & Hearsay', target: 7,
        lessons: [
          { title: 'Potential (〜られる / 〜える)' },
          { title: '〜ことができる' },
          { title: '〜そうだ (appearance and hearsay)' },
          { title: '〜ようだ / 〜みたい' },
          { title: '〜かもしれない vs. 〜はずだ' },
          { title: '〜と思う' },
          { title: '〜かどうか / embedded questions' },
        ],
      },
      {
        title: 'Voice & Difficulty', target: 6,
        lessons: [
          { title: 'Passive (〜られる)' },
          { title: 'Causative (〜させる)' },
          { title: 'Causative-passive (〜させられる)' },
          { title: '〜にくい vs. 〜やすい' },
          { title: '〜すぎる' },
          { title: '〜がる (others’ feelings)' },
        ],
      },
      {
        title: 'Keigo Basics', target: 6,
        lessons: [
          { title: 'Honorific (お〜になる, いらっしゃる)' },
          { title: 'Humble (お〜する, 参る)' },
          { title: '〜でしょうか' },
          { title: '〜ございます' },
          { title: 'Shop and office politeness' },
          { title: 'お〜ください / ご〜ください' },
        ],
      },
      {
        title: 'Limits & Timing', target: 6,
        lessons: [
          { title: '〜あいだ vs. 〜あいだに' },
          { title: '〜ばかり' },
          { title: '〜しか〜ない vs. 〜だけ' },
          { title: '〜はじめる / 〜おわる / 〜つづける' },
          { title: '〜ところ' },
          { title: '〜までに vs. 〜まで' },
        ],
      },
      {
        title: 'Decisions & Goals', target: 5,
        lessons: [
          { title: 'Volitional (〜よう)' },
          { title: '〜ことにする vs. 〜ことになる' },
          { title: '〜ようにする vs. 〜ようになる' },
          { title: '〜ために vs. 〜ように' },
          { title: '〜予定だ / 〜つもりだ' },
        ],
      },
    ],
  },
  N3: {
    target: 62,
    points: 182,
    description: 'Workplace bridge, reading the room, excuses, and storytelling.',
    chapters: [
      {
        title: 'Subtext & Conclusions', target: 8,
        lessons: [
          { chat: 'n3-u2' },
          { title: '〜わけがない' },
          { title: '〜わけではない' },
          { title: '〜はずがない' },
          { title: '〜にちがいない' },
          { title: '〜らしい vs. 〜っぽい' },
          { title: '〜のではないか' },
          { title: '〜ということだ' },
        ],
      },
      {
        title: 'Deadlines, Timing & Mishaps', target: 8,
        lessons: [
          { chat: 'n3-u1' },
          { title: '〜ところだ / 〜たところ' },
          { title: '〜たとたん' },
          { title: '〜うちに' },
          { title: '〜最中に' },
          { title: '〜たびに' },
          { title: '〜きり' },
          { title: '〜ついでに' },
        ],
      },
      {
        title: 'Cause, Blame & Credit', target: 8,
        lessons: [
          { title: '〜おかげで vs. 〜せいで' },
          { title: '〜ために' },
          { title: '〜によって' },
          { title: '〜ことから' },
          { title: '〜あまり' },
          { title: '〜だけに' },
          { title: '〜ものだから' },
          { title: '〜せいか' },
        ],
      },
      {
        title: 'Contrast & Concession', target: 8,
        lessons: [
          { title: '〜のに' },
          { title: '〜くせに' },
          { title: '〜わりに' },
          { title: '〜にもかかわらず' },
          { title: '〜反面' },
          { title: '〜一方で' },
          { title: '〜といっても' },
          { title: '〜かわりに' },
        ],
      },
      {
        title: 'Advice & Obligation', target: 8,
        lessons: [
          { title: '〜べきだ / 〜べきではない' },
          { title: '〜ほうがいい' },
          { title: '〜ことはない' },
          { title: '〜わけにはいかない' },
          { title: '〜しかない' },
          { title: '〜ずにはいられない' },
          { title: '〜ことになっている' },
          { title: '〜ように言う / 〜ように頼む' },
        ],
      },
      {
        title: 'Scope & Comparisons', target: 8,
        lessons: [
          { title: '〜ほど' },
          { title: '〜くらい' },
          { title: '〜ばかりでなく' },
          { title: '〜に対して' },
          { title: '〜に比べて' },
          { title: '〜ほど〜ない' },
          { title: '〜にわたって' },
          { title: '〜を中心に' },
        ],
      },
      {
        title: 'Tendencies & Impressions', target: 7,
        lessons: [
          { title: '〜がち' },
          { title: '〜気味' },
          { title: '〜っけ' },
          { title: '〜ふりをする' },
          { title: '〜っぱなし' },
          { title: '〜かけ' },
          { title: '〜っぽい' },
        ],
      },
      {
        title: 'Framing & Quoting', target: 7,
        lessons: [
          { title: '〜とのことだ' },
          { title: '〜というより' },
          { title: '〜といえば' },
          { title: '〜に関して' },
          { title: '〜にとって' },
          { title: '〜として' },
          { title: '〜をもとに' },
        ],
      },
    ],
  },
  N2: {
    target: 68,
    points: 198,
    description: 'Client emails, boardroom negotiations, news, and formal logic.',
    chapters: [
      {
        title: 'Refusals, Risks & Necessity', target: 9,
        lessons: [
          { chat: 'n2-u1' },
          { title: '〜ざるを得ない vs. 〜に越したことはない' },
          { title: '〜ないわけにはいかない' },
          { title: '〜恐れがある' },
          { title: '〜まい' },
          { title: '〜てはいられない' },
          { title: '〜ないではいられない' },
          { title: '〜ほかない' },
          { title: '〜得ない (〜えない)' },
        ],
      },
      {
        title: 'Conditions & Exceptions', target: 9,
        lessons: [
          { chat: 'n2-u2' },
          { title: '〜限り / 〜ない限り' },
          { title: '〜上で / 〜上は' },
          { title: '〜にあたって / 〜に際して' },
          { title: '〜を抜きにして' },
          { title: '〜はともかく / 〜はさておき' },
          { title: '〜を問わず' },
          { title: '〜にかかわらず' },
          { title: '〜としたら / 〜とすれば' },
        ],
      },
      {
        title: 'Change & Consequences', target: 9,
        lessons: [
          { title: '〜に伴って' },
          { title: '〜につれて' },
          { title: '〜にしたがって' },
          { title: '〜次第' },
          { title: '〜あげく' },
          { title: '〜末に' },
          { title: '〜ばかりに' },
          { title: '〜からには' },
          { title: '〜て以来' },
        ],
      },
      {
        title: 'Paradox & Contrast', target: 9,
        lessons: [
          { title: '〜どころか / 〜どころではない' },
          { title: '〜ものの' },
          { title: '〜ながら（も）' },
          { title: '〜つつ（も）' },
          { title: '〜かと思いきや' },
          { title: '〜にしては' },
          { title: '〜割に' },
          { title: '〜とは反対に' },
          { title: '〜としても' },
        ],
      },
      {
        title: 'Standards & Perspective', target: 8,
        lessons: [
          { title: '〜に基づいて' },
          { title: '〜に応じて' },
          { title: '〜に沿って' },
          { title: '〜をめぐって' },
          { title: '〜を通じて / 〜を通して' },
          { title: '〜にかけては' },
          { title: '〜に限って' },
          { title: '〜のもとで / 〜のもとに' },
        ],
      },
      {
        title: 'Emphasis & Inevitability', target: 8,
        lessons: [
          { title: '〜てたまらない / 〜てならない' },
          { title: '〜に決まっている' },
          { title: '〜にすぎない' },
          { title: '〜にほかならない' },
          { title: '〜ばかりだ' },
          { title: '〜一方だ' },
          { title: '〜てしようがない / 〜てしかたがない' },
          { title: '〜というものではない' },
        ],
      },
      {
        title: 'Formal Reporting', target: 8,
        lessons: [
          { title: '〜とされている' },
          { title: '〜といった' },
          { title: '〜をはじめ' },
          { title: '〜はもちろん' },
          { title: '〜のみならず' },
          { title: '〜に加えて' },
          { title: '〜にあたって' },
          { title: '〜にとどまらず' },
        ],
      },
      {
        title: 'Nuanced Endings', target: 8,
        lessons: [
          { title: '〜ものだ (general truth, nostalgia, advice)' },
          { title: '〜ことだ' },
          { title: '〜ないことはない' },
          { title: '〜て初めて' },
          { title: '〜っこない' },
          { title: '〜抜きで' },
          { title: '〜ものなら' },
          { title: '〜ことか / 〜ものか' },
        ],
      },
    ],
  },
  N1: {
    target: 80,
    points: 254,
    description: 'Executive briefings, investigative journalism, policy, and high-register nuance.',
    chapters: [
      {
        title: 'Crisis, Force & Hedging', target: 10,
        lessons: [
          { chat: 'n1-u1' },
          { chat: 'n1-u2' },
          { title: '〜とはいえ' },
          { title: '〜を禁じ得ない' },
          { title: '〜に堪えない' },
          { title: '〜べく' },
          { title: '〜んばかりに' },
        ],
      },
      {
        title: 'Immediate Triggers & Conditions', target: 10,
        lessons: [
          { title: '〜や否や' },
          { title: '〜が早いか' },
          { title: '〜なり' },
          { title: '〜そばから' },
          { title: '〜とあれば / 〜とあって' },
          { title: '〜ないことには' },
          { title: '〜を皮切りに / 〜を契機に' },
        ],
      },
      {
        title: 'High-Register Concession', target: 10,
        lessons: [
          { title: '〜であれ / 〜であろうと' },
          { title: '〜にしたところで' },
          { title: '〜てまで' },
          { title: '〜ものを' },
          { title: '〜ならまだしも' },
          { title: '〜とはいえ' },
          { title: '〜ながらも' },
        ],
      },
      {
        title: 'Strong Negation & Impossibility', target: 10,
        lessons: [
          { title: '〜べくもない' },
          { title: '〜ようがない' },
          { title: '〜ものか / 〜もんか' },
          { title: '〜に足らない' },
          { title: '〜とは言い難い' },
          { title: '〜に及ばない' },
        ],
      },
      {
        title: 'Scope & Extremes', target: 10,
        lessons: [
          { title: '〜に至るまで' },
          { title: '〜はもとより' },
          { title: '〜はおろか' },
          { title: '〜を問わず' },
          { title: '〜いかんにかかわらず' },
          { title: '〜極まりない' },
          { title: '〜の至り / 〜の極み' },
        ],
      },
      {
        title: 'Standards & Basis', target: 10,
        lessons: [
          { title: '〜に即して' },
          { title: '〜を踏まえて' },
          { title: '〜に照らして' },
          { title: '〜いかんだ' },
          { title: '〜に足る' },
          { title: '〜からして / 〜からすると' },
        ],
      },
      {
        title: 'Formal Emotion & Conviction', target: 10,
        lessons: [
          { title: '〜てやまない' },
          { title: '〜に忍びない' },
          { title: '〜に難くない' },
          { title: '〜ずにはおかない' },
          { title: '〜ないではおかない' },
          { title: '〜きらいがある' },
        ],
      },
      {
        title: 'Editorial & Narrative Style', target: 10,
        lessons: [
          { title: '〜たる' },
          { title: '〜が最後' },
          { title: '〜始末だ' },
          { title: '〜ずくめ' },
          { title: '〜まみれ' },
          { title: '〜めく' },
          { title: '〜ぶる' },
          { title: '〜ごとき' },
          { title: '〜ともなく' },
          { title: '〜ながらに' },
        ],
      },
    ],
  },
};
