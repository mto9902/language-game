// A message is a sequence of tappable Japanese chunks followed by its translation.
// Each chunk has a surface, reading and meaning. A dash repeats the surface as kana.
// Choices are authored pairs so conjugations and social reactions stay in context.
import { chunk, line, turn, exchange, chooseWord, scenario, lesson, ROMAJI, getRomaji } from './lesson_helpers.js';
import { N5_LESSONS } from './n5_lessons.js';

const coffee = 'コーヒー/こーひー/coffee',
  tea = '紅茶/こうちゃ/black_tea',
  water = '水/みず/water';
const choices = [
  [
    'がいい/-/is_my_pick',
    'Put がいい after the thing you prefer. It tells the other person what you actually want.',
  ],
  [
    'でいい/-/is_fine',
    'Put でいい after an acceptable option. It can sound like settling when someone asks what you really want.',
  ],
];
const choose = (x, f) => (f ? `I’m fine with ${x}.` : `I’d like ${x}.`);
const ask = [
  [
    'をください/-/please_give_me',
    'Use a noun + をください to ask someone to give you something. Read を as “o”.',
  ],
  [
    'をお願いします/をおねがいします/I’d_like…please',
    'Noun + をお願いします makes a polite request. It works for items and services.',
  ],
];
const drinks = [tea, coffee];
const cake = ['いちご/-/strawberry', 'チョコ/ちょこ/chocolate'];

