import { turn, chooseWord, scenario, lesson, makeUnit } from './lesson_helpers.js';

export const N5_C4_UNITS = [
  makeUnit(
    'n5-u18',
    'N5',
    'Describing Places & Things',
    'Connect and negate い- and な-adjectives while apartment hunting.',
    'い-adj (〜くて / 〜くない) vs. な-adj (〜で / 〜じゃない) — Connecting & negating descriptions',
    [
      ['広い', 'ひろい', 'spacious; wide'],
      ['狭い', 'せまい', 'narrow; cramped'],
      ['静か', 'しずか', 'quiet; calm (な-adj)'],
      ['便利', 'べんり', 'convenient; handy (な-adj)'],
      ['綺麗', 'きれい', 'clean; pretty (な-adj!)'],
      ['古い', 'ふるい', 'old (objects & buildings)'],
    ],
  ),
  makeUnit(
    'n5-u19',
    'N5',
    'Comparing Two Choices',
    'Compare routes, weather, and options with より and のほうが.',
    'A より B のほうが — Naming the baseline vs. the winner',
    [
      ['速い', 'はやい', 'fast; quick (speed)'],
      ['早い', 'はやい', 'early (time)'],
      ['遅い', 'おそい', 'slow; late'],
      ['涼しい', 'すずしい', 'cool; refreshing (weather)'],
      ['冷たい', 'つめたい', 'cold (drinks or touch)'],
      ['もっと', 'もっと', 'more; even more'],
    ],
  ),
  makeUnit(
    'n5-u20',
    'N5',
    'Favorites, Colors & Skills',
    'Name your top pick with 一番, colors, likes, and skills.',
    '一番好き vs. 嫌い · 上手 vs. 下手 — Superlatives and honest tastes',
    [
      ['一番', 'いちばん', 'most; number one; best'],
      ['色', 'いろ', 'color'],
      ['好き', 'すき', 'like; fond of (な-adj)'],
      ['大好き', 'だいすき', 'love; like very much'],
      ['上手', 'じょうず', 'good at; skillful (な-adj)'],
      ['絵', 'え', 'painting; drawing; picture'],
    ],
  ),
  makeUnit(
    'n5-u21',
    'N5',
    'Changes & Health',
    'Describe symptoms and changes with 〜くなる and 〜になる.',
    'い-adj → 〜くなる vs. な-adj / Noun → 〜になる — Expressing change of state',
    [
      ['なる', 'なる', 'to become'],
      ['痛い', 'いたい', 'painful; sore; hurt'],
      ['風邪', 'かぜ', 'cold; flu'],
      ['薬', 'くすり', 'medicine'],
      ['元気', 'げんき', 'healthy; energetic (な-adj)'],
      ['体', 'からだ', 'body; health'],
    ],
  ),
  makeUnit(
    'n5-u22',
    'N5',
    'Honest Reviews & Degree',
    'Balance warm praise and polite critiques with とても and あまり〜ない.',
    'とても + positive vs. あまり + negative — Softening honest reviews',
    [
      ['とても', 'とても', 'very; really (positive)'],
      ['あまり', 'あまり', 'not very (with negative)'],
      ['大変', 'たいへん', 'very; tough, hard'],
      ['多分', 'たぶん', 'probably; maybe'],
      ['どんな', 'どんな', 'what kind of'],
      ['困る', 'こまる', 'to be troubled; stuck'],
    ],
  ),
];

