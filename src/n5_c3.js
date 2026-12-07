import { turn, chooseWord, scenario, lesson, makeUnit } from './lesson_helpers.js';

export const N5_C3_UNITS = [
  makeUnit(
    'n5-u14',
    'N5',
    'Wanting Actions & Things',
    'Say what you want to eat, drink, or have.',
    '〜たい vs. 〜が欲しい — Wanting to do vs. wanting a thing',
    [
      ['欲しい', 'ほしい', 'to want (飲み物が欲しい)'],
      ['食べる', 'たべる', 'to eat (魚を食べたい)'],
      ['飲む', 'のむ', 'to drink (牛乳を飲みたい)'],
      ['お腹', 'おなか', 'stomach (お腹すいた？)'],
      ['美味しい', 'おいしい', 'delicious, tasty'],
      ['食べ物', 'たべもの', 'food (甘い食べ物)'],
    ],
  ),
  makeUnit(
    'n5-u15',
    'N5',
    'Invitations & Suggestions',
    'Invite a friend or manager and make weekend plans.',
    '〜ましょう vs. 〜ませんか — Direct suggestion vs. polite invitation',
    [
      ['一緒', 'いっしょ', 'together (一緒に出かけませんか)'],
      ['暇', 'ひま', 'free time (明日は暇？)'],
      ['映画', 'えいが', 'movie, film'],
      ['散歩', 'さんぽ', 'walk, stroll (散歩しましょう)'],
      ['天気', 'てんき', 'weather (天気は晴れ)'],
      ['楽しい', 'たのしい', 'enjoyable, fun'],
    ],
  ),
  makeUnit(
    'n5-u16',
    'N5',
    'Polite Requests',
    'Ask someone politely to do — or not do — a favor.',
    '〜てください vs. 〜ないでください — Polite “please do” vs. “please don’t”',
    [
      ['下さい', 'ください', 'please do for me (教えて下さい)'],
      ['コピーする', 'こぴーする', 'to copy (紙をコピーする)'],
      ['教える', 'おしえる', 'to tell, to teach'],
      ['忘れる', 'わすれる', 'to forget (忘れないでください)'],
      ['開ける', 'あける', 'to open (箱を開ける)'],
      ['〜人', 'にん', 'counter for people (三人)'],
    ],
  ),
  makeUnit(
    'n5-u17',
    'N5',
    'Counters & Prices',
    'Ask prices and count items in yen, 個, and 本.',
    'いくら / いくつ · 〜円 · 〜個 · 〜本 — Numbers, prices, and everyday counters',
    [
      ['いくら', 'いくら', 'how much (price)'],
      ['いくつ', 'いくつ', 'how many (items)'],
      ['〜円', 'えん', 'yen (五百円)'],
      ['〜個', 'こ', 'counter for small items (三個)'],
      ['〜本', 'ほん', 'counter for long items (二本)'],
      ['買い物', 'かいもの', 'shopping (八百屋で買い物)'],
    ],
  ),
];