export const LESSONS = {
  ...N5_LESSONS,
  'n5-u1': lesson('At Mika’s café', 'Mika', 'mika', 'がいい · でいい · をください', [
    chooseWord(
      () =>
        turn(
          'いらっしゃい！/いらっしゃい/welcome ' +
            coffee +
            ' と/-/and ' +
            tea +
            ' どっち/どっち/which_one がいい？/がいい/do_you_prefer|Welcome! Coffee or black tea? Which would you like?',
          'Pick a drink',
          drinks,
          choices,
          (x, w, f) => [
            choose(x, f),
            f
              ? '本当に/ほんとうに/really それでいい？/それでいい/is_that_okay|Are you sure that’s what you want?'
              : `${drinks[w]} だね！/だね/it_is すぐ/-/right_away 用意するね。/よういするね/I’ll_get_it|${w ? 'Coffee' : 'Tea'} it is! I’ll get it for you.`,
            f ? 'unimpressed' : 'happy',
            f
              ? 'Mika offered you a choice. でいい made her wonder if you wanted something else.'
              : 'がいい tells Mika which drink you prefer. Try でいい and see how she takes it.',
          ],
        ),
      'What would you like to drink?',
    ),
    (h) => {
      const first = h[0].w,
        other = 1 - first;
      return turn(
        `ごめん！/ごめん/sorry ${drinks[first]} がない。/がない/we’re_out ${drinks[other]} ならあるよ。/ならあるよ/we_do_have|Sorry, we’re out of ${first ? 'coffee' : 'tea'}! We do have ${other ? 'coffee' : 'tea'}.`,
        'Reply to Mika’s backup offer.',
        [drinks[other], water],
        [
          [
            choices[0][0],
            'Use がいい to name your new first choice. Switch to でいい to tell Mika the substitute works for you.',
          ],
          [choices[1][0], 'Here Mika is apologizing. でいい can reassure her that the substitute is fine.'],
        ],
        (x, w, f) => [
          choose(x, f),
          (f ? 'よかった！/よかった/what_a_relief ' : 'わかった！/わかった/got_it ') +
            (w ? water : drinks[other]) +
            ' だね。/だね/it_is|' +
            (f ? 'What a relief! ' : 'Got it! ') +
            `I’ll get you ${x}.`,
          'happy',
          f
            ? 'Now でいい reassures Mika that the substitute works. The situation changed the tone.'
            : 'がいい names a new preference. Try でいい here to reassure Mika that the change is fine.',
        ],
      );
    },
    () =>
      turn(
        'ほかに/-/anything_else 注文する？/ちゅうもんする/want_to_order おすすめ/おすすめ/house_specialty もあるよ。/もあるよ/we_also_have|Anything else to order? We have a house special too.',
        'Make a polite request.',
        ['メニュー/めにゅー/the_menu', 'おすすめ/-/the_house_specialty', water],
        ask,
        (x, w, f) => [
          `Could I have ${x}, please?`,
          [
            'はい、/はい/sure メニュー/めにゅー/menu をどうぞ。/をどうぞ/here_you_are|Here’s the menu!',
            '今日は/きょうは/today ケーキ/けーき/cake だよ！/だよ/it_is|Today’s special is cake!',
            'お水/おみず/water だね。/だね/got_it どうぞ！/どうぞ/here_you_go|Water, got it. Here you go!',
          ][w],
          'happy',
          f
            ? 'お願いします lets the other person know you’re making a polite request.'
            : 'をください asks for an item directly and politely.',
        ],
      ),
    () =>
      turn(
        'ケーキ/けーき/cake は/-/as_for いちご/-/strawberry と/-/and チョコ/ちょこ/chocolate があるよ。/があるよ/we_have|We have strawberry and chocolate cake.',
        'Tell Mika which cake you’d like.',
        cake,
        choices,
        (x, w, f) => [
          choose(x + ' cake', f),
          f
            ? 'ほかの/ほかの/other 味も/あじも/flavors_too 見てみる？/みてみる/want_to_look|Want to see the other flavors too?'
            : cake[w] +
              ' だね！/だね/got_it 大きい/おおきい/big のにするね。/のにするね/I’ll_pick_one|Got it! I’ll get you a big slice. ',
          f ? 'expectant' : 'happy',
          'You can swap a drink for a flavor and keep the same pattern. ' +
            (f ? 'Mika wonders if another flavor would be better.' : 'Mika knows which flavor you want.'),
        ],
      ),
  ], {
    forms: [
      {
        label: '〜がいい',
        slot: 'Noun',
        attach: '+ がいい',
        feel: 'Tells someone which option you actually want.',
        exampleStem: '紅茶',
        exampleEnd: 'がいい',
        exampleEn: 'I’d like black tea.',
      },
      {
        label: '〜でいい',
        slot: 'Noun',
        attach: '+ でいい',
        feel: 'Accepts an option as good enough and can sound like settling.',
        exampleStem: '紅茶',
        exampleEnd: 'でいい',
        exampleEn: 'Black tea is fine.',
      },
      {
        label: '〜をください',
        slot: 'Noun',
        attach: '+ をください',
        feel: 'Politely asks for a specific item.',
        exampleStem: 'メニュー',
        exampleEnd: 'をください',
        exampleEn: 'Could I have the menu, please?',
      },
    ],
    moments: [
      {
        tag: 'CHOICE',
        prompt: 'Mika: Coffee or tea?',
        stem: '紅茶',
        end: 'がいい',
        caption: 'Warm pick',
      },
      {
        tag: 'SOLD OUT',
        prompt: 'Mika: Out of coffee. Tea?',
        stem: '紅茶',
        end: 'でいい',
        caption: 'Tea is fine',
      },
    ],
  }),
  'n5-u2': lesson('At the checkout', 'Cashier', 'clerk', '足りる · 足りない · はいりません', [
    () =>
      turn(
        'お会計/おかいけい/the_total は/-/is 千円/せんえん/one_thousand_yen です。/です/polite_ending|That comes to 1,000 yen.',
        'Check your wallet',
        ['現金/げんきん/cash', '小銭/こぜに/coins'],
        [
          ['が足ります/がたります/is_enough', '足りる means to be enough. が marks what you have enough of.'],
          [
            'が足りません/がたりません/is_short',
            'Change ます to ません for a polite negative. The casual form is 足りない.',
          ],
        ],
        (x, w, f) => [
          `I ${f ? 'don’t ' : ''}have enough ${x}.`,
          f
            ? 'カード/かーど/card も使えますよ。/もつかえますよ/you_can_also_use|You can use a card too.'
            : 'ありがとうございます。/ありがとうございます/thank_you|Thank you.',
          'happy',
          f
            ? 'The cashier offers another way to pay because you said you were short.'
            : '足ります tells the cashier you have enough to pay.',
        ],
      ),
    () =>
      turn(
        '袋/ふくろ/bag と/-/and レシート/れしーと/receipt は/-/as_for いりますか？/いりますか/do_you_need|Do you need a bag and a receipt?',
        'Ask for or decline an extra',
        ['袋/ふくろ/a_bag', 'レシート/れしーと/a_receipt'],
        [
          ask[1],
          [
            'はいりません/-/I_don’t_need',
            'は marks the item you’re declining. いりません means “I don’t need it.” Read は as “wa”.',
          ],
        ],
        (x, w, f) => [
          f ? `I don’t need ${x}.` : `I’d like ${x}, please.`,
          (w ? 'レシート/れしーと/receipt' : '袋/ふくろ/bag') +
            (f ? ' はなしですね。/はなしですね/without_it_then|No ' : ' ですね。/ですね/understood|One ') +
            (w ? 'receipt' : 'bag') +
            ', got it.',
          'expectant',
          f
            ? 'いりません declines the item. 足りません would mean you were short of it.'
            : 'You can use お願いします at checkout just as you would in a café.',
        ],
      ),
    () =>
      turn(
        '現金なら/げんきんなら/if_paying_cash お釣りを/おつりを/your_change 確認してください。/かくにんしてください/please_check|If you paid in cash, please check your change.',
        'Check what you received',
        ['お釣り/おつり/the_change', 'お金/おかね/the_money'],
        [
          [
            'が足りないです/がたりないです/is_short',
            '足りないです is another way to say 足りません. Both are polite.',
          ],
          [
            'は大丈夫です/はだいじょうぶです/is_fine',
            'は大丈夫です reassures someone that this item is fine.',
          ],
        ],
        (x, w, f) => [
          `I think ${x} is ${f ? 'fine' : 'short'}.`,
          f
            ? 'ありがとうございました！/ありがとうございました/thank_you|Thanks for shopping with us!'
            : 'すみません！/すみません/sorry 確認します。/かくにんします/I’ll_check|Sorry! Let me check.',
          f ? 'happy' : 'shocked',
          f
            ? '大丈夫です closes the exchange.'
            : '足りない flags a shortage, so the cashier checks the amount.',
        ],
      ),
  ], {
    forms: [
      {
        label: '〜が足ります',
        slot: 'Noun',
        attach: '+ が足ります',
        feel: 'Politely says you have enough of something.',
        exampleStem: '現金',
        exampleEnd: 'が足ります',
        exampleEn: 'I have enough cash.',
      },
      {
        label: '〜が足りません',
        slot: 'Noun',
        attach: '+ が足りません',
        feel: 'Politely says you are short of something.',
        exampleStem: '現金',
        exampleEnd: 'が足りません',
        exampleEn: 'I don’t have enough cash.',
      },
    ],
    moments: [
      {
        tag: 'ENOUGH CASH',
        prompt: 'Cashier: That comes to ¥1,000.',
        stem: '現金',
        end: 'が足ります',
        caption: 'Ready to pay',
      },
      {
        tag: 'SHORT ON CASH',
        prompt: 'Cashier: Do you have enough cash?',
        stem: '現金',
        end: 'が足りません',
        caption: 'Explain the shortage',
      },
    ],
  }),
  'n4-u1': lesson('Getting ready for guests', 'Ken', 'ken', 'ている · てある', [
    () =>
      pair(
        '客室の/きゃくしつの/guest_room 窓/まど/windows はどう？/はどう/how_about|How are the guest room windows?',
        'Describe a window',
        '左の窓/ひだりのまど/the_left_window',
        '右の窓/みぎのまど/the_right_window',
        [
          'が開いている/があいている/is_open',
          '@ is open.',
          '開く is intransitive. 開いている describes the state you see, without saying why.',
          '風が/かぜが/the_wind 入るね。/はいるね/comes_in|There’s a breeze coming in.',
        ],
        [
          'が開けてある/があけてある/was_left_open_on_purpose',
          'Someone has left @ open on purpose.',
          '開ける takes an object. 開けてある shows that someone opened it deliberately and the result remains.',
          '換気のためだね。/かんきのためだね/for_ventilation|Ah, to air out the room!',
        ],
      ),
    () =>
      pair(
        '飲み物/のみもの/drinks は/-/as_for 冷やした？/ひやした/did_you_chill|Did you chill the drinks?',
        'Tell Ken about the drinks',
        coffee,
        tea,
        [
          'が冷えている/がひえている/is_cold',
          'The @ is cold.',
          '冷える → 冷えている reports the temperature.',
          'もう/-/already 飲めるね！/のめるね/we_can_drink_it|We can drink it now!',
        ],
        [
          'が冷やしてある/がひやしてある/has_been_chilled',
          'The @ has been chilled for later.',
          '冷やす → 冷やしてある points to someone’s preparation.',
          '準備/じゅんび/preparation ありがとう！/ありがとう/thanks|Thanks for getting that ready!',
        ],
      ),
    () =>
      pair(
        '鍵/かぎ/key の場所と/のばしょと/the_location_and 予約した/よやくした/reserved 席の番号、/せきのばんごう/seat_number 覚えてる？/おぼえてる/do_you_remember|Remember where the key is and which seats we booked?',
        'Tell Ken where to find the information.',
        '鍵の場所/かぎのばしょ/the_key_location',
        '席の番号/せきのばんごう/the_seat_number',
        [
          'はメモに書いてある/はめもにかいてある/is_written_down',
          '@ is written on the note.',
          '書いてある means someone wrote it down and the information is there to use.',
          'メモ/めも/note を見るね。/をみるね/I’ll_check|I’ll look at the note.',
        ],
        [
          'は今書いている/はいまかいている/I’m_writing_now',
          'I’m writing down @ now.',
          'With an action like 書く, 今 + ている can describe something in progress.',
          'じゃあ、/じゃあ/then 待つね。/まつね/I’ll_wait|Okay, I’ll wait.',
        ],
      ),
  ], {
    forms: [
      {
        label: '〜ている',
        slot: 'Verb in て-form',
        attach: '+ いる',
        feel: 'With 開く, it describes the window’s current open state.',
        exampleStem: '左の窓が開い',
        exampleEnd: 'ている',
        exampleEn: 'The left window is open.',
      },
      {
        label: '〜てある',
        slot: 'Transitive verb in て-form',
        attach: '+ ある',
        feel: 'Shows that someone deliberately left something in that state.',
        exampleStem: '左の窓が開け',
        exampleEnd: 'てある',
        exampleEn: 'Someone has left the left window open on purpose.',
      },
    ],
    moments: [
      {
        tag: 'CHECKING',
        prompt: 'Ken: Is the guest room window open?',
        stem: '左の窓が開い',
        end: 'ている',
        caption: 'Report its state',
      },
      {
        tag: 'PREPARING',
        prompt: 'Ken: Did you air out the room?',
        stem: '左の窓が開け',
        end: 'てある',
        caption: 'Left open deliberately',
      },
    ],
  }),
  'n4-u2': lesson('A night of mishaps', 'Mika', 'mika', 'てしまう · ちゃう · じゃう', [
    () =>
      pair(
        'お会計/おかいけい/the_bill だよ。/だよ/it’s_time どうしたの？/どうしたの/what_happened|Time to pay. What happened?',
        'Say what you forgot. ちゃった adds a sense of “oops.”',
        '財布/さいふ/my_wallet',
        'カード/かーど/my_card',
        [
          'を忘れた/をわすれた/forgot',
          'I forgot @.',
          '忘れた states what happened. The listener can infer how you feel.',
          '家に/いえに/at_home あるの？/あるの/is_it|Is it at home?',
        ],
        [
          'を忘れちゃった/をわすれちゃった/forgot…oops',
          'Oh no, I forgot @!',
          '忘れてしまった contracts to 忘れちゃった. Here it conveys regret.',
          '私が/わたしが/I 立て替えるよ。/たてかえるよ/will_cover_it|I’ll cover you for now.',
        ],
      ),
    chooseWord(
      () =>
        pair(
          '帰りは/かえりは/on_the_way_home 大丈夫だった？/だいじょうぶだった/was_it_okay|Did you get home okay?',
          'Tell her what you missed',
          '終電/しゅうでん/the_last_train',
          'バス/ばす/the_bus',
          [
            'を逃してしまった/をのがしてしまった/unfortunately_missed',
            'Unfortunately I missed @.',
            '逃す → 逃して + しまった. The full form also carries regret.',
            '大変だったね。/たいへんだったね/that_was_rough|That sounds rough.',
          ],
          [
            'を逃しちゃった/をのがしちゃった/missed_it',
            'I went and missed @!',
            'てしまった shortens to ちゃった in casual speech. The event stays the same.',
            'えっ！/えっ/what タクシー/たくしー/taxi で帰った？/でかえった/did_you_go_home_by|Oh no! Did you take a taxi?',
            'shocked',
          ],
        ),
      'What did you miss?',
      1,
    ),
    () =>
      pair(
        '昨日の/きのうの/yesterday’s 飲み物と/のみものと/drinks_and ケーキ/けーき/cake はまだある？/はまだある/is_there_any_left|Any drinks or cake left from yesterday?',
        'Admit finishing a drink',
        tea,
        coffee,
        [
          'を全部飲んでしまった/をぜんぶのんでしまった/finished_it_all',
          'I finished all the @.',
          'しまう can also express completion. 飲む takes で in 飲んで.',
          '全部？/ぜんぶ/all じゃあ、/じゃあ/then 水にする。/みずにする/I’ll_have_water|All of it? I’ll have water then.',
        ],
        [
          'を全部飲んじゃった/をぜんぶのんじゃった/drank_it_all',
          'I drank all the @ up!',
          'でしまった contracts to じゃった. Compare 忘れちゃった with 飲んじゃった.',
          'じゃあ、/じゃあ/then また/-/again 買おう！/かおう/let’s_buy|Let’s buy some more!',
        ],
      ),
  ], {
    forms: [
      {
        label: '〜てしまった',
        slot: 'Verb in て-form',
        attach: '+ しまった',
        feel: 'Here it adds regret about something that already happened.',
        exampleStem: '終電を逃し',
        exampleEnd: 'てしまった',
        exampleEn: 'Unfortunately, I missed the last train.',
      },
      {
        label: '〜ちゃった',
        slot: 'Verb ending in て',
        attach: '→ 〜ちゃった',
        feel: 'This is the casual spoken version of 〜てしまった.',
        exampleStem: '終電を逃し',
        exampleEnd: 'ちゃった',
        exampleEn: 'I went and missed the last train!',
      },
    ],
    moments: [
      {
        tag: 'TELLING THE STORY',
        prompt: 'Mika: What happened last night?',
        stem: '終電を逃し',
        end: 'てしまった',
        caption: 'Report with regret',
      },
      {
        tag: 'CASUAL CHAT',
        prompt: 'Mika: Did you get home okay?',
        stem: '終電を逃し',
        end: 'ちゃった',
        caption: 'Casual regret',
      },
    ],
  }),
  'n3-u1': lesson('Five minutes late', 'Ken', 'ken', '間に合う · 遅刻する · ごまかす', [
    () =>
      pair(
        'もう/-/already 九時だよ！/くじだよ/it’s_nine 何があった？/なにがあった/what_happened|It’s nine already! What happened?',
        'Explain the delay',
        '寝坊/ねぼう/oversleeping',
        '渋滞/じゅうたい/traffic',
        [
          'で遅れた/でおくれた/made_me_late',
          'I’m running late because of @.',
          'Attach で to a noun to give the cause of a delay.',
          'そうか。/そうか/I_see 気をつけて。/きをつけて/take_care|Got it. Get here safely.',
        ],
        [
          'のせいで遅れた/のせいでおくれた/was_to_blame',
          'I’m late because of @.',
          'のせいで puts blame on the cause of an unwelcome result.',
          '理由は/りゆうは/the_reason 後でいいよ。/あとでいいよ/can_wait|You can explain later.',
          'unimpressed',
        ],
      ),
    () =>
      pair(
        '駅には/えきには/to_the_station 着いた？/ついた/did_you_arrive|Have you reached the station?',
        'Predict whether you’ll make it',
        '会議/かいぎ/the_meeting',
        '面接/めんせつ/the_interview',
        [
          'にはギリギリ間に合う/にはぎりぎりまにあう/will_just_make_it',
          'I’ll just make it to @.',
          'に marks the deadline. ギリギリ means by the narrowest margin.',
          'よかった！/よかった/what_a_relief|What a relief!',
        ],
        [
          'には遅刻しそう/にはちこくしそう/will_probably_be_late',
          'I’ll probably be late for @.',
          '遅刻しそう predicts lateness. Add そう to the verb stem to say how things look.',
          '先に/さきに/first 連絡して。/れんらくして/let_them_know|Let them know now.',
          'expectant',
        ],
      ),
    () =>
      pair(
        '遅れた/おくれた/being_late 理由、/りゆう/reason どう説明する？/どうせつめいする/how_will_you_explain|How will you explain the delay?',
        'Decide how to handle it',
        '言い訳/いいわけ/an_excuse',
        '冗談/じょうだん/a_joke',
        [
          'でごまかす/でごまかす/dodge_it_with',
          'I’ll dodge it with @.',
          'Here で marks a method. ごまかす means to gloss over or dodge something.',
          '正直に/しょうじきに/honestly 話したら？/はなしたら/why_don’t_you_tell_them|Why don’t you tell them the truth?',
          'unimpressed',
        ],
        [
          'でごまかさない/でごまかさない/won’t_dodge_it_with',
          'I won’t dodge it with @.',
          'ごまかす becomes ごまかさない in the plain negative.',
          'うん、/うん/yes それがいい。/それがいい/that’s_best|Yeah, that’s best.',
        ],
      ),
  ], {
    forms: [
      {
        label: '〜で',
        slot: 'Cause noun',
        attach: '+ で',
        feel: 'Gives the reason for being late in a neutral way.',
        exampleStem: '寝坊',
        exampleEnd: 'で',
        exampleEn: 'I was late because I overslept.',
        exampleAfter: '遅れた',
      },
      {
        label: '〜のせいで',
        slot: 'Cause noun',
        attach: '+ のせいで',
        feel: 'Places blame for a bad result on the cause you name.',
        exampleStem: '寝坊',
        exampleEnd: 'のせいで',
        exampleEn: 'Oversleeping is why I was late.',
        exampleAfter: '遅れた',
      },
    ],
    moments: [
      {
        tag: 'QUICK UPDATE',
        prompt: 'Ken: It’s nine already. What happened?',
        stem: '寝坊',
        end: 'で',
        caption: 'Give the reason',
        after: '遅れた',
      },
      {
        tag: 'OWNING THE MISTAKE',
        prompt: 'Ken: Why are you running late?',
        stem: '寝坊',
        end: 'のせいで',
        caption: 'Blame the cause',
        after: '遅れた',
      },
    ],
  }),
  'n3-u2': lesson('Clearing up a misunderstanding', 'Mika', 'mika', 'わけじゃない · わけだ', [
    () =>
      pair(
        '誘いを/さそいを/invitation 断ったのは/ことわったのは/the_reason_you_declined お酒が/おさけが/alcohol 嫌いだから？/きらいだから/because_you_dislike|Did you turn us down because you dislike drinking?',
        'Clarify how you feel',
        'お酒/おさけ/alcohol',
        '飲み会/のみかい/going_out_for_drinks',
        [
          'が嫌いなわけじゃない/がきらいなわけじゃない/it’s_not_that_I_dislike',
          'It’s not that I dislike @.',
          '嫌い is a な-adjective. Keep な before わけじゃない to push back on an assumption.',
          '誤解してた！/ごかいしてた/I_misunderstood|I got the wrong idea!',
        ],
        [
          'が嫌いなんだ/がきらいなんだ/I_dislike',
          'I actually dislike @.',
          'なんだ gives an explanation. Here you confirm the dislike.',
          'そっか。/そっか/got_it 今度は/こんどは/next_time お茶にしよう。/おちゃにしよう/let’s_have_tea|Got it. Let’s have tea next time.',
        ],
      ),
    () =>
      pair(
        '実は/じつは/actually 私も/わたしも/I_too 明日から/あしたから/starting_tomorrow 出張なんだ。/しゅっちょうなんだ/on_a_business_trip|Actually, I’m going on a business trip tomorrow too.',
        'Connect her news to what you noticed',
        'だから/-/so',
        'それで/-/that_explains_it',
        [
          '忙しいわけだ/いそがしいわけだ/no_wonder_you’re_busy',
          '@, no wonder you’re busy.',
          'わけだ expresses a conclusion that now makes sense. An い-adjective attaches directly.',
          'そう、/そう/yes 準備で/じゅんびで/with_preparations 大変！/たいへん/it’s_hectic|Yes, getting ready is hectic!',
        ],
        [
          '忙しいんだね/いそがしいんだね/you’re_busy',
          '@, you’re busy then.',
          'んだね acknowledges her situation. わけだ more explicitly connects the evidence.',
          'うん、/うん/yes ちょっとね。/ちょっとね/a_little|Yeah, a little.',
        ],
      ),
    () =>
      pair(
        '出張先の/しゅっちょうさきの/at_my_destination 部屋、/へや/room 駅から/えきから/from_the_station 遠いんだ。/とおいんだ/it’s_far|My place there is far from the station.',
        'Draw a conclusion about rent',
        '家賃/やちん/the_rent',
        '部屋代/へやだい/the_room_rate',
        [
          'が安いわけだ/がやすいわけだ/no_wonder_it’s_cheap',
          'No wonder @ is low.',
          'わけだ connects the distance to a price you already know.',
          'うん、/うん/yes 納得した？/なっとくした/does_it_make_sense|Yeah. Makes sense now?',
        ],
        [
          'が安いわけじゃない/がやすいわけじゃない/it_isn’t_actually_cheap',
          'That doesn’t mean @ is low.',
          'わけじゃない rejects the assumption that distance means a low price.',
          'そうなの。/そうなの/exactly 意外と/いがいと/surprisingly 高いよ。/たかいよ/it’s_expensive|Exactly. It’s surprisingly expensive.',
        ],
      ),
  ], {
    forms: [
      {
        label: '〜わけじゃない',
        slot: 'Clause',
        attach: '+ わけじゃない',
        feel: 'Corrects an assumption about why you did something.',
        exampleStem: 'お酒が嫌いな',
        exampleEnd: 'わけじゃない',
        exampleEn: 'It’s not that I dislike alcohol.',
      },
      {
        label: '〜わけだ',
        slot: 'Clause',
        attach: '+ わけだ',
        feel: 'Shows that the new information makes something click.',
        exampleStem: '家賃が安い',
        exampleEnd: 'わけだ',
        exampleEn: 'No wonder the rent is low.',
      },
    ],
    moments: [
      {
        tag: 'MISUNDERSTANDING',
        prompt: 'Mika: You turned us down because you dislike drinking?',
        stem: 'お酒が嫌いな',
        end: 'わけじゃない',
        caption: 'Correct the assumption',
      },
      {
        tag: 'IT CLICKS',
        prompt: 'Mika: My place is far from the station.',
        stem: '家賃が安い',
        end: 'わけだ',
        caption: 'That explains it',
      },
    ],
  }),
  'n2-u1': lesson('A risky discount', 'Manager', 'boss', 'かねる · かねない', [
    () =>
      pair(
        '先方は/せんぽうは/the_client 半額を/はんがくを/half_price 希望しています。/きぼうしています/wants|The client wants half price.',
        'Decide what you can accept',
        '半額での契約/はんがくでのけいやく/a_half-price_contract',
        '予算の変更/よさんのへんこう/a_budget_change',
        [
          'は承諾しかねます/はしょうだくしかねます/we_cannot_accept',
          'I’m afraid we cannot accept @.',
          'Verb stem + かねます is a formal refusal. 承諾する becomes 承諾し + かねます.',
          '代案を/だいあんを/an_alternative 出しましょう。/だしましょう/let’s_offer|Let’s propose an alternative.',
          'expectant',
        ],
        [
          'は承諾できます/はしょうだくできます/we_can_accept',
          'We can accept @.',
          'できます expresses ability. This commits you to accepting the proposal.',
          'では、/では/then 契約を/けいやくを/the_contract 進めます。/すすめます/I’ll_proceed|Then I’ll move ahead with the contract.',
        ],
      ),
    () =>
      pair(
        '無理な/むりな/unrealistic 約束をしたら？/やくそくをしたら/what_if_we_promise|What if we promise too much?',
        'Warn about a possible loss',
        '信用/しんよう/trust',
        '顧客/こきゃく/customers',
        [
          'を失いかねません/をうしないかねません/risk_losing',
          'We risk losing @.',
          'Despite the negative ending, かねません warns that a bad outcome could happen. 失う becomes 失い.',
          '慎重に/しんちょうに/carefully 進めましょう。/すすめましょう/let’s_proceed|Let’s proceed carefully.',
          'expectant',
        ],
        [
          'を失います/をうしないます/will_lose',
          'We will lose @.',
          'This prediction sounds much more certain than a warning with かねません.',
          'そこまで/そこまで/to_that_extent 深刻ですか？/しんこくですか/is_it_serious|Is it really that serious?',
          'shocked',
        ],
      ),
    () =>
      pair(
        '契約違反なら/けいやくいはんなら/if_there_is_a_breach どうなりますか？/どうなりますか/what_will_happen|What if we breach the contract?',
        'Assess the risk',
        '訴訟/そしょう/a_lawsuit',
        '大問題/だいもんだい/a_major_problem',
        [
          'になりかねません/-/could_turn_into',
          'It could lead to @.',
          'なる → なり + かねません. You are flagging a real risk.',
          '法務に/ほうむに/with_legal 相談します。/そうだんします/I’ll_check|I’ll consult our legal team.',
          'expectant',
        ],
        [
          'にはならないでしょう/-/probably_won’t_turn_into',
          'It probably won’t lead to @.',
          'ならないでしょう predicts that the outcome is unlikely.',
          '少し/すこし/a_little 安心しました。/あんしんしました/I’m_relieved|That’s a relief.',
        ],
      ),
  ], {
    forms: [
      {
        label: '〜かねます',
        slot: 'Verb stem',
        attach: '+ かねます',
        feel: 'Politely says you are unable to agree to something.',
        exampleStem: '半額での契約は承諾し',
        exampleEnd: 'かねます',
        exampleEn: 'I’m afraid we can’t accept half price.',
      },
      {
        label: '〜かねません',
        slot: 'Verb stem',
        attach: '+ かねません',
        feel: 'Warns that a bad outcome could really happen.',
        exampleStem: '信用を失い',
        exampleEnd: 'かねません',
        exampleEn: 'We risk losing trust.',
      },
    ],
    moments: [
      {
        tag: 'REFUSAL',
        prompt: 'Manager: The client wants half price.',
        stem: '半額での契約は承諾し',
        end: 'かねます',
        caption: 'Polite refusal',
      },
      {
        tag: 'RISK',
        prompt: 'Manager: What if we promise too much?',
        stem: '信用を失い',
        end: 'かねません',
        caption: 'Warn about risk',
      },
    ],
  }),
  'n2-u2': lesson('Back to the negotiating table', 'Manager', 'boss', '譲る · 妥協案を出す · 白紙に戻る', [
    () =>
      pair(
        '交渉が/こうしょうが/the_negotiations 止まっています。/とまっています/have_stalled|Negotiations have stalled.',
        'Set a boundary',
        '価格/かかく/price',
        '納期/のうき/delivery_date',
        [
          'は譲れます/はゆずれます/is_negotiable',
          'We can be flexible on the @.',
          '譲る becomes 譲れる in the potential form. は singles out the negotiable term.',
          '先方に/せんぽうに/to_the_client 伝えます。/つたえます/I’ll_say_so|I’ll tell the client.',
        ],
        [
          'は譲れません/はゆずれません/is_firm',
          'We can’t budge on the @.',
          '譲れません rules out a concession on this point.',
          '別の/べつの/other 条件を/じょうけんを/terms 見直しましょう。/みなおしましょう/let’s_reconsider|Let’s reconsider another term.',
          'expectant',
        ],
      ),
    () =>
      pair(
        '次は/つぎは/next どうしますか？/どうしますか/what_shall_we_do|What’s our next move?',
        'Suggest a strategy',
        '支払い条件/しはらいじょうけん/payment_terms',
        '契約期間/けいやくきかん/contract_length',
        [
          'について妥協案を出します/についてだきょうあんをだします/propose_a_compromise',
          'I’ll propose a compromise on @.',
          'について introduces the topic. 妥協案を出す offers a middle ground.',
          '案を/あんを/the_proposal 見せてください。/みせてください/please_show_me|Please show me the proposal.',
        ],
        [
          'を白紙に戻します/をはくしにもどします/start_over',
          'I’ll reopen the question of @ from scratch.',
          'を白紙に戻す means someone actively resets a decision. 白紙 is a blank sheet.',
          '最初からですか？/さいしょからですか/from_the_beginning|All the way back to the beginning?',
          'shocked',
        ],
      ),
    () =>
      pair(
        '先方との/せんぽうとの/with_the_client 話は/はなしは/talks どうなりました？/どうなりました/how_did_it_go|How did the talks go?',
        'Report the outcome',
        '今回の交渉/こんかいのこうしょう/this_negotiation',
        '契約更新の話/けいやくこうしんのはなし/the_renewal_discussion',
        [
          'では合意に達しました/ではごういにたっしました/reached_agreement',
          'We reached agreement in @.',
          '合意に達する literally means to reach an agreement. では sets the context.',
          '契約書を/けいやくしょを/the_contract 用意します。/よういします/I’ll_prepare|I’ll prepare the contract.',
        ],
        [
          'は白紙に戻りました/ははくしにもどりました/fell_through',
          'We’re back to square one on @.',
          '戻る describes the outcome. Compare 戻す, where someone actively resets the terms.',
          'また/-/again 交渉ですね。/こうしょうですね/negotiations|More negotiations, then.',
          'unimpressed',
        ],
      ),
  ], {
    forms: [
      {
        label: '〜について妥協案を出す',
        slot: 'Issue',
        attach: '+ について妥協案を出す',
        feel: 'Proposes a middle ground on the point under discussion.',
        exampleStem: '支払い条件',
        exampleEnd: 'について妥協案を出します',
        exampleEn: 'I’ll propose a compromise on payment terms.',
      },
      {
        label: '〜を白紙に戻す',
        slot: 'Plan or terms',
        attach: '+ を白紙に戻す',
        feel: 'Scraps an existing plan or deal and starts that part over.',
        exampleStem: '支払い条件',
        exampleEnd: 'を白紙に戻します',
        exampleEn: 'I’ll start over on the payment terms.',
      },
    ],
    moments: [
      {
        tag: 'MIDDLE GROUND',
        prompt: 'Manager: Can we meet them halfway on payment?',
        stem: '支払い条件',
        end: 'について妥協案を出します',
        caption: 'Offer a compromise',
      },
      {
        tag: 'START OVER',
        prompt: 'Manager: These terms won’t work. What now?',
        stem: '支払い条件',
        end: 'を白紙に戻します',
        caption: 'Reset the terms',
      },
    ],
  }),
  'n1-u1': lesson('A project in trouble', 'Editor', 'editor', 'を余儀なくされる · とは限らない', [
    () =>
      pair(
        '資金難で/しきんなんで/due_to_funding_problems 会社は/かいしゃは/the_company どうなりましたか？/どうなりましたか/what_happened|How has the funding shortage affected the company?',
        'Report a difficult decision',
        '計画の凍結/けいかくのとうけつ/freezing_the_project',
        '市場からの撤退/しじょうからのてったい/leaving_the_market',
        [
          'を余儀なくされました/をよぎなくされました/was_forced_into',
          'The company was forced into @.',
          'Noun + を余儀なくされる presents the action as unavoidable because of outside pressure.',
          '厳しい/きびしい/tough 状況ですね。/じょうきょうですね/situation|A tough situation, then.',
          'expectant',
        ],
        [
          'を決めました/をきめました/decided_on',
          'The company decided on @.',
          '決めました reports the decision without claiming the company had no alternative.',
          '理由も/りゆうも/the_reason_too 取材しましょう。/しゅざいしましょう/let’s_investigate|Let’s ask what led to the decision.',
        ],
      ),
    () =>
      pair(
        '安全を/あんぜんを/safety 最優先にすると、/さいゆうせんにすると/if_we_prioritize イベントは？/いべんとは/what_about_the_event|If safety comes first, what happens to the event?',
        'Qualify the headline',
        '中止になる/ちゅうしになる/be_cancelled',
        '延期になる/えんきになる/be_postponed',
        [
          'とは限りません/とはかぎりません/isn’t_a_given',
          'It won’t necessarily @.',
          'Plain clause + とは限らない challenges a general assumption while leaving the possibility open.',
          '断定は/だんていは/a_definitive_claim 避けましょう。/さけましょう/let’s_avoid|Let’s avoid a definite headline.',
        ],
        [
          '見込みです/みこみです/is_expected',
          'It’s expected to @.',
          'A plain verb before 見込みです reports the likely outcome.',
          '見通しとして/みとおしとして/as_a_forecast 書きます。/かきます/I’ll_write|I’ll report that as the expected outcome.',
        ],
      ),
    () =>
      pair(
        '資金が/しきんが/funds 戻れば/もどれば/if_they_return 再開できますか？/さいかいできますか/can_they_resume|Can they resume if funding returns?',
        'Describe the prospects',
        'すぐ再開できる/すぐさいかいできる/resume_immediately',
        '年内に再開できる/ねんないにさいかいできる/resume_this_year',
        [
          'とは限りません/とはかぎりません/isn’t_guaranteed',
          'There’s no guarantee they can @.',
          'できる expresses ability. とは限りません puts that whole possibility in doubt.',
          '課題を/かだいを/the_obstacles 確認します。/かくにんします/I’ll_check|I’ll check what obstacles remain.',
          'expectant',
        ],
        [
          'はずです/-/should_be_possible',
          'They should be able to @.',
          'はずです signals a confident expectation based on what you know.',
          '根拠も/こんきょも/the_basis_too 教えてください。/おしえてください/please_tell_me|What makes you think so?',
        ],
      ),
  ], {
    forms: [
      {
        label: '〜を余儀なくされる',
        slot: 'Action noun',
        attach: '+ を余儀なくされる',
        feel: 'Says circumstances forced the subject to take an action.',
        exampleStem: '計画の凍結',
        exampleEnd: 'を余儀なくされました',
        exampleEn: 'The company was forced to freeze the project.',
      },
      {
        label: '〜とは限らない',
        slot: 'Plain clause',
        attach: '+ とは限らない',
        feel: 'Pushes back on a conclusion that seems certain.',
        exampleStem: '中止になる',
        exampleEnd: 'とは限りません',
        exampleEn: 'It won’t necessarily be cancelled.',
      },
    ],
    moments: [
      {
        tag: 'FORCED DECISION',
        prompt: 'Editor: What did the funding shortage force them to do?',
        stem: '計画の凍結',
        end: 'を余儀なくされました',
        caption: 'Had no choice',
      },
      {
        tag: 'UNCERTAIN OUTCOME',
        prompt: 'Editor: Does putting safety first mean cancellation?',
        stem: '中止になる',
        end: 'とは限りません',
        caption: 'Leave room for doubt',
      },
    ],
  }),
  'n1-u2': lesson('Before the press conference', 'Editor', 'editor', '発覚する · ないとも限らない', [
    () =>
      pair(
        '何が/なにが/what 明らかになりましたか？/あきらかになりましたか/has_come_to_light|What has come to light?',
        'Separate fact from suspicion',
        '不祥事/ふしょうじ/misconduct',
        '隠蔽/いんぺい/a_cover-up',
        [
          'が発覚しました/がはっかくしました/came_to_light',
          '@ has come to light.',
          '発覚する reports that a hidden, usually unwelcome fact has been exposed.',
          '事実として/じじつとして/as_fact 報じます。/ほうじます/I’ll_report|I’ll report it as established fact.',
        ],
        [
          'が疑われています/がうたがわれています/is_suspected',
          '@ is suspected.',
          '疑われています indicates suspicion. It leaves the allegation unconfirmed.',
          '裏を取りましょう。/うらをとりましょう/let’s_verify_it|Let’s get confirmation.',
          'expectant',
        ],
      ),
    () =>
      pair(
        '社長は/しゃちょうは/the_president 会見で/かいけんで/at_the_press_conference どうしますか？/どうしますか/what_will_they_do|What will the president do at the press conference?',
        'Weigh a possibility',
        '辞任し/じにんし/resign',
        '釈明し/しゃくめいし/give_an_explanation',
        [
          'ないとも限りません/ないともかぎりません/can’t_rule_it_out',
          'We can’t rule out the possibility that the president will @.',
          'Start with the negative 辞任しない or 釈明しない. とも限らない adds a second negative and leaves a possibility open.',
          '可能性として/かのうせいとして/as_a_possibility 触れましょう。/ふれましょう/let’s_mention|Let’s mention it as a possibility.',
          'expectant',
        ],
        [
          'ます/-/will',
          'The president will @.',
          'ます makes a direct assertion. Use it here only if you have confirmation.',
          '確定ですか？/かくていですか/is_it_confirmed|Is that confirmed?',
          'shocked',
        ],
      ),
    () =>
      pair(
        'その説明は/そのせつめいは/that_explanation どう受け取られますか？/どううけとられますか/how_will_it_be_received|How might people interpret that explanation?',
        'Anticipate the public reaction',
        '責任逃れ/せきにんのがれ/dodging_responsibility',
        '隠蔽/いんぺい/a_cover-up',
        [
          'と思われないとも限りません/とおもわれないともかぎりません/could_be_seen_as',
          'There’s a chance people will see it as @.',
          '思われる means “be seen as”. Its negative + とも限りません raises a cautious concern.',
          '表現を/ひょうげんを/the_wording 見直しましょう。/みなおしましょう/let’s_review|Let’s review the wording.',
          'expectant',
        ],
        [
          'と思われるでしょう/とおもわれるでしょう/will_probably_be_seen_as',
          'People will probably see it as @.',
          'でしょう predicts a likely interpretation. The double negative is much more tentative.',
          '反発に/はんぱつに/for_a_backlash 備えましょう。/そなえましょう/let’s_prepare|Let’s prepare for a backlash.',
          'unimpressed',
        ],
      ),
  ], {
    forms: [
      {
        label: '〜が発覚する',
        slot: 'Hidden issue',
        attach: '+ が発覚する',
        feel: 'Reports that misconduct or another hidden problem came to light.',
        exampleStem: '不祥事',
        exampleEnd: 'が発覚しました',
        exampleEn: 'Misconduct has come to light.',
      },
      {
        label: '〜ないとも限らない',
        slot: 'Verb in ない-form',
        attach: '+ とも限らない',
        feel: 'Says you cannot rule out the outcome named by the verb.',
        exampleStem: '辞任し',
        exampleEnd: 'ないとも限りません',
        exampleEn: 'We can’t rule out a resignation.',
      },
    ],
    moments: [
      {
        tag: 'CONFIRMED',
        prompt: 'Editor: What came to light?',
        stem: '不祥事',
        end: 'が発覚しました',
        caption: 'Report the discovery',
      },
      {
        tag: 'STILL POSSIBLE',
        prompt: 'Editor: Could the president resign?',
        stem: '辞任し',
        end: 'ないとも限りません',
        caption: 'Keep the possibility open',
      },
    ],
  }),
};
function pair(incoming, goal, a, b, left, right) {
  const options = [left, right];
  return turn(
    incoming,
    goal,
    [a, b],
    options.map(([s, , note]) => [s, note]),
    (word, w, f) => {
      const [, template, note, reaction, mood = 'happy'] = options[f];
      const en = template.replace('@', word);
      return [en[0].toUpperCase() + en.slice(1), reaction, mood, note];
    },
  );
}

