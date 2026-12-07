import { turn, chooseWord, scenario, lesson, makeUnit } from './lesson_helpers.js';

export const N5_C5_UNITS = [
  makeUnit(
    'n5-u23',
    'N5',
    'Chaining Actions with 〜て',
    'Link morning routines, outfits, and sudden weather in order.',
    '〜て + next verb vs. それから — Chain actions smoothly step by step',
    [
      ['洗う', 'あらう', 'to wash (face, hands)'],
      ['磨く', 'みがく', 'to polish (shoes); to brush'],
      ['脱ぐ', 'ぬぐ', 'to take off (coat, clothes)'],
      ['上着', 'うわぎ', 'jacket / outer coat'],
      ['走る', 'はしる', 'to run'],
      ['曇る', 'くもる', 'to become cloudy'],
    ],
  ),
  makeUnit(
    'n5-u24',
    'N5',
    'Ongoing Actions & States with 〜ている',
    'Describe what friends are wearing, doing, and how they live.',
    '〜ている (ongoing action) vs. 〜ている (current state: wearing, knowing, married)',
    [
      ['着る', 'きる', 'to wear (top, jacket, shirt)'],
      ['かぶる', 'かぶる', 'to wear on the head (hat)'],
      ['掛ける', 'かける', 'to wear (glasses); to hang'],
      ['眼鏡', 'めがね', 'eyeglasses'],
      ['知る', 'しる', 'to know (知っている / 知りません)'],
      ['結婚', 'けっこん', 'marriage (結婚している)'],
    ],
  ),
  makeUnit(
    'n5-u25',
    'N5',
    'Giving Reasons: 〜から vs. 〜ので',
    'Explain why you’re late, lost an item, or need help in class.',
    '〜から (direct reason) vs. 〜ので (softer, polite circumstance)',
    [
      ['無くす', 'なくす', 'to lose (something)'],
      ['問題', 'もんだい', 'problem / question'],
      ['授業', 'じゅぎょう', 'class / lesson'],
      ['宿題', 'しゅくだい', 'homework'],
      ['漢字', 'かんじ', 'kanji character'],
      ['喫茶店', 'きっさてん', 'café / coffee shop'],
    ],
  ),
  makeUnit(
    'n5-u26',
    'N5',
    'Softening Contrast: 〜けど & 〜が',
    'Weigh tradeoffs, prices, and gentle turn-downs with counters.',
    '〜ですが / 〜ますが (polite contrast) vs. 〜けど / 〜だけど (casual contrast)',
    [
      ['一つ', 'ひとつ', 'one thing (native counter)'],
      ['二つ', 'ふたつ', 'two things'],
      ['一人', 'ひとり', 'one person'],
      ['二人', 'ふたり', 'two people'],
      ['沢山', 'たくさん', 'many / a lot'],
      ['少ない', 'すくない', 'few / a little'],
    ],
  ),
  makeUnit(
    'n5-u27',
    'N5',
    'Sampling Activities with 〜たり〜たり',
    'Share weekend chores, music practice, and vintage finds.',
    '〜たり〜たりします (habit) vs. 〜たり〜たりしました (past sampling)',
    [
      ['掃除する', 'そうじする', 'to clean / sweep'],
      ['洗濯', 'せんたく', 'laundry (洗濯する)'],
      ['料理', 'りょうり', 'cooking (料理する)'],
      ['練習する', 'れんしゅうする', 'to practice'],
      ['勉強する', 'べんきょうする', 'to study'],
      ['弾く', 'ひく', 'to play (guitar, strings)'],
    ],
  ),
  makeUnit(
    'n5-u28',
    'N5',
    'Order of Events: 〜てから vs. 〜前に',
    'Confirm calendar dates, clinic medicine timing, and step order.',
    '〜てから (after doing X) vs. 〜前に (before doing X)',
    [
      ['一日', 'ついたち', '1st day of the month'],
      ['一日', 'いちにち', 'one full day (duration)'],
      ['二日', 'ふつか', '2nd of the month / two days'],
      ['十日', 'とおか', '10th of the month / ten days'],
      ['二十日', 'はつか', '20th of the month / twenty days'],
      ['一週間', 'いっしゅうかん', 'one week (〜週間)'],
    ],
  ),
];

