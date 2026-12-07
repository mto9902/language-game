import { turn, chooseWord, scenario, lesson, makeUnit } from './lesson_helpers.js';

export const N5_C2_UNITS = [
  makeUnit(
    'n5-u8',
    'N5',
    'いる vs. ある',
    'Say who is home and what is around the neighborhood.',
    'いる vs ある — Animate people & pets vs. inanimate places & things',
    [
      ['いる', 'いる', 'to exist / be (people & animals)'],
      ['ある', 'ある', 'to be / have (places & things)'],
      ['ない', 'ない', 'there isn’t / doesn’t have'],
      ['家', 'いえ', 'house / home'],
      ['部屋', 'へや', 'room'],
      ['公園', 'こうえん', 'park'],
    ],
  ),
  makeUnit(
    'n5-u9',
    'N5',
    'に vs. で',
    'Say where things sit with に and where you act with で.',
    'に vs で — Location of existence (に) vs. location of action (で)',
    [
      ['机', 'つくえ', 'desk'],
      ['椅子', 'いす', 'chair'],
      ['テーブル', 'てーぶる', 'table'],
      ['冷蔵庫', 'れいぞうこ', 'refrigerator'],
      ['座る', 'すわる', 'to sit'],
      ['立つ', 'たつ', 'to stand up'],
    ],
  ),
  makeUnit(
    'n5-u10',
    'N5',
    'へ / から / まで',
    'Talk about stations, routes, and how far places are.',
    'へ vs から vs まで — Direction (へ), start point (から), endpoint (まで)',
    [
      ['駅', 'えき', 'station'],
      ['電車', 'でんしゃ', 'train'],
      ['行く', 'いく', 'to go'],
      ['来る', 'くる', 'to come'],
      ['帰る', 'かえる', 'to go home / return'],
      ['近い', 'ちかい', 'near / close'],
    ],
  ),
  makeUnit(
    'n5-u11',
    'N5',
    'Position words (前・後・中)',
    'Locate keys, bags, and shops with position nouns.',
    'の上・の下・の前・の後ろ・の中・の隣 — Noun + の + position word + に',
    [
      ['上', 'うえ', 'on top / above'],
      ['下', 'した', 'under / below'],
      ['前', 'まえ', 'in front / before'],
      ['後ろ', 'うしろ', 'behind / back'],
      ['中', 'なか', 'inside / middle'],
      ['隣', 'となり', 'next to / next door'],
    ],
  ),
  makeUnit(
    'n5-u12',
    'N5',
    'Frequency adverbs',
    'Share your daily schedule with always, often, and sometimes.',
    'いつも vs よく vs 時々 — Always, often, and sometimes in daily routines',
    [
      ['毎朝', 'まいあさ', 'every morning'],
      ['毎日', 'まいにち', 'every day'],
      ['いつも', 'いつも', 'always / usually'],
      ['よく', 'よく', 'often / frequently'],
      ['時々', 'ときどき', 'sometimes'],
      ['起きる', 'おきる', 'to wake up / get up'],
    ],
  ),
  makeUnit(
    'n5-u13',
    'N5',
    'Time markers',
    'Schedule days off and meetings with days, weeks, and months.',
    '月曜日に vs 今日・来週 — Specific days/dates take に; relative time words do not',
    [
      ['今日', 'きょう', 'today'],
      ['明日', 'あした', 'tomorrow'],
      ['昨日', 'きのう', 'yesterday'],
      ['月曜日', 'げつようび', 'Monday'],
      ['休み', 'やすみ', 'day off / holiday'],
      ['いつ', 'いつ', 'when'],
    ],
  ),
];