// Two follow-up scenarios per topic:
//   1 (transfer): new context & speaker, reply English hidden before sending
//   2 (recall): third context & speaker, English hidden and both word + form unlocked
const FOLLOWUPS = {
  'n5-u1': [
    scenario('At the izakaya', 'Clerk', 'clerk', 'Izakaya counter', 'transfer', [
      () =>
        turn(
          'すみません！/すみません/sorry 生ビール/なまびーる/draft_beer が今切れていて…/がいまきれていて/is_out_right_now 瓶ビール/びんびーる/bottled_beer か/-/or ウーロン茶/うーろんちゃ/oolong_tea ならあります。/ならあります/we_do_have|Sorry, draft beer is out right now. We do have bottled beer or oolong tea.',
          'Accept a backup drink',
          ['瓶ビール/びんびーる/bottled_beer', 'ウーロン茶/うーろんちゃ/oolong_tea'],
          [
            [choices[0][0], 'がいい names a strong preference. Switch to でいい to reassure the clerk that a backup is fine.'],
            [choices[1][0], 'Here the clerk is apologizing, so でいい warmly signals that the substitute works.'],
          ],
          (x, w, f) => [
            choose(x, f),
            (f ? 'ありがとうございます！/ありがとうございます/thank_you ' : 'かしこまりました！/かしこまりました/certainly ') +
              (w ? 'ウーロン茶/うーろんちゃ/oolong_tea' : '瓶ビール/びんびーる/bottled_beer') +
              ' をお持ちしますね。/をおもちしますね/I’ll_bring_right_away|' +
              (f ? 'Thank you! ' : 'Certainly! ') +
              `I’ll bring ${x} right over.`,
            'happy',
            f
              ? 'Because your first choice was sold out, でいい reassures the clerk.'
              : 'がいい works as a new pick, while でいい softens an out-of-stock moment.',
          ],
        ),
      () =>
        turn(
          'ほかに/-/anything_else 必要なものは/ひつようなものは/things_you_need ありますか？/ありますか/do_you_have|Is there anything else you need at the table?',
          'Ask the clerk for an item',
          ['取り皿/とりざら/small_plates', 'お冷や/おひや/iced_water'],
          ask,
          (x, w, f) => [
            `Could we have ${x}, please?`,
            (w ? 'お冷や/おひや/iced_water' : '取り皿/とりざら/small_plates') +
              ' ですね。/ですね/understood すぐ/-/right_away お持ちします！/おもちします/I’ll_bring_it|' +
              `${w ? 'Iced water' : 'Small plates'}, got it. Right away!`,
            'happy',
            f
              ? 'お願いします is a natural polite request at any restaurant.'
              : 'をください directly and politely asks staff for an item.',
          ],
        ),
    ]),
    scenario('Birthday dinner', 'Ken', 'ken', 'Birthday treat', 'recall', [
      () =>
        turn(
          '誕生日/たんじょうび/birthday おめでとう！/おめでとう/congratulations ラーメン/らーめん/ramen と/-/and すし/-/sushi どっち/どっち/which_one にする？/にする/shall_we_go_with|Happy birthday! Ramen or sushi — which one?',
          'Tell Ken what you want',
          ['ラーメン/らーめん/ramen', 'すし/-/sushi'],
          choices,
          (x, w, f) => [
            choose(x, f),
            f
              ? 'えっ、/えっ/huh 誕生日なのに/たんじょうびなのに/even_on_your_birthday それでいいの？/それでいいの/is_that_all|Huh, on your birthday? Are you just settling?'
              : (w ? 'すし/-/sushi' : 'ラーメン/らーめん/ramen') +
                ' だね！/だね/it_is うまい店/うまいみせ/great_place 予約するよ！/よやくするよ/I’ll_book|Great pick! I’ll book a great spot!',
            f ? 'unimpressed' : 'happy',
            f
              ? 'When a friend treats you on your birthday, でいい sounds lukewarm.'
              : 'がいい lets Ken know you’re genuinely excited about his treat.',
          ],
        ),
      () =>
        turn(
          'お店に/おみせに/at_the_shop 着いたよ！/ついたよ/we_arrived 先に/さきに/first 店員さん/てんいんさん/staff に頼む？/にたのむ/want_to_ask|We’re here! Want to ask the staff for something first?',
          'Make a polite request',
          ['メニュー/めにゅー/the_menu', 'お水/おみず/water'],
          ask,
          (x, w, f) => [
            `Could I have ${x}, please?`,
            'はい、/はい/sure すぐ/-/right_away お持ちします！/おもちします/I’ll_bring_it|Sure, I’ll bring that right out!',
            'happy',
            f
              ? 'お願いします keeps the request smooth and polite.'
              : 'をください cleanly requests an item at the table.',
          ],
        ),
    ]),
  ],

  'n5-u2': [
    scenario('At the ramen shop', 'Clerk', 'clerk', 'Cash-only counter', 'transfer', [
      () =>
        turn(
          'すみません、/すみません/sorry 券売機は/けんばいきは/ticket_machine 現金だけ/げんきんだけ/cash_only なんです。/なんです/it_is|Sorry, our ticket machine is cash only.',
          'Check whether you have enough',
          ['百円/ひゃくえん/a_hundred_yen', '小銭/こぜに/coins'],
          [
            ['が足ります/がたります/is_enough', 'が足ります confirms you have enough cash for the machine.'],
            ['が足りません/がたりません/is_short', 'が足りません tells staff you are short on cash or coins.'],
          ],
          (x, w, f) => [
            `I ${f ? 'don’t ' : ''}have enough ${x}.`,
            f
              ? '両替/りょうがえ/breaking_a_bill できますよ！/できますよ/we_can_do|We can break a bill for you!'
              : 'よかった！/よかった/great 食券を/しょっけんを/meal_ticket どうぞ。/どうぞ/go_ahead|Great! Go ahead with your ticket.',
            'happy',
            f
              ? 'Saying が足りません prompts the clerk to help with change.'
              : 'が足ります confirms you can pay at the machine.',
          ],
        ),
      () =>
        turn(
          '紙エプロン/かみえぷろん/paper_apron と/-/and 領収書/りょうしゅうしょ/formal_receipt は/-/as_for いりますか？/いりますか/do_you_need|Do you need a paper apron or a receipt?',
          'Accept or decline an extra',
          ['紙エプロン/かみえぷろん/a_paper_apron', '領収書/りょうしゅうしょ/a_receipt'],
          [
            ask[1],
            ['はいりません/-/I_don’t_need', 'はいりません politely turns down an optional extra.'],
          ],
          (x, w, f) => [
            f ? `I don’t need ${x}.` : `I’d like ${x}, please.`,
            (w ? '領収書/りょうしゅうしょ/receipt' : '紙エプロン/かみえぷろん/paper_apron') +
              (f ? ' はなしですね。/はなしですね/without_it_then|No ' : ' ですね。/ですね/understood|One ') +
              (w ? 'receipt' : 'apron') +
              ', got it.',
            'expectant',
            f
              ? 'Use はいりません to decline extras — never 足りません.'
              : 'お願いします politely accepts the item.',
          ],
        ),
    ]),
    scenario('Splitting lunch', 'Ken', 'ken', 'Konbini lunch run', 'recall', [
      () =>
        turn(
          'お弁当/おべんとう/bento と/-/and お茶で/おちゃで/and_tea 八百円/はっぴゃくえん/eight_hundred_yen だよ。/だよ/it_is 大丈夫？/だいじょうぶ/are_you_good|The bento and tea come to 800 yen. Are you good?',
          'Tell Ken about your cash',
          ['千円/せんえん/a_thousand_yen', '現金/げんきん/cash'],
          [
            ['が足ります/がたります/is_enough', 'が足ります confirms you have enough money.'],
            ['が足りません/がたりません/is_short', 'が足りません lets Ken know you are short.'],
          ],
          (x, w, f) => [
            `I ${f ? 'don’t ' : ''}have enough ${x}.`,
            f
              ? 'じゃあ、/じゃあ/then 俺が/おれが/I 貸すよ！/かすよ/will_lend_you|No problem, I’ll spot you!'
              : 'よかった！/よかった/great 先に/さきに/ahead レジに/れじに/to_the_register 行こう。/いこう/let’s_go|Nice! Let’s head to the register.',
            'happy',
            f
              ? 'が足りません clearly tells your friend you are short on cash.'
              : 'が足ります confirms you can cover the total.',
          ],
        ),
      () =>
        turn(
          '店員さんが/てんいんさんが/the_clerk お箸と/おはしと/chopsticks_and 袋/ふくろ/bag どうするって/どうするって/is_asking_about 聞いてるよ。/きいてるよ/asking|The clerk is asking about chopsticks and a bag.',
          'Answer about the extras',
          ['お箸/おはし/chopsticks', '袋/ふくろ/a_bag'],
          [
            ask[1],
            ['はいりません/-/I_don’t_need', 'はいりません politely declines the item.'],
          ],
          (x, w, f) => [
            f ? `I don’t need ${x}.` : `I’d like ${x}, please.`,
            '了解！/りょうかい/got_it 店員さんに/てんいんさんに/to_the_clerk 伝えるね。/つたえるね/I’ll_tell|Got it, I’ll tell the clerk.',
            'happy',
            f
              ? 'はいりません cleanly turns down chopsticks or a bag.'
              : 'お願いします asks for the item politely.',
          ],
        ),
    ]),
  ],

  'n4-u1': [
    scenario('Before the dinner date', 'Mika', 'mika', 'Outside the restaurant', 'transfer', [
      () =>
        pair(
          '駅に/えきに/at_the_station 着いたよ！/ついたよ/I_arrived 人気の/にんきの/popular 店だけど/みせだけど/spot_but 入れるかな？/はいれるかな/can_we_get_in|I’m at the station! It’s a popular place — can we get in?',
          'Update Mika on the table',
          '席/せき/a_table',
          '個室/こしつ/a_private_room',
          [
            'が空いている/があいている/happens_to_be_open',
            '@ happens to be open.',
            '空いている reports an open seat by chance, without saying you booked ahead.',
            'えっ、/えっ/wait たまたま？/たまたま/just_by_luck|Wait — just by luck?!',
            'unimpressed',
          ],
          [
            'が予約してある/がよやくしてある/has_been_booked',
            '@ has already been booked.',
            '予約してある shows you arranged it deliberately ahead of time.',
            'さすが！/さすが/as_expected 楽しみ！/たのしみ/excited|Nice planning! I can’t wait!',
          ],
        ),
      () =>
        pair(
          '今日/きょう/today すごく/すごく/really 暑いね。/あついね/it’s_hot 部屋は/へやは/the_room 大丈夫？/だいじょうぶ/is_it_okay|It’s so hot today. Is the room okay?',
          'Describe the room setup',
          'エアコン/えあこん/the_AC',
          '扇風機/せんぷうき/the_fan',
          [
            'がついている/がついている/is_running',
            '@ is running.',
            'ついている describes the current state — it can even sound left on by accident.',
            '消し忘れたの？/けしわすれたの/did_you_forget_to_turn_it_off|Did you leave it on by mistake?',
            'unimpressed',
          ],
          [
            'がつけてある/がつけてある/was_turned_on_ahead',
            '@ has been turned on ahead of time.',
            'つけてある shows you turned it on deliberately so the room would be cool.',
            '気が利くね！/きがきくね/how_thoughtful|How thoughtful!',
          ],
        ),
    ]),
    scenario('Setting up the meeting room', 'Manager', 'boss', 'Before the 10:00 briefing', 'recall', [
      () =>
        pair(
          '会議の/かいぎの/meeting 準備は/じゅんびは/preparation どうなってる？/どうなってる/how_is_it_going|How’s the setup for the meeting?',
          'Report on the materials',
          '資料/しりょう/the_handouts',
          '名簿/めいぼ/the_roster',
          [
            'が並んでいる/がならんでいる/are_lined_up',
            '@ are lined up.',
            '並んでいる passively reports what you see, without highlighting your preparation.',
            '君が/きみが/you 準備したんじゃないの？/じゅんびしたんじゃないの/didn’t_you_prepare_it|Didn’t you set them out yourself?',
            'unimpressed',
          ],
          [
            'が並べてある/がならべてある/have_been_laid_out',
            '@ have been laid out ahead of time.',
            '並べてある reports a deliberate setup waiting for everyone.',
            '仕事が/しごとが/your_work 早いね！/はやいね/is_fast|Quick work, thanks!',
          ],
        ),
      () =>
        pair(
          '帰る前に/かえるまえに/before_leaving 確認して。/かくにんして/please_check 鍵は/かぎは/the_lock どう？/どう/how_is_it|Check before you head out — how’s the lock?',
          'Confirm lockup',
          '裏口/うらぐち/the_back_door',
          '倉庫/そうこ/the_storage_room',
          [
            'が閉まっている/がしまっている/is_closed',
            '@ is closed.',
            '閉まっている describes the state without confirming you locked it yourself.',
            'ちゃんと/ちゃんと/properly 確認してきて。/かくにんしてきて/go_double_check|Go double-check it properly.',
            'unimpressed',
          ],
          [
            'が閉めてある/がしめてある/has_been_locked',
            '@ has been locked up.',
            '閉めてある reassures your manager that it was intentionally locked.',
            'よし、/よし/good お疲れさま！/おつかれさま/good_work|Good, have a safe trip home!',
          ],
        ),
    ]),
  ],

  'n4-u2': [
    scenario('The missing dessert', 'Ken', 'ken', 'Sharehouse fridge', 'transfer', [
      () =>
        pair(
          'あれ？/あれ/huh 冷蔵庫の/れいぞうこの/fridge’s デザート、/でざーと/dessert 知らない？/しらない/do_you_know|Hey, have you seen my dessert from the fridge?',
          'Confess what happened',
          'プリン/ぷりん/the_pudding',
          'ケーキ/けーき/the_cake',
          [
            'を食べた/をたべた/ate',
            'I ate @.',
            'Plain past 食べた states the fact flatly, with zero remorse.',
            'なんで/なんで/why そんなに/そんなに/so 堂々としてるの？！/どうどうとしてるの/unbothered|Why are you acting so shameless about it?!',
            'shocked',
          ],
          [
            'を食べちゃった/をたべちゃった/accidentally_ate',
            'Oops, I went and ate @!',
            'ちゃった adds accidental oops and regret to soften the confession.',
            'もう！/もう/geez 今度/こんど/next_time 買って返してよ。/かってかえしてよ/buy_me_another|Geez! Buy me a replacement next time.',
            'expectant',
          ],
        ),
      () =>
        pair(
          '台所から/だいどころから/from_the_kitchen すごい音が/すごいおとが/a_loud_crash したけど？/したけど/there_was|I heard a loud crash from the kitchen — what happened?',
          'Admit the mishap',
          'コップ/こっぷ/a_cup',
          'お皿/おさら/a_plate',
          [
            'を割ってしまった/をわってしまった/unfortunately_broke',
            'Unfortunately I broke @.',
            'てしまった conveys regret in a fuller, slightly less casual register.',
            'けがは/けがは/injury ない？/ない/none|Are you hurt?',
          ],
          [
            'を割っちゃった/をわっちゃった/went_and_broke',
            'Oops, I broke @!',
            'ちゃった is the everyday spoken contraction of てしまった.',
            'あちゃー、/あちゃー/oh_no 片付け手伝うよ。/かたづけてつだうよ/I’ll_help_clean_up|Oh no, I’ll help you clean up.',
          ],
        ),
    ]),
    scenario('Travel slip-up', 'Ken', 'ken', 'Hotel check-in', 'recall', [
      () =>
        pair(
          '電車を/でんしゃを/the_train 降りてから/おりてから/after_getting_off ずっと/ずっと/constantly 探してるけど？/さがしてるけど/looking_for|You’ve been searching your bag since we got off the train — what’s missing?',
          'Say what you left behind',
          '傘/かさ/my_umbrella',
          '充電器/じゅうでんき/my_charger',
          [
            'を忘れた/をわすれた/forgot',
            'I forgot @.',
            '忘れた states the fact plainly without emotional weight.',
            '駅に/えきに/the_station 電話してみようか？/でんわしてみようか/shall_we_call|Should we call the station?',
            'expectant',
          ],
          [
            'を忘れちゃった/をわすれちゃった/accidentally_left',
            'Oh no, I went and left @ behind!',
            '忘れちゃった immediately signals an accidental slip-up.',
            'どんまい！/どんまい/don’t_worry コンビニで/こんびにで/at_the_konbini 買えるよ。/かえるよ/you_can_buy_one|Don’t worry, you can grab one at a konbini.',
          ],
        ),
      () =>
        pair(
          'さっきの/さっきの/from_earlier 画面見て/がめんみて/looking_at_the_screen 固まってるけど、/かたまってけど/you’re_frozen どうした？/どうした/what’s_wrong|You froze looking at your screen — what happened?',
          'Report the accidental delete',
          '写真/しゃしん/the_photo',
          'データ/でーた/the_file',
          [
            'を消してしまった/をけしてしまった/accidentally_deleted',
            'I accidentally deleted @.',
            '消してしまった expresses regret over an unintended action.',
            'ゴミ箱に/ごみばこに/in_the_trash 残ってない？/のこってない/isn’t_it_still_there|Isn’t it still in the trash folder?',
            'expectant',
          ],
          [
            'を消しちゃった/をけしちゃった/went_and_deleted',
            'Oops, I went and deleted @!',
            '消しちゃった contracts 消してしまった for casual speech.',
            'えっ！/えっ/what すぐ/すぐ/right_away 復元しよう！/ふくげんしよう/let’s_restore_it|What?! Let’s restore it right now!',
            'shocked',
          ],
        ),
    ]),
  ],

  'n3-u1': [
    scenario('Stuck on the highway', 'Client', 'client', 'Before a client visit', 'transfer', [
      () =>
        pair(
          'お時間ですが、/おじかんですが/it’s_time 今どちらでしょうか？/いまどちらでしょうか/where_are_you_now|It’s time for our meeting — where are you right now?',
          'Explain the cause of the delay',
          '事故渋滞/じこじゅうたい/an_accident_traffic_jam',
          '電車の遅延/でんしゃのちえん/a_train_delay',
          [
            'で遅れました/でおくれました/delayed_me',
            'I was delayed because of @.',
            'Cause + で reports the reason neutrally and professionally.',
            '承知しました。/しょうちしました/understood お気をつけて。/おきをつけて/please_be_careful|Understood. Please travel safely.',
          ],
          [
            'のせいで遅れました/のせいでおくれました/was_to_blame',
            'I was delayed due to @.',
            'のせいで puts overt blame on the cause — stronger and less neutral with clients.',
            'なるほど、/なるほど/I_see では少し/ではすこし/then_a_little お待ちします。/おまちします/we’ll_wait|I see. We’ll wait a few minutes then.',
            'expectant',
          ],
        ),
      () =>
        pair(
          '十時の/じゅうじの/ten_o’clock 開始には/かいしには/for_the_start どうでしょうか？/どうでしょうか/how_does_it_look|How does it look for the 10:00 start?',
          'Update your ETA',
          '打ち合わせ/うちあわせ/the_meeting',
          '開始時刻/かいしじこく/the_start_time',
          [
            'にはギリギリ間に合います/にはぎりぎりまにあいます/will_barely_make_it',
            'I will just barely make @.',
            'に marks the cutoff; ギリギリ間に合う means making it with seconds to spare.',
            'よかった、/よかった/glad_to_hear 会議室で/かいぎしつで/in_the_meeting_room お待ちしています。/おまちしています/we’ll_wait|Glad to hear it — we’ll wait in the meeting room.',
          ],
          [
            'には遅刻しそうです/にはちこくしそうです/looks_like_I’ll_be_late',
            'It looks like I’ll be late for @.',
            '遅刻しそう warns politely that you will miss the cutoff.',
            'では十五分ほど/ではじゅうごふんほど/about_15_minutes 後ろ倒しにしましょう。/うしろだおしにしましょう/let’s_push_back|Let’s push the start back by 15 minutes.',
            'expectant',
          ],
        ),
    ]),
    scenario('Caught at the café', 'Mika', 'mika', 'Thirty minutes late', 'recall', [
      () =>
        pair(
          '三十分も/さんじゅっぷんも/thirty_whole_minutes 遅れたのに、/おくれたのに/even_though_late パンケーキの/ぱんけーきの/pancake 話してる場合？/はなしてるばあい/time_to_talk|You’re 30 minutes late — is this really the time to talk about pancakes?',
          'Respond to Mika calling you out',
          '甘い話/あまいはなし/sweet_talk',
          '別の話題/べつのわだい/another_topic',
          [
            'でごまかす/でごまかす/deflect_with',
            'I’ll deflect it with @.',
            'Method + でごまかす means trying to dodge blame with a distraction.',
            'ちょっと、/ちょっと/hey ちゃんと/ちゃんと/properly 謝ってよ！/あやまってよ/apologize|Hey! Apologize properly!',
            'unimpressed',
          ],
          [
            'でごまかさない/でごまかさない/won’t_deflect_with',
            'I won’t deflect it with @.',
            'ごまかさない owns up cleanly instead of dodging.',
            'うん、/うん/okay じゃあ許す！/じゃあゆるす/then_I_forgive_you|Okay, forgiven then!',
          ],
        ),
      () =>
        pair(
          'もう/もう/already 十一時半だよ！/じゅういちじはんだよ/eleven-thirty 帰り/かえり/heading_home 大丈夫？/だいじょうぶ/will_you_make_it|It’s 11:30 already! Will you make it home?',
          'Predict whether you’ll make it',
          '終電/しゅうでん/the_last_train',
          '最終バス/さいしゅうばす/the_last_bus',
          [
            'にはギリギリ間に合う/にはぎりぎりまにあう/will_just_make_it',
            'I’ll barely make @.',
            'に + ギリギリ間に合う marks making a tight deadline.',
            '急いで！/いそいで/hurry 気をつけてね。/きをつけてね/take_care|Hurry! Get home safe.',
          ],
          [
            'には遅刻しそう/にはちこくしそう/will_probably_miss',
            'Looks like I’ll miss @.',
            '遅刻しそう signals that you likely won’t arrive in time.',
            'タクシーで/たくしーで/by_taxi 帰ろう！/かえろう/let’s_go_home|Better grab a taxi!',
            'shocked',
          ],
        ),
    ]),
  ],

  'n3-u2': [
    scenario('A cheap apartment', 'Clerk', 'clerk', 'Apartment viewing', 'transfer', [
      () =>
        pair(
          '駅徒歩三分/えきとほさんぷん/three_min_from_station ですが、/ですが/but エレベーターなしの/えれべーたーなしの/no_elevator 五階なんです。/ごかいなんです/fifth_floor|It’s three minutes from the station, but it’s on the 5th floor with no elevator.',
          'React to the catch',
          '家賃/やちん/the_rent',
          '礼金/れいきん/the_key_money',
          [
            'が安いわけですね/がやすいわけですね/no_wonder_it’s_cheap',
            'No wonder @ is so low!',
            'わけですね clicks the new fact together with what seemed puzzling.',
            'そうなんです！/そうなんです/that’s_right 納得されますよね。/なっとくされますよね/makes_sense_right|Exactly! It makes sense once you hear why.',
          ],
          [
            'が安いわけじゃないんですね/がやすいわけじゃないんですね/not_actually_cheap',
            'So it’s not that @ is cheap.',
            'わけじゃない denies the premise — surprising the agent who offered a low price.',
            'えっ、/えっ/wait これでも/これでも/even_at_this_price 高いですか？/たかいですか/expensive|Wait, is this still expensive?',
            'unimpressed',
          ],
        ),
      () =>
        pair(
          '毎日/まいにち/every_day 五階まで/ごかいまで/up_to_the_fifth_floor 歩くのは/あるくのは/walking きついですか？/きついですか/tough|Does walking up five flights every day sound rough?',
          'Clarify how you feel',
          '階段/かいだん/stairs',
          '運動/うんどう/exercise',
          [
            'が嫌いなわけじゃない/がきらいなわけじゃない/not_that_I_hate',
            'It’s not that I dislike @.',
            'な-adjective + わけじゃない softens the concern without flatly rejecting it.',
            'それなら/それなら/in_that_case ぜひ/ぜひ/by_all_means ご検討ください！/ごけんとうください/please_consider|In that case, definitely consider it!',
          ],
          [
            'が嫌いなんだ/がきらいなんだ/I_actually_dislike',
            'I actually dislike @.',
            'なんだ confirms the dislike directly.',
            'では/では/then 別の物件を/べつのぶっけんを/another_listing 探しましょう。/さがしましょう/let’s_find|Let’s look at another listing then.',
            'expectant',
          ],
        ),
    ]),
    scenario('An empty office', 'Ken', 'ken', 'Friday morning Slack', 'recall', [
      () =>
        pair(
          '今日/きょう/today みんな/みんな/everyone リモート勤務/りもーときんむ/remote_work なんだって。/なんだって/I_heard|I heard everyone is working remotely today.',
          'Connect the clue',
          'オフィス/おふぃす/the_office',
          '会議室/かいぎしつ/the_meeting_room',
          [
            'が静かなわけだ/がしずかなわけだ/no_wonder_it’s_quiet',
            'No wonder @ is so quiet.',
            'わけだ expresses the “aha, that explains it” realization.',
            'ね、/ね/right 貸し切り状態だよ！/かしきりじょうたいだよ/all_to_ourselves|Right? We have the whole place to ourselves!',
          ],
          [
            'が静かなわけじゃない/がしずかなわけじゃない/not_that_it’s_quiet',
            'It’s not that @ is quiet.',
            'わけじゃない pushes back on the assumption.',
            'あれ、/あれ/huh そっちは/そっちは/over_there にぎやかなの？/にぎやかなの/noisy|Oh, is it busy on your floor?',
            'expectant',
          ],
        ),
      () =>
        pair(
          '返信/へんしん/reply 短かったから/みじかかったから/was_short 怒ってるのかなって/おこってるのかなって/wondered_if_mad 心配したよ。/しんぱいしたよ/worried|Your reply was short, so I worried you were upset.',
          'Clear up Ken’s worry',
          '怒っている/おこっている/angry',
          '不満がある/ふまんがある/unhappy',
          [
            'わけじゃないよ/わけじゃないよ/it’s_not_that',
            'It’s not that I’m @.',
            'Clause + わけじゃない gently clears up a friend’s wrong assumption.',
            'よかった！/よかった/relieved 安心したよ。/あんしんしたよ/I’m_relieved|Phew, what a relief!',
          ],
          [
            'んだよね/んだよね/actually_am',
            'Actually, I am @.',
            'んだよね confirms the worry instead of denying it.',
            'えっ、/えっ/wait 何があったの？/なにがあったの/what_happened 話して！/はなして/tell_me|Wait, what happened? Tell me!',
            'shocked',
          ],
        ),
    ]),
  ],

  'n2-u1': [
    scenario('Press inquiry on the phone', 'Client', 'client', 'External call', 'transfer', [
      () =>
        pair(
          '担当者の/たんとうしゃの/the_contact’s 連絡先と/れんらくさきと/contact_info 金額を/きんがくを/the_amount 教えていただけますか？/おしえていただけますか/could_you_tell_us|Could you share the contact details and contract amount?',
          'Respond professionally',
          '個人情報/こじんじょうほう/personal_information',
          '内部資料/ないぶしりょう/internal_documents',
          [
            'はお答えしかねます/はおこたえしかねます/cannot_disclose',
            'I’m afraid we cannot comment on @.',
            'Verb stem + かねます gives a firm, polite business refusal.',
            '失礼いたしました。/しつれいいたしました/my_apologies 公式発表を/こうしきはっぴょうを/official_release 待ちます。/まちます/we’ll_wait|My apologies. We’ll wait for the official release.',
          ],
          [
            'はお答えできます/はおこたえできます/can_disclose',
            'We can share @.',
            'できます agrees to disclose the information.',
            '助かります！/たすかります/appreciated すぐ/すぐ/immediately 記事にしますね。/きじにしますね/we’ll_publish|Thanks! We’ll put that straight in the article.',
            'shocked',
          ],
        ),
      () =>
        pair(
          '確認前の/かくにんまえの/unverified 数字を/すうじを/numbers メールに/めーるに/in_the_email 書いてもいいですか？/かいてもいいですか/may_I_write|Is it okay to include the unverified numbers in the email?',
          'Warn about the risk',
          '大きな誤解/おおきなごかい/a_major_misunderstanding',
          '情報漏えい/じょうほうろうえい/an_information_leak',
          [
            'を招きかねません/をまねきかねません/could_trigger',
            'That could easily trigger @.',
            'Verb stem + かねません warns of a serious negative possibility.',
            'ご指摘/ごしてき/your_point ありがとうございます。/ありがとうございます/thank_you 確認後に/かくにんごに/after_checking 送ります。/おくります/I’ll_send|Good catch — I’ll verify first before sending.',
          ],
          [
            'を招きます/をまねきます/will_trigger',
            'That will definitely cause @.',
            'Plain ます states it as a certainty rather than a cautious risk warning.',
            'そこまで/そこまで/that_bad 危険なんですね！/きけんなんですね/is_it_that_risky|It’s that dangerous?!',
            'shocked',
          ],
        ),
    ]),
    scenario('An unverified scoop', 'Editor', 'editor', 'Newsroom deadline', 'recall', [
      () =>
        pair(
          '裏付けは/うらづけは/verification まだだけど、/まだだけど/not_yet 今夜/こんや/tonight 公開に/こうかいに/publishing 同意してくれる？/どういしてくれる/will_you_agree|We don’t have verification yet — will you sign off on publishing tonight?',
          'Accept or refuse formally',
          '今夜の公開/こんやのこうかい/publishing_tonight',
          '事前の約束/じぜんのやくそく/an_early_commitment',
          [
            'は承諾しかねます/はしょうだくしかねます/cannot_approve',
            'I’m afraid I cannot approve @.',
            '承諾しかねます declines firmly and politely.',
            'わかった、/わかった/understood 明日まで/あしたまで/until_tomorrow 裏を取ろう。/うらをとろう/let’s_verify|Understood, let’s verify by tomorrow.',
          ],
          [
            'は承諾できます/はしょうだくできます/can_approve',
            'I can approve @.',
            '承諾できます gives the green light without verification.',
            'よし、/よし/alright すぐ/すぐ/right_away 出稿しよう！/しゅっこうしよう/let’s_send_to_press|Alright, sending it to press!',
            'shocked',
          ],
        ),
      () =>
        pair(
          'もし/もし/if 誤報だったら/ごほうだったら/it’s_a_false_report どうなるかな？/どうなるかな/what_would_happen|What happens if the tip turns out to be wrong?',
          'Flag the risk',
          '読者の信頼/どくしゃのしんらい/reader_trust',
          '会社の評価/かいしゃのひょうか/our_company’s_reputation',
          [
            'を失いかねません/をうしないかねません/risk_losing',
            'We risk losing @.',
            '失いかねません warns of a dangerous possible outcome.',
            'たしかに…/たしかに/true 慎重に/しんちょうに/carefully 確認しよう。/かくにんしよう/let’s_check|True — let’s check carefully.',
          ],
          [
            'を失います/をうしないます/will_lose',
            'We will lose @.',
            '失います states the loss as guaranteed rather than a risk.',
            'そんなに/そんなに/that 致命的か…/ちめいてきか/fatal|That fatal, huh…',
            'unimpressed',
          ],
        ),
    ]),
  ],

  'n2-u2': [
    scenario('The merger talks', 'Editor', 'editor', 'Morning briefing', 'transfer', [
      () =>
        pair(
          '二社の/にしゃの/the_two_firms’ 交渉、/こうしょう/talks どこで/どこで/where 止まっているの？/とまっているの/is_it_stuck|Where are the talks between the two companies stuck?',
          'Report the sticking point',
          '役員人事/やくいんじんじ/executive_appointments',
          '新しい社名/あたらしいしゃめい/the_new_company_name',
          [
            'は譲れません/はゆずれません/cannot_be_conceded',
            'Neither side will budge on @.',
            '譲れません marks a non-negotiable red line.',
            'そこが/そこが/that’s 焦点か。/しょうてんか/the_sticking_point|So that’s the sticking point.',
            'expectant',
          ],
          [
            'は譲れます/はゆずれます/is_negotiable',
            'They can be flexible on @.',
            '譲れます signals room for concession.',
            'じゃあ/じゃあ/then まだ/まだ/still まとまりそうだね。/まとまりそうだね/could_come_together|Sounds like a deal is still possible then.',
          ],
        ),
      () =>
        pair(
          '最終的な/さいしゅうてきな/final 結論は/けつろんは/conclusion どうなった？/どうなった/how_did_it_end|What was the final outcome?',
          'Summarize the result',
          '合併計画/がっぺいけいかく/the_merger_plan',
          '提携案/ていけいあん/the_partnership_proposal',
          [
            'では合意に達しました/ではごういにたっしました/reached_agreement',
            'They reached agreement on @.',
            '合意に達しました reports a finalized mutual agreement.',
            'よし、/よし/great 速報を/そくほうを/breaking_news 出そう！/だそう/let’s_publish|Great, let’s run the breaking news!',
          ],
          [
            'は白紙に戻りました/ははくしにもどりました/went_back_to_square_one',
            '@ went completely back to square one.',
            '白紙に戻りました reports that the plan collapsed completely.',
            'なんと！/なんと/what 一面を/いちめんを/front_page 差し替えよう！/さしかえよう/let’s_swap|What?! Swap out the front page!',
            'shocked',
          ],
        ),
    ]),
    scenario('Vendor renewal call', 'Client', 'client', 'Contract renewal', 'recall', [
      () =>
        pair(
          '現行の/げんこうの/current 条件では/じょうけんでは/under_the_terms 難しいのですが、/むずかしいのですが/difficult どう進めますか？/どうすすめますか/how_shall_we_proceed|The current terms are tough for us. How would you like to proceed?',
          'Choose a negotiation move',
          '保守費用/ほしゅひよう/maintenance_fees',
          '納入時期/のうにゅうじき/the_delivery_schedule',
          [
            'について妥協案を出します/についてだきょうあんをだします/propose_a_compromise',
            'We will propose a compromise on @.',
            'について妥協案を出す offers constructive middle ground.',
            'ありがとうございます。/ありがとうございます/thank_you ぜひ/ぜひ/please 拝見します。/はいけんします/we’ll_review|Thank you, we’d love to review it.',
          ],
          [
            'を白紙に戻します/をはくしにもどします/scrap_and_reset',
            'We will reset @ from scratch.',
            'を白紙に戻す actively wipes out the existing agreement.',
            '最初から/さいしょから/from_scratch やり直しですか…/やりなおしですか/starting_over|Starting all over from scratch…',
            'shocked',
          ],
        ),
      () =>
        pair(
          'そのほか/そのほか/besides_that 調整できる/ちょうせいできる/adjustable 点はありますか？/てんはありますか/are_there_points|Are there any other points we can adjust?',
          'Clarify your red line',
          '品質基準/ひんしつきじゅん/quality_standards',
          '予算の上限/よさんのじょうげん/the_budget_cap',
          [
            'は譲れません/はゆずれません/is_non-negotiable',
            'We cannot compromise on @.',
            '譲れません draws a clear boundary.',
            '承知しました。/しょうちしました/understood その前提で/そのぜんていで/on_that_basis 調整します。/ちょうせいします/we’ll_adjust|Understood — we’ll adjust within that boundary.',
            'expectant',
          ],
          [
            'は譲れます/はゆずれます/is_flexible',
            'We have some flexibility on @.',
            '譲れます opens room to concede on that term.',
            '助かります！/たすかります/appreciated 話が進みそうです。/はなしがすすみそうです/talks_can_move_forward|That helps — talks can move forward.',
          ],
        ),
    ]),
  ],

  'n1-u1': [
    scenario('Typhoon press release', 'Manager', 'boss', 'Event announcement', 'transfer', [
      () =>
        pair(
          '大型台風が/おおがたたいふうが/major_typhoon 接近しています。/せっきんしています/is_approaching 発表文は/はっぴょうぶんは/the_release どう書きますか？/どうかきますか/how_shall_we_write|A major typhoon is approaching. How should we phrase the announcement?',
          'Draft the formal announcement',
          '開催の中止/かいさいのちゅうし/cancelling_the_event',
          '規模の縮小/きぼのしゅくしょう/scaling_back_the_event',
          [
            'を余儀なくされました/をよぎなくされました/were_forced_into',
            'We were forced into @.',
            'を余儀なくされました conveys that safety left organizers no choice.',
            '無念さが/むねんさが/the_regret しっかり/しっかり/clearly 伝わるね。/つたわるね/comes_through|That conveys the reluctance clearly.',
          ],
          [
            'を決めました/をきめました/decided_on',
            'We decided on @.',
            '決めました sounds matter-of-fact without conveying external force.',
            '少し/すこし/a_little 事務的かな。/じむてきかな/matter-of-fact|Feels a bit dry for a storm cancellation.',
            'unimpressed',
          ],
        ),
      () =>
        pair(
          '中止になれば/ちゅうしになれば/if_cancelled 今後への/こんごへの/future 影響は/えいきょうは/impact 大きいですよね？/おおきいですよね/will_be_huge|If we cancel, the long-term impact will be huge, right?',
          'Qualify the forecast',
          '業績が悪化する/ぎょうせきがあっかする/earnings_will_worsen',
          '客足が落ちる/きゃくあしがおちる/turnout_will_drop',
          [
            'とは限りません/とはかぎりません/won’t_necessarily',
            'It doesn’t necessarily mean @.',
            'とは限りません pushes back against jumping to an absolute conclusion.',
            '冷静な/れいせいな/calm 視点だね。/してんだね/perspective|That’s a level-headed perspective.',
          ],
          [
            'はずです/-/is_bound_to',
            'I expect @.',
            'はずです agrees with a confident prediction instead of hedging.',
            'やはり/やはり/as_expected 厳しいか…/きびしいか/tough|Tough outlook after all…',
            'unimpressed',
          ],
        ),
    ]),
    scenario('Reading a rival’s leak', 'Manager', 'boss', 'Strategy briefing', 'recall', [
      () =>
        pair(
          'ライバル社の/らいばるしゃの/the_rival’s 内部文書に/ないぶぶんしょに/internal_memo なんと/なんと/what 書いてあった？/かいてあった/was_written|What did the leaked memo from our rival say?',
          'Summarize the forced move',
          '事業の縮小/じぎょうのしゅくしょう/downsizing_operations',
          '店舗の閉鎖/てんぽのへいさ/closing_stores',
          [
            'を余儀なくされました/をよぎなくされました/was_forced_into',
            'They were forced into @.',
            'を余儀なくされる signals pressure from circumstances, not a voluntary pivot.',
            '相当/そうとう/considerably 追い詰められているな。/おいつめられているな/backed_into_a_corner|They’re under serious pressure.',
            'expectant',
          ],
          [
            'を決めました/をきめました/decided_on',
            'They decided on @.',
            '決めました reads like a voluntary strategic choice.',
            '自ら/みずから/voluntarily 選んだのか。/えらんだのか/they_chose_it|So they chose it themselves.',
          ],
        ),
      () =>
        pair(
          'じゃあ/じゃあ/so この市場からは/このしじょうからは/from_this_market もう/もう/already いなくなるね？/いなくなるね/they’ll_be_gone|So they’re basically gone from this market for good?',
          'Caution your manager',
          '完全に撤退する/かんぜんにてったいする/pull_out_completely',
          'そのまま終わる/そのままおわる/end_there',
          [
            'とは限りません/とはかぎりません/not_necessarily',
            'They won’t necessarily @.',
            'とは限りません warns against assuming 100% exit.',
            'なるほど、/なるほど/I_see 油断は/ゆだんは/letting_our_guard_down 禁物だな。/きんもつだな/is_dangerous|Good point — we shouldn’t get complacent.',
          ],
          [
            '見込みです/みこみです/are_expected_to',
            'They are expected to @.',
            '見込みです reinforces the assumption that they will exit.',
            'よし、/よし/great 勝ったも/かったも/already_won 同然だな！/どうぜんだな/as_good_as|Great, practically a done deal!',
            'shocked',
          ],
        ),
    ]),
  ],

  'n1-u2': [
    scenario('Whistleblower email', 'Manager', 'boss', 'Compliance desk', 'transfer', [
      () =>
        pair(
          '内部告発の/ないぶこくはつの/whistleblower 調査結果、/ちょうさけっか/audit_findings どうだった？/どうだった/how_did_it_turn_out|How did the audit on the whistleblower email turn out?',
          'Report confirmed vs suspected findings',
          'データ改ざん/でーたかいざん/data_falsification',
          '不正処理/ふせいしょり/improper_accounting',
          [
            'が発覚しました/がはっかくしました/has_been_exposed',
            '@ has come to light.',
            '発覚しました confirms that hidden misconduct was uncovered.',
            'すぐ/すぐ/immediately 対策本部を/たいさくほんぶを/crisis_team 立ち上げよう。/たちあげよう/let’s_form|Let’s spin up a crisis team immediately.',
            'shocked',
          ],
          [
            'が疑われています/がうたがわれています/is_suspected',
            '@ is suspected.',
            '疑われています keeps it at the suspicion stage pending proof.',
            '追加調査を/ついかちょうさを/further_investigation 急ごう。/いそごう/let’s_hurry|Let’s speed up the follow-up audit.',
            'expectant',
          ],
        ),
      () =>
        pair(
          '公表したら/こうひょうしたら/if_we_go_public どんな/どんな/what_kind_of 影響が/えいきょうが/fallout 出るだろう？/でるだろう/might_happen|What fallout could happen once we go public?',
          'Weigh a slim but real risk',
          '役員が辞任し/やくいんがじにんし/executives_resign',
          '取引先が離れ/とりひきさきがはなれ/clients_walk_away',
          [
            'ないとも限りません/ないともかぎりません/can’t_rule_out',
            'We can’t rule out that @.',
            'Verb ない + とも限りません flags a real possibility you must prepare for.',
            '最悪の/さいあくの/worst-case ケースも/けーすも/scenario 想定しておこう。/そうていしておこう/let’s_plan_for|Let’s prepare for the worst case too.',
            'expectant',
          ],
          [
            'ます/-/will',
            '@ will definitely happen.',
            'Direct ます states it as a foregone conclusion.',
            'もう/もう/already 決まったのか？！/きまったのか/is_it_decided|Is it already a done deal?!',
            'shocked',
          ],
        ),
    ]),
    scenario('After the apology broadcast', 'Ken', 'ken', 'Press room wrap-up', 'recall', [
      () =>
        pair(
          '社長の/しゃちょうの/the_president’s 釈明会見、/しゃくめいかいけん/press_briefing 世間は/せけんは/the_public どう見るかな？/どうみるかな/how_will_they_take_it|How do you think the public will take the president’s explanation?',
          'Gauge how it might be read',
          '説明不足/せつめいぶそく/an_inadequate_explanation',
          '責任逃れ/せきにんのがれ/dodging_responsibility',
          [
            'と思われないとも限りません/とおもわれないともかぎりません/could_be_taken_as',
            'It could well be seen as @.',
            'ないとも限りません raises the risk cautiously without claiming certainty.',
            'たしかに、/たしかに/true もう少し/もうすこし/a_bit_more 丁寧な/ていねいな/careful 説明が/せつめいが/explanation 要るね。/いるね/is_needed|True, they’ll need a fuller explanation.',
            'expectant',
          ],
          [
            'と思われるでしょう/とおもわれるでしょう/will_probably_be_taken_as',
            'It will probably be seen as @.',
            'でしょう states a stronger, more probable prediction.',
            '厳しい/きびしい/harsh 記事が/きじが/articles 並びそうだね。/ならびそうだね/will_line_up|Tomorrow’s headlines are going to be brutal.',
            'unimpressed',
          ],
        ),
      () =>
        pair(
          'これで/これで/with_this 一件落着/いっけんらくちゃく/case_closed かな？/かな/I_wonder|Do you think this puts the whole affair to rest?',
          'Warn about what could still emerge',
          '別の問題/べつのもんだい/another_issue',
          '過去の隠蔽/かこのいんぺい/a_past_cover-up',
          [
            'が発覚しないとも限りません/がはっかくしないともかぎりません/might_still_come_to_light',
            'We can’t rule out @ coming to light.',
            '発覚しないとも限りません pairs the exposure verb with double-negative caution.',
            'そうだよね、/そうだよね/right まだ/まだ/still 目が離せないね。/めがはなせないね/can’t_take_our_eyes_off|Right, we can’t take our eyes off this yet.',
            'expectant',
          ],
          [
            'が発覚します/がはっかくします/will_come_to_light',
            '@ is going to come to light.',
            'Plain 発覚します asserts it as certain rather than a lingering possibility.',
            'えっ、/えっ/wait もう/もう/already ネタを/ねたを/a_lead 掴んでるの？！/つかんでるの/do_you_have|Wait — do you already have another lead?!',
            'shocked',
          ],
        ),
    ]),
  ],
};

for (const [id, list] of Object.entries(FOLLOWUPS)) {
  if (LESSONS[id]) LESSONS[id].scenarios.push(...list);
}

export { exchange, ROMAJI, getRomaji };