export const N5_C5_LESSONS = {
  'n5-u23': lesson(
    'A busy weekday morning',
    'Mika',
    'mika',
    '〜て · それから · 走って',
    [
      () =>
        turn(
          '毎朝/まいあさ/every_morning 起きて、/おきて/wake_up_and 何を/なにを/what するの？/するの/do_you_do|What do you do after waking up every morning?',
          'Chain your morning steps',
          ['顔を洗って、/かおをあらって/wash_my_face_and', '水を飲んで、/みずをのんで/drink_water_and'],
          [
            [
              '朝御飯を作ります/あさごはんをつくります/make_breakfast',
              'Use verb 〜て to chain actions in order: wash first, then make breakfast.',
            ],
            [
              'すぐ家を出ます/すぐいえをでます/leave_home_right_away',
              'Chaining 〜て with すぐ links two back-to-back steps with no break.',
            ],
          ],
          (x, w, f) => [
            `I ${x} ${f ? 'head straight out of the house' : 'make breakfast'}.`,
            f
              ? 'ええっ、/ええっ/whoa 朝御飯/あさごはん/breakfast は/-/as_for 食べないんだ！/たべないんだ/you_skip_it 大変だね！/たいへんだね/that’s_rough|Whoa, you skip breakfast! That’s rough!'
              : 'いいね！/いいね/nice 私も/わたしも/me_too 毎朝/まいあさ/every_morning パン/ぱん/bread と/-/and 卵/たまご/eggs を/-/object 食べるよ！/たべるよ/eat|Nice! I eat toast and eggs every morning too!',
            f ? 'shocked' : 'happy',
            f
              ? 'Mika is surprised that you skip breakfast and head straight out the door.'
              : 'Chaining 洗って with 作ります lays out your morning in crisp chronological order.',
          ],
        ),
      (h) =>
        turn(
          h[0].f === 1
            ? '朝/あさ/mornings は/-/as_for 忙しいんだね！/いそがしいんだね/so_busy 今/いま/now 部屋/へや/room が/-/subject 暖かいよ。/あたたかいよ/is_warm コート/こーと/coat や/-/or セーター/せーたー/sweater は/-/as_for どうする？/どうする/what_about|Your mornings are hectic! The room’s warm right now—what will you do with your coat or sweater?'
            : '部屋/へや/room の/-/of 中/なか/inside は/-/as_for 暖かいね！/あたたかいね/is_warm コート/こーと/coat や/-/or セーター/せーたー/sweater は/-/as_for どうする？/どうする/what_about|It’s warm inside the room! What will you do with your coat or sweater?',
          'Take off a layer and name the next step',
          ['コートを脱いで、/こーとをぬいで/take_off_my_coat_and', 'セーターを脱いで、/せーたーをぬいで/take_off_my_sweater_and'],
          [
            [
              'それから靴を磨きます/それからくつをみがきます/and_then_polish_my_shoes',
              'Add それから after 〜て to step cleanly to the next task (“and then…”).',
            ],
            [
              '椅子に置きます/いすにおきます/set_it_on_the_chair',
              '脱いで + 置きます chains two quick motions in one smooth sentence.',
            ],
          ],
          (x, w, f) => [
            `I’ll ${x} ${f ? 'set it on the chair' : 'then polish my shoes'}.`,
            f
              ? 'うん、/うん/yeah そこ/-/there に/-/on 置いて/おいて/leave_it いいよ！/いいよ/is_fine|Yeah, leaving it right there is totally fine!'
              : 'わあ、/わあ/oh それから/-/and_then 靴/くつ/shoes を/-/object 磨くんだ！/みがくんだ/polishing 綺麗になるね！/きれいになるね/they’ll_shine|Oh, polishing your shoes next! They’re going to shine!',
            'happy',
            f
              ? 'Chaining 脱いで with 置きます smoothly pairs taking off your layer and setting it down.'
              : 'それから cleanly marks “and then” between taking off your coat and polishing your shoes.',
          ],
        ),
      () =>
        turn(
          'あっ、/あっ/oh 空/そら/sky が/-/subject 曇ってきたよ！/くもってきたよ/is_clouding_over 駅/えき/station まで/-/to どう行く？/どういく/how_are_you_going|Oh, the sky is clouding over! How are you getting to the station?',
          'Chain leaving home with your pace',
          ['家を出て、/いえをでて/leave_home_and', '門を出て、/もんをでて/step_out_the_gate_and'],
          [
            [
              '駅まで走ります/えきまではしります/run_to_the_station',
              '出て + 走ります chains stepping outside and breaking into a run.',
            ],
            [
              '駅まで歩きます/えきまであるきます/walk_to_the_station',
              '出て + 歩きます chains stepping outside and walking calmly.',
            ],
          ],
          (x, w, f) => [
            `I’ll ${x} ${f ? 'walk to the station' : 'run to the station'}.`,
            f
              ? '空/そら/sky が/-/subject 暗いよ！/くらいよ/is_dark 傘/かさ/umbrella を/-/object かばん/-/bag に/-/in 入れて/いれて/pack_and 出かけてね！/でかけてね/head_out|The sky’s dark! Pack an umbrella in your bag before heading out!'
              : 'いいね！/いいね/good_call すぐ/-/soon 着くね。/つくね/you’ll_arrive 傘/かさ/umbrella も/-/too 忘れないでね！/わすれないでね/don’t_forget|Good call—you’ll get there fast! Don’t forget your umbrella too!',
            f ? 'expectant' : 'happy',
            f
              ? 'Mika reminds you to pack an umbrella if you’re walking under a darkening sky.'
              : 'Running right after leaving home beats the storm clouds.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜て、〜ます',
          slot: 'Verb て-form',
          attach: '+ next verb',
          feel: 'Chains actions in chronological order inside one sentence.',
          exampleStem: '顔を洗',
          exampleEnd: 'って',
          exampleAfter: '、朝御飯を作ります',
          exampleEn: 'I wash my face and make breakfast.',
        },
        {
          label: '〜て、それから〜',
          slot: 'Action 1 〜て',
          attach: '+ それから + Action 2',
          feel: 'Highlights the transition to the next step (“and then…”).',
          exampleStem: 'コートを脱いで、',
          exampleEnd: 'それから',
          exampleAfter: '靴を磨きます',
          exampleEn: 'I take off my coat, and then polish my shoes.',
        },
      ],
      moments: [
        {
          tag: 'MORNING ROUTINE',
          prompt: 'Mika: What do you do after waking up?',
          stem: '顔を洗',
          end: 'って',
          after: '、朝御飯を作ります',
          caption: 'First wash, then cook',
        },
        {
          tag: 'NEXT STEP',
          prompt: 'Mika: The room’s warm—coat off?',
          stem: 'コートを脱いで、',
          end: 'それから',
          after: '靴を磨きます',
          caption: 'Step clearly to the next task',
        },
      ],
    },
    [
      scenario('Trying on outfits', 'Shop clerk', 'clerk', 'Clothing shop mirror', 'transfer', [
        () =>
          turn(
            'いらっしゃいませ！/いらっしゃいませ/welcome こちらの/こちらの/this 白い/しろい/white シャツ/しゃつ/shirt と/-/and セーター、/せーたー/sweater いかがですか？/いかがですか/how_about|Welcome! How about this white shirt and sweater?',
            'Tell the clerk what you’ll try on',
            ['上着を脱いで、/うわぎをぬいで/take_off_my_jacket_and', 'コートを脱いで、/こーとをぬいで/take_off_my_coat_and'],
            [
              [
                '白いシャツを着ます/しろいしゃつをきます/put_on_the_white_shirt',
                '脱いで + 着ます chains taking off your outer layer and trying on the shirt.',
              ],
              [
                'それからセーターを着ます/それからせーたーをきます/and_then_put_on_the_sweater',
                'それから steps smoothly to putting on the next item.',
              ],
            ],
            (x, w, f) => [
              `I’ll ${x} ${f ? 'then put on the sweater' : 'put on the white shirt'}.`,
              f
                ? 'どうぞ！/どうぞ/go_ahead 新しい/あたらしい/new セーター/せーたー/sweater も/-/also すぐ/-/right 隣/となり/next_door に/-/at 並んでいますよ！/ならんでいますよ/are_lined_up|Go right ahead! The new sweaters are lined up right next to it too!'
                : 'どうぞ！/どうぞ/go_ahead 白い/しろい/white シャツ/しゃつ/shirt は/-/as_for とても/とても/really 綺麗ですね！/きれいですね/looks_sharp|Go right ahead! That white shirt looks really sharp!',
              'happy',
              f
                ? 'それから links taking off your outer layer straight to trying on the sweater.'
                : 'Chaining 脱いで with 着ます keeps your try-on sequence clear.',
            ],
          ),
        chooseWord(
          (h) =>
            turn(
              h[0].f === 1
                ? 'セーター/せーたー/sweater も/-/also いいですね！/いいですね/nice_pick こちらの/こちらの/these スカート/すかーと/skirts や/-/or ズボン/ずぼん/trousers も/-/too 安いですよ。/やすいですよ/are_on_sale|Nice pick on the sweater too! These skirts and trousers are on sale as well.'
                : '白い/しろい/white シャツ/しゃつ/shirt と/-/with 一緒に、/いっしょに/together スカート/すかーと/skirts や/-/or ズボン/ずぼん/trousers は/-/as_for いかがですか？/いかがですか/how_about|To go with the white shirt, how about a skirt or trousers?',
              'Pick what to buy before heading home',
              ['黒いスカートを買って、/くろいすかーとをかって/buy_the_black_skirt_and', '黒いズボンを買って、/くろいずぼんをかって/buy_the_black_trousers_and'],
              [
                [
                  'それから帰ります/それからかえります/then_head_home',
                  '買って + それから帰ります wraps up your shopping trip smoothly.',
                ],
                [
                  'それから靴下も買います/それからくつしたもかいます/then_buy_socks_too',
                  '買って + それから買います chains two items on your shopping list.',
                ],
              ],
              (x, w, f) => [
                `I’ll ${x} ${f ? 'then buy socks too' : 'then head home'}.`,
                (w ? '黒いズボン/くろいずぼん/black_trousers' : '黒いスカート/くろいすかーと/black_skirt') +
                  ' ですね！/ですね/got_it ありがとうございます！/ありがとうございます/thank_you|' +
                  (w ? 'Black trousers' : 'A black skirt') +
                  ' it is! Thank you very much!',
                'happy',
                'Both スカート and ズボン slot right into the same 〜て chain.',
              ],
            ),
          'Pick what to add before heading home',
          0,
        ),
      ]),
      scenario('Calling Ken before the bus', 'Ken', 'ken', 'Morning phone call', 'transfer', [
        () =>
          turn(
            'もしもし！/もしもし/hello 電話/でんわ/call ありがとう！/ありがとう/thanks 今日/きょう/today は/-/as_for 曇り/くもり/cloudy_weather だね。/だね/it_is これから/これから/from_now どう来る？/どうくる/how_are_you_coming|Hello! Thanks for calling! It’s cloudy today. How are you heading over?',
            'Tell Ken how you’re heading over',
            ['今家を出て、/いまいえをでて/leave_home_now_and', '傘を持って、/かさをもって/grab_an_umbrella_and'],
            [
              [
                '駅まで歩きます/えきまであるきます/walk_to_the_station',
                'Verb 〜て links your first step straight into walking to the station.',
              ],
              [
                'それからバスに乗ります/それからばすにのります/and_then_take_the_bus',
                'それから moves smoothly to the next leg of your commute.',
              ],
            ],
            (x, w, f) => [
              `I’ll ${x} ${f ? 'then take the bus' : 'walk to the station'}.`,
              f
                ? 'わかった！/わかった/got_it じゃあ/-/then 駅/えき/station の/-/of 前/まえ/front で/-/at 会おうね！/あおうね/let’s_meet|Got it! Let’s meet in front of the station then!'
                : 'わかった！/わかった/got_it じゃあ/-/then 駅/えき/station の/-/of 出口/でぐち/exit で/-/at 待つよ！/まつよ/I’ll_wait|Got it! I’ll wait at the station exit then!',
              'happy',
              '〜て chains your first step smoothly right into the next leg of your trip.',
            ],
          ),
        (h) =>
          turn(
            h[0].f === 1
              ? 'バス/ばす/bus を/-/object 降りて、/おりて/get_off_and どこへ/どこへ/where 行こうか？/いこうか/shall_we_go|After getting off the bus, where should we go?'
              : '駅/えき/station の/-/of 近く/ちかく/near に/-/at 新しい/あたらしい/new パン屋/ぱんや/bakery があるよ！/があるよ/there_is 今日/きょう/today は/-/as_for どうする？/どうする/what_shall_we_do|There’s a new bakery near the station! What should we do today?',
            'Chain grabbing a treat with your hangout',
            ['熱いコーヒーを買って、/あついこーひーをかって/buy_hot_coffee_and', '甘いパンを買って、/あまいぱんをかって/buy_sweet_bread_and'],
            [
              [
                '公園を歩きましょう/こうえんをあるきましょう/walk_through_the_park',
                '買って + 歩きましょう chains grabbing something warm and taking a stroll together.',
              ],
              [
                'それから図書館へ行きましょう/それからとしょかんへいきましょう/then_go_to_the_library',
                'それから cleanly marks the next stop.',
              ],
            ],
            (x, w, f) => [
              `Let’s ${x} ${f ? 'then go to the library' : 'walk through the park'}.`,
              f
                ? 'いいね！/いいね/sounds_good 静かな/しずかな/quiet 図書館/としょかん/library で/-/at 本/ほん/books を/-/object 読もう！/よもう/let’s_read|Sounds good! Let’s read in the quiet library!'
                : 'いいね！/いいね/nice 曇り/くもり/cloudy_weather の/-/on 朝/あさ/morning の/-/of 散歩、/さんぽ/walk 好きだよ！/すきだよ/I_love_it|Nice! I love a morning stroll on a cloudy day!',
              'happy',
              'Chaining 買って with 歩きましょう or それから行きましょう plans two stops in one natural breath.',
            ],
          ),
      ]),
      scenario('Snow stops the train', 'Ken', 'ken', 'Snowy train platform', 'recall', [
        () =>
          turn(
            '大変！/たいへん/oh_no 雪/ゆき/snow が/-/subject 降って、/ふって/fell_and 電車/でんしゃ/train が/-/subject 止まったよ！/とまったよ/stopped どうしよう？/どうしよう/what_should_we_do|Oh no, it snowed and the train stopped! What should we do?',
            'Chain your next two steps',
            ['会社に電話をかけて、/かいしゃにでんわをかけて/call_the_office_and', 'かばんを持って、/かばんをもって/grab_my_bag_and'],
            [
              [
                '少しここで待ちます/すこしここでまちます/wait_here_a_bit',
                'Verb 〜て + 待ちます chains calling or grabbing your things with waiting it out.',
              ],
              [
                '駅を出て走ります/えきをでてはしります/leave_the_station_and_run',
                '出て + 走ります links stepping out of the station straight into a run.',
              ],
            ],
            (x, w, f) => [
              `I’ll ${x} ${f ? 'leave the station and run' : 'wait here a bit'}.`,
              f
                ? 'ええっ、/ええっ/whoa 雪/ゆき/snow の/-/in 中/なか/middle を/-/through 走るんだ！/はしるんだ/running 元気だね！/げんきだね/so_energetic|Whoa, running through the snow! That’s bold!'
                : 'そうだね！/そうだね/right 少し/すこし/a_bit ここで/ここで/here 待とう！/まとう/let’s_wait|Right! Let’s wait here a little!',
              f ? 'shocked' : 'happy',
              f
                ? 'Ken is stunned you’re willing to sprint through the snowfall.'
                : '電話をかけて uses pure kana かける for calling, and 〜て chains smoothly into waiting.',
            ],
          ),
        (h) =>
          turn(
            h[0].f === 1
              ? 'わあ、/わあ/whew 走って/はしって/from_running 会社/かいしゃ/office まで/-/all_the_way 来たね！/きたね/we_made_it 部屋/へや/room が/-/subject 暖かいよ。/あたたかいよ/is_warm どうする？/どうする/what_now|Whew, we ran all the way to the office! The room’s warm—what’ll you do now?'
              : '駅/えき/station の/-/of 食堂/しょくどう/diner は/-/as_for 暖かいね！/あたたかいね/is_warm 雪/ゆき/snow の/-/in 中/なか/middle は/-/as_for 寒かったね。/さむかったね/was_cold どうする？/どうする/what_now|The station diner is so warm! It was freezing out in the snow. What’ll you do now?',
            'Chain warming up indoors',
            ['コートを脱いで、/こーとをぬいで/take_off_my_coat_and', '上着を脱いで、/うわぎをぬいで/take_off_my_jacket_and'],
            [
              [
                '熱い紅茶を飲みます/あついこうちゃをのみます/drink_hot_tea',
                '脱いで + 飲みます chains shedding snowy layers and warming up.',
              ],
              [
                'それから手を洗います/それからてをあらいます/then_wash_my_hands',
                'それから cleanly sequences taking off your coat and washing up.',
              ],
            ],
            (x, w, f) => [
              `I’ll ${x} ${f ? 'then wash my hands' : 'drink hot tea'}.`,
              f
                ? 'そうだね、/そうだね/right 俺も/おれも/I_too 手/て/hands を/-/object 洗って/あらって/wash_and 熱い/あつい/hot 紅茶/こうちゃ/tea を/-/object 飲むよ！/のむよ/will_drink|Right, I’ll wash my hands and have hot tea too!'
                : 'いいね！/いいね/nice 寒い/さむい/cold 日/ひ/day の/-/on 紅茶、/こうちゃ/tea 一番/いちばん/the_best だね！/だね/is|Nice! Hot tea on a cold day is the absolute best!',
              'happy',
              '〜て chains shedding winter layers smoothly into warming up indoors.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u24': lesson(
    'Spotting friends outside',
    'Ken',
    'ken',
    '〜ている · 着ている · 知らない',
    [
      () =>
        turn(
          'あそこに/あそこに/over_there いる/-/is 人、/ひと/person 誰/だれ/who かな？/かな/I_wonder 赤い/あかい/red 服/ふく/outfit だね！/だね/right|Who’s that person over there? The one in red!',
          'Say what they are wearing right now',
          ['赤い上着を/あかいうわぎを/a_red_jacket', '赤いコートを/あかいこーとを/a_red_coat'],
          [
            [
              '着ています/きています/is_wearing',
              '着ています describes the current state of wearing a top or jacket.',
            ],
            [
              '脱いでいます/ぬいでいます/is_taking_off',
              '脱いでいます describes an action happening right in front of your eyes.',
            ],
          ],
          (x, w, f) => [
            `They are ${f ? 'taking off' : 'wearing'} ${x}.`,
            f
              ? '本当だ、/ほんとうだ/you’re_right 暖かいね！/あたたかいね/it’s_warm 黒い/くろい/black 帽子/ぼうし/hat も/-/also かぶっているよ！/かぶっているよ/is_wearing|You’re right, it’s warm out! They’re wearing a black hat too!'
              : 'ああ、/ああ/oh 黒い/くろい/black 帽子/ぼうし/hat も/-/also かぶっているね！/かぶっているね/is_wearing|Oh, and they’re wearing a black hat too!',
            'happy',
            f
              ? '脱いでいます shows an action in progress, while かぶっている shows the hat is already on.'
              : 'For clothes, 着ています and かぶっています describe the current state of wearing them.',
          ],
        ),
      () =>
        turn(
          'あっ、/あっ/oh こっち/こっち/this_way に/-/toward 来たよ！/きたよ/coming よく/よく/clearly 見えるね。/みえるね/can_see|Oh, they’re coming this way! You can see them clearly now.',
          'Confirm what they have on right now',
          ['丸い眼鏡を掛けて/まるいめがねをかけて/wearing_round_glasses', '青い傘を差して/あおいかさをさして/holding_a_blue_umbrella'],
          [
            [
              'います/-/is_(right_now)',
              '眼鏡を掛ける and 傘を差す both use 〜ています for the current state.',
            ],
            [
              'いません/-/is_not_(right_now)',
              '〜ていません says that state is not true right now.',
            ],
          ],
          (x, w, f) => [
            `They ${f ? 'aren’t' : 'are'} ${x}.`,
            w
              ? f
                ? 'あ、/あ/oh 違った！/ちがった/my_mistake でも/-/but 丸い/まるい/round 眼鏡/めがね/glasses は/-/as_for 掛けているよ！/かけているよ/is_wearing|Oh, my mistake! They’re wearing round glasses though!'
                : '本当だ！/ほんとうだ/you’re_right 丸い/まるい/round 眼鏡/めがね/glasses も/-/also 掛けているよ！/かけているよ/is_wearing|You’re right! And they’re wearing round glasses too!'
              : f
                ? 'あ、/あ/oh 違った！/ちがった/my_mistake でも/-/but 青い/あおい/blue 傘/かさ/umbrella は/-/as_for 差しているよ！/さしているよ/is_holding_open|Oh, my mistake! They’re holding a blue umbrella open though!'
                : '本当だ！/ほんとうだ/you’re_right 青い/あおい/blue 傘/かさ/umbrella も/-/also 差しているよ！/さしているよ/is_holding_open|You’re right! And they’re holding a blue umbrella open too!',
            f ? 'expectant' : 'happy',
            f
              ? 'Ken realizes he misread them from afar, while spotting another detail.'
              : '眼鏡を掛けている and 傘を差している both describe wearable or held states.',
          ],
        ),
      () =>
        turn(
          'あっ！/あっ/oh 銀行/ぎんこう/bank に/-/at 勤めている/つとめている/works_at 友達/ともだち/friend だよ！/だよ/it_is 知っている？/しっている/do_you_know|Oh! That’s my friend who works at the bank! Do you know them?',
          'Say whether you know them',
          ['あの人は/あのひとは/that_person', 'その友達は/そのともだちは/that_friend'],
          [
            [
              '知っています/しっています/I_know',
              'Knowing someone is a state in Japanese, so use 知っています (not 知ります).',
            ],
            [
              '知りません/しりません/I_don’t_know',
              'The negative of 知っています is 知りません — never 知っていません!',
            ],
          ],
          (x, w, f) => [
            `I ${f ? 'don’t ' : ''}know ${x}.`,
            f
              ? 'そうか！/そうか/I_see 去年/きょねん/last_year 結婚した/けっこんした/got_married いい/いい/great 友達/ともだち/friend だよ！/だよ/is|I see! They’re a great friend of mine who got married last year!'
              : 'おお、/おお/oh 知っているんだ！/しっているんだ/you_know_them 去年/きょねん/last_year 結婚して、/けっこんして/got_married_and 今/いま/now とても/とても/very 元気だよ！/げんきだよ/doing_great|Oh, you know them! They got married last year and they’re doing great now!',
            'happy',
            f
              ? '知りません cleanly says you don’t know them, so Ken fills you in.'
              : '知っています expresses the state of knowing, just like 結婚している and 勤めている.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜ています (state)',
          slot: 'Wear / state verb',
          attach: '+ ています',
          feel: 'Describes a current state: wearing clothes, glasses, holding an umbrella, or knowing.',
          exampleStem: '赤い上着を',
          exampleEnd: '着ています',
          exampleEn: 'They are wearing a red jacket.',
        },
        {
          label: '知っています / 知りません',
          slot: 'Topic は',
          attach: '+ 知っています / 知りません',
          feel: 'Use 知っています for “I know,” but drop ている in the negative: 知りません.',
          exampleStem: 'あの人は',
          exampleEnd: '知りません',
          exampleEn: 'I don’t know that person.',
        },
      ],
      moments: [
        {
          tag: 'WEARING NOW',
          prompt: 'Ken: Who’s that in the red jacket?',
          stem: '赤い上着を',
          end: '着ています',
          caption: 'Current wearable state',
        },
        {
          tag: 'DON’T KNOW',
          prompt: 'Ken: Do you know my bank friend?',
          stem: 'あの人は',
          end: '知りません',
          caption: 'Negative drops ている',
        },
      ],
    },
    [
      scenario('By the park pond', 'Mika', 'mika', 'Park bench by the pond', 'transfer', [
        () =>
          turn(
            'わあ！/わあ/whoa 可愛い/かわいい/cute 鳥/とり/bird が/-/subject いるよ！/いるよ/is_there 今/いま/now 何を/なにを/what しているの？/しているの/is_it_doing|Whoa, there’s a cute bird! What’s it doing right now?',
            'Report an action happening right now',
            ['白い鳥が/しろいとりが/the_white_bird', '小さい鳥が/ちいさいとりが/the_small_bird'],
            [
              [
                '空を飛んでいます/そらをとんでいます/is_flying_in_the_sky',
                'Ongoing action in progress right now: 飛ぶ → 飛んでいます.',
              ],
              [
                '池のそばで鳴いています/いけのそばでないています/is_chirping_by_the_pond',
                'Ongoing action in progress right now: 鳴く → 鳴いています.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The small bird' : 'The white bird'} ${f ? 'is chirping by the pond' : 'is flying in the sky'}.`,
              f
                ? '可愛いね！/かわいいね/so_cute すぐ/-/right 近く/ちかく/nearby で/-/at 鳴いているよ！/ないているよ/is_chirping|So cute! It’s chirping right nearby!'
                : '本当だ！/ほんとうだ/you’re_right 高い/たかい/high 空/そら/sky を/-/through 綺麗に/きれいに/gracefully 飛んでいるね！/とんでいるね/is_flying|You’re right! It’s flying so gracefully high across the sky!',
              'happy',
              'Both 飛んでいます and 鳴いています describe live actions unfolding right now.',
            ],
          ),
        chooseWord(
          () =>
            turn(
              '公園/こうえん/park には/には/in 色々な/いろいろな/all_kinds_of 動物/どうぶつ/animals が/-/subject いるね！/いるね/there_are あっ、/あっ/oh あの/あの/that 犬、/いぬ/dog 今/いま/now 何を/なにを/what しているの？/しているの/is_it_doing|There are all kinds of animals in the park! Oh, what’s that dog doing right now?',
              'Describe where the dog is playing',
              ['太い木のそばで/ふといきのそばで/by_the_thick_tree', '細い木のそばで/ほそいきのそばで/by_the_slender_tree'],
              [
                [
                  '楽しく遊んでいます/たのしくあそんでいます/is_happily_playing',
                  '遊んでいます describes an ongoing action happening right now.',
                ],
                [
                  '静かに寝ています/しずかにねています/is_sleeping_quietly',
                  '寝ています describes the ongoing state of being asleep.',
                ],
              ],
              (x, w, f) => [
                `It ${f ? 'is sleeping' : 'is happily playing'} ${x}.`,
                w
                  ? '本当だ！/ほんとうだ/true 細い/ほそい/slender 木/き/tree の/-/of そば/-/beside で/-/at とても/とても/really 元気だね！/げんきだね/energetic|True! It’s so energetic over by the slender tree!'
                  : '本当だ！/ほんとうだ/true 太い/ふとい/thick 木/き/tree の/-/of そば/-/beside で/-/at とても/とても/really 元気だね！/げんきだね/energetic|True! It’s so energetic over by the thick tree!',
                'happy',
                '太い (thick) and 細い (slender) pair directly with ongoing 〜ている.',
              ],
            ),
          'Describe the dog you spotted',
          0,
        ),
      ]),
      scenario('Caught in a sudden breeze', 'Mika', 'mika', 'Outside the station exit', 'transfer', [
        () =>
          turn(
            'わあ、/わあ/whoa 強い/つよい/strong 風/かぜ/wind が/-/subject 吹いているよ！/ふいているよ/is_blowing 雨/あめ/rain は/-/as_for どう？/どう/how_is_it|Whoa, a strong wind is blowing! How’s the rain?',
            'Report whether it is raining now',
            ['外は今、/そとはいま/outside_right_now', '駅前は今、/えきまえはいま/in_front_of_the_station_right_now'],
            [
              [
                '弱い雨が降っています/よわいあめがふっています/light_rain_is_falling',
                'Ongoing weather uses 〜ている: 降っています.',
              ],
              [
                '雨は降っていません/あめはふっていません/it_is_not_raining',
                '〜ていません says an action or weather event is not happening right now.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'In front of the station right now,' : 'Outside right now,'} ${f ? 'it isn’t raining' : 'light rain is falling'}.`,
              f
                ? 'よかった！/よかった/phew まだ/-/yet 傘/かさ/umbrella は/-/as_for いらないね！/いらないね/not_needed|Phew! We don’t need umbrellas yet!'
                : 'じゃあ、/じゃあ/then すぐ/-/right_away 傘/かさ/umbrella を/-/object 差そう！/さそう/let’s_open|Then let’s open our umbrellas right away!',
              f ? 'happy' : 'expectant',
              f
                ? '降っていません tells Mika it isn’t raining right now.'
                : '降っています tells Mika light rain is actively falling right now.',
            ],
          ),
        (h) =>
          turn(
            h[0].f === 1
              ? '風/かぜ/wind が/-/subject 涼しいね！/すずしいね/is_cool 上着/うわぎ/jacket や/-/or セーター、/せーたー/sweater 着ているの？/きているの/are_you_wearing|That breeze is cool! Are you wearing a jacket or sweater?'
              : '雨/あめ/rain の/-/on 日/ひ/day は/-/as_for 涼しいね！/すずしいね/gets_chilly 上着/うわぎ/jacket や/-/or セーター、/せーたー/sweater 着ているの？/きているの/are_you_wearing|Rainy days get chilly! Are you wearing a jacket or sweater?',
            'Tell Mika what you have on or packed',
            ['薄い上着を/うすいうわぎを/a_thin_jacket', '厚いセーターを/あついせーたーを/a_thick_sweater'],
            [
              [
                '着ています/きています/I’m_wearing',
                '着ています expresses the state of currently wearing a top or jacket.',
              ],
              [
                'かばんに入れています/かばんにいれています/I_have_packed_in_my_bag',
                '入れています expresses the resultant state of having it tucked inside your bag.',
              ],
            ],
            (x, w, f) => [
              f ? `I have ${x} packed in my bag.` : `I’m wearing ${x}.`,
              f
                ? 'いいね！/いいね/good_call かばん/かばん/bag に/-/in あって/あって/having よかったね！/よかったね/good_thing|Good call! Glad you have it in your bag!'
                : w
                  ? '厚い/あつい/thick セーター/せーたー/sweater は/-/as_for とても/とても/really 暖かいね！/あたたかいね/warm|A thick sweater is super warm!'
                  : '薄い/うすい/thin 上着/うわぎ/jacket は/-/as_for 軽くて/かるくて/light_and いいね！/いいね/great|A thin jacket is light and great!',
              'happy',
              'Both 着ています and 入れています use 〜ている to describe a current state.',
            ],
          ),
      ]),
      scenario('New colleague in the lobby', 'Manager', 'boss', 'Office lobby', 'recall', [
        () =>
          turn(
            'あそこに/あそこに/over_there 立っている/たっている/standing 若い/わかい/young 人/ひと/person は/-/as_for アメリカ人/あめりかじん/American だよ。/だよ/is 今月/こんげつ/this_month から/から/from この/この/this 会社/かいしゃ/company に/-/at 勤めているんだ！/つとめているんだ/started_working もう/-/already 知っている？/しっている/do_you_know|That young person standing over there is American. They started working at this company this month! Do you know them already?',
            'Tell your manager whether you know them',
            ['あの若い人は/あのわかいひとは/that_young_person', 'あのアメリカ人は/あのあめりかじんは/that_American'],
            [
              [
                '知っています/しっています/I_know_them',
                'Use 知っています for the current state of knowing someone.',
              ],
              [
                '知りません/しりません/I_don’t_know_them',
                'Drop ている in the negative: 知りません.',
              ],
            ],
            (x, w, f) => [
              `I ${f ? 'don’t ' : ''}know ${x}.`,
              f
                ? 'そうか！/そうか/I_see この/この/this りっぱな/りっぱな/splendid 建物/たてもの/building で/-/in 一緒に/いっしょに/together 働く/はたらく/working 新しい/あたらしい/new 人/ひと/person だよ！/だよ/is|I see! They’re a new colleague working with us in this splendid building!'
                : 'お、/お/oh 早いね！/はやいね/that’s_quick この/この/this りっぱな/りっぱな/splendid 建物/たてもの/building が/-/subject 好きだと言っていたよ！/すきだといっていたよ/said_they_like|Oh, that was quick! They said they love this splendid building!',
              'happy',
              '知っています vs. 知りません is an essential N5 state-verb pair.',
            ],
          ),
        (h) =>
          h[0].f === 1
            ? turn(
                'あっ、/あっ/oh あの/あの/that 人、/ひと/person 今/いま/now 何を/なにを/what しているのかな？/しているのかな/wonder_what_they’re_doing|Oh, I wonder what they’re doing over there right now.',
                'Report what you see them doing',
                ['あの若い人は/あのわかいひとは/that_young_person', 'あのアメリカ人は/あのあめりかじんは/that_American'],
                [
                  [
                    '電話をかけています/でんわをかけています/is_making_a_phone_call',
                    'Ongoing action in progress right now: かける → かけています.',
                  ],
                  [
                    '本を読んでいます/ほんをよんでいます/is_reading_a_book',
                    'Ongoing action in progress right now: 読む → 読んでいます.',
                  ],
                ],
                (x, w, f) => [
                  `${w ? 'That American' : 'That young person'} ${f ? 'is reading a book' : 'is making a phone call'}.`,
                  f
                    ? '本当だ！/ほんとうだ/you’re_right 静かに/しずかに/quietly 読んでいるね！/よんでいるね/is_reading 後で/あとで/later 一緒に/いっしょに/together 話そうね！/はなそうね/let’s_chat|You’re right! They’re reading quietly. Let’s go chat together later!'
                    : '本当だ！/ほんとうだ/you’re_right 忙しそうだね！/いそがしそうだね/looks_busy 後で/あとで/later 一緒に/いっしょに/together 話そうね！/はなそうね/let’s_chat|You’re right! They look busy. Let’s go chat together later!',
                  'happy',
                  'Since you haven’t met them yet, you describe their live ongoing action with 〜ています.',
                ],
              )
            : turn(
                'へえ！/へえ/oh その/その/that 人/ひと/person は/-/as_for もう/-/already 結婚/けっこん/marriage しているの？/しているの/are_they_married|Oh! Are they married already?',
                'Report their marital status',
                ['その人は/そのひとは/that_person', 'あの若い人は/あのわかいひとは/that_young_person'],
                [
                  [
                    'もう結婚しています/もうけっこんしています/is_already_married',
                    '結婚しています means “is married” (current state).',
                  ],
                  [
                    'まだ結婚していません/まだけっこんしていません/is_not_married_yet',
                    'まだ + 〜ていません means “not yet married.”',
                  ],
                ],
                (x, w, f) => [
                  `${w ? 'That young person' : 'That person'} ${f ? 'is not married yet' : 'is already married'}.`,
                  f
                    ? 'そうなんだ！/そうなんだ/I_see 仕事/しごと/work も/-/also 毎日/まいにち/every_day 楽しそうだね！/たのしそうだね/seems_fun|I see! They seem to enjoy work every day too!'
                    : 'わあ、/わあ/wow もう/-/already 結婚/けっこん/marriage しているんだ！/しているんだ/is_married 楽しい/たのしい/happy 毎日/まいにち/every_day だね！/だね/it_is|Wow, married already! Sounds like a happy life!',
                  'happy',
                  '結婚している and 勤めている both express ongoing life states.',
                ],
              ),
      ]),
    ],
  ),

  'n5-u25': lesson(
    'Explaining why you’re late',
    'Manager',
    'boss',
    '〜から · 〜ので · なので',
    [
      () =>
        turn(
          '遅いね！/おそいね/you’re_late どうしたの？/どうしたの/what_happened|You’re late! What happened?',
          'Explain why you’re late',
          ['切符を無くした/きっぷをなくした/lost_my_ticket', '鍵を無くした/かぎをなくした/lost_my_key'],
          [
            [
              'ので、遅くなりました/ので、おそくなりました/so_I_got_here_late_(soft)',
              'Use 〜ので for a softer, humbler explanation when apologizing.',
            ],
            [
              'から、遅くなりました/から、おそくなりました/because_so_I_was_late_(direct)',
              'Direct 〜から can sound defensive when giving an excuse to your manager.',
            ],
          ],
          (x, w, f) => [
            `I’m late ${f ? 'because I' : 'since I'} ${x}.`,
            f
              ? 'うーん、/うーん/hmm それは/-/that 困るな…/こまるな/is_a_problem 明日/あした/tomorrow は/-/as_for もっと/-/more 早く/はやく/early 来てね。/きてね/please_come|Hmm, that’s a problem… Please come earlier tomorrow.'
              : 'そうか、/そうか/I_see 大変だったね。/たいへんだったね/that’s_rough よし、/よし/alright すぐ/-/right_away 仕事/しごと/work を/-/object しよう！/しよう/let’s_get_to|I see, that’s rough. Alright, let’s get right to work!',
            f ? 'unimpressed' : 'happy',
            f
              ? 'Direct 〜から sounded a bit defensive to your manager. 〜ので softens an apology.'
              : '〜ので frames your mishap calmly and humbly, so your manager moves right on.',
          ],
        ),
      () =>
        turn(
          'あ、/あ/oh 今/いま/now ニュース/にゅーす/news で/-/on 言っているよ。/いっているよ/talking_about 電車/でんしゃ/train も/-/also 何か/なにか/some 問題/もんだい/problem が/-/subject あるの？/あるの/is_there|Oh, they’re talking about it on the news right now. Is there some problem with the trains too?',
          'Explain the commute issue politely',
          ['電車が止まった/でんしゃがとまった/the_train_stopped', '雪が降った/ゆきがふった/it_snowed'],
          [
            [
              'ので、バスにしました/ので、ばすにしました/so_I_took_the_bus_(soft)',
              '〜ので presents an external situation objectively and politely.',
            ],
            [
              'から、バスにしました/から、ばすにしました/because_so_I_took_the_bus_(direct)',
              '〜から sounds slightly abrupt with a supervisor.',
            ],
          ],
          (x, w, f) => [
            `${f ? 'Because' : 'Since'} ${x}, I took the bus.`,
            f
              ? 'ああ、/ああ/oh わかったよ。/わかったよ/got_it バス/ばす/the_bus は/-/as_for 時間/じかん/time が/-/subject かかるね。/かかるね/takes_a_while|Oh, got it. The bus takes a while, huh.'
              : 'なるほど、/なるほど/I_see ニュース/にゅーす/the_news と/-/as 同じ/おなじ/the_same だね！/だね/it_is 大変だったね。/たいへんだったね/that_was_rough|I see, just like the news said! That was rough.',
            f ? 'unimpressed' : 'happy',
            f
              ? '〜から made the update sound a little curt; 〜ので sounds calmer at work.'
              : '〜ので makes switching to the bus sound calm and matter-of-fact.',
          ],
        ),
      () =>
        turn(
          'じゃあ、/じゃあ/alright 箱/はこ/boxes に/-/on 番号/ばんごう/number の/-/of 紙/かみ/slips を/-/object 貼ってね。/はってね/please_stick_on 袋/ふくろ/bags の/-/of 口/くち/tops も/-/also 締めてね。/しめてね/tie_shut|Alright, stick the number slips on the boxes, please. Tie the bags shut too.',
          'Give a noun-based reason politely',
          ['大切な番号/たいせつなばんごう/an_important_number', '会社の荷物/かいしゃのにもつ/company_luggage'],
          [
            [
              'なので、すぐ貼ります/なので、すぐはります/so_I’ll_stick_them_right_away',
              'After a noun or な-adjective, add な before ので: なので.',
            ],
            [
              'だから、すぐ貼ります/だから、すぐはります/because_so_I’ll_stick_them_right_away',
              'After a noun or な-adjective, から takes だ (だから), which sounds casual.',
            ],
          ],
          (x, w, f) => [
            `${f ? 'Because it’s' : 'Since it’s'} ${x}, I’ll stick them on right away.`,
            f
              ? 'うん、/うん/yeah お願いね。/おねがいね/please_do 番号/ばんごう/numbers は/-/as_for 忘れないでね。/わすれないでね/don’t_forget|Yeah, please do. Don’t forget the numbers.'
              : 'ありがとう！/ありがとう/thanks 袋/ふくろ/the_bags も/-/also 綺麗に/きれいに/neatly 締めてね！/しめてね/tie_shut|Thanks! Tie the bags shut neatly too!',
            f ? 'unimpressed' : 'happy',
            f
              ? 'だから feels a bit casual for the office; なので is the smoother polite match.'
              : 'Noun + なので gives a crisp, courteous reason.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜ので (soft / polite)',
          slot: 'Plain form / Noun な',
          attach: '+ ので',
          feel: 'Presents a reason gently as an objective circumstance—ideal for apologies and work.',
          exampleStem: '切符を無くした',
          exampleEnd: 'ので',
          exampleAfter: '、遅くなりました',
          exampleEn: 'Since I lost my ticket, I got here late.',
        },
        {
          label: '〜から (direct)',
          slot: 'Plain form / Noun だ',
          attach: '+ から',
          feel: 'States a direct personal reason—natural with friends, but can sound blunt to a boss.',
          exampleStem: '切符を無くした',
          exampleEnd: 'から',
          exampleAfter: '、遅くなりました',
          exampleEn: 'I got here late because I lost my ticket.',
        },
      ],
      moments: [
        {
          tag: 'SOFT APOLOGY',
          prompt: 'Manager: Why are you late?',
          stem: '切符を無くした',
          end: 'ので',
          after: '、遅くなりました',
          caption: 'Humble and calm',
        },
        {
          tag: 'DIRECT REASON',
          prompt: 'Manager: Problem with the trains?',
          stem: '電車が止まった',
          end: 'から',
          after: '、バスにしました',
          caption: 'Direct personal cause',
        },
      ],
    },
    [
      scenario('After Japanese class', 'Teacher', 'editor', 'Classroom front desk', 'transfer', [
        () =>
          turn(
            '今日/きょう/today の/-/of 授業、/じゅぎょう/class 十/じゅう/ten ページ/ぺーじ/page の/-/on 問題/もんだい/question は/-/as_for どうだった？/どうだった/how_was_it|How was the question on page ten in today’s class?',
            'Ask your teacher politely for help',
            ['この漢字の意味が難しい/このかんじのいみがむずかしい/this_kanji’s_meaning_is_hard', 'この問題が難しい/このもんだいがむずかしい/this_question_is_hard'],
            [
              [
                'ので、教えてください/ので、おしえてください/so_please_explain_it',
                '〜ので softens a polite request to a teacher.',
              ],
              [
                'から、教えてください/から、おしえてください/because_so_explain_it',
                '〜から before a request can feel slightly demanding.',
              ],
            ],
            (x, w, f) => [
              `${f ? 'Because' : 'Since'} ${x}, please explain it to me.`,
              f
                ? 'うん、/うん/okay わかったよ。/わかったよ/alright 少し/すこし/a_moment 待ってね。/まってね/wait_a_sec|Okay, alright. Give me a second.'
                : 'いいよ！/いいよ/gladly すぐ/-/right_now 教えるね！/おしえるね/I’ll_explain|Gladly! I’ll explain it right now!',
              f ? 'expectant' : 'happy',
              f
                ? '〜から before ください feels slightly pushy; 〜ので makes requests much warmer.'
                : '〜ので pairs naturally with polite requests like 教えてください.',
            ],
          ),
        () =>
          turn(
            '難しい/むずかしい/hard 漢字/かんじ/kanji が/-/subject 多くて/おおくて/so_many_so 大変だね。/たいへんだね/it’s_tough うちで/うちで/at_home どうしているの？/どうしているの/what_do_you_do|It’s tough with so many hard kanji. What do you do at home?',
            'Explain how you use a dictionary',
            ['漢字の意味が分からない/かんじのいみがわからない/I_don’t_understand_the_kanji’s_meaning', '言葉が難しい/ことばがむずかしい/the_words_are_hard'],
            [
              [
                'ので、字引を引きます/ので、じびきをひきます/so_I_look_them_up_in_a_dictionary',
                '字引を引く means to look words up in a dictionary; 〜ので keeps the tone gentle.',
              ],
              [
                'から、字引を引きます/から、じびきをひきます/because_so_I_look_them_up',
                '〜から states the direct reason plainly.',
              ],
            ],
            (x, w, f) => [
              `${f ? 'Because' : 'Since'} ${x}, I look them up in a dictionary.`,
              f
                ? 'なるほど、/なるほど/I_see 字引/じびき/a_dictionary は/-/as_for 便利/べんり/handy だね！/だね/it_is|I see, a dictionary sure is handy!'
                : 'いいね！/いいね/great 自分で/じぶんで/yourself 字引/じびき/a_dictionary を/-/object 引く/ひく/looking_up のは/-/doing とても/とても/really いいよ！/いいよ/is_great|Great! Looking words up in a dictionary yourself is a great habit!',
              f ? 'expectant' : 'happy',
              '字引を引く pairs smoothly with 〜ので and 〜から.',
            ],
          ),
      ]),
      scenario('Handing in your essay', 'Teacher', 'editor', 'School hallway', 'transfer', [
        () =>
          turn(
            '宿題/しゅくだい/homework の/-/of 作文、/さくぶん/essay 平仮名/ひらがな/hiragana と/-/and 片仮名/かたかな/katakana で/-/in 書いたの？/かいたの/did_you_write|Did you write your homework essay in hiragana and katakana?',
            'Explain why you used hiragana',
            ['まだ漢字を知らない/まだかんじをしらない/I_don’t_know_the_kanji_yet', '平仮名が易しい/ひらがながやさしい/hiragana_is_easy'],
            [
              [
                'ので、平仮名で書きました/ので、ひらがなでかきました/so_I_wrote_it_in_hiragana',
                'Polite, matter-of-fact explanation with 〜ので.',
              ],
              [
                'から、平仮名で書きました/から、ひらがなでかきました/because_so_I_wrote_it_in_hiragana',
                'Direct 〜から states your reason plainly.',
              ],
            ],
            (x, w, f) => [
              `${f ? 'Because' : 'Since'} ${x}, I wrote it in hiragana.`,
              f
                ? 'なるほど！/なるほど/I_see 来週/らいしゅう/next_week は/-/as_for 少し/すこし/a_few 漢字/かんじ/kanji も/-/too 書こうね！/かこうね/let’s_write|I see! Next week let’s try a few kanji too!'
                : 'いいよ！/いいよ/that’s_fine とても/とても/very 綺麗な/きれいな/neat 平仮名/ひらがな/hiragana だね！/だね/it_is|That’s fine! Your hiragana is super neat!',
              f ? 'expectant' : 'happy',
              'Both explain your choice, while 〜ので feels gentler with a teacher.',
            ],
          ),
        () =>
          turn(
            'この/この/this 文章/ぶんしょう/passage は/-/as_for とても/とても/really 面白いね！/おもしろいね/interesting もう/-/already 全部/ぜんぶ/all 終わったの？/おわったの/finished|This passage is really fun! Did you finish the whole essay already?',
            'Explain why you finished early',
            ['短い作文/みじかいさくぶん/a_short_essay', '易しい宿題/やさしいしゅくだい/an_easy_assignment'],
            [
              [
                'なので、もう終わりました/なので、もうおわりました/so_I_already_finished_it',
                'Noun + なので gives a humble, polite explanation.',
              ],
              [
                'だから、もう終わりました/だから、もうおわりました/because_so_I_already_finished_it',
                'Noun + だから sounds more casual and direct.',
              ],
            ],
            (x, w, f) => [
              `${f ? 'Because it was' : 'Since it was'} ${x}, I already finished it.`,
              f
                ? 'おっ、/おっ/oh 早いね！/はやいね/that’s_quick じゃあ/-/then すぐ/-/right_away 読むよ！/よむよ/I’ll_read_it|Oh, that was quick! I’ll read it right away!'
                : 'わあ、/わあ/wow 早いね！/はやいね/that’s_fast よく/-/well 書いたね！/かいたね/written|Wow, that’s fast! Nicely written!',
              f ? 'expectant' : 'happy',
              'Nouns take な before ので (なので) and だ before から (だから).',
            ],
          ),
      ]),
      scenario('Escaping the theater crowd', 'Client', 'client', 'Outside the movie theater', 'recall', [
        () =>
          turn(
            '映画館/えいがかん/movie_theater の/-/of 前/まえ/front は/-/as_for 人/ひと/people が/-/subject 大勢/おおぜい/in_crowds いますね！/いますね/there_are 喫茶店/きっさてん/cafe に/-/to 行きましょうか？/いきましょうか/shall_we_go|There are crowds in front of the movie theater! Shall we head to a café?',
            'Agree politely with a な-adjective reason',
            ['映画館の前がにぎやか/えいがかんのまえがにぎやか/outside_the_theater_is_bustling', '喫茶店が静か/きっさてんがしずか/the_cafe_is_quiet'],
            [
              [
                'なので、喫茶店にしましょう/なので、きっさてんにしましょう/so_let’s_go_to_the_cafe',
                'な-adjective + なので sounds polite and smooth with a client.',
              ],
              [
                'だから、喫茶店にしましょう/だから、きっさてんにしましょう/because_so_let’s_go_to_the_cafe',
                'な-adjective + だから feels noticeably casual with a client.',
              ],
            ],
            (x, w, f) => [
              `${f ? 'Because' : 'Since'} ${x}, let’s go to the café.`,
              f
                ? 'あ、/あ/oh はい、/はい/yes じゃあ/-/then 行きましょう。/いきましょう/let’s_go|Oh, yes—let’s go then.'
                : 'そうですね！/そうですね/indeed 静かな/しずかな/quiet 喫茶店/きっさてん/cafe が/-/subject いいですね！/いいですね/sounds_lovely|Indeed! A quiet café sounds lovely!',
              f ? 'expectant' : 'happy',
              f
                ? 'だから sounded slightly casual to the client.'
                : 'なので kept the suggestion courteous and natural.',
            ],
          ),
        () =>
          turn(
            'あ、/あ/oh 隣/となり/next_door に/-/at デパート/でぱーと/department_store も/-/also ありますね。/ありますね/there_is 買い物/かいもの/shopping は/-/as_for どうしましょうか？/どうしましょうか/what_should_we_do|Oh, there’s a department store right next door too. What should we do about shopping?',
            'Suggest stopping by smoothly',
            ['デパートが近い/でぱーとがちかい/the_department_store_is_close', '時間が少しある/じかんがすこしある/we_have_a_little_time'],
            [
              [
                'ので、少し買い物しましょう/ので、すこしかいものしましょう/so_let’s_do_a_little_shopping',
                '〜ので softens a polite suggestion.',
              ],
              [
                'から、すぐ行きましょう/から、すぐいきましょう/because_so_let’s_go_right_away',
                '〜から sounds more insistent.',
              ],
            ],
            (x, w, f) => [
              `${f ? 'Because' : 'Since'} ${x}, ${f ? 'let’s go right away' : 'let’s do a little shopping'}.`,
              f
                ? 'あ、/あ/oh わかりました、/わかりました/understood 行きましょう。/いきましょう/let’s_go|Oh, understood—let’s head over.'
                : 'いいですね！/いいですね/great 楽しい/たのしい/fun 買い物/かいもの/shopping に/-/to なりますね！/なりますね/will_be|Great! That’ll be a nice shopping stop!',
              f ? 'expectant' : 'happy',
              '〜ので keeps your suggestion warm and collaborative.',
            ],
          ),
      ]),
      scenario('Checking into the hotel', 'Client', 'client', 'Hotel lobby', 'recall', [
        () =>
          turn(
            'あれ、/あれ/uh_oh ホテル/ほてる/hotel の/-/of 部屋/へや/room 番号/ばんごう/number を/-/object 忘れました！/わすれました/I_forgot 困りましたね…/こまりましたね/oh_dear|Uh oh, I forgot our hotel room number! Oh dear…',
            'Reassure the client politely',
            ['部屋の番号を書いた/へやのばんごうをかいた/I_wrote_down_the_room_number', 'ホテルの紙がある/ほてるのかみがある/I_have_the_hotel_slip'],
            [
              [
                'ので、大丈夫ですよ/ので、だいじょうぶですよ/so_it’s_all_right',
                '〜ので reassures a client smoothly and politely.',
              ],
              [
                'から、大丈夫ですよ/から、だいじょうぶですよ/because_so_it’s_fine',
                '〜から feels slightly blunter.',
              ],
            ],
            (x, w, f) => [
              `${f ? 'Because' : 'Since'} ${x}, it’s all right.`,
              f
                ? 'そうですか、/そうですか/I_see よかった！/よかった/good|I see, that’s good!'
                : 'ああ、/ああ/oh よかった！/よかった/what_a_relief ありがとうございます！/ありがとうございます/thank_you_so_much|Oh, what a relief! Thank you so much!',
              f ? 'expectant' : 'happy',
              '〜ので gives a warm, reassuring tone with clients.',
            ],
          ),
        () =>
          turn(
            '部屋/へや/room の/-/of 鍵/かぎ/key は/-/as_for どうしましょうか？/どうしましょうか/what_should_we_do よく/よく/often 無くす/なくす/lose んですよ。/んですよ/I_tend_to|What should we do with the room key? I tend to lose things.',
            'Offer to keep the key safe',
            ['大切な鍵/たいせつなかぎ/an_important_key', 'ホテルの鍵/ほてるのかぎ/the_hotel_key'],
            [
              [
                'なので、私がかばんに入れます/なので、わたしがかばんにいれます/so_I’ll_put_it_in_my_bag',
                'Noun + なので sounds polite and dependable.',
              ],
              [
                'だから、私がかばんに入れます/だから、わたしがかばんにいれます/because_so_I’ll_put_it_in_my_bag',
                'Noun + だから sounds more casual with a client.',
              ],
            ],
            (x, w, f) => [
              `${f ? 'Because it’s' : 'Since it’s'} ${x}, I’ll put it in my bag.`,
              f
                ? 'あ、/あ/oh ありがとうございます！/ありがとうございます/thanks じゃあ/-/then お願いします。/おねがいします/please|Oh, thanks! Please hang onto it then.'
                : 'ありがとうございます！/ありがとうございます/thank_you それでは/それでは/well_then 部屋/へや/room へ/-/to 行きましょう！/いきましょう/let’s_go|Thank you! Well then, let’s head to the room!',
              f ? 'expectant' : 'happy',
              'なので keeps your offer courteous and reassuring.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u26': lesson(
    'Weighing tradeoffs',
    'Shop clerk',
    'clerk',
    '〜ですが · 〜けど · 一つ〜十',
    [
      () =>
        turn(
          'いらっしゃいませ！/いらっしゃいませ/welcome 甘い/あまい/sweet 果物/くだもの/fruit は/-/as_for いかがですか？/いかがですか/how_about 三つぐらい/みっつぐらい/about_three どうですか？/どうですか/how_about|Welcome! How about some sweet fruit? About three, maybe?',
          'Express a gentle hesitation about the price',
          ['一つか二つ欲しい/ひとつかふたつほしい/want_one_or_two', '二つ欲しい/ふたつほしい/want_two'],
          [
            [
              'ですが、少し高いですね/ですが、すこしたかいですね/but_they’re_a_bit_pricey_(polite)',
              'Use 〜ですが to soften a contrast or hesitation politely with shop staff.',
            ],
            [
              'けど、ちょっと高いよ/けど、ちょっとたかいよ/though_they’re_kinda_pricey_(casual)',
              'Plain 〜けど + よ sounds casual and blunt to a clerk.',
            ],
          ],
          (x, w, f) => [
            `I ${x}, ${f ? 'though they’re kinda pricey' : 'but they’re a bit pricey'}.`,
            f
              ? 'あ、/あ/oh そうですか…/そうですか/I_see 小さい/ちいさい/smaller 果物/くだもの/fruit なら/-/then もっと/-/much 安いですよ。/やすいですよ/are_cheaper|Oh, I see… The smaller fruit is much cheaper.'
              : 'あ、/あ/oh 小さい/ちいさい/smaller の/-/ones なら/-/then もっと/-/much 安いですよ！/やすいですよ/are_cheaper|Oh, the smaller ones are much cheaper!',
            f ? 'unimpressed' : 'happy',
            f
              ? 'Casual 〜けど + よ sounded blunt to the clerk.'
              : 'Polite 〜ですが softened your price concern so the clerk gladly showed cheaper options.',
          ],
        ),
      () =>
        turn(
          '小さい/ちいさい/small の/-/ones は/-/as_for 二百/にひゃく/200 グラム/ぐらむ/grams で/-/for 四つ/よっつ/four か/-/or 五つ/いつつ/five です。/です/it_is 一つずつ/ひとつずつ/one_each 入れましょうか？/いれましょうか/shall_I_pack|200 grams of the small ones is four or five pieces. Shall I pack them one by one?',
          'Ask for a different packing smoothly',
          ['四つでいい/よっつでいい/four_is_fine', '小さいのがいい/ちいさいのがいい/the_small_ones_are_good'],
          [
            [
              'ですが、二つずつお願いします/ですが、ふたつずつおねがいします/but_two_per_bag_please_(polite)',
              '〜ですが links your pick with a polite follow-up request.',
            ],
            [
              'けど、二つずつにして/けど、ふたつずつにして/though_make_it_two_each_(casual)',
              'Casual 〜けど + にして feels abrupt at a shop counter.',
            ],
          ],
          (x, w, f) => [
            `${w ? 'The small ones are good' : 'Four is fine'}, ${f ? 'though make it two each' : 'but two per bag, please'}.`,
            f
              ? 'かしこまりました、/かしこまりました/understood 二つずつ/ふたつずつ/two_each ですね。/ですね/got_it|Understood—two in each bag.'
              : 'はい、/はい/certainly 二つずつ/ふたつずつ/two_each 袋/ふくろ/bag に/-/in 入れますね！/いれますね/I’ll_pack|Certainly, I’ll pack two in each bag!',
            f ? 'expectant' : 'happy',
            f
              ? 'The clerk still helps, though 〜ですが + お願いします is much warmer.'
              : '〜ずつ means “each / at a time,” and 〜ですが keeps your request polite.',
          ],
        ),
      () =>
        turn(
          '六つ/むっつ/six か/-/or 七つ/ななつ/seven の/-/of 箱/はこ/box も/-/also ありますよ！/ありますよ/we_have 沢山/たくさん/plenty 入っていますよ。/はいっていますよ/are_inside いかがですか？/いかがですか/how_about|We also have boxes of six or seven! There’s plenty inside—how about one?',
          'Decline the big box gently',
          ['甘い果物は好き/あまいくだものはすき/I_love_sweet_fruit', '箱は綺麗/はこはきれい/the_box_is_pretty'],
          [
            [
              'ですが、少ないのがいいです/ですが、すくないのがいいです/but_I’d_prefer_fewer_(polite)',
              'Praising first + 〜ですが turns down a sales pitch gracefully.',
            ],
            [
              'だけど、少ないのがいい/だけど、すくないのがいい/though_I_want_fewer_(casual)',
              'After a な-adjective or noun, casual けど takes だ (だけど), which feels curt to staff.',
            ],
          ],
          (x, w, f) => [
            `${w ? 'The box is pretty' : 'I love sweet fruit'}, ${f ? 'though I want fewer' : 'but I’d prefer a smaller amount'}.`,
            f
              ? 'はい、/はい/okay 少ない/すくない/smaller 方/ほう/option に/-/to しますね。/しますね/I’ll_do|Okay, I’ll make it the smaller amount.'
              : 'そうですよね！/そうですよね/of_course じゃあ/-/then 少ない/すくない/smaller 方/ほう/option に/-/to しましょう！/しましょう/let’s_go_with|Of course! Let’s go with the smaller amount then!',
            f ? 'expectant' : 'happy',
            f
              ? 'Using ですが instead of casual だけど makes declining at a shop feel much warmer.'
              : 'Complimenting first + 〜ですが lets you decline without awkwardness.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜ですが (polite)',
          slot: 'Statement',
          attach: '+ ですが + contrast',
          feel: 'Softens hesitation, requests, and polite refusals with staff or strangers.',
          exampleStem: '一つか二つ欲しい',
          exampleEnd: 'ですが',
          exampleAfter: '、少し高いですね',
          exampleEn: 'I want one or two, but they’re a bit pricey.',
        },
        {
          label: '〜けど (casual)',
          slot: 'Statement',
          attach: '+ けど + contrast',
          feel: 'Casual “though / but” for weighing tradeoffs with friends.',
          exampleStem: '一つか二つ欲しい',
          exampleEnd: 'けど',
          exampleAfter: '、ちょっと高いよ',
          exampleEn: 'I want one or two, though they’re kinda pricey.',
        },
      ],
      moments: [
        {
          tag: 'SOFT HESITATION',
          prompt: 'Clerk: How about three pieces?',
          stem: '一つか二つ欲しい',
          end: 'ですが',
          after: '、少し高いですね',
          caption: 'Polite pushback',
        },
        {
          tag: 'GENTLE REFUSAL',
          prompt: 'Clerk: Want a big box of seven?',
          stem: '甘い果物は好き',
          end: 'ですが',
          after: '、少ないのがいいです',
          caption: 'Praise first, then decline',
        },
      ],
    },
    [
      scenario('Setting up a 20th-birthday party', 'Mika', 'mika', 'Mika’s living room', 'transfer', [
        () =>
          turn(
            '今日、/きょう/today 妹/いもうと/little_sister が/-/subject 二十歳/はたち/20_years_old に/-/to なるんだ！/なるんだ/is_turning お皿/おさら/plates は/-/as_for 八つ/やっつ/eight か/-/or 九つ/ここのつ/nine あるよ。/あるよ/we_have|My little sister is turning twenty today! We have eight or nine plates.',
            'Weigh the plate count with Mika',
            ['お皿は八つ/おさらはやっつ/eight_plates', 'コップは九つ/こっぷはここのつ/nine_glasses'],
            [
              [
                'あるけど、まだ少し足りないね/あるけど、まだすこしたりないね/we_have_but_we’re_still_a_bit_short',
                'With a friend, plain verb + けど feels warm and natural.',
              ],
              [
                'ありますが、まだ少し足りません/ありますが、まだすこしたりません/we_have_however_we_are_short_(stiff)',
                'Formal 〜ますが sounds unusually stiff with Mika.',
              ],
            ],
            (x, w, f) => [
              `We have ${x}, ${f ? 'however we are still a bit short' : 'though we’re still a bit short'}.`,
              f
                ? 'あれ、/あれ/haha 仕事/しごと/work じゃないよ！/じゃないよ/we’re_not_at_work 台所/だいどころ/kitchen から/から/from もう/-/more 二つ/ふたつ/two 出すね！/だすね/I’ll_grab|Haha, we’re not at work! I’ll grab two more from the kitchen!'
                : 'そうだね！/そうだね/right 台所/だいどころ/kitchen から/から/from もう/-/more 二つ/ふたつ/two 出すね！/だすね/I’ll_bring|Right! I’ll grab two more from the kitchen!',
              f ? 'expectant' : 'happy',
              f
                ? 'Mika teases you for sounding formal with 〜ますが.'
                : 'Casual あるけど keeps party prep relaxed and friendly.',
            ],
          ),
        () =>
          turn(
            '椅子/いす/chairs も/-/also 十/とお/ten 並べたよ！/ならべたよ/I_lined_up 部屋/へや/room は/-/as_for 狭い/せまい/cramped かな？/かな/I_wonder|I lined up ten chairs too! Think the room is too cramped?',
            'Reassure Mika about the space',
            ['椅子は十/いすはとお/ten_chairs', 'テーブルも椅子も/てーぶるもいすも/both_tables_and_chairs'],
            [
              [
                'あるけど、にぎやかで楽しいよ/あるけど、にぎやかでたのしいよ/there_are_but_it’s_lively_and_fun',
                '〜けど turns a small worry into a warm compliment.',
              ],
              [
                'ありますが、大丈夫です/ありますが、だいじょうぶです/there_are_however_it_is_fine_(stiff)',
                'Formal 〜ますが feels distant to a close friend.',
              ],
            ],
            (x, w, f) => [
              `There are ${x}, ${f ? 'however it is fine' : 'but it’s lively and fun'}.`,
              f
                ? 'えへへ、/えへへ/haha よかった！/よかった/glad_to_hear_it 楽しい/たのしい/fun パーティー/ぱーてぃー/party に/-/to しようね！/しようね/let’s_make_it|Haha, glad to hear it! Let’s make it a fun party!'
                : 'やった！/やった/yay 楽しい/たのしい/fun 二十歳/はたち/20th_birthday の/-/of パーティー/ぱーてぃー/party に/-/to なるね！/なるね/will_be|Yay! It’s going to be such a fun twentieth-birthday party!',
              f ? 'expectant' : 'happy',
              '十 (とお) is the native counter for ten things, and あるけど sounds natural with Mika.',
            ],
          ),
      ]),
      scenario('Waiting for friends to arrive', 'Mika', 'mika', 'Outside the café', 'transfer', [
        () =>
          turn(
            '友達、/ともだち/friends 遅いね！/おそいね/they’re_late まだ/-/still 一人/ひとり/one_person も/-/even 来ないのかな？/こないのかな/has_nobody_come|Our friends are late! Has not even one person shown up yet?',
            'Ease the wait with 〜けど',
            ['あそこに二人だけ/あそこにふたりだけ/only_two_of_them_over_there', '向こうに一人だけ/むこうにひとりだけ/only_one_of_them_over_there'],
            [
              [
                'いるけど、すぐみんな来るよ/いるけど、すぐみんなくるよ/are_here_but_everyone’s_coming_soon',
                'Friendly いるけど keeps the mood light.',
              ],
              [
                'いますが、すぐ来ます/いますが、すぐきます/are_here_however_they_will_come_(stiff)',
                'Polite いますが feels overly formal with a close friend.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'Only one of them is over there so far' : 'Only two of them are over there so far'}, ${f ? 'however everyone will arrive soon' : 'but everyone will be here soon'}.`,
              f
                ? 'うん、/うん/yeah そうだね。/そうだね/I_suppose 少し/すこし/a_bit 待とう。/まとう/let’s_wait|Yeah, I suppose. Let’s wait a bit.'
                : 'そうだよね！/そうだよね/true 飲み物/のみもの/drinks を/-/object 飲んで/のんで/sip_and 待とう！/まとう/let’s_wait|True! Let’s sip our drinks and wait!',
              f ? 'expectant' : 'happy',
              '一人 (ひとり) and 二人 (ふたり) are irregular people counters.',
            ],
          ),
        () =>
          turn(
            'あ、/あ/oh みんな/-/everyone 来たよ！/きたよ/arrived 昼御飯、/ひるごはん/lunch ほかの/-/other 所/ところ/spot に/-/to 行こうか？/いこうか/shall_we_go|Oh, everyone’s here! Should we try another spot for lunch?',
            'Save the other spot for next time',
            ['ほかのレストランもいい/ほかのれすとらんもいい/the_other_restaurant_looks_good_too', '駅前の食堂もいい/えきまえのしょくどうもいい/the_station_diner_looks_good_too'],
            [
              [
                'けど、次はそこにしよう/けど、つぎはそこにしよう/but_let’s_save_it_for_next_time',
                '〜けど softens postponing an idea with 次 (next time).',
              ],
              [
                'ですが、後で行きましょう/ですが、あとでいきましょう/however_let’s_go_later_(stiff)',
                'Polite 〜ですが feels stiff when chatting with friends.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The station diner looks good too' : 'The other restaurant looks good too'}, ${f ? 'however let’s go later' : 'but let’s save it for next time'}.`,
              f
                ? 'わかった！/わかった/got_it じゃあ/-/then 次/つぎ/next_time は/-/as_for そこ/-/there へ/-/to 行こうね！/いこうね/let’s_go|Got it! Let’s go there next time then!'
                : 'いいね！/いいね/sounds_good 今日/きょう/today は/-/as_for ここ/-/here で/-/at 食べて、/たべて/eat_and 次/つぎ/next_time は/-/as_for ほかの/-/the_other 所/ところ/spot へ/-/to 行こう！/いこう/let’s_go|Sounds good! Let’s eat here today and try the other spot next time!',
              f ? 'expectant' : 'happy',
              'ほか means “other,” 次 (つぎ) means “next,” and 後 (あと) means “later.”',
            ],
          ),
      ]),
      scenario('Picking a bicycle', 'Ken', 'ken', 'Bicycle shop rack', 'recall', [
        () =>
          turn(
            'ねえ！/ねえ/hey 自転車/じてんしゃ/bicycles が/-/subject 三台/さんだい/three_bikes 並んでいるよ。/ならんでいるよ/are_lined_up 二番/にばん/number_two の/-/of 青い/あおい/blue の、/の/one いいな！/いいな/looks_great|Hey! Three bikes are lined up here. Number two, the blue one, looks great!',
            'Weigh a tradeoff about the bike',
            ['二番の自転車はいい/にばんのじてんしゃはいい/bike_number_two_is_nice', '一番の赤いのもいい/いちばんのあかいのもいい/number_one_the_red_one_is_nice_too'],
            [
              [
                'けど、少し重いよ/けど、すこしおもいよ/but_it’s_a_bit_heavy',
                'Casual 〜けど weighs a practical tradeoff with Ken.',
              ],
              [
                'ですが、少し高いです/ですが、すこしたかいです/however_it’s_a_bit_pricey_(stiff)',
                'Formal 〜ですが sounds stiff next to Ken’s casual tone.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'Number one, the red one, is nice too' : 'Bike number two is nice'}, ${f ? 'however it’s a bit pricey' : 'but it’s a bit heavy'}.`,
              f
                ? '本当だ、/ほんとうだ/true ちょっと/-/a_bit 高いね！/たかいね/pricey 三番/さんばん/number_three は/-/as_for 安いよ。/やすいよ/is_affordable|True, it is a bit pricey! Number three is affordable, though.'
                : 'あー、/あー/ah 重い/おもい/heavy のは/-/one 毎日/まいにち/every_day 疲れるね！/つかれるね/gets_tiring|Ah, a heavy one does get tiring every day!',
              f ? 'expectant' : 'happy',
              '〜台 counts vehicles and machines; 〜番 names rank or order.',
            ],
          ),
        () =>
          turn(
            '三番/さんばん/number_three の/-/of 自転車/じてんしゃ/bike は/-/as_for 軽いよ！/かるいよ/is_light 今日/きょう/today 買う？/かう/buying_it|Bike number three is light! Are you buying it today?',
            'Decide to wait until later',
            ['軽い自転車がいい/かるいじてんしゃがいい/a_light_bike_is_great', '三番のがいい/さんばんのがいい/number_three_is_nice'],
            [
              [
                'けど、後で買うよ/けど、あとでかうよ/but_I’ll_buy_it_later',
                'Casual 〜けど + 後で smoothly puts off buying.',
              ],
              [
                'ですが、後で買います/ですが、あとでかいます/however_I’ll_buy_it_later_(stiff)',
                'Formal 〜ですが feels stiff with Ken.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'Number three is nice' : 'A light bike is great'}, ${f ? 'however I’ll buy it later' : 'but I’ll buy it later'}.`,
              f
                ? 'うん、/うん/yeah 後で/あとで/later また/-/again 来ようね！/こようね/let’s_come|Yeah, let’s come back later!'
                : 'わかった！/わかった/got_it じゃあ/-/then 後で/あとで/later また/-/again 一緒に/いっしょに/together 来ようね！/こようね/let’s_come|Got it! Let’s come back together later then!',
              f ? 'expectant' : 'happy',
              'Matching 〜けど to a friend keeps even a postponement warm.',
            ],
          ),
      ]),
      scenario('The neighbor’s pet-filled yard', 'Neighbor', 'client', 'Over the garden gate', 'recall', [
        () =>
          turn(
            'こんにちは！/こんにちは/hello うちは/うちは/at_our_house 猫/ねこ/cats が/-/subject 二匹/にひき/two_cats と/-/and 犬/いぬ/dogs が/-/subject 三匹/さんびき/three_dogs いるんですよ！/いるんですよ/we_have|Hello! We have two cats and three dogs at our house!',
            'Compliment the calm pets politely',
            ['動物が多い/どうぶつがおおい/there_are_a_lot_of_animals', 'ペットが多い/ぺっとがおおい/you_have_so_many_pets'],
            [
              [
                'ですが、みんな静かですね/ですが、みんなしずかですね/but_they’re_all_so_quiet_(polite)',
                'Polite 〜ですが fits chatting with a neighbor.',
              ],
              [
                'けど、みんな静かだね/けど、みんなしずかだね/though_they’re_all_quiet_(casual)',
                'Casual 〜けど + だね feels too familiar with a neighbor.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'You have so many pets' : 'There are a lot of animals'}, ${f ? 'though they’re all quiet' : 'but they’re all so quiet'}.`,
              f
                ? 'あ、/あ/oh ええ、/ええ/yes 庭/にわ/yard で/-/in 寝ていますよ。/ねていますよ/are_sleeping|Oh, yes—they’re sleeping in the yard.'
                : 'ええ！/ええ/yes 今/いま/now は/-/as_for みんな/-/all 庭/にわ/yard で/-/in 寝ていますよ！/ねていますよ/are_sleeping|Yes! Right now they’re all napping in the yard!',
              f ? 'expectant' : 'happy',
              '〜匹 counts small animals like cats and dogs, and 〜ですが keeps it polite.',
            ],
          ),
        () =>
          turn(
            '小さい/ちいさい/little 猫/ねこ/cat を/-/object 一匹、/いっぴき/one_kitten いかがですか？/いかがですか/how_about|Would you like to take home one of the little kittens?',
            'Decline the kitten warmly',
            ['とても可愛い/とてもかわいい/they’re_adorable', '白い猫が可愛い/しろいねこがかわいい/the_white_cat_is_adorable'],
            [
              [
                'ですが、アパートが狭いです/ですが、あぱーとがせまいです/but_my_apartment_is_cramped_(polite)',
                'Praise + 〜ですが is the classic polite Japanese refusal.',
              ],
              [
                'けど、アパートが狭いよ/けど、あぱーとがせまいよ/though_my_apartment_is_cramped_(casual)',
                'Casual 〜けど + よ sounds abrupt to a neighbor.',
              ],
            ],
            (x, w, f) => [
              `${w ? 'The white cat is adorable' : 'They’re adorable'}, ${f ? 'though my apartment is cramped' : 'but my apartment is cramped'}.`,
              f
                ? 'ああ、/ああ/oh そうですか。/そうですか/I_see また/-/again どうぞ。/どうぞ/feel_free_to_visit|Oh, I see. Feel free to stop by again.'
                : 'ああ、/ああ/oh そうですか！/そうですか/I_see また/-/again 庭/にわ/yard へ/-/to 遊びに/あそびに/to_visit 来てくださいね！/きてくださいね/please_come|Oh, I see! Please come visit them in the yard again!',
              f ? 'expectant' : 'happy',
              'Polite 〜ですが softens turning down a generous offer from a neighbor.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u27': lesson(
    'Weekend stories',
    'Mika',
    'mika',
    '〜たり〜たりする · 毎週 · ゆっくりと',
    [
      () =>
        turn(
          '昨日/きのう/yesterday の/-/of 日曜日、/にちようび/Sunday うちで/うちで/at_home 何を/なにを/what したの？/したの/did_you_do|What did you do at home on Sunday yesterday?',
          'Sample a few chores you did yesterday',
          ['部屋を掃除したり、/へやをそうじしたり/cleaned_my_room_etc', '宿題をやったり、/しゅくだいをやったり/did_homework_etc'],
          [
            [
              '洗濯したりしました/せんたくしたりしました/did_laundry_and_such_(past)',
              'Use 〜たり〜たりしました to sample activities you did in the past.',
            ],
            [
              '洗濯したりします/せんたくしたりします/do_laundry_and_such_(habit)',
              'Ending with します describes a general habit instead of yesterday.',
            ],
          ],
          (x, w, f) => [
            `I ${f ? 'do' : 'did'} things like ${w ? 'doing homework' : 'cleaning my room'} and doing laundry.`,
            f
              ? 'あ、/あ/oh いつも/いつも/usually の/-/of こと/こと/routine だね！/だね/I_see 昨日/きのう/yesterday も/-/too 忙しかったんだね！/いそがしかったんだね/sounds_busy|Oh, you mean your usual routine! Sounds like yesterday was busy too!'
              : w
                ? 'いいね！/いいね/nice 私も/わたしも/me_too 昨日/きのう/yesterday は/-/as_for 宿題/しゅくだい/homework を/-/object やったよ！/やったよ/did|Nice! I knocked out my homework yesterday too!'
                : 'いいね！/いいね/nice 私も/わたしも/me_too 昨日/きのう/yesterday は/-/as_for 部屋/へや/room の/-/of 掃除/そうじ/cleaning を/-/object やったよ！/やったよ/did|Nice! I cleaned my room yesterday too!',
            f ? 'expectant' : 'happy',
            f
              ? 'Mika asked about yesterday, so ending with present します sounded like a general routine.'
              : '〜たり〜たりしました closes the whole sample list in the past tense.',
          ],
        ),
      () =>
        turn(
          '夕方/ゆうがた/late_afternoon は/-/as_for ゆっくりと/ゆっくりと/at_ease 休んだの？/やすんだの/did_you_rest|Did you get to take it easy in the late afternoon?',
          'Share how you spent the late afternoon',
          ['ゆっくりと料理したり、/ゆっくりとりょうりしたり/cooked_at_ease_etc', '本を読んだり、/ほんをよんだり/read_books_etc'],
          [
            [
              '英語を勉強したりしました/えいごをべんきょうしたりしました/studied_English_and_such_(past)',
              'Combine two 〜たり clauses and close with しました for yesterday.',
            ],
            [
              '英語を勉強したりします/えいごをべんきょうしたりします/study_English_and_such_(habit)',
              'Closing with します makes it sound like a general habit instead of yesterday.',
            ],
          ],
          (x, w, f) => [
            `I ${f ? 'do' : 'did'} things like ${w ? 'reading books' : 'cooking at ease'} and studying English.`,
            f
              ? 'へえ、/へえ/oh いつも/いつも/always 夕方/ゆうがた/in_the_evening 勉強/べんきょう/studying するんだね！/するんだね/you_do いいね！/いいね/nice|Oh, you mean you usually study in the evening! Nice!'
              : w
                ? 'わあ、/わあ/oh すごいね！/すごいね/impressive 私も/わたしも/I_too 夕方/ゆうがた/in_the_evening よく/よく/often 本/ほん/books を/-/object 読むよ！/よむよ/read|Oh, impressive! I often read books in the evening too!'
                : 'わあ、/わあ/oh 楽しそう！/たのしそう/sounds_lovely 私も/わたしも/I_too 夕方/ゆうがた/in_the_evening よく/よく/often 料理/りょうり/cooking を/-/object するよ！/するよ/do|Oh, sounds lovely! I often cook in the evening too!',
            f ? 'expectant' : 'happy',
            f
              ? 'Present します shifted your answer out of yesterday’s story into a general habit.'
              : 'Both 料理したり and 勉強したり share the single closing しました.',
          ],
        ),
      () =>
        turn(
          '毎週/まいしゅう/every_week 土曜日/どようび/Saturday は/-/as_for 何を/なにを/what しているの？/しているの/do_you_do|What do you usually do every Saturday?',
          'Describe your weekly Saturday habit',
          ['ギターを弾いたり、/ぎたーをひいたり/play_guitar_etc', '歌を歌ったり、/うたをうたったり/sing_songs_etc'],
          [
            [
              '音楽を練習したりします/おんがくをれんしゅうしたりします/practice_music_and_such_(habit)',
              'For a recurring habit like 毎週, end 〜たり〜たり with present します.',
            ],
            [
              '音楽を練習したりしました/おんがくをれんしゅうしたりしました/practiced_music_and_such_(past)',
              'Using past しました for 毎週 sounds like you stopped doing it.',
            ],
          ],
          (x, w, f) => [
            `I ${f ? 'did' : 'do'} things like ${w ? 'singing songs' : 'playing guitar'} and practicing music.`,
            f
              ? 'あ、/あ/oh 前/まえ/before の/-/of こと/こと/memory なんだね！/なんだね/I_see また/-/again 一緒に/いっしょに/together 練習/れんしゅう/practice しようね！/しようね/let’s|Oh, you mean back then! Let’s practice together again sometime!'
              : w
                ? 'すごいね！/すごいね/awesome 私も/わたしも/I_too 歌/うた/songs を/-/object 歌う/うたう/singing のが/-/doing 大好きだよ！/だいすきだよ/love|Awesome! I love singing songs too!'
                : 'すごいね！/すごいね/awesome 私も/わたしも/I_too ギター/ぎたー/guitar を/-/object 弾く/ひく/playing のが/-/doing 大好きだよ！/だいすきだよ/love|Awesome! I love playing guitar too!',
            f ? 'shocked' : 'happy',
            f
              ? 'Past しました made Mika think you gave up Saturday practice.'
              : 'Present 〜たり〜たりします matches 毎週 for an ongoing weekly hobby.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜たり〜たりしました',
          slot: 'Past verbs + たり',
          attach: '+ しました',
          feel: 'Samples several activities you did in the past, in no strict order.',
          exampleStem: '部屋を掃除し',
          exampleEnd: 'たり',
          exampleAfter: '、洗濯したりしました',
          exampleEn: 'I did things like cleaning my room and doing laundry.',
        },
        {
          label: '〜たり〜たりします',
          slot: 'Verbs + たり',
          attach: '+ します',
          feel: 'Samples recurring habits or weekend routines.',
          exampleStem: 'ギターを弾い',
          exampleEnd: 'たり',
          exampleAfter: '、音楽を練習したりします',
          exampleEn: 'I do things like playing guitar and practicing music.',
        },
      ],
      moments: [
        {
          tag: 'YESTERDAY',
          prompt: 'Mika: What did you do on Sunday?',
          stem: '部屋を掃除し',
          end: 'たり',
          after: '、洗濯したりしました',
          caption: 'Past sample list',
        },
        {
          tag: 'EVERY WEEK',
          prompt: 'Mika: What about every Saturday?',
          stem: 'ギターを弾い',
          end: 'たり',
          after: '、音楽を練習したりします',
          caption: 'Weekly routine',
        },
      ],
    },
    [
      scenario('Grandpa’s retro attic', 'Ken', 'ken', 'Grandpa’s sunlit tatami room', 'transfer', [
        () =>
          turn(
            'おじいさん/おじいさん/grandpa の/-/of 家、/いえ/house 古い/ふるい/old レコード/れこーど/records が/-/subject 沢山/たくさん/so_many あるね！/あるね/there_are ラジオカセ/らじおかせ/radio_cassette_player も/-/also あるよ。/あるよ/there_is いつも/いつも/usually 何を/なにを/what するの？/するの/do_you_do|Grandpa’s house has so many old records! There’s a radio cassette player too. What do you usually do here?',
            'Describe your usual retro routine',
            ['古いレコードを並べたり、/ふるいれこーどをならべたり/line_up_old_records_etc', '古い雑誌を読んだり、/ふるいざっしをよんだり/read_old_magazines_etc'],
            [
              [
                'ラジオカセを磨いたりします/らじおかせをみがいたりします/polish_the_radio_cassette_etc_(habit)',
                'いつも pairs with present 〜たり〜たりします.',
              ],
              [
                'ラジオカセを磨いたりしました/らじおかせをみがいたりしました/polished_the_radio_cassette_etc_(past)',
                'Past しました makes it sound like a past memory rather than a habit.',
              ],
            ],
            (x, w, f) => [
              `I ${f ? 'did' : 'do'} things like ${w ? 'reading old magazines' : 'lining up old records'} and polishing the radio cassette player.`,
              f
                ? 'へえ、/へえ/oh 前/まえ/before に/-/in 磨いたんだね！/みがいたんだね/polished_it とても/とても/really 綺麗だよ！/きれいだよ/clean|Oh, you polished it before! It looks spotless!'
                : w
                  ? 'いいね！/いいね/awesome 古い/ふるい/old 雑誌/ざっし/magazines も/-/and ラジオカセ/らじおかせ/radio_cassette も/-/too 面白いね！/おもしろいね/so_cool|Awesome! Both the old magazines and the radio cassette player are so cool!'
                  : 'いいね！/いいね/awesome レコード/れこーど/records も/-/and ラジオカセ/らじおかせ/radio_cassette も/-/too 面白いね！/おもしろいね/so_cool|Awesome! Both the records and the radio cassette player are so cool!',
              f ? 'expectant' : 'happy',
              'The final します vs. しました controls the tense for the whole 〜たり〜たり list.',
            ],
          ),
        () =>
          turn(
            'わあ、/わあ/whoa この/この/this 箱/はこ/box の/-/of 中/なか/inside に/-/in テープレコーダー/てーぷれこーだー/tape_recorder や/-/and 古い/ふるい/old カメラ、/かめら/camera フィルム/ふぃるむ/film も/-/also あるよ！/あるよ/there_are 昨日/きのう/yesterday これ/-/these で/-/with 遊んだの？/あそんだの/did_you_play|Whoa, there’s a tape recorder, an old camera, and film inside this box too! Did you tinker with them yesterday?',
            'Tell Ken what you tinkered with yesterday',
            ['テープレコーダーを出したり、/てーぷれこーだーをだしたり/took_out_the_tape_recorder_etc', '古いカメラを磨いたり、/ふるいかめらをみがいたり/polished_the_old_camera_etc'],
            [
              [
                'フィルムを入れたりしました/ふぃるむをいれたりしました/loaded_film_and_such_(past)',
                '昨日 calls for past 〜たり〜たりしました.',
              ],
              [
                'フィルムを入れたりします/ふぃるむをいれたりします/load_film_and_such_(habit)',
                'Present します doesn’t match 昨日 (yesterday).',
              ],
            ],
            (x, w, f) => [
              `I ${f ? 'do' : 'did'} things like ${w ? 'polishing the old camera' : 'taking out the tape recorder'} and loading film.`,
              f
                ? 'へえ、/へえ/oh いつも/いつも/always 遊ぶんだね！/あそぶんだね/tinker_with_them 楽しそうだね！/たのしそうだね/sounds_fun|Oh, you tinker with them all the time! Sounds fun!'
                : '面白いね！/おもしろいね/so_neat テープ/てーぷ/tape も/-/also まだ/-/still 綺麗だね！/きれいだね/clean|So neat! Even the tape still looks clean!',
              f ? 'expectant' : 'happy',
              'Only the final する conjugates to しました for yesterday.',
            ],
          ),
      ]),
      scenario('At the vintage curio shop', 'Shop owner', 'client', 'Retro curio counter', 'transfer', [
        () =>
          turn(
            'いらっしゃいませ！/いらっしゃいませ/welcome 喫茶店/きっさてん/cafe の/-/of 古い/ふるい/vintage マッチ/まっち/matchboxes や/-/and りっぱな/りっぱな/fine 万年筆/まんねんひつ/fountain_pens が/-/subject 並んでいますよ。/ならんでいますよ/are_lined_up 毎月/まいつき/every_month ありがとうございます！/ありがとうございます/thank_you 家では/いえでは/at_home いつも/いつも/usually 何を/なにを/what していますか？/していますか/do_you_do|Welcome! We have vintage café matchboxes and fine fountain pens lined up. Thank you for coming every month! What do you usually do with them at home?',
            'Share your relaxing retro hobby',
            ['万年筆で手紙を書いたり、/まんねんひつでてがみをかいたり/write_letters_with_a_fountain_pen_etc', '古い万年筆を磨いたり、/ふるいまんねんひつをみがいたり/polish_old_fountain_pens_etc'],
            [
              [
                'マッチの箱を並べたりします/まっちのはこをならべたりします/line_up_matchboxes_and_such_(habit)',
                'Present 〜たり〜たりします matches a regular monthly hobby.',
              ],
              [
                'マッチの箱を並べたりしました/まっちのはこをならべたりしました/lined_up_matchboxes_and_such_(past)',
                'Past しました makes it sound like a hobby you stopped doing.',
              ],
            ],
            (x, w, f) => [
              `I ${f ? 'did' : 'do'} things like ${w ? 'polishing old fountain pens' : 'writing letters with a fountain pen'} and lining up matchboxes.`,
              f
                ? 'なるほど、/なるほど/I_see 前/まえ/before に/-/in していたんですね！/していたんですね/you_used_to_do_that|I see, you used to do that before!'
                : 'いいですね！/いいですね/how_lovely とても/とても/really 静かで/しずかで/quiet_and いい/いい/nice 時間/じかん/time ですね！/ですね/it_is|How lovely! What a quiet, relaxing hobby!',
              f ? 'expectant' : 'happy',
              'Present します keeps an ongoing hobby alive in the present.',
            ],
          ),
        () =>
          turn(
            '先月/せんげつ/last_month も/-/too 夕方/ゆうがた/evening に/-/in 来ましたね。/きましたね/you_came あの/あの/that 日/ひ/day は/-/as_for どうでしたか？/どうでしたか/how_was_it|You came by in the evening last month too. How was that day?',
            'Recount that evening last month',
            ['夕方ゆっくりと歩いたり、/ゆうがたゆっくりとあるいたり/walked_slowly_in_the_evening_etc', '喫茶店でコーヒーを飲んだり、/きっさてんでこーひーをのんだり/drank_coffee_at_a_cafe_etc'],
            [
              [
                '古いマッチを買ったりしました/ふるいまっちをかったりしました/bought_vintage_matches_and_such_(past)',
                '先月 (last month) anchors the whole list in past しました.',
              ],
              [
                '古いマッチを買ったりします/ふるいまっちをかったりします/buy_vintage_matches_and_such_(habit)',
                'Present します shifts the answer to a general habit.',
              ],
            ],
            (x, w, f) => [
              `I ${f ? 'do' : 'did'} things like ${w ? 'drinking coffee at a café' : 'walking slowly in the evening'} and buying vintage matches.`,
              f
                ? 'へえ、/へえ/oh 毎月/まいつき/every_month 買うんですね！/かうんですね/you_collect_them ありがとうございます！/ありがとうございます/thank_you|Oh, you collect them every month! Thank you!'
                : 'ありがとうございます！/ありがとうございます/thank_you また/-/again 来月/らいげつ/next_month も/-/too どうぞ！/どうぞ/please_come_by|Thank you! Please drop by next month too!',
              f ? 'expectant' : 'happy',
              '先月 calls for past 〜たり〜たりしました.',
            ],
          ),
      ]),
      scenario('Busy week at the bookshop', 'Editor', 'editor', 'Neighborhood bookshop counter', 'recall', [
        () =>
          turn(
            'あ、/あ/oh 今/いま/now 仕事中/しごとちゅう/in_the_middle_of_work だね！/だね/you_are 毎週/まいしゅう/every_week 忙しそうだね。/いそがしそうだね/you_look_busy いつも/いつも/usually 何を/なにを/what しているの？/しているの/do_you_do|Oh, you’re in the middle of work! You look busy every week. What are you usually doing?',
            'Summarize what fills your workday',
            ['仕事中に文章を書いたり、/しごとちゅうにぶんしょうをかいたり/during_work_I_write_texts_etc', '仕事中に字引を引いたり、/しごとちゅうにじびきをひいたり/during_work_I_check_a_dictionary_etc'],
            [
              [
                '電話をかけたりします/でんわをかけたりします/make_phone_calls_and_such_(habit)',
                '〜中 (ちゅう) means “in the middle of”; pair 毎週 with present します.',
              ],
              [
                '電話をかけたりしました/でんわをかけたりしました/made_phone_calls_and_such_(past)',
                'Past しました sounds like a past week rather than your ongoing routine.',
              ],
            ],
            (x, w, f) => [
              `During work, I ${f ? 'did' : 'do'} things like ${w ? 'checking a dictionary' : 'writing texts'} and making phone calls.`,
              f
                ? 'へえ、/へえ/oh 先週/せんしゅう/last_week の/-/about 仕事/しごと/work なんだね！/なんだね/I_see 大変だったね！/たいへんだったね/that_was_busy|Oh, you mean last week’s work! That must’ve been busy!'
                : '大変だね！/たいへんだね/sounds_busy 時々/ときどき/sometimes ゆっくりと/ゆっくりと/at_ease 休んでね！/やすんでね/rest_up|Sounds busy! Take a slow break sometimes!',
              f ? 'expectant' : 'happy',
              '〜中 + 〜たり〜たりします neatly samples what fills your workday.',
            ],
          ),
        () =>
          turn(
            '去年/きょねん/last_year の/-/of 休み/やすみ/break は/-/as_for どうだった？/どうだった/how_was_it 毎年/まいとし/every_year うちに/うちに/at_home いるの？/いるの/do_you_stay|How was your break last year? Do you stay home every year?',
            'Recount last year’s break',
            ['家でゆっくりと休んだり、/いえでゆっくりとやすんだり/resting_at_ease_at_home_etc', '友達に会ったり、/ともだちにあったり/meeting_friends_etc'],
            [
              [
                '家族と料理を作ったりしました/かぞくとりょうりをつくったりしました/cooked_with_family_etc_(past)',
                'Recounting 去年 (last year) closes the 〜たり list with past しました.',
              ],
              [
                '家族と料理を作ったりします/かぞくとりょうりをつくったりします/cook_with_family_etc_(habit)',
                'Present します answers as a yearly habit instead of recounting last year.',
              ],
            ],
            (x, w, f) => [
              `I ${f ? 'do' : 'did'} things like ${w ? 'meeting friends' : 'resting at ease at home'} and cooking with family.`,
              f
                ? 'へえ、/へえ/oh 毎年/まいとし/every_year そう/そう/like_that するんだね！/するんだね/you_do 楽しそう！/たのしそう/sounds_fun|Oh, you mean you do that every year! Sounds fun!'
                : 'わあ、/わあ/oh 楽しい/たのしい/lovely 休み/やすみ/break だったね！/だったね/it_was 今年も/ことしも/this_year_too ゆっくり/ゆっくり/slowly 休んでね！/やすんでね/rest_up|Oh, what a lovely break! Get plenty of rest this year too!',
              f ? 'expectant' : 'happy',
              'Ending with しました recounts last year, while します describes a yearly habit.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u28': lesson(
    'Schedule & steps',
    'Manager',
    'boss',
    '〜てから · 〜前に · 一日〜二十日',
    [
      () =>
        turn(
          '来月/らいげつ/next_month の/-/of 一日/ついたち/the_1st は/-/as_for 一日/いちにち/all_day 忙しいよ。/いそがしいよ/is_busy 会社/かいしゃ/office の/-/of 鍵/かぎ/door_lock は/-/as_for いつ/いつ/when 閉める？/しめる/will_you_lock|The 1st of next month will be busy all day long. When will you lock up the office?',
          'Confirm whether you lock up after or before cleaning',
          ['部屋を/へやを/the_room', '机の上を/つくえのうえを/the_desk_tops'],
          [
            [
              '掃除してから閉めます/そうじしてからしめます/lock_up_after_cleaning',
              'Verb て-form + から means “after doing X, then Y.”',
            ],
            [
              '掃除する前に閉めます/そうじするまえにしめます/lock_up_before_cleaning',
              'Verb dictionary form + 前に means “before doing X.”',
            ],
          ],
          (x, w, f) => [
            `I’ll lock up ${f ? 'before' : 'after'} cleaning ${x}.`,
            f
              ? '待って！/まって/hold_on それだと/-/that_way 部屋/へや/room の/-/of 外/そと/outside だよ！/だよ/you’ll_be 掃除してから/そうじしてから/after_cleaning 閉めてね！/しめてね/lock_up|Hold on, you’ll lock yourself outside! Lock up after cleaning!'
              : 'よし、/よし/good 綺麗にしてから/きれいにしてから/after_tidying_up 帰ってね！/かえってね/head_home|Good, head home after tidying up!',
            f ? 'shocked' : 'happy',
            f
              ? 'Flipping 〜てから to 〜前に reversed the order—you’d lock yourself out before cleaning!'
              : '掃除してから puts cleaning strictly before locking up.',
          ],
        ),
      () =>
        turn(
          '二日/ふつか/the_2nd と/-/and 三日/みっか/the_3rd は、/は/on 毎日/まいにち/every_day 三時ごろ/さんじごろ/around_3_pm に/-/at 電話/でんわ/a_call を/-/object かけてね。/かけてね/please_make 紙/かみ/the_sheet は/-/as_for どうする？/どうする/what_about|On the 2nd and 3rd, please make the call around 3 PM each day. What about the sheet?',
          'Say whether you read before or after calling',
          ['番号の紙を/ばんごうのかみを/the_number_sheet', '会社の文章を/かいしゃのぶんしょうを/the_company_document'],
          [
            [
              '読んでから電話をかけます/よんでからでんわをかけます/call_after_reading_it',
              '読んでから means read it FIRST, then make the call.',
            ],
            [
              '読む前に電話をかけます/よむまえにでんわをかけます/call_before_reading_it',
              '読む前に means call BEFORE reading it!',
            ],
          ],
          (x, w, f) => [
            `I’ll make the call ${f ? 'before' : 'after'} reading ${x}.`,
            f
              ? '待って！/まって/wait 読む/よむ/reading 前に/まえに/before は/-/as_for 困るよ！/こまるよ/that’s_a_problem 読んでから/よんでから/after_reading かけてね！/かけてね/call|Wait, calling before reading will be a mess! Call after reading it!'
              : 'いいね！/いいね/great よく/-/carefully 読んでから/よんでから/after_reading かけてね！/かけてね/please_call|Great! Read it carefully before calling!',
            f ? 'shocked' : 'happy',
            f
              ? 'Calling 前に (before reading) leaves you unprepared on the phone.'
              : '読んでから ensures you have the details in front of you first.',
          ],
        ),
      () =>
        turn(
          '四日/よっか/the_4th と/-/and 五日/いつか/the_5th の/-/for 地図/ちず/map と/-/and 手紙、/てがみ/letter いつ/いつ/when 渡す？/わたす/will_you_hand_over|When will you hand over the map and letter for the 4th and 5th?',
          'Confirm copying before handing them over',
          ['四日の地図を/よっかのちずを/the_4th’s_map', '五日の手紙を/いつかのてがみを/the_5th’s_letter'],
          [
            [
              'コピーしてから渡します/こぴーしてからわたします/hand_over_after_copying',
              'コピーしてから means make a copy FIRST, then hand it over.',
            ],
            [
              'コピーする前に渡します/こぴーするまえにわたします/hand_over_before_copying',
              'コピーする前に means hand it over BEFORE copying it.',
            ],
          ],
          (x, w, f) => [
            `I’ll hand over ${x} ${f ? 'before' : 'after'} copying it.`,
            f
              ? 'コピー/こぴー/a_copy が/-/subject できないよ！/できないよ/we_can’t_make コピーしてから/こぴーしてから/after_copying 渡してね！/わたしてね/hand_it_over|Then we won’t be able to make a copy! Hand it over after copying it!'
              : 'ありがとう！/ありがとう/thanks 五日/いつか/the_5th の/-/of 朝/あさ/morning に/-/in お願いね！/おねがいね/please_do|Thanks! Please handle it on the morning of the 5th!',
            f ? 'unimpressed' : 'happy',
            f
              ? 'Handing it over 前に leaves the office without a copy.'
              : 'コピーしてから confirms the copy is safely made first.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜てから (after)',
          slot: 'Verb て-form',
          attach: '+ から + Action 2',
          feel: 'Emphasizes doing Action 1 FIRST, and only after that doing Action 2.',
          exampleStem: '部屋を掃除し',
          exampleEnd: 'てから',
          exampleAfter: '閉めます',
          exampleEn: 'I lock up after cleaning the room.',
        },
        {
          label: '〜前に (before)',
          slot: 'Verb dictionary form',
          attach: '+ 前に + Action 2',
          feel: 'Sets a deadline: do Action 2 BEFORE Action 1 happens.',
          exampleStem: '部屋を掃除する',
          exampleEnd: '前に',
          exampleAfter: '閉めます',
          exampleEn: 'I lock up before cleaning the room.',
        },
      ],
      moments: [
        {
          tag: 'DO X FIRST',
          prompt: 'Manager: When will you call about the sheet?',
          stem: '番号の紙を読んで',
          end: 'から',
          after: '電話をかけます',
          caption: 'Read first, then call',
        },
        {
          tag: 'BEFORE X',
          prompt: 'Manager: Wait—lock up BEFORE cleaning?',
          stem: '部屋を掃除する',
          end: '前に',
          after: '閉めます',
          caption: 'Wrong order flips meaning',
        },
      ],
    },
    [
      scenario('Packing for a week away', 'Mika', 'mika', 'Kitchen table with calendar', 'transfer', [
        () =>
          turn(
            '来月/らいげつ/next_month の/-/of 六日/むいか/the_6th か/-/or 七日/なのか/the_7th から/から/from 一週間/いっしゅうかん/one_week 休み/やすみ/vacation だね！/だね/it_is かばん/かばん/bag に/-/in 服/ふく/clothes は/-/as_for いつ/いつ/when 入れる？/いれる/will_you_pack|You have a week off starting the 6th or 7th next month! When are you packing your clothes?',
            'Tell Mika when you’ll pack your clothes',
            ['シャツと靴下を/しゃつとくつしたを/shirts_and_socks', 'セーターとズボンを/せーたーとずぼんを/sweater_and_trousers'],
            [
              [
                '洗濯してから入れます/せんたくしてからいれます/pack_them_after_washing',
                '洗濯してから means wash first, then pack.',
              ],
              [
                '出かける前に入れます/でかけるまえにいれます/pack_them_before_heading_out',
                '出かける前に means pack right before leaving.',
              ],
            ],
            (x, w, f) => [
              `I’ll pack ${x} ${f ? 'before heading out' : 'after doing laundry'}.`,
              f
                ? 'わあ、/わあ/whoa 忘れないでね！/わすれないでね/don’t_forget 早い/はやい/early ほう/ほう/option が/-/subject いいよ！/いいよ/is_safer|Whoa, don’t forget anything! Packing early is safer!'
                : 'いいね！/いいね/nice 綺麗な/きれいな/clean 服/ふく/clothes なら/-/with 楽しいね！/たのしいね/so_nice|Nice! Fresh clean clothes make a trip even better!',
              f ? 'expectant' : 'happy',
              'Notice how てから takes 洗濯して while 前に takes dictionary form 出かける.',
            ],
          ),
        () =>
          turn(
            '八日/ようか/the_8th と/-/and 九日/ここのか/the_9th は/-/as_for ホテル/ほてる/hotel に/-/at いるんだね！/いるんだね/you’re_staying 夕方ごろ/ゆうがたごろ/around_evening 着くんだね。/つくんだね/you’ll_arrive お風呂/おふろ/bath は/-/as_for いつ/いつ/when に/-/at する？/する/will_you_do|You’re staying at the hotel on the 8th and 9th, arriving around evening! When will you take a bath?',
            'Choose bath before or after dinner',
            ['晩御飯を/ばんごはんを/dinner', '美味しい魚を/おいしいさかなを/tasty_fish'],
            [
              [
                '食べる前にお風呂にします/たべるまえにおふろにします/take_a_bath_before_eating',
                '食べる前に puts the bath before dinner.',
              ],
              [
                '食べてからお風呂にします/たべてからおふろにします/take_a_bath_after_eating',
                '食べてから puts dinner first and the bath after.',
              ],
            ],
            (x, w, f) => [
              `I’ll take a bath ${f ? 'after' : 'before'} eating ${x}.`,
              f
                ? 'ゆっくりと/ゆっくりと/at_ease 食べてから/たべてから/after_eating お風呂/おふろ/bath も/-/also いいね！/いいね/sounds_lovely|A bath after eating at ease sounds lovely too!'
                : 'いいね！/いいね/nice 食べる/たべる/eating 前に/まえに/before お風呂、/おふろ/bath いいね！/いいね/great ゆっくり/ゆっくり/slowly 休んでね！/やすんでね/rest_up|Nice! A bath before dinner is great! Get plenty of rest!',
              'happy',
              '食べる前に vs. 食べてから flips the exact sequence of bath and dinner.',
            ],
          ),
      ]),
      scenario('The 20th deadline', 'Editor', 'editor', 'Bookshop work table', 'transfer', [
        () =>
          turn(
            'この/この/this 本/ほん/book の/-/of 仕事、/しごと/project 十日/とおか/the_10th から/から/from 二十日/はつか/the_20th まで/-/until だね！/だね/runs いつ/いつ/when 電話/でんわ/call しようか？/しようか/shall_we|This book project runs from the 10th to the 20th! When should we hop on a call?',
            'Decide whether to call after or before writing',
            ['文章を/ぶんしょうを/the_text', '十ページの文章を/じゅうぺーじのぶんしょうを/the_ten_page_text'],
            [
              [
                '書いてから電話します/かいてからでんわします/call_after_writing_it',
                '書いてから means finish writing first, then call.',
              ],
              [
                '書く前に電話します/かくまえにでんわします/call_before_writing_it',
                '書く前に means call to check in before writing.',
              ],
            ],
            (x, w, f) => [
              `I’ll call ${f ? 'before' : 'after'} writing ${x}.`,
              f
                ? 'いいね！/いいね/smart 書く/かく/writing 前に/まえに/before 十日/とおか/the_10th に/-/on 電話/でんわ/call しようね！/しようね/let’s|Smart! Let’s talk on the 10th before writing!'
                : 'わかった！/わかった/got_it 二十日/はつか/the_20th の/-/of 夕方/ゆうがた/evening に/-/in 待っているよ！/まっているよ/I’ll_be_waiting|Got it! I’ll wait for your call on the evening of the 20th!',
              'happy',
              '書いてから vs. 書く前に lets you schedule before or after the draft.',
            ],
          ),
        () =>
          turn(
            '一月/ひとつき/one_month か/-/or 二か月、/にかげつ/two_months 毎日/まいにち/every_day 大変だったね！/たいへんだったね/was_tough 仕事/しごと/project が/-/subject 終わってから、/おわってから/after_finishing どうする？/どうする/what_next|One or two months of daily work was tough! What’s the plan after this wraps up?',
            'Promise to rest before taking on more work',
            ['一月ゆっくりと/ひとつきゆっくりと/for_one_month_at_ease', '二週間ゆっくりと/にしゅうかんゆっくりと/for_two_weeks_at_ease'],
            [
              [
                '休んでから働きます/やすんでからはたらきます/work_after_resting',
                '休んでから means recover first, then get back to work.',
              ],
              [
                '休む前に働きます/やすむまえにはたらきます/work_before_resting',
                '休む前に means working BEFORE resting!',
              ],
            ],
            (x, w, f) => [
              `I’ll work ${f ? 'before' : 'after'} resting at ease for ${w ? 'two weeks' : 'one month'}.`,
              f
                ? 'えっ、/えっ/whoa それだと/-/doing_that 疲れるよ！/つかれるよ/you’ll_burn_out 休んでから/やすんでから/after_resting 働こうね！/はたらこうね/let’s_work|Whoa, you’ll burn out doing that! Rest up before working again!'
                : 'いいね！/いいね/wonderful ゆっくりと/ゆっくりと/at_ease 休んでから/やすんでから/after_resting また/-/again 会おうね！/あおうね/let’s_meet|Wonderful! Let’s meet again after you rest up!',
              f ? 'shocked' : 'happy',
              '休んでから puts recovery before the next project.',
            ],
          ),
      ]),
      scenario('Medicine timing at the clinic', 'Clinic staff', 'clerk', 'Neighborhood clinic reception', 'recall', [
        () =>
          turn(
            '一昨日/おととい/day_before_yesterday と/-/and 昨夜、/ゆうべ/last_night 風邪/かぜ/cold が/-/subject 大変でしたね。/たいへんでしたね/was_rough 今朝/けさ/this_morning の/-/of 薬/くすり/medicine は/-/as_for いつ/いつ/when 飲みますか？/のみますか/will_you_take|Your cold was rough the day before yesterday and last night. When will you take this morning’s medicine?',
            'Confirm when to take the medicine',
            ['朝御飯を/あさごはんを/breakfast', 'パンを/ぱんを/bread'],
            [
              [
                '食べてから薬を飲みます/たべてからくすりをのみます/take_medicine_after_eating',
                '食べてから means eat FIRST, then take the medicine.',
              ],
              [
                '食べる前に薬を飲みます/たべるまえにくすりをのみます/take_medicine_before_eating',
                '食べる前に means take the medicine BEFORE eating.',
              ],
            ],
            (x, w, f) => [
              `I’ll take the medicine ${f ? 'before' : 'after'} eating ${x}.`,
              f
                ? 'あ、/あ/oh この/この/this 薬/くすり/medicine は/-/as_for 食べてから/たべてから/after_eating ですよ！/ですよ/it_is 今晩/こんばん/tonight も/-/too 食べてから/たべてから/after_eating 飲んでくださいね！/のんでくださいね/please_take_it|Oh, this medicine is for AFTER eating! Tonight too, please take it after eating!'
                : 'はい、/はい/yes そうです！/そうです/that’s_right 今晩/こんばん/tonight も/-/also 食べてから/たべてから/after_eating 飲んでくださいね！/のんでくださいね/please_take_it|Yes, that’s right! Tonight too, please take it after eating!',
              f ? 'shocked' : 'happy',
              f
                ? 'At a clinic, mixing up 前に and てから flips medicine timing!'
                : '食べてから confirms you’ll take the medicine on a full stomach.',
            ],
          ),
        () =>
          turn(
            '明後日/あさって/day_after_tomorrow も/-/again 病院/びょういん/clinic へ/-/to 来てくださいね。/きてくださいね/please_come 夜/よる/night の/-/for 薬/くすり/medicine は/-/as_for いつ/いつ/when 飲みますか？/のみますか/do_you_take|Please come back to the clinic the day after tomorrow too. When do you take the nighttime medicine?',
            'Confirm bedtime medicine timing',
            ['白い薬を/しろいくすりを/the_white_medicine', 'もう一つの薬を/もうひとつのくすりを/the_other_medicine'],
            [
              [
                '寝る前に飲みます/ねるまえにのみます/take_it_before_going_to_bed',
                '寝る前に means before going to sleep.',
              ],
              [
                '寝てから飲みます/ねてからのみます/take_it_after_going_to_bed',
                '寝てから means AFTER falling asleep!',
              ],
            ],
            (x, w, f) => [
              `I’ll take ${x} ${f ? 'after' : 'before'} going to bed.`,
              f
                ? 'あはは、/あはは/haha 寝てから/ねてから/after_sleeping は/-/as_for 遅いですよ！/おそいですよ/too_late 寝る/ねる/going_to_bed 前に/まえに/before 飲んでくださいね！/のんでくださいね/please_take_it|Haha, after falling asleep is a bit late! Please take it before bed!'
                : 'はい、/はい/yes 寝る/ねる/going_to_bed 前に/まえに/before 水/みず/water で/-/with 飲んでくださいね！/のんでくださいね/please_take_it|Yes, please take it with water before going to bed!',
              f ? 'shocked' : 'happy',
              f
                ? 'The clinic staff laughs—you can’t take medicine after you’re already asleep!'
                : 'Dictionary form 寝る + 前に sets the exact bedtime order.',
            ],
          ),
      ]),
      scenario('Looking across the years', 'Ken', 'ken', 'Café table with old calendars', 'recall', [
        () =>
          turn(
            'おととし、/おととし/year_before_last 遠い/とおい/faraway 国/くに/country へ/-/to 行ったね！/いったね/we_went さ来年/さらいねん/year_after_next も/-/again 行こうか？/いこうか/shall_we_go|The year before last we went to a faraway country! Should we go again the year after next?',
            'Tell Ken when you’ll brush up on the language',
            ['英語を/えいごを/English', 'その国の言葉を/そのくにのことばを/that_country’s_language'],
            [
              [
                '勉強してから行きます/べんきょうしてからいきます/go_after_studying',
                '勉強してから means study FIRST, then go.',
              ],
              [
                '勉強する前に行きます/べんきょうするまえにいきます/go_before_studying',
                '勉強する前に means head out BEFORE studying!',
              ],
            ],
            (x, w, f) => [
              `I’ll go ${f ? 'before' : 'after'} studying ${x}.`,
              f
                ? 'あはは、/あはは/haha それも/-/that_too 面白いね！/おもしろいね/sounds_fun 字引/じびき/dictionary を/-/object かばん/-/bag に/-/in 入れよう！/いれよう/let’s_pack|Haha, that sounds fun too! Let’s pack a dictionary!'
                : 'いいね！/いいね/great さ来年/さらいねん/year_after_next まで/-/until まだ/-/still 時間/じかん/time が/-/subject あるね！/あるね/we_have|Great! We still have plenty of time until the year after next!',
              'happy',
              '勉強してから puts prep before departure; 勉強する前に jumps right in.',
            ],
          ),
        () =>
          turn(
            'さ来年/さらいねん/year_after_next の/-/of 休み、/やすみ/break 一週間/いっしゅうかん/one_week か/-/or 十日/とおか/ten_days くらい/-/about が/-/subject いいね！/いいね/sounds_great 切符/きっぷ/tickets や/-/and かばん/-/bag は/-/as_for いつ/いつ/when 買う？/かう/will_we_buy|One week or about ten days off the year after next sounds great! When should we buy the tickets and bag?',
            'Confirm buying tickets before leaving',
            ['切符を/きっぷを/the_tickets', '新しいかばんを/あたらしいかばんを/a_new_bag'],
            [
              [
                '出かける前に買います/でかけるまえにかいます/buy_before_heading_out',
                '出かける前に means buy it beforehand.',
              ],
              [
                '出かけてから買います/でかけてからかいます/buy_after_heading_out',
                '出かけてから means wait until AFTER leaving!',
              ],
            ],
            (x, w, f) => [
              `I’ll buy ${x} ${f ? 'after' : 'before'} heading out.`,
              f
                ? w
                  ? 'えっ、/えっ/whoa 出かけてから/でかけてから/after_heading_out だと/-/then 大変だよ！/たいへんだよ/it’ll_be_a_hassle 前に/まえに/before 買おうね！/かおうね/let’s_buy|Whoa, buying it after we leave will be a hassle! Let’s get it beforehand!'
                  : 'えっ、/えっ/whoa 出かけてから/でかけてから/after_heading_out だと/-/then 高いよ！/たかいよ/they’ll_be_pricey 前に/まえに/before 買おうね！/かおうね/let’s_buy|Whoa, buying them after we leave will be pricey! Let’s get them beforehand!'
                : 'そうだね！/そうだね/right 早く/はやく/early 買って、/かって/buy_and ゆっくりと/ゆっくりと/at_ease 出かけよう！/でかけよう/let’s_head_out|Right! Let’s buy them early and head out with zero rush!',
              f ? 'shocked' : 'happy',
              '出かける前に secures everything early; 出かけてから waits until you’re already out the door.',
            ],
          ),
      ]),
    ],
  ),
};