export const N5_C4_LESSONS = {
  'n5-u18': lesson(
    'Apartment hunting',
    'Agent',
    'client',
    '〜くて・〜で · 〜くない・〜じゃない',
    [
      () =>
        turn(
          'この/-/this アパート/あぱーと/apartment は/-/as_for どうですか？/-/how_is_it 部屋は/へやは/the_room 大きいですよ。/おおきいですよ/is_big|How do you like this apartment? The room is big.',
          'Give your impression of the room',
          ['部屋は/へやは/the_room', '台所は/だいどころは/the_kitchen'],
          [
            [
              '広くて明るいです/ひろくてあかるいです/is_spacious_and_bright',
              'Drop the final い and add くて to connect two い-adjectives: 広い → 広くて.',
            ],
            [
              '暗くないです/くらくないです/is_not_dark',
              'Drop the final い and add くないです to negate an い-adjective: 暗い → 暗くないです.',
            ],
          ],
          (x, w, f) => [
            `${w ? 'The kitchen' : 'The room'} ${f ? 'isn’t dark' : 'is spacious and bright'}.`,
            f
              ? 'ええ、/-/yes 明るくて/あかるくて/bright_and 狭くない/せまくない/not_cramped ですよ。/-/you_know 小さい/ちいさい/small 机も/つくえも/desk_too ありますよ。/-/there_is|Right, it’s bright and not cramped either. There’s a small desk too.'
              : 'よかったです！/-/great 大きな/おおきな/big 庭も/にわも/garden_too ありますよ。/-/there_is|Great! There’s a big garden too.',
            'happy',
            f
              ? '暗い is an い-adjective, so negate it with くないです (never 暗いじゃないです).'
              : '広くて明るいです chains two い-adjectives cleanly with くて.',
          ],
        ),
      (h) =>
        turn(
          h?.[0]?.f
            ? '外も/そとも/outside_too 見ましょう。/みましょう/let’s_look ここは/-/here 有名な/ゆうめいな/famous 公園の/こうえんの/park’s そばです。/-/is_next_to この辺は/このへんは/this_area どうですか？/-/how_is_it|Let’s check outside too. This place is right next to a famous park. How does the area seem?'
            : '庭の/にわの/garden’s 向こうも/むこうも/beyond_too 見ましょう。/みましょう/let’s_look ここは/-/here 有名な/ゆうめいな/famous 公園の/こうえんの/park’s そばです。/-/is_next_to この辺は/このへんは/this_area どうですか？/-/how_is_it|Let’s look past the garden too. This place is right next to a famous park. How does the area seem?',
          'Describe the neighborhood with a な-adjective',
          ['この辺は/このへんは/this_area', '公園のそばは/こうえんのそばは/by_the_park'],
          [
            [
              '静かで便利です/しずかでべんりです/is_quiet_and_convenient',
              'な-adjectives connect with で (not くて): 静か → 静かで便利です.',
            ],
            [
              '静かじゃないです/しずかじゃないです/is_not_quiet',
              'な-adjectives negate with じゃないです (not くないです): 静か → 静かじゃないです.',
            ],
          ],
          (x, w, f) => [
            `${w ? 'By the park' : 'This area'} ${f ? 'isn’t quiet' : 'is quiet and convenient'}.`,
            f
              ? 'そうですか。/-/I_see 昼は/ひるは/daytime 少し/すこし/a_bit にぎやか/-/lively ですね。/-/is でも、/-/but 夜は/よるは/at_night 静か/しずか/quiet ですよ。/-/is|I see. Daytime is a bit lively, true. At night, though, it’s quiet.'
              : 'そうですね！/-/indeed 昼は/ひるは/daytime にぎやか/-/lively ですが、/-/is_but 夜は/よるは/at_night 静か/しずか/quiet ですよ。/-/is|It really is! Daytime is lively, and at night it’s quiet.',
            f ? 'expectant' : 'happy',
            f
              ? 'Negate な-adjectives with じゃないです to flag a concern politely.'
              : '静かで便利です uses で to connect two な-adjectives.',
          ],
        ),
      (h) =>
        turn(
          h?.[1]?.f
            ? '少し/すこし/a_little 古い/ふるい/old 建物/たてもの/building ですが、/-/is_but 廊下と/ろうかと/hallway_and 玄関も/げんかんも/entryway_too 見せますね。/みせますね/I’ll_show_you 汚い/きたない/dirty 所は/ところは/spots ないですよ。/-/there_aren’t|It’s a slightly older building, but let me show you the hallway and entryway too. There are no dirty spots.'
            : 'よかったです！/-/glad_to_hear 少し/すこし/a_little 古い/ふるい/old 建物/たてもの/building ですが、/-/is_but 廊下と/ろうかと/hallway_and 玄関も/げんかんも/entryway_too 見せますね。/みせますね/I’ll_show_you 汚い/きたない/dirty 所は/ところは/spots ないですよ。/-/there_aren’t|Glad to hear it! It’s a slightly older building, but let me show you the hallway and entryway too. There are no dirty spots.',
          'Give your verdict using 綺麗',
          ['廊下は/ろうかは/the_hallway', '玄関は/げんかんは/the_entryway'],
          [
            [
              '綺麗でいいです/きれいでいいです/is_clean_and_nice',
              '綺麗 looks like an い-adjective, but it is a な-adjective — connect it with で, never くて.',
            ],
            [
              '綺麗じゃないです/きれいじゃないです/is_not_clean',
              'Because 綺麗 is a な-adjective, negate it with じゃないです (never きれくない).',
            ],
          ],
          (x, w, f) => [
            `${w ? 'The entryway' : 'The hallway'} ${f ? 'isn’t clean' : 'is clean and nice'}.`,
            f
              ? 'すみません！/-/sorry 古い/ふるい/old 所や/ところや/spots_and 悪い/わるい/bad 所は/ところは/spots すぐ/-/right_away 綺麗にします。/きれいにします/we’ll_clean ほかに、/-/besides もっと/-/more 綺麗な/きれいな/clean 小さな/ちいさな/small 部屋も/へやも/room_too ありますよ。/-/we_have|Sorry about that! We’ll clean up any worn or bad spots right away. We also have a cleaner, smaller room available.'
              : 'ありがとうございます！/-/thank_you よい/-/good 部屋/へや/room ですよ。/-/it_is 結構/けっこう/quite 安いですよ。/やすいですよ/is_cheap|Thank you! It’s a great room, and quite affordable too.',
            f ? 'shocked' : 'happy',
            f
              ? 'Saying 綺麗じゃないです tells the agent directly that the place needs cleaning.'
              : '綺麗でいいです uses the な-adjective connector で to praise the apartment.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: 'い-adj: 〜くて / 〜くない',
          slot: 'い-adj stem',
          attach: '+ くて / くないです',
          feel: 'Drop the final い to link two い-adjectives (くて) or negate (くないです).',
          exampleStem: '部屋は広',
          exampleEnd: 'くて',
          exampleAfter: '明るいです',
          exampleEn: 'The room is spacious and bright.',
        },
        {
          label: 'な-adj: 〜で / 〜じゃない',
          slot: 'な-adj',
          attach: '+ で / じゃないです',
          feel: 'Keep the full な-adjective and add で to link or じゃないです to negate — including 綺麗 (きれい).',
          exampleStem: 'この辺は静か',
          exampleEnd: 'じゃないです',
          exampleEn: 'This area is not quiet.',
        },
      ],
      moments: [
        {
          tag: 'LINKING い-ADJ',
          prompt: 'Agent: How do you like this apartment?',
          stem: '部屋は広',
          end: 'くて',
          after: '明るいです',
          caption: 'Spacious and bright',
        },
        {
          tag: 'な-ADJ TRAP',
          prompt: 'Agent: No dirty spots in the hallway!',
          stem: '廊下は綺麗',
          end: 'で',
          after: 'いいです',
          caption: 'Clean and nice (な-adj!)',
        },
      ],
    },
    [
      scenario('Packing moving boxes', 'Ken', 'ken', 'Packing up your old room', 'transfer', [
        () =>
          turn(
            'うわ、/-/whoa この/-/this 箱、/はこ/box 色々な/いろいろな/various 本が/ほんが/books 入ってるね！/はいってるね/packed_inside その/-/that かばんは/-/bag どう？/-/how_is_it|Whoa, this box has all sorts of books packed in it! How’s that bag?',
            'Tell Ken how the bag feels',
            ['このかばんは/このかばんは/this_bag', 'この箱は/このはこは/this_box'],
            [
              [
                '重くて古いです/おもくてふるいです/is_heavy_and_old',
                'Drop い and add くて to chain 重い and 古い.',
              ],
              [
                '軽くないです/かるくないです/is_not_light',
                'Drop い and add くないです to negate 軽い.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'This box' : 'This bag'} ${f ? 'isn’t light' : 'is heavy and old'}.`,
              f
                ? 'そうだね、/-/right 軽い/かるい/light 荷物/にもつ/luggage じゃないね。/-/is_not 玄関の/げんかんの/entryway’s 前に/まえに/in_front_of 置こう。/おこう/let’s_put_it|Right, that’s definitely not light luggage. Let’s set it by the entryway.'
                : 'わかった！/-/got_it すぐ/-/right_away 玄関の/げんかんの/entryway’s 前に/まえに/in_front_of 置くね。/おくね/I’ll_put_it|Got it! I’ll set it by the entryway right away.',
              f ? 'unimpressed' : 'expectant',
              f
                ? '軽くないです negates the い-adjective 軽い cleanly.'
                : '重くて古いです links two い-adjectives so Ken handles it carefully.',
            ],
          ),
        (h) =>
          turn(
            h?.[0]?.f
              ? 'ふう、/-/phew 置いたよ！/おいたよ/set_it_down あ、/-/oh この/-/this 古い/ふるい/old カメラと/かめらと/camera_and 手紙は/てがみは/letters どうする？/-/what_about|Whew, set it down! Oh, what should we do with this old camera and these letters?'
              : 'ふう、/-/phew 置いたよ！/おいたよ/set_it_down あ、/-/oh 古い/ふるい/old カメラと/かめらと/camera_and 手紙も/てがみも/letters_too あるよ。/-/there_are どうする？/-/what_about|Whew, set it down! Oh, there’s an old camera and some letters too. What about them?',
            'Tell Ken whether they matter',
            ['それは/-/those', 'このカメラは/このかめらは/this_camera'],
            [
              [
                '大切でいい物です/たいせつでいいものです/are_important_and_nice',
                'な-adjective 大切 takes で before another description: 大切でいい物です.',
              ],
              [
                '大切じゃないです/たいせつじゃないです/are_not_important',
                'Negate な-adjective 大切 with じゃないです.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'This camera' : 'Those'} ${w ? (f ? 'isn’t' : 'is') : f ? 'aren’t' : 'are'} ${f ? 'important' : 'important and nice'}.`,
              f
                ? 'えっ、/-/whoa 本当に！/ほんとうに/really 古い/ふるい/old カメラ、/かめら/camera 結構/けっこう/quite いい/-/good 物/もの/thing だよ！/-/is|Whoa, really! That old camera is actually pretty nice!'
                : 'わかった！/-/got_it 俺の/おれの/my かばんに/かばんに/in_bag 入れるね。/いれるね/I’ll_put_them 忘れないよ！/わすれないよ/won’t_forget|Got it! I’ll put them safely in my bag. I won’t forget them!',
              f ? 'shocked' : 'happy',
              f
                ? '大切じゃないです surprises Ken, who thinks the vintage camera is a keeper.'
                : '大切でいい物です uses な-adjective + で so Ken keeps them safe.',
            ],
          ),
      ]),
      scenario('Furniture shopping', 'Clerk', 'clerk', 'At a neighborhood furniture shop', 'transfer', [
        () =>
          turn(
            'いらっしゃいませ！/-/welcome 新しい/あたらしい/new 部屋に/へやに/for_your_room この/-/this テーブルは/てーぶるは/table どうですか？/-/how_about|Welcome! How about this table for your new room?',
            'Describe the table’s height',
            ['このテーブルは/このてーぶるは/this_table', 'そのテーブルは/そのてーぶるは/that_table'],
            [
              [
                '低くていいです/ひくくていいです/is_low_and_nice',
                'い-adjective 低い becomes 低くて to connect to いいです.',
              ],
              [
                '高くないです/たかくないです/is_not_tall',
                'Drop い from 高い to negate: 高くないです.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'That table' : 'This table'} ${f ? 'isn’t tall' : 'is low and nice'}.`,
              f
                ? 'ええ、/-/yes 低い/ひくい/low テーブル/てーぶる/table です。/-/is 小さな/ちいさな/small 部屋にも/へやにも/room_too いいですよ。/-/works_well|Yes, it’s a low table. It works nicely in a small room too.'
                : 'よかったです！/-/great 小さな/ちいさな/small 部屋にも/へやにも/room_too いいですよ。/-/works_well|Great! It works nicely in a small room too.',
              'happy',
              f
                ? '高くないです negates 高い cleanly with くないです.'
                : '低くていいです tells the clerk the low height is a plus.',
            ],
          ),
        (h) =>
          turn(
            h?.[0]?.f
              ? '台所の/だいどころの/for_the_kitchen テーブルも/てーぶるも/tables_too どうぞ！/-/please_look 長い/ながい/long テーブルと/てーぶると/table_and 短い/みじかい/short テーブルが/てーぶるが/table あります。/-/we_have 台所は/だいどころは/the_kitchen 広いですか？/ひろいですか/is_it_spacious|Take a look at our kitchen tables too! We have a long table and a short table. Is your kitchen spacious?'
              : 'ありがとうございます！/-/thank_you 台所の/だいどころの/for_the_kitchen テーブルも/てーぶるも/tables_too どうぞ！/-/please_look 長い/ながい/long テーブルと/てーぶると/table_and 短い/みじかい/short テーブルが/てーぶるが/table あります。/-/we_have 台所は/だいどころは/the_kitchen 広いですか？/ひろいですか/is_it_spacious|Thank you! Take a look at our kitchen tables too! We have a long table and a short table. Is your kitchen spacious?',
            'Describe your kitchen to the clerk',
            ['台所は/だいどころは/the_kitchen', 'うちの台所は/うちのだいどころは/our_kitchen'],
            [
              [
                '狭くて小さいです/せまくてちいさいです/is_narrow_and_small',
                'Chain two い-adjectives cleanly with くて: 狭い → 狭くて小さいです.',
              ],
              [
                '広くないです/ひろくないです/is_not_spacious',
                'Negate い-adjective 広い with くないです.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'Our kitchen' : 'The kitchen'} ${f ? 'isn’t spacious' : 'is narrow and small'}.`,
              f
                ? 'そうですか！/-/I_see それなら、/-/in_that_case 短い/みじかい/short テーブルが/てーぶるが/table いいですよ。/-/is_good|I see! In that case, the short table is a great choice.'
                : 'わかりました！/-/understood それなら、/-/in_that_case 小さい/ちいさい/small テーブルが/てーぶるが/table いいですね！/-/is_a_good_fit|Understood! In that case, the small table is a great fit!',
              'happy',
              f
                ? '広くないです tells the clerk you don’t need an oversized table.'
                : '狭くて小さいです chains two い-adjectives so the clerk suggests a compact piece.',
            ],
          ),
      ]),
      scenario('Meeting the neighbor', 'Neighbor', 'boss', 'Outside your apartment gate', 'transfer', [
        () =>
          turn(
            'こんにちは！/-/hello 駅の/えきの/station’s 近くは/ちかくは/nearby にぎやか/-/lively ですね。/-/is この辺は/このへんは/this_area どうですか？/-/how_is_it|Hello! Near the station is lively, isn’t it? How do you like this area?',
            'Describe your new street',
            ['ここは/-/around_here', 'この道は/このみちは/this_street'],
            [
              [
                '静かでいいです/しずかでいいです/is_quiet_and_nice',
                'Connect な-adjective 静か to another adjective with で.',
              ],
              [
                'にぎやかじゃないです/にぎやかじゃないです/is_not_noisy',
                'Negate な-adjective にぎやか with じゃないです.',
              ],
            ],
            (x, w, f) => [
              w
                ? `This street ${f ? 'isn’t noisy' : 'is quiet and nice'}.`
                : `It ${f ? 'isn’t noisy' : 'is quiet and nice'} around here.`,
              f
                ? 'ええ、/-/yes 静かで/しずかで/quiet_and よい/-/good 所/ところ/place ですよ。/-/is 近くの/ちかくの/nearby 八百屋も/やおやも/greengrocer_too 安いですよ。/やすいですよ/is_cheap|Yes, it’s a quiet, lovely spot. The greengrocer nearby is cheap too.'
                : 'ええ、/-/yes 夜も/よるも/at_night_too 静かで/しずかで/quiet_and よい/-/good 所/ところ/place ですよ。/-/is|Yes, it’s quiet at night too — a really lovely place.',
              'happy',
              f
                ? 'にぎやかじゃないです uses the な-adjective negative cleanly.'
                : '静かでいいです links a な-adjective to an い-adjective with で.',
            ],
          ),
        (h) =>
          turn(
            h?.[0]?.f
              ? 'あの/-/that 八百屋、/やおや/greengrocer 安くて/やすくて/cheap_and 有名/ゆうめい/famous ですよ。/-/is 駅の/えきの/station’s ほうは/-/way どうですか？/-/how_is_it|That greengrocer is cheap and famous too. How is the station from here?'
              : '向こうの/むこうの/over_there 八百屋も/やおやも/greengrocer_too 有名/ゆうめい/famous ですよ。/-/is 駅の/えきの/station’s ほうは/-/way どうですか？/-/how_is_it|The greengrocer over that way is famous too. How is the station from here?',
            'Describe your commute',
            ['駅は/えきは/the_station', '八百屋は/やおやは/the_greengrocer'],
            [
              [
                '便利で近いです/べんりでちかいです/is_convenient_and_close',
                'Connect な-adjective 便利 with で before 近いです.',
              ],
              [
                '便利じゃないです/べんりじゃないです/is_not_convenient',
                'Negate な-adjective 便利 with じゃないです.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The greengrocer' : 'The station'} ${f ? 'isn’t convenient' : 'is convenient and close'}.`,
              f
                ? 'そうですか、/-/I_see 遠い/とおい/far ですね。/-/is 自転車も/じてんしゃも/a_bike_too 便利/べんり/handy ですよ！/-/is|I see, it’s far. A bicycle is really handy too!'
                : 'それは/-/that よかったですね！/-/wonderful 毎朝/まいあさ/every_morning いい/-/good ですね！/-/is|That’s wonderful! That makes every morning nice!',
              f ? 'expectant' : 'happy',
              f
                ? '便利じゃないです uses the な-adjective negative clearly.'
                : '便利で近いです links a な-adjective to an い-adjective with で.',
            ],
          ),
      ]),
      scenario('Catching up after moving', 'Mika', 'mika', 'At Mika’s café', 'recall', [
        () =>
          turn(
            '新しい/あたらしい/new 家、/いえ/home どう？/-/how_is_it 部屋は/へやは/the_room 狭い/せまい/cramped かな？/-/I_wonder|How’s the new place? Is the room cramped?',
            'Tell Mika about your new place',
            ['部屋は/へやは/the_room', '台所は/だいどころは/the_kitchen'],
            [
              [
                '狭くないです/せまくないです/is_not_cramped',
                'Negate い-adjective 狭い with くないです.',
              ],
              [
                '広くて明るいです/ひろくてあかるいです/is_spacious_and_bright',
                'Chain two い-adjectives with くて.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The kitchen' : 'The room'} ${f ? 'is spacious and bright' : 'isn’t cramped'}.`,
              f
                ? 'いいね！/-/nice 来週、/らいしゅう/next_week 新しい/あたらしい/new 家へ/いえへ/to_your_home 遊びに/あそびに/to_visit 行くね！/いくね/I’ll_come|Nice! I’ll come visit your new place next week!'
                : 'よかった！/-/great 来週、/らいしゅう/next_week 新しい/あたらしい/new 家へ/いえへ/to_your_home 遊びに/あそびに/to_visit 行くね！/いくね/I’ll_come|Good! I’ll come visit your new place next week!',
              'happy',
              f
                ? '広くて明るいです paints an inviting picture with くて.'
                : '狭くないです reassures Mika right away.',
            ],
          ),
        (h) =>
          turn(
            h?.[0]?.f
              ? '明るい/あかるい/bright 部屋で/へやで/in_the_room 紅茶を/こうちゃを/tea 飲もう！/のもう/let’s_drink あ、/-/oh ごめん、/-/sorry この/-/this 古い/ふるい/old カップ、/かっぷ/cup ちょっと/-/a_bit 汚い/きたない/dirty かな？/-/I_wonder|Let’s drink tea in your bright room! Oh, sorry, does this old cup look a bit dirty?'
              : 'あ、/-/oh ごめん！/-/sorry この/-/this 古い/ふるい/old カップ、/かっぷ/cup ちょっと/-/a_bit 汚い/きたない/dirty かな？/-/I_wonder|Oh, sorry! Does this old cup look a bit dirty?',
            'Answer Mika using 綺麗',
            ['このカップは/このかっぷは/this_cup', '古いカップは/ふるいかっぷは/the_old_cup'],
            [
              [
                '綺麗で軽いです/きれいでかるいです/is_clean_and_light',
                'Remember: 綺麗 is a な-adjective, so link with で (never くて).',
              ],
              [
                '綺麗じゃないです/きれいじゃないです/is_not_clean',
                'Negate な-adjective 綺麗 with じゃないです.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The old cup' : 'This cup'} ${f ? 'isn’t clean' : 'is clean and light'}.`,
              f
                ? 'えっ！/-/whoa ごめん、/-/sorry すぐ/-/right_away 新しい/あたらしい/new カップを/かっぷを/cup 出すね！/だすね/I’ll_bring_out|Whoa! Sorry, I’ll bring out a new cup right away!'
                : 'よかった！/-/what_a_relief 結構/けっこう/quite いい/-/good カップ/かっぷ/cup だよ！/-/is|What a relief! It’s actually quite a nice cup!',
              f ? 'shocked' : 'happy',
              f
                ? '綺麗じゃないです alerts Mika to swap the cup immediately.'
                : '綺麗で軽いです reassures Mika with the な-adjective connector で.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u19': lesson(
    'Picking the better route',
    'Ken',
    'ken',
    '〜より · 〜のほうが · もっと',
    [
      () =>
        turn(
          '次の/つぎの/next 駅まで/えきまで/to_the_station 三/さん/three キロメートル/きろめーとる/kilometers あるよ。/-/there_is 電車は/でんしゃは/the_train バスと/ばすと/with_the_bus どっちが/-/which 速いかな？/はやいかな/is_faster|It’s three kilometers to the next station. Between the train and the bus, which is faster?',
          'Compare the train to the bus',
          ['バス/ばす/the_bus', '自転車/じてんしゃ/a_bike'],
          [
            [
              'より速いです/よりはやいです/is_faster_than',
              'Put より after the baseline you compare against: バスより速い = faster than the bus.',
            ],
            [
              'のほうが速いです/のほうがはやいです/is_faster',
              'Put のほうが after the winner: バスのほうが速い = the bus is the faster one.',
            ],
          ],
          (x, w, f) => [
            f ? `${w ? 'A bike' : 'The bus'} is faster.` : `The train is faster than ${x}.`,
            f
              ? 'えっ、/-/whoa 今日は/きょうは/today 道に/みちに/on_the_road 人が/ひとが/people 大勢/おおぜい/in_crowds いるよ！/-/there_are 電車のほうが/でんしゃのほうが/the_train もっと/-/much 速いよ。/はやいよ/is_faster|Whoa, the street is packed with people today! The train is way faster.'
              : w
                ? 'そうだね！/-/right 自転車は/じてんしゃは/a_bike 少し/すこし/a_little 遅いね。/おそいね/is_slow 電車に/でんしゃに/train 乗ろう！/のろう/let’s_take|Right! A bike is a bit slow. Let’s take the train!'
                : 'そうだね！/-/right バスは/ばすは/the_bus 少し/すこし/a_little 遅いね。/おそいね/is_slow 電車に/でんしゃに/train 乗ろう！/のろう/let’s_take|Right! The bus is a bit slow. Let’s take the train!',
            f ? 'shocked' : 'happy',
            f
              ? 'のほうが made the bus (or bike) the winner, surprising Ken on a crowded day.'
              : 'バスより速いです puts より on the baseline so the train clearly wins.',
          ],
        ),
      (h) =>
        turn(
          h?.[0]?.f
            ? 'ほら、/-/see 道に/みちに/on_the_road 人が/ひとが/people 大勢/おおぜい/in_crowds いるね！/-/there_are まだ/-/still 百/ひゃく/one_hundred メートル/めーとる/meters あるよ。/-/there_is 外は/そとは/outside 暑い/あつい/hot ね。/-/right 公園の/こうえんの/park’s 道は/みちは/path どう？/-/how_about|See, tons of people on the street! Still 100 meters to go. It’s hot outside, huh? How about the park path?'
            : 'まだ/-/still 百/ひゃく/one_hundred メートル/めーとる/meters あるよ。/-/there_is 外は/そとは/outside 暑い/あつい/hot ね。/-/right 公園の/こうえんの/park’s 道は/みちは/path どう？/-/how_about|Still 100 meters to go. It’s hot outside, huh? How about the park path?',
          'Compare the park path to the street',
          ['公園の道/こうえんのみち/the_park_path', '向こうの道/むこうのみち/the_path_over_there'],
          [
            [
              'のほうが涼しいです/のほうがすずしいです/is_cooler',
              'Put のほうが after the option that has more of the quality.',
            ],
            [
              'よりここは暑いです/よりここはあついです/it’s_hotter_here_than',
              'Put より after the baseline — saying it’s hotter right here than that path.',
            ],
          ],
          (x, w, f) => [
            f ? `It’s hotter here than ${x}.` : `${w ? 'The path over there' : 'The park path'} is cooler.`,
            f
              ? '本当だね！/ほんとうだね/so_true もっと/-/more 涼しい/すずしい/cool 道を/みちを/path 行こう！/いこう/let’s_go|So true! Let’s take the cooler path!'
              : w
                ? 'いいね！/-/nice 風が/かぜが/breeze ちょっと/-/a_little 涼しい/すずしい/cool ね。/-/right 向こうの/むこうの/over_there 道を/みちを/path 行こう！/いこう/let’s_go|Nice! The breeze is a bit cool. Let’s take that path over there!'
                : 'いいね！/-/nice 風が/かぜが/breeze ちょっと/-/a_little 涼しい/すずしい/cool ね。/-/right 公園の/こうえんの/park’s 道を/みちを/path 行こう！/いこう/let’s_go|Nice! The breeze is a bit cool. Let’s walk through the park!',
            f ? 'expectant' : 'happy',
            f
              ? 'より暑いです compares the street against the park path to show how hot it is.'
              : 'のほうが涼しいです clearly picks the cooler route.',
          ],
        ),
      () =>
        turn(
          '少し/すこし/a_little 休もう！/やすもう/let’s_rest 熱い/あつい/hot コーヒーと/こーひーと/coffee_and 冷たい/つめたい/cold 水が/みずが/water あるよ。/-/there_are どっちが/-/which いい？/-/is_better|Let’s rest a little! There’s hot coffee and cold water. Which sounds better?',
          'Pick which drink sounds better',
          ['冷たい水/つめたいみず/cold_water', '熱いコーヒー/あついこーひー/hot_coffee'],
          [
            [
              'のほうがいいです/のほうがいいです/is_better',
              'Noun + のほうがいいです clearly names your winner between two choices.',
            ],
            [
              'より紅茶のほうがいいです/よりこうちゃのほうがいいです/prefer_black_tea_over',
              'A より B のほうがいいです compares a third option directly against A.',
            ],
          ],
          (x, w, f) => [
            f ? `I’d rather have black tea than ${x}.` : `${w ? 'Hot coffee' : 'Cold water'} is better.`,
            f
              ? 'いいね！/-/nice すぐ/-/right_away 冷たい/つめたい/cold 紅茶を/こうちゃを/iced_tea 買おう！/かおう/let’s_buy|Nice! Let’s grab iced black tea right away!'
              : w
                ? 'わかった！/-/got_it 冷たい/つめたい/cold 飲み物より/のみものより/than_cold_drinks 熱い/あつい/hot コーヒーが/こーひーが/coffee いいね！/-/is_good|Got it! Hot coffee beats a cold drink right now!'
                : 'わかった！/-/got_it 熱い/あつい/hot 飲み物より/のみものより/than_hot_drinks 冷たい/つめたい/cold 水が/みずが/water いいね！/-/is_good|Got it! Cold water beats a hot drink right now!',
            'happy',
            f
              ? 'より紅茶のほうがいいです cleanly puts your counter-offer after より.'
              : 'のほうがいいです cleanly tells Ken which of the two drinks you prefer.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜より (than)',
          slot: 'Baseline noun',
          attach: '+ より + adj',
          feel: 'Marks the baseline you are comparing against — the other option wins.',
          exampleStem: 'バス',
          exampleEnd: 'より',
          exampleAfter: '速いです',
          exampleEn: 'The train is faster than the bus.',
        },
        {
          label: '〜のほうが (is more)',
          slot: 'Winning noun',
          attach: '+ のほうが + adj',
          feel: 'Marks the winner — the option that has more of the quality.',
          exampleStem: '公園の道',
          exampleEnd: 'のほうが',
          exampleAfter: '涼しいです',
          exampleEn: 'The park path is cooler.',
        },
      ],
      moments: [
        {
          tag: 'FASTER ROUTE',
          prompt: 'Ken: Train or bus to the station?',
          stem: 'バス',
          end: 'より',
          after: '速いです',
          caption: 'Train beats the bus',
        },
        {
          tag: 'PICK A WINNER',
          prompt: 'Ken: Hot coffee or cold water?',
          stem: '冷たい水',
          end: 'のほうが',
          after: 'いいです',
          caption: 'Cold water wins',
        },
      ],
    },
    [
      scenario('Choosing study books', 'Mika', 'mika', 'At the library table', 'transfer', [
        () =>
          turn(
            'この/-/this 厚い/あつい/thick 本と/ほんと/book_and 小さい/ちいさい/small 本、/ほん/book 英語は/えいごは/English どっちが/-/which 易しいかな？/やさしいかな/is_easier|Between this thick book and this small book, which one has easier English?',
            'Compare how easy the books are',
            ['小さい本/ちいさいほん/the_small_book', '薄い本/うすいほん/the_thin_book'],
            [
              [
                'のほうが易しいです/のほうがやさしいです/is_easier',
                'のほうが names the easier of the two books.',
              ],
              [
                'より厚い本は難しいです/よりあついほんはむずかしいです/the_thick_book_is_harder_than',
                'より compares the thick book against this one as harder.',
              ],
            ],
            (x, w, f) => [
              f ? `The thick book is harder than ${x}.` : `${w ? 'The thin book' : 'The small book'} is easier.`,
              f
                ? 'なるほど、/-/I_see 辞書も/じしょも/dictionary_too 借りよう！/かりよう/let’s_borrow|I see — let’s borrow a dictionary too!'
                : 'そっか！/-/got_it それなら、/-/then 私も/わたしも/me_too それを/-/that 読むよ！/よむよ/I’ll_read|Got it! Then I’ll read that one too!',
              f ? 'expectant' : 'happy',
              f
                ? 'より厚い本は難しいです warns Mika that the thick book takes more effort.'
                : 'のほうが易しいです recommends the simpler book clearly.',
            ],
          ),
        (h) =>
          turn(
            h?.[0]?.f
              ? '辞書も/じしょも/dictionary_too 借りたよ！/かりたよ/borrowed 昨日の/きのうの/yesterday’s 雑誌と/ざっしと/magazine_and 今日の/きょうの/today’s 新聞も/しんぶんも/newspaper_too あるよ。/-/there_are どっちが/-/which 面白いかな？/おもしろいかな/is_interesting|Borrowed a dictionary too! There’s also yesterday’s magazine and today’s newspaper. Which one looks more interesting?'
              : 'よかった！/-/great 昨日の/きのうの/yesterday’s 雑誌と/ざっしと/magazine_and 今日の/きょうの/today’s 新聞も/しんぶんも/newspaper_too あるよ。/-/there_are どっちが/-/which 面白いかな？/おもしろいかな/is_interesting|Great! There’s also yesterday’s magazine and today’s newspaper. Which one looks more interesting?',
            'Compare the magazine and newspaper',
            ['昨日の雑誌/きのうのざっし/yesterday’s_magazine', 'この雑誌/このざっし/this_magazine'],
            [
              [
                'のほうが面白いです/のほうがおもしろいです/is_more_interesting',
                'Put のほうが on the one you find more interesting.',
              ],
              [
                'より新聞のほうが面白いです/よりしんぶんのほうがおもしろいです/the_newspaper_is_more_interesting_than',
                'Put より on the baseline and のほうが on the winner.',
              ],
            ],
            (x, w, f) => [
              f ? `The newspaper is more interesting than ${x}.` : `${w ? 'This magazine' : 'Yesterday’s magazine'} is more interesting.`,
              f
                ? 'へえ！/-/oh 昨日の/きのうの/yesterday’s 雑誌は/ざっしは/magazine 少し/すこし/a_little つまらない/-/boring ね。/-/right 新聞を/しんぶんを/newspaper 読もう！/よもう/let’s_read|Oh! Yesterday’s magazine is a bit boring. Let’s read the newspaper!'
                : 'そうだね！/-/right 今日の/きょうの/today’s 新聞は/しんぶんは/newspaper 少し/すこし/a_little つまらない/-/boring ね。/-/huh|Right! Today’s newspaper is a bit dull.',
              'happy',
              f
                ? 'より新聞のほうが面白いです puts the baseline first so the newspaper clearly wins.'
                : 'のほうが面白いです picks this option as the better read.',
            ],
          ),
      ]),
      scenario('Shipping a parcel', 'Clerk', 'clerk', 'At the delivery counter', 'transfer', [
        () =>
          turn(
            'この/-/this 大きい/おおきい/big 箱は/はこは/box たて/-/height が/-/subject 一/いち/one メートル/めーとる/meter で、/-/and 五/ご/five キログラム/きろぐらむ/kilograms ありますよ。/-/weighs 小さい/ちいさい/small 箱は/はこは/box 二/に/two キログラム/きろぐらむ/kilograms です。/-/is|This big box is one meter tall and weighs five kilograms. The small box is two kilograms.',
            'Compare the weight of the boxes',
            ['小さい箱/ちいさいはこ/the_small_box', '二キログラムの箱/にきろぐらむのはこ/the_two_kilogram_box'],
            [
              [
                'のほうが軽いです/のほうがかるいです/is_lighter',
                'のほうが picks the lighter option.',
              ],
              [
                'より大きい箱は重いです/よりおおきいはこはおもいです/the_big_box_is_heavier_than',
                'より sets the baseline to say the big box is heavier.',
              ],
            ],
            (x, w, f) => [
              f ? `The big box is heavier than ${x}.` : `${w ? 'The two-kilogram box' : 'The small box'} is lighter.`,
              f
                ? 'ええ、/-/yes 五/ご/five キログラム/きろぐらむ/kilograms は/-/as_for 結構/けっこう/quite 重い/おもい/heavy ですね！/-/is|Yes, five kilograms is quite heavy!'
                : 'そうですね！/-/right 二/に/two キログラム/きろぐらむ/kilograms の/-/of 箱は/はこは/box もっと/-/much 安いですよ。/やすいですよ/is_cheaper|Right! The two-kilogram box is much cheaper too.',
              f ? 'expectant' : 'happy',
              f
                ? 'より大きい箱は重いです highlights how heavy the five-kilogram box is.'
                : 'のほうが軽いです picks the lighter parcel clearly.',
            ],
          ),
        () =>
          turn(
            '明日の/あしたの/tomorrow’s 午前/ごぜん/morning 十時と/じゅうじと/ten_o’clock_and 午後/ごご/afternoon 二時が/にじが/two_o’clock あります。/-/we_have どちらが/-/which いいですか？/-/is_better|We have tomorrow at 10 a.m. and 2 p.m. Which is better?',
            'Compare the delivery times',
            ['午後/ごご/afternoon', '午後二時/ごごにじ/2_p.m.'],
            [
              [
                'より午前がいいです/よりごぜんがいいです/prefer_morning_over',
                'Put より on the later slot to choose the earlier one.',
              ],
              [
                'のほうがいいです/のほうがいいです/is_better',
                'Put のほうが on the afternoon slot if you prefer it.',
              ],
            ],
            (x, w, f) => [
              f ? `${w ? '2 p.m.' : 'Afternoon'} is better.` : w ? 'I prefer morning over 2 p.m.' : 'I prefer morning over afternoon.',
              f
                ? 'わかりました！/-/understood 少し/すこし/a_little 遅い/おそい/later 時間に/じかんに/slot しますね。/-/I’ll_set_it|Understood! I’ll set it for the slightly later slot.'
                : 'わかりました！/-/understood 早い/はやい/early 時間に/じかんに/slot 出しますね！/だしますね/we’ll_send_it|Understood! We’ll send it out for the early slot!',
              'happy',
              f
                ? 'のほうがいいです locks in the afternoon delivery.'
                : 'より午前がいいです chooses the early (早い) slot clearly.',
            ],
          ),
      ]),
      scenario('Morning tea on the porch', 'Mika', 'mika', 'On a crisp morning', 'transfer', [
        () =>
          turn(
            'うわ、/-/whoa 朝は/あさは/morning 少し/すこし/a_little 寒い/さむい/cold ね！/-/huh 昼は/ひるは/daytime どうかな？/-/I_wonder|Whoa, it’s a bit cold this morning! I wonder how daytime will be?',
            'Compare daytime to the morning',
            ['朝/あさ/morning', '今/いま/right_now'],
            [
              [
                'より暖かいです/よりあたたかいです/is_warmer_than',
                'Put より on the colder baseline to say daytime is warmer.',
              ],
              [
                'のほうが寒いです/のほうがさむいです/is_colder',
                'Put のほうが on the colder time.',
              ],
            ],
            (x, w, f) => [
              f ? `${w ? 'Right now' : 'Morning'} is colder.` : `Daytime is warmer than ${x}.`,
              f
                ? 'そうだね！/-/right 今は/いまは/right_now ちょっと/-/a_little 寒いね。/さむいね/chilly|Right! It’s a bit chilly right now.'
                : 'よかった！/-/great 昼は/ひるは/daytime もっと/-/more 暖かいね！/あたたかいね/warm|Good! Daytime will be much warmer!',
              f ? 'expectant' : 'happy',
              f
                ? 'のほうが寒いです confirms when the chill hits hardest.'
                : 'より暖かいです reassures Mika that the afternoon will warm up.',
            ],
          ),
        () =>
          turn(
            'あ、/-/oh テーブルの/てーぶるの/table’s 紅茶を/こうちゃを/black_tea どうぞ！/-/please_have もう/-/already 温い/ぬるい/lukewarm かな？/-/I_wonder|Oh, have the tea on the table! Is it lukewarm already?',
            'Compare the tea temperature',
            ['温い紅茶/ぬるいこうちゃ/lukewarm_tea', '冷たい水/つめたいみず/cold_water'],
            [
              [
                'より熱い紅茶がいいです/よりあついこうちゃがいいです/prefer_hot_tea_over',
                '熱い (hot to the touch/taste) contrasts cleanly with 温い (lukewarm).',
              ],
              [
                'のほうがいいです/のほうがいいです/is_better',
                'のほうがいいです says you actually prefer it as-is.',
              ],
            ],
            (x, w, f) => [
              f ? `${w ? 'Cold water' : 'Lukewarm tea'} is better.` : `I’d rather have hot tea than ${x}.`,
              f
                ? w
                  ? 'わかった！/-/got_it すぐ/-/right_away 冷たい/つめたい/cold お水を/おみずを/water 持ってくるね！/もってくるね/I’ll_bring|Got it! I’ll bring cold water right away!'
                  : 'よかった！/-/great じゃあ、/-/then どうぞ/-/please 飲んでね！/のんでね/drink_up|Good! Go ahead and drink up then!'
                : 'ごめん！/-/sorry すぐ/-/right_away 新しい/あたらしい/fresh 熱い/あつい/hot 紅茶を/こうちゃを/tea 出すね！/だすね/I’ll_bring_out|Sorry! I’ll bring out fresh hot tea right away!',
              'happy',
              f
                ? 'のほうがいいです reassures Mika not to brew a fresh pot.'
                : 'より熱い紅茶がいいです politely asks for piping-hot tea.',
            ],
          ),
      ]),
      scenario('Scheduling a meeting', 'Manager', 'boss', 'Office calendar check', 'recall', [
        () =>
          turn(
            '今週、/こんしゅう/this_week 水曜日は/すいようびは/Wednesday 忙しいですか？/いそがしいですか/are_you_busy|Are you busy on Wednesday this week?',
            'Compare Wednesday to another day',
            ['月曜日/げつようび/Monday', '火曜日/かようび/Tuesday'],
            [
              [
                'より忙しいです/よりいそがしいです/is_busier_than',
                'より compares Wednesday against Monday/Tuesday as the busier day.',
              ],
              [
                'のほうが忙しいです/のほうがいそがしいです/is_busier',
                'のほうが identifies Monday/Tuesday as the busier day, leaving Wednesday open.',
              ],
            ],
            (x, w, f) => [
              f ? `${x} is busier.` : `Wednesday is busier than ${x}.`,
              f
                ? 'いいですね！/-/good 水曜日に/すいようびに/on_Wednesday しましょう。/-/let’s_do_it|Good! Let’s meet on Wednesday.'
                : 'わかりました。/-/understood もっと/-/more 暇な/ひまな/free 日に/ひに/on_a_day しましょう。/-/let’s_do_it|Understood. Let’s pick a freer day.',
              f ? 'happy' : 'expectant',
              f
                ? 'のほうが忙しいです shows Monday is the busy day, so Wednesday works.'
                : 'より忙しいです warns your manager that Wednesday is even busier.',
            ],
          ),
        (h) =>
          turn(
            h?.[0]?.f
              ? 'よかったです！/-/great ところで、/-/by_the_way 大きい/おおきい/big 部屋は/へやは/room 少し/すこし/a_little 寒い/さむい/cold ですね。/-/is 隣の/となりの/next_door 部屋は/へやは/room どうですか？/-/how_is_it|Great! By the way, the big room is a bit cold. How’s the room next door?'
              : 'では、/-/now 大きい/おおきい/big 部屋は/へやは/room 少し/すこし/a_little 寒い/さむい/cold ですね。/-/is 隣の/となりの/next_door 部屋は/へやは/room どうですか？/-/how_is_it|Now then, the big room is a bit cold. How’s the room next door?',
            'Compare the room next door',
            ['大きい部屋/おおきいへや/the_big_room', 'この部屋/このへや/this_room'],
            [
              [
                'より暖かいです/よりあたたかいです/is_warmer_than',
                'より compares the next room against this one as warmer.',
              ],
              [
                'のほうが寒いです/のほうがさむいです/is_colder',
                'のほうが says this room is the colder one.',
              ],
            ],
            (x, w, f) => [
              f ? `${w ? 'This room' : 'The big room'} is colder.` : `The next room is warmer than ${x}.`,
              f
                ? 'そうですね！/-/right もっと/-/more 暖かい/あたたかい/warm 隣の/となりの/next_door 部屋に/へやに/room 行きましょう。/いきましょう/let’s_go|Right! Let’s head to the warmer room next door.'
                : 'それは/-/that よかったです！/-/great 大勢/おおぜい/many_people 来ますから、/きますから/since_coming 隣の/となりの/next_door 部屋に/へやに/room しましょう！/-/let’s_pick|That’s great! A big group is coming, so let’s use the room next door!',
              'happy',
              f
                ? 'のほうが寒いです confirms which room feels chillier.'
                : 'より暖かいです tells your manager the next room is more comfortable.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u20': lesson(
    'Colors and favorites',
    'Clerk',
    'clerk',
    '一番 · 好き・嫌い · 上手・下手',
    [
      () =>
        turn(
          'いらっしゃいませ！/-/welcome どの/-/which 色が/いろが/color いいですか？/-/do_you_prefer 赤と/あかと/red_and 青と/あおと/blue_and 白が/しろが/white ありますよ。/-/we_have|Welcome! Which color do you like? We have red, blue, and white.',
          'Tell the clerk your top pick or dislike',
          ['赤/あか/red', '青/あお/blue'],
          [
            [
              'が一番好きです/がいちばんすきです/like_the_most',
              'Noun + が一番好きです names your number-one favorite among all options.',
            ],
            [
              'は嫌いです/はきらいです/dislike',
              'Noun + は嫌いです directly says you dislike something.',
            ],
          ],
          (x, w, f) => [
            f ? `I dislike ${x}.` : `I like ${x} the best.`,
            f
              ? 'かしこまりました！/-/certainly 白と/しろと/white_and 黒も/くろも/black_too ありますよ。/-/we_have|Certainly! We have white and black too.'
              : w
                ? 'かしこまりました！/-/certainly 青い/あおい/blue 帽子も/ぼうしも/hat_too 青い/あおい/blue 服も/ふくも/clothes_too ありますよ。/-/we_have こちらも/-/these_too どうぞ！/-/please_look|Certainly! We have a blue hat and blue clothes too. Take a look!'
                : 'かしこまりました！/-/certainly 赤い/あかい/red 帽子も/ぼうしも/hat_too 赤い/あかい/red 服も/ふくも/clothes_too ありますよ。/-/we_have こちらも/-/these_too どうぞ！/-/please_look|Certainly! We have a red hat and red clothes too. Take a look!',
            f ? 'expectant' : 'happy',
            f
              ? '嫌いです is direct and strong, so the clerk quickly suggests other colors.'
              : 'が一番好きです tells the clerk your #1 favorite color warmly.',
          ],
        ),
      (h) =>
        turn(
          h?.[0]?.f
            ? 'それなら、/-/in_that_case 白い/しろい/white 服と/ふくと/clothes_and 黒い/くろい/black 靴を/くつを/shoes どうぞ！/-/please_look どうですか？/-/how_about|In that case, take a look at these white clothes and black shoes! How do they look?'
            : 'こちらも/-/these_too どうぞ！/-/please_look 白い/しろい/white 服と/ふくと/clothes_and 黒い/くろい/black 靴/くつ/shoes です。/-/are どうですか？/-/how_about|Take a look at these too! White clothes and black shoes. How do they look?',
          'React warmly or pass politely',
          ['黒い靴/くろいくつ/black_shoes', '白い服/しろいふく/white_clothes'],
          [
            [
              'が大好きです/がだいすきです/really_love',
              '大好き adds 大 to 好き for an enthusiastic “I love it!”',
            ],
            [
              'はちょっと嫌です/はちょっといやです/is_a_bit_unpleasant',
              '嫌 (いや) says something feels unwelcome or not for you — softened with ちょっと.',
            ],
          ],
          (x, w, f) => [
            f ? `${w ? 'White clothes' : 'Black shoes'} aren’t really for me.` : `I really love ${x}!`,
            f
              ? 'かしこまりました。/-/certainly 茶色と/ちゃいろと/brown_and 緑も/みどりも/green_too ありますよ。/-/we_have|Certainly. We have brown and green too.'
              : w
                ? 'ありがとうございます！/-/thank_you 白い/しろい/white 服は/ふくは/clothes 明るくて/あかるくて/bright_and 綺麗/きれい/pretty ですよ。/-/are|Thank you! White clothes look bright and crisp.'
                : 'ありがとうございます！/-/thank_you 黒い/くろい/black 靴は/くつは/shoes 綺麗で、/きれいで/sleek_and 白い/しろい/white 服にも/ふくにも/with_clothes_too いいですよ。/-/works_great|Thank you! Black shoes look sleek and go great with white clothes too.',
            f ? 'expectant' : 'happy',
            f
              ? 'ちょっと嫌です turns it down firmly so the clerk brings out other colors.'
              : 'が大好きです shows genuine enthusiasm for the item.',
          ],
        ),
      () =>
        turn(
          '入口の/いりぐちの/entrance’s そばに/-/next_to 傘も/かさも/umbrellas_too ありますよ。/-/we_have 黄色い/きいろい/yellow 傘と/かさと/umbrella_and 緑の/みどりの/green 傘と/かさと/umbrella_and 青い/あおい/blue 傘、/かさ/umbrella どうですか？/-/how_about|We have umbrellas by the entrance too. How about the yellow, green, and blue umbrellas?',
          'Pick your #1 or pass gently',
          ['黄色い傘/きいろいかさ/the_yellow_umbrella', '緑の傘/みどりのかさ/the_green_umbrella'],
          [
            [
              'が一番綺麗です/がいちばんきれいです/is_the_prettiest',
              '一番 + adjective expresses “the most ...” out of three or more options.',
            ],
            [
              'は好きじゃないです/はすきじゃないです/do_not_like',
              '好きじゃないです softens a dislike much more politely than 嫌いです.',
            ],
          ],
          (x, w, f) => [
            f ? `I don’t like ${x}.` : `${w ? 'The green umbrella' : 'The yellow umbrella'} is the prettiest.`,
            f
              ? 'そうですか。/-/I_see 茶色の/ちゃいろの/brown 傘も/かさも/umbrella_too ありますよ！/-/we_have|I see. We have a brown umbrella too!'
              : w
                ? 'ありがとうございます！/-/thank_you 緑は/みどりは/green 明るくて/あかるくて/bright_and 綺麗/きれい/pretty ですよ！/-/is|Thank you! Green looks bright and lovely!'
                : 'ありがとうございます！/-/thank_you 黄色は/きいろは/yellow 雨の/あめの/rainy 日に/ひに/on_days 明るくて/あかるくて/bright_and いいですよ！/-/is_great|Thank you! Yellow is nice and bright on rainy days!',
            f ? 'expectant' : 'happy',
            f
              ? '好きじゃないです politely passes without sounding as harsh as 嫌いです.'
              : 'が一番綺麗です crowns your #1 pick.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜が一番好きです',
          slot: 'Noun',
          attach: '+ が一番 + adj',
          feel: 'Names your number-one favorite or top pick out of three or more options.',
          exampleStem: '赤',
          exampleEnd: 'が一番好きです',
          exampleEn: 'I like red the best.',
        },
        {
          label: '〜は嫌いです / 嫌です',
          slot: 'Noun',
          attach: '+ は嫌いです / 嫌です',
          feel: 'Directly expresses dislike or reluctance (use 好きじゃないです to soften it).',
          exampleStem: '赤',
          exampleEnd: 'は嫌いです',
          exampleEn: 'I dislike red.',
        },
      ],
      moments: [
        {
          tag: 'TOP PICK',
          prompt: 'Clerk: We have red, blue, and white. Which color?',
          stem: '赤',
          end: 'が一番好きです',
          caption: 'Number-one favorite',
        },
        {
          tag: 'STRONG LOVE',
          prompt: 'Clerk: How about these black shoes?',
          stem: '黒い靴',
          end: 'が大好きです',
          caption: 'Enthusiastic love',
        },
      ],
    },
    [
      scenario('Sketching in the garden', 'Mika', 'mika', 'Weekend painting outside', 'transfer', [
        () =>
          turn(
            'わあ、/-/whoa 綺麗な/きれいな/pretty 絵/え/painting だね！/-/is 庭の/にわの/garden’s 赤い/あかい/red 花も/はなも/flowers_too もう/-/already 咲いた/さいた/bloomed ね！/-/right 絵が/えが/drawing 本当に/ほんとうに/really 上手/じょうず/skillful だよ！/-/are|Whoa, what a pretty painting! The red flowers in the garden already bloomed too! You’re really good at drawing!',
            'Respond to Mika’s compliment',
            ['絵/え/drawing', '私の絵/わたしのえ/my_drawing'],
            [
              [
                'は下手です/はへたです/am_bad_at',
                '下手 (へた) modestly downplays your own skill when someone compliments you.',
              ],
              [
                'が一番上手です/がいちばんじょうずです/am_the_best_at',
                'Calling yourself 一番上手 sounds boastful — usually reserve 上手 for praising others.',
              ],
            ],
            (x, w, f) => [
              w
                ? `My drawing is ${f ? 'the very best!' : 'bad.'}`
                : `I’m ${f ? 'the best at drawing!' : 'bad at drawing.'}`,
              f
                ? 'あはは、/-/haha 自分で/じぶんで/yourself 一番/いちばん/the_best 上手って/じょうずって/good 言うんだね！/いうんだね/you_say 面白いね！/おもしろいね/funny|Haha, calling yourself the very best! That’s hilarious!'
                : 'ううん、/-/no_way 結構/けっこう/quite 上手/じょうず/skillful だよ！/-/are 色が/いろが/colors 綺麗/きれい/pretty だよ！/-/are|No way, you’re actually quite good! The colors are lovely!',
              f ? 'shocked' : 'happy',
              f
                ? 'Calling yourself 上手 surprises Mika — Japanese speakers usually stay modest about their own skills.'
                : '下手です deflects the compliment modestly, inviting Mika to encourage you.',
            ],
          ),
        () =>
          turn(
            '私も/わたしも/I_too 絵を/えを/a_picture かくよ！/-/will_paint どの/-/which 色が/いろが/color 一番/いちばん/most 好き？/すき/like|I’ll paint a picture too! Which color do you like best?',
            'Tell Mika your favorite color',
            ['緑/みどり/green', '青/あお/blue'],
            [
              [
                'が一番好きです/がいちばんすきです/like_the_most',
                '一番好き names your single favorite color.',
              ],
              [
                'は嫌いです/はきらいです/dislike',
                '嫌いです rules a color out clearly.',
              ],
            ],
            (x, w, f) => [
              f ? `I dislike ${x}.` : `I like ${x} the best.`,
              f
                ? w
                  ? 'そっか！/-/I_see それなら、/-/then 緑と/みどりと/green_and 黄色で/きいろで/with_yellow かくね！/-/I’ll_paint|I see! Then I’ll paint with green and yellow!'
                  : 'そっか！/-/I_see それなら、/-/then 青と/あおと/blue_and 白で/しろで/with_white かくね！/-/I’ll_paint|I see! Then I’ll paint with blue and white!'
                : w
                  ? 'いいね！/-/nice 青と/あおと/blue_and 白で/しろで/with_white 明るい/あかるい/bright 絵を/えを/picture かこう！/-/let’s_paint|Nice! Let’s paint a bright picture in blue and white!'
                  : 'いいね！/-/nice 緑と/みどりと/green_and 黄色で/きいろで/with_yellow 明るい/あかるい/bright 絵を/えを/picture かこう！/-/let’s_paint|Nice! Let’s paint a bright picture in green and yellow!',
              f ? 'expectant' : 'happy',
              f
                ? 'は嫌いです tells Mika to leave that color out of the palette.'
                : 'が一番好きです picks the centerpiece color for the painting.',
            ],
          ),
      ]),
      scenario('Sunday plans & skills', 'Ken', 'ken', 'Walking home from the park', 'transfer', [
        () =>
          turn(
            '歌と/うたと/singing_and スポーツと/すぽーつと/sports_and 絵、/え/drawing 俺は/おれは/I どれが/-/which 一番/いちばん/most 上手かな？/じょうずかな/good_at|Between singing, sports, and drawing, which am I best at?',
            'Praise Ken or tease him',
            ['歌/うた/singing', 'スポーツ/すぽーつ/sports'],
            [
              [
                'が一番上手です/がいちばんじょうずです/are_the_best_at',
                '上手 is great for complimenting someone else’s skill.',
              ],
              [
                'は下手です/はへたです/are_bad_at',
                'Calling a friend 下手 to their face sounds very blunt!',
              ],
            ],
            (x, w, f) => [
              f ? `You’re bad at ${x}.` : `You’re best at ${x}!`,
              f
                ? 'えっ！/-/hey それは/-/that ちょっと/-/a_little 嫌/いや/unpleasant だな！/-/is|Hey! That’s a bit harsh!'
                : w
                  ? 'ありがとう！/-/thanks よかった！/-/so_glad また/-/again 一緒に/いっしょに/together スポーツ/すぽーつ/sports しようよ！/-/let’s_play|Thanks! What a relief! Let’s play sports together again!'
                  : 'ありがとう！/-/thanks よかった！/-/so_glad また/-/again 一緒に/いっしょに/together 歌おうよ！/うたおうよ/let’s_sing|Thanks! What a relief! Let’s sing together again!',
              f ? 'unimpressed' : 'happy',
              f
                ? 'Calling someone else 下手 stings — Ken immediately pushes back with 嫌だな.'
                : '上手 shines when you use it to praise someone else.',
            ],
          ),
        (h) =>
          turn(
            h?.[0]?.f
              ? 'あはは、/-/haha 本当/ほんとう/true だね！/-/is じゃあ、/-/well 日曜日、/にちようび/Sunday スポーツと/すぽーつと/sports_and 歌、/うた/singing どっちが/-/which いい？/-/is_better|Haha, fair enough! Well, on Sunday, sports or singing — which sounds better?'
              : 'じゃあ、/-/well 日曜日、/にちようび/Sunday スポーツと/すぽーつと/sports_and 歌、/うた/singing どっちが/-/which いい？/-/is_better|Well then, on Sunday, sports or singing — which sounds better?',
            'Share what you love or admit a weakness',
            ['スポーツ/すぽーつ/sports', '歌/うた/singing'],
            [
              [
                'が大好きです/がだいすきです/really_love',
                '大好き enthusiastically picks your favorite activity.',
              ],
              [
                'は下手です/はへたです/am_bad_at',
                '下手 modestly explains why you’d rather skip it.',
              ],
            ],
            (x, w, f) => [
              f ? `I’m bad at ${x}.` : `I really love ${x}!`,
              f
                ? w
                  ? '大丈夫だよ！/だいじょうぶだよ/no_worries 楽しく/たのしく/fun 歌おう！/うたおう/let’s_sing|No worries! Let’s just sing for fun!'
                  : '大丈夫だよ！/だいじょうぶだよ/no_worries 俺も/おれも/me_too あまり/-/not_very 上手じゃない/じょうずじゃない/not_good_at よ！/-/am 楽しく/たのしく/fun 遊ぼう！/あそぼう/let’s_play|No worries! I’m not very good at it either! Let’s just have fun!'
                : w
                  ? 'やった！/-/awesome 一緒に/いっしょに/together 歌を/うたを/songs 歌おう！/うたおう/let’s_sing|Awesome! Let’s sing songs together!'
                  : 'やった！/-/awesome 公園で/こうえんで/at_the_park 一緒に/いっしょに/together 遊ぼう！/あそぼう/let’s_play|Awesome! Let’s hang out at the park together!',
              'happy',
              f
                ? '下手です is a relaxed, honest way to explain your skill level.'
                : 'が大好きです sets the Sunday plan with enthusiasm.',
            ],
          ),
      ]),
      scenario('Planning party food', 'Mika', 'mika', 'Writing the shopping list', 'transfer', [
        () =>
          turn(
            '土曜日の/どようびの/Saturday’s パーティーの/ぱーてぃーの/party’s 食べ物、/たべもの/food 何が/なにが/what いいかな？/-/is_best 肉や/にくや/meat_and 魚や/さかなや/fish_and 野菜、/やさい/vegetables どれが/-/which 好き？/すき/like|What should we get for Saturday’s party food? Out of meat, fish, and vegetables, which do you like?',
            'Tell Mika your food preference',
            ['肉/にく/meat', '魚/さかな/fish'],
            [
              [
                'が一番好きです/がいちばんすきです/like_the_most',
                '一番好き names your top favorite for the menu.',
              ],
              [
                'は嫌いです/はきらいです/dislike',
                '嫌いです takes an item right off the list.',
              ],
            ],
            (x, w, f) => [
              f ? `I dislike ${x}.` : `I like ${x} the best.`,
              f
                ? 'そっか！/-/got_it 色々な/いろいろな/various 野菜と/やさいと/vegetables_and 果物に/くだものに/fruit しよう。/-/let’s_go_with|Got it! Let’s go with lots of different vegetables and fruit.'
                : w
                  ? 'よし、/-/alright 美味しい/おいしい/delicious 魚を/さかなを/fish 買おう！/かおう/let’s_buy|Alright, let’s buy delicious fish!'
                  : 'よし、/-/alright 美味しい/おいしい/delicious 肉を/にくを/meat 買おう！/かおう/let’s_buy|Alright, let’s buy delicious meat!',
              f ? 'expectant' : 'happy',
              f
                ? 'は嫌いです tells Mika to skip it for the party.'
                : 'が一番好きです locks in the main dish.',
            ],
          ),
        (h) =>
          turn(
            h?.[0]?.f
              ? '飲み物も/のみものも/drinks_too 買おう！/かおう/let’s_buy 甘い/あまい/sweet ケーキは/けーきは/cake どう？/-/how_about|Let’s buy drinks too! How about sweet cake?'
              : '飲み物や/のみものや/drinks_and 果物も/くだものも/fruit_too 買おう！/かおう/let’s_buy 甘い/あまい/sweet ケーキは/けーきは/cake どう？/-/how_about|Let’s buy drinks and fruit too! How about sweet cake?',
            'Tell Mika if you want dessert',
            ['甘いケーキ/あまいけーき/sweet_cake', '果物/くだもの/fruit'],
            [
              [
                'が大好きです/がだいすきです/really_love',
                '大好き expresses warm enthusiasm.',
              ],
              [
                'は好きじゃないです/はすきじゃないです/do_not_like',
                '好きじゃないです politely passes on dessert.',
              ],
            ],
            (x, w, f) => [
              f ? `I don’t like ${x}.` : `I really love ${x}!`,
              f
                ? 'わかった！/-/got_it それなら、/-/in_that_case コーヒーと/こーひーと/coffee_and パンに/ぱんに/bread しよう。/-/let’s_go_with|Got it! In that case, let’s get coffee and bread.'
                : '私も/わたしも/me_too 大好き/だいすき/love だよ！/-/is 駅の/えきの/station’s 前で/まえで/in_front_of 買おう！/かおう/let’s_buy|I love it too! Let’s buy some in front of the station!',
              f ? 'expectant' : 'happy',
              f
                ? '好きじゃないです politely steers the list elsewhere.'
                : 'が大好きです confirms dessert right away.',
            ],
          ),
      ]),
      scenario('Picking a birthday gift', 'Ken', 'ken', 'At a gift shop', 'recall', [
        chooseWord(
          () =>
            turn(
              '友達に/ともだちに/to_our_friend あげる/-/give 帽子、/ぼうし/hat どの/-/which 色が/いろが/color いいかな？/-/is_good 赤い/あかい/red 帽子と/ぼうしと/hat_and 青い/あおい/blue 帽子と/ぼうしと/hat_and 茶色の/ちゃいろの/brown 帽子が/ぼうしが/hat あるよ。/-/there_are|What color hat should we get for our friend? There’s a red hat, a blue hat, and a brown hat.',
              'Pick your favorite hat color',
              ['赤い帽子/あかいぼうし/the_red_hat', '青い帽子/あおいぼうし/the_blue_hat'],
              [
                [
                  'が一番好きです/がいちばんすきです/like_the_most',
                  '一番好き names your top pick out of all colors.',
                ],
                [
                  'は嫌です/はいやです/do_not_want',
                  '嫌です turns down an option you feel uneasy about.',
                ],
              ],
              (x, w, f) => [
                f ? `I don’t want ${x}.` : `I like ${x} the best.`,
                f
                  ? 'わかった、/-/got_it 茶色の/ちゃいろの/brown 帽子を/ぼうしを/hat 見よう。/みよう/let’s_look_at|Got it, let’s check out the brown hat.'
                  : w
                    ? 'いいね！/-/nice 青は/あおは/blue 綺麗で/きれいで/pretty_and いいね！/-/is_nice|Nice! Blue looks clean and sharp!'
                    : 'いいね！/-/nice 赤は/あかは/red 明るくて/あかるくて/bright_and いいね！/-/is_nice|Nice! Red looks bright and cheerful!',
                f ? 'expectant' : 'happy',
                f
                  ? 'は嫌です steers Ken toward a different color.'
                  : 'が一番好きです picks the gift with confidence.',
              ],
            ),
          'Which hat color do you like best?',
        ),
        (h) =>
          turn(
            (h?.[0]?.f
              ? '茶色の/ちゃいろの/brown 帽子、/ぼうし/hat '
              : h?.[0]?.w
                ? '青い/あおい/blue 帽子、/ぼうし/hat '
                : '赤い/あかい/red 帽子、/ぼうし/hat ') +
              'いいね！/-/nice 箱も/はこも/box_too 買おう！/かおう/let’s_buy 白い/しろい/white 箱と/はこと/box_and 黒い/くろい/black 箱と/はこと/box_and 茶色の/ちゃいろの/brown 箱が/はこが/box あるよ。/-/there_are どれが/-/which いい？/-/is_better|' +
              (h?.[0]?.f
                ? 'The brown hat is a great pick! '
                : h?.[0]?.w
                  ? 'The blue hat is a great pick! '
                  : 'The red hat is a great pick! ') +
              'Let’s buy a gift box too! There’s a white box, a black box, and a brown box. Which one is best?',
            'Choose the gift box',
            ['白い箱/しろいはこ/the_white_box', '黒い箱/くろいはこ/the_black_box'],
            [
              [
                'が一番綺麗です/がいちばんきれいです/is_the_prettiest',
                '一番綺麗 crowns your top choice for wrapping.',
              ],
              [
                'はちょっと嫌です/はちょっといやです/is_a_bit_unpleasant',
                'ちょっと嫌です politely passes on a color.',
              ],
            ],
            (x, w, f) => [
              f ? `${w ? 'The black box' : 'The white box'} isn’t quite right.` : `${w ? 'The black box' : 'The white box'} is the prettiest.`,
              f
                ? 'そっか！/-/I_see それなら、/-/then 茶色の/ちゃいろの/brown 箱に/はこに/box しよう！/-/let’s_pick|I see! Then let’s go with the brown box!'
                : 'よし！/-/alright 綺麗な/きれいな/pretty 箱に/はこに/in_box 入れて/いれて/put_in 渡そう！/わたそう/let’s_give|Alright! Let’s put it in the pretty box and give it to them!',
              f ? 'expectant' : 'happy',
              f
                ? 'ちょっと嫌です lets Ken know to try a warmer wrapping color.'
                : 'が一番綺麗です wraps up the gift cleanly.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u21': lesson(
    'Feeling under the weather',
    'Doctor',
    'editor',
    '〜くなる · 〜になる · だんだん',
    [
      () =>
        turn(
          '今日は/きょうは/today どうしましたか？/-/what’s_wrong 顔が/かおが/face 少し/すこし/a_little 赤い/あかい/red ですね。/-/is|What brings you in today? Your face looks a little red.',
          'Explain how you started feeling sick',
          ['昨日、/きのう/yesterday', '今日、/きょう/today'],
          [
            [
              '頭が痛くなりました/あたまがいたくなりました/my_head_started_hurting',
              'い-adjective 痛い drops い and adds くなる: 痛い → 痛くなりました.',
            ],
            [
              '病気になりました/びょうきになりました/I_got_sick',
              'Noun 病気 adds になる: 病気 → 病気になりました (became sick).',
            ],
          ],
          (x, w, f) => [
            `${w ? 'Today' : 'Yesterday'}, ${f ? 'I got sick' : 'my head started hurting'}.`,
            f
              ? 'そうですか。/-/I_see 風邪/かぜ/a_cold ですね。/-/it_is 今日は/きょうは/today よく/-/plenty 休んでください。/やすんでください/please_rest|I see. It’s a cold. Please get plenty of rest today.'
              : 'そうですか。/-/I_see 頭が/あたまが/head 痛いのは/いたいのは/hurting 大変/たいへん/tough ですね。/-/is 体も/からだも/body_too 疲れていますね。/つかれていますね/is_tired 風邪/かぜ/a_cold ですね。/-/it_is|I see. A headache is tough — your body looks worn out too. It’s a cold.',
            'expectant',
            f
              ? '病気になりました uses Noun + になる to report coming down with an illness.'
              : '痛くなりました uses い-adj + くなる to report a symptom that developed.',
          ],
        ),
      () =>
        turn(
          '鼻や/はなや/nose_and 耳は/みみは/ears どうですか？/-/how_are_they 口と/くちと/mouth_and 目も/めも/eyes_too 見せてください。/みせてください/please_show_me|How about your nose and ears? Please let me check your mouth and eyes too.',
          'Report how they changed',
          ['鼻が/はなが/my_nose', '耳が/みみが/my_ears'],
          [
            [
              '赤くなりました/あかくなりました/turned_red',
              'い-adjective 赤い drops い and adds くなる: 赤くなりました.',
            ],
            [
              '痛くなりました/いたくなりました/started_hurting',
              'い-adjective 痛い drops い and adds くなる: 痛くなりました.',
            ],
          ],
          (x, w, f) => [
            `${w ? 'My ears' : 'My nose'} ${f ? 'started hurting' : 'turned red'}.`,
            f
              ? 'わかりました。/-/understood 痛いのは/いたいのは/pain 大変/たいへん/tough ですね。/-/is すぐ/-/right_away 薬を/くすりを/medicine 出しますね。/だしますね/I’ll_prescribe|Understood. That pain must be tough. I’ll get you some medicine right away.'
              : 'わかりました。/-/understood 軽い/かるい/mild 風邪/かぜ/cold ですね。/-/is すぐ/-/right_away 薬を/くすりを/medicine 出しますね。/だしますね/I’ll_prescribe|Understood. It’s a mild cold. I’ll get you some medicine right away.',
            'expectant',
            f
              ? '痛くなりました uses い-adj + くなる to tell the doctor where it aches.'
              : '赤くなりました uses 赤い → 赤くなる to describe the symptom.',
          ],
        ),
      () =>
        turn(
          'この/-/this 薬を/くすりを/medicine 飲んでください。/のんでください/please_take だんだん/-/gradually よくなります/-/will_get_better よ。/-/you_know|Please take this medicine. You’ll gradually get better.',
          'Say what you hope happens next',
          ['早く/はやく/soon', 'すぐ/-/right_away'],
          [
            [
              '元気になりたいです/げんきになりたいです/want_to_get_well',
              'な-adjective 元気 + になる → 元気になる (become well).',
            ],
            [
              'よくなりたいです/よくなりたいです/want_to_get_better',
              'Irregular い-adjective いい becomes よく before なる: よくなる.',
            ],
          ],
          (x, w, f) => [
            `I want to ${f ? 'get better' : 'get well'} ${w ? 'right away' : 'soon'}.`,
            f
              ? 'ええ、/-/yes よく/-/plenty 休んでください。/やすんでください/please_rest すぐ/-/soon よくなりますよ！/-/you’ll_get_better|Yes, please get plenty of rest. You’ll feel better soon!'
              : 'ええ、/-/yes 今日は/きょうは/today 早く/はやく/early 寝てくださいね。/ねてくださいね/please_sleep すぐ/-/soon 元気に/げんきに/healthy なりますよ！/-/will_become|Yes, please go to bed early tonight. You’ll be full of energy again soon!',
            'happy',
            f
              ? 'よくなりたいです uses the irregular い-adj いい → よくなる cleanly.'
              : '元気になりたいです pairs な-adjective 元気 + になる cleanly.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: 'い-adj → 〜くなる',
          slot: 'い-adj stem',
          attach: '+ くなる',
          feel: 'Drop the final い and add くなる to describe a change (いい → よくなる).',
          exampleStem: '昨日、頭が痛',
          exampleEnd: 'くなりました',
          exampleEn: 'Yesterday, my head started hurting.',
        },
        {
          label: 'な-adj / Noun → 〜になる',
          slot: 'な-adj / Noun',
          attach: '+ になる',
          feel: 'Add になる to な-adjectives and nouns to express entering a new state.',
          exampleStem: '早く元気',
          exampleEnd: 'になりたいです',
          exampleEn: 'I want to get well soon.',
        },
      ],
      moments: [
        {
          tag: 'NEW SYMPTOM',
          prompt: 'Doctor: What brings you in today?',
          stem: '昨日、頭が痛',
          end: 'くなりました',
          caption: 'い-adj change of state',
        },
        {
          tag: 'RECOVERY',
          prompt: 'Doctor: Please take this medicine.',
          stem: '早く元気',
          end: 'になりたいです',
          caption: 'な-adj change of state',
        },
      ],
    },
    [
      scenario('Sore after a long walk', 'Ken', 'ken', 'Resting on a park bench', 'transfer', [
        () =>
          turn(
            'ふう、/-/phew 長い/ながい/long 散歩/さんぽ/walk だったね！/-/was 体が/からだが/my_body 少し/すこし/a_little 疲れたよ。/つかれたよ/got_tired どう？/-/how_about_you|Whew, that was a long walk! My body got a little tired. How about you?',
            'Tell Ken how you feel after walking',
            ['足が/あしが/my_legs', '体が/からだが/my_body'],
            [
              [
                '重くなりました/おもくなりました/got_heavy',
                'い-adjective 重い → 重くなりました (became heavy/sluggish).',
              ],
              [
                '痛くなりました/いたくなりました/started_aching',
                'い-adjective 痛い → 痛くなりました (started aching).',
              ],
            ],
            (x, w, f) => [
              `${w ? 'My body' : 'My legs'} ${f ? 'started aching' : 'got heavy'}.`,
              f
                ? 'それは/-/that つらいね！/-/tough ここで/-/right_here 少し/すこし/a_little 休もう。/やすもう/let’s_rest|Oof, that’s rough! Let’s rest right here a bit.'
                : 'そうだよね！/-/totally ここで/-/right_here 少し/すこし/a_little 休もう。/やすもう/let’s_rest|Totally! Let’s rest right here a bit.',
              f ? 'shocked' : 'expectant',
              f
                ? '痛くなりました tells Ken you definitely need a bench break.'
                : '重くなりました describes tired legs naturally with くなる.',
            ],
          ),
        (h) =>
          turn(
            '熱い/あつい/hot 紅茶、/こうちゃ/tea 美味しいね！/おいしいね/delicious もう、/-/already 少し/すこし/a_little 元気に/げんきに/energetic なったよ。/-/became ' +
              (h?.[0]?.w
                ? '体は/からだは/your_body どう？/-/how_is_it|The hot tea tastes great! I already feel a bit better. How’s your body feeling?'
                : '足は/あしは/your_legs どう？/-/how_are_they|The hot tea tastes great! I already feel a bit better. How are your legs?'),
            'Update Ken after resting',
            ['足が/あしが/my_legs', '体が/からだが/my_body'],
            [
              [
                'よくなりました/-/got_better',
                'いい → よくなる expresses recovery.',
              ],
              [
                '暖かくなりました/あたたかくなりました/got_warm',
                'い-adjective 暖かい → 暖かくなりました.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'My body' : 'My legs'} ${f ? 'got warm' : 'got better'}.`,
              f
                ? 'いいね！/-/nice 手も/ても/hands_too 足も/あしも/feet_too 暖かく/あたたかく/warm なったね！/-/became 駅へ/えきへ/to_the_station 行こう！/いこう/let’s_go|Nice! Both your hands and feet warmed up! Let’s head to the station!'
                : 'よかった！/-/great だんだん/-/gradually 元気に/げんきに/energetic なったね！/-/became 駅へ/えきへ/to_the_station 行こう！/いこう/let’s_go|Great! You’re gradually getting your energy back! Let’s head to the station!',
              'happy',
              f
                ? '暖かくなりました applies くなる to 暖かい.'
                : 'よくなりました reassures Ken that you recovered.',
            ],
          ),
      ]),
      scenario('Caught in a sudden squall', 'Mika', 'mika', 'Hurrying home from the park', 'transfer', [
        () =>
          turn(
            'うわ、/-/whoa 雨が/あめが/rain 降ってきたよ！/ふってきたよ/started_falling 冷たい/つめたい/cold 風も/かぜも/wind_too 吹いてるね！/ふいてるね/is_blowing|Whoa, it started raining! A cold wind is blowing too!',
            'Describe how the weather shifted',
            ['外が/そとが/outside', '公園が/こうえんが/the_park'],
            [
              [
                '寒くなりました/さむくなりました/got_cold',
                'い-adjective 寒い → 寒くなりました (got cold outside).',
              ],
              [
                '暗くなりました/くらくなりました/got_dark',
                'い-adjective 暗い → 暗くなりました (got dark).',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The park' : 'Outside'} ${f ? 'got dark' : 'got cold'}.`,
              f
                ? '本当だね！/ほんとうだね/so_true 雨で/あめで/from_rain 暗く/くらく/dark なったよ！/-/got 早く/はやく/quickly 帰ろう！/かえろう/let’s_go_home|So true! The rain made it dark! Let’s hurry home!'
                : '本当だね！/ほんとうだね/so_true 私の/わたしの/my 手も/ても/hands_too 冷たく/つめたく/cold なったよ！/-/got 早く/はやく/quickly 帰ろう！/かえろう/let’s_go_home|So true! My hands got cold too! Let’s hurry home!',
              f ? 'expectant' : 'shocked',
              f
                ? '暗くなりました uses い-adj + くなる as the storm clouds roll in.'
                : '寒くなりました uses 寒い → 寒くなる for chilly weather.',
            ],
          ),
        () =>
          turn(
            'ああ、/-/ah やっと/-/finally 家/いえ/home だね！/-/we’re_here あ、/-/oh テレビが/てれびが/TV 消えたよ！/きえたよ/went_off|Ah, home at last! Oh, the TV just went off!',
            'Describe how the room feels now',
            ['部屋が/へやが/the_room', '中が/なかが/inside'],
            [
              [
                '静かになりました/しずかになりました/got_quiet',
                'な-adjective 静か + になる → 静かになりました.',
              ],
              [
                '暗くなりました/くらくなりました/got_dark',
                'い-adjective 暗い → 暗くなりました.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'Inside' : 'The room'} ${f ? 'got dark' : 'got quiet'}.`,
              f
                ? '本当だね！/ほんとうだね/so_true あ、/-/oh 雨も/あめも/the_rain_too もう/-/almost すぐ/-/soon やみそうだよ。/-/looks_like_stopping|True! Oh, the rain looks like it’ll stop soon too.'
                : 'そうだね！/-/right あ、/-/oh 雨も/あめも/the_rain_too だんだん/-/gradually やみそうだね！/-/looks_like_stopping よかった！/-/what_a_relief|Right! Oh, the rain is gradually letting up too! What a relief!',
              f ? 'expectant' : 'happy',
              f
                ? '暗くなりました uses い-adj + くなる when the screen goes dark.'
                : '静かになりました applies になる to the な-adjective 静か.',
            ],
          ),
      ]),
      scenario('At the movies', 'Mika', 'mika', 'Before and after the show', 'transfer', [
        () =>
          turn(
            '映画は/えいがは/the_movie 三時に/さんじに/at_three 始まる/はじまる/starts よ！/-/you_know 五時に/ごじに/at_five おわるね。/-/ends あ、/-/oh もう/-/almost すぐ/-/soon だよ！/-/is|The movie starts at three! And it ends at five, right? Oh, any second now!',
            'Describe the theater before it begins',
            ['中が/なかが/inside', '映画館が/えいがかんが/the_theater'],
            [
              [
                '暗くなりました/くらくなりました/got_dark',
                'い-adjective 暗い → 暗くなりました.',
              ],
              [
                '静かになりました/しずかになりました/got_quiet',
                'な-adjective 静か + になる → 静かになりました.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The theater' : 'Inside'} ${f ? 'got quiet' : 'got dark'}.`,
              f
                ? 'もう/-/already 始まる/はじまる/starts ね！/-/right わあ、/-/whoa 前の/まえの/in_front 人は/ひとは/person 背が/せが/height 高いね！/たかいね/is_tall|It’s starting! Whoa, the person in front of us is really tall!'
                : 'あ、/-/oh 始まる/はじまる/starts よ！/-/you_know わあ、/-/whoa 前の/まえの/in_front 人は/ひとは/person 背が/せが/height 高いね！/たかいね/is_tall|Oh, it’s starting! Whoa, the person in front of us is really tall!',
              'expectant',
              f
                ? '静かになりました uses な-adj + になる as the theater hushes.'
                : '暗くなりました uses い-adj + くなる as the theater lights dim.',
            ],
          ),
        () =>
          turn(
            '映画が/えいがが/the_movie おわったね！/-/ended 私、/わたし/I おわりの/-/end’s ほう/-/part ちょっと/-/a_bit こわくて/-/scared_so 見なかったよ。/みなかったよ/didn’t_watch あの/-/that 犬、/いぬ/dog 死んだの？/しんだの/did_it_die|The movie’s over! I was a bit too scared to watch the end. Wait — did that dog die?',
            'Reassure Mika about the ending',
            ['あの犬は/あのいぬは/that_dog', '犬は/いぬは/the_dog'],
            [
              [
                '元気になりました/げんきになりました/got_all_better',
                'な-adjective 元気 + になる reassures Mika that it recovered.',
              ],
              [
                '死にませんでした/しにませんでした/did_not_die',
                '死にませんでした directly answers Mika’s worried question.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The dog' : 'That dog'} ${f ? 'didn’t die' : 'got all better'}!`,
              f
                ? 'よかった！/-/phew 長い/ながい/long 映画は/えいがは/movie 少し/すこし/a_little 疲れるね！/つかれるね/gets_tiring コーヒーを/こーひーを/coffee 飲もう！/のもう/let’s_drink|Phew! Long movies are a bit tiring! Let’s grab some coffee!'
                : 'よかった！/-/what_a_relief だんだん/-/gradually 面白く/おもしろく/interesting なったね！/-/became|What a relief! It gradually got really interesting!',
              'happy',
              f
                ? '死にませんでした puts Mika’s mind at ease right away.'
                : '元気になりました uses になる to report a happy recovery.',
            ],
          ),
      ]),
      scenario('Spotting Mika’s brother', 'Mika', 'mika', 'Outside the station', 'recall', [
        () =>
          turn(
            'あ、/-/oh あそこに/-/over_there 弟が/おとうとが/my_little_brother いるよ！/-/is 去年/きょねん/last_year 会った/あった/met 時より、/ときより/than_when どう？/-/how_does_he_look|Oh, my little brother’s over there! Compared to when we saw him last year, what do you think?',
            'Comment on how he grew',
            ['弟さんは/おとうとさんは/your_brother', 'あの子は/あのこは/that_boy'],
            [
              [
                '背が高くなりました/せがたかくなりました/got_taller',
                'い-adjective 高い → 高くなりました (grew taller).',
              ],
              [
                '大きくなりました/おおきくなりました/grew_bigger',
                'い-adjective 大きい → 大きくなりました (grew bigger).',
              ],
            ],
            (x, w, f) => [
              `${w ? 'That boy' : 'Your brother'} ${f ? 'grew bigger' : 'got taller'}!`,
              f
                ? 'うん、/-/yeah 毎日/まいにち/every_day 御飯を/ごはんを/meals よく/-/a_lot 食べるよ！/たべるよ/eats 体も/からだも/build_too 大きく/おおきく/big なったね！/-/grew|Yeah, he eats tons every day! He really grew bigger!'
                : 'そうだよね！/-/right もう/-/already 私より/わたしより/than_me 背が/せが/height 高いよ！/たかいよ/is_tall|Right! He’s already taller than me!',
              'happy',
              f
                ? '大きくなりました uses 大きい → 大きくなる for growing up.'
                : '背が高くなりました pairs 背 (height) with 高くなる.',
            ],
          ),
        () =>
          turn(
            '毎日/まいにち/every_day スポーツを/すぽーつを/sports してるよ！/-/plays 前より/まえより/than_before どうかな？/-/how_does_he_seem|He plays sports every day now! How does he seem compared to before?',
            'Compliment how he changed',
            ['前より/まえより/than_before', '去年より/きょねんより/than_last_year'],
            [
              [
                '元気になりましたね/げんきになりましたね/got_more_energetic',
                'な-adjective 元気 + になる warmly notes his new energy.',
              ],
              [
                '明るくなりましたね/あかるくなりましたね/got_more_cheerful',
                'い-adjective 明るい → 明るくなりました describes a brighter look.',
              ],
            ],
            (x, w, f) => [
              `He got more ${f ? 'cheerful' : 'energetic'} ${w ? 'than last year' : 'than before'}!`,
              f
                ? 'ありがとう！/-/thanks 新しい/あたらしい/new 友達も/ともだちも/friends_too 大勢/おおぜい/many いるよ！/-/he_has|Thanks! He has tons of new friends too!'
                : 'ありがとう！/-/thanks スポーツが/すぽーつが/sports 大好き/だいすき/loves だよ！/-/is|Thanks! He really loves sports!',
              'happy',
              f
                ? '明るくなりましたね uses い-adj + くなる to praise his cheerful energy.'
                : '元気になりましたね uses な-adj + になる warmly.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u22': lesson(
    'Honest reviews',
    'Waiter',
    'clerk',
    'とても · あまり〜ない · いかが',
    [
      () =>
        turn(
          'こちらの/-/this お料理、/おりょうり/dish いかがですか？/-/how_is_it 辛い/からい/spicy ですか？/-/is_it|How is this dish? Is it spicy?',
          'Give an honest review of the dish',
          ['この魚は/このさかなは/this_fish', 'この肉は/このにくは/this_meat'],
          [
            [
              'とても美味しいです/とてもおいしいです/is_very_delicious',
              'とても pairs with a positive adjective for warm, enthusiastic praise.',
            ],
            [
              'あまり辛くないです/あまりからくないです/is_not_very_spicy',
              'あまり MUST pair with a negative ending (〜くない / 〜じゃない) to mean “not very.”',
            ],
          ],
          (x, w, f) => [
            `${w ? 'This meat' : 'This fish'} ${f ? 'isn’t very spicy' : 'is very delicious'}.`,
            f
              ? 'そうですか！/-/oh 辛すぎたら/からすぎたら/if_too_spicy 困りますからね。/こまりますからね/would_be_a_problem よかったです！/-/glad|Oh! Too much spice would be a problem, after all. What a relief!'
              : 'ありがとうございます！/-/thank_you では、/-/well_then お水も/おみずも/water_too すぐ/-/right_away お持ちしますね。/おもちしますね/I’ll_bring|Thank you! Well then, I’ll bring out some water right away too.',
            'happy',
            f
              ? 'あまり辛くないです pairs あまり with a negative to reassure the waiter.'
              : 'とても美味しいです gives enthusiastic praise.',
          ],
        ),
      (h) =>
        turn(
          (h?.[0]?.f
            ? 'ところで、/-/by_the_way '
            : 'よかったです！/-/so_glad ') +
            '新しい/あたらしい/new レストラン/れすとらん/restaurant なので、/-/since_we_are みなさんに/-/everyone 聞いています。/きいています/we’re_asking ここは/-/here どんな/-/what_kind_of 所/ところ/place ですか？/-/is_it|' +
            (h?.[0]?.f
              ? 'By the way, since we’re a new restaurant, we’re asking everyone. What kind of place does it feel like here?'
              : 'So glad! Since we’re a new restaurant, we’re asking everyone. What kind of place does it feel like here?'),
          'Review the dining room honestly',
          ['ここは/-/this_place', 'この部屋は/このへやは/this_room'],
          [
            [
              'とても綺麗です/とてもきれいです/is_very_clean',
              'とても works with both い-adjectives and な-adjectives in positive statements.',
            ],
            [
              'あまり静かじゃないです/あまりしずかじゃないです/is_not_very_quiet',
              'With a な-adjective, あまり pairs with 〜じゃないです to soften criticism politely.',
            ],
          ],
          (x, w, f) => [
            `${w ? 'This room' : 'This place'} ${f ? 'isn’t very quiet' : 'is very clean'}.`,
            f
              ? 'すみません！/-/sorry それは/-/that 困りますね。/こまりますね/is_a_problem 向こうに/むこうに/over_there 静かな/しずかな/quiet テーブルも/てーぶるも/table_too ありますよ。/-/we_have|Sorry! That’s a problem. We have a quiet table over that way too.'
              : 'ありがとうございます！/-/thank_you でも、/-/but 昼は/ひるは/at_lunch 大変/たいへん/very 忙しい/いそがしい/busy ですよ。/-/is|Thank you! At lunchtime, though, it gets terribly busy.',
            f ? 'shocked' : 'happy',
            f
              ? 'あまり静かじゃないです gives honest feedback politely, so the waiter offers a quieter table.'
              : 'とても綺麗です praises the space warmly.',
          ],
        ),
      () =>
        turn(
          'お会計は/おかいけいは/the_bill 二千円/にせんえん/two_thousand_yen です。/-/is こんな/-/like_this お店/おみせ/place ですが、/-/though 高い/たかい/expensive ですか？/-/is_it|Your bill is 2,000 yen. For a place like this, does it feel expensive?',
          'Give your honest take on the price',
          ['ここは/-/this_place', '食べ物は/たべものは/the_food'],
          [
            [
              'あまり高くないです/あまりたかくないです/is_not_very_expensive',
              'あまり + negative politely means “not very expensive” — a welcome compliment!',
            ],
            [
              'とても高いです/とてもたかいです/is_very_expensive',
              'とても高い tells the waiter directly that the prices feel steep.',
            ],
          ],
          (x, w, f) => [
            `${w ? 'The food' : 'This place'} ${f ? 'is very expensive' : 'isn’t very expensive'}.`,
            f
              ? 'すみません！/-/sorry 多分、/たぶん/probably 昼の/ひるの/lunch メニューのほうが/めにゅーのほうが/menu いいですよ。/-/is_better もっと/-/more 安いですよ。/やすいですよ/is_cheap|Sorry! The lunch menu is probably a better fit for you — it’s much cheaper.'
              : 'よかったです！/-/great それでは、/-/well_then また/-/again 来てくださいね！/きてくださいね/please_come|Great! Well then, please come again!',
            f ? 'unimpressed' : 'happy',
            f
              ? 'とても高いです is blunt, prompting the waiter to suggest cheaper lunch sets.'
              : 'あまり高くないです softens the review into a friendly compliment.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: 'とても + positive',
          slot: 'とても',
          attach: '+ い/な-adj',
          feel: 'Strongly emphasizes a positive description — great for warm praise.',
          exampleStem: 'この魚は',
          exampleEnd: 'とても',
          exampleAfter: '美味しいです',
          exampleEn: 'This fish is very delicious.',
        },
        {
          label: 'あまり + negative',
          slot: 'あまり',
          attach: '+ くない / じゃない',
          feel: 'Always pairs with a negative ending to mean “not very” — ideal for polite criticism.',
          exampleStem: 'ここは',
          exampleEnd: 'あまり',
          exampleAfter: '静かじゃないです',
          exampleEn: 'This place isn’t very quiet.',
        },
      ],
      moments: [
        {
          tag: 'WARM PRAISE',
          prompt: 'Waiter: How is this dish?',
          stem: 'この魚は',
          end: 'とても',
          after: '美味しいです',
          caption: 'Enthusiastic review',
        },
        {
          tag: 'POLITE CRITIQUE',
          prompt: 'Waiter: What kind of place does it feel like?',
          stem: 'ここは',
          end: 'あまり',
          after: '静かじゃないです',
          caption: 'Softened with negative',
        },
      ],
    },
    [
      scenario('Cake tasting', 'Ken', 'ken', 'At a new neighborhood bakery', 'transfer', [
        () =>
          turn(
            'あれ、/-/hey ケーキ、/けーき/cake どうして/-/why 食べないの？/たべないの/not_eating まずいかな？/-/tastes_bad|Hey, why aren’t you eating your cake? Does it taste bad?',
            'Give Ken an honest tasting note',
            ['このケーキは/このけーきは/this_cake', 'このパンは/このぱんは/this_bread'],
            [
              [
                'あまり甘くないです/あまりあまくないです/is_not_very_sweet',
                'あまり + negative softens your critique to “not very sweet.”',
              ],
              [
                'とても甘いです/とてもあまいです/is_very_sweet',
                'とても + positive emphasizes that it’s super sweet.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'This bread' : 'This cake'} ${f ? 'is very sweet' : 'isn’t very sweet'}.`,
              f
                ? '本当だ！/ほんとうだ/true じゃあ、/-/well_then 熱い/あつい/hot コーヒーを/こーひーを/coffee 飲もうよ！/のもうよ/let’s_drink|True! Well then, let’s drink hot coffee with it!'
                : 'さあ、/-/hmm どうかな…/-/I_wonder でも、/-/still 甘い/あまい/sweet 物の/ものの/things 食べすぎは/たべすぎは/eating_too_much 困るね！/こまるね/is_a_problem|Hmm, I wonder… Still, eating too many sweets would be a problem anyway!',
              f ? 'happy' : 'expectant',
              f
                ? 'とても甘いです tells Ken why you need coffee to balance it.'
                : 'あまり甘くないです gives a gentle, honest tasting note.',
            ],
          ),
        (h) =>
          turn(
            h?.[0]?.f
              ? 'コーヒーも/こーひーも/coffee_too 飲んだね！/のんだね/we_drank また/-/again ここに/-/here 来る？/くる/will_come|We had coffee too! Will you come back here again?'
              : 'ケーキも/けーきも/cake_too 食べたね！/たべたね/we_ate また/-/again ここに/-/here 来る？/くる/will_come|We finished the cake too! Will you come back here again?',
            'Sum up your honest review',
            ['食べ物は/たべものは/the_food', '飲み物は/のみものは/the_drinks'],
            [
              [
                'とてもいいです/-/is_very_good',
                'とてもいいです gives a clear positive endorsement.',
              ],
              [
                'あまりよくないです/-/is_not_very_good',
                'あまり + よくないです politely says “not very good.”',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The drinks' : 'The food'} ${w ? (f ? 'aren’t' : 'are') : f ? 'isn’t' : 'is'} very good.`,
              f
                ? 'そっか、/-/I_see じゃ、/-/well ほかの/-/other 所に/ところに/place 行こう！/いこう/let’s_go|I see — well, let’s try somewhere else!'
                : 'うん！/-/yeah 多分、/たぶん/probably 来週も/らいしゅうも/next_week_too 来るよ！/くるよ/I’ll_come|Yeah! I’ll probably come back next week too!',
              f ? 'expectant' : 'happy',
              f
                ? 'あまりよくないです uses the negative of いい (よくない) after あまり.'
                : 'とてもいいです gives a clear thumbs-up.',
            ],
          ),
      ]),
      scenario('Air-conditioning debate', 'Mika', 'mika', 'In the study room', 'transfer', [
        () =>
          turn(
            'この/-/this 部屋、/へや/room みんな/-/everyone 寒がる/さむがる/feel_cold ね！/-/right 寒くない？/さむくない/not_cold|Everyone seems to feel cold in this room, huh! Aren’t you cold?',
            'Tell Mika how the temperature feels',
            ['ここは/-/in_here', 'この部屋は/このへやは/this_room'],
            [
              [
                'とても寒いです/とてもさむいです/is_very_cold',
                'とても寒いです agrees strongly that it’s freezing.',
              ],
              [
                'あまり寒くないです/あまりさむくないです/is_not_very_cold',
                'あまり寒くないです says it doesn’t feel very cold to you.',
              ],
            ],
            (x, w, f) => [
              w
                ? `This room ${f ? 'isn’t very cold' : 'is very cold'}.`
                : `It ${f ? 'isn’t very cold' : 'is very cold'} in here.`,
              f
                ? 'へえ、/-/huh そうなんだ！/-/is_that_so でも、/-/even_so みんな/-/everyone 寒がるよ！/さむがるよ/feels_cold|Huh, really! Even so, everyone else feels cold in here!'
                : 'そうだよね！/-/right じゃあ、/-/well_then 公園へ/こうえんへ/to_the_park 行こう！/いこう/let’s_go|Right! Well then, let’s head to the park!',
              f ? 'unimpressed' : 'expectant',
              f
                ? 'あまり寒くないです disagrees softly using あまり + negative.'
                : 'とても寒いです agrees with everyone who feels cold (寒がる).',
            ],
          ),
        (h) =>
          turn(
            h?.[0]?.f
              ? 'あ、/-/oh 外は/そとは/outside 晴れ/はれ/sunny だね！/-/is こんな/-/like_this 天気、/てんき/weather 散歩は/さんぽは/a_walk どう？/-/how_about|Oh, it’s sunny outside! In weather like this, how about a walk?'
              : '公園に/こうえんに/at_the_park 来たね！/きたね/we_arrived 外は/そとは/outside 晴れ/はれ/sunny だね！/-/is こんな/-/like_this 天気、/てんき/weather 散歩は/さんぽは/a_walk どう？/-/how_about|We made it to the park! It’s sunny outside! In weather like this, how about a walk?',
            'Describe how it feels outside',
            ['外は/そとは/outside', '公園は/こうえんは/the_park'],
            [
              [
                'とても暖かいです/とてもあたたかいです/is_very_warm',
                'とても + 暖かい gives warm approval for going out.',
              ],
              [
                'あまり暑くないです/あまりあつくないです/is_not_very_hot',
                'あまり + 暑くない reassures Mika it’s comfortable outside.',
              ],
            ],
            (x, w, f) => [
              w
                ? `The park ${f ? 'isn’t very hot' : 'is very warm'}.`
                : `It ${f ? 'isn’t very hot' : 'is very warm'} outside.`,
              f
                ? 'よかった！/-/great 暑すぎるのは/あつすぎるのは/too_much_heat 困るね！/こまるね/is_tough 散歩しよう！/さんぽしよう/let’s_walk|Good! Too much heat would be tough! Let’s go for a walk!'
                : 'いいね！/-/nice じゃあ、/-/well_then すぐ/-/right_away 散歩しよう！/さんぽしよう/let’s_walk|Nice! Well then, let’s go for a walk right away!',
              'happy',
              f
                ? 'あまり暑くないです confirms the weather is comfortable.'
                : 'とても暖かいです welcomes a sunny stroll.',
            ],
          ),
      ]),
      scenario('Book review desk', 'Editor', 'editor', 'Magazine review meeting', 'transfer', [
        () =>
          turn(
            'この/-/this 新しい/あたらしい/new 本、/ほん/book もう/-/already 読みましたね。/よみましたね/you_read_it なぜ/-/why こんなに/-/so 有名/ゆうめい/famous ですか？/-/is_it|You already read this new book, right? Why is it so famous?',
            'Give your editorial take',
            ['この本は/このほんは/this_book', '新しい本は/あたらしいほんは/the_new_book'],
            [
              [
                'とても面白いです/とてもおもしろいです/is_very_interesting',
                'とても + い-adj gives clear praise.',
              ],
              [
                'あまり面白くないです/あまりおもしろくないです/is_not_very_interesting',
                'あまり + negative politely softens a lukewarm review.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The new book' : 'This book'} ${f ? 'isn’t very interesting' : 'is very interesting'}.`,
              f
                ? 'そうですか！/-/I_see しかし、/-/however 絵は/えは/the_illustrations 大変/たいへん/very 綺麗/きれい/pretty ですよ。/-/are|I see! However, the illustrations are very pretty.'
                : 'なるほど！/-/I_see しかし、/-/however 言葉が/ことばが/the_wording 少し/すこし/a_little 難しい/むずかしい/difficult ですね。/-/is|I see! However, the wording is a little difficult.',
              f ? 'expectant' : 'happy',
              f
                ? 'あまり面白くないです delivers a polite negative critique.'
                : 'とても面白いです explains its popularity clearly.',
            ],
          ),
        () =>
          turn(
            '外国人の/がいこくじんの/foreign 学生には/がくせいには/for_students どうですか？/-/how_is_it 大変/たいへん/hard ですか？/-/is_it|How is it for international students? Is it hard?',
            'Evaluate the difficulty honestly',
            ['言葉は/ことばは/the_wording', '英語は/えいごは/the_English'],
            [
              [
                'あまり難しくないです/あまりむずかしくないです/is_not_very_difficult',
                'あまり + 難しくないです says it’s quite manageable.',
              ],
              [
                'とても難しいです/とてもむずかしいです/is_very_difficult',
                'とても難しいです warns that learners will struggle.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The English' : 'The wording'} ${f ? 'is very difficult' : 'isn’t very difficult'}.`,
              f
                ? '困りましたね。/こまりましたね/that’s_tricky 多分、/たぶん/probably 辞書が/じしょが/a_dictionary いりますね。/-/is_needed|That’s a bit tricky. They’ll probably need a dictionary.'
                : 'それは/-/that よかった！/-/great では、/-/well_then おすすめの/-/recommended 本に/ほんに/as_a_book 書きますね！/かきますね/I’ll_write_it|That’s great! Well then, I’ll write it up as a recommended book!',
              f ? 'unimpressed' : 'happy',
              f
                ? 'とても難しいです flags a real hurdle for readers.'
                : 'あまり難しくないです gives the editor confidence to recommend it.',
            ],
          ),
      ]),
      scenario('Team wrap-up', 'Manager', 'boss', 'After a team meeting', 'recall', [
        () =>
          turn(
            'それでは、/-/well_then 今日の/きょうの/today’s 質問の/しつもんの/Q&A 時間は/じかんは/time いかがでしたか？/-/how_was_it 長すぎましたか？/ながすぎましたか/too_long|Well then, how was today’s Q&A time? Was it too long?',
            'Give polite feedback',
            ['質問は/しつもんは/the_questions', '時間は/じかんは/the_time'],
            [
              [
                'あまり長くなかったです/あまりながくなかったです/were_not_very_long',
                'あまり + 長くなかったです reassures your manager politely in the past tense.',
              ],
              [
                'とても長かったです/とてもながかったです/were_very_long',
                'とても長かったです gives blunt past-tense feedback.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The time' : 'The questions'} ${w ? (f ? 'was' : 'wasn’t') : f ? 'were' : 'weren’t'} very long.`,
              f
                ? 'すみません！/-/sorry 来週は/らいしゅうは/next_week もっと/-/more 短く/みじかく/shorter しますね。/-/I’ll_make_it|Sorry! Next week I’ll keep it much shorter.'
                : 'よかったです！/-/great とても/-/very いい/-/good 時間/じかん/session でしたね。/-/was|Great! It was a really good session.',
              f ? 'shocked' : 'happy',
              f
                ? 'とても長かったです tells your manager clearly to tighten the next meeting.'
                : 'あまり長くなかったです reassures your manager politely.',
            ],
          ),
        (h) =>
          turn(
            h?.[0]?.f
              ? 'すみませんでした！/-/apologies 来週の/らいしゅうの/next_week’s 仕事は/しごとは/work どうですか？/-/how_is_it 大変/たいへん/tough ですか？/-/is_it|Apologies for that! How is next week’s work looking? Is it tough?'
              : 'ありがとうございます！/-/thanks 来週の/らいしゅうの/next_week’s 仕事は/しごとは/work どうですか？/-/how_is_it 大変/たいへん/tough ですか？/-/is_it|Thanks! How is next week’s work looking? Is it tough?',
            'Tell your manager how busy you’ll be',
            ['来週は/らいしゅうは/next_week', '月曜日は/げつようびは/Monday'],
            [
              [
                'あまり忙しくないです/あまりいそがしくないです/am_not_very_busy',
                'あまり + 忙しくないです says your schedule has breathing room.',
              ],
              [
                'とても忙しいです/とてもいそがしいです/am_very_busy',
                'とても忙しいです lets your manager know you’re packed.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'On Monday' : 'Next week'}, I’m ${f ? 'very busy' : 'not very busy'}.`,
              f
                ? 'それは/-/that 大変/たいへん/tough ですね！/-/is 今日は/きょうは/today 早く/はやく/early 帰ってくださいね！/かえってくださいね/please_go_home|That sounds tough! Please head home early today!'
                : 'よかったです！/-/great では、/-/well_then 一緒に/いっしょに/together 昼御飯を/ひるごはんを/lunch 食べましょう！/たべましょう/let’s_eat|Great! Well then, let’s have lunch together!',
              f ? 'expectant' : 'happy',
              f
                ? 'とても忙しいです signals a heavy week so your manager tells you to rest up.'
                : 'あまり忙しくないです opens the door to a relaxed lunch.',
            ],
          ),
      ]),
    ],
  ),
};