export const N5_C2_LESSONS = {
  'n5-u8': lesson(
    'Around the neighborhood',
    'Mika',
    'mika',
    'がいる · がある · がない',
    [
      () =>
        turn(
          'いらっしゃい！/-/welcome ここ/-/here が/-/subj 私/わたし/my の/-/of アパート/あぱーと/apartment だよ。/-/is 大きい/おおきい/big 家/いえ/house じゃない/-/is_not けど、/けど/but どうぞ！/-/come_in|Welcome! This is my apartment. It’s not a big house, but come on in!',
          'Ask if Mika’s pet is home',
          ['猫/ねこ/your_cat', '犬/いぬ/your_dog'],
          [
            [
              'がいますか？/がいますか/is_here',
              'Use いる / います for living beings like people and pets.',
            ],
            [
              'がありますか？/がありますか/is_here_(thing)',
              'ある / あります is for non-living things — using it for a pet makes it sound like a statue!',
            ],
          ],
          (x, w, f) => [
            f ? `Is ${x} (as an object) here?` : `Is ${x} here?`,
            f
              ? 'えっ、/-/whoa 「あります」/あります/for_things じゃなくて/-/not 「います」/います/to_exist_animate だよ！/だよ/you_know ペット/ぺっと/a_pet は/-/topic 「います」/います/to_exist_animate だよ。/だよ/you_know|Whoa, it’s “imasu”, not “arimasu”! Pets take “imasu”!'
              : `うん！/-/yes 部屋/へや/the_room に/-/in ${w ? '犬/いぬ/my_dog' : '猫/ねこ/my_cat'} が/-/subj いるよ。/-/is_here どうぞ！/-/come_on_in|Yes! My ${w ? 'dog' : 'cat'} is right in the room. Come on in!`,
            f ? 'shocked' : 'happy',
            f
              ? 'Pets are living beings, so Mika catches あります right away and switches it to います.'
              : 'います naturally asks if a living pet is home.',
          ],
        ),
      (h) =>
        turn(
          (h[0].f
            ? 'あはは、/-/haha 大丈夫/だいじょうぶ/no_worries だよ！/だよ/it_is '
            : '') +
            'ここ/-/here が/-/subj 台所/だいどころ/the_kitchen だよ。/-/is あの/-/that 部屋/へや/room に/-/in 私/わたし/my の/-/of 本棚/ほんだな/bookshelf も/-/too あるよ。/-/is|Here’s the kitchen. My bookshelf is in that room too.'
              .replace(
                '|Here’s the kitchen.',
                h[0].f ? '|Haha, no worries! Here’s the kitchen.' : '|Here’s the kitchen.',
              ),
          'Comment on something you spot',
          ['テレビ/てれび/a_TV', '時計/とけい/a_clock'],
          [
            [
              'がありますね/がありますね/you_have',
              'Use ある / あります for objects, furniture, and appliances.',
            ],
            [
              'がいますね/がいますね/there_is_(alive)',
              'いる / います is only for living beings — using it for a TV makes it sound alive!',
            ],
          ],
          (x, w, f) => [
            f ? `Oh, there’s a living ${x.replace(/^a /, '')}.` : `Oh, you have ${x}.`,
            f
              ? `あはは！/-/haha ${w ? '時計/とけい/a_clock' : 'テレビ/てれび/a_TV'} は/-/topic 物/もの/a_thing だから/-/because 「あります」/あります/to_have_thing だよ！/だよ/you_know|Haha! ${w ? 'A clock' : 'A TV'} is a thing, so it takes “arimasu”!`
              : 'うん、/-/yes あるよ！/-/I_do でも/-/but 電話/でんわ/a_landline_phone は/-/topic ないよ。/-/there_isn’t|Yes, I do! I don’t have a landline phone, though.',
            f ? 'shocked' : 'happy',
            f
              ? 'Mika laughs because います made an inanimate object sound alive.'
              : 'あります is the natural verb for appliances and everyday things.',
          ],
        ),
      () =>
        turn(
          'ここ/-/here が/-/subj 廊下/ろうか/the_hallway だよ。/-/is あれ、/-/wait 玄関/げんかん/the_entrance に/-/at 誰か/だれか/someone いる？/-/is_there 兄/あに/my_brother か/-/or 友達/ともだち/a_friend かな？/-/I_wonder|Here’s the hallway. Wait — is someone at the entrance? My brother or a friend maybe?',
          'Tell Mika who is at the door',
          ['お兄さん/おにいさん/your_older_brother', '友達/ともだち/a_friend'],
          [
            [
              'がいますよ/がいますよ/is_there',
              'います reports that a person is there. Add よ to share what you spotted.',
            ],
            [
              'はいませんよ/はいませんよ/isn’t_there',
              'いません is the polite negative of いる for people and animals.',
            ],
          ],
          (x, w, f) => [
            f ? `No, ${x} isn’t there.` : `${w ? 'A friend' : 'Your older brother'} is there!`,
            f
              ? 'そうか！/-/I_see 玄関/げんかん/the_entrance に/-/at 誰も/だれも/nobody いないね。/-/is_here 傘/かさ/an_umbrella だけ/-/only あるよ。/-/is_there|Oh good! Nobody’s at the entrance — just an umbrella.'
              : `あっ、/-/oh 本当/ほんとう/true だ！/-/it_is ${w ? '友達/ともだち/our_friend' : '兄/あに/my_brother'} が/-/subj いるね！/-/is_here|Oh, you’re right! ${w ? 'Our friend' : 'My brother'} really is here!`,
            f ? 'expectant' : 'happy',
            f
              ? 'いません reassures Mika nobody is there, contrasting neatly with あります for the umbrella.'
              : 'います confirms a person is right at the door.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜がいます',
          slot: 'Person / Animal',
          attach: '+ がいます',
          feel: 'Says a living person or animal is there.',
          exampleStem: '猫',
          exampleEnd: 'がいますか？',
          exampleEn: 'Is your cat here?',
        },
        {
          label: '〜があります',
          slot: 'Thing / Place',
          attach: '+ があります',
          feel: 'Says an inanimate object or place exists.',
          exampleStem: 'テレビ',
          exampleEnd: 'がありますね',
          exampleEn: 'Oh, you have a TV.',
        },
      ],
      moments: [
        {
          tag: 'PETS & PEOPLE',
          prompt: 'Mika: Welcome to my apartment!',
          stem: '猫',
          end: 'がいますか？',
          caption: 'Living things take いる',
        },
        {
          tag: 'OBJECTS & PLACES',
          prompt: 'Mika: Here’s the kitchen and my room.',
          stem: 'テレビ',
          end: 'がありますね',
          caption: 'Things take ある',
        },
      ],
    },
    [
      scenario('Walk past the park', 'Ken', 'ken', 'Neighborhood park', 'transfer', [
        () =>
          turn(
            'この/-/this 公園、/こうえん/park 庭/にわ/a_garden も/-/both 池/いけ/a_pond も/-/and あるよ！/-/has|This park has both a garden and a pond!',
            'Point out who is by the pond',
            ['子供/こども/kids', '犬/いぬ/dogs'],
            [
              ['がいますね/がいますね/there_are', 'Use います for people and animals in the park.'],
              [
                'がありますね/がありますね/there_are_(things)',
                'あります treats living kids or dogs like park benches!',
              ],
            ],
            (x, w, f) => [
              f ? `There are ${x} (as objects) there.` : `There are ${x} over there.`,
              f
                ? `あれ、/-/wait ${w ? '犬/いぬ/dogs' : '子供/こども/kids'} は/-/topic 「います」/います/to_exist_animate だよ！/-/you_know 池/いけ/the_pond は/-/topic 「あります」/あります/to_have_thing だけどね。/-/though|Wait, ${x} take “imasu”! The pond takes “arimasu”, though.`
                : 'うん！/-/yeah 池/いけ/the_pond の/-/of 近く/ちかく/near に/-/by みんな/-/everyone いるね。/-/are_here|Yeah! Everyone’s hanging out near the pond.',
              f ? 'unimpressed' : 'happy',
              f
                ? 'Ken contrasts living things (います) with the pond (あります).'
                : 'います fits naturally for people and animals at the park.',
            ],
          ),
        () =>
          turn(
            'あっ、/-/oh あの/-/that 建物/たてもの/building の/-/of 門/もん/gate に/-/at 誰か/だれか/someone いる？/-/is_there 先生/せんせい/a_teacher かな？/-/maybe|Oh, is anyone over by that building’s gate? A teacher maybe?',
            'Report whether someone is by the gate',
            ['先生/せんせい/a_teacher', '生徒/せいと/a_student'],
            [
              ['がいますよ/がいますよ/is_there', 'います confirms someone is standing there.'],
              ['はいませんよ/はいませんよ/isn’t_there', 'いません reports that nobody is there.'],
            ],
            (x, w, f) => [
              f ? `No, ${x} isn’t there.` : `Yes, ${x} is right there.`,
              f
                ? '本当/ほんとう/true だ、/-/it_is 誰も/だれも/nobody いないね。/-/is_there 学校/がっこう/the_school の/-/of 門/もん/gate だね。/-/must_be|True, nobody’s there. Must be the school gate.'
                : `ああ、/-/ah あれ/-/that は/-/topic 学校/がっこう/the_school の/-/of 門/もん/gate だよ！/-/is ${w ? '生徒/せいと/a_student' : '先生/せんせい/a_teacher'} が/-/subj いるね。/-/is_there|Ah, that’s the school gate! There’s ${x} right there.`,
              f ? 'expectant' : 'happy',
              f
                ? 'いません tells Ken the gate is quiet.'
                : 'います confirms someone is at the building, helping Ken recognize the school.',
            ],
          ),
      ]),
      scenario('New neighbor’s errands', 'Yuki', 'client', 'Main street', 'transfer', [
        () =>
          turn(
            'あそこに/-/over_there 交番/こうばん/a_police_box が/-/subj ありますね！/-/there_is おまわりさん/-/a_police_officer は/-/topic いますか？/-/is_there|There’s a police box over there! Is a police officer inside?',
            'Check the police box for Yuki',
            ['おまわりさん/おまわりさん/a_police_officer', '警官/けいかん/an_officer'],
            [
              ['がいますよ/がいますよ/is_there', 'People always take います.'],
              [
                'がありますよ/がありますよ/is_there_(thing)',
                'あります is for buildings like the police box, not the officer inside!',
              ],
            ],
            (x, w, f) => [
              f ? `There’s ${x} (as a thing) there.` : `Yes, ${x} is right there.`,
              f
                ? 'あ、/-/oh 交番/こうばん/the_police_box は/-/topic 「あります」/あります/to_have_place ですが、/-/but 人/ひと/a_person は/-/topic 「います」/います/to_exist_animate ですよ！/ですよ/you_know|Oh, the police box takes “arimasu”, but a person takes “imasu”!'
                : 'よかった！/-/good おまわりさん/-/a_police_officer が/-/subj いますね。/-/is_there|Oh good! There really is an officer there.',
              f ? 'unimpressed' : 'happy',
              f
                ? 'Yuki smiles and reminds you that buildings take あります while people take います.'
                : 'います cleanly confirms the officer is on duty.',
            ],
          ),
        chooseWord(
          () =>
            turn(
              'この/-/this 辺/へん/area に/-/around 銀行/ぎんこう/a_bank も/-/both 病院/びょういん/a_hospital も/-/and ありますか？/-/are_there|Are there both a bank and a hospital around here?',
              'Point out a nearby building',
              ['銀行/ぎんこう/a_bank', '病院/びょういん/a_hospital'],
              [
                ['がありますよ/がありますよ/there_is', 'Buildings and facilities take あります.'],
                ['はないですよ/はないですよ/there_isn’t', 'はないです politely says that place isn’t here.'],
              ],
              (x, w, f) => [
                f ? `There isn’t ${x} here.` : `There’s ${x} right here.`,
                f
                  ? `そうですか、/-/I_see ${w ? '病院/びょういん/a_hospital' : '銀行/ぎんこう/a_bank'} は/-/topic ない/-/not_here ですね。/ですね/I_see ありがとう/-/thank_you ございます。/-/very_much|I see, no ${w ? 'hospital' : 'bank'} here. Thank you anyway.`
                  : w
                    ? 'よかった！/-/great 病院/びょういん/a_hospital が/-/subj ありますね。/-/is_here ありがとう/-/thank_you ございます！/-/very_much|Great! There’s a hospital right here. Thank you so much!'
                    : 'わあ、/-/nice 銀行/ぎんこう/a_bank が/-/subj ありますね！/-/is_here ありがとう/-/thank_you ございます！/-/very_much|Oh nice, there’s a bank right here! Thank you so much!',
                f ? 'expectant' : 'happy',
                f
                  ? 'ないです tells Yuki that building isn’t nearby.'
                  : 'Places and buildings take あります because they are inanimate.',
              ],
            ),
          'Which building do you point out?',
        ),
      ]),
      scenario('Campus info desk', 'Info Clerk', 'clerk', 'University campus', 'recall', [
        () =>
          turn(
            'ようこそ！/-/welcome この/-/this 大学/だいがく/university の/-/of 建物/たてもの/building に/-/in 図書館/としょかん/a_library と/-/and 食堂/しょくどう/a_cafeteria が/-/subj ありますよ。/-/there_are|Welcome! This university building has both a library and a cafeteria.',
            'Ask whether students are inside',
            ['学生/がくせい/students', '留学生/りゅうがくせい/exchange_students'],
            [
              ['がいますか？/がいますか/are_there', 'Use います when asking about people like students.'],
              ['がありますか？/がありますか/are_there_(things)', 'あります is for rooms and facilities, not people.'],
            ],
            (x, w, f) => [
              f ? `Are there ${x} (as objects) there?` : `Are there ${x} there?`,
              f
                ? 'あ、/-/oh 人/ひと/people は/-/topic 「います」/います/to_exist_animate ですよ。/ですよ/you_know 図書館/としょかん/the_library に/-/in たくさん/-/lots_of いますよ。/-/are_there|Oh, people take “imasu”! There are lots of them in the library.'
                : 'はい、/-/yes 図書館/としょかん/the_library に/-/in たくさん/-/lots_of いますよ。/-/are_there|Yes, there are lots of them in the library.',
              f ? 'unimpressed' : 'happy',
              f
                ? 'The clerk gently switches あります back to います for people.'
                : 'います properly asks whether people are in the building.',
            ],
          ),
        () =>
          turn(
            'ほかに/-/else 何か/なにか/any 質問/しつもん/questions は/-/topic ありますか？/-/do_you_have|Do you have any other questions?',
            'Ask if there is a place to eat',
            ['レストラン/れすとらん/a_restaurant', '喫茶店/きっさてん/a_cafe'],
            [
              ['がありますか？/がありますか/is_there', 'Restaurants and cafés are places, so they take あります.'],
              ['がいますか？/がいますか/is_there_(alive)', 'います is for living beings — not restaurants!'],
            ],
            (x, w, f) => [
              f ? `Is there a living ${x.replace(/^a /, '')}?` : `Is there ${x} here?`,
              f
                ? `えっ、/-/whoa ${w ? '喫茶店/きっさてん/a_cafe' : 'レストラン/れすとらん/a_restaurant'} は/-/topic 建物/たてもの/a_building ですから/-/because 「あります」/あります/to_have_place ですよ！/ですよ/you_know|Whoa, ${x} is a building, so it takes “arimasu”!`
                : w
                  ? 'はい！/-/yes 喫茶店/きっさてん/the_cafe は/-/topic あそこに/-/over_there ありますよ。/-/is|Yes! The café is right over there.'
                  : 'レストラン/れすとらん/a_restaurant は/-/topic ない/-/there_isn’t ですが、/ですが/but 食堂/しょくどう/a_cafeteria が/-/subj ありますよ！/-/we_have|We don’t have a restaurant, but we do have a cafeteria!',
              f ? 'shocked' : 'happy',
              f
                ? 'Using います for a place surprises the clerk.'
                : 'あります naturally asks whether a restaurant or cafeteria is in the building.',
            ],
          ),
      ]),
      scenario('Shopping street chat', 'Hana', 'client', 'Local shopping street', 'recall', [
        () =>
          turn(
            'すみません！/-/excuse_me この/-/this 辺/へん/area に/-/around 八百屋/やおや/a_greengrocer は/-/topic ありますか？/-/is_there|Excuse me! Is there a greengrocer around here?',
            'Tell Hana about the greengrocer',
            ['八百屋/やおや/a_greengrocer', '本屋/ほんや/a_bookstore'],
            [
              ['がありますよ/がありますよ/there_is', 'Shops (〜屋) are places, so they take あります.'],
              ['がいますよ/がいますよ/there_is_(alive)', 'います is for living beings, not shops!'],
            ],
            (x, w, f) => [
              f ? `There’s a living ${x.replace(/^a /, '')} here.` : `There’s ${x} right here.`,
              f
                ? `えっ、/-/wait 建物/たてもの/a_shop は/-/topic 「あります」/あります/to_have_place ですよ！/ですよ/you_know ${w ? '本屋/ほんや/the_bookstore' : '八百屋/やおや/the_greengrocer'} の/-/of 人/ひと/staff は/-/topic 「います」/います/to_exist_animate ですが。/-/though|Wait, a shop itself takes “arimasu”! The person inside takes “imasu”, though.`
                : `わあ、/-/oh_nice よかった！/-/great あそこに/-/over_there ${w ? '本屋/ほんや/a_bookstore' : '八百屋/やおや/a_greengrocer'} が/-/subj ありますね。/-/there_is|Oh nice, great! There’s ${x} right over there.`,
              f ? 'shocked' : 'happy',
              f
                ? 'Hana grins and separates the shop building (あります) from the people working inside (います).'
                : 'Shops (〜屋) are places, so あります is the natural choice.',
            ],
          ),
        () =>
          turn(
            'あ、/-/oh この/-/this 辺/へん/area に/-/around 本屋/ほんや/a_bookstore も/-/too ありますか？/-/is_there|Oh, is there a bookstore around here too?',
            'Answer whether there is a bookstore',
            ['本屋/ほんや/a_bookstore', '八百屋/やおや/a_greengrocer'],
            [
              ['がありますよ/がありますよ/there_is', 'あります confirms the shop is right here.'],
              ['はないですよ/はないですよ/there_isn’t', 'ないです politely says there isn’t one here.'],
            ],
            (x, w, f) => [
              f ? `There isn’t ${x} here.` : `Yes, there’s ${x} right here.`,
              f
                ? 'そうですか、/-/I_see わかりました。/-/understood ありがとう/-/thank_you ございます！/-/very_much|I see, got it. Thank you so much!'
                : 'あ、/-/oh 本当/ほんとう/really です/です/is ね！/-/right ありがとう/-/thank_you ございます！/-/very_much|Oh, there it is! Thank you so much!',
              f ? 'expectant' : 'happy',
              f
                ? 'ないです gives a clear, polite negative for places and things.'
                : 'あります confirms the bookstore is right nearby.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u9': lesson(
    'Around the house',
    'Mika',
    'mika',
    'にある · に座る · でする',
    [
      () =>
        turn(
          'あれ、/-/huh 私/わたし/my の/-/of 花瓶、/かびん/flower_vase どこ/-/where に/-/at ある/-/is かな？/-/I_wonder|Huh, I wonder where my flower vase is?',
          'Tell Mika where the vase is',
          ['机/つくえ/the_desk', 'テーブル/てーぶる/the_table'],
          [
            ['にありますよ/にありますよ/is_on', 'Use に with あります to mark where something sits.'],
            [
              'でありますよ/でありますよ/exists_at_(action)',
              'で marks where an action happens — where a thing sits takes に!',
            ],
          ],
          (x, w, f) => [
            f ? `It’s at (action) ${x}.` : `It’s on ${x}.`,
            f
              ? `あ、/-/oh 「あります」/あります/to_be の/-/of 所/ところ/place は/-/topic 「に」/に/ni だよ！/だよ/you_know ${w ? 'テーブル/てーぶる/the_table' : '机/つくえ/the_desk'} に/-/on あるね。/-/it_is|Oh, where something sits (“arimasu”) takes “ni”! There it is on ${x}.`
              : `あっ、/-/oh ${w ? 'テーブル/てーぶる/the_table' : '机/つくえ/the_desk'} に/-/on あるね！/-/it_is ありがとう！/-/thanks|Oh, it’s right on ${x}! Thanks!`,
            f ? 'unimpressed' : 'happy',
            f
              ? 'Existence verbs like あります pair with に, not で.'
              : 'に marks the resting spot of the vase.',
          ],
        ),
      () =>
        turn(
          'じゃあ、/-/alright これから/-/now 仕事/しごと/work だね！/-/time いつも/-/usually 家/いえ/home の/-/of どこ/-/where で/-/at 仕事/しごと/work を/-/obj するの？/-/do|Alright, time to get some work done! Where in your house do you usually work?',
          'Say where you do your work',
          ['テーブル/てーぶる/the_table', '机/つくえ/my_desk'],
          [
            ['で仕事をします/でしごとをします/work_at', 'Use で to mark the place where you do an activity.'],
            [
              'に仕事をします/にしごとをします/work_into',
              'に marks where something sits, not where an action takes place!',
            ],
          ],
          (x, w, f) => [
            f ? `I work into ${x}.` : `I work at ${x}.`,
            f
              ? `えっ、/-/wait 仕事/しごと/work を/-/obj する/-/do 所/ところ/place は/-/topic 「で」/で/de だよ！/だよ/you_know ${w ? '机/つくえ/the_desk' : 'テーブル/てーぶる/the_table'} で/-/at するね。/-/you_do|Wait, the place where you do an action takes “de”! You work at ${x}.`
              : `いいね！/-/nice 私/わたし/I も/-/also ${w ? '机/つくえ/my_desk' : 'テーブル/てーぶる/the_table'} で/-/at 仕事/しごと/work を/-/obj するよ。/-/do|Nice! I work at ${w ? 'my desk' : 'the table'} too.`,
            f ? 'shocked' : 'happy',
            f
              ? 'Mika corrects に to で because working is an active verb.'
              : 'で marks the workspace where you carry out the action.',
          ],
        ),
      () =>
        turn(
          'さあ、/-/come_on どうぞ！/-/go_ahead あそこに/-/over_there 椅子/いす/a_chair と/-/and ベッド/べっど/a_bed が/-/subj あるよ。/-/there_are どこ/-/where に/-/on 座る？/すわる/will_you_sit|Come on, have a seat! There’s a chair and a bed over there. Where do you want to sit?',
          'Tell Mika where you’ll sit',
          ['椅子/いす/the_chair', 'ベッド/べっど/the_bed'],
          [
            ['に座ります/にすわります/will_sit_on', '座る lands you in a spot, so it takes に.'],
            [
              'で立ちます/でたちます/will_stand_on',
              'Using で + 立ちます makes it sound like you’re going to stand on top of the furniture!',
            ],
          ],
          (x, w, f) => [
            f ? `I’ll stand on ${x}.` : `I’ll sit on ${x}.`,
            f
              ? `ええっ、/-/wait ${w ? 'ベッド/べっど/the_bed' : '椅子/いす/the_chair'} で/-/on 立つの？！/たつの/stand ここ/-/this は/-/topic 部屋/へや/a_room だよ！/だよ/you_know|Wait, you’re going to stand ON ${x}?! This is my room!`
              : `うん、/-/sure どうぞ！/-/go_ahead ${w ? 'ベッド/べっど/the_bed' : '椅子/いす/the_chair'} に/-/on どうぞ！/-/make_yourself_at_home|Sure, go right ahead! Make yourself comfortable on ${x}!`,
            f ? 'shocked' : 'happy',
            f
              ? 'Mika gasps at the thought of you standing on her furniture.'
              : 'に座ります smoothly tells Mika where you’re taking a seat.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜にあります',
          slot: 'Place',
          attach: '+ にあります',
          feel: 'Marks where something sits or exists.',
          exampleStem: '机',
          exampleEnd: 'にありますよ',
          exampleEn: 'It’s on the desk.',
        },
        {
          label: '〜で仕事をします',
          slot: 'Place',
          attach: '+ で + Action',
          feel: 'Marks where an action happens.',
          exampleStem: 'テーブル',
          exampleEnd: 'で仕事をします',
          exampleEn: 'I work at the table.',
        },
      ],
      moments: [
        {
          tag: 'WHERE IT SITS',
          prompt: 'Mika: Where is my flower vase?',
          stem: '机',
          end: 'にありますよ',
          caption: 'Location of being → に',
        },
        {
          tag: 'WHERE YOU ACT',
          prompt: 'Mika: Where do you work at home?',
          stem: 'テーブル',
          end: 'で仕事をします',
          caption: 'Location of action → で',
        },
      ],
    },
    [
      scenario('Unpacking the sharehouse', 'Ken', 'ken', 'New sharehouse kitchen', 'transfer', [
        () =>
          turn(
            'おお、/-/oh_nice ここに/-/right_here 冷蔵庫/れいぞうこ/the_fridge が/-/subj あるね！/-/is コップ/こっぷ/the_glasses と/-/and カップ/かっぷ/the_cups は/-/topic どこ/-/where に/-/at ある？/-/are|Oh nice, the fridge is right here! Where are the glasses and cups?',
            'Tell Ken where the cups are',
            ['台所/だいどころ/the_kitchen', '箱/はこ/the_box'],
            [
              ['にありますよ/にありますよ/are_in', 'Use に with あります for where objects are.'],
              ['でありますよ/でありますよ/are_at_(action)', 'で marks actions — where things sit takes に!'],
            ],
            (x, w, f) => [
              f ? `They’re at (action) ${x}.` : `They’re in ${x}.`,
              f
                ? `あ、/-/oh ある/-/existing 所/ところ/place は/-/topic 「に」/に/ni だよ！/-/you_know ${w ? '箱/はこ/the_box' : '台所/だいどころ/the_kitchen'} に/-/in あるね。/-/they_are|Oh, where something sits takes “ni”! They’re in ${x}.`
                : 'よかった！/-/awesome コップ/こっぷ/glasses も/-/both カップ/かっぷ/cups も/-/and あるね。/-/are_here|Awesome! Both the glasses and cups are right there.',
              f ? 'unimpressed' : 'happy',
              f
                ? 'Ken catches で and points out that あります takes に.'
                : 'にあります locates the glasses and cups cleanly.',
            ],
          ),
        () =>
          turn(
            'じゃあ、/-/then お皿/おさら/the_plates と/-/and 茶碗/ちゃわん/the_rice_bowls は/-/topic どこ/-/where に/-/at ある？/-/are|Okay, then where are the plates and rice bowls?',
            'Say whether they are on the table',
            ['テーブル/てーぶる/the_table', '台所/だいどころ/the_kitchen'],
            [
              ['にありますよ/にありますよ/are_on', 'に marks where the dishes are resting.'],
              ['にはないですよ/にはないですよ/aren’t_on', 'にはないです politely says they aren’t there.'],
            ],
            (x, w, f) => [
              f ? `They aren’t ${w ? 'in' : 'on'} ${x}.` : `They’re ${w ? 'in' : 'on'} ${x}.`,
              f
                ? '本当/ほんとう/true だ、/-/it_is ないね。/-/not_there あっ、/-/oh 箱/はこ/the_box に/-/in あるよ！/-/they_are|True, they’re not there. Oh — they’re in the box!'
                : 'あっ、/-/oh 本当/ほんとう/really だ！/-/it_is お皿/おさら/plates と/-/and 茶碗/ちゃわん/rice_bowls も/-/too あるね！/-/are_here|Oh, right there! We’ve got the plates and rice bowls too!',
              f ? 'expectant' : 'happy',
              f
                ? 'にはないです lets Ken check the moving box instead.'
                : 'にあります tells Ken the dishes are already unpacked.',
            ],
          ),
      ]),
      scenario('Setting the dinner table', 'Mika', 'mika', 'Dining room', 'transfer', [
        () =>
          turn(
            'テーブル/てーぶる/the_table に/-/on お皿/おさら/the_plates が/-/subj あるね。/-/are スプーン/すぷーん/the_spoons と/-/and フォーク/ふぉーく/the_forks と/-/and ナイフ/ないふ/the_knives は/-/topic どこ/-/where に/-/at ある？/-/are|The plates are on the table. Where are the spoons, forks, and knives?',
            'Tell Mika where the cutlery is',
            ['台所/だいどころ/the_kitchen', 'テーブル/てーぶる/the_table'],
            [
              ['にありますよ/にありますよ/are_in', 'Use に with あります for where objects are placed.'],
              ['でありますよ/でありますよ/are_at_(action)', 'で marks an activity, not where objects sit.'],
            ],
            (x, w, f) => [
              f ? `They’re at (action) ${x}.` : `They’re ${w ? 'on' : 'in'} ${x}.`,
              f
                ? `あ、/-/oh 物/もの/things が/-/subj ある/-/sit 所/ところ/place は/-/topic 「に」/に/ni だよ！/だよ/you_know ${w ? 'テーブル/てーぶる/the_table' : '台所/だいどころ/the_kitchen'} に/-/in あるね。/-/they_are|Oh, where things sit takes “ni”! Right there ${w ? 'on' : 'in'} ${x}.`
                : 'ありがとう！/-/thanks スプーン/すぷーん/spoons も/-/and フォーク/ふぉーく/forks も/-/and ナイフ/ないふ/knives も/-/too あるね。/-/we_have|Thanks! We have the spoons, forks, and knives all ready.',
              f ? 'unimpressed' : 'happy',
              f
                ? 'Static location with あります always uses に.'
                : 'にあります points Mika straight to the cutlery.',
            ],
          ),
        () =>
          turn(
            'よし！/-/all_set どの/-/which 椅子/いす/chair に/-/in 座る？/すわる/will_you_sit|All set! Which chair do you want to sit in?',
            'Pick your seat at the table',
            ['この椅子/このいす/this_chair', 'あの椅子/あのいす/that_chair'],
            [
              ['に座ります/にすわります/will_sit_in', '座る marks the seat you land on with に.'],
              ['で座ります/ですわります/will_sit_at', '座る takes に for the chair itself, not で!'],
            ],
            (x, w, f) => [
              f ? `I’ll sit at ${x}.` : `I’ll sit in ${x}.`,
              f
                ? 'あ、/-/oh 椅子/いす/a_chair は/-/topic 「に座ります」/にすわります/sit_on だよ！/だよ/you_know どうぞ！/-/go_ahead|Oh, for a chair it’s “ni suwarimasu”! Go right ahead!'
                : `いいね！/-/great どうぞ！/-/go_ahead 私/わたし/I は/-/topic ${w ? 'この/この/this' : 'あの/あの/that'} 椅子/いす/chair に/-/in 座るね。/すわるね/will_sit|Great! Go right ahead! I’ll sit in ${w ? 'this' : 'that'} chair.`,
              f ? 'unimpressed' : 'happy',
              f
                ? 'Mika gently fixes で座ります to に座ります.'
                : 'に座ります naturally picks your chair at the table.',
            ],
          ),
      ]),
      scenario('Homestay house tour', 'Mrs. Sato', 'client', 'Homestay hallway', 'recall', [
        () =>
          turn(
            'お風呂/おふろ/the_bath と/-/and トイレ/といれ/the_bathroom は/-/topic この/-/this 辺/へん/area に/-/in ありますよ。/-/are あれ、/-/oh 石鹸/せっけん/soap は/-/topic どこ/-/where に/-/at ありますか？/-/is|The bath and bathroom are right in this area. Oh, where is the soap?',
            'Tell Mrs. Sato where the soap is',
            ['お風呂/おふろ/the_bath', 'トイレ/といれ/the_bathroom'],
            [
              ['にありますよ/にありますよ/is_in', 'Use に for where the soap is sitting.'],
              ['でありますよ/でありますよ/is_at_(action)', 'で marks an action, not where soap sits.'],
            ],
            (x, w, f) => [
              f ? `It’s at (action) ${x}.` : `It’s in ${x}.`,
              f
                ? `あ、/-/oh 「あります」/あります/to_be は/-/topic 「に」/に/ni ですよ！/ですよ/you_know ${w ? 'トイレ/といれ/the_bathroom' : 'お風呂/おふろ/the_bath'} に/-/in ありますね。/-/it_is|Oh, “arimasu” takes “ni”! There it is in ${x}.`
                : `よかった！/-/good 石鹸/せっけん/soap が/-/subj ${w ? 'トイレ/といれ/the_bathroom' : 'お風呂/おふろ/the_bath'} に/-/in ありますね。/-/is|Oh good! There’s soap right in ${x}.`,
              f ? 'unimpressed' : 'happy',
              f
                ? 'Mrs. Sato gently reminds you that existence uses に.'
                : 'にあります confirms the soap is right where it should be.',
            ],
          ),
        () =>
          turn(
            'こちら/-/this_way が/-/subj れんさん/-/Ren の/-/of お部屋/おへや/room です。/です/is 机/つくえ/a_desk と/-/and テーブル/てーぶる/a_table が/-/subj ありますよ。/-/there_are どこ/-/where で/-/at 仕事/しごと/work を/-/obj しますか？/-/will_you_do|This way is your room, Ren. There’s a desk and a table. Where will you do your work?',
            'Say where you’ll work',
            ['この机/このつくえ/this_desk', 'あのテーブル/あのてーぶる/that_table'],
            [
              ['で仕事をします/でしごとをします/will_work_at', 'Activities like working take で.'],
              ['に仕事をします/にしごとをします/will_work_into', 'に is for existence, not for where you work.'],
            ],
            (x, w, f) => [
              f ? `I’ll work into ${x}.` : `I’ll work at ${x}.`,
              f
                ? 'あ、/-/oh 仕事/しごと/work を/-/obj する/-/do 所/ところ/place は/-/topic 「で」/で/de ですよ！/ですよ/you_know どうぞ！/-/make_yourself_at_home|Oh, the place where you work takes “de”! Make yourself at home!'
                : 'いいですね！/-/sounds_great どうぞ！/-/make_yourself_at_home|Sounds great! Make yourself at home!',
              f ? 'unimpressed' : 'happy',
              f
                ? 'Activities require で even right after talking about furniture with に.'
                : 'で仕事をします smoothly tells your host where you’ll set up.',
            ],
          ),
      ]),
      scenario('Office lounge break', 'Colleague', 'boss', 'Office lounge', 'recall', [
        () =>
          turn(
            'ようこそ！/-/welcome お手洗い/おてあらい/the_restroom は/-/topic あそこに/-/over_there ありますよ。/-/is 会社/かいしゃ/the_company では/-/at どこ/-/where で/-/in 働きますか？/はたらきますか/do_you_work|Welcome! The restroom is right over there. Where in the company do you work?',
            'Say where you work',
            ['この部屋/このへや/this_room', 'あの建物/あのたてもの/that_building'],
            [
              ['で働きます/ではたらきます/work_in', 'Use で for the place where you carry out an action like working.'],
              ['に働きます/にはたらきます/work_into', 'Working is an action, so it takes で instead of に!'],
            ],
            (x, w, f) => [
              f ? `I work into ${x}.` : `I work in ${x}.`,
              f
                ? `あ、/-/oh 働く/はたらく/work 所/ところ/place は/-/topic 「で」/で/de ですよ！/ですよ/you_know 同じ/おなじ/the_same ${w ? '建物/たてもの/building' : '部屋/へや/room'} ですね。/ですね/isn’t_it|Oh, the place you work takes “de”! Same ${w ? 'building' : 'room'} as me.`
                : w
                  ? 'あ、/-/oh 同じ/おなじ/the_same 建物/たてもの/building ですね！/ですね/is 私/わたし/I も/-/also あそこ/-/over_there で/-/in 働きますよ。/はたらきますよ/work|Oh, same building! I work over there too.'
                  : 'あ、/-/oh 同じ/おなじ/the_same 所/ところ/place ですね！/ですね/is 私/わたし/I も/-/also ここ/-/here で/-/in 働きますよ。/はたらきますよ/work|Oh, same place! I work right here too.',
              f ? 'unimpressed' : 'happy',
              f
                ? 'Your colleague points out that 働く is an action verb and needs で.'
                : 'で働きます cleanly names your workplace.',
            ],
          ),
        () =>
          turn(
            'あ、/-/oh そこに/-/right_there 椅子/いす/a_chair が/-/subj ありますよ。/-/there_is 座りますか？/すわりますか/would_you_like_to_sit|Oh, there’s a chair right there. Would you like to sit down?',
            'Say whether you’ll sit or stand',
            ['椅子/いす/the_chair', 'ここ/ここ/here'],
            [
              ['に座ります/にすわります/will_sit', '座る marks the spot you sit in with に.'],
              [
                'に立ちます/にたちます/will_stand',
                '立つ marks where you stand with に — hilarious if you pair it with 椅子!',
              ],
            ],
            (x, w, f) => [
              f ? `I’ll stand ${w ? '' : 'on '}${x}.` : `I’ll sit ${w ? '' : 'in '}${x}.`,
              f
                ? w
                  ? 'そうですか！/-/alright じゃあ/-/then 私/わたし/I も/-/also ここ/-/here に/-/at 立ちますね。/たちますね/will_stand|Oh, alright! Then I’ll stand right here too.'
                  : 'ええっ、/-/wait 椅子/いす/the_chair に/-/on 立ちますか？！/たちますか/stand 椅子/いす/a_chair は/-/topic 座る/すわる/sitting 所/ところ/place ですよ！/ですよ/you_know|Wait, you’re going to stand ON the chair?! A chair is for sitting!'
                : 'どうぞ！/-/go_ahead テーブル/てーぶる/the_table の/-/of 椅子/いす/chair に/-/in どうぞ！/-/have_a_seat|Go right ahead! Have a seat by the table!',
              f ? (w ? 'expectant' : 'shocked') : 'happy',
              f
                ? w
                  ? 'ここに立ちます politely says you prefer to stay standing.'
                  : 'Standing ON an office chair definitely earns a double-take!'
                : 'に座ります naturally accepts the seat.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u10': lesson(
    'Across town by train',
    'Mika',
    'mika',
    'へ行く · から〜まで · に乗る',
    [
      () =>
        turn(
          'あっ、/-/oh れんさん！/-/Ren どこ/-/where へ/-/to 行くの？/いくの/are_you_going|Oh, hey Ren! Where are you heading?',
          'Say where you’re going',
          ['駅/えき/the_station', '公園/こうえん/the_park'],
          [
            ['へ行きます/へいきます/am_going_to', 'Use へ to point toward your destination. Read particle へ as “e”.'],
            [
              'から来ます/からきます/come_from',
              'から means “from” — saying you come from there doesn’t answer where you’re going!',
            ],
          ],
          (x, w, f) => [
            f ? `I come from ${x}.` : `I’m going to ${x}.`,
            f
              ? 'えっ、/-/wait 「から来ます」/からきます/come_from じゃなくて、/-/not 行く/いく/going 所/ところ/place は/-/topic 「へ行きます」/へいきます/go_to だよ！/だよ/you_know|Wait, not “kara kimasu” — your destination takes “e ikimasu”!'
              : `いいね！/-/nice 私/わたし/I も/-/also ${w ? '公園/こうえん/the_park' : '駅/えき/the_station'} へ/-/to 行くよ。/いくよ/am_going|Nice! I’m heading to ${x} too.`,
            f ? 'shocked' : 'happy',
            f
              ? 'から marks an origin, whereas へ points toward your destination.'
              : 'へ行きます tells Mika where you’re headed.',
          ],
        ),
      (h) =>
        turn(
          (h[0].w
            ? '公園/こうえん/the_park の/-/of 近く/ちかく/near に/-/at 駅/えき/a_station が/-/subj あるね！/-/is '
            : '') +
            '私/わたし/I は/-/topic ここ/-/here から/-/from 電車/でんしゃ/the_train に/-/on 乗るよ。/のるよ/get_on どこ/-/where まで/-/as_far_as 乗るの？/のるの/ride|' +
            (h[0].w ? 'There’s a station near the park too! ' : '') +
            'I’m getting on the train from here. How far are you riding?',
          'Say which stop you’re riding to',
          ['大学/だいがく/the_university', '会社/かいしゃ/my_company'],
          [
            ['まで乗ります/までのります/am_riding_to', 'まで marks your endpoint — where you ride up to.'],
            ['から乗ります/からのります/am_boarding_from', 'から marks where you get on, not your stop!'],
          ],
          (x, w, f) => [
            f ? `I’m getting on from ${x}.` : `I’m riding up to ${x}.`,
            f
              ? 'えっ、/-/wait ここ/-/here から/-/from 乗るよ！/のるよ/we_board 降りる/おりる/get_off 所/ところ/stop は/-/topic 「まで」/まで/until だよ。/だよ/you_know|Wait, we’re boarding from *here*! Your stop takes “made”!'
              : `あ、/-/oh 同じ/おなじ/the_same だね！/-/is 私/わたし/I も/-/also ${w ? '会社/かいしゃ/the_office の/-/of 近く/ちかく/near' : '大学/だいがく/the_university'} で/-/at 降りるよ。/おりるよ/get_off|Oh, same! I’m getting off ${w ? 'near the office' : 'at the university'} too.`,
            f ? 'unimpressed' : 'happy',
            f
              ? 'から points to the starting station instead of the destination stop.'
              : 'まで乗ります cleanly marks how far you’re riding.',
          ],
        ),
      (h) =>
        turn(
          `切符/きっぷ/your_ticket も/-/too あるね！/-/you_have ${h[1].w ? '会社/かいしゃ/the_office' : '大学/だいがく/campus'} から/-/from 電車/でんしゃ/train で/-/by うち/-/home へ/-/to 帰るの？/かえるの/go_home|Got your ticket too! Do you head home from ${h[1].w ? 'work' : 'campus'} by train?`,
          'Tell Mika how you go home',
          ['電車/でんしゃ/the_train', 'バス/ばす/the_bus'],
          [
            ['で帰ります/でかえります/go_home_by', 'Use で + 帰ります for the transport that takes you home.'],
            [
              'へ帰ります/へかえります/go_home_to',
              'へ marks a destination — 電車へ帰ります sounds like you live inside the train!',
            ],
          ],
          (x, w, f) => [
            f ? `I go home to ${x}.` : `I go home by ${w ? 'bus' : 'train'}.`,
            f
              ? `あはは！/-/haha ${w ? 'バス/ばす/the_bus' : '電車/でんしゃ/the_train'} が/-/subj うち/-/home じゃない/-/isn’t よ！/-/you_know 乗る/のる/ride 物/もの/transport は/-/topic 「で帰ります」/でかえります/go_home_by だよ。/だよ/you_know|Haha! You don’t live inside ${x}! Transport takes “de kaerimasu”!`
              : 'いいね！/-/nice じゃあ/-/then また/-/again 駅/えき/the_station でね！/-/at|Nice! See you at the station then!',
            f ? 'shocked' : 'happy',
            f
              ? 'Mika cracks up because へ turned your train or bus into your home!'
              : 'で帰ります naturally names how you get back home.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜へ行きます',
          slot: 'Destination',
          attach: '+ へ行きます',
          feel: 'Points toward the place you are heading.',
          exampleStem: '駅',
          exampleEnd: 'へ行きます',
          exampleEn: 'I’m going to the station.',
        },
        {
          label: '〜まで乗ります',
          slot: 'Endpoint',
          attach: '+ まで乗ります',
          feel: 'Sets the stop or point you travel up to.',
          exampleStem: '大学',
          exampleEnd: 'まで乗ります',
          exampleEn: 'I’m riding up to the university.',
        },
      ],
      moments: [
        {
          tag: 'HEADING OUT',
          prompt: 'Mika: Where are you heading?',
          stem: '駅',
          end: 'へ行きます',
          caption: 'Destination → へ',
        },
        {
          tag: 'ENDPOINT',
          prompt: 'Mika: How far are you riding?',
          stem: '大学',
          end: 'まで乗ります',
          caption: 'Up to → まで',
        },
      ],
    },
    [
      scenario('Ticket gate directions', 'Station Staff', 'clerk', 'Station ticket gate', 'transfer', [
        () =>
          turn(
            'こんにちは！/-/hello こちら/-/this_side は/-/topic 入口/いりぐち/the_entrance ですよ。/ですよ/is 出口/でぐち/the_exit へ/-/to 行きますか？/いきますか/are_you_heading|Hello! This side is the entrance. Are you heading to the exit?',
            'Confirm where you’re heading',
            ['出口/でぐち/the_exit', 'トイレ/といれ/the_restroom'],
            [
              ['へ行きます/へいきます/am_heading_to', 'Use へ to confirm your destination.'],
              ['から来ます/からきます/come_from', 'から means “from”, not “to”!'],
            ],
            (x, w, f) => [
              f ? `I come from ${x}.` : `I’m heading to ${x}.`,
              f
                ? 'あ、/-/oh 「へ行きます」/へいきます/heading_to ですね！/ですね/you_mean 出口/でぐち/the_exit は/-/topic すぐ/-/right そこ、/-/there 近い/ちかい/close ですよ。/ですよ/it_is|Oh, you mean “e ikimasu”! The exit is right over there — very close.'
                : `${w ? 'トイレ/といれ/the_restroom' : '出口/でぐち/the_exit'} ですね！/ですね/got_it すぐ/-/right そこ/-/there です。/です/is 近い/ちかい/close ですよ。/ですよ/it_is|${w ? 'The restroom' : 'The exit'}, got it! It’s right over there — super close.`,
              f ? 'unimpressed' : 'happy',
              f
                ? 'The staff member switches から back to へ and points you to the exit.'
                : 'へ行きます points you straight toward the exit.',
            ],
          ),
        () =>
          turn(
            '駅/えき/the_station の/-/of 近く/ちかく/near に/-/at 公園/こうえん/a_park が/-/subj ありますよ。/-/is 病院/びょういん/the_hospital は/-/topic ちょっと/-/a_bit 遠い/とおい/far です。/です/is どこ/-/where まで/-/as_far_as 行きますか？/いきますか/are_you_going|There’s a park near the station. The hospital is a bit far. Where are you going?',
            'Name your destination',
            ['公園/こうえん/the_park', '病院/びょういん/the_hospital'],
            [
              ['まで行きます/までいきます/am_going_to', 'まで sets the endpoint of your trip.'],
              ['から行きます/からいきます/am_going_from', 'から names your starting point instead of your destination!'],
            ],
            (x, w, f) => [
              f ? `I’m going from ${x}.` : `I’m going to ${x}.`,
              f
                ? 'えっ、/-/wait ここ/-/here から/-/from ですよ！/ですよ/you_start 行く/いく/going 所/ところ/place は/-/topic 「まで」/まで/until ですね。/ですね/is|Wait, you’re starting from *here*! Your destination takes “made”!'
                : w
                  ? '病院/びょういん/the_hospital まで/-/to ですね！/ですね/got_it ちょっと/-/a_bit 遠い/とおい/far です。/です/is バス/ばす/the_bus が/-/subj いい/-/good ですよ！/ですよ/you_know|To the hospital! It’s a bit far, so the bus is your best bet!'
                  : '公園/こうえん/the_park まで/-/to ですね！/ですね/got_it 入口/いりぐち/the_entrance は/-/topic あそこ/-/over_there です。/です/is 近い/ちかい/close ですよ！/ですよ/it_is|To the park! The entrance is right over there — nice and close!',
              f ? 'unimpressed' : 'happy',
              f
                ? 'から says where you start from; まで says where you’re going up to.'
                : 'まで行きます lets the staff give you the right route tip.',
            ],
          ),
      ]),
      scenario('Walking to the bookstore', 'Mika', 'mika', 'Riverfront road', 'transfer', [
        () =>
          turn(
            'この/-/this 道/みち/road を/-/along まっすぐ/-/straight 行く？/いく/do_we_go まがる？/-/or_turn|Do we go straight along this road, or turn?',
            'Tell Mika how far to walk straight',
            ['あの橋/あのはし/that_bridge', 'あの交番/あのこうばん/that_police_box'],
            [
              ['まで行きます/までいきます/go_up_to', 'まで tells Mika how far to keep going straight.'],
              [
                'からまがります/からまがります/turn_from',
                'からまがります jumps straight to turning instead of saying to walk up to the landmark first.',
              ],
            ],
            (x, w, f) => [
              f ? `We turn from ${x}.` : `We go straight up to ${x}.`,
              f
                ? `あれ、/-/oh まず/-/first そこ/-/there まで/-/up_to まっすぐ/-/straight だね！/-/we_go そこ/-/there から/-/from まがるね。/-/we_turn|Oh, so we go straight up to there first, and turn from there!`
                : `わかった！/-/got_it まっすぐ/-/straight ${w ? 'あの/-/that 交番/こうばん/police_box' : 'あの/-/that 橋/はし/bridge'} まで/-/up_to 行くね。/いくね/I’ll_go|Got it! Straight ahead up to ${x}.`,
              f ? 'unimpressed' : 'happy',
              f
                ? 'Mika connects まで (go up to) and から (turn from) so the directions stay clear.'
                : 'まで行きます sets a clear landmark to walk straight toward.',
            ],
          ),
        (h) =>
          turn(
            h[0].w
              ? '交番/こうばん/the_police_box だよ！/-/here_is あっ、/-/oh あそこに/-/over_there 橋/はし/a_bridge も/-/too あるよ。/-/is 橋/はし/the_bridge を/-/obj 渡る？/わたる/do_we_cross|Here’s the police box! Oh, there’s a bridge right there too. Do we cross the bridge?'
              : 'あっ、/-/oh あの/-/that 橋/はし/bridge だよ！/-/here_is 橋/はし/the_bridge を/-/obj 渡る？/わたる/do_we_cross|Oh, there’s the bridge! Do we cross the bridge?',
            'Tell Mika whether to cross the bridge',
            ['橋/はし/the_bridge', 'この道/このみち/this_road'],
            [
              ['を渡ります/をわたります/cross', '渡る takes を to mark the bridge or street you cross.'],
              ['まで行きます/までいきます/only_go_up_to', 'まで stops at the edge instead of crossing over.'],
            ],
            (x, w, f) => [
              f ? `We just go up to ${x}.` : `We cross ${x}.`,
              f
                ? 'あ、/-/oh 渡らないの！/わたらないの/we_don’t_cross じゃあ、/-/then 橋/はし/the_bridge の/-/of 近く/ちかく/near で/-/at まがるね。/-/we_turn|Oh, we don’t cross! We’ll turn near the bridge then.'
                : `うん！/-/got_it ${w ? 'この/-/this 道/みち/road' : '橋/はし/the_bridge'} を/-/obj 渡るね。/わたるね/crossing あっ、/-/oh 本屋/ほんや/the_bookstore が/-/subj あるよ！/-/is_there|Got it! Crossing ${x} now. Oh, there’s the bookstore!`,
              f ? 'expectant' : 'happy',
              f
                ? 'まで tells Mika to stop before crossing.'
                : 'を渡ります directs Mika cleanly across to the bookstore.',
            ],
          ),
      ]),
      scenario('Commuting to campus', 'Ken', 'ken', 'University bike rack', 'transfer', [
        chooseWord(
          () =>
            turn(
              'やあ！/-/hey うち/-/my_place から/-/from 大学/だいがく/campus まで/-/to 近いよ。/ちかいよ/it’s_close 自転車/じてんしゃ/bicycle と/-/or 車、/くるま/car どっち/-/which で/-/by 来る？/くる/do_you_come|Hey! It’s close from my place to campus. Do you come by bicycle or by car?',
              'Tell Ken how you commute',
              ['自転車/じてんしゃ/bicycle', '車/くるま/car'],
              [
                ['で来ます/できます/come_by', 'Use で for your mode of transportation.'],
                ['へ来ます/へきます/come_to', 'へ marks a destination, not a vehicle!'],
              ],
              (x, w, f) => [
                f ? `I come to ${x}.` : `I come by ${x}.`,
                f
                  ? 'あはは、/-/haha 乗る/のる/ride 物/もの/transport は/-/topic 「で来ます」/できます/come_by だよ！/-/you_know|Haha, transport takes “de kimasu”!'
                  : w
                    ? 'へえ、/-/whoa 車/くるま/car で/-/by 来るの！/くるの/you_come ちょっと/-/a_bit 遠い/とおい/far から/-/because だね。/-/huh|Whoa, you come by car! Must be a bit far, huh.'
                    : 'おお、/-/oh_nice 自転車/じてんしゃ/bicycle だね！/-/is 近い/ちかい/close から/-/because いいね。/-/is_nice|Oh nice, by bike! So handy when you live close.',
                f ? 'shocked' : 'happy',
                f
                  ? 'Ken laughs — vehicles take で, not へ.'
                  : 'で来ます naturally names how you commute.',
              ],
            ),
          'How do you get to campus?',
        ),
        (h) =>
          turn(
            (h[0].w
              ? '車/くるま/car で/-/by '
              : '自転車/じてんしゃ/bike で/-/by ') +
              'うち/-/your_place から/-/from 大学/だいがく/campus まで、/-/to 時間/じかん/time が/-/subj かかる？/-/does_it_take|' +
              `By ${h[0].w ? 'car' : 'bike'}, does it take long from your place to campus?`,
            'Say how long the ride is',
            [
              'うちから大学/うちからだいがく/from_home_to_campus',
              '駅から大学/えきからだいがく/from_the_station_to_campus',
            ],
            [
              ['まで近いです/までちかいです/is_close', 'から…まで pairs your start and end points cleanly.'],
              ['まで時間がかかります/までじかんがかかります/takes_time', '時間がかかります means “it takes time” — pairs cleanly with から…まで.'],
            ],
            (x, w, f) => [
              f ? `It takes time ${x}.` : `It’s close ${x}.`,
              f
                ? 'そうか、/-/I_see 時間/じかん/time が/-/subj かかるね！/-/it_takes バス/ばす/the_bus や/-/or 電車/でんしゃ/the_train も/-/too いいね。/-/is_nice|I see, it takes a while! The bus or train is handy too.'
                : 'よかった！/-/nice 近い/ちかい/close の/-/being は/-/topic いいね！/-/is_great|Nice! Living close is the best!',
              f ? 'expectant' : 'happy',
              f
                ? 'から…まで時間がかかります naturally tells Ken the trip takes a while.'
                : 'から…まで近いです tells Ken your commute is short.',
            ],
          ),
      ]),
      scenario('Riding the city bus', 'Bus Driver', 'boss', 'City bus', 'recall', [
        () =>
          turn(
            'こんにちは！/-/hello この/-/this バス/ばす/bus は/-/topic 駅/えき/the_station から/-/from 病院/びょういん/the_hospital まで/-/to 行きますよ。/いきますよ/goes どこ/-/where まで/-/as_far_as 行きますか？/いきますか/are_you_going|Hello! This bus goes from the station to the hospital. How far are you going?',
            'Tell the driver your stop',
            ['病院/びょういん/the_hospital', '図書館/としょかん/the_library'],
            [
              ['まで行きます/までいきます/am_going_to', 'まで names the stop you’re riding up to.'],
              ['から行きます/からいきます/am_going_from', 'から names your starting point instead of your stop!'],
            ],
            (x, w, f) => [
              f ? `I’m going from ${x}.` : `I’m going to ${x}.`,
              f
                ? `あ、/-/oh 「まで行きます」/までいきます/going_to ですね！/ですね/you_mean ${w ? '図書館/としょかん/the_library' : '病院/びょういん/the_hospital'} で/-/at 降りますね。/おりますね/you’ll_get_off|Oh, you mean “made ikimasu”! You’ll get off at ${x}.`
                : `はい、/-/got_it ${w ? '図書館/としょかん/the_library' : '病院/びょういん/the_hospital'} まで/-/to ですね！/ですね/is どうぞ！/-/step_right_on|Got it, to ${x}! Step right on!`,
              f ? 'unimpressed' : 'happy',
              f
                ? 'The driver smiles and switches から to まで for your stop.'
                : 'まで行きます gives the driver your stop cleanly.',
            ],
          ),
        (h) =>
          turn(
            `${h[0].w ? '図書館/としょかん/Library' : '病院/びょういん/Hospital'} です！/です/stop ここ/-/here で/-/at 降りますか？/おりますか/getting_off|${h[0].w ? 'Library' : 'Hospital'} stop! Are you getting off here?`,
            'Say whether you’re getting off here',
            ['ここ/ここ/here', h[0].w ? '図書館/としょかん/the_library' : '病院/びょういん/the_hospital'],
            [
              ['で降ります/でおります/am_getting_off_at', 'Use で + 降ります to say which stop you’re getting off at.'],
              ['では降りません/ではおりません/am_not_getting_off_at', 'では降りません politely tells the driver you’re staying on.'],
            ],
            (x, w, f) => [
              f ? `I’m not getting off ${w ? 'at ' : ''}${x}.` : `I’m getting off ${w ? 'at ' : ''}${x}.`,
              f
                ? 'あ、/-/oh このまま/-/staying_on 駅/えき/the_station へ/-/to 帰りますね！/かえりますね/heading_back わかりました！/-/got_it|Oh, staying on back to the station! Got it!'
                : 'はい、/-/great ありがとう/-/thank_you ございます！/-/very_much また/-/again どうぞ！/-/ride_again|Great, thank you! Ride with us again!',
              f ? 'expectant' : 'happy',
              f
                ? 'では降りません lets the driver know you’re staying on to head back.'
                : 'で降ります confirms you’re stepping off at this stop.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u11': lesson(
    'Finding the keys',
    'Mika',
    'mika',
    'の上 · の中 · の前 · の隣',
    [
      () =>
        turn(
          'あれっ、/-/oh_no 鍵/かぎ/my_keys が/-/subj ない！/-/gone 机/つくえ/the_desk の/-/of 近く/ちかく/near かな？/-/maybe どこ？/-/where|Oh no, my keys are gone! Maybe near the desk? Where are they?',
          'Tell Mika where the keys are',
          ['机/つくえ/the_desk', 'テーブル/てーぶる/the_table'],
          [
            ['の上にありますよ/のうえにありますよ/are_on_top_of', 'Noun + の上 + に says something sits on top of it.'],
            ['の下にありますよ/のしたにありますよ/are_under', 'Noun + の下 + に says something slipped underneath it.'],
          ],
          (x, w, f) => [
            f ? `They’re under ${x}.` : `They’re on top of ${x}.`,
            f
              ? `本当/ほんとう/really だ！/-/it_is ${w ? 'テーブル/てーぶる/the_table' : '机/つくえ/the_desk'} の/-/of 下/した/under に/-/at あるね！/-/they_are ありがとう！/-/thanks|Whoa, they really are under ${x}! Thanks!`
              : `あっ、/-/oh ${w ? 'テーブル/てーぶる/the_table' : '机/つくえ/the_desk'} の/-/of 上/うえ/top に/-/on あるね！/-/they_are よかった！/-/phew|Oh, they’re right on top of ${x}! Phew!`,
            'happy',
            f
              ? 'の下にありますよ helps Mika spot the keys on the floor under the furniture.'
              : 'の上にありますよ points Mika straight to the keys on top.',
          ],
        ),
      (h) =>
        turn(
          `ありがとう！/-/thanks ${h[0].f ? '下/した/underneath に/-/at あったね。/-/they_were ' : ''}鍵、/かぎ/the_keys かばん/-/my_bag の/-/of 中/なか/inside に/-/in 入れる？/いれる/will_you_put|Thanks! ${h[0].f ? 'They really were underneath. ' : ''}Will you put the keys inside my bag?`,
          'Say where you’ll put the keys',
          ['かばん/かばん/your_bag', 'ポケット/ぽけっと/your_pocket'],
          [
            ['の中に入れます/のなかにいれます/I’ll_put_them_inside', 'の中に入れます says you’ll put something safely inside.'],
            [
              'の外に置きます/のそとにおきます/I’ll_leave_them_outside',
              'の外に置きます leaves them sitting outside — Mika worries she’ll lose them again!',
            ],
          ],
          (x, w, f) => [
            f ? `I’ll leave them outside ${x}.` : `I’ll put them inside ${x}.`,
            f
              ? 'えっ、/-/wait 外/そと/outside に/-/at 置くの！/おくの/leave_them 中/なか/inside が/-/subj いいよ！/-/is_better|Wait, leave them outside! Inside is much better!'
              : `うん、/-/yeah ありがとう！/-/thanks 中/なか/inside が/-/subj いいね！/-/is_best|Yeah, thanks! Safely inside is best!`,
            f ? 'shocked' : 'happy',
            f
              ? 'Mika isn’t risking losing her keys again by leaving them outside!'
              : 'の中に入れます keeps the keys tucked safely inside.',
          ],
        ),
      () =>
        turn(
          'あっ、/-/oh 私/わたし/my の/-/of 傘、/かさ/umbrella あの/-/that 箱/はこ/box の/-/of 近く/ちかく/near に/-/at ある？/-/is|Oh, is my umbrella near that box?',
          'Point out where Mika’s umbrella is',
          ['箱/はこ/the_box', '椅子/いす/the_chair'],
          [
            ['の前にありますよ/のまえにありますよ/is_in_front_of', 'の前 puts the umbrella right in front.'],
            ['の後ろにありますよ/のうしろにありますよ/is_behind', 'の後ろ puts the umbrella tucked behind.'],
          ],
          (x, w, f) => [
            f ? `It’s behind ${x}.` : `It’s in front of ${x}.`,
            f
              ? `本当/ほんとう/really だ、/-/it_is ${w ? '椅子/いす/the_chair' : '箱/はこ/the_box'} の/-/of 後ろ/うしろ/behind に/-/at あるね！/-/it_is ありがとう！/-/thanks|Oh, tucked behind ${x}! Thanks!`
              : `あっ、/-/oh ${w ? '椅子/いす/the_chair' : '箱/はこ/the_box'} の/-/of 前/まえ/front に/-/in あるね！/-/it_is ありがとう！/-/thanks|Oh, right in front of ${x}! Thanks!`,
            'happy',
            f
              ? 'の後ろにありますよ helps Mika spot the umbrella hidden behind.'
              : 'の前にありますよ points right to the umbrella out front.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜の上にあります',
          slot: 'Reference',
          attach: '+ の上 + にあります',
          feel: 'Says something is on top of a reference object.',
          exampleStem: '机',
          exampleEnd: 'の上にありますよ',
          exampleEn: 'They’re on top of the desk.',
        },
        {
          label: '〜の中に入れます',
          slot: 'Container',
          attach: '+ の中 + に入れます',
          feel: 'Says to put something inside a container.',
          exampleStem: 'かばん',
          exampleEnd: 'の中に入れます',
          exampleEn: 'I’ll put them inside your bag.',
        },
      ],
      moments: [
        {
          tag: 'ON TOP',
          prompt: 'Mika: My keys are gone! Near the desk?',
          stem: '机',
          end: 'の上にありますよ',
          caption: 'On top of → の上',
        },
        {
          tag: 'INSIDE',
          prompt: 'Mika: Will you put them in my bag?',
          stem: 'かばん',
          end: 'の中に入れます',
          caption: 'Inside → の中',
        },
      ],
    },
    [
      scenario('Prepping the café counter', 'Mika', 'mika', 'Café counter', 'transfer', [
        () =>
          turn(
            '箱/はこ/the_box から/-/from カップ/かっぷ/the_cups を/-/obj 出すね！/だすね/I’ll_take_out どこ/-/where に/-/at 並べる？/ならべる/will_you_line_up|I’ll take the cups out of the box! Where will you line them up?',
            'Say where you’ll line up the cups',
            ['お皿/おさら/the_plates', '花瓶/かびん/the_vase'],
            [
              ['の横に並べます/のよこにならべます/I’ll_line_them_up_beside', 'の横 means right beside; 並べる means lining items up side by side.'],
              [
                'の下に置きます/のしたにおきます/I’ll_put_them_under',
                'Stacking cups underneath the plates or vase is a balancing disaster!',
              ],
            ],
            (x, w, f) => [
              f ? `I’ll put them under ${x}.` : `I’ll line them up beside ${x}.`,
              f
                ? `えっ、/-/wait ${w ? '花瓶/かびん/the_vase' : 'お皿/おさら/the_plates'} の/-/of 下！/した/under 横/よこ/beside が/-/subj いいよ！/-/is_better|Wait, under ${x}! Beside them is much better!`
                : `うん！/-/nice ${w ? '花瓶/かびん/the_vase' : 'お皿/おさら/the_plates'} の/-/of 横、/よこ/beside いいね！/-/looks_great|Nice! Right beside ${x} looks great!`,
              f ? 'shocked' : 'happy',
              f
                ? 'Mika laughs off stacking cups underneath and suggests beside instead.'
                : 'の横に並べます arranges the cups neatly side by side.',
            ],
          ),
        () =>
          turn(
            'ありがとう！/-/thanks スプーン/すぷーん/the_spoons と/-/and フォーク/ふぉーく/the_forks は/-/topic カップ/かっぷ/the_cups の/-/of そば/-/near に/-/at 置く？/おく/will_you_put|Thanks! Will you put the spoons and forks right near the cups?',
            'Say where you’ll place the utensils',
            ['カップ/かっぷ/the_cups', 'お皿/おさら/the_plates'],
            [
              ['のそばに置きます/のそばにおきます/I’ll_put_them_near', 'のそば means close by / right beside.'],
              ['の中に入れます/のなかにいれます/I’ll_put_them_inside', 'Stuffing all the spoons and forks inside the cups surprises Mika!'],
            ],
            (x, w, f) => [
              f ? `I’ll put them inside ${x}.` : `I’ll put them near ${x}.`,
              f
                ? `あはは、/-/haha ${w ? 'お皿/おさら/the_plates' : 'カップ/かっぷ/the_cups'} の/-/of 中！/なか/inside そば/-/beside が/-/subj いいよ！/-/is_better|Haha, inside ${x}! Setting them right beside is better!`
                : `いいね！/-/perfect ありがとう！/-/thanks|Perfect! Thanks!`,
              f ? 'shocked' : 'happy',
              f
                ? 'Mika chuckles at putting cutlery inside and suggests placing them neatly beside.'
                : 'のそばに置きます keeps the spoons and forks right within reach.',
            ],
          ),
      ]),
      scenario('Meeting at the station', 'Ken', 'ken', 'Station plaza', 'transfer', [
        () =>
          turn(
            '今、/いま/right_now 駅前/えきまえ/in_front_of_the_station に/-/at いるよ！/-/I_am どこ/-/where に/-/at いるの？/-/are_you|I’m right in front of the station now! Where are you?',
            'Tell Ken where you’re standing',
            ['本屋/ほんや/the_bookstore', '交番/こうばん/the_police_box'],
            [
              ['の隣にいますよ/のとなりにいますよ/am_next_to', 'の隣 means right next door to a building or person.'],
              ['の向こうにいますよ/のむこうにいますよ/am_across_from', 'の向こう means over on the far side / across from it.'],
            ],
            (x, w, f) => [
              f ? `I’m across from ${x}.` : `I’m right next to ${x}.`,
              f
                ? `おお、/-/oh ${w ? '交番/こうばん/the_police_box' : '本屋/ほんや/the_bookstore'} の/-/of 向こう/むこう/far_side だね！/-/got_it そこ/-/there へ/-/to 行くよ！/いくよ/heading_over|Oh, over on the other side of ${x}! Heading over!`
                : `あっ、/-/oh ${w ? '交番/こうばん/the_police_box' : '本屋/ほんや/the_bookstore'} の/-/of 隣/となり/next_door だね！/-/got_it そこ/-/there へ/-/to 行くよ！/いくよ/heading_over|Oh, right next to ${x}! Heading over!`,
              'happy',
              f
                ? 'の向こうにいますよ tells Ken to look across the street.'
                : 'の隣にいますよ tells Ken you’re right next door.',
            ],
          ),
        chooseWord(
          () =>
            turn(
              'あっ、/-/oh いた！/-/found_you この/-/this 道/みち/street の/-/of 右/みぎ/right と/-/and 左、/ひだり/left レストラン/れすとらん/the_restaurant は/-/topic どっち？/-/which_side|Oh, there you are! Right or left on this street — which side is the restaurant on?',
              'Point out which side the restaurant is on',
              ['右側/みぎがわ/the_right_side', '左側/ひだりがわ/the_left_side'],
              [
                ['にありますよ/にありますよ/is_on', '右側 / 左側 + にありますよ tells Ken which side the restaurant is on.'],
                ['にいますよ/にいますよ/is_on_(alive)', 'います is for people and pets — a restaurant takes あります!'],
              ],
              (x, w, f) => [
                f ? `It’s alive on ${x}.` : `It’s on ${x}.`,
                f
                  ? `あ、/-/hey レストラン/れすとらん/a_restaurant は/-/topic 「あります」/あります/to_be_place だよ！/-/you_know ${w ? '左側/ひだりがわ/the_left_side' : '右側/みぎがわ/the_right_side'} に/-/on あるね。/-/it_is|Hey, restaurants take “arimasu”! Right there on ${x}.`
                  : w
                    ? '左側/ひだりがわ/the_left_side だね！/-/got_it 左/ひだり/left へ/-/to まがるね！/-/turning|On the left side! Turning left then!'
                    : '右側/みぎがわ/the_right_side だね！/-/got_it 右/みぎ/right へ/-/to まがるね！/-/turning|On the right side! Turning right then!',
                f ? 'unimpressed' : 'happy',
                f
                  ? 'Ken catches います and confirms the restaurant with あります.'
                  : '右側 / 左側 + にありますよ gives Ken crystal-clear street directions.',
              ],
            ),
          'Which side is the restaurant on?',
        ),
      ]),
      scenario('Library opening line', 'Librarian', 'editor', 'Library gate', 'recall', [
        () =>
          turn(
            'おはようございます！/-/good_morning 図書館/としょかん/the_library の/-/of 門/もん/gate は/-/topic 九時/くじ/nine_o’clock に/-/at 開きますよ。/あきますよ/opens どこ/-/where に/-/at 並びますか？/ならびますか/will_you_line_up|Good morning! The library gate opens at nine. Where are you going to line up?',
            'Say where you’ll wait in line',
            ['門/もん/the_gate', '入口/いりぐち/the_entrance'],
            [
              ['の前に並びます/のまえにならびます/will_line_up_in_front_of', 'の前 + に並びます says you’ll stand in line right out front.'],
              [
                'の中に並びます/のなかにならびます/will_line_up_inside',
                'The gate isn’t open yet, so you can’t line up inside!',
              ],
            ],
            (x, w, f) => [
              f ? `I’ll line up inside ${x}.` : `I’ll line up in front of ${x}.`,
              f
                ? 'あ、/-/oh 門/もん/the_gate は/-/topic まだ/-/not_yet 開きませんよ！/あきませんよ/opens 外/そと/outside に/-/at どうぞ。/-/please|Oh, the gate doesn’t open yet! Please line up outside.'
                : `はい、/-/yes ${w ? '入口/いりぐち/the_entrance' : '門/もん/the_gate'} の/-/of 前/まえ/front に/-/in どうぞ！/-/go_ahead|Yes, right in front of ${x}!`,
              f ? 'unimpressed' : 'happy',
              f
                ? 'Since the gate is closed, the librarian reminds you to line up outside.'
                : 'の前に並びます puts you right in the morning queue.',
            ],
          ),
        () =>
          turn(
            'あっ、/-/oh 門/もん/the_gate が/-/subj 開きましたよ！/あきましたよ/opened どうぞ/-/welcome 図書館/としょかん/the_library の/-/of 中/なか/inside へ！/-/into かばん/-/your_bag は/-/topic どこ/-/where に/-/at 置きますか？/おきますか/will_you_put|Oh, the gate opened! Welcome inside the library! Where will you put your bag?',
            'Say where you’ll set your bag',
            ['椅子/いす/my_chair', '机/つくえ/the_desk'],
            [
              ['の下に置きます/のしたにおきます/will_put_it_under', 'Under the chair or desk keeps the walkway clear.'],
              ['の上に置きます/のうえにおきます/will_put_it_on_top_of', 'Putting a bulky bag on top takes up study space.'],
            ],
            (x, w, f) => [
              f ? `I’ll put it on top of ${x}.` : `I’ll put it under ${x}.`,
              f
                ? `あっ、/-/oh ${w ? '机/つくえ/the_desk' : '椅子/いす/the_chair'} の/-/of 下/した/under も/-/too いい/-/good ですよ！/ですよ/is 門/もん/the_gate は/-/topic 五時/ごじ/five_o’clock に/-/at 閉まりますよ。/しまりますよ/closes|Oh, under ${w ? 'the desk' : 'your chair'} works nicely too! Just remember, the gate closes at five.`
                : 'ありがとう/-/thank_you ございます！/-/very_much 門/もん/the_gate は/-/topic 五時/ごじ/five_o’clock に/-/at 閉まります/しまります/closes から/-/because ね。/-/remember|Thank you! Just remember, the gate closes at five.',
              f ? 'expectant' : 'happy',
              f
                ? 'The librarian gently hints that tucking it underneath saves room.'
                : 'の下に置きます keeps the reading table neat and clear.',
            ],
          ),
      ]),
      scenario('Lost bag after class', 'Sensei', 'boss', 'Classroom', 'recall', [
        () =>
          turn(
            'あれ、/-/oh れんさん/-/Ren の/-/of かばん/-/bag は/-/topic どこ/-/where に/-/at ありますか？/-/is|Oh, where is your bag, Ren?',
            'Tell Sensei where your bag is',
            ['椅子/いす/the_chair', '机/つくえ/the_desk'],
            [
              ['の後ろにあります/のうしろにあります/is_behind', 'の後ろ locates your bag right behind.'],
              ['の隣にあります/のとなりにあります/is_next_to', 'の隣 locates your bag right next to it.'],
            ],
            (x, w, f) => [
              f ? `It’s next to ${x}.` : `It’s behind ${x}.`,
              f
                ? `あっ、/-/oh ${w ? '机/つくえ/the_desk' : '椅子/いす/the_chair'} の/-/of 隣/となり/next_to に/-/at ありますね！/-/it_is|Oh, right next to ${x}!`
                : `あっ、/-/oh ${w ? '机/つくえ/the_desk' : '椅子/いす/the_chair'} の/-/of 後ろ/うしろ/behind に/-/at ありますね！/-/it_is|Oh, right behind ${x}!`,
              'happy',
              f
                ? 'の隣にあります points Sensei right beside the seat.'
                : 'の後ろにあります points Sensei right behind the seat.',
            ],
          ),
        () =>
          turn(
            'よかった！/-/good かばん/-/your_bag の/-/of 中/なか/inside から/-/from ノート/のーと/your_notebook を/-/obj 出しますか？/だしますか/taking_out|Good! Are you taking your notebook out of your bag?',
            'Say what you’ll do with your notebook',
            ['かばん/かばん/my_bag', '箱/はこ/the_box'],
            [
              ['の中から出します/のなかからだします/will_take_it_out_of', 'の中から出します pulls something out from inside.'],
              ['の中に入れます/のなかにいれます/will_put_it_into', 'の中に入れます tucks it back inside instead!'],
            ],
            (x, w, f) => [
              f ? `I’ll put it inside ${x}.` : `I’ll take it out of ${x}.`,
              f
                ? 'あ、/-/oh 中/なか/inside に/-/in 入れますね！/いれますね/putting_in じゃあ/-/then また/-/again 次/つぎ/next の/-/of クラス/くらす/class で！/-/at|Oh, putting it away inside! Alright, see you next class then!'
                : 'はい！/-/great 机/つくえ/the_desk の/-/of 上/うえ/top に/-/on どうぞ！/-/go_ahead|Great! Right on top of the desk!',
              f ? 'expectant' : 'happy',
              f
                ? 'の中に入れます signals you’re packing up instead.'
                : 'の中から出します smoothly answers Sensei’s question.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u12': lesson(
    'Morning & night routine',
    'Mika',
    'mika',
    'いつも · よく · 時々',
    [
      () =>
        turn(
          'おはよう！/-/morning 私/わたし/I は/-/topic 毎朝/まいあさ/every_morning 七時/しちじ/seven_o’clock に/-/at 起きるよ。/おきるよ/get_up 七時/しちじ/seven_o’clock 半/はん/half_past に/-/at 起きるの？/おきるの/do_you_get_up|Morning! I get up at 7:00 every morning. Do you wake up at 7:30?',
          'Say how often you wake up at 7:30',
          ['朝は/あさは/in_the_morning', '私は/わたしは/I'],
          [
            [
              'いつも七時半に起きます/いつもしちじはんにおきます/always_get_up_at_7:30',
              'いつも means “always / usually” — your steady daily rhythm.',
            ],
            [
              '時々七時半に起きます/ときどきしちじはんにおきます/sometimes_get_up_at_7:30',
              '時々 means “sometimes” — not every single morning.',
            ],
          ],
          (x, w, f) => [
            f
              ? `${w ? 'I' : 'In the morning, I'} sometimes get up at 7:30.`
              : `${w ? 'I' : 'In the morning, I'} always get up at 7:30.`,
            f
              ? 'あはは、/-/haha 私/わたし/I も/-/also だよ！/-/am 朝/あさ/mornings は/-/topic 色々/いろいろ/all_kinds だね。/-/are|Haha, me too! Mornings vary a lot.'
              : 'すごい！/-/impressive 毎朝/まいあさ/every_morning 同じ/おなじ/the_same 時間/じかん/time だね！/-/is|Impressive! The exact same time every morning!',
            'happy',
            f
              ? '時々 tells Mika your wake-up time changes from day to day.'
              : 'いつも shows Mika you stick to a super consistent schedule.',
          ],
        ),
      () =>
        turn(
          '朝、/あさ/in_the_morning すぐに/-/right_away シャワー/しゃわー/a_shower を/-/obj 浴びるの？/あびるの/do_you_take|Do you take a shower right away in the morning?',
          'Say how often you shower right away',
          ['朝は/あさは/in_the_morning', '私は/わたしは/I'],
          [
            [
              'すぐにシャワーを浴びます/すぐにしゃわーをあびます/take_a_shower_right_away',
              'すぐに means “right away / immediately”.',
            ],
            [
              'よくシャワーを浴びます/よくしゃわーをあびます/often_take_a_shower',
              'よく means “often / frequently” — most mornings, though not always immediately.',
            ],
          ],
          (x, w, f) => [
            f
              ? `${w ? 'I' : 'In the morning, I'} often take a shower.`
              : `${w ? 'I' : 'In the morning, I'} take a shower right away.`,
            f
              ? 'いいね！/-/nice 私/わたし/I も/-/also よく/-/often 浴びるよ。/あびるよ/take_one|Nice! I often shower in the morning too.'
              : 'いいね！/-/nice 朝/あさ/morning の/-/of シャワー/しゃわー/shower は/-/topic いいね！/-/is_great|Nice! A morning shower feels great!',
            'happy',
            f
              ? 'よく describes a frequent habit without claiming it’s 100% of the time.'
              : 'すぐに highlights jumping straight into the shower.',
          ],
        ),
      () =>
        turn(
          '夜/よる/at_night は/-/topic 毎晩/まいばん/every_night 同じ/おなじ/the_same 時間/じかん/time に/-/at 寝るの？/ねるの/go_to_bed|At night, do you go to bed at the same time every evening?',
          'Share your bedtime habit',
          ['夜は/よるは/at_night', '私は/わたしは/I'],
          [
            [
              'いつも十一時に寝ます/いつもじゅういちじにねます/always_go_to_bed_at_11',
              'いつも describes a steady every-night routine.',
            ],
            [
              '時々十二時に寝ます/ときどきじゅうにじにねます/sometimes_go_to_bed_at_12',
              '時々 describes nights when you stay up later.',
            ],
          ],
          (x, w, f) => [
            f
              ? `${w ? 'I' : 'At night, I'} sometimes go to bed at midnight.`
              : `${w ? 'I' : 'At night, I'} always go to bed at 11.`,
            f
              ? 'あはは、/-/haha 私/わたし/I も/-/also 十二時/じゅうにじ/midnight に/-/at 寝るよ！/ねるよ/go_to_bed 同じ/おなじ/the_same だね！/-/is|Haha, I go to bed at midnight too! Same!'
              : 'わあ、/-/whoa 毎晩/まいばん/every_night 十一時/じゅういちじ/eleven_o’clock だね！/-/is いい/-/great 時間/じかん/time だね！/-/is|Whoa, 11 every night! That’s a great bedtime!',
            'happy',
            f
              ? '時々 softens the habit to occasional late nights.'
              : 'いつも captures a rock-solid bedtime routine.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: 'いつも〜',
          slot: 'Frequency',
          attach: 'いつも + Verb',
          feel: 'Describes something you always or reliably do.',
          exampleStem: '朝は',
          exampleEnd: 'いつも七時半に起きます',
          exampleEn: 'In the morning, I always get up at 7:30.',
        },
        {
          label: 'よく〜',
          slot: 'Frequency',
          attach: 'よく + Verb',
          feel: 'Describes something you do often or frequently.',
          exampleStem: '朝は',
          exampleEnd: 'よくシャワーを浴びます',
          exampleEn: 'In the morning, I often take a shower.',
        },
      ],
      moments: [
        {
          tag: 'STEADY HABIT',
          prompt: 'Mika: Do you wake up at 7:30?',
          stem: '朝は',
          end: 'いつも七時半に起きます',
          caption: 'Always → いつも',
        },
        {
          tag: 'NOW & THEN',
          prompt: 'Mika: Same bedtime every night?',
          stem: '夜は',
          end: '時々十二時に寝ます',
          caption: 'Sometimes → 時々',
        },
      ],
    },
    [
      scenario('Morning dorm knock', 'Ken', 'ken', 'Dorm hallway', 'transfer', [
        () =>
          turn(
            'おはよう！/-/morning 今、/いま/right_now 午前/ごぜん/A.M. 八時/はちじ/eight 十分/じゅっぷん/ten_minutes だよ！/-/it_is もう/-/already 起きる？/おきる/getting_up|Morning! It’s 8:10 A.M. right now! Are you getting up now?',
            'Answer Ken about getting up',
            ['あ、/あ/oh,', '私は/わたしは/I'],
            [
              ['もう起きます/もうおきます/am_getting_up_now', 'もう means “already / now” — you’re getting up!'],
              ['まだ寝ます/まだねます/am_still_sleeping', 'まだ means “still” — five more minutes!'],
            ],
            (x, w, f) => [
              f ? `${w ? 'I’m' : 'Oh, I’m'} still sleeping.` : `${w ? 'I’m' : 'Oh, I’m'} getting up now.`,
              f
                ? 'ええっ、/-/wait もう/-/already 八時/はちじ/eight 十分/じゅっぷん/ten だよ！/-/it_is 時間/じかん/time が/-/subj ないよ！/-/there_isn’t|Wait, it’s already 8:10! We’re out of time!'
                : 'よかった！/-/phew じゃあ/-/then すぐに/-/right_away 駅/えき/the_station へ/-/to 行くよ！/いくよ/we’ll_go|Phew! Let’s head to the station right away then!',
              f ? 'shocked' : 'happy',
              f
                ? 'まだ寝ます makes Ken panic about being late.'
                : 'もう起きます reassures Ken you’re ready to move.',
            ],
          ),
        () =>
          turn(
            'あっ、/-/oh_wait 午前/ごぜん/morning じゃなくて/-/not 午後/ごご/afternoon の/-/of クラス/くらす/class だね！/-/it_is まだ/-/still 時間/じかん/time が/-/subj あるよ。/-/we_have 昼/ひる/at_noon に/-/at 食堂/しょくどう/the_cafeteria へ/-/to 行く？/いく/do_you_go|Oh wait — it’s an afternoon class, not morning! We still have time. Do you go to the cafeteria at noon?',
            'Say how often you eat at the cafeteria',
            ['昼は/ひるは/at_noon', '午後は/ごごは/in_the_afternoon'],
            [
              ['よく食堂へ行きます/よくしょくどうへいきます/often_go_to_the_cafeteria', 'よく means “often” — your regular lunch spot.'],
              ['時々食堂へ行きます/ときどきしょくどうへいきます/sometimes_go_to_the_cafeteria', '時々 means “sometimes” — only once in a while.'],
            ],
            (x, w, f) => [
              f ? `${w ? 'In the afternoon' : 'At noon'}, I sometimes go to the cafeteria.` : `${w ? 'In the afternoon' : 'At noon'}, I often go to the cafeteria.`,
              f
                ? 'そうか！/-/oh_really じゃあ/-/then 今日/きょう/today は/-/topic 食堂/しょくどう/the_cafeteria が/-/subj いいね！/-/sounds_good|Oh really! Then let’s hit the cafeteria today!'
                : 'いいね！/-/nice 昼/ひる/noon は/-/topic よく/-/often 食堂/しょくどう/the_cafeteria へ/-/to 行くよ！/いくよ/I_go|Nice! I often go to the cafeteria at noon too!',
              'happy',
              f
                ? '時々 lets Ken know you only drop by the cafeteria occasionally.'
                : 'よく tells Ken the cafeteria is one of your regular spots.',
            ],
          ),
      ]),
      scenario('Evening library regular', 'Librarian', 'editor', 'University library', 'transfer', [
        () =>
          turn(
            'こんにちは！/-/hello 毎日/まいにち/every_day 図書館/としょかん/the_library へ/-/to 来ますね！/きますね/come|Hello! You come to the library every day, don’t you!',
            'Say how often you visit in the evening',
            ['晩は/ばんは/in_the_evening', '私は/わたしは/I'],
            [
              ['よく図書館へ来ます/よくとしょかんへきます/often_come_to_the_library', 'よく means “often” — a frequent routine.'],
              ['時々図書館へ来ます/ときどきとしょかんへきます/sometimes_come_to_the_library', '時々 means “sometimes” — a modest answer!'],
            ],
            (x, w, f) => [
              f ? `${w ? 'I' : 'In the evening, I'} sometimes come to the library.` : `${w ? 'I' : 'In the evening, I'} often come to the library.`,
              f
                ? 'そうですか！/-/I_see 晩/ばん/the_evening は/-/topic 静か/しずか/quiet ですから/-/because ね。/-/right|I see! Evenings here are nice and quiet, after all.'
                : 'ええ、/-/yes 晩/ばん/the_evening も/-/too よく/-/often 来ますね！/きますね/you_come|Yes, you come in the evening a lot too!',
              'happy',
              f
                ? '時々 humbly plays down how often you study here.'
                : 'よく happily confirms you’re a regular.',
            ],
          ),
        chooseWord(
          () =>
            turn(
              '晩/ばん/in_the_evening は/-/topic 図書館/としょかん/the_library に/-/at 一時間/いちじかん/one_hour いますか、/-/stay 二時間/にじかん/two_hours いますか？/-/or_stay|In the evening, do you stay at the library for one hour or two hours?',
              'Say how many hours you stay',
              ['一時間/いちじかん/one_hour', '二時間/にじかん/two_hours'],
              [
                ['いますよ/いますよ/stay_for', 'Duration + います says how long you stay — no particle に needed.'],
                ['はいません/はいません/don’t_stay_for', 'はいません says you don’t stay quite that long.'],
              ],
              (x, w, f) => [
                f ? `I don’t stay for ${x}.` : `I stay for ${x}.`,
                f
                  ? 'そうですか！/-/I_see 少し/すこし/a_little だけ/-/only ですね。/ですね/is|I see! Just a short visit then.'
                  : w
                    ? 'わあ、/-/whoa 二時間/にじかん/two_hours です/です/is ね！/-/huh すごい/-/impressive ですね！/ですね/is|Whoa, two hours! Impressive!'
                    : '一時間/いちじかん/one_hour です/です/is ね！/-/huh いい/-/great 時間/じかん/time ですね。/ですね/is|One hour! A great study block.',
                f ? 'expectant' : 'happy',
                f
                  ? 'はいません lets the librarian know it’s a quick visit.'
                  : '一時間 / 二時間 + いますよ states your study duration clearly.',
              ],
            ),
          'How long do you usually stay?',
        ),
      ]),
      scenario('Office coffee chat', 'Colleague', 'boss', 'Office coffee corner', 'transfer', [
        () =>
          turn(
            'おはよう/-/good_morning ございます！/-/polite 私/わたし/I は/-/topic うち/-/home から/-/from 会社/かいしゃ/the_office まで/-/to 三十分/さんじゅっぷん/thirty_minutes かかります。/-/takes 朝/あさ/morning は/-/topic 電車/でんしゃ/train で/-/by 来ますか？/きますか/do_you_come|Good morning! It takes me 30 minutes from home to the office. Do you come by train in the morning?',
            'Say how you usually commute',
            ['朝は/あさは/in_the_morning', '毎日/まいにち/every_day'],
            [
              ['いつも電車で来ます/いつもでんしゃできます/always_come_by_train', 'いつも marks your everyday default commute.'],
              ['時々バスで来ます/ときどきばすできます/sometimes_come_by_bus', '時々 marks an occasional backup commute.'],
            ],
            (x, w, f) => [
              f ? `${w ? 'Usually' : 'In the morning'}, I sometimes come by bus.` : `${w ? 'Every day' : 'In the morning'}, I always come by train.`,
              f
                ? 'そうですか！/-/oh_nice バス/ばす/the_bus も/-/too いい/-/great ですね！/ですね/is|Oh nice! The bus is great too!'
                : 'ああ、/-/ah 毎日/まいにち/every_day 電車/でんしゃ/train です/です/is ね！/-/huh 会社/かいしゃ/the_office の/-/of 駅/えき/station は/-/topic 近い/ちかい/close ですから/-/because ね。/-/right|Ah, the train every day! The office station is super close, after all.',
              'happy',
              f
                ? '時々バスで来ます mentions a route you only take once in a while.'
                : 'いつも電車で来ます highlights your steady daily commute.',
            ],
          ),
        () =>
          turn(
            '晩/ばん/in_the_evening は/-/topic いつも/-/usually 六時/ろくじ/six 半/はん/half_past に/-/at 帰りますか？/かえりますか/go_home|Do you usually head home at 6:30 in the evening?',
            'Share when you leave the office',
            ['晩は/ばんは/in_the_evening', '夜は/よるは/at_night'],
            [
              ['いつも六時半に帰ります/いつもろくじはんにかえります/always_go_home_at_6:30', 'いつも says you reliably wrap up at 6:30.'],
              ['時々八時に帰ります/ときどきはちじにかえります/sometimes_go_home_at_8:00', '時々 says you stay later on occasion.'],
            ],
            (x, w, f) => [
              f ? `${w ? 'At night' : 'In the evening'}, I sometimes go home at 8:00.` : `${w ? 'At night' : 'In the evening'}, I always go home at 6:30.`,
              f
                ? '八時/はちじ/eight_o’clock です/です/is か！/-/wow 忙しい/いそがしい/busy ですね！/ですね/you_are|Eight o’clock! You’re really busy!'
                : 'いいですね！/-/nice ちょうど/-/just いい/-/good 時間/じかん/time ですね！/ですね/is|Nice! That’s just the right time!',
              f ? 'expectant' : 'happy',
              f
                ? '時々八時に帰ります conveys occasional late evenings.'
                : 'いつも六時半に帰ります shows a reliable evening wrap-up.',
            ],
          ),
      ]),
      scenario('Late-night roommate check-in', 'Roommate', 'client', 'Shared apartment', 'recall', [
        () =>
          turn(
            'もう/-/already 十一時/じゅういちじ/eleven 半/はん/thirty ですよ！/ですよ/it_is もう/-/already 寝ますか？/ねますか/going_to_bed|It’s already 11:30! Are you going to bed already?',
            'Say whether you’re heading to bed',
            ['私は/わたしは/I', '今、/いま/right_now'],
            [
              ['すぐに寝ます/すぐにねます/will_go_to_bed_right_away', 'すぐに means “right away / immediately”.'],
              ['まだ寝ません/まだねません/am_not_going_to_bed_yet', 'まだ + negative verb means “not yet”.'],
            ],
            (x, w, f) => [
              f ? `${w ? 'Right now, I’m' : 'I’m'} not going to bed yet.` : `${w ? 'Right now, I’ll' : 'I’ll'} go to bed right away.`,
              f
                ? 'あ、/-/oh まだ/-/not_yet です/です/is ね！/-/got_it 私/わたし/I も/-/also まだ/-/not_yet 寝ませんよ。/ねませんよ/sleeping|Oh, not yet! I’m still up too.'
                : 'そうですか！/-/oh_good 私/わたし/I も/-/also すぐに/-/soon 寝ますよ。/ねますよ/will_sleep|Oh good! I’m heading to bed soon too.',
              f ? 'expectant' : 'happy',
              f
                ? 'まだ寝ません tells your roommate you’re still awake for a bit.'
                : 'すぐに寝ます says you’re turning in right away.',
            ],
          ),
        () =>
          turn(
            'あ、/-/oh もう/-/already シャワー/しゃわー/a_shower を/-/obj 浴びましたか？/あびましたか/did_you_take|Oh, did you already take a shower?',
            'Answer about the shower',
            ['シャワーは/しゃわーは/the_shower', '今日は/きょうは/today'],
            [
              ['もう浴びました/もうあびました/already_took', 'もう + past tense means “already did it”.'],
              ['まだです/まだです/not_yet', 'まだです is the crisp, natural Japanese way to say “Not yet.”'],
            ],
            (x, w, f) => [
              f ? `${w ? 'Today' : 'The shower'}? Not yet.` : `${w ? 'Today, I already showered.' : 'I already took the shower.'}`,
              f
                ? 'わかりました！/-/got_it では、/-/then 先/さき/first に/-/go どうぞ！/-/go_ahead|Got it! Go right ahead first then!'
                : 'ありがとう/-/thank_you ございます！/-/very_much じゃあ/-/then 今/いま/now から/-/from 浴びますね！/あびますね/I’ll_take|Thanks! Then I’ll hop in now!',
              'happy',
              f
                ? 'まだです lets your roommate give you first turn in the bathroom.'
                : 'もう浴びました lets your roommate know the shower is free.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u13': lesson(
    'Checking the calendar',
    'Mika',
    'mika',
    '月曜日に · 明日 · 来週',
    [
      () =>
        turn(
          'カレンダー/かれんだー/the_calendar に/-/on 今週/こんしゅう/this_week の/-/of 仕事/しごと/work が/-/subj あるよ！/-/is 月曜日/げつようび/Monday に/-/on 会社/かいしゃ/the_office へ/-/to 来る？/くる/coming|This week’s work is on the calendar! Are you coming to the office on Monday?',
          'Answer Mika about Monday',
          ['月曜日/げつようび/Monday', '火曜日/かようび/Tuesday'],
          [
            ['に行きます/にいきます/am_going_on', 'Named days of the week like 月曜日 take に!'],
            ['は休みです/はやすみです/is_my_day_off', 'Use は + 休みです to say that day is your day off.'],
          ],
          (x, w, f) => [
            f ? `${x} is my day off.` : `I’m going on ${x}.`,
            f
              ? `そうか！/-/I_see じゃあ/-/then ${w ? '火曜日/かようび/Tuesday' : '月曜日/げつようび/Monday'} は/-/topic 休み/やすみ/a_day_off だね。/-/got_it|I see! ${x} is your day off then.`
              : `わかった！/-/got_it ${w ? '火曜日/かようび/Tuesday' : '月曜日/げつようび/Monday'} だね。/-/got_it ありがとう！/-/thanks|Got it! ${x} then. Thanks!`,
            f ? 'expectant' : 'happy',
            f
              ? 'は休みです clearly marks your day off on the calendar.'
              : '月曜日に uses に because Monday is a named day of the week.',
          ],
        ),
      () =>
        turn(
          'あ、/-/oh 今日/きょう/today は/-/topic 仕事/しごと/work が/-/subj あるね。/-/we_have 図書館/としょかん/the_library へ/-/to は/-/topic いつ/-/when 行くの？/いくの/going|Oh, we have work today. When are you heading to the library?',
          'Say you’re going tomorrow (no に!)',
          ['明日/あした/tomorrow', '今日/きょう/today'],
          [
            [
              '行きます/いきます/am_going',
              'Relative words like 今日, 明日, and 昨日 NEVER take に — put the verb right after!',
            ],
            [
              'に行きます/にいきます/am_going_(with_に)',
              '今日 and 明日 don’t take に — adding に sounds unnatural in Japanese!',
            ],
          ],
          (x, w, f) => [
            f ? `I’m going on ${x} (with に).` : `I’m going ${x}.`,
            f
              ? `あ、/-/oh ${w ? '「今日」/きょう/today' : '「明日」/あした/tomorrow'} は/-/topic 「に」/に/ni が/-/subj ないよ！/-/no 「${w ? '今日/きょう/today' : '明日/あした/tomorrow'} 行きます」/いきます/will_go だよ。/-/it_is|Oh, “${x}” doesn’t take “ni”! It’s just “${w ? 'kyō' : 'ashita'} ikimasu”.`
              : `いいね！/-/nice ${w ? '今日/きょう/today' : '明日/あした/tomorrow'} だね！/-/got_it|Nice! ${w ? 'Today' : 'Tomorrow'} then!`,
            f ? 'unimpressed' : 'happy',
            f
              ? 'Mika gently drops に because relative time words stand on their own.'
              : '明日行きます skips に naturally — just like native speech.',
          ],
        ),
      () =>
        turn(
          '昨日/きのう/yesterday は/-/topic 仕事/しごと/work だった/-/was から、/-/since 休み/やすみ/a_day_off も/-/too いいね！/-/is_nice 火曜日/かようび/Tuesday も/-/also 会社/かいしゃ/the_office へ/-/to 行く？/いく/going|Since yesterday was a workday, a day off sounds nice too! Are you going to the office on Tuesday as well?',
          'Tell Mika about Tuesday',
          ['火曜日/かようび/Tuesday', '月曜日/げつようび/Monday'],
          [
            ['に行きます/にいきます/am_going_on', 'Named days of the week take に before a verb.'],
            ['は休みです/はやすみです/is_my_day_off', 'は休みです tells Mika you’re taking that day off.'],
          ],
          (x, w, f) => [
            f ? `${x} is my day off.` : `I’m going on ${x}.`,
            f
              ? `よかった！/-/nice ${w ? '月曜日/げつようび/Monday' : '火曜日/かようび/Tuesday'} は/-/topic ゆっくり/-/relaxing だね！/-/is|Nice! You can take it easy on ${x}!`
              : 'すごい！/-/whoa 昨日/きのう/yesterday も/-/also 仕事/しごと/work だった/-/was から、/-/since 毎日/まいにち/every_day だね！/-/practically|Whoa! You worked yesterday too — practically every day!',
            'happy',
            f
              ? 'は休みです lets Mika know you’ll get a well-earned break.'
              : '火曜日に行きます pairs the weekday cleanly with に.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '月曜日に〜',
          slot: 'Named Day',
          attach: '+ に + Verb',
          feel: 'Days of the week and specific dates take に.',
          exampleStem: '月曜日',
          exampleEnd: 'に行きます',
          exampleEn: 'I’m going on Monday.',
        },
        {
          label: '明日〜 (no に)',
          slot: 'Relative Time',
          attach: 'No に + Verb',
          feel: '今日, 明日, 昨日, 今週, 来月, 来年 never take に.',
          exampleStem: '明日',
          exampleEnd: '行きます',
          exampleEn: 'I’m going tomorrow.',
        },
      ],
      moments: [
        {
          tag: 'NAMED DAY',
          prompt: 'Mika: Coming in on Monday?',
          stem: '月曜日',
          end: 'に行きます',
          caption: 'Days of the week → に',
        },
        {
          tag: 'RELATIVE TIME',
          prompt: 'Mika: When are you going to the library?',
          stem: '明日',
          end: '行きます',
          caption: '今日・明日・昨日 → no に',
        },
      ],
    },
    [
      scenario('Midweek study plans', 'Ken', 'ken', 'Campus courtyard', 'transfer', [
        chooseWord(
          () =>
            turn(
              'ねえ、/-/hey 水曜日/すいようび/Wednesday と/-/and 木曜日、/もくようび/Thursday いつ/-/when 図書館/としょかん/the_library へ/-/to 行く？/いく/are_you_going|Hey, between Wednesday and Thursday, when are you heading to the library?',
              'Pick Wednesday or Thursday',
              ['水曜日/すいようび/Wednesday', '木曜日/もくようび/Thursday'],
              [
                ['に行きます/にいきます/am_going_on', 'Specific days of the week take に.'],
                ['行きます/いきます/am_going_(no_に)', 'Skipping に after a named weekday sounds clipped.'],
              ],
              (x, w, f) => [
                f ? `I’m going ${x} (no に).` : `I’m going on ${x}.`,
                f
                  ? `あ、/-/oh 「${w ? '木曜日/もくようび/Thursday' : '水曜日/すいようび/Wednesday'} に行きます」/にいきます/going_on だよ！/-/you_mean じゃあ/-/then 図書館/としょかん/the_library でね！/-/at|Oh, “${w ? 'Mokuyōbi' : 'Suiyōbi'} ni ikimasu”! See you at the library then!`
                  : `いいね！/-/nice じゃあ/-/then ${w ? '木曜日/もくようび/Thursday' : '水曜日/すいようび/Wednesday'} に/-/on 図書館/としょかん/the_library でね！/-/at|Nice! Library on ${x} then!`,
                f ? 'unimpressed' : 'happy',
                f
                  ? 'Ken gently puts に back onto the weekday.'
                  : '水曜日に / 木曜日に naturally locks in the study day.',
              ],
            ),
          'Which day are you going to the library?',
        ),
        () =>
          turn(
            'あ、/-/oh 金曜日/きんようび/Friday も/-/also 大学/だいがく/campus へ/-/to 来る？/くる/coming|Oh, are you coming to campus on Friday too?',
            'Answer Ken about Friday',
            ['金曜日/きんようび/Friday', '木曜日/もくようび/Thursday'],
            [
              ['に来ますよ/にきますよ/am_coming_on', 'Named day + に + 来ますよ confirms you’ll be there.'],
              ['は休みですよ/はやすみですよ/is_my_day_off', 'は休みですよ tells Ken you have that day off.'],
            ],
            (x, w, f) => [
              f ? `${x} is my day off.` : `I’m coming on ${x}.`,
              f
                ? `ええっ、/-/whoa ${w ? '木曜日/もくようび/Thursday' : '金曜日/きんようび/Friday'} は/-/topic 休み！/やすみ/a_day_off いい/-/lucky なあ！/-/so|Whoa, you have ${x} off! Lucky!`
                : `よかった！/-/awesome ${w ? '木曜日/もくようび/Thursday' : '金曜日/きんようび/Friday'} に/-/on 教室/きょうしつ/the_classroom でね！/-/at|Awesome! See you in the classroom on ${x}!`,
              'happy',
              f
                ? 'は休みですよ lets Ken know you get a long weekend.'
                : '金曜日に行きます/来ます uses に cleanly with the weekday.',
            ],
          ),
      ]),
      scenario('Weekend park plans', 'Hana', 'client', 'Coffee shop', 'transfer', [
        chooseWord(
          () =>
            turn(
              '土曜日/どようび/Saturday と/-/and 日曜日/にちようび/Sunday は/-/topic 休み/やすみ/days_off ですね！/ですね/are いつ/-/when 公園/こうえん/the_park へ/-/to 行きますか？/いきますか/going|Saturday and Sunday are days off! Which day are you going to the park?',
              'Pick Saturday or Sunday',
              ['土曜日/どようび/Saturday', '日曜日/にちようび/Sunday'],
              [
                ['に行きます/にいきます/am_going_on', 'Specific days of the week take に.'],
                ['は休みです/はやすみです/is_a_day_off', 'Hana already knows it’s a day off — she’s asking which day you’re going!'],
              ],
              (x, w, f) => [
                f ? `${x} is a day off.` : `I’m going on ${x}.`,
                f
                  ? `はい、/-/right 休み/やすみ/a_day_off ですね！/ですね/is じゃあ/-/then ${w ? '日曜日/にちようび/Sunday' : '土曜日/どようび/Saturday'} が/-/subj いいですね！/-/sounds_great|Right, it’s a day off! Then ${x} sounds great!`
                  : `${w ? '日曜日/にちようび/Sunday' : '土曜日/どようび/Saturday'} ですね！/ですね/is いいですね！/-/sounds_awesome|${x}! Sounds awesome!`,
                f ? 'expectant' : 'happy',
                f
                  ? 'Hana laughs and turns your reply into a concrete park day.'
                  : '土曜日に / 日曜日に cleanly names the day you’re going.',
              ],
            ),
          'Which weekend day works?',
        ),
        (h) =>
          turn(
            `先週/せんしゅう/last_week は/-/topic 仕事/しごと/work でした/-/was ね！/-/right ${h[0].w ? '日曜日/にちようび/Sunday' : '土曜日/どようび/Saturday'} は/-/topic 今週/こんしゅう/this_week と/-/or 来週、/らいしゅう/next_week いつ/-/when 行きますか？/いきますか/going|Last week was all work, wasn’t it! For ${h[0].w ? 'Sunday' : 'Saturday'}, are you going this week or next week?`,
            'Say next week (no に!)',
            ['来週/らいしゅう/next_week', '今週/こんしゅう/this_week'],
            [
              ['行きます/いきます/am_going', '今週, 先週, and 来週 are relative time words — NO に!'],
              ['に行きます/にいきます/am_going_(with_に)', 'Relative week words never take に!'],
            ],
            (x, w, f) => [
              f ? `I’m going on ${x} (with に).` : `I’m going ${x}.`,
              f
                ? `あ、/-/oh ${w ? '「今週」/こんしゅう/this_week' : '「来週」/らいしゅう/next_week'} は/-/topic 「に」/に/ni が/-/subj ない/-/no ですよ！/ですよ/you_know 「${w ? '今週/こんしゅう/this_week' : '来週/らいしゅう/next_week'} 行きます」/いきます/will_go です。/です/it_is|Oh, “${x}” doesn’t take “ni”! Just “${w ? 'konshū' : 'raishū'} ikimasu”.`
                : `わあ、/-/oh_nice ${w ? '今週/こんしゅう/this_week' : '来週/らいしゅう/next_week'} ですね！/ですね/is 公園/こうえん/the_park の/-/of 池/いけ/pond が/-/subj きれい/-/pretty ですよ！/ですよ/is|Oh nice, ${x}! The park pond is really pretty!`,
              f ? 'unimpressed' : 'happy',
              f
                ? 'Hana gently drops に after 来週 / 今週.'
                : '来週行きます skips に smoothly.',
            ],
          ),
      ]),
      scenario('Monthly time-off check', 'Manager', 'boss', 'Office desk', 'recall', [
        () =>
          turn(
            '先月/せんげつ/last_month も/-/both 今月/こんげつ/this_month も/-/and 毎日/まいにち/every_day 仕事/しごと/work でした/-/was ね！/-/right いつ/-/when 国/くに/your_home_country へ/-/to 帰りますか？/かえりますか/going_home|Both last month and this month were nonstop work! When are you heading back home to visit?',
            'Say which month you’re going home (no に!)',
            ['来月/らいげつ/next_month', '今月/こんげつ/this_month'],
            [
              ['帰ります/かえります/am_going_home', '今月, 先月, and 来月 are relative time words — no に!'],
              ['に帰ります/にかえります/am_going_home_(with_に)', 'Relative month words don’t take に!'],
            ],
            (x, w, f) => [
              f ? `I’m going home on ${x} (with に).` : `I’m going home ${x}.`,
              f
                ? `あ、/-/oh ${w ? '「今月」/こんげつ/this_month' : '「来月」/らいげつ/next_month'} は/-/topic 「に」/に/ni が/-/subj ない/-/no ですよ！/ですよ/you_know 「${w ? '今月/こんげつ/this_month' : '来月/らいげつ/next_month'} 帰ります」/かえります/going_home です。/です/it_is|Oh, “${x}” doesn’t take “ni”! Just “${w ? 'kongetsu' : 'raigetsu'} kaerimasu”.`
                : `あ、/-/oh ${w ? '今月/こんげつ/this_month' : '来月/らいげつ/next_month'} ですね！/ですね/is いい/-/nice お休み/おやすみ/break ですね。/ですね/is|Oh, ${x}! What a nice break.`,
              f ? 'unimpressed' : 'happy',
              f
                ? 'Relative months like 来月 and 今月 never use に.'
                : '来月帰ります sounds crisp and natural without に.',
            ],
          ),
        (h) =>
          turn(
            `いつ/-/when から/-/from です/です/is か？/-/q ${h[0].w ? '四月/しがつ/April 十二日/じゅうににち/the_12th' : '四月/しがつ/April 十五日/じゅうごにち/the_15th'} です/です/is か？/-/q|When does your trip start? April ${h[0].w ? '12th' : '15th'}?`,
            'Give the exact calendar date with に',
            ['四月十五日/しがつじゅうごにち/April_15th', '五月十二日/ごがつじゅうににち/May_12th'],
            [
              ['に帰ります/にかえります/am_going_home_on', 'Specific numbered dates like 四月十五日 DO take に!'],
              ['帰ります/かえります/am_going_home_(no_に)', 'Exact calendar dates sound incomplete without に!'],
            ],
            (x, w, f) => [
              f ? `I’m going home ${x} (no に).` : `I’m going home on ${x}.`,
              f
                ? `あ、/-/oh ${w ? '五月/ごがつ/May 十二日/じゅうににち/12th' : '四月/しがつ/April 十五日/じゅうごにち/15th'} は/-/topic 「に」/に/ni が/-/subj ありますよ！/-/takes わかりました。/-/got_it|Oh, ${x} takes “ni”! Got it.`
                : `${w ? '五月/ごがつ/May 十二日/じゅうににち/12th' : '四月/しがつ/April 十五日/じゅうごにち/15th'} ですね！/ですね/got_it わかりました！/-/noted|${x}! Got it!`,
              f ? 'unimpressed' : 'happy',
              f
                ? 'Unlike 来月, numbered calendar dates like 四月十五日 need に.'
                : '四月十五日に pairs the exact calendar date with に.',
            ],
          ),
      ]),
      scenario('Looking ahead with Sensei', 'Sensei', 'editor', 'Faculty office', 'recall', [
        () =>
          turn(
            '去年/きょねん/last_year は/-/topic 学生/がくせい/a_student でした/-/were ね！/-/right 今年/ことし/this_year と/-/and 来年、/らいねん/next_year いつ/-/when 会社/かいしゃ/a_company で/-/at 働きますか？/はたらきますか/will_you_work|Last year you were a student! Between this year and next year, when will you start working at a company?',
            'Say which year you start (no に!)',
            ['今年/ことし/this_year', '来年/らいねん/next_year'],
            [
              ['働きます/はたらきます/will_work', '今年, 去年, and 来年 are relative time words — NO に!'],
              ['に働きます/にはたらきます/will_work_(with_に)', 'Adding に after 今年 or 来年 sounds unnatural!'],
            ],
            (x, w, f) => [
              f ? `I’ll work on ${x} (with に).` : `I’ll work ${x}.`,
              f
                ? `あ、/-/oh ${w ? '「来年」/らいねん/next_year' : '「今年」/ことし/this_year'} は/-/topic 「に」/に/ni が/-/subj ない/-/no ですよ！/ですよ/you_know 「${w ? '来年/らいねん/next_year' : '今年/ことし/this_year'} 働きます」/はたらきます/will_work です。/です/it_is いい/-/great 年/とし/year になりますね！/-/will_be|Oh, “${x}” doesn’t take “ni”! Just “${w ? 'rainen' : 'kotoshi'} hatarakimasu”. It’s going to be a great year!`
                : `わあ、/-/whoa ${w ? '来年/らいねん/next_year' : '今年/ことし/this_year'} から/-/from ですね！/ですね/starting いい/-/great 年/とし/year になりますね！/-/will_be|Whoa, starting ${x}! It’s going to be a great year!`,
              f ? 'unimpressed' : 'happy',
              f
                ? 'Sensei smiles and trims に from 今年 / 来年.'
                : '今年働きます / 来年働きます naturally omits に.',
            ],
          ),
        chooseWord(
          () =>
            turn(
              'あ、/-/oh 日本/にほん/Japan に/-/in は/-/topic 一年/いちねん/one_year いますか、/-/stay 二年/にねん/two_years いますか？/-/or_stay|Oh, are you staying in Japan for one year or two years?',
              'Say how many years you’ll stay',
              ['一年/いちねん/one_year', '二年/にねん/two_years'],
              [
                ['います/います/will_stay', 'Duration expressions like 一年 and 二年 never take に!'],
                ['にいます/にいます/will_stay_(with_に)', 'Length of time doesn’t take に — just put います right after!'],
              ],
              (x, w, f) => [
                f ? `I’ll stay on ${x} (with に).` : `I’ll stay for ${x}.`,
                f
                  ? `あ、/-/oh ${w ? '「二年」/にねん/two_years' : '「一年」/いちねん/one_year'} は/-/topic 「に」/に/ni が/-/subj ない/-/no ですよ！/ですよ/you_know でも/-/still たのしみ/-/exciting ですね！/ですね/is|Oh, “${x}” doesn’t take “ni”! Still, how exciting!`
                  : w
                    ? 'わあ、/-/whoa 二年/にねん/two_years です/です/is ね！/-/huh たのしみ/-/exciting ですね！/ですね/is|Whoa, two whole years! How exciting!'
                    : '一年/いちねん/one_year です/です/is ね！/-/huh たのしみ/-/exciting ですね！/ですね/is|One whole year! How exciting!',
                f ? 'unimpressed' : 'happy',
                f
                  ? 'Sensei reminds you that lengths of time don’t take に.'
                  : '一年います / 二年います states a duration cleanly without に.',
              ],
            ),
          'How many years are you staying?',
        ),
      ]),
    ],
  ),
};