export const N5_C3_LESSONS = {
  'n5-u14': lesson(
    'Hungry after class',
    'Mika',
    'mika',
    '〜たい · 〜が欲しい',
    [
      () =>
        turn(
          'もう/-/already 昼/ひる/noon だね！/だね/it_is お腹/おなか/stomach すいた？/すいた/hungry 今日/きょう/today の/-/of 昼御飯、/ひるごはん/lunch 魚/さかな/fish と/-/and 肉/にく/meat があるよ。/があるよ/they_have 魚、/さかな/fish 食べる？/たべる/eat|It’s noon already! Hungry? They have fish and meat for lunch today. Want fish?',
          'Say whether you want to eat fish',
          ['魚を食べ/さかなをたべ/eat_fish', '肉を食べ/にくをたべ/eat_meat'],
          [
            ['たいです/-/want_to', 'Attach たいです to the verb ます-stem (食べ + たいです) to say what action you want to do.'],
            ['たくないです/-/don’t_want_to', 'Change たい to たくないです to politely say you don’t feel like doing it.'],
          ],
          (x, w, f) => [
            f ? `I don’t want to ${x}.` : `I want to ${x}.`,
            f
              ? 'そっか！/そっか/got_it じゃあ/-/then 野菜/やさい/vegetables と/-/and 御飯/ごはん/rice にしようか。/にしようか/let’s_go_with|Got it! Let’s go with vegetables and rice then.'
              : w
                ? 'いいね！/いいね/nice ここの/-/here 肉/にく/meat と/-/and 御飯/ごはん/rice は/-/as_for 美味しい/おいしい/delicious よ！/よ/you_know|Nice! The meat and rice here are delicious!'
                : 'いいね！/いいね/nice ここの/-/here 魚/さかな/fish と/-/and 御飯/ごはん/rice は/-/as_for 美味しい/おいしい/delicious よ！/よ/you_know|Nice! The fish and rice here are delicious!',
            f ? 'expectant' : 'happy',
            f
              ? 'たくないです turns down an action you don’t want to do.'
              : 'Verb stem + たいです says what action you want to do right now.',
          ],
        ),
      (h) =>
        turn(
          (h[0]?.f
            ? '野菜/やさい/vegetables と/-/and 御飯、/ごはん/rice いいね！/いいね/nice '
            : '食堂/しょくどう/cafeteria の/-/of 御飯、/ごはん/meal 美味しそうだね！/おいしそうだね/looks_tasty ') +
            '飲み物/のみもの/a_drink も/-/also いる？/いる/want お茶/おちゃ/tea と/-/and お水/おみず/water があるよ。/があるよ/there_is|' +
            (h[0]?.f
              ? 'Vegetables and rice, nice! Want a drink too? There’s tea and water.'
              : 'The cafeteria meal looks tasty! Want a drink too? There’s tea and water.'),
          'Say whether you want a drink',
          ['飲み物/のみもの/a_drink', 'お茶/おちゃ/tea'],
          [
            ['が欲しいです/がほしいです/I_want', 'Use Noun + が欲しいです when you want a thing — not 〜たい.'],
            ['はいりません/-/I_don’t_need', 'はいりません politely turns down an item you don’t need.'],
          ],
          (x, w, f) => [
            f ? `I don’t need ${x}.` : `I want ${x}.`,
            f
              ? w
                ? 'わかった！/わかった/got_it じゃあ、/じゃあ/then お水/おみず/water にするね。/にするね/I’ll_get あっちの/-/over_there テーブル/てーぶる/table にしよう！/にしよう/let’s_grab|Got it! I’ll get water then. Let’s grab that table over there!'
                : 'わかった！/わかった/got_it じゃあ、/じゃあ/then あっちの/-/over_there テーブル/てーぶる/table にしよう！/にしよう/let’s_grab|Got it! Let’s grab that table over there then!'
              : 'わかった！/わかった/got_it すぐ/-/right_away コップ/こっぷ/cups を/-/object 持ってくるね！/もってくるね/I’ll_bring|Got it! I’ll grab some cups right away!',
            'happy',
            f
              ? 'はいりません turns down a thing smoothly.'
              : 'が欲しいです asks for a thing (a noun), whereas 〜たい attaches to a verb.',
          ],
        ),
      chooseWord(
        (h) =>
          turn(
            (h[1]?.f
              ? 'あ、/あ/oh あそこに/-/over_there '
              : 'はい、/はい/here コップ！/こっぷ/cup あ、/あ/oh ') +
              '甘い/あまい/sweet パン/ぱん/bread と/-/and 果物/くだもの/fruit も/-/also あるよ！/あるよ/they_have どっち/-/which_one を/-/object 食べる？/たべる/eat|' +
              (h[1]?.f
                ? 'Oh, they also have sweet bread and fruit over there! Which do you want to eat?'
                : 'Here’s a cup! Oh, they have sweet bread and fruit too! Which do you want to eat?'),
            'Pick what you want to eat after lunch',
            ['甘いパン/あまいぱん/sweet_bread', '果物/くだもの/fruit'],
            [
              ['を食べたいです/をたべたいです/want_to_eat', 'Food + を食べたいです says what you want to eat right now.'],
              ['が欲しいです/がほしいです/want_to_have', 'Food + が欲しいです focuses on wanting to get the item itself.'],
            ],
            (x, w, f) => [
              f ? `I want ${x}.` : `I want to eat ${x}.`,
              w
                ? '果物/くだもの/fruit だね！/だね/got_it 昼御飯/ひるごはん/lunch の/-/of あとの/-/after 果物/くだもの/fruit は/-/as_for 美味しい/おいしい/delicious よね！/よね/right|Fruit it is! Fruit after lunch is so good!'
                : '甘い/あまい/sweet パン/ぱん/bread だね！/だね/got_it ここの/-/here パン/ぱん/bread は/-/as_for 本当に/ほんとうに/really 美味しい/おいしい/delicious よ！/よ/you_know|Sweet bread it is! The bread here is really delicious!',
              'happy',
              f
                ? 'が欲しいです focuses on getting the item.'
                : 'を食べたいです focuses on the action of eating it right now.',
            ],
          ),
        'Which one do you want to eat?',
      ),
    ],
    {
      forms: [
        {
          label: '〜たいです',
          slot: 'Verb stem',
          attach: '+ たいです',
          feel: 'Says what action you want to do (eat, drink, go).',
          exampleStem: '魚を食べ',
          exampleEnd: 'たいです',
          exampleEn: 'I want to eat fish.',
        },
        {
          label: '〜が欲しいです',
          slot: 'Noun',
          attach: '+ が欲しいです',
          feel: 'Says what thing you want to have or get.',
          exampleStem: '飲み物',
          exampleEnd: 'が欲しいです',
          exampleEn: 'I want a drink.',
        },
      ],
      moments: [
        {
          tag: 'ACTION YOU WANT',
          prompt: 'Mika: Want to eat fish for lunch?',
          stem: '魚を食べ',
          end: 'たいです',
          caption: 'Verb stem + たいです',
        },
        {
          tag: 'THING YOU WANT',
          prompt: 'Mika: Want a drink with your meal?',
          stem: '飲み物',
          end: 'が欲しいです',
          caption: 'Noun + が欲しいです',
        },
      ],
    },
    [
      scenario('Sleepy breakfast', 'Ken', 'ken', 'Shared kitchen', 'transfer', [
        () =>
          turn(
            'おはよう！/おはよう/good_morning よく/-/well 寝た？/ねた/slept 朝御飯/あさごはん/breakfast に/-/for パン/ぱん/bread と/-/and 卵/たまご/eggs があるよ。/があるよ/there_are 食べる？/たべる/eat|Good morning! Sleep well? There’s bread and eggs for breakfast. Want to eat?',
            'Tell Ken if you want breakfast now',
            ['パンを食べ/ぱんをたべ/eat_bread', '卵を食べ/たまごをたべ/eat_eggs'],
            [
              ['たいです/-/want_to', 'Verb stem + たいです says you want to eat right now.'],
              ['たくないです/-/don’t_want_to', 'たくないです lets Ken know you don’t feel like eating yet.'],
            ],
            (x, w, f) => [
              f ? `I don’t want to ${x}.` : `I want to ${x}.`,
              f
                ? 'そっか、/そっか/I_see まだ/-/still お腹/おなか/stomach すいてないんだね。/すいてないんだね/not_hungry 朝御飯/あさごはん/breakfast は/-/as_for あとで/-/later 食べよう！/たべよう/let’s_eat|Not hungry yet, I see. Let’s have breakfast later!'
                : 'よし、/よし/nice すぐ/-/right_away テーブル/てーぶる/table に/-/onto 出すね！/だすね/I’ll_put|Nice, I’ll bring it to the table right away!',
              f ? 'expectant' : 'happy',
              f
                ? 'たくないです politely turns down eating right now.'
                : '食べたいです tells Ken you’re ready for breakfast.',
            ],
          ),
        (h) =>
          turn(
            (h[0]?.f
              ? 'じゃあ/-/then 飲み物/のみもの/a_drink だけ/-/only にする？/にする/have '
              : 'はい、/はい/here 朝御飯/あさごはん/breakfast だよ！/だよ/it_is ') +
              '冷蔵庫/れいぞうこ/fridge に/-/in 牛乳/ぎゅうにゅう/milk があるよ。/があるよ/there_is コーヒー/こーひー/coffee もあるけど、/もあるけど/also_have 飲む？/のむ/drink|' +
              (h[0]?.f
                ? 'Just a drink then? There’s milk in the fridge, and coffee too. Want some?'
                : 'Here’s breakfast! There’s milk in the fridge, and coffee too. Want some?'),
            'Tell Ken whether you want milk',
            ['牛乳を飲み/ぎゅうにゅうをのみ/drink_milk', 'コーヒーを飲み/こーひーをのみ/drink_coffee'],
            [
              ['たいです/-/want_to', '飲み + たいです says what you want to drink.'],
              ['たくないです/-/don’t_want_to', '飲み + たくないです politely declines the drink.'],
            ],
            (x, w, f) => [
              f ? `I don’t want to ${x}.` : `I want to ${x}.`,
              f
                ? 'そっか！/そっか/got_it じゃあ/-/then お茶/おちゃ/tea か/-/or お水/おみず/water にしようか。/にしようか/let’s_have|Got it! Let’s have tea or water then.'
                : w
                  ? 'わかった！/わかった/got_it すぐ/-/right_away カップ/かっぷ/cup に/-/into 入れるね！/いれるね/I’ll_pour|Got it! I’ll pour you a cup right away!'
                  : 'わかった！/わかった/got_it すぐ/-/right_away コップ/こっぷ/glass に/-/into 入れるね！/いれるね/I’ll_pour|Got it! I’ll pour you a glass right away!',
              'happy',
              f
                ? '飲みたくないです politely turns down the drink.'
                : '飲みたいです pairs the verb stem 飲み with たいです.',
            ],
          ),
      ]),
      scenario('Dinner at Ken’s place', 'Ken', 'ken', 'Apartment table', 'transfer', [
        () =>
          turn(
            'もう/-/already 夜/よる/night だね！/だね/it_is 冷蔵庫/れいぞうこ/fridge に/-/in 肉/にく/meat と/-/and 野菜/やさい/vegetables があるよ。/があるよ/there_are すぐ/-/right_away 晩御飯/ばんごはん/dinner にする？/にする/have|It’s night already! There’s meat and vegetables in the fridge. Ready for dinner right away?',
            'Say whether you want to eat dinner now',
            ['晩御飯を食べ/ばんごはんをたべ/eat_dinner', '夕飯を食べ/ゆうはんをたべ/eat_supper'],
            [
              ['たいです/-/want_to', 'Use Verb stem + たいです when you’re ready to eat.'],
              ['たくないです/-/don’t_want_to', 'Use たくないです if you want to wait a bit.'],
            ],
            (x, w, f) => [
              f ? `I don’t want to ${x} yet.` : `I want to ${x}.`,
              f
                ? 'そっか、/そっか/I_see まだ/-/still お腹/おなか/stomach すいてないんだね。/すいてないんだね/not_hungry 夕飯/ゆうはん/supper は/-/as_for あとで/-/later 食べよう。/たべよう/let’s_eat|Not hungry yet, huh. Let’s eat supper later.'
                : 'よし！/よし/great すぐ/-/right_away 夕飯/ゆうはん/supper を/-/object 作るね！/つくるね/I’ll_cook|Great! I’ll cook supper right away!',
              f ? 'expectant' : 'happy',
              f
                ? 'たくないです lets Ken know you want to hold off on dinner.'
                : '食べたいです tells Ken you’re ready to eat.',
            ],
          ),
        (h) =>
          turn(
            (h[0]?.f
              ? '夕飯/ゆうはん/supper の/-/of 前/まえ/before に、/に/at お酒/おさけ/sake でも/-/or_something 飲む？/のむ/drink お水/おみず/water もあるよ。/もあるよ/also_have|'
              : 'はい、/はい/here 肉/にく/meat と/-/and 野菜/やさい/vegetables の/-/of 夕飯/ゆうはん/supper だよ！/だよ/it_is お酒、/おさけ/sake 飲む？/のむ/drink お水/おみず/water もあるよ。/もあるよ/also_have|') +
              (h[0]?.f
                ? 'Want some sake or something before supper? There’s water too.'
                : 'Here’s dinner with meat and vegetables! Want some sake? There’s water too.'),
            'Tell Ken whether you want sake',
            ['お酒を飲み/おさけをのみ/drink_sake', 'お水を飲み/おみずをのみ/drink_water'],
            [
              ['たいです/-/want_to', 'お酒を飲みたいです says you want to have sake.'],
              ['たくないです/-/don’t_want_to', 'お酒を飲みたくないです politely declines sake.'],
            ],
            (x, w, f) => [
              f ? `I don’t want to ${x}.` : `I want to ${x}.`,
              f
                ? 'わかった！/わかった/got_it じゃあ/-/then お茶/おちゃ/tea にしようか。/にしようか/let’s_have|Got it! Let’s have tea instead.'
                : w
                  ? 'わかった！/わかった/got_it すぐ/-/right_away お水/おみず/water を/-/object 持ってくるね。/もってくるね/I’ll_bring|Got it! I’ll bring water right away.'
                  : 'いいね！/いいね/nice 美味しい/おいしい/delicious お酒/おさけ/sake を/-/object 出すよ！/だすよ/I’ll_bring_out|Nice! I’ll bring out the good sake!',
              'happy',
              f
                ? '飲みたくないです turns down the drink smoothly.'
                : '飲みたいです expresses what you want to drink.',
            ],
          ),
      ]),
      scenario('Spicy snack surprise', 'Mika', 'mika', 'Campus bench', 'transfer', [
        () =>
          turn(
            'ねえ、/ねえ/hey この/-/this 辛い/からい/spicy 食べ物、/たべもの/food 本当に/ほんとうに/really まずい/-/tastes_awful よ！/よ/you_know ちょっと/-/a_little 食べてみる？/たべてみる/try_a_bite|Hey, this spicy food tastes really awful! Want to try a bite?',
            'Tell Mika if you want to try the spicy food',
            ['辛い食べ物を食べ/からいたべものをたべ/eat_the_spicy_food', 'この食べ物を食べ/このたべものをたべ/eat_this_food'],
            [
              ['たくないです/-/don’t_want_to', 'たくないです cleanly refuses something you have zero interest in eating!'],
              ['たいです/-/want_to', 'たいです says you actually want to brave a bite!'],
            ],
            (x, w, f) => [
              f ? `I want to ${x}.` : `I don’t want to ${x}.`,
              f
                ? 'ええっ、/ええっ/whoa 本当に！/ほんとうに/seriously じゃあ/-/then どうぞ、/どうぞ/go_ahead お水/おみず/water も/-/also ここに/-/right_here 置くよ！/おくよ/I’ll_put|Whoa, seriously! Go ahead then—I’m putting the water right here!'
                : 'だよね！/だよね/right 私/わたし/I も/-/also もう/-/anymore 食べたくない/たべたくない/don’t_want_to_eat よ。/よ/really|I know, right! I don’t want any more either.',
              f ? 'shocked' : 'happy',
              f
                ? 'たいです surprised Mika — you actually wanted to try the awful spicy snack!'
                : 'たくないです sensibly turns down the bad-tasting snack.',
            ],
          ),
        (h) =>
          turn(
            (h[0]?.f
              ? '辛い/からい/spicy よ/よ/right ね！/ね/huh '
              : 'じゃあ、/じゃあ/then こっち/-/this_instead にしよう！/にしよう/let’s_have ') +
              'かばん/かばん/bag に/-/in 甘い/あまい/sweet 果物/くだもの/fruit があるよ。/があるよ/I_have これ/-/this は/-/as_for 美味しい/おいしい/delicious よ！/よ/really いる？/いる/want_some|' +
              (h[0]?.f
                ? 'Spicy, right?! I have sweet fruit in my bag. This one’s delicious! Want some?'
                : 'Let’s have this instead! I have sweet fruit in my bag. This one’s delicious! Want some?'),
            'Say whether you want the sweet fruit',
            ['甘い果物/あまいくだもの/sweet_fruit', 'お水/おみず/water'],
            [
              ['が欲しいです/がほしいです/I_want', 'Noun + が欲しいです asks for an offered thing.'],
              ['はいりません/-/I_don’t_need', 'はいりません politely turns down the offer.'],
            ],
            (x, w, f) => [
              f ? `I don’t need ${x}.` : `I want ${x}.`,
              f
                ? w
                  ? 'そっか！/そっか/got_it じゃあ/-/then かばん/かばん/bag に/-/into 入れるね。/いれるね/I’ll_put|Got it! I’ll put it back in my bag then.'
                  : 'そっか！/そっか/got_it じゃあ/-/then 私/わたし/I が/-/subject 食べるね！/たべるね/will_eat|Got it! More for me then!'
                : w
                  ? 'はい/-/here どうぞ！/どうぞ/here_you_go 冷たい/つめたい/cold お水/おみず/water だよ！/だよ/it_is|Here you go! Nice cold water!'
                  : 'はい/-/here どうぞ！/どうぞ/here_you_go 甘い/あまい/sweet 果物/くだもの/fruit は/-/as_for 本当に/ほんとうに/really 美味しい/おいしい/delicious よね！/よね/right|Here you go! Sweet fruit really is delicious!',
              f ? 'expectant' : 'happy',
              f
                ? 'はいりません politely declines the fruit.'
                : 'が欲しいです asks directly for the fruit.',
            ],
          ),
      ]),
      scenario('At the corner diner', 'Clerk', 'clerk', 'Neighborhood diner', 'recall', [
        () =>
          turn(
            'いらっしゃいませ！/いらっしゃいませ/welcome 今日/きょう/today は/-/as_for 美味しい/おいしい/delicious 魚/さかな/fish と/-/and 辛い/からい/spicy 肉/にく/meat の/-/of 料理/りょうり/dishes があります。/があります/we_have 何/なに/what にしますか？/にしますか/would_you_like|Welcome! Today we have delicious fish and spicy meat dishes. What would you like?',
            'Say you want to eat fish here (vs. getting it to go)',
            ['美味しい魚/おいしいさかな/delicious_fish', '辛い肉/からいにく/spicy_meat'],
            [
              ['を食べたいです/をたべたいです/want_to_eat', 'を食べたいです focuses on eating the dish here right now.'],
              ['が欲しいです/がほしいです/want_to_have', 'が欲しいです sounds like asking to obtain the item itself (like takeout).'],
            ],
            (x, w, f) => [
              f ? `I want ${x}.` : `I want to eat ${x}.`,
              f
                ? 'かしこまりました！/かしこまりました/certainly では、/では/then 袋/ふくろ/bag に/-/in 入れますね。/いれますね/I’ll_put_it|Certainly! I’ll pack it in a bag for you then.'
                : 'かしこまりました！/かしこまりました/certainly すぐ/-/right_away お作りして、/おつくりして/prepare_and お皿/おさら/plate で/-/on 出しますね。/だしますね/I’ll_serve_it|Certainly! I’ll prepare it and serve it on a plate right away.',
              f ? 'expectant' : 'happy',
              f
                ? 'が欲しいです made the clerk think you wanted to take the item home.'
                : 'を食べたいです signals you want to eat it right here.',
            ],
          ),
        (h) =>
          turn(
            (h[0]?.f
              ? '袋/ふくろ/bag に/-/in 飲み物/のみもの/a_drink も/-/also 入れますか？/いれますか/shall_I_add '
              : 'ご一緒に/ごいっしょに/with_that 飲み物/のみもの/a_drink は/-/as_for いかがですか？/いかがですか/how_about ') +
              'お茶/おちゃ/tea と/-/and 牛乳/ぎゅうにゅう/milk があります。/があります/we_have|' +
              (h[0]?.f
                ? 'Shall I put a drink in the bag too? We have tea and milk.'
                : 'How about a drink with that? We have tea and milk.'),
            'Say whether you want a drink',
            ['飲み物/のみもの/a_drink', '牛乳/ぎゅうにゅう/milk'],
            [
              ['が欲しいです/がほしいです/I_want', 'Noun + が欲しいです asks for a drink to go with your meal.'],
              ['はいりません/-/I_don’t_need', 'はいりません politely declines the drink.'],
            ],
            (x, w, f) => [
              f ? `I don’t need ${x}.` : `I want ${x}.`,
              f
                ? h[0]?.f
                  ? 'かしこまりました！/かしこまりました/certainly こちら、/こちら/here どうぞ！/どうぞ/here_you_go|Certainly! Here you go!'
                  : 'かしこまりました！/かしこまりました/certainly では、/では/then お水/おみず/water を/-/object お持ちしますね。/おもちしますね/I’ll_bring|Certainly! I’ll bring you water then.'
                : h[0]?.f
                  ? 'かしこまりました！/かしこまりました/certainly 一緒に/いっしょに/together 入れますね！/いれますね/I’ll_add_it|Certainly! I’ll pack it in together!'
                  : 'かしこまりました！/かしこまりました/certainly すぐ/-/right_away お持ちしますね！/おもちしますね/I’ll_bring_it|Certainly! Coming right up!',
              'happy',
              f
                ? 'はいりません politely declines an extra drink.'
                : 'が欲しいです cleanly asks for the drink.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u15': lesson(
    'Weekend hangout',
    'Mika',
    'mika',
    '〜ましょう · 〜ませんか',
    [
      () =>
        turn(
          '明日/あした/tomorrow は/-/as_for 土曜日/どようび/Saturday だね！/だね/it_is 天気/てんき/weather も/-/also 晴れ/はれ/sunny だよ。/だよ/it_is 暇？/ひま/free|Tomorrow’s Saturday! The weather is sunny too. Are you free?',
          'Gently invite Mika to go out together',
          ['一緒に出かけ/いっしょにでかけ/go_out_together', '公園で遊び/こうえんであそび/hang_out_at_the_park'],
          [
            ['ませんか/-/would_you_like_to', 'Verb stem + ませんか is a gentle invitation that leaves room for Mika’s schedule.'],
            ['ましょう/-/let’s', 'Verb stem + ましょう directly proposes doing it together once you’re both in.'],
          ],
          (x, w, f) => [
            f ? `Let’s ${x}!` : `Would you like to ${x}?`,
            f
              ? 'いいね！/いいね/nice でも/-/but 午前/ごぜん/morning は/-/as_for 仕事/しごと/work があるよ。/があるよ/I_have 午後/ごご/afternoon から/-/from にしよう！/にしよう/let’s_do|Nice! I have work in the morning though. Let’s make it the afternoon!'
              : 'いいね！/いいね/sounds_great 午後/ごご/afternoon なら/-/if 暇/ひま/free だよ！/だよ/I_am 明日/あした/tomorrow 晴れる/はれる/be_sunny し、/し/and ちょうど/-/just いいね！/いいね/right|Sounds great! I’m free in the afternoon! It’s going to be sunny tomorrow too — perfect timing!',
            f ? 'expectant' : 'happy',
            f
              ? 'ましょう assumed Mika was already free, so she had to flag her morning shift.'
              : 'ませんか invites Mika gently and leaves room for her schedule.',
          ],
        ),
      () =>
        turn(
          '午後/ごご/afternoon は/-/in 公園/こうえん/park へ/-/to 行こうよ！/いこうよ/let’s_go 散歩/さんぽ/a_walk する？/する/take それとも/-/or スポーツ？/すぽーつ/sports|Let’s go to the park in the afternoon! Take a walk, or play sports?',
          'Suggest an activity at the park',
          ['散歩し/さんぽし/take_a_walk', 'スポーツをし/すぽーつをし/play_sports'],
          [
            ['ましょう/-/let’s', 'Once you’re both on board, 〜ましょう sounds natural and upbeat.'],
            ['ませんか/-/would_you_like_to', '〜ませんか feels a bit tentative now that you’re already making plans together.'],
          ],
          (x, w, f) => [
            f ? `Would you like to ${x}?` : `Let’s ${x}!`,
            f
              ? 'いいよ！/いいよ/sure 天気/てんき/weather も/-/also いいから、/いいから/since_it’s_nice きっと/-/surely 楽しい/たのしい/fun よ！/よ/you_know|Sure! The weather’s nice too — it’ll definitely be fun!'
              : 'いいね！/いいね/great 天気/てんき/weather も/-/also いいから、/いいから/since_it’s_nice きっと/-/surely 楽しい/たのしい/fun よ！/よ/you_know|Great! The weather’s nice too — it’ll definitely be fun!',
            f ? 'expectant' : 'happy',
            f
              ? 'ませんか still works, though it feels slightly formal now that plans are underway.'
              : 'ましょう keeps the momentum upbeat once your friend is already in.',
          ],
        ),
      chooseWord(
        () =>
          turn(
            'じゃあ/-/then 午後/ごご/afternoon 一時/いちじ/one_o’clock だね！/だね/okay 駅/えき/station の/-/of 前/まえ/front で/-/in 会う？/あう/meet それとも/-/or 公園/こうえん/park の/-/of 入口/いりぐち/entrance にする？/にする/make_it|One o’clock in the afternoon then! Meet in front of the station, or at the park entrance?',
            'Choose where to meet Mika',
            ['駅の前で会い/えきのまえであい/meet_in_front_of_the_station', '公園の入口で会い/こうえんのいりぐちであい/meet_at_the_park_entrance'],
            [
              ['ましょう/-/let’s', 'Use 〜ましょう to settle on the meeting plan cleanly.'],
              ['ませんか/-/would_you_like_to', '〜ませんか re-opens it as a tentative question.'],
            ],
            (x, w, f) => [
              f ? `Would you like to ${x}?` : `Let’s ${x}!`,
              w
                ? 'わかった！/わかった/got_it 一時/いちじ/one_o’clock に/-/at 公園/こうえん/park の/-/of 入口/いりぐち/entrance へ/-/to 行くね！/いくね/I’ll_go|Got it! I’ll head to the park entrance at one!'
                : 'わかった！/わかった/got_it 一時/いちじ/one_o’clock に/-/at 駅/えき/station の/-/of 前/まえ/front で/-/in 待ってるね！/まってるね/I’ll_be_waiting|Got it! I’ll wait for you in front of the station at one!',
              'happy',
              f
                ? 'ませんか keeps it gentle and open-ended.'
                : 'ましょう locks in the meeting spot smoothly.',
            ],
          ),
        'Choose where to meet Mika',
      ),
    ],
    {
      forms: [
        {
          label: '〜ませんか',
          slot: 'Verb stem',
          attach: '+ ませんか',
          feel: 'Politely invites someone and leaves room to say yes or no.',
          exampleStem: '一緒に出かけ',
          exampleEnd: 'ませんか',
          exampleEn: 'Would you like to go out together?',
        },
        {
          label: '〜ましょう',
          slot: 'Verb stem',
          attach: '+ ましょう',
          feel: 'Directly suggests doing something together once you’re both in.',
          exampleStem: '散歩し',
          exampleEnd: 'ましょう',
          exampleEn: 'Let’s take a walk!',
        },
      ],
      moments: [
        {
          tag: 'OPEN INVITE',
          prompt: 'Mika: Tomorrow’s sunny. Are you free?',
          stem: '一緒に出かけ',
          end: 'ませんか',
          caption: 'Gentle invitation',
        },
        {
          tag: 'ALREADY IN',
          prompt: 'Mika: Walk or sports at the park?',
          stem: '散歩し',
          end: 'ましょう',
          caption: 'Upbeat “let’s!”',
        },
      ],
    },
    [
      scenario('Rainy-day house party', 'Ken', 'ken', 'Apartment living room', 'transfer', [
        () =>
          turn(
            'うわ、/うわ/ugh 今日/きょう/today は/-/as_for 雨/あめ/rain だし、/だし/and 風/かぜ/wind も/-/also 強い/つよい/strong ね！/ね/huh 外/そと/outside へ/-/to 出かける/でかける/go_out のは/-/as_for ちょっとね…/ちょっとね/not_great 家/いえ/home で/-/at パーティー/ぱーてぃー/party する？/する/have|Ugh, it’s rainy and windy today! Going outside isn’t great… Have a party at home?',
            'Suggest having a party at home',
            ['家でパーティーをし/いえでぱーてぃーをし/have_a_party_at_home', '部屋で遊び/へやであそび/hang_out_in_the_room'],
            [
              ['ましょう/-/let’s', '〜ましょう pitches the backup plan enthusiastically with a friend.'],
              ['ませんか/-/won’t_you', '〜ませんか sounds gentler if you’re checking whether Ken is up for it.'],
            ],
            (x, w, f) => [
              f ? `Would you like to ${x}?` : `Let’s ${x}!`,
              f
                ? 'いいよ！/いいよ/sure 雨/あめ/rain の/-/of 日/ひ/day も/-/also 家/いえ/home で/-/at 遊ぶ/あそぶ/hang_out と/-/when 楽しい/たのしい/fun よ！/よ/you_know|Sure! Even rainy days are fun hanging out at home!'
                : 'いいね！/いいね/great 雨/あめ/rain の/-/of 日/ひ/day も/-/also 家/いえ/home で/-/at 遊ぶ/あそぶ/hang_out と/-/when 楽しい/たのしい/fun よ！/よ/you_know|Great! Even rainy days are fun hanging out at home!',
              'happy',
              f
                ? 'ませんか checks in gently before deciding.'
                : 'ましょう pitches the indoor backup plan warmly.',
            ],
          ),
        () =>
          turn(
            '今日、/きょう/today ミカ/みか/Mika も/-/also 暇/ひま/free だよ！/だよ/is 一緒/いっしょ/together に/-/with_us 呼ぶ？/よぶ/invite|Mika is free today too! Should we invite her over?',
            'Suggest inviting Mika over',
            ['ミカも呼び/みかもよび/invite_Mika_too', '友達も呼び/ともだちもよび/invite_friends_too'],
            [
              ['ましょう/-/let’s', '〜ましょう agrees brightly on inviting friends.'],
              ['ませんか/-/shouldn’t_we', '〜ませんか checks politely if Ken agrees.'],
            ],
            (x, w, f) => [
              f ? `Shouldn’t we ${x}?` : `Let’s ${x}!`,
              f
                ? 'いいよ！/いいよ/sure すぐ/-/right_away 電話/でんわ/call するね。/するね/I’ll みんな/-/everyone 一緒/いっしょ/together だと/-/when 楽しい/たのしい/fun よ！/よ/you_know|Sure! I’ll call right away. Everything’s more fun together!'
                : 'よし、/よし/great すぐ/-/right_away 電話/でんわ/call するね！/するね/I’ll みんな/-/everyone 一緒/いっしょ/together だと/-/when 楽しい/たのしい/fun よ！/よ/you_know|Great, I’ll call right away! Everything’s more fun together!',
              'happy',
              f
                ? 'ませんか keeps the tone polite and gentle.'
                : 'ましょう wraps up the party plan with energy.',
            ],
          ),
      ]),
      scenario('Music night out', 'Mika', 'mika', 'Neighborhood street', 'transfer', [
        () =>
          turn(
            '晩御飯/ばんごはん/dinner を/-/object 食べた/たべた/ate けど、/けど/even_though まだ/-/still 時間/じかん/time があるね！/があるね/we_have 近く/ちかく/nearby に/-/at 音楽/おんがく/music が/-/subject 楽しい/たのしい/fun お店/おみせ/spot があるよ。/があるよ/there_is 歌/うた/songs を/-/object 歌う？/うたう/sing|We had dinner, and we still have plenty of time! There’s a fun spot with great music nearby. Want to sing some songs?',
            'Suggest singing songs together',
            ['歌を歌い/うたをうたい/sing_songs', 'お店で遊び/おみせであそび/hang_out_at_the_spot'],
            [
              ['ましょう/-/let’s', '〜ましょう jumps right into the night-out plan.'],
              ['ませんか/-/would_you_like_to', '〜ませんか asks politely if Mika feels like it.'],
            ],
            (x, w, f) => [
              f ? `Would you like to ${x}?` : `Let’s ${x}!`,
              f
                ? w
                  ? 'いいよ！/いいよ/sure 一緒/いっしょ/together に/-/together 行く/いく/go と/-/when 楽しい/たのしい/fun よ！/よ/you_know|Sure! Going together is so fun!'
                  : 'いいよ！/いいよ/sure 一緒/いっしょ/together に/-/together 歌う/うたう/sing と/-/when 楽しい/たのしい/fun よ！/よ/you_know|Sure! Singing together is so fun!'
                : w
                  ? 'やった！/やった/awesome 一緒/いっしょ/together に/-/together 行く/いく/go と/-/when 楽しい/たのしい/fun よ！/よ/you_know|Awesome! Going together is so fun!'
                  : 'やった！/やった/awesome 一緒/いっしょ/together に/-/together 歌う/うたう/sing と/-/when 楽しい/たのしい/fun よ！/よ/you_know|Awesome! Singing together is so fun!',
              'happy',
              f
                ? 'ませんか offers the activity gently.'
                : 'ましょう matches Mika’s upbeat mood.',
            ],
          ),
        chooseWord(
          () =>
            turn(
              'そうだ、/そうだ/oh_right 日曜日/にちようび/Sunday の/-/of 午後/ごご/afternoon も/-/also 暇？/ひま/free 映画/えいが/a_movie と/-/and スポーツ、/すぽーつ/sports どっち/-/which_one がいい？/がいい/sounds_good|Oh right, are you free Sunday afternoon too? A movie or sports — which sounds good?',
              'Suggest your Sunday plan',
              ['映画を見に行き/えいがをみにいき/go_see_a_movie', 'スポーツをし/すぽーつをし/play_sports'],
              [
                ['ましょう/-/let’s', '〜ましょう proposes Sunday’s plan directly.'],
                ['ませんか/-/would_you_like_to', '〜ませんか keeps Sunday’s invite open.'],
              ],
              (x, w, f) => [
                f ? `Would you like to ${x}?` : `Let’s ${x}!`,
                w
                  ? 'いいね！/いいね/nice 日曜日/にちようび/Sunday は/-/as_for スポーツ/すぽーつ/sports だね！/だね/it_is 晴れる/はれる/be_sunny といいね！/といいね/hope_so|Nice! Sports on Sunday! Hope it’s sunny!'
                  : 'いいね！/いいね/nice 日曜日/にちようび/Sunday は/-/as_for 映画/えいが/movie だね！/だね/it_is 駅/えき/station の/-/of 出口/でぐち/exit で/-/at 待ってるね！/まってるね/I’ll_be_waiting|Nice! A movie on Sunday! I’ll wait for you at the station exit!',
                'happy',
                f
                  ? 'ませんか leaves room for Mika to decide.'
                  : 'ましょう locks in the Sunday hangout.',
              ],
            ),
          'Pick your Sunday plan',
        ),
      ]),
      scenario('Inviting your manager', 'Manager', 'boss', 'Office hallway', 'recall', [
        () =>
          turn(
            '今週/こんしゅう/this_week も/-/too よく/-/hard 働きましたね！/はたらきましたね/you_worked 明日/あした/tomorrow は/-/as_for 日曜日/にちようび/Sunday で/-/and お休み/おやすみ/day_off ですね。/ですね/isn’t_it|You worked hard this week too! Tomorrow is Sunday, a day off.',
            'Politely invite your manager to lunch',
            ['一緒に昼御飯を食べ/いっしょにひるごはんをたべ/eat_lunch_together', '公園で散歩し/こうえんでさんぽし/walk_in_the_park'],
            [
              ['ませんか/-/would_you_like_to', 'With a manager — or anyone you haven’t asked yet — 〜ませんか is polite and respectful.'],
              ['ましょう/-/let’s', 'Jumping straight to 〜ましょう with your manager can sound presumptuous before they agree.'],
            ],
            (x, w, f) => [
              f ? `Let’s ${x}!` : `Would you like to ${x}?`,
              f
                ? 'おっと、/おっと/whoa 元気/げんき/eager ですね！/ですね/aren’t_you まあ、/まあ/well 明日/あした/tomorrow は/-/as_for 暇/ひま/free ですよ。/ですよ/I_am|Whoa, eager, aren’t we! Well, I am free tomorrow.'
                : 'いいですね！/いいですね/sounds_good 明日/あした/tomorrow は/-/as_for ちょうど/-/just 暇/ひま/free ですよ。/ですよ/I_am 行きましょう！/いきましょう/let’s_go|Sounds good! I happen to be free tomorrow. Let’s go!',
              f ? 'unimpressed' : 'happy',
              f
                ? 'Using 〜ましょう before checking sounded like you already decided for your manager.'
                : '〜ませんか gives your manager a polite, comfortable way to say yes.',
            ],
          ),
        (h) =>
          turn(
            (h[0]?.f
              ? 'では、/では/well 十二時/じゅうにじ/twelve_o’clock に/-/at 駅/えき/station の/-/of 入口/いりぐち/entrance で/-/at いいですか？/いいですか/is_that_okay 明日/あした/tomorrow は/-/as_for 晴れ/はれ/sunny ですよ。/ですよ/it_is|'
              : '明日/あした/tomorrow の/-/of 天気/てんき/weather は/-/as_for 晴れ/はれ/sunny ですよ。/ですよ/it_is 十二時/じゅうにじ/twelve_o’clock に/-/at 駅/えき/station の/-/of 入口/いりぐち/entrance で/-/at いいですか？/いいですか/is_that_okay|') +
              (h[0]?.f
                ? 'Well then, is twelve o’clock at the station entrance okay? Tomorrow is sunny.'
                : 'Tomorrow’s weather is sunny. Is twelve o’clock at the station entrance okay?'),
            'Confirm meeting at the entrance',
            ['駅の入口で会い/えきのいりぐちであい/meet_at_the_station_entrance', '十二時に会い/じゅうにじにあい/meet_at_twelve'],
            [
              ['ましょう/-/let’s', 'Now that your manager has agreed, 〜ましょう smoothly confirms the shared plan.'],
              ['ませんか/-/would_you_like_to', 'Asking 〜ませんか again after they already agreed feels like starting over.'],
            ],
            (x, w, f) => [
              f ? `Would you like to ${x}?` : `Let’s ${x}!`,
              f
                ? 'ええ、/ええ/yes それで/-/with_that いいですよ！/いいですよ/that’s_fine 十二時/じゅうにじ/twelve に/-/at 駅/えき/station の/-/of 入口/いりぐち/entrance で/-/at 会いましょう。/あいましょう/let’s_meet|Yes, that works! Let’s meet at the station entrance at twelve.'
                : 'はい、/はい/yes 十二時/じゅうにじ/twelve に/-/at 駅/えき/station の/-/of 入口/いりぐち/entrance ですね！/ですね/got_it 明日/あした/tomorrow 会いましょう！/あいましょう/see_you|Yes, twelve at the station entrance! See you tomorrow!',
              f ? 'expectant' : 'happy',
              f
                ? 'Your manager already said yes, so 〜ませんか felt redundant here.'
                : 'Once both sides agree, 〜ましょう confirms the arrangement cleanly.',
            ],
          ),
      ]),
      scenario('Inviting a classmate', 'Tanaka', 'client', 'Library entrance', 'recall', [
        () =>
          turn(
            'こんにちは！/こんにちは/hello 図書館/としょかん/library で/-/at よく/-/often 会いますね。/あいますね/we_meet 今週/こんしゅう/this_week の/-/of 土曜日/どようび/Saturday は/-/as_for 暇/ひま/free ですか？/ですか/are_you|Hello! We run into each other at the library a lot. Are you free this Saturday?',
            'Politely invite Tanaka to a movie',
            ['一緒に映画を見に行き/いっしょにえいがをみにいき/go_see_a_movie_together', '公園で散歩し/こうえんでさんぽし/walk_in_the_park'],
            [
              ['ませんか/-/would_you_like_to', 'With someone you speak politely with, 〜ませんか makes a warm, low-pressure invite.'],
              ['ましょう/-/let’s', '〜ましょう before checking if they want to come can feel abrupt.'],
            ],
            (x, w, f) => [
              f ? `Let’s ${x}!` : `Would you like to ${x}?`,
              f
                ? 'あっ、/あっ/oh ちょっと/-/a_bit びっくり/-/surprised しました！/しました/was でも、/でも/well 土曜日/どようび/Saturday は/-/as_for 暇/ひま/free ですよ。/ですよ/I_am|Oh, you caught me off guard! Well, I am free Saturday.'
                : 'いいですね！/いいですね/sounds_lovely 土曜日/どようび/Saturday は/-/as_for 暇/ひま/free です！/です/I_am 行きましょう！/いきましょう/let’s_go|Sounds lovely! I’m free Saturday! Let’s go!',
              f ? 'expectant' : 'happy',
              f
                ? '〜ましょう felt slightly sudden before Tanaka said yes.'
                : '〜ませんか gives Tanaka an easy, polite invitation.',
            ],
          ),
        () =>
          turn(
            '土曜日/どようび/Saturday は/-/as_for 晴れる/はれる/be_sunny といいですね！/といいですね/hope_so 昼御飯/ひるごはん/lunch の/-/of あと、/あと/after 二時/にじ/two_o’clock に/-/at 駅/えき/station で/-/at いいですか？/いいですか/is_that_okay|Hope Saturday is sunny! Is two o’clock at the station after lunch okay?',
            'Confirm meeting at two',
            ['二時に駅で会い/にじにえきであい/meet_at_the_station_at_two', '駅の前で会い/えきのまえであい/meet_in_front_of_the_station'],
            [
              ['ましょう/-/let’s', 'Now that you’re both in, 〜ましょう confirms the plan smoothly.'],
              ['ませんか/-/would_you_like_to', '〜ませんか sounds overly hesitant once they already said yes.'],
            ],
            (x, w, f) => [
              f ? `Would you like to ${x}?` : `Let’s ${x}!`,
              f
                ? w
                  ? 'ええ、/ええ/yes 大丈夫/だいじょうぶ/fine ですよ！/ですよ/it_is 二時/にじ/two に/-/at 駅/えき/station の/-/of 前/まえ/front で/-/in 待ちますね。/まちますね/I’ll_wait|Yes, that’s totally fine! I’ll wait in front of the station at two.'
                  : 'ええ、/ええ/yes 大丈夫/だいじょうぶ/fine ですよ！/ですよ/it_is 二時/にじ/two に/-/at 駅/えき/station で/-/at 待ちますね。/まちますね/I’ll_wait|Yes, that’s totally fine! I’ll wait at the station at two.'
                : w
                  ? 'はい！/はい/yes 二時/にじ/two に/-/at 駅/えき/station の/-/of 前/まえ/front ですね！/ですね/got_it 楽しい/たのしい/fun 土曜日/どようび/Saturday に/-/to なりますね！/なりますね/will_be|Yes! Two in front of the station! It’s going to be a fun Saturday!'
                  : 'はい！/はい/yes 二時/にじ/two に/-/at 駅/えき/station ですね！/ですね/got_it 楽しい/たのしい/fun 土曜日/どようび/Saturday に/-/to なりますね！/なりますね/will_be|Yes! Two at the station! It’s going to be a fun Saturday!',
              f ? 'expectant' : 'happy',
              f
                ? 'Tanaka had already agreed, so 〜ませんか felt cautious.'
                : '〜ましょう wraps up the agreed plan warmly.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u16': lesson(
    'Helping at the office',
    'Editor',
    'editor',
    '〜てください · 〜ないでください',
    [
      () =>
        turn(
          'どうも！/どうも/hey_there 今日、/きょう/today 三人/さんにん/three_people 来ますよ。/きますよ/are_coming 机/つくえ/desk の/-/of 上/うえ/top の/-/of 紙、/かみ/papers コピーしますか？/こぴーしますか/shall_I_copy|Hey there! Three people are coming today. Should I copy the papers on the desk?',
          'Ask your coworker to copy (or leave) the pages',
          ['この紙をコピーし/このかみをこぴーし/copy_these_pages', 'この地図をコピーし/このちずをこぴーし/copy_this_map'],
          [
            ['てください/-/please_do', 'Verb て-form + ください makes a polite request (“Please do...”).'],
            ['ないでください/-/please_don’t', 'Verb ない-form + でください politely asks someone not to do something.'],
          ],
          (x, w, f) => [
            f ? `Please don’t ${x}.` : `Please ${x}.`,
            f
              ? 'あっ、/あっ/oh わかりました！/わかりました/got_it そのまま/-/as_is 机/つくえ/desk の/-/of 上/うえ/top に/-/on 置きますね。/おきますね/I’ll_leave_them|Oh, got it! I’ll leave them right on the desk.'
              : 'わかりました！/わかりました/got_it すぐ/-/right_away コピーしますね！/こぴーしますね/I’ll_copy_them|Got it! I’ll copy them right away!',
            f ? 'expectant' : 'happy',
            f
              ? 'しないでください politely stops someone before they do it.'
              : 'してください makes a clear, polite request.',
          ],
        ),
      () =>
        turn(
          'あ、/あ/oh 玄関/げんかん/entryway に/-/at 大きい/おおきい/big 箱/はこ/box がありました！/がありました/there_was 今、/いま/now 開けますか？/あけますか/shall_I_open|Oh, there was a big box at the entryway! Should I open it now?',
          'Ask your coworker not to open the box',
          ['その箱を開け/そのはこをあけ/open_that_box', 'このかばんを開け/このかばんをあけ/open_this_bag'],
          [
            ['ないでください/-/please_don’t', 'Attach ないでください to the stem (開け + ないでください) to ask them not to open it.'],
            ['てください/-/please_do', 'Attach てください to ask them to go ahead and open it.'],
          ],
          (x, w, f) => [
            f ? `Please ${x}.` : `Please don’t ${x}.`,
            f
              ? 'わかりました！/わかりました/got_it 今、/いま/now 開けますね！/あけますね/I’ll_open_it|Got it! I’ll open it right now!'
              : 'あっ、/あっ/oh わかりました！/わかりました/got_it そのまま/-/as_is 置きますね。/おきますね/I’ll_leave_it|Oh, got it! I’ll leave it unopened.',
            f ? 'expectant' : 'happy',
            f
              ? 'てください asks them to go ahead and open it.'
              : 'ないでください politely asks them to leave it closed.',
          ],
        ),
      () =>
        turn(
          'あ、/あ/oh あと/-/also 箱/はこ/box の/-/of 上/うえ/top の/-/of 紙/かみ/sheet に/-/on 名前/なまえ/name を/-/object 書きますか？/かきますか/shall_I_write ボールペン、/ぼーるぺん/ballpoint_pen 借りますね！/かりますね/I’ll_borrow|Oh, also should I write my name on the sheet on the box? I’ll borrow a ballpoint pen!',
          'Tell your coworker whether to write their name',
          ['名前/なまえ/your_name', '会社の名前/かいしゃのなまえ/the_company_name'],
          [
            ['を書いてください/をかいてください/please_write', '書く becomes 書いて in the て-form: 書いてください means “Please write.”'],
            ['を書かないでください/をかかないでください/please_don’t_write', '書く becomes 書かない in the ない-form: 書かないでください means “Please don’t write.”'],
          ],
          (x, w, f) => [
            f ? `Please don’t write ${x}.` : `Please write ${x}.`,
            f
              ? 'あっ、/あっ/oh わかりました！/わかりました/got_it 何/なに/anything も/-/not 書きませんね。/かきませんね/I_won’t_write 教えてくれて、/おしえてくれて/for_telling_me ありがとうございます！/ありがとうございます/thank_you|Oh, got it! I won’t write anything. Thanks for letting me know!'
              : 'はい、/はい/sure すぐ/-/right_away 書きますね！/かきますね/I’ll_write_it あとで/-/later 見せますね！/みせますね/I’ll_show_you|Sure, I’ll write it right away! I’ll show you later!',
            'happy',
            f
              ? '書かないでください stops them from writing on the sheet.'
              : '書いてください politely asks them to fill it in.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜てください',
          slot: 'Verb て-form',
          attach: '+ ください',
          feel: 'Politely asks someone to do something for you.',
          exampleStem: 'この紙をコピーし',
          exampleEnd: 'てください',
          exampleEn: 'Please copy these pages.',
        },
        {
          label: '〜ないでください',
          slot: 'Verb ない-form',
          attach: '+ でください',
          feel: 'Politely asks someone not to do something.',
          exampleStem: 'その箱を開け',
          exampleEnd: 'ないでください',
          exampleEn: 'Please don’t open that box.',
        },
      ],
      moments: [
        {
          tag: 'PLEASE DO',
          prompt: 'Editor: Should I copy the papers on the desk?',
          stem: 'この紙をコピーし',
          end: 'てください',
          caption: 'Polite request',
        },
        {
          tag: 'PLEASE DON’T',
          prompt: 'Editor: Should I open that box now?',
          stem: 'その箱を開け',
          end: 'ないでください',
          caption: 'Polite “don’t”',
        },
      ],
    },
    [
      scenario('Phone call from a client', 'Client', 'client', 'Office phone desk', 'transfer', [
        () =>
          turn(
            'もしもし！/もしもし/hello_on_phone 今、/いま/now 駅/えき/station の/-/of 出口/でぐち/exit に/-/at います。/います/I_am 手紙/てがみ/letter に/-/in 地図/ちず/map がありますけど、/がありますけど/there_is_but よく/-/well わかりません。/わかりません/not_sure 会社/かいしゃ/company までの/-/to 道/みち/way を/-/object 教えて/おしえて/tell 下さい！/ください/please|Hello? I’m at the station exit right now. There’s a map in the letter, but I’m not sure where to go. Please tell me the way to the company!',
            'Ask the client to look at the directions map',
            ['その地図/そのちず/that_map', 'その手紙/そのてがみ/that_letter'],
            [
              ['を見てください/をみてください/please_look_at', '見る becomes 見て in the て-form: 見てください (“Please look at”).'],
              ['を見ないでください/をみないでください/please_don’t_look_at', '見る becomes 見ない in the ない-form: 見ないでください (“Please don’t look at”).'],
            ],
            (x, w, f) => [
              f ? `Please don’t look at ${x}.` : `Please look at ${x}.`,
              f
                ? 'あっ、/あっ/oh わかりました！/わかりました/got_it じゃあ/-/then 電話/でんわ/phone で/-/by ゆっくり/-/slowly 教えて/おしえて/tell 下さいね。/くださいね/please|Oh, got it! Please guide me slowly over the phone then.'
                : 'はい、/はい/yes 今/いま/now 見ます！/みます/I’ll_look まっすぐ/-/straight 行って/いって/go_and 左/ひだり/left ですね！/ですね/got_it|Yes, looking at it now! Straight ahead and left!',
              f ? 'expectant' : 'happy',
              f
                ? '見ないでください tells the client to put it aside and listen instead.'
                : '見てください politely directs the client to check the map.',
            ],
          ),
        (h) =>
          turn(
            (h[0]?.f
              ? 'どうも/-/thank_you ありがとうございます！/ありがとうございます/thank_you_very_much もう/-/already 会社/かいしゃ/company の/-/of 入口/いりぐち/entrance です。/です/I’m_at '
              : 'もうすぐ/-/almost 会社/かいしゃ/company の/-/of 入口/いりぐち/entrance です！/です/I’m_at ') +
              '手紙/てがみ/the_letter は/-/as_for 入口/いりぐち/entrance の/-/of 人/ひと/person に/-/to 渡しますか？/わたしますか/shall_I_hand_over|' +
              (h[0]?.f
                ? 'Thank you very much! I’m at the company entrance now. Should I hand the letter to the person at the entrance?'
                : 'I’m almost at the company entrance! Should I hand the letter to the person at the entrance?'),
            'Tell the client whether to hand over the letter',
            ['その手紙/そのてがみ/that_letter', 'その箱/そのはこ/that_box'],
            [
              ['を渡してください/をわたしてください/please_hand_over', '渡す becomes 渡して: 渡してください politely asks them to hand it over.'],
              ['を渡さないでください/をわたさないでください/please_don’t_hand_over', '渡す becomes 渡さない: 渡さないでください asks them to hold onto it.'],
            ],
            (x, w, f) => [
              f ? `Please don’t hand over ${x}.` : `Please hand over ${x}.`,
              f
                ? 'かしこまりました！/かしこまりました/certainly 会う/あう/meet まで/-/until 誰/だれ/anyone にも/-/to_no_one 渡しませんね。/わたしませんね/I_won’t_hand_it_over|Certainly! I won’t hand it to anyone until we meet.'
                : 'かしこまりました！/かしこまりました/certainly 入口/いりぐち/entrance の/-/of 人/ひと/person に/-/to 渡します。/わたします/I’ll_hand_over どうも/-/thank_you ありがとうございます！/ありがとうございます/thank_you_very_much|Certainly! I’ll hand it to the person at the entrance. Thank you very much!',
              f ? 'expectant' : 'happy',
              f
                ? '渡さないでください asks the client to wait before handing it over.'
                : '渡してください politely asks them to hand it over.',
            ],
          ),
      ]),
      scenario('Surprise party secret', 'Mika', 'mika', 'Office break room', 'transfer', [
        () =>
          turn(
            '来週、/らいしゅう/next_week ケン/けん/Ken の/-/of パーティー/ぱーてぃー/party を/-/object するよ！/するよ/we’re_throwing ケン/けん/Ken に/-/to もう/-/already 言う？/いう/tell|We’re throwing a party for Ken next week! Should I tell Ken yet?',
            'Ask Mika not to mention the party',
            ['パーティーのこと/ぱーてぃーのこと/about_the_party', '来週のこと/らいしゅうのこと/about_next_week'],
            [
              ['を言わないでください/をいわないでください/please_don’t_say', '言う becomes 言わない (not 言ない): 言わないでください means “Please don’t tell.”'],
              ['を言ってください/をいってください/please_say', '言う becomes 言って in the て-form: 言ってください means “Please tell.”'],
            ],
            (x, w, f) => [
              f
                ? `Please tell him ${x}.`
                : `Please don’t mention ${w ? 'next week' : 'the party'}.`,
              f
                ? 'わかった！/わかった/got_it じゃあ/-/then 今日/きょう/today ケン/けん/Ken に/-/to 教えるね！/おしえるね/I’ll_tell|Got it! I’ll tell Ken today then!'
                : 'わかった！/わかった/got_it 誰/だれ/anyone にも/-/to_no_one 言わないよ！/いわないよ/I_won’t_tell|Got it! I won’t tell anyone!',
              f ? 'expectant' : 'happy',
              f
                ? '言ってください lets Mika go ahead and spill the news.'
                : '言わないでください keeps the surprise under wraps.',
            ],
          ),
        (h) =>
          turn(
            (h[0]?.f
              ? 'あ、/あ/oh パーティー/ぱーてぃー/party で/-/at 使う/つかう/use カメラ/かめら/camera も/-/also 借りたよ！/かりたよ/I_borrowed '
              : 'あ、/あ/oh パーティー/ぱーてぃー/party で/-/at 使う/つかう/use カメラ、/かめら/camera 昨日/きのう/yesterday 友達/ともだち/friend から/-/from 借りたよ！/かりたよ/I_borrowed ') +
              '見せる？/みせる/want_to_see|' +
              (h[0]?.f
                ? 'Oh, I borrowed a camera for the party too! Want me to show you?'
                : 'Oh, I borrowed a camera from a friend yesterday for the party! Want me to show you?'),
            'Ask Mika to show you the camera',
            ['そのカメラを見せ/そのかめらをみせ/show_me_that_camera', '新しいカメラを見せ/あたらしいかめらをみせ/show_me_the_new_camera'],
            [
              ['てください/-/please_do', '見せ + てください politely asks someone to show you something.'],
              ['ないでください/-/please_don’t', '見せ + ないでください asks them not to show it.'],
            ],
            (x, w, f) => [
              f ? `Please don’t ${x}.` : `Please ${x}.`,
              f
                ? 'そっか！/そっか/got_it じゃあ/-/then かばん/かばん/bag に/-/into 入れるね。/いれるね/I’ll_put|Got it! I’ll put it back in my bag then.'
                : 'はい/-/here どうぞ！/どうぞ/here_you_go いい/-/nice カメラ/かめら/camera だよ！/だよ/it_is|Here you go! It’s a nice camera!',
              f ? 'expectant' : 'happy',
              f
                ? '見せないでください asks Mika to keep it put away.'
                : '見せてください politely asks Mika to show you.',
            ],
          ),
      ]),
      scenario('Moving boxes at work', 'Manager', 'boss', 'Storage room', 'recall', [
        () =>
          turn(
            'どうも！/どうも/hey_there この/-/this 箱/はこ/box を/-/object 机/つくえ/desk の/-/of 上/うえ/top に/-/onto 上げますよ。/あげますよ/I’ll_lift その/-/that 荷物/にもつ/package も/-/also 上げますか？/あげますか/shall_I_lift|Hey there! I’ll lift this box onto the desk. Should I lift that package too?',
            'Ask your manager to lift (or leave) the package',
            ['この荷物を上げ/このにもつをあげ/lift_this_package', 'この箱を上げ/このはこをあげ/lift_this_box'],
            [
              ['てください/-/please_do', '上げ + てください politely asks someone to lift it up.'],
              ['ないでください/-/please_don’t', '上げ + ないでください politely asks them not to lift it.'],
            ],
            (x, w, f) => [
              f ? `Please don’t ${x}.` : `Please ${x}.`,
              f
                ? 'あっ、/あっ/oh ありがとう！/ありがとう/thanks じゃあ/-/then 下/した/below に/-/down 置きますね。/おきますね/I’ll_put|Oh, thanks! I’ll set it down below then.'
                : 'よし、/よし/alright 机/つくえ/desk の/-/of 上/うえ/top に/-/onto 上げますよ！/あげますよ/I’ll_lift よいしょ！/よいしょ/heave_ho|Alright, lifting it onto the desk! Heave-ho!',
              'happy',
              f
                ? '上げないでください saves your manager from lifting it.'
                : '上げてください politely asks them to lift it up.',
            ],
          ),
        () =>
          turn(
            'ふう、/ふう/phew 今週/こんしゅう/this_week は/-/as_for よく/-/hard 働きましたね！/はたらきましたね/we_worked 少し/すこし/a_bit 休もうかな。/やすもうかな/maybe_rest|Phew, we worked hard this week! Maybe I’ll take a short break.',
            'Warmly invite your manager to rest',
            ['ここで/ここで/right_here', '部屋で/へやで/in_the_room'],
            [
              ['休んでください/やすんでください/please_rest', '休む becomes 休んで in the て-form: 休んでください warmly tells someone to rest.'],
              ['休まないでください/やすまないでください/please_don’t_rest', '休む becomes 休まない: 休まないでください tells them NOT to rest!'],
            ],
            (x, w, f) => [
              f ? `Please don’t rest ${x}.` : `Please rest ${x}.`,
              f
                ? 'えっ、/えっ/what まだ/-/still 仕事/しごと/work ですか！/ですか/more わかりましたよ…/わかりましたよ/alright|What, still more work?! Alright, alright…'
                : 'ありがとうございます！/ありがとうございます/thank_you じゃあ/-/then コーヒー/こーひー/coffee を/-/object 飲みますよ。/のみますよ/I’ll_drink|Thank you! I’ll have some coffee then.',
              f ? 'shocked' : 'happy',
              f
                ? '休まないでください shocked your manager — it told them not to rest!'
                : '休んでください warmly invites your manager to take a break.',
            ],
          ),
      ]),
      scenario('Closing up for the night', 'Ken', 'ken', 'Office entryway', 'recall', [
        () =>
          turn(
            'もう/-/already 夜/よる/night だね！/だね/it_is 外/そと/outside は/-/as_for 雨/あめ/rain だし、/だし/and 風/かぜ/wind も/-/also 強い/つよい/strong よ。/よ/really 帰る/かえる/head_home 前/まえ/before に/-/before 門/もん/gate を/-/object 閉める？/しめる/close|It’s night already! It’s rainy and windy outside. Should I close the gate before we head home?',
            'Ask Ken to close the gate',
            ['門を閉め/もんをしめ/close_the_gate', 'ドアを閉め/どあをしめ/close_the_door'],
            [
              ['てください/-/please_do', '閉め + てください politely asks someone to close it.'],
              ['ないでください/-/please_don’t', '閉め + ないでください asks them to leave it open.'],
            ],
            (x, w, f) => [
              f ? `Please don’t ${x}.` : `Please ${x}.`,
              f
                ? 'えっ、/えっ/huh 閉めないの！/しめないの/not_closing わかったよ！/わかったよ/got_it|Huh, leaving it open! Got it!'
                : 'わかった！/わかった/got_it すぐ/-/right_away 閉めるね。/しめるね/I’ll_close_it|Got it! I’ll close it right away.',
              f ? 'shocked' : 'happy',
              f
                ? '閉めないでください surprised Ken — you asked him to leave it open!'
                : '閉めてください cleanly asks him to close it.',
            ],
          ),
        () =>
          turn(
            'よし、/よし/alright じゃあ/-/then 帰ろう！/かえろう/let’s_go_home えっと、/えっと/let’s_see 傘/かさ/umbrella と/-/and 鍵/かぎ/keys は/-/as_for 玄関/げんかん/entryway に/-/by 置いたよ。/おいたよ/I_left|Alright, let’s head home! Let’s see, I left my umbrella and keys by the entryway.',
            'Remind Ken not to forget his umbrella',
            ['傘を忘れ/かさをわすれ/forget_your_umbrella', '鍵を忘れ/かぎをわすれ/forget_your_keys'],
            [
              ['ないでください/-/please_don’t', '忘れ + ないでください is the go-to polite reminder: “Please don’t forget!”'],
              ['てください/-/please_do', '忘れ + てください literally says “Please forget it!”'],
            ],
            (x, w, f) => [
              f ? `Please ${x}.` : `Please don’t ${x}.`,
              f
                ? w
                  ? 'ええっ、/ええっ/whoa 忘れる/わすれる/forget の！/の/really 家/いえ/house に/-/into 入れない/いれない/can’t_get_in よ！/よ/you_know|Whoa, forget them?! I won’t be able to get into my house!'
                  : 'ええっ、/ええっ/whoa 忘れる/わすれる/forget の！/の/really 外/そと/outside は/-/as_for 雨/あめ/rain だよ！/だよ/it_is|Whoa, forget it?! It’s raining outside!'
                : 'あっ、/あっ/oh ありがとう！/ありがとう/thanks いつも/-/always 忘れるよ。/わすれるよ/I_forget また/-/again 明日/あした/tomorrow ね！/ね/see_you|Oh, thanks! I always forget it. See you tomorrow!',
              f ? 'shocked' : 'happy',
              f
                ? '忘れてください literally told Ken to leave it behind!'
                : '忘れないでください is the everyday polite reminder.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u17': lesson(
    'At the produce stand',
    'Shopkeeper',
    'clerk',
    'いくら · いくつ · 〜個 · 〜本',
    [
      () =>
        turn(
          'いらっしゃい！/いらっしゃい/welcome 今日/きょう/today は/-/as_for 甘い/あまい/sweet 果物/くだもの/fruit と/-/and トマト/とまと/tomatoes が/-/subject 本当に/ほんとうに/really 安い/やすい/cheap よ！/よ/you_know|Welcome! Today’s sweet fruit and tomatoes are really cheap!',
          'Ask how much the fruit costs',
          ['この果物は/このくだものは/this_fruit', 'このトマトは/このとまとは/these_tomatoes'],
          [
            ['いくらですか/-/how_much_is_it', 'いくら asks the price in yen.'],
            ['いくつですか/-/how_many_are_there', 'いくつ asks “how many” — the count, not the price.'],
          ],
          (x, w, f) => [
            f
              ? w
                ? 'How many of these tomatoes are there?'
                : 'How many pieces of this fruit are there?'
              : w
                ? 'How much are these tomatoes?'
                : 'How much is this fruit?',
            f
              ? '箱/はこ/box の/-/of 中/なか/inside に/-/in 五個/ごこ/five_pieces あるよ！/あるよ/there_are 一個/いっこ/one_piece 百五十円/ひゃくごじゅうえん/150_yen だよ。/だよ/is|There are five in the box! 150 yen each.'
              : '一個/いっこ/one_piece 百五十円/ひゃくごじゅうえん/150_yen だよ！/だよ/it_is 本当に/ほんとうに/really 安い/やすい/cheap よ！/よ/you_know|150 yen for one! Really cheap!',
            f ? 'expectant' : 'happy',
            f
              ? 'いくつですか asked how many were in the box instead of the price.'
              : 'いくらですか directly asks the price in yen.',
          ],
        ),
      () =>
        turn(
          '三個/さんこ/three_pieces で/-/for 四百円/よんひゃくえん/400_yen だよ！/だよ/it_is いくつ/-/how_many 買う？/かう/buy|Three for 400 yen! How many are you buying?',
          'Order three pieces with the right counter',
          ['果物/くだもの/fruit', 'トマト/とまと/tomatoes'],
          [
            ['を三個ください/をさんこください/three_pieces_please', 'Use 〜個 (こ) for small round or compact items like fruit and tomatoes.'],
            ['を三本ください/をさんぼんください/three_long_items_please', '〜本 (ほん/ぼん) is for long, cylindrical items like bottles — not round fruit.'],
          ],
          (x, w, f) => [
            f ? `Three (long items) of ${x}, please.` : `Three pieces of ${x}, please.`,
            f
              ? 'はは、/はは/haha 三本/さんぼん/sanbon は/-/as_for 飲み物/のみもの/bottles とかだよ！/とかだよ/things_like ' +
                (w ? 'トマト/とまと/tomatoes' : '果物/くだもの/fruit') +
                ' は/-/as_for 三個/さんこ/sanko ね、/ね/okay 四百円/よんひゃくえん/400_yen だよ！/だよ/is|Haha, sanbon is for things like bottles! For ' +
                (w ? 'tomatoes' : 'fruit') +
                ' it’s sanko — 400 yen!'
              : 'はい、/はい/sure 三個/さんこ/three_pieces で/-/for 四百円/よんひゃくえん/400_yen ね！/ね/okay|Sure, three for 400 yen!',
            f ? 'expectant' : 'happy',
            f
              ? '三本 uses the counter for long things, so the shopkeeper gently corrects you to 三個.'
              : '三個 uses 〜個, the right counter for round fruit and produce.',
          ],
        ),
      () =>
        turn(
          '牛乳/ぎゅうにゅう/milk も/-/also お茶/おちゃ/tea もあるよ！/もあるよ/we_have 一本/いっぽん/one_bottle 二百円、/にひゃくえん/200_yen 二本/にほん/two_bottles で/-/for 三百八十円/さんびゃくはちじゅうえん/380_yen だよ！/だよ/it_is|We have milk and tea too! 200 yen for one bottle, or 380 yen for two!',
          'Order two bottles with the right counter',
          ['牛乳/ぎゅうにゅう/milk', 'お茶/おちゃ/tea'],
          [
            ['を二本ください/をにほんください/two_bottles_please', 'Use 〜本 (ほん) for bottles and other long cylindrical items.'],
            ['を二個ください/をにこください/two_pieces_please', '〜個 is for compact items — bottles take 〜本 instead.'],
          ],
          (x, w, f) => [
            f ? `Two (pieces) of ${x}, please.` : `Two bottles of ${x}, please.`,
            f
              ? (w ? 'お茶/おちゃ/tea' : '牛乳/ぎゅうにゅう/milk') +
                ' は/-/as_for 二本/にほん/nihon だよ！/だよ/it_is お会計/おかいけい/the_total は/-/is 七百八十円/ななひゃくはちじゅうえん/780_yen ね、/ね/okay ありがとう！/ありがとう/thanks|For ' +
                (w ? 'tea' : 'milk') +
                ' it’s nihon! Your total is 780 yen, thanks!'
              : 'はい、/はい/sure 二本/にほん/two_bottles ね！/ね/okay お会計/おかいけい/the_total は/-/is 七百八十円/ななひゃくはちじゅうえん/780_yen だよ、/だよ/it_is ありがとう！/ありがとう/thanks|Sure, two bottles! Your total is 780 yen, thanks!',
            f ? 'expectant' : 'happy',
            f
              ? 'Bottles take 〜本, so the shopkeeper clarifies 二本.'
              : '二本 matches long cylindrical bottles naturally.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: 'いくら vs. いくつ',
          slot: 'Itemは',
          attach: '+ いくらですか / いくつですか',
          feel: 'いくら asks the price in yen; いくつ asks the count (how many).',
          exampleStem: 'この果物は',
          exampleEnd: 'いくらですか',
          exampleEn: 'How much is this fruit?',
        },
        {
          label: '〜個 vs. 〜本',
          slot: 'Item',
          attach: '+ を三個 / を二本ください',
          feel: 'Use 〜個 for small compact items (fruit, eggs) and 〜本 for long items (bottles, pens, umbrellas).',
          exampleStem: '果物',
          exampleEnd: 'を三個ください',
          exampleEn: 'Three pieces of fruit, please.',
        },
      ],
      moments: [
        {
          tag: 'ASK PRICE',
          prompt: 'Shopkeeper: Today’s fruit is really cheap!',
          stem: 'この果物は',
          end: 'いくらですか',
          caption: 'Price in yen',
        },
        {
          tag: 'COUNT ITEMS',
          prompt: 'Shopkeeper: Three for 400 yen! How many?',
          stem: '果物',
          end: 'を三個ください',
          caption: 'Small items take 個',
        },
      ],
    },
    [
      scenario('Morning bakery counter', 'Clerk', 'clerk', 'Neighborhood bakery', 'transfer', [
        () =>
          turn(
            'おはようございます！/おはようございます/good_morning ちょうど/-/right_at 九時/くじ/nine_o’clock ですね。/ですね/it_is 甘い/あまい/sweet パン/ぱん/bread が/-/subject できましたよ。/できましたよ/is_ready どうですか？/どうですか/how_about_it|Good morning! Right at 9 a.m. — the fresh sweet bread is ready! How about some?',
            'Ask the price of the sweet bread',
            ['この甘いパンは/このあまいぱんは/this_sweet_bread', 'この卵のパンは/このたまごのぱんは/this_egg_bread'],
            [
              ['いくらですか/-/how_much_is_it', 'Use いくらですか to ask the price in yen.'],
              ['いくつですか/-/how_many_are_there', 'いくつですか asks how many rolls there are, not the price.'],
            ],
            (x, w, f) => [
              f
                ? w
                  ? 'How many of these egg rolls are there?'
                  : 'How many of these sweet rolls are there?'
                : `How much is ${x}?`,
              f
                ? 'いま、/いま/right_now お皿/おさら/tray に/-/on 五個/ごこ/five_pieces ありますよ！/ありますよ/there_are 一個/いっこ/one_piece 百六十円/ひゃくろくじゅうえん/160_yen です。/です/is|There are five on the tray right now! 160 yen each.'
                : '一個/いっこ/one_piece 百六十円/ひゃくろくじゅうえん/160_yen です！/です/is 美味しい/おいしい/delicious ですよ。/ですよ/really|It’s 160 yen each! Really delicious.',
              f ? 'expectant' : 'happy',
              f
                ? 'いくつですか asked how many were on the tray.'
                : 'いくらですか gives you the yen price right away.',
            ],
          ),
        () =>
          turn(
            '甘い/あまい/sweet パン/ぱん/bread は/-/as_for いくつ/-/how_many にしますか？/にしますか/would_you_like|How many sweet rolls would you like?',
            'Order two rolls with the right counter',
            ['甘いパン/あまいぱん/sweet_bread', '卵のパン/たまごのぱん/egg_bread'],
            [
              ['を二個ください/をにこください/two_pieces_please', 'Bread rolls are compact items, so count them with 〜個 (二個).'],
              ['を二本ください/をにほんください/two_long_items_please', '〜本 is for long cylindrical objects, not round bread rolls.'],
            ],
            (x, w, f) => [
              f ? `Two (long items) of ${x}, please.` : `Two pieces of ${x}, please.`,
              f
                ? 'パン/ぱん/bread は/-/as_for 二個/にこ/niko ですね！/ですね/it_is 三百二十円/さんびゃくにじゅうえん/320_yen です。/です/is 今日/きょう/today は/-/as_for サービス/さーびす/on_the_house で、/で/so 袋/ふくろ/bag は/-/as_for 零円/れいえん/zero_yen ですよ！/ですよ/is|For bread it’s niko! That’s 320 yen. And today the bag is on the house — zero yen!'
                : 'はい、/はい/yes 二個/にこ/two_pieces で/-/for 三百二十円/さんびゃくにじゅうえん/320_yen です！/です/is 今日/きょう/today は/-/as_for サービス/さーびす/on_the_house で、/で/so 袋/ふくろ/bag は/-/as_for 零円/れいえん/zero_yen ですよ。/ですよ/is|Yes, two for 320 yen! And today the bag is on the house — zero yen.',
              f ? 'expectant' : 'happy',
              f
                ? 'Bread rolls take 〜個, so the clerk gently notes 二個.'
                : '二個 uses the right counter for bread rolls.',
            ],
          ),
      ]),
      scenario('Station ticket counter', 'Mika', 'mika', 'Train station', 'transfer', [
        () =>
          turn(
            '七時/しちじ/seven_o’clock の/-/of 電車/でんしゃ/train に/-/on 乗ろうよ！/のろうよ/let’s_ride 小さい/ちいさい/little 子供/こども/children は/-/as_for ゼロ円/ぜろえん/zero_yen だね。/だね/are 大人/おとな/adult の/-/of 切符/きっぷ/ticket は/-/as_for どうかな？/どうかな/I_wonder|Let’s take the 7 o’clock train! Little kids ride for zero yen. Wonder about adult tickets?',
            'Ask how much the adult ticket costs',
            ['大人の切符は/おとなのきっぷは/the_adult_ticket', 'バスの切符は/ばすのきっぷは/the_bus_ticket'],
            [
              ['いくらですか/-/how_much_is_it', 'Use いくらですか to ask the ticket price.'],
              ['いくつですか/-/how_many_are_there', 'いくつですか asks how many tickets rather than the price.'],
            ],
            (x, w, f) => [
              f
                ? w
                  ? 'How many bus tickets are there?'
                  : 'How many adult tickets are there?'
                : `How much is ${x}?`,
              f
                ? '二人/ふたり/two_of_us だよ！/だよ/it’s 電車/でんしゃ/train は/-/as_for 二千円、/にせんえん/2,000_yen バス/ばす/bus は/-/as_for 九百円/きゅうひゃくえん/900_yen だね。/だね/is|Just the two of us! The train is 2,000 yen and the bus is 900 yen.'
                : w
                  ? 'バス/ばす/bus は/-/as_for 九百円/きゅうひゃくえん/900_yen だよ！/だよ/it’s 電車/でんしゃ/train は/-/as_for 二千円/にせんえん/2,000_yen だね。/だね/is 電車/でんしゃ/train は/-/as_for ちょっと/-/a_bit 高い/たかい/expensive ね。/ね/huh|The bus is 900 yen! The train is 2,000 yen. The train is a bit pricey.'
                  : '電車/でんしゃ/train は/-/as_for 二千円/にせんえん/2,000_yen だよ！/だよ/it’s バス/ばす/bus は/-/as_for 九百円/きゅうひゃくえん/900_yen だね。/だね/is 電車/でんしゃ/train は/-/as_for ちょっと/-/a_bit 高い/たかい/expensive ね。/ね/huh|The train is 2,000 yen! The bus is 900 yen. The train is a bit pricey.',
              'expectant',
              f
                ? 'いくつですか asked how many tickets instead of the price.'
                : 'いくらですか gets you the yen price right away.',
            ],
          ),
        chooseWord(
          () =>
            turn(
              '二千円/にせんえん/2,000_yen は/-/as_for ちょっと/-/a_bit 高い/たかい/expensive けど、/けど/but バス/ばす/bus は/-/as_for 九百円/きゅうひゃくえん/900_yen で/-/at 安い/やすい/cheap よ！/よ/really どっち/-/which_one の/-/of 切符/きっぷ/ticket を/-/object 買う？/かう/buy|2,000 yen is a bit steep, but the bus is cheap at 900 yen! Which ticket should we buy?',
              'Choose which ticket to buy',
              ['九百円のバスの切符/きゅうひゃくえんのばすのきっぷ/the_900-yen_bus_ticket', '二千円の電車の切符/にせんえんのでんしゃのきっぷ/the_2,000-yen_train_ticket'],
              [
                ['を買いたいです/をかいたいです/want_to_buy', 'Item + を買いたいです says which ticket you want to buy.'],
                ['を買います/をかいます/will_buy', 'Item + を買います states directly that you’ll buy it.'],
              ],
              (x, w, f) => [
                f ? `I’ll buy ${x}.` : `I want to buy ${x}.`,
                w
                  ? 'いいね！/いいね/nice 七時/しちじ/seven_o’clock の/-/of 電車/でんしゃ/train にしよう！/にしよう/let’s_take 五千円/ごせんえん/5,000_yen あるから/-/since_I_have お金/おかね/money も/-/too 大丈夫/だいじょうぶ/fine だよ！/だよ/is|Nice! Let’s take the 7 o’clock train! I have 5,000 yen so we’re fine on cash!'
                  : 'いいね！/いいね/nice 安い/やすい/cheap バス/ばす/bus にしよう！/にしよう/let’s_take 五千円/ごせんえん/5,000_yen あるから/-/since_I_have お金/おかね/money も/-/too 大丈夫/だいじょうぶ/fine だよ！/だよ/is|Nice! Let’s take the cheap bus! I have 5,000 yen so we’re fine on cash!',
                'happy',
                f
                  ? '買います states your ticket choice clearly.'
                  : '買いたいです states which ticket you want to buy.',
              ],
            ),
          'Pick which ticket to buy',
        ),
      ]),
      scenario('Stationery shop', 'Ken', 'ken', 'Stationery & gift shop', 'recall', [
        () =>
          turn(
            'クラス/くらす/class の/-/for 買い物/かいもの/shopping だね！/だね/it_is みんな/-/everyone に/-/for ペン/ぺん/pens か/-/or 傘/かさ/umbrellas を/-/object 買うよ。/かうよ/we’ll_buy この/-/this 傘/かさ/umbrella は/-/as_for どうかな？/どうかな/how_about|Shopping for the class! We’re buying pens or umbrellas for everyone. What about this umbrella?',
            'Ask how much the umbrella costs',
            ['この傘は/このかさは/this_umbrella', 'このペンは/このぺんは/this_pen'],
            [
              ['いくらですか/-/how_much_is_it', 'Use いくらですか to check the price in yen.'],
              ['いくつですか/-/how_many_are_there', 'いくつですか asks how many items there are instead of the price.'],
            ],
            (x, w, f) => [
              f
                ? w
                  ? 'How many of these pens are there?'
                  : 'How many of these umbrellas are there?'
                : `How much is ${x}?`,
              f
                ? (w ? 'ペン/ぺん/pens' : '傘/かさ/umbrellas') +
                  ' は/-/as_for 三本/さんぼん/three あるよ。/あるよ/there_are でも/-/but 一本/いっぽん/one 三千円、/さんぜんえん/3,000_yen 高い/たかい/expensive ね！/ね/huh 鉛筆/えんぴつ/pencils は/-/as_for 五本/ごほん/five_pencils で/-/for 五百円/ごひゃくえん/500_yen だよ。/だよ/is|There are three ' +
                  (w ? 'pens' : 'umbrellas') +
                  ' here. 3,000 yen each though—expensive! Pencils are 500 yen for five.'
                : (w ? 'ペン/ぺん/that_pen も/-/also ' : '') +
                  '一本/いっぽん/one 三千円/さんぜんえん/3,000_yen だよ！/だよ/it_is 高い/たかい/expensive ね…/ね/huh 鉛筆/えんぴつ/pencils は/-/as_for 五本/ごほん/five_pencils で/-/for 五百円/ごひゃくえん/500_yen だよ！/だよ/is|' +
                  (w ? 'That pen is 3,000 yen too! ' : '3,000 yen for one umbrella! ') +
                  'Expensive… Pencils are 500 yen for five!',
              f ? 'expectant' : 'shocked',
              f
                ? 'いくつですか asked how many were on the shelf.'
                : 'いくらですか revealed the 3,000-yen price tag.',
            ],
          ),
        () =>
          turn(
            'じゃあ/-/then 安い/やすい/cheap 鉛筆/えんぴつ/pencils を/-/object 買おう！/かおう/let’s_buy お店/おみせ/shop の/-/of 人/ひと/staff に/-/to 言おう！/いおう/let’s_ask|Let’s buy the cheap pencils then! Let’s ask the shop staff!',
            'Ask for five pencils using the right counter',
            ['鉛筆/えんぴつ/pencils', 'ボールペン/ぼーるぺん/ballpoint_pens'],
            [
              ['を五本ください/をごほんください/five_long_items_please', 'Pencils and pens are long and thin, so count them with 〜本 (五本).'],
              ['を五個ください/をごこください/five_pieces_please', '〜個 is for compact items — pens and pencils take 〜本.'],
            ],
            (x, w, f) => [
              f ? `Five (pieces) of ${x}, please.` : `Five ${x}, please.`,
              f
                ? 'あっ、/あっ/oh ' +
                  (w ? 'ボールペン/ぼーるぺん/ballpoint_pens' : '鉛筆/えんぴつ/pencils') +
                  ' は/-/as_for 五本/ごほん/gohon だよ！/だよ/it_is でも/-/still 五百円/ごひゃくえん/500_yen で/-/for 安い/やすい/cheap ね！/ね/right|Oh, for ' +
                  (w ? 'ballpoint pens' : 'pencils') +
                  ' it’s gohon! Still, 500 yen is cheap!'
                : 'よし、/よし/great 五本/ごほん/five で/-/for 五百円/ごひゃくえん/500_yen だね！/だね/that’s お金/おかね/money も/-/too 大丈夫/だいじょうぶ/fine だよ！/だよ/is|Great, five for 500 yen! We’re good on money too!',
              f ? 'expectant' : 'happy',
              f
                ? 'Long thin objects like pencils and umbrellas take 〜本, not 〜個.'
                : '五本 uses the right counter for pencils.',
            ],
          ),
      ]),
      scenario('April concert booth', 'Clerk', 'clerk', 'Event ticket booth', 'recall', [
        chooseWord(
          () =>
            turn(
              'いらっしゃいませ！/いらっしゃいませ/welcome 四月/しがつ/April の/-/of 音楽/おんがく/music パーティー/ぱーてぃー/party の/-/of 切符/きっぷ/tickets ですね。/ですね/right 一万円/いちまんえん/10,000_yen と/-/and 千円/せんえん/1,000_yen の/-/of 切符/きっぷ/tickets があります。/があります/we_have|Welcome! Tickets for April’s music party. We have 10,000-yen and 1,000-yen tickets.',
              'Pick which ticket you want',
              ['千円の切符/せんえんのきっぷ/the_1,000-yen_ticket', '一万円の切符/いちまんえんのきっぷ/the_10,000-yen_ticket'],
              [
                ['をください/-/please', 'Item + をください politely asks for the ticket you want.'],
                ['はいりません/-/I_don’t_need', 'Item + はいりません politely declines that ticket.'],
              ],
              (x, w, f) => [
                f ? `I don’t need ${x}.` : `${x[0].toUpperCase() + x.slice(1)}, please.`,
                f
                  ? w
                    ? 'かしこまりました！/かしこまりました/certainly 一万円/いちまんえん/10,000_yen は/-/as_for 少し/すこし/a_bit 高い/たかい/expensive ですよね。/ですよね/right では/-/then 千円/せんえん/1,000_yen の/-/of 切符/きっぷ/ticket ですね。/ですね/got_it|Certainly! 10,000 yen is a bit pricey. The 1,000-yen ticket then.'
                    : 'かしこまりました！/かしこまりました/certainly では/-/then 一万円/いちまんえん/10,000_yen の/-/of 切符/きっぷ/ticket ですね。/ですね/got_it|Certainly! The 10,000-yen ticket then.'
                  : w
                    ? 'かしこまりました！/かしこまりました/certainly 一万円/いちまんえん/10,000_yen の/-/of 切符/きっぷ/ticket ですね。/ですね/got_it ありがとうございます！/ありがとうございます/thank_you|Certainly! One 10,000-yen ticket. Thank you!'
                    : 'かしこまりました！/かしこまりました/certainly 千円/せんえん/1,000_yen の/-/of 切符/きっぷ/ticket ですね。/ですね/got_it|Certainly! One 1,000-yen ticket.',
                'happy',
                f
                  ? 'はいりません politely turns down one price tier.'
                  : 'をください directly asks for the ticket you want.',
              ],
            ),
          'Pick which concert ticket you want',
        ),
        () =>
          turn(
            'あ、/あ/oh かわいい/-/cute 石鹸/せっけん/soap の/-/of 箱/はこ/boxes もありますよ！/もありますよ/we_also_have 一個/いっこ/one_box 百円/ひゃくえん/100_yen です。/です/is いくつ/-/how_many 買いますか？/かいますか/would_you_like_to_buy|Oh, we also have cute boxes of soap! 100 yen each. How many would you like to buy?',
            'Order six bars of soap with the right counter',
            ['石鹸/せっけん/soap_bars', '箱/はこ/boxes'],
            [
              ['を六個ください/をろっこください/six_pieces_please', 'Use 〜個 (六個 = ろっこ) for small compact boxes and soap bars.'],
              ['を六本ください/をろっぽんください/six_long_items_please', '〜本 is for long cylindrical objects, not compact soap bars or boxes.'],
            ],
            (x, w, f) => [
              f ? `Six (long items) of ${x}, please.` : `Six ${x}, please.`,
              f
                ? (w ? '箱/はこ/boxes' : '石鹸/せっけん/soap') +
                  ' は/-/as_for 六個/ろっこ/rokko ですね！/ですね/it_is 六百円/ろっぴゃくえん/600_yen です。/です/is どうも/-/thank_you ありがとうございます！/ありがとうございます/thank_you_very_much|For ' +
                  (w ? 'boxes' : 'soap') +
                  ' it’s rokko! That’s 600 yen. Thank you very much!'
                : 'はい、/はい/yes 六個/ろっこ/six で/-/for 六百円/ろっぴゃくえん/600_yen です！/です/is どうも/-/thank_you ありがとうございます！/ありがとうございます/thank_you_very_much|Yes, six for 600 yen! Thank you very much!',
              f ? 'expectant' : 'happy',
              f
                ? 'Small boxes and soap bars take 〜個 (六個), not 〜本.'
                : '六個 uses the sound change ろっこ for compact items.',
            ],
          ),
      ]),
    ],
  ),
};
