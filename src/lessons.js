// A message is a sequence of tappable Japanese chunks followed by its translation.
// Each chunk has a surface, reading and meaning. A dash repeats the surface as kana.
// Choices are authored pairs so conjugations and social reactions stay in context.
const chunk = (spec) => {
  const [jp, reading, en] = spec.split('/');
  return { jp, reading: reading === '-' ? jp : reading, en: en?.replaceAll('_', ' ') };
};
function line(spec, mood = 'expectant') {
  const [parts, en] = spec.split('|');
  const tokens = parts.split(' ').map(chunk);
  return { tokens, jp: tokens.map((t) => t.jp).join(''), en, mood };
}
function turn(incoming, goal, words, forms, reply, character) {
  return {
    incoming: line(incoming),
    goal,
    words: words.map(chunk),
    forms: forms.map(([s, note]) => ({ ...chunk(s), note })),
    reply,
    character,
  };
}
export function exchange(t, w, f) {
  const a = t.words[w],
    b = t.forms[f];
  const [english, reaction, mood, why] = t.reply(a.en, w, f, a);
  const tokens = [a, b];
  return {
    player: { tokens, jp: tokens.map((x) => x.jp).join(''), en: english },
    reaction: line(reaction, mood),
    why,
  };
}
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
// These turns introduce words using a fixed construction.
function chooseWord(makeTurn, prompt, form = 0) {
  return (history) => ({ ...makeTurn(history), replyFocus: { prompt, form } });
}
const lesson = (title, who, character, focus, turns, warmup) => ({ title, who, character, focus, turns, warmup });
export const LESSONS = {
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

// Handwritten N5 readings preserve particle pronunciation and natural boundaries.
export const ROMAJI = {
  いらっしゃい: 'irasshai',
  こーひー: 'kōhī',
  と: 'to',
  こうちゃ: 'kōcha',
  どっち: 'dotchi',
  がいい: 'ga ii',
  だね: 'da ne',
  すぐ: 'sugu',
  よういするね: 'yōi suru ne',
  でいい: 'de ii',
  ほんとうに: 'hontō ni',
  それでいい: 'sore de ii',
  ごめん: 'gomen',
  がない: 'ga nai',
  ならあるよ: 'nara aru yo',
  わかった: 'wakatta',
  よかった: 'yokatta',
  みず: 'mizu',
  ほかに: 'hoka ni',
  ちゅうもんする: 'chūmon suru',
  おすすめ: 'osusume',
  もあるよ: 'mo aru yo',
  めにゅー: 'menyū',
  をください: 'o kudasai',
  はい: 'hai',
  をどうぞ: 'o dōzo',
  をおねがいします: 'o onegai shimasu',
  きょうは: 'kyō wa',
  けーき: 'kēki',
  だよ: 'da yo',
  おみず: 'omizu',
  どうぞ: 'dōzo',
  は: 'wa',
  いちご: 'ichigo',
  ちょこ: 'choko',
  があるよ: 'ga aru yo',
  おおきい: 'ōkii',
  のにするね: 'no ni suru ne',
  ほかの: 'hoka no',
  あじも: 'aji mo',
  みてみる: 'mite miru',
  おかいけい: 'okaikei',
  せんえん: 'sen en',
  です: 'desu',
  げんきん: 'genkin',
  がたります: 'ga tarimasu',
  ありがとうございます: 'arigatō gozaimasu',
  がたりません: 'ga tarimasen',
  かーど: 'kādo',
  もつかえますよ: 'mo tsukaemasu yo',
  こぜに: 'kozeni',
  ふくろ: 'fukuro',
  れしーと: 'reshīto',
  いりますか: 'irimasu ka',
  ですね: 'desu ne',
  はいりません: 'wa irimasen',
  はなしですね: 'wa nashi desu ne',
  げんきんなら: 'genkin nara',
  おつりを: 'otsuri o',
  かくにんしてください: 'kakunin shite kudasai',
  おつり: 'otsuri',
  がたりないです: 'ga tarinai desu',
  すみません: 'sumimasen',
  かくにんします: 'kakunin shimasu',
  はだいじょうぶです: 'wa daijōbu desu',
  ありがとうございました: 'arigatō gozaimashita',
  おかね: 'okane',
};
