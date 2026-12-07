import { turn, chooseWord, scenario, lesson, makeUnit } from './lesson_helpers.js';

export const N5_C6_UNITS = [
  makeUnit(
    'n5-u29',
    'N5',
    'Rules & Permission',
    'Ask what’s allowed and confirm museum and house rules.',
    '〜てもいい vs. 〜てはいけない — Asking permission vs. Must not do',
    [
      ['写真', 'しゃしん', 'photograph (写真を撮る)'],
      ['撮る', 'とる', 'to take a photo (写真を撮る)'],
      ['電気', 'でんき', 'electricity / light (電気を消す)'],
      ['消す', 'けす', 'to turn off / erase (電気を消す)'],
      ['窓', 'まど', 'window (窓を開ける)'],
      ['危ない', 'あぶない', 'dangerous (危ないですから)'],
    ],
  ),
  makeUnit(
    'n5-u30',
    'N5',
    'Errands & Obligations',
    'Say what you must finish—and what you can skip—before Friday.',
    '〜なければならない vs. 〜なくてもいい — Must do vs. Don’t have to',
    [
      ['郵便局', 'ゆうびんきょく', 'post office (郵便局へ行く)'],
      ['切手', 'きって', 'postage stamp (切手を貼る)'],
      ['封筒', 'ふうとう', 'envelope (封筒に入れる)'],
      ['返す', 'かえす', 'to return something (本を返す)'],
      ['覚える', 'おぼえる', 'to memorize (漢字を覚える)'],
      ['要る', 'いる', 'to need (切手が要る)'],
    ],
  ),
  makeUnit(
    'n5-u31',
    'N5',
    'Summer Break Plans',
    'Share what you intend to do—and skip—over the holidays.',
    '〜つもり vs. 〜ないつもり — Plan to do vs. Plan not to do',
    [
      ['夏休み', 'なつやすみ', 'summer vacation (夏休みの旅行)'],
      ['旅行', 'りょこう', 'travel / trip (外国へ旅行する)'],
      ['海', 'うみ', 'sea / beach (海で泳ぐ)'],
      ['山', 'やま', 'mountain (山に登る)'],
      ['泳ぐ', 'およぐ', 'to swim (海やプールで泳ぐ)'],
      ['習う', 'ならう', 'to learn (料理を習う)'],
    ],
  ),
  makeUnit(
    'n5-u32',
    'N5',
    'Life Experiences',
    'Talk about things you have—or have never—tried before.',
    '〜たことがある vs. 〜たことがない — Have done vs. Have never done',
    [
      ['初めて', 'はじめて', 'for the first time (初めて作る)'],
      ['地下鉄', 'ちかてつ', 'subway (地下鉄に乗る)'],
      ['階段', 'かいだん', 'stairs (階段を登る)'],
      ['カレー', 'かれー', 'curry (カレーを作る)'],
      ['お菓子', 'おかし', 'sweets / snacks (お菓子を作る)'],
      ['交差点', 'こうさてん', 'intersection (大きい交差点)'],
    ],
  ),
];

export const N5_C6_LESSONS = {
  'n5-u29': lesson(
    'At the art gallery',
    'Gallery staff',
    'clerk',
    '〜てもいい · 〜てはいけない',
    [
      () =>
        turn(
          'ここは/ここは/here 有名な/ゆうめいな/famous 絵/え/painting の/-/of 部屋/へや/room です。/です/is カメラ/かめら/camera を/-/object_marker 持っていますね。/もっていますね/you_have_right 何か/なにか/any 質問/しつもん/question が/-/subject_marker ありますか？/ありますか/do_you_have|This is the famous painting room. I see you have a camera—any questions?',
          'Ask if photos are allowed, or state the rule',
          ['写真を/しゃしんを/photos', '絵の写真を/えのしゃしんを/photos_of_the_painting'],
          [
            [
              '撮ってもいいですか/とってもいいですか/may_I_take',
              'Attach てもいいですか to the て-form of a verb (撮る → 撮って) to politely ask permission.',
            ],
            [
              '撮ってはいけません/とってはいけません/must_not_take',
              'Attach てはいけません to the て-form to state a prohibition (“must not”).',
            ],
          ],
          (x, w, f) => [
            f ? `You must not take ${x}.` : `May I take ${x}?`,
            f
              ? 'おっ、/おっ/oh それは/それは/that 私の/わたしの/my 言葉/ことば/line ですよ！/ですよ/is はい、/はい/yes ここでは/ここでは/here 一枚も/いちまいも/not_even_one 撮ってはいけません。/とってはいけません/must_not_take|Oh, that’s my line! Yes, not even one photo is allowed here.'
              : 'すみません、/すみません/sorry ここでは/ここでは/here 一枚も/いちまいも/not_even_one 撮ってはいけません。/とってはいけません/must_not_take ゆっくり/ゆっくり/slowly 目で/めで/with_your_eyes 見てくださいね。/みてくださいね/please_look|Sorry, not even one photo is allowed here. Please enjoy it with your eyes.',
            f ? 'shocked' : 'expectant',
            f
              ? 'てはいけません states a strict rule, which sounded like you were policing the gallery staff!'
              : 'てもいいですか politely asks permission before snapping a photo.',
          ],
        ),
      (h) =>
        turn(
          h[0].f
            ? 'よく/よく/well 知っていますね！/しっていますね/you_know それから、/それから/also この部屋は/このへやは/this_room とても/とても/very 静かですよ。/しずかですよ/is_quiet 声/こえ/voice の/-/of ことは/ことは/rule 聞きましたか？/ききましたか/did_you_hear|You know the rules well! Also, this room is very quiet—did you hear the rule about voices?'
            : 'カメラ/かめら/camera は/-/topic かばんに/かばんに/in_your_bag 入れてくださいね。/いれてくださいね/please_put それから、/それから/also この部屋は/このへやは/this_room とても/とても/very 静かですよ。/しずかですよ/is_quiet 声/こえ/voice の/-/of ことは/ことは/rule 聞きましたか？/ききましたか/did_you_hear|Please put your camera in your bag. Also, this room is very quiet—did you hear the rule about voices?',
          'Confirm the quiet rule, or ask to speak up',
          ['大きい声で/おおきいこえで/in_a_loud_voice', 'この部屋で/このへやで/in_this_room'],
          [
            [
              '話してはいけませんね/はなしてはいけませんね/must_not_talk_right',
              'Adding ね to てはいけません confirms a rule: “I must not talk, right?”',
            ],
            [
              '話してもいいですか/はなしてもいいですか/may_I_talk',
              '話す → 話して + もいいですか asks whether talking is permitted.',
            ],
          ],
          (x, w, f) => [
            f ? `May I talk ${x}?` : `I must not talk ${x}, right?`,
            f
              ? 'いいえ、/いいえ/no うるさいですから、/うるさいですから/because_it’s_noisy 小さい/ちいさい/quiet 声/こえ/voice で/-/in 話してくださいね。/はなしてくださいね/please_speak|No, it gets noisy, so please speak in a quiet voice.'
              : 'はい、/はい/yes そうです！/そうです/that’s_right うるさいですから、/うるさいですから/because_it’s_noisy 小さい/ちいさい/quiet 声/こえ/voice で/-/in 話してくださいね。/はなしてくださいね/please_speak|Yes, that’s right! It gets noisy, so please speak in a quiet voice.',
            f ? 'unimpressed' : 'happy',
            f
              ? 'Asking to speak up right after hearing the room is quiet gets a gentle reminder.'
              : '話してはいけませんね shows you respect the quiet gallery space.',
          ],
        ),
      (h) =>
        turn(
          h[1].f
            ? '静かに/しずかに/quietly お願いしますね。/おねがいしますね/please あ、/あ/oh 出口の/でぐちの/exit ドア/どあ/door は/-/topic 少し/すこし/a_little 重いですよ。/おもいですよ/is_heavy 横に/よこに/next_to 白い/しろい/white ボタン/ぼたん/button が/-/subject_marker ありますね。/ありますね/there_is|Please keep it quiet. Oh, the exit door is a bit heavy. There’s a white button right next to it.'
            : 'ありがとうございます！/ありがとうございます/thank_you あ、/あ/oh 出口の/でぐちの/exit ドア/どあ/door は/-/topic 少し/すこし/a_little 重いですよ。/おもいですよ/is_heavy 横に/よこに/next_to 白い/しろい/white ボタン/ぼたん/button が/-/subject_marker ありますね。/ありますね/there_is|Thank you! Oh, the exit door is a bit heavy. There’s a white button right next to it.',
          'Ask to press the exit button, or check if it is off-limits',
          ['そのボタンを/そのぼたんを/that_button', '出口のドアを/でぐちのどあを/the_exit_door'],
          [
            [
              '押してもいいですか/おしてもいいですか/may_I_push',
              '押す → 押して + もいいですか asks if it is okay to press or push something.',
            ],
            [
              '押してはいけませんね/おしてはいけませんね/must_not_push_right',
              '押してはいけませんね checks whether pushing it is forbidden.',
            ],
          ],
          (x, w, f) => [
            f ? `I must not ${w ? 'push' : 'press'} ${x}, right?` : `May I ${w ? 'push' : 'press'} ${x}?`,
            f
              ? 'あ、/あ/oh いいえ、/いいえ/no それは/それは/that 押してもいいですよ！/おしてもいいですよ/you_may_push 出口/でぐち/exit ですから、/ですから/since_it’s どうぞ！/どうぞ/go_ahead|Oh no, you may ' +
                (w ? 'push' : 'press') +
                ' that one! It’s the exit, go right ahead!'
              : 'はい、/はい/yes 押してもいいですよ！/おしてもいいですよ/you_may_push ゆっくり/ゆっくり/slowly 開きますからね。/あきますからね/it_opens また/また/again 来てください！/きてください/please_come|Yes, you may ' +
                (w ? 'push' : 'press') +
                ' it! It opens slowly. Please come again!',
            f ? 'expectant' : 'happy',
            f
              ? 'Checking with 押してはいけませんね makes the staff laugh and clarify that this button is meant for visitors.'
              : '押してもいいですか politely confirms before opening the exit door.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜てもいい',
          slot: 'Verb て-form',
          attach: '+ もいいですか',
          feel: 'Politely asks whether an action is allowed.',
          exampleStem: '写真を撮っ',
          exampleEnd: 'てもいいですか',
          exampleEn: 'May I take photos?',
        },
        {
          label: '〜てはいけない',
          slot: 'Verb て-form',
          attach: '+ はいけません',
          feel: 'Politely states a rule or prohibition (“must not”).',
          exampleStem: '写真を撮っ',
          exampleEnd: 'てはいけません',
          exampleEn: 'You must not take photos.',
        },
      ],
      moments: [
        {
          tag: 'ASKING FIRST',
          prompt: 'Gallery staff: I see you have a camera—any questions?',
          stem: '写真を撮っ',
          end: 'てもいいですか',
          caption: 'Ask politely',
        },
        {
          tag: 'QUIET ROOM',
          prompt: 'Gallery staff: This room is very quiet.',
          stem: '大きい声で話し',
          end: 'てはいけませんね',
          caption: 'Confirm the rule',
        },
      ],
    },
    [
      scenario('New apartment rules', 'Landlord', 'boss', 'Moving into your apartment', 'transfer', [
        () =>
          turn(
            'ここは/ここは/here 新しい/あたらしい/new アパート/あぱーと/apartment ですから、/ですから/since 部屋が/へやが/the_room とても/とても/very 綺麗ですよ。/きれいですよ/is_clean たばこの/たばこの/smoking ことは/ことは/rule 聞きましたか？/ききましたか/did_you_hear|This is a new apartment, so the room is really clean. Did you hear the rule about smoking?',
            'Ask to smoke inside, or confirm the no-smoking rule',
            ['部屋でたばこを/へやでたばこを/cigarettes_in_the_room', 'このアパートでたばこを/このあぱーとでたばこを/cigarettes_in_this_apartment'],
            [
              [
                '吸ってもいいですか/すってもいいですか/may_I_smoke',
                '吸う ends in う, so its て-form uses a small っ: 吸う → 吸って + もいいですか.',
              ],
              [
                '吸ってはいけませんね/すってはいけませんね/must_not_smoke_right',
                '吸ってはいけませんね confirms that smoking indoors is forbidden.',
              ],
            ],
            (x, w, f) => [
              f ? `I must not smoke ${x}, right?` : `May I smoke ${x}?`,
              f
                ? 'はい、/はい/yes そうです！/そうです/that’s_right 部屋の中では/へやのなかでは/inside_the_room 吸ってはいけません。/すってはいけません/must_not_smoke 外の/そとの/outside 庭に/にわに/in_the_yard 灰皿/はいざら/ashtray が/-/subject_marker ありますよ。/ありますよ/there_is|Yes, that’s right! You must not smoke inside the room. There’s an ashtray in the outside yard.'
                : 'すみません、/すみません/sorry 部屋の中では/へやのなかでは/inside_the_room 吸ってはいけません。/すってはいけません/must_not_smoke 外の/そとの/outside 庭に/にわに/in_the_yard 灰皿/はいざら/ashtray が/-/subject_marker ありますよ。/ありますよ/there_is|Sorry, you must not smoke inside the room. There’s an ashtray in the outside yard.',
              f ? 'happy' : 'unimpressed',
              f
                ? 'Confirming the rule with てはいけませんね starts things off smoothly with your landlord.'
                : 'Asking to smoke indoors gets a polite point toward the yard ashtray.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? 'よく/よく/well 分かりますね！/わかりますね/you_understand それから、/それから/also 雨の日は/あめのひは/on_rainy_days この/この/this 大きい/おおきい/big 窓/まど/window から/-/through 水が/みずが/water 入りますよ。/はいりますよ/gets_in|You’ve got it! Also, on rainy days water gets in through this big window.'
              : '庭は/にわは/the_yard 広くて/ひろくて/spacious_and 静かですよ。/しずかですよ/is_quiet あ、/あ/oh 雨の日は/あめのひは/on_rainy_days この/この/this 大きい/おおきい/big 窓/まど/window から/-/through 水が/みずが/water 入りますよ。/はいりますよ/gets_in|The yard is spacious and quiet. Oh, on rainy days water gets in through this big window.',
            'Confirm the rainy-day window rule',
            ['雨の日に窓を/あめのひにまどを/the_window_on_rainy_days', '風が強い日に窓を/かぜがつよいひにまどを/the_window_on_windy_days'],
            [
              [
                '開けてはいけませんね/あけてはいけませんね/must_not_open_right',
                '開ける → 開けて + はいけませんね confirms that leaving it open is not allowed.',
              ],
              [
                '開けてもいいですか/あけてもいいですか/may_I_open',
                '開けてもいいですか asks if you may open it anyway.',
              ],
            ],
            (x, w, f) => [
              f ? `May I open ${x}?` : `I must not open ${x}, right?`,
              f
                ? 'いいえ、/いいえ/no 開けてはいけませんよ！/あけてはいけませんよ/you_must_not_open 部屋に/へやに/into_the_room 水が/みずが/water 入りますから。/はいりますから/because_it_gets_in|No, you must not open it! Water gets into the room.'
                : 'はい、/はい/yes よく/よく/tightly 閉めてくださいね。/しめてくださいね/please_close では、/では/here 鍵を/かぎを/the_key 渡します！/わたします/I’ll_hand_you|Yes, please keep it closed tight. Here, I’ll hand you the key!',
              f ? 'shocked' : 'happy',
              f
                ? 'Asking to open the window right after a rain warning startles your landlord.'
                : '開けてはいけませんね reassures your landlord that you’ll keep the room dry.',
            ],
          ),
      ]),
      scenario('Winter sharehouse heater', 'Mika', 'mika', 'Sharehouse in winter', 'transfer', [
        () =>
          turn(
            'うわ、/うわ/whoa 今日は/きょうは/today とても/とても/very 寒いね！/さむいね/it’s_cold 古い/ふるい/old ストーブ/すとーぶ/heater が/-/subject_marker あるけど、/あるけど/is_here_but どうする？/どうする/what_should_we_do|Whoa, it’s freezing today! There’s an old heater here—what should we do?',
            'Ask to turn it on, or warn not to',
            ['ストーブを/すとーぶを/the_heater', '部屋の電気を/へやのでんきを/the_room_light'],
            [
              [
                'つけてもいい？/つけてもいい/may_I_turn_on',
                'Casual 〜てもいい？ asks a friend or roommate for permission.',
              ],
              [
                'つけてはいけないよ/-/must_not_turn_on',
                'Casual 〜てはいけない states a strict rule (“must not”).',
              ],
            ],
            (x, w, f) => [
              f ? `We mustn’t turn on ${x}.` : `Can I turn on ${x}?`,
              f
                ? 'えっ、/えっ/whoa 古くて/ふるくて/old_and 危ない/あぶない/dangerous のね！/のね/I_see 分かった、/わかった/got_it じゃあ/じゃあ/then 厚い/あつい/thick セーターを/せーたーを/a_sweater 着るよ。/きるよ/I’ll_wear|Whoa, it’s old and dangerous! Got it, I’ll put on a thick sweater then.'
                : 'うん、/うん/yeah いいよ！/いいよ/sure とても/とても/so 寒いからね。/さむいからね/because_it’s_cold 部屋を/へやを/the_room 出る時/でるとき/when_leaving は/-/topic 忘れないでね。/わすれないでね/don’t_forget|Yeah, go ahead! It’s so cold. Just don’t forget it when we leave the room.',
              f ? 'shocked' : 'happy',
              f
                ? 'つけてはいけないよ warns Mika away from the old appliance, so she layers up instead.'
                : 'つけてもいい？ casually checks with your roommate before switching it on.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? '厚い/あつい/thick セーター、/せーたー/sweater 暖かいね！/あたたかいね/is_warm あ、/あ/oh もう/もう/already 寝る/ねる/sleep 時間/じかん/time だね。/だね/it_is 部屋の/へやの/room’s 電気、/でんき/light もう/もう/now いいかな？/いいかな/is_it_okay|This thick sweater is warm! Oh, it’s bedtime already. Good to turn off the room light now?'
              : '暖かくなったね！/あたたかくなったね/it_warmed_up あ、/あ/oh もう/もう/already 寝る/ねる/sleep 時間/じかん/time だね。/だね/it_is ストーブと/すとーぶと/heater_and 電気、/でんき/light もう/もう/now いいかな？/いいかな/is_it_okay|It warmed up! Oh, it’s bedtime already. Good to switch off the heater and light now?',
            'Ask to turn them off, or say not to',
            h[0].f
              ? ['部屋の電気を/へやのでんきを/the_room_light', '廊下の電気を/ろうかのでんきを/the_hallway_light']
              : ['ストーブと電気を/すとーぶとでんきを/the_heater_and_light', '部屋の電気を/へやのでんきを/the_room_light'],
            [
              [
                '消してもいい？/けしてもいい/may_I_turn_off',
                '消す → 消して + もいい？ casually asks if you can switch something off.',
              ],
              [
                '消してはいけないよ/けしてはいけないよ/must_not_turn_off',
                '消してはいけないよ casually forbids turning it off.',
              ],
            ],
            (x, w, f) => [
              f ? `We mustn’t turn off ${x}.` : `Can I turn off ${x}?`,
              f
                ? 'えっ、/えっ/what 寝る時/ねるとき/when_sleeping に/-/at 危ないよ！/あぶないよ/it’s_dangerous 全部/ぜんぶ/all 消すよ！/けすよ/I’m_turning_off|What, that’s dangerous when we sleep! I’m turning everything off!'
                : 'うん、/うん/yeah 全部/ぜんぶ/all 消していいよ！/けしていいよ/you_can_turn_off 寝る時/ねるとき/when_sleeping は/-/topic 危ないからね。/あぶないからね/because_it’s_dangerous また/また/again 明日ね！/あしたね/tomorrow|Yeah, go ahead and turn everything off! Leaving them on when sleeping is dangerous. See you tomorrow!',
              f ? 'shocked' : 'happy',
              f
                ? 'Saying 消してはいけないよ at bedtime alarms Mika over the safety risk.'
                : '消してもいい？ wraps up the cozy winter night safely.',
            ],
          ),
      ]),
      scenario('Used bookshop & café', 'Shop clerk', 'clerk', 'Cozy bookshop café', 'recall', [
        () =>
          turn(
            'いらっしゃいませ！/いらっしゃいませ/welcome ここでは/ここでは/here 古い/ふるい/used 本を/ほんを/books 売っていますよ。/うっていますよ/we_sell 一冊/いっさつ/one_book 五百円、/ごひゃくえん/500_yen お茶は/おちゃは/tea 一杯/いっぱい/one_cup 三百円/さんびゃくえん/300_yen です。/です/is 椅子も/いすも/chairs_too どうぞ！/どうぞ/feel_free|Welcome! We sell used books here. One book is 500 yen, and a cup of tea is 300 yen. Feel free to take a seat!',
            'Ask if you can browse a book here',
            ['ここで本を一冊/ここでほんをいっさつ/one_book_here', 'テーブルで雑誌を一冊/てーぶるでざっしをいっさつ/one_magazine_at_the_table'],
            [
              [
                '読んでもいいですか/よんでもいいですか/may_I_read',
                '読む ends in む, so its て-form uses んで: 読む → 読んで + もいいですか.',
              ],
              [
                '読んではいけませんね/よんではいけませんね/must_not_read_right',
                '読んではいけませんね checks whether browsing before buying is forbidden.',
              ],
            ],
            (x, w, f) => [
              f ? `I must not read ${x}, right?` : `May I read ${x}?`,
              f
                ? 'いいえ、/いいえ/no 読んでもいいですよ！/よんでもいいですよ/you_may_read まだ/まだ/not_yet 買っていない/かっていない/bought 本は/ほんは/books 半分/はんぶん/half まで/-/up_to どうぞ！/どうぞ/feel_free|No, you may read! Feel free to read up to half of any book you haven’t bought yet.'
                : 'はい、/はい/yes どうぞ！/どうぞ/go_ahead でも、/でも/just まだ/まだ/not_yet 買っていない/かっていない/bought 本は/ほんは/books 半分/はんぶん/half だけ/-/only 読んでくださいね。/よんでくださいね/please_read|Yes, go ahead! Just only read half of any book you haven’t bought yet.',
              f ? 'expectant' : 'happy',
              f
                ? 'Checking with 読んではいけませんね prompts the clerk to share the friendly half-book policy.'
                : '読んでもいいですか politely checks before curling up with a book.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? 'あ、/あ/oh 買いますか！/かいますか/buying_it 本が/ほんが/book 一冊/いっさつ/one_book 五百円、/ごひゃくえん/500_yen お茶が/おちゃが/tea 一杯/いっぱい/one_cup 三百円で、/さんびゃくえんで/300_yen_so 丁度/ちょうど/exactly 八百円/はっぴゃくえん/800_yen です。/です/is 外にも/そとにも/outside_too 椅子が/いすが/chairs ありますよ。/ありますよ/there_are|Oh, buying it! One book is 500 yen and one cup of tea is 300 yen—that’s 800 yen exact. There are chairs outside too.'
              : '面白い/おもしろい/interesting 本/ほん/book ですね！/ですね/isn’t_it 本が/ほんが/book 一冊/いっさつ/one_book 五百円、/ごひゃくえん/500_yen お茶が/おちゃが/tea 一杯/いっぱい/one_cup 三百円で、/さんびゃくえんで/300_yen_so 丁度/ちょうど/exactly 八百円/はっぴゃくえん/800_yen です。/です/is 外にも/そとにも/outside_too 椅子が/いすが/chairs ありますよ。/ありますよ/there_are|Fun book, right! One book is 500 yen and one cup of tea is 300 yen—that’s 800 yen exact. There are chairs outside too.',
            'Ask if you may take your tea outside',
            ['店の外でお茶を/みせのそとでおちゃを/tea_outside_the_shop', '外の椅子でお茶を/そとのいすでおちゃを/tea_at_the_outside_chairs'],
            [
              [
                '飲んでもいいですか/のんでもいいですか/may_I_drink',
                '飲む → 飲んで + もいいですか politely asks permission to drink there.',
              ],
              [
                '飲んではいけませんね/のんではいけませんね/must_not_drink_right',
                '飲んではいけませんね checks whether outside drinks are not allowed.',
              ],
            ],
            (x, w, f) => [
              f ? `I must not drink ${x}, right?` : `May I drink ${x}?`,
              f
                ? 'いいえ、/いいえ/no 大丈夫ですよ！/だいじょうぶですよ/it’s_fine 外の/そとの/outside 椅子で/いすで/at_the_chairs 飲んでもいいですから、/のんでもいいですから/you_may_drink_so どうぞ！/どうぞ/go_ahead|No, it’s totally fine! You may drink at the outside chairs, go right ahead!'
                : 'はい、/はい/yes 外の/そとの/outside 椅子で/いすで/at_the_chairs 飲んでもいいですよ！/のんでもいいですよ/you_may_drink ゆっくり/ゆっくり/leisurely 読んでくださいね。/よんでくださいね/please_read|Yes, you may drink at the outside chairs! Enjoy your read.',
              f ? 'expectant' : 'happy',
              f
                ? 'The clerk reassures you that taking your tea to the patio seats is completely fine.'
                : '飲んでもいいですか cleanly asks before heading out to the patio.',
            ],
          ),
      ]),
      scenario('Locking up the shop', 'Manager', 'boss', 'Closing time at night', 'recall', [
        () =>
          turn(
            'もう/もう/already 帰る時/かえるとき/time_to_go_home ですね！/ですね/isn’t_it もう/もう/anymore 誰も/だれも/nobody いませんよ。/いませんよ/is_here 戸/と/sliding_door と/-/and 窓/まど/windows は/-/as_for 今/いま/now どうしますか？/どうしますか/what_should_we_do|It’s time to head home! Nobody else is here now. What should we do about the sliding door and windows?',
            'Ask to close up, or check the rule',
            ['この戸と窓を/このととまどを/this_sliding_door_and_windows', '全部の窓を/ぜんぶのまどを/all_the_windows'],
            [
              [
                '閉めてもいいですか/しめてもいいですか/may_I_close',
                '閉める is a ru-verb: 閉める → 閉めて + もいいですか.',
              ],
              [
                '閉めてはいけませんね/しめてはいけませんね/must_not_close_right',
                '閉めてはいけませんね checks whether they must stay open.',
              ],
            ],
            (x, w, f) => [
              f ? `I must not close ${x}, right?` : `May I close ${x}?`,
              f
                ? 'えっ、/えっ/what 全部/ぜんぶ/all 閉めてくださいよ！/しめてくださいよ/please_close 夜は/よるは/at_night 危ないですから！/あぶないですから/because_it’s_dangerous|What, please close all of them! It’s dangerous at night!'
                : 'はい、/はい/yes 全部/ぜんぶ/all 閉めてくださいね！/しめてくださいね/please_close ありがとうございます。/ありがとうございます/thank_you|Yes, please close all of them! Thank you.',
              f ? 'shocked' : 'happy',
              f
                ? 'Getting the closing rule backwards alarms your manager.'
                : '閉めてもいいですか smoothly checks before locking up for the night.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? 'はい、/はい/yes 戸/と/sliding_door と/-/and 窓/まど/windows は/-/topic 閉めましたね！/しめましたね/we_closed それから、/それから/also 入口の/いりぐちの/entrance 電気は/でんきは/light 夜も/よるも/at_night_too つけていますよ。/つけていますよ/we_keep_on 暗い/くらい/dark 道/みち/street ですからね。/ですからね/because_it’s|Alright, the sliding door and windows are closed! Also, we keep the entrance light on at night too, because the street is dark.'
              : 'ありがとうございます！/ありがとうございます/thank_you それから、/それから/also 入口の/いりぐちの/entrance 電気は/でんきは/light 夜も/よるも/at_night_too つけていますよ。/つけていますよ/we_keep_on 暗い/くらい/dark 道/みち/street ですからね。/ですからね/because_it’s|Thank you! Also, we keep the entrance light on at night too, because the street is dark.',
            'Confirm the entrance light exception',
            ['入口の電気は/いりぐちのでんきは/the_entrance_light', '廊下の電気は/ろうかのでんきは/the_hallway_light'],
            [
              [
                '消してはいけませんね/けしてはいけませんね/must_not_turn_off_right',
                '消してはいけませんね confirms you must leave that light on.',
              ],
              [
                '消してもいいですか/けしてもいいですか/may_I_turn_off',
                '消してもいいですか asks if you may switch it off anyway.',
              ],
            ],
            (x, w, f) => [
              f ? `May I turn off ${x}?` : `I must not turn off ${x}, right?`,
              f
                ? 'いいえ、/いいえ/no 暗くて/くらくて/dark_and 危ないですから、/あぶないですから/because_it’s_dangerous 消してはいけませんよ！/けしてはいけませんよ/you_must_not_turn_off|No, it’s dark and dangerous, so you must not turn it off!'
                : 'はい、/はい/yes そこだけ/そこだけ/just_that_one 消さないでくださいね！/けさないでくださいね/please_don’t_turn_off では、/では/well また/また/again 明日！/あした/tomorrow|Yes, just don’t turn that one off! See you tomorrow!',
              f ? 'unimpressed' : 'happy',
              f
                ? 'Asking to turn it off right after hearing why it stays on makes your manager repeat the rule.'
                : '消してはいけませんね confirms you caught the night-light exception.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u30': lesson(
    'At the post office',
    'Postal clerk',
    'clerk',
    '〜なければなりません · 〜なくてもいいです',
    [
      () =>
        turn(
          'いらっしゃいませ！/いらっしゃいませ/welcome 郵便局/ゆうびんきょく/post_office へ/-/to ようこそ。/ようこそ/welcome その/その/that 封筒/ふうとう/envelope を/-/object_marker 出しますか？/だしますか/are_you_mailing 切手/きって/a_stamp が/-/subject_marker 要りますよ。/いりますよ/is_needed|Welcome to the post office! Mailing that envelope? You need a stamp.',
          'Confirm whether you must put a stamp on',
          ['封筒に切手を/ふうとうにきってを/a_stamp_on_the_envelope', '葉書に切手を/はがきにきってを/a_stamp_on_the_postcard'],
          [
            [
              '貼らなければなりません/はらなければなりません/must_stick_on',
              'From the ない-form (貼らない), drop い and add ければなりません to say “must.”',
            ],
            [
              '貼らなくてもいいです/はらなくてもいいです/don’t_have_to_stick_on',
              'From the ない-form (貼らない), drop い and add くてもいいです to say “don’t have to.”',
            ],
          ],
          (x, w, f) => [
            f ? `I don’t have to put ${x}.` : `I have to put ${x}.`,
            f
              ? 'えっ、/えっ/what 切手/きって/stamp が/-/subject_marker 要りますよ！/いりますよ/is_needed 今/いま/now ここで/ここで/right_here 貼ってくださいね。/はってくださいね/please_stick_it|What—you do need a stamp! Please stick one on right here.'
              : 'はい、/はい/yes そうです！/そうです/that’s_right 切手は/きっては/stamps 一枚/いちまい/one_stamp 百円/ひゃくえん/100_yen です。/です/is そして、/そして/and ここに/ここに/here 貼ってくださいね。/はってくださいね/please_stick_it|Yes, that’s right! Stamps are 100 yen each. And please stick it right here.',
            f ? 'shocked' : 'happy',
            f
              ? 'Saying 貼らなくてもいいです contradicts the postage rule, so the clerk stops you.'
              : '貼らなければなりません confirms that a stamp is required.',
          ],
        ),
      (h) =>
        turn(
          h[0].f
            ? 'はい、/はい/yes 切手を/きってを/the_stamp どうぞ！/どうぞ/here_you_go あ、/あ/oh この/この/this 葉書/はがき/postcard と/-/and 封筒、/ふうとう/envelope どちら/どちら/both にも/-/on 自分の/じぶんの/your_own 名前/なまえ/name が/-/subject_marker まだですね。/まだですね/not_yet|Here’s your stamp! Oh, neither this postcard nor envelope has your own name on it yet.'
            : '綺麗に/きれいに/neatly 貼りましたね！/はりましたね/you_stuck_it あ、/あ/oh この/この/this 葉書/はがき/postcard と/-/and 封筒、/ふうとう/envelope どちら/どちら/both にも/-/on 自分の/じぶんの/your_own 名前/なまえ/name が/-/subject_marker まだですね。/まだですね/not_yet|Stuck it on neatly! Oh, neither this postcard nor envelope has your own name on it yet.',
          'Confirm whether you must write your name on it',
          ['封筒に名前を/ふうとうになまえを/my_name_on_the_envelope', '葉書に名前を/はがきになまえを/my_name_on_the_postcard'],
          [
            [
              '書かなければなりませんね/かかなければなりませんね/must_write_right',
              '書く → 書かない → 書かなければなりませんね (“I have to write it, right?”).',
            ],
            [
              '書かなくてもいいですか/かかなくてもいいですか/do_I_not_have_to_write',
              '書く → 書かない → 書かなくてもいいですか (“Do I not have to write it?”).',
            ],
          ],
          (x, w, f) => [
            f ? `Do I not have to write ${x}?` : `I have to write ${x}, right?`,
            f
              ? 'いいえ、/いいえ/no 書かなければなりませんよ！/かかなければなりませんよ/you_must_write 郵便局の/ゆうびんきょくの/post_office 人が/ひとが/staff 困りますから、/こまりますから/will_have_trouble ボールペンを/ぼーるぺんを/a_pen どうぞ。/どうぞ/here|No, you have to write it! Otherwise the post office staff will have trouble—here’s a pen.'
              : 'はい、/はい/yes お願いします！/おねがいします/please ボールペンを/ぼーるぺんを/a_pen どうぞ。/どうぞ/here_you_go|Yes, please! Here’s a ballpoint pen.',
            f ? 'unimpressed' : 'happy',
            f
              ? 'Asking to skip your return name gets a polite reminder from the clerk.'
              : '書かなければなりませんね confirms the required return name smoothly.',
          ],
        ),
      (h) =>
        turn(
          h[1].f
            ? 'ありがとうございます、/ありがとうございます/thank_you これで/これで/with_this 大丈夫ですよ！/だいじょうぶですよ/all_set 外に/そとに/outside 赤い/あかい/red ポスト/ぽすと/mailbox が/-/subject_marker ありますが、/ありますが/there_is_but ここで/ここで/right_here 渡してもいいですよ。/わたしてもいいですよ/you_may_hand_it_over|Thank you, now you’re all set! There’s a red mailbox outside, or you may hand it to me right here.'
            : '終わりましたか？/おわりましたか/all_done 外に/そとに/outside 赤い/あかい/red ポスト/ぽすと/mailbox が/-/subject_marker ありますが、/ありますが/there_is_but ここで/ここで/right_here 渡してもいいですよ。/わたしてもいいですよ/you_may_hand_it_over|All done? There’s a red mailbox outside, or you may hand it to me right here.',
          'Say whether you still need to drop it in the mailbox',
          ['外のポストに/そとのぽすとに/in_the_outside_mailbox', '郵便局のポストに/ゆうびんきょくのぽすとに/in_the_post_office_mailbox'],
          [
            [
              '入れなければなりません/いれなければなりません/must_put_in',
              '入れる is a ru-verb: 入れる → 入れない → 入れなければなりません.',
            ],
            [
              '入れなくてもいいです/いれなくてもいいです/don’t_have_to_put_in',
              '入れる → 入れない → 入れなくてもいいです (“don’t have to put it in”).',
            ],
          ],
          (x, w, f) => [
            f ? `I don’t have to put it ${x}.` : `I have to put it ${x}.`,
            f
              ? 'はい、/はい/yes そうして/そうして/like_that ここで/ここで/right_here 渡してください！/わたしてください/please_hand_it_over 今日/きょう/today すぐに/すぐに/right_away 出しますね。/だしますね/I’ll_send_it|Right, go ahead and hand it to me right here! I’ll send it out right away today.'
              : 'いいえ、/いいえ/no 入れなくてもいいですよ！/いれなくてもいいですよ/you_don’t_have_to 私が/わたしが/I 今日/きょう/today すぐに/すぐに/right_away 出しますから、/だしますから/since_I’ll_send_it どうぞ！/どうぞ/go_ahead|No, you don’t have to! I’ll send it out right away today, go ahead!',
            f ? 'happy' : 'expectant',
            f
              ? '入れなくてもいいです takes the clerk up on mailing it straight from the counter.'
              : 'Saying 入れなければなりません makes the clerk reassure you that you can skip the trip outside.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜なければならない',
          slot: 'Verb ない-stem',
          attach: '+ ければなりません',
          feel: 'Politely states something you must do.',
          exampleStem: '封筒に切手を貼ら',
          exampleEnd: 'なければなりません',
          exampleEn: 'I have to put a stamp on the envelope.',
        },
        {
          label: '〜なくてもいい',
          slot: 'Verb ない-stem',
          attach: '+ くてもいいです',
          feel: 'Politely says something is not necessary (“don’t have to”).',
          exampleStem: '封筒に切手を貼ら',
          exampleEnd: 'なくてもいいです',
          exampleEn: 'I don’t have to put a stamp on the envelope.',
        },
      ],
      moments: [
        {
          tag: 'REQUIRED',
          prompt: 'Postal clerk: Mailing that envelope? You need a stamp.',
          stem: '封筒に切手を貼ら',
          end: 'なければなりません',
          caption: 'State what’s required',
        },
        {
          tag: 'OPTIONAL',
          prompt: 'Postal clerk: You can hand it right to me at the counter.',
          stem: '外のポストに入れ',
          end: 'なくてもいいです',
          caption: 'Skip the extra trip',
        },
      ],
    },
    [
      scenario('Before Friday’s test', 'Ken', 'ken', 'Campus bench with Ken', 'transfer', [
        () =>
          turn(
            'うわ、/うわ/whoa 明日は/あしたは/tomorrow 漢字の/かんじの/kanji テスト/てすと/test だよね！/だよね/right こっち/こっち/this_side の/-/of ページ、/ぺーじ/page 漢字が/かんじが/kanji とても/とても/so 多いなあ。/おおいなあ/are_many|Whoa, tomorrow’s the kanji test, right? There are so many kanji on this page over here.',
            'Tell Ken whether you must memorize this page',
            ['この漢字を全部/このかんじをぜんぶ/all_of_these_kanji', 'そっちの言葉も/そっちのことばも/those_words_too'],
            [
              [
                '覚えなければならないよ/おぼえなければならないよ/must_memorize',
                'Casual 〜なければならない states a duty or necessity to a friend.',
              ],
              [
                '覚えなくてもいいよ/おぼえなくてもいいよ/don’t_have_to_memorize',
                'Casual 〜なくてもいいよ tells a friend something is not required.',
              ],
            ],
            (x, w, f) => [
              f ? `We don’t have to memorize ${x}.` : `We have to memorize ${x}.`,
              f
                ? 'よかった！/よかった/phew じゃあ/じゃあ/then そっち/そっち/your_side の/-/of ページ/ぺーじ/page だけ/-/only 勉強するよ。/べんきょうするよ/I’ll_study|Phew! Then I’ll just study the page on your side.'
                : '大変だ！/たいへんだ/oh_no じゃあ/じゃあ/then そっち/そっち/your_side の/-/of ノートも/のーとも/notebook_too 見せて！/みせて/show_me 今晩/こんばん/tonight たくさん/たくさん/a_lot 練習するよ。/れんしゅうするよ/I’ll_practice|Oh no! Then show me your notebook over there too! I’ll practice tons tonight.',
              f ? 'happy' : 'shocked',
              f
                ? '覚えなくてもいいよ instantly takes the pressure off Ken.'
                : '覚えなければならないよ sends Ken straight into cram mode.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? '少し/すこし/a_little 元気に/げんきに/cheerful なったよ！/なったよ/I_feel あ、/あ/oh 待って！/まって/wait あっち/あっち/over_there の/-/of 図書館で/としょかんで/at_the_library 借りた/かりた/borrowed 本、/ほん/book 今日まで/きょうまで/due_today だったよ！/だったよ/was|I feel a bit better! Oh, wait—the book I borrowed from that library over there was due today!'
              : 'あ、/あ/oh もう一つ/もうひとつ/one_more_thing 大変だ！/たいへんだ/uh_oh あっち/あっち/over_there の/-/of 図書館で/としょかんで/at_the_library 借りた/かりた/borrowed 本、/ほん/book 今日まで/きょうまで/due_today だったよ！/だったよ/was|Oh, one more crisis! The book I borrowed from that library over there was due today!',
            'Tell Ken whether he must return it today',
            ['今日その本を/きょうそのほんを/that_book_today', 'あっちの本を/あっちのほんを/that_book_over_there'],
            [
              [
                '返さなければならないよ/かえさなければならないよ/must_return',
                '返す → 返さない → 返さなければならない (“must return”).',
              ],
              [
                '返さなくてもいいよ/かえさなくてもいいよ/don’t_have_to_return',
                '返す → 返さない → 返さなくてもいい (“don’t have to return”).',
              ],
            ],
            (x, w, f) => [
              f ? `You don’t have to return ${x}.` : `You have to return ${x}.`,
              f
                ? 'いや、/いや/no 図書館は/としょかんは/library 明日/あした/tomorrow 休みだよ！/やすみだよ/is_closed 今/いま/now すぐ/-/right_away 返すよ！/かえすよ/I’ll_return_it|No way, the library is closed tomorrow! I’m returning it right now!'
                : 'そうだよね！/そうだよね/you’re_right もう/もう/already 夕方だから、/ゆうがただから/since_it’s_evening 今/いま/now すぐ/-/right_away 走って/はしって/run_and 行くよ！/いくよ/I’ll_go|You’re right! It’s already evening, so I’m running over right now!',
              f ? 'unimpressed' : 'shocked',
              f
                ? 'Ken remembers tomorrow is a library holiday, so skipping isn’t actually safe.'
                : '返さなければならないよ gets Ken sprinting before closing time.',
            ],
          ),
      ]),
      scenario('Embassy dress code', 'Manager', 'boss', 'Office desk before Friday', 'transfer', [
        () =>
          turn(
            '金曜日に/きんようびに/on_Friday 大使館/たいしかん/embassy へ/-/to 行きますね。/いきますね/we’re_going 服の/ふくの/clothes ことは/ことは/about 聞きましたか？/ききましたか/did_you_hear|We’re going to the embassy on Friday, right? Did you hear about the dress code?',
            'Confirm whether formal attire is required',
            ['背広とワイシャツを/せびろとわいしゃつを/a_suit_and_dress_shirt', '白いワイシャツを/しろいわいしゃつを/a_white_dress_shirt'],
            [
              [
                '着なければなりませんね/きなければなりませんね/must_wear_right',
                '着る is a ru-verb: 着る → 着ない → 着なければなりません (“must wear”).',
              ],
              [
                '着なくてもいいですか/きなくてもいいですか/may_I_skip_wearing',
                '着なくてもいいですか politely asks if you don’t have to wear it.',
              ],
            ],
            (x, w, f) => [
              f ? `Do I not have to wear ${x}?` : `I have to wear ${x}, right?`,
              f
                ? 'いいえ、/いいえ/no 大使館/たいしかん/embassy ですから、/ですから/because_it’s 背広/せびろ/suit と/-/and 白い/しろい/white ワイシャツ/わいしゃつ/dress_shirt が/-/subject_marker 要りますよ！/いりますよ/are_needed|No, it’s the embassy, so you need a suit and a white dress shirt!'
                : 'はい、/はい/yes そうです！/そうです/that’s_right 大使館/たいしかん/embassy ですから、/ですから/because_it’s 背広/せびろ/suit と/-/and 白い/しろい/white ワイシャツ/わいしゃつ/dress_shirt が/-/subject_marker 要りますよ。/いりますよ/are_needed|Yes, that’s right! It’s the embassy, so you need a suit and a white dress shirt.',
              f ? 'unimpressed' : 'happy',
              f
                ? 'Asking to skip formal attire for an embassy visit gets a firm correction.'
                : '着なければなりませんね shows you’re ready for the formal dress code.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? '大使館/たいしかん/embassy は/-/topic 大切/たいせつ/important ですからね。/ですからね/after_all そして、/そして/and もう一つ、/もうひとつ/one_more_thing 金曜日の/きんようびの/Friday 朝に/あさに/in_the_morning 忘れないでくださいね。/わすれないでくださいね/please_don’t_forget|The embassy is a big deal, after all. And there’s one more thing not to forget on Friday morning.'
              : 'よく/よく/well 知っていますね！/しっていますね/you_know そして、/そして/and 大切な/たいせつな/important 方に/かたに/person 会いますから、/あいますから/since_we’ll_meet 朝に/あさに/in_the_morning 忘れないでくださいね。/わすれないでくださいね/please_don’t_forget|You’re right on top of it! And since we’re meeting someone important, don’t forget one more thing in the morning.',
            'Check whether a necktie is required too',
            ['ネクタイは/ねくたいは/a_necktie', '青いネクタイは/あおいねくたいは/a_blue_necktie'],
            [
              [
                '締めなければなりませんね/しめなければなりませんね/must_wear_a_tie_right',
                '締める (to tie/fasten) is a ru-verb: 締める → 締めない → 締めなければなりません.',
              ],
              [
                '締めなくてもいいですか/しめなくてもいいですか/is_it_okay_without',
                '締めなくてもいいですか politely asks if a tie is optional.',
              ],
            ],
            (x, w, f) => [
              f ? `Do I not have to wear ${x}?` : `I have to wear ${x}, right?`,
              f
                ? 'いいえ、/いいえ/no 大使館/たいしかん/embassy ですから/ですから/because ネクタイ/ねくたい/necktie も/-/too 締めなければなりませんよ！/しめなければなりませんよ/you_must_wear|No, it’s the embassy, so you have to wear a necktie too!'
                : 'はい！/はい/yes 黒か/くろか/black_or 青の/あおの/blue ネクタイ/ねくたい/necktie を/-/object_marker 締めてくださいね。/しめてくださいね/please_wear|Yes! Please wear a black or blue necktie.',
              f ? 'shocked' : 'happy',
              f
                ? 'Asking to skip the tie surprises your manager right before an embassy meeting.'
                : '締めなければなりませんね confirms you’ll arrive properly dressed.',
            ],
          ),
      ]),
      scenario('Inside the embassy', 'Receptionist', 'client', 'Embassy lobby on Friday', 'recall', [
        () =>
          turn(
            'いらっしゃいませ！/いらっしゃいませ/welcome 大使館/たいしかん/embassy へ/-/to ようこそ。/ようこそ/welcome こちら/こちら/here の/-/of 机に/つくえに/on_the_desk 紙が/かみが/a_sheet ありますよ。/ありますよ/there_is あちら/あちら/over_there の/-/of 部屋へ/へやへ/to_the_room 行く前に、/いくまえに/before_going 名前と/なまえと/name_and 番号を/ばんごうを/number 書いてくださいね。/かいてくださいね/please_write|Welcome to the embassy! There’s a sign-in sheet on this desk here. Please write your name and number before going to that room over there.',
            'Confirm whether you must sign in here',
            ['こちらの紙に名前を/こちらのかみになまえを/my_name_on_this_sheet', 'そちらの紙に名前を/そちらのかみになまえを/my_name_on_that_sheet'],
            [
              [
                '書かなければなりませんね/かかなければなりませんね/must_write_right',
                '書かなければなりませんね politely confirms a required step.',
              ],
              [
                '書かなくてもいいですか/かかなくてもいいですか/do_I_not_have_to_write',
                '書かなくてもいいですか politely asks if you can skip signing in.',
              ],
            ],
            (x, w, f) => [
              f ? `Do I not have to write ${x}?` : `I have to write ${x}, right?`,
              f
                ? 'すみません、/すみません/sorry 大使館では/たいしかんでは/at_the_embassy みんな/みんな/everyone 書かなければなりません。/かかなければなりません/must_write ボールペンは/ぼーるぺんは/the_pen そちら/そちら/by_you に/-/at ありますよ。/ありますよ/is|Sorry, everyone has to sign in at the embassy. The ballpoint pen is right there by you.'
                : 'はい、/はい/yes お願いします！/おねがいします/please ボールペンは/ぼーるぺんは/the_pen そちら/そちら/by_you に/-/at ありますよ。/ありますよ/is|Yes, please! The ballpoint pen is right there by you.',
              f ? 'expectant' : 'happy',
              f
                ? 'The receptionist politely explains that everyone must sign in before heading inside.'
                : '書かなければなりませんね smoothly confirms the sign-in step.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? 'ありがとうございます、/ありがとうございます/thank_you これで/これで/now 大丈夫ですよ！/だいじょうぶですよ/all_set こちら/こちら/here が/-/subject_marker 大使館の/たいしかんの/embassy 地図/ちず/map です。/です/is どちら/どちら/which の/-/of 部屋か/へやか/room すぐ/-/right_away 分かりますよ。/わかりますよ/you’ll_know コピー/こぴー/copy ですから、/ですから/since_it’s 帰る時は/かえるときは/when_leaving 大丈夫ですよ。/だいじょうぶですよ/no_worries|Thank you, now you’re all set! Here’s the embassy map—you’ll see right away which room it is. It’s a copy, so when you leave, no worries.'
              : 'ありがとうございます！/ありがとうございます/thank_you こちら/こちら/here が/-/subject_marker 大使館の/たいしかんの/embassy 地図/ちず/map です。/です/is どちら/どちら/which の/-/of 部屋か/へやか/room すぐ/-/right_away 分かりますよ。/わかりますよ/you’ll_know コピー/こぴー/copy ですから、/ですから/since_it’s 帰る時は/かえるときは/when_leaving 大丈夫ですよ。/だいじょうぶですよ/no_worries|Thank you! Here’s the embassy map—you’ll see right away which room it is. It’s a copy, so when you leave, no worries.',
            'Check whether you need to return the map',
            ['この地図は/このちずは/this_map', 'こちらの紙は/こちらのかみは/this_sheet'],
            [
              [
                '返さなくてもいいですか/かえさなくてもいいですか/do_I_not_have_to_return',
                '返す → 返さない → 返さなくてもいいですか asks if it is yours to keep.',
              ],
              [
                '返さなければなりませんね/かえさなければなりませんね/must_return_right',
                '返さなければなりませんね checks if you have to give it back.',
              ],
            ],
            (x, w, f) => [
              f ? `I have to return ${x}, right?` : `Do I not have to return ${x}?`,
              f
                ? 'いいえ、/いいえ/no コピー/こぴー/copy ですから/ですから/since_it’s 返さなくてもいいですよ！/かえさなくてもいいですよ/you_don’t_have_to あちら/あちら/over_there の/-/of 部屋へ/へやへ/to_the_room どうぞ！/どうぞ/right_this_way|No, it’s a copy so you don’t have to return it! Right this way to that room over there!'
                : 'はい、/はい/yes 返さなくてもいいですよ！/かえさなくてもいいですよ/you_don’t_have_to あちら/あちら/over_there の/-/of 部屋へ/へやへ/to_the_room どうぞ！/どうぞ/right_this_way|Yes, you don’t have to return it! Right this way to that room over there!',
              f ? 'expectant' : 'happy',
              f
                ? 'Checking carefully lets the receptionist reassure you that you can keep the copy.'
                : '返さなくてもいいですか cleanly confirms that the copy is yours to keep.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u31': lesson(
    'Summer break plans',
    'Mika',
    'mika',
    '〜つもり · 〜ないつもり',
    [
      () =>
        turn(
          '来月/らいげつ/next_month から/-/from 夏休み/なつやすみ/summer_vacation だね！/だね/isn’t_it 飛行機/ひこうき/airplane で/-/by 外国/がいこく/abroad へ/-/to 旅行/りょこう/trip に/-/for 行く？/いく/are_you_going|Summer vacation starts next month! Are you flying abroad for a trip?',
          'Tell Mika whether you plan to travel abroad',
          ['外国へ旅行に/がいこくへりょこうに/a_trip_abroad', '友達と外国へ旅行に/ともだちとがいこくへりょこうに/a_trip_abroad_with_friends'],
          [
            [
              '行くつもりだよ/いくつもりだよ/I_plan_to_go',
              'Attach つもり to a verb’s dictionary form (行く + つもり) to state a personal plan.',
            ],
            [
              '行かないつもりだよ/いかないつもりだよ/I_plan_not_to_go',
              'Attach つもり to the ない-form (行かない + つもり) to say you intend not to do it.',
            ],
          ],
          (x, w, f) => [
            f ? `I plan not to take ${x}.` : `I plan to take ${x}.`,
            f
              ? 'そっか！/そっか/I_see 夏/なつ/summer は/-/in 飛行機/ひこうき/airplanes が/-/subject_marker 高いからね。/たかいからね/are_expensive_so 近くで/ちかくで/nearby 遊ぶのも/あそぶのも/hanging_out_too いいよね。/いいよね/is_nice|I see! Flights are pricey in summer. Hanging out nearby is nice too.'
              : 'わあ、/わあ/wow いいね！/いいね/awesome 飛行機/ひこうき/airplanes は/-/topic 楽しいよね！/たのしいよね/are_fun_right たくさん/たくさん/lots_of 写真を/しゃしんを/photos 撮ってね。/とってね/take|Whoa, awesome! Airplanes are so fun! Take lots of photos.',
            f ? 'expectant' : 'happy',
            f
              ? '行かないつもりだよ makes your intention to stay local clear.'
              : '行くつもりだよ tells Mika your trip is already on the calendar.',
          ],
        ),
      (h) =>
        turn(
          h[0].f
            ? 'じゃあ、/じゃあ/then 夏休み中/なつやすみじゅう/during_summer_break は/-/topic どこへ/どこへ/where 行く？/いく/will_you_go 近くの/ちかくの/nearby 海/うみ/sea や/-/or プール/ぷーる/pool も/-/too 楽しいよ！/たのしいよ/are_fun|Then where are you going during summer break? The nearby sea and pool are fun too!'
            : '外国でも/がいこくでも/abroad_too 夏/なつ/summer は/-/in 暑いよね！/あついよね/is_hot 海/うみ/sea か/-/or プール/ぷーる/pool には/-/to 行く？/いく/will_you_go|Even abroad, summer is hot! Are you going to the beach or a pool?',
          'Tell Mika whether you plan to swim',
          ['海で/うみで/in_the_sea', 'プールで/ぷーるで/in_the_pool'],
          [
            [
              '泳ぐつもりだよ/およぐつもりだよ/I_plan_to_swim',
              '泳ぐ (dictionary form) + つもりだよ states your intention to swim.',
            ],
            [
              '泳がないつもりだよ/およがないつもりだよ/I_plan_not_to_swim',
              '泳がない (ない-form) + つもりだよ says you intend not to swim.',
            ],
          ],
          (x, w, f) => [
            f ? `I plan not to swim ${x}.` : `I plan to swim ${x}.`,
            f
              ? 'えっ、/えっ/whoa 泳がない/およがない/not_swimming のね！/のね/I_see じゃあ/じゃあ/then 海の/うみの/sea’s そばで/そばで/by 冷たい/つめたい/cold 飲み物を/のみものを/a_drink 飲むのが/のむのが/having いいね。/いいね/sounds_nice|Whoa, not swimming! Then having a cold drink by the sea sounds nice.'
              : 'いいね！/いいね/nice 私も/わたしも/I_too 夏休み中、/なつやすみじゅう/during_summer_break よく/よく/often 海/うみ/sea で/-/in 泳ぐよ！/およぐよ/swim 冷たくて/つめたくて/cool_and 楽しいよね。/たのしいよね/is_fun|Nice! I swim in the sea a lot during summer break too! It’s cool and fun.',
            f ? 'shocked' : 'happy',
            f
              ? '泳がないつもりだよ surprises Mika on a hot summer day.'
              : '泳ぐつもりだよ matches Mika’s beach-day energy.',
          ],
        ),
      (h) =>
        turn(
          h[1].f
            ? 'ゆっくり/ゆっくり/leisurely 休む/やすむ/relaxing 夏休み/なつやすみ/summer_break も/-/too いいよね！/いいよね/is_great あ、/あ/oh 夏休み中、/なつやすみじゅう/during_summer_break 毎日/まいにち/every_day 勉強する？/べんきょうする/will_you_study|A relaxing summer break is great too! Oh, are you going to study every day during summer break?'
            : '楽しい/たのしい/fun 夏休み/なつやすみ/summer_break だね！/だね/it’ll_be あ、/あ/oh 夏休み中、/なつやすみじゅう/during_summer_break 毎日/まいにち/every_day 勉強する？/べんきょうする/will_you_study|Sounds like a fun summer break! Oh, are you going to study every day during summer break?',
          'Tell Mika your summer study plan',
          ['夏休み中は/なつやすみじゅうは/during_summer_break', '毎日/まいにち/every_day'],
          [
            [
              '勉強するつもりだよ/べんきょうするつもりだよ/I_plan_to_study',
              'する-verbs attach directly: 勉強する + つもりだよ.',
            ],
            [
              '勉強しないつもりだよ/べんきょうしないつもりだよ/I_plan_not_to_study',
              'する → しない + つもりだよ states your plan not to study.',
            ],
          ],
          (x, w, f) => [
            f ? `I plan not to study ${x}.` : `I plan to study ${x}.`,
            f
              ? 'あはは、/あはは/haha そうだよね！/そうだよね/fair_enough 夏休みは/なつやすみは/summer_break たくさん/たくさん/lots 遊ぶのが/あそぶのが/having_fun 一番だよ！/いちばんだよ/is_the_best|Haha, fair enough! Having lots of fun is the best part of summer break!'
              : 'すごい！/すごい/impressive じゃあ、/じゃあ/then 私も/わたしも/I_too 毎日/まいにち/every_day 三十分/さんじゅっぷん/thirty_minutes だけ/-/just 勉強するよ！/べんきょうするよ/will_study|Impressive! Then I’ll study just thirty minutes a day too!',
            'happy',
            f
              ? '勉強しないつもりだよ gets a laugh from Mika.'
              : '勉強するつもりだよ motivates Mika to open her textbook too.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜つもり',
          slot: 'Verb dictionary form',
          attach: '+ つもり',
          feel: 'States a personal plan or intention you have decided on.',
          exampleStem: '外国へ旅行に行く',
          exampleEnd: 'つもりだよ',
          exampleEn: 'I plan to take a trip abroad.',
        },
        {
          label: '〜ないつもり',
          slot: 'Verb ない-form',
          attach: '+ つもり',
          feel: 'States a clear intention not to do something.',
          exampleStem: '外国へ旅行に行か',
          exampleEnd: 'ないつもりだよ',
          exampleEn: 'I plan not to take a trip abroad.',
        },
      ],
      moments: [
        {
          tag: 'GOING FOR IT',
          prompt: 'Mika: Are you flying abroad for a trip?',
          stem: '外国へ旅行に行く',
          end: 'つもりだよ',
          caption: 'State your plan',
        },
        {
          tag: 'SKIPPING IT',
          prompt: 'Mika: Are you going to the beach or a pool?',
          stem: '海で泳が',
          end: 'ないつもりだよ',
          caption: 'State what you’ll skip',
        },
      ],
    },
    [
      scenario('Village weekend', 'Ken', 'ken', 'Planning a countryside trip', 'transfer', [
        () =>
          turn(
            '来週、/らいしゅう/next_week 伯父さん/おじさん/uncle と/-/and 伯母さん/おばさん/aunt の/-/of 村/むら/village へ/-/to 遊びに/あそびに/to_visit 行くよ！/いくよ/I’m_going 近くに/ちかくに/nearby 高い/たかい/tall 山/やま/mountain が/-/subject_marker あるよ。/あるよ/there_is 一緒に/いっしょに/together 登る？/のぼる/want_to_climb|Next week I’m visiting my uncle and aunt’s village! There’s a tall mountain nearby. Want to climb it together?',
            'Tell Ken whether you plan to climb the mountain',
            ['その山に/そのやまに/that_mountain', '高い山に/たかいやまに/the_tall_mountain'],
            [
              [
                '登るつもりだよ/のぼるつもりだよ/I_plan_to_climb',
                '登る + つもりだよ states your plan to climb it.',
              ],
              [
                '登らないつもりだよ/のぼらないつもりだよ/I_plan_not_to_climb',
                '登らない + つもりだよ tells Ken you plan to skip the climb.',
              ],
            ],
            (x, w, f) => [
              f ? `I plan not to climb ${x}.` : `I plan to climb ${x}.`,
              f
                ? 'そっか、/そっか/got_it 高いからね！/たかいからね/it_is_tall でも、/でも/still 村にも/むらにも/in_the_village_too 大きい/おおきい/big 木/き/trees と/-/and 綺麗な/きれいな/pretty 花/はな/flowers が/-/subject_marker たくさん/たくさん/lots あるよ。/あるよ/there_are|Got it, it is tall! Still, there are lots of big trees and pretty flowers right in the village too.'
                : 'やった！/やった/awesome 山には/やまには/on_the_mountain 大きい/おおきい/big 木/き/trees と/-/and 綺麗な/きれいな/pretty 花/はな/flowers が/-/subject_marker たくさん/たくさん/lots 咲いているよ！/さいているよ/are_blooming|Awesome! Lots of big trees and pretty flowers are blooming on the mountain!',
              f ? 'expectant' : 'happy',
              f
                ? '登らないつもりだよ lets Ken pivot to the village scenery.'
                : '登るつもりだよ gets Ken excited for the hike.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? 'じゃあ、/じゃあ/then 村の/むらの/village’s 綺麗な/きれいな/clean 川/かわ/river へ/-/to 行くよ！/いくよ/we’ll_go 水が/みずが/water とても/とても/super 冷たいよ！/つめたいよ/is_cold 泳ぐ？/およぐ/will_you_swim|Then let’s head to the village’s clean river! The water is super cold—will you swim?'
              : '山の/やまの/mountain’s 後で、/あとで/after 村の/むらの/village’s 川/かわ/river へも/へも/to_too 行くよ！/いくよ/we’ll_go 水が/みずが/water とても/とても/super 冷たいよ！/つめたいよ/is_cold 泳ぐ？/およぐ/will_you_swim|After the mountain, we’re heading to the village river too! The water is super cold—will you swim?',
            'Tell Ken whether you plan to swim in the river',
            ['冷たい川で/つめたいかわで/in_the_cold_river', 'その川で/そのかわで/in_that_river'],
            [
              [
                '泳ぐつもりだよ/およぐつもりだよ/I_plan_to_swim',
                '泳ぐ + つもりだよ confirms you plan to jump in.',
              ],
              [
                '泳がないつもりだよ/およがないつもりだよ/I_plan_not_to_swim',
                '泳がない + つもりだよ says you plan to stay dry.',
              ],
            ],
            (x, w, f) => [
              f ? `I plan not to swim ${x}.` : `I plan to swim ${x}.`,
              f
                ? 'だよね、/だよね/right 冷たいからね！/つめたいからね/it_is_cold 川の/かわの/river’s そばで/そばで/by ゆっくり/ゆっくり/leisurely 昼御飯を/ひるごはんを/lunch 食べるよ！/たべるよ/we’ll_eat|Right, it is freezing! We’ll relax and eat lunch by the river instead!'
                : 'すごい！/すごい/brave じゃあ/じゃあ/then 昼御飯の/ひるごはんの/lunch 後で/あとで/after すぐ/-/right_away 行くよ！/いくよ/we’ll_go|Brave! Then let’s head straight there after lunch!',
              'happy',
              f
                ? '泳がないつもりだよ turns the river stop into a chill picnic.'
                : '泳ぐつもりだよ shows you’re ready for the icy splash.',
            ],
          ),
      ]),
      scenario('Hometown & seasons', 'Client', 'client', 'Coffee chat with a client', 'transfer', [
        () =>
          turn(
            '私は/わたしは/I 生まれた/うまれた/birth 町/まち/town へ/-/to よく/よく/often 帰りますよ。/かえりますよ/go_back 春/はる/spring は/-/in 花/はな/flowers が/-/subject_marker 綺麗です。/きれいです/are_pretty 夏休みは/なつやすみは/for_summer_break 旅行/りょこう/trip に/-/for 行きますか？/いきますか/are_you_going|I often go back to the town where I was born. The flowers are pretty in spring. Are you taking a trip for summer break?',
            'Tell the client your summer travel plan',
            ['夏休みは旅行に/なつやすみはりょこうに/a_trip_over_summer_break', '静かな町へ旅行に/しずかなまちへりょこうに/a_trip_to_a_quiet_town'],
            [
              [
                '行くつもりです/いくつもりです/I_plan_to_go',
                'Dictionary form + つもりです politely states a personal plan.',
              ],
              [
                '行かないつもりです/いかないつもりです/I_plan_not_to_go',
                'ない-form + つもりです politely states what you do not plan to do.',
              ],
            ],
            (x, w, f) => [
              f ? `I plan not to take ${x}.` : `I plan to take ${x}.`,
              f
                ? 'そうですか。/そうですか/I_see 夏/なつ/summer は/-/in 暑いですからね。/あついですからね/is_hot 春/はる/spring か/-/or 秋/あき/autumn に/-/in 行くのも/いくのも/going_too いいですよ。/いいですよ/is_nice|I see. Summer is hot, after all. Going in spring or autumn is nice too.'
                : 'いいですね！/いいですね/sounds_lovely 秋/あき/autumn は/-/in 山の/やまの/mountain 木/き/trees も/-/too 綺麗で/きれいで/pretty_and 楽しいですよ。/たのしいですよ/is_fun|Lovely! In autumn the mountain trees are pretty and fun to see too.',
              f ? 'expectant' : 'happy',
              f
                ? '行かないつもりです politely shares that you’re skipping summer travel.'
                : '行くつもりです smoothly shares your getaway plan.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? '夏は/なつは/in_summer 家で/いえで/at_home ゆっくり/ゆっくり/leisurely ですね！/ですね/right では、/では/then 冬/ふゆ/winter の/-/of 休みは/やすみは/holidays どうしますか？/どうしますか/what_will_you_do 仕事が/しごとが/work 忙しいですか？/いそがしいですか/are_you_busy|Taking it easy at home in summer! Then what about the winter holidays? Are you busy with work?'
              : '夏の/なつの/summer 旅行、/りょこう/trip いいですね！/いいですね/sounds_great では、/では/then 冬/ふゆ/winter の/-/of 休みは/やすみは/holidays どうしますか？/どうしますか/what_will_you_do 仕事が/しごとが/work 忙しいですか？/いそがしいですか/are_you_busy|A summer trip sounds great! Then what about the winter holidays? Are you busy with work?',
            'Say whether you plan to work over winter break',
            ['冬は家で/ふゆはいえで/at_home_in_winter', '冬は会社で/ふゆはかいしゃで/at_the_office_in_winter'],
            [
              [
                '働かないつもりです/はたらかないつもりです/I_plan_not_to_work',
                '働く → 働かない + つもりです says you plan to take time off.',
              ],
              [
                '働くつもりです/はたらくつもりです/I_plan_to_work',
                '働く + つもりです says you intend to keep working.',
              ],
            ],
            (x, w, f) => [
              f ? `I plan to work ${x}.` : `I plan not to work ${x}.`,
              f
                ? 'えっ、/えっ/whoa 冬も/ふゆも/in_winter_too 忙しいですね！/いそがしいですね/you’re_busy 寒いから、/さむいから/since_it’s_cold 少しは/すこしは/at_least_a_little 休んでくださいね。/やすんでくださいね/please_rest|Whoa, busy in winter too! It’s cold, so please get at least a little rest.'
                : 'それが/それが/that いいですね！/いいですね/is_great 冬/ふゆ/winter は/-/in 暖かい/あたたかい/warm 部屋で/へやで/in_a_room ゆっくり/ゆっくり/slowly 休んでくださいね。/やすんでくださいね/please_rest|That’s great! Please get plenty of rest in a warm room this winter.',
              f ? 'shocked' : 'happy',
              f
                ? 'Saying 働くつもりです makes the client gently remind you to rest.'
                : '働かないつもりです cleanly states your plan to unplug.',
            ],
          ),
      ]),
      scenario('Home-cooking class', 'Colleague', 'editor', 'Office break room', 'recall', [
        () =>
          turn(
            '田中さんの/たなかさんの/Mr._Tanaka’s 奥さん、/おくさん/wife 知っていますか？/しっていますか/do_you_know 家庭/かてい/home の/-/of 料理を/りょうりを/cooking 教えていますよ。/おしえていますよ/teaches 一年中、/いちねんじゅう/all_year_round 生徒が/せいとが/students 多いです！/おおいです/are_many 習いますか？/ならいますか/will_you_take_lessons|Do you know Mr. Tanaka’s wife? She teaches home cooking, and she has tons of students all year round! Are you going to take lessons?',
            'Say whether you plan to take her class',
            ['奥さんに料理を/おくさんにりょうりを/cooking_from_his_wife', '奥さんに家庭の料理を/おくさんにかていのりょうりを/home_cooking_from_his_wife'],
            [
              [
                '習うつもりです/ならうつもりです/I_plan_to_learn',
                '習う (to learn from someone) + つもりです states your plan to take lessons.',
              ],
              [
                '習わないつもりです/ならわないつもりです/I_plan_not_to_learn',
                '習わない + つもりです politely says you don’t plan to take lessons.',
              ],
            ],
            (x, w, f) => [
              f ? `I plan not to learn ${x}.` : `I plan to learn ${x}.`,
              f
                ? 'そうですか。/そうですか/I_see 自分で/じぶんで/on_your_own 本を/ほんを/a_book 読んで/よんで/read_and 作るのも/つくるのも/cooking_too 面白いですよね。/おもしろいですよね/is_fun|I see. Reading a book and cooking on your own is fun too.'
                : 'わあ、/わあ/wow いいですね！/いいですね/wonderful 田中さんの/たなかさんの/Mr._Tanaka’s 奥さん/おくさん/wife は/-/topic 本当に/ほんとうに/really 料理が/りょうりが/cooking 上手ですよ。/じょうずですよ/is_skilled|Oh, wonderful! Mr. Tanaka’s wife is really an amazing cook.',
              f ? 'expectant' : 'happy',
              f
                ? '習わないつもりです politely declines without sounding stiff.'
                : '習うつもりです shows genuine interest in signing up.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? 'じゃあ、/じゃあ/then 日曜日は/にちようびは/on_Sundays 自分で/じぶんで/by_yourself 料理を/りょうりを/meals 作りますか？/つくりますか/will_you_cook 家庭/かてい/home の/-/of 料理は/りょうりは/cooking 美味しいですよ。/おいしいですよ/is_delicious|Then will you cook on your own on Sundays? Home cooking is delicious.'
              : '私も/わたしも/I_too 秋/あき/autumn から/-/since 習っていますよ！/ならっていますよ/have_been_learning 日曜日に/にちようびに/on_Sundays 自分の/じぶんの/your_own 家で/いえで/at_home 料理を/りょうりを/meals 作りますか？/つくりますか/will_you_cook|I’ve been taking her class since autumn too! Will you cook at your own home on Sundays?',
            'Say whether you plan to cook on Sunday',
            ['日曜日に家で料理を/にちようびにいえでりょうりを/meals_at_home_on_Sunday', '今晩から料理を/こんばんからりょうりを/meals_starting_tonight'],
            [
              [
                '作るつもりです/つくるつもりです/I_plan_to_make',
                '作る + つもりです states your intention to cook.',
              ],
              [
                '作らないつもりです/つくらないつもりです/I_plan_not_to_make',
                '作らない + つもりです says you don’t plan to cook.',
              ],
            ],
            (x, w, f) => [
              f ? `I plan not to make ${x}.` : `I plan to make ${x}.`,
              f
                ? 'あはは、/あはは/haha 忙しい時は/いそがしいときは/when_busy 食堂の/しょくどうの/cafeteria 料理が/りょうりが/food 一番ですよね！/いちばんですよね/is_best|Haha, when you’re busy, eating out really is best!'
                : 'いいですね！/いいですね/lovely 私も/わたしも/I_too 日曜日に/にちようびに/on_Sunday 家庭/かてい/home の/-/of 料理を/りょうりを/cooking 作りますよ！/つくりますよ/will_make|Lovely! I’ll cook a home meal on Sunday too!',
              'happy',
              f
                ? '作らないつもりです keeps the break-room banter light and honest.'
                : '作るつもりです shares your Sunday kitchen plan.',
            ],
          ),
      ]),
      scenario('Park guitar challenge', 'Ken', 'ken', 'Afternoon at the park', 'recall', [
        () =>
          turn(
            'ねえ、/ねえ/hey この/この/this 夏休み/なつやすみ/summer_vacation に/-/during ギターを/ぎたーを/guitar 習う？/ならう/will_you_learn 俺は/おれは/I 毎日/まいにち/every_day 公園で/こうえんで/at_the_park 練習するよ！/れんしゅうするよ/will_practice|Hey, going to learn guitar this summer break? I’m going to practice at the park every day!',
            'Tell Ken your summer music plan',
            ['ギターを/ぎたーを/guitar', '歌を/うたを/singing'],
            [
              [
                '習うつもりだよ/ならうつもりだよ/I_plan_to_learn',
                '習う + つもりだよ states your plan to learn.',
              ],
              [
                '習わないつもりだよ/ならわないつもりだよ/I_plan_not_to_learn',
                '習わない + つもりだよ says you don’t plan to take it up.',
              ],
            ],
            (x, w, f) => [
              f ? `I plan not to learn ${x}.` : `I plan to learn ${x}.`,
              f
                ? 'えー、/えー/aww そっか！/そっか/got_it じゃあ、/じゃあ/then 俺が/おれが/I 一人で/ひとりで/alone 毎日/まいにち/every_day 練習するよ。/れんしゅうするよ/will_practice|Aww, got it! I’ll practice every day by myself then.'
                : 'やった！/やった/awesome じゃあ、/じゃあ/then 夏休み中、/なつやすみじゅう/all_summer_break 毎日/まいにち/every_day ここで/ここで/right_here 一緒に/いっしょに/together 弾くよ！/ひくよ/we’ll_play|Awesome! Then we’ll play together right here every day all summer break!',
              f ? 'unimpressed' : 'happy',
              f
                ? '習わないつもりだよ clearly tells Ken you’re sitting this one out.'
                : '習うつもりだよ gets Ken fired up to practice together.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? 'じゃあ、/じゃあ/then 俺の/おれの/my ギターを/ぎたーを/guitar 聞いてね！/きいてね/listen_to あ、/あ/oh 秋/あき/autumn に/-/in みんなで/みんなで/everyone 小さい/ちいさい/small パーティーを/ぱーてぃーを/party するよ。/するよ/we’ll_have みんなの前で/みんなのまえで/in_front_of_everyone 歌う？/うたう/will_you_sing|Then come listen to my guitar! Oh, we’re having a small party in autumn. Are you going to sing in front of everyone?'
              : 'たくさん/たくさん/a_lot 練習するね！/れんしゅうするね/we’ll_practice あ、/あ/oh 秋/あき/autumn に/-/in みんなで/みんなで/everyone 小さい/ちいさい/small パーティーを/ぱーてぃーを/party するよ。/するよ/we’ll_have みんなの前で/みんなのまえで/in_front_of_everyone 歌も/うたも/a_song_too 歌う？/うたう/will_you_sing|We’ll practice a ton! Oh, we’re having a small party in autumn. Are you going to sing in front of everyone too?',
            'Tell Ken whether you plan to sing at the party',
            ['秋のパーティーで歌を/あきのぱーてぃーでうたを/a_song_at_the_autumn_party', 'みんなの前で歌を/みんなのまえでうたを/a_song_in_front_of_everyone'],
            [
              [
                '歌うつもりだよ/うたうつもりだよ/I_plan_to_sing',
                '歌う (dictionary form) + つもりだよ states your plan to sing.',
              ],
              [
                '歌わないつもりだよ/うたわないつもりだよ/I_plan_not_to_sing',
                '歌う → 歌わない + つもりだよ says you plan not to sing.',
              ],
            ],
            (x, w, f) => [
              f ? `I plan not to sing ${x}.` : `I plan to sing ${x}.`,
              f
                ? 'そっか！/そっか/got_it じゃあ、/じゃあ/then 俺の/おれの/my 歌を/うたを/song 聞きに/ききに/to_listen 来てね！/きてね/come|Got it! Then come listen to my song!'
                : 'やった！/やった/awesome 俺が/おれが/I ギターを/ぎたーを/guitar 弾くから、/ひくから/will_play_so 一緒に/いっしょに/together やるよ！/やるよ/we’ll_do_it|Awesome! I’ll play guitar, so we’ll perform together!',
              f ? 'expectant' : 'happy',
              f
                ? '歌わないつもりだよ lets Ken know you’re staying in the audience.'
                : '歌うつもりだよ turns the autumn party into a duet.',
            ],
          ),
      ]),
    ],
  ),

  'n5-u32': lesson(
    'Curry night',
    'Mika',
    'mika',
    '〜たことがある · 〜たことがない',
    [
      () =>
        turn(
          '今日は/きょうは/today 牛肉/ぎゅうにく/beef の/-/of カレー/かれー/curry を/-/object_marker 作るよ！/つくるよ/I’ll_make 豚肉/ぶたにく/pork や/-/and 鶏肉/とりにく/chicken も/-/too 美味しいよね。/おいしいよね/are_tasty 自分で/じぶんで/by_yourself カレーを/かれーを/curry 作ったこと、/つくったこと/making_before ある？/ある/have_you|Today I’m making beef curry! Pork and chicken are tasty too. Have you ever made curry yourself?',
          'Tell Mika if you have ever made curry',
          ['カレーを/かれーを/curry', '牛肉のカレーを/ぎゅうにくのかれーを/beef_curry'],
          [
            [
              '作ったことがあるよ/つくったことがあるよ/I_have_made_before',
              'Put ことがある after a verb’s た-form (作った) to say you have had that experience.',
            ],
            [
              '作ったことがないよ/つくったことがないよ/I_have_never_made',
              'Change ある to ない (たことがない) to say you have never done it.',
            ],
          ],
          (x, w, f) => [
            f ? `I’ve never made ${x}.` : `I’ve made ${x} before.`,
            f
              ? 'じゃあ、/じゃあ/then 今日が/きょうが/today_is 初めて/はじめて/first_time だね！/だね/right 初め/はじめ/beginning から/-/from ゆっくり/ゆっくり/slowly 一緒に/いっしょに/together 作るよ！/つくるよ/we’ll_make|Then today’s your first time! We’ll make it together slowly from the beginning!'
              : 'わあ、/わあ/wow すごい！/すごい/impressive じゃあ、/じゃあ/then 二人で/ふたりで/together 早く/はやく/fast できるね！/できるね/we_can_make_it|Whoa, impressive! Then the two of us will have it ready fast!',
            'happy',
            f
              ? '作ったことがないよ lets Mika walk you through it from scratch.'
              : '作ったことがあるよ shares your past cooking experience.',
          ],
        ),
      (h) =>
        turn(
          h[0].f
            ? '初めに/はじめに/at_the_start 私の/わたしの/my 家では/いえでは/at_home バター/ばたー/butter と/-/and 醤油/しょうゆ/soy_sauce を/-/object_marker 少し/すこし/a_little 入れるよ！/いれるよ/we_add それ、/それ/that 食べたこと/たべたこと/eating_before ある？/ある/have_you|At the start, at my house we add a little butter and soy sauce! Have you ever eaten that?'
            : 'あ、/あ/oh 私の/わたしの/my 家では/いえでは/at_home 初めに/はじめに/at_the_start バター/ばたー/butter と/-/and 醤油/しょうゆ/soy_sauce を/-/object_marker 少し/すこし/a_little 入れるよ！/いれるよ/we_add それ、/それ/that 食べたこと/たべたこと/eating_before ある？/ある/have_you|Oh, at my house we add a little butter and soy sauce at the start! Have you ever eaten that?',
          'Tell Mika if you have tried that secret twist',
          ['バターと醤油のカレーを/ばたーとしょうゆのかれーを/butter_and_soy_sauce_curry', '豚肉のカレーを/ぶたにくのかれーを/pork_curry'],
          [
            [
              '食べたことがあるよ/たべたことがあるよ/I_have_eaten_before',
              '食べる → 食べた + ことがあるよ means “I have eaten it before.”',
            ],
            [
              '食べたことがないよ/たべたことがないよ/I_have_never_eaten',
              '食べたことがないよ means “I have never eaten it.”',
            ],
          ],
          (x, w, f) => [
            f ? `I’ve never eaten ${x}.` : `I’ve eaten ${x} before.`,
            f
              ? '今日が/きょうが/today_is 初めて/はじめて/first_time だね！/だね/right とても/とても/really 美味しいよ！/おいしいよ/it’s_delicious|Today’s your first time! It’s really delicious!'
              : 'おお、/おお/oh 知っているね！/しっているね/you_know_it 本当に/ほんとうに/really 美味しいよね！/おいしいよね/it’s_delicious|Oh, you know it! It really is delicious!',
            'happy',
            f
              ? '食べたことがないよ makes Mika excited to share her family recipe.'
              : '食べたことがあるよ bonds you and Mika over the butter-and-soy-sauce trick.',
          ],
        ),
      (h) =>
        turn(
          h[1].f
            ? '初めての/はじめての/first-time バターと/ばたーと/butter_and 醤油/しょうゆ/soy_sauce カレー、/かれー/curry できたよ！/できたよ/it’s_ready あれ、/あれ/huh スプーンが/すぷーんが/spoons 全部/ぜんぶ/all 汚いよ。/きたないよ/are_dirty 箸/はし/chopsticks で/-/with カレー、/かれー/curry どうかな？/どうかな/how_about|Your first butter-and-soy-sauce curry is ready! Huh, all the spoons are dirty. What about curry with chopsticks?'
            : 'バターと/ばたーと/butter_and 醤油の/しょうゆの/soy_sauce カレー、/かれー/curry できたよ！/できたよ/it’s_ready あれ、/あれ/huh スプーンが/すぷーんが/spoons 全部/ぜんぶ/all 汚いよ。/きたないよ/are_dirty 箸/はし/chopsticks で/-/with カレー、/かれー/curry どうかな？/どうかな/how_about|The butter-and-soy-sauce curry is ready! Huh, all the spoons are dirty. What about curry with chopsticks?',
          'Say whether you have ever eaten curry like that',
          ['箸でカレーを/はしでかれーを/curry_with_chopsticks', 'フォークでカレーを/ふぉーくでかれーを/curry_with_a_fork'],
          [
            [
              '食べたことがあるよ/たべたことがあるよ/I_have_eaten_before',
              '食べたことがあるよ admits you’ve actually done it before.',
            ],
            [
              '食べたことがないよ/たべたことがないよ/I_have_never_eaten',
              '食べたことがないよ says you’ve never tried eating it that way.',
            ],
          ],
          (x, w, f) => [
            f ? `I’ve never eaten ${x}.` : `I’ve eaten ${x} before.`,
            f
              ? 'だよね！/だよね/right 私も/わたしも/I_too 一回も/いっかいも/not_even_once ないよ！/ないよ/haven’t すぐ/-/right_away スプーンを/すぷーんを/spoons 洗うね！/あらうね/I’ll_wash|Right! I haven’t even once either! I’ll wash the spoons right away!'
              : 'ええっ、/ええっ/whoa 本当に！/ほんとうに/for_real 私は/わたしは/I 一回も/いっかいも/not_even_once ないよ！/ないよ/haven’t スプーンを/すぷーんを/a_spoon 洗うね！/あらうね/I’ll_wash|Whoa, for real! I haven’t even once! Let me wash a spoon anyway!',
            f ? 'happy' : 'shocked',
            f
              ? '食べたことがないよ agrees that chopsticks and curry don’t mix.'
              : '食べたことがあるよ genuinely shocks Mika!',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜たことがある',
          slot: 'Verb た-form',
          attach: '+ ことがある',
          feel: 'Says you have had an experience at least once in your life.',
          exampleStem: 'カレーを作っ',
          exampleEnd: 'たことがあるよ',
          exampleEn: 'I’ve made curry before.',
        },
        {
          label: '〜たことがない',
          slot: 'Verb た-form',
          attach: '+ ことがない',
          feel: 'Says you have never had that experience.',
          exampleStem: 'カレーを作っ',
          exampleEnd: 'たことがないよ',
          exampleEn: 'I’ve never made curry.',
        },
      ],
      moments: [
        {
          tag: 'DONE IT BEFORE',
          prompt: 'Mika: Have you ever made curry yourself?',
          stem: 'カレーを作っ',
          end: 'たことがあるよ',
          caption: 'Share your experience',
        },
        {
          tag: 'NEVER TRIED',
          prompt: 'Mika: What about curry with chopsticks?',
          stem: '箸でカレーを食べ',
          end: 'たことがないよ',
          caption: 'Never tried that',
        },
      ],
    },
    [
      scenario('Traditional sweets shop', 'Shopkeeper', 'clerk', 'Old-fashioned candy shop', 'transfer', [
        () =>
          turn(
            'いらっしゃいませ！/いらっしゃいませ/welcome ここでは/ここでは/here 古い/ふるい/traditional お菓子/おかし/sweets と/-/and 甘い/あまい/sweet 飴/あめ/candy を/-/object_marker 売っていますよ。/うっていますよ/we_sell 塩/しお/salt と/-/and 砂糖/さとう/sugar の/-/of 飴、/あめ/candy 食べたことは/たべたことは/eating ありますか？/ありますか/have_you_ever|Welcome! We sell traditional sweets and sweet candy here. Have you ever tried salt-and-sugar candy?',
            'Tell the shopkeeper if you have tried it',
            ['塩と砂糖の飴を/しおとさとうのあめを/salt-and-sugar_candy', '甘いお菓子を/あまいおかしを/sweet_confections'],
            [
              [
                '食べたことがあります/たべたことがあります/I_have_eaten_before',
                'た-form + ことがあります politely shares a past experience.',
              ],
              [
                '食べたことがありません/たべたことがありません/I_have_never_eaten',
                'た-form + ことがありません politely says you have never tried it.',
              ],
            ],
            (x, w, f) => [
              f ? `I’ve never eaten ${x}.` : `I’ve eaten ${x} before.`,
              f
                ? '初めて/はじめて/first_time ですね！/ですね/right 一つ/ひとつ/one どうぞ！/どうぞ/here_you_go 甘くて/あまくて/sweet_and とても/とても/very 美味しいですよ。/おいしいですよ/is_delicious|Your first time! Here, have one! It’s sweet and really delicious.'
                : 'おお、/おお/oh よく/よく/well 知っていますね！/しっていますね/you_know 夏は/なつは/in_summer みんな/みんな/everyone 買いますよ！/かいますよ/buys_it|Oh, you know your stuff! Everybody buys it in summer!',
              'happy',
              f
                ? '食べたことがありません scores you a free sample.'
                : '食べたことがあります impresses the candy shopkeeper.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? '美味しいですね！/おいしいですね/tasty_right 日曜日に/にちようびに/on_Sundays ここで/ここで/here 飴/あめ/candy を/-/object_marker 作る/つくる/making 教室も/きょうしつも/class_too ありますよ。/ありますよ/we_have 家で/いえで/at_home お菓子/おかし/sweets を/-/object_marker 作ったことは/つくったことは/making ありますか？/ありますか/have_you_ever|Tasty, right! On Sundays we also have a candy-making class here. Have you ever made sweets at home?'
              : 'それは/それは/that よかったですね！/よかったですね/is_wonderful 日曜日に/にちようびに/on_Sundays ここで/ここで/here 飴/あめ/candy を/-/object_marker 作る/つくる/making 教室も/きょうしつも/class_too ありますよ。/ありますよ/we_have 家で/いえで/at_home お菓子/おかし/sweets を/-/object_marker 作ったことは/つくったことは/making ありますか？/ありますか/have_you_ever|That’s wonderful! On Sundays we also have a candy-making class here. Have you ever made sweets at home?',
            'Say if you have ever made sweets at home',
            ['家でお菓子を/いえでおかしを/sweets_at_home', '自分で飴を/じぶんであめを/candy_myself'],
            [
              [
                '作ったことがあります/つくったことがあります/I_have_made_before',
                '作る → 作った + ことがあります politely says you’ve made it before.',
              ],
              [
                '作ったことがありません/つくったことがありません/I_have_never_made',
                '作ったことがありません politely says it would be brand new for you.',
              ],
            ],
            (x, w, f) => [
              f ? `I’ve never made ${x}.` : `I’ve made ${x} before.`,
              f
                ? '大丈夫ですよ！/だいじょうぶですよ/don’t_worry 砂糖/さとう/sugar と/-/and 塩/しお/salt の/-/of ことも/ことも/things_too 初め/はじめ/beginning から/-/from 全部/ぜんぶ/all 教えますからね。/おしえますからね/I’ll_teach_you|Don’t worry! I’ll teach you everything about the sugar and salt from the very beginning.'
                : 'すごいですね！/すごいですね/impressive では、/では/then 日曜日の/にちようびの/Sunday’s 教室も/きょうしつも/class_too すぐ/-/right_away 上手に/じょうずに/well できますよ！/できますよ/you_can_do|Impressive! Then you’ll pick up Sunday’s class right away!',
              'happy',
              f
                ? '作ったことがありません gets a warm beginner-friendly invitation.'
                : '作ったことがあります tells the shopkeeper you’re ready for the workshop.',
            ],
          ),
      ]),
      scenario('Morning rush hour', 'Ken', 'ken', 'Crowded subway commute', 'transfer', [
        () =>
          turn(
            'うわ、/うわ/whoa 朝/あさ/morning 八時/はちじ/eight_o’clock の/-/of 地下鉄/ちかてつ/subway は/-/topic 人が/ひとが/people とても/とても/so 多いね！/おおいね/are_many 自動車/じどうしゃ/car や/-/or タクシー/たくしー/taxi で/-/by 来たこと、/きたこと/coming ある？/ある/have_you|Whoa, the 8 o’clock subway is so packed! Have you ever come by car or taxi?',
            'Tell Ken if you have commuted by taxi or car',
            ['朝タクシーに/あさたくしーに/a_morning_taxi', '自動車に/じどうしゃに/a_car'],
            [
              [
                '乗ったことがあるよ/のったことがあるよ/I_have_ridden_before',
                '乗る → 乗った + ことがあるよ says you have taken it before.',
              ],
              [
                '乗ったことがないよ/のったことがないよ/I_have_never_ridden',
                '乗ったことがないよ says you have never taken it.',
              ],
            ],
            (x, w, f) => [
              f ? `I’ve never ridden in ${x}.` : `I’ve ridden in ${x} before.`,
              f
                ? 'それが/それが/that いいよ！/いいよ/is_smart 朝は/あさは/in_the_morning 大きい/おおきい/big 交差点/こうさてん/intersection で/-/at 自動車/じどうしゃ/cars が/-/subject_marker 止まるから、/とまるから/stop_so 地下鉄/ちかてつ/subway が/-/subject_marker 一番/いちばん/most 速いよ。/はやいよ/is_fast|Smart move! Cars get stuck at the big intersection in the morning, so the subway is fastest.'
                : 'おお、/おお/oh すごいね！/すごいね/nice でも/でも/still 朝は/あさは/in_the_morning 大きい/おおきい/big 交差点/こうさてん/intersection で/-/at 自動車/じどうしゃ/cars が/-/subject_marker 止まるから、/とまるから/stop_so 地下鉄/ちかてつ/subway が/-/subject_marker 一番/いちばん/most 速いよね。/はやいよね/is_fast|Oh, nice! Still, cars get stuck at the big intersection in the morning, so the subway is fastest.',
              f ? 'happy' : 'expectant',
              f
                ? '乗ったことがないよ lets Ken praise the subway rush-hour shortcut.'
                : '乗ったことがあるよ gets Ken nodding about morning traffic jams.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? '地下鉄は/ちかてつは/subway 速いね！/はやいね/is_fast あ、/あ/oh うわ、/うわ/whoa 駅の/えきの/station’s エレベーター/えれべーたー/elevator が/-/subject_marker 止まっているよ！/とまっているよ/is_stopped この/この/these 長い/ながい/long 階段/かいだん/stairs を/-/object_marker 登ったこと、/のぼったこと/climbing ある？/ある/have_you|The subway sure is fast! Oh—whoa, the station elevator is stopped! Have you ever climbed these long stairs?'
              : '着いたよ！/ついたよ/we’re_here あ、/あ/oh うわ、/うわ/whoa 駅の/えきの/station’s エレベーター/えれべーたー/elevator が/-/subject_marker 止まっているよ！/とまっているよ/is_stopped この/この/these 長い/ながい/long 階段/かいだん/stairs を/-/object_marker 登ったこと、/のぼったこと/climbing ある？/ある/have_you|We’re here! Oh—whoa, the station elevator is stopped! Have you ever climbed these long stairs?',
            'Tell Ken if you have climbed these stairs',
            ['この長い階段を/このながいかいだんを/these_long_stairs', '駅の階段を/えきのかいだんを/the_station_stairs'],
            [
              [
                '登ったことがあるよ/のぼったことがあるよ/I_have_climbed_before',
                '登る → 登った + ことがあるよ says you’ve climbed them before.',
              ],
              [
                '登ったことがないよ/のぼったことがないよ/I_have_never_climbed',
                '登ったことがないよ says this will be your first climb.',
              ],
            ],
            (x, w, f) => [
              f ? `I’ve never climbed ${x}.` : `I’ve climbed ${x} before.`,
              f
                ? 'じゃあ、/じゃあ/then ゆっくり/ゆっくり/slowly 登るよ！/のぼるよ/we’ll_climb 半分で/はんぶんで/halfway 一回/いっかい/once 休んでもいいからね！/やすんでもいいからね/we_can_rest|Then we’ll climb slowly! We can take a break halfway up!'
                : '俺も/おれも/I_too 一回/いっかい/once だけ/-/only あるよ！/あるよ/have すごく/すごく/super 足が/あしが/legs 痛くなったよね！/いたくなったよね/got_sore|Me too, just once! My legs got so sore!',
              f ? 'expectant' : 'happy',
              f
                ? '登ったことがないよ gets Ken to pace the climb with a rest stop.'
                : '登ったことがあるよ bonds you and Ken over sore-leg memories.',
            ],
          ),
      ]),
      scenario('Four station exits', 'Coworker', 'client', 'Outside the big station', 'recall', [
        () =>
          turn(
            'この駅は/このえきは/this_station 東、/ひがし/east 西、/にし/west 北、/きた/north 南/みなみ/south の/-/of 四つの/よっつの/four 出口が/でぐちが/exits ありますよ！/ありますよ/there_are 北/きた/north の/-/of 角/かど/corner を/-/at 曲がったことは/まがったことは/turning ありますか？/ありますか/have_you_ever|This station has four exits—East, West, North, and South! Have you ever turned the north corner?',
            'Tell your coworker if you have explored that corner',
            ['北の角を/きたのかどを/the_north_corner', '南の角を/みなみのかどを/the_south_corner'],
            [
              [
                '曲がったことがあります/まがったことがあります/I_have_turned_before',
                '曲がる → 曲がった + ことがあります politely says you’ve gone that way before.',
              ],
              [
                '曲がったことがありません/まがったことがありません/I_have_never_turned',
                '曲がったことがありません politely says you haven’t explored it yet.',
              ],
            ],
            (x, w, f) => [
              f ? `I’ve never turned ${x}.` : `I’ve turned ${x} before.`,
              f
                ? 'じゃあ、/じゃあ/then 今日/きょう/today 一緒に/いっしょに/together 歩きましょう！/あるきましょう/let’s_walk 静かな/しずかな/quiet 道で、/みちで/street 古い/ふるい/old 喫茶店も/きっさてんも/café_too ありますよ。/ありますよ/there_is|Then let’s walk there together today! It’s a quiet street, and there’s an old café too.'
                : 'おお、/おお/oh いい/いい/nice 所ですよね！/ところですよね/spot 静かな/しずかな/quiet 道で、/みちで/street 古い/ふるい/old 喫茶店も/きっさてんも/café_too ありますよ。/ありますよ/there_is|Oh, it’s such a nice spot! Quiet street, and there’s an old café too.',
              'happy',
              f
                ? '曲がったことがありません turns your lunch walk into a mini tour.'
                : '曲がったことがあります shows you already know the neighborhood.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? 'それから、/それから/also 西/にし/west の/-/of 角/かど/corner の/-/of 近くに/ちかくに/near 古い/ふるい/old 橋/はし/bridge が/-/subject_marker ありますよ！/ありますよ/there_is 渡ったことは/わたったことは/crossing ありますか？/ありますか/have_you_ever|Also, there’s an old bridge near the west corner! Have you ever crossed it?'
              : 'では、/では/then 東/ひがし/east の/-/of 大きい/おおきい/big 交差点/こうさてん/intersection の/-/of そばに/そばに/near ある/ある/is 古い/ふるい/old 橋/はし/bridge は/-/topic 知っていますか？/しっていますか/do_you_know 渡ったことは/わたったことは/crossing ありますか？/ありますか/have_you_ever|Then do you know the old bridge near the big east intersection? Have you ever crossed it?',
            'Say if you have crossed the old bridge',
            ['その古い橋を/そのふるいはしを/that_old_bridge', '西の橋を/にしのはしを/the_west_bridge'],
            [
              [
                '渡ったことがあります/わたったことがあります/I_have_crossed_before',
                '渡る → 渡った + ことがあります means “I have crossed it before.”',
              ],
              [
                '渡ったことがありません/わたったことがありません/I_have_never_crossed',
                '渡ったことがありません means “I have never crossed it.”',
              ],
            ],
            (x, w, f) => [
              f ? `I’ve never crossed ${x}.` : `I’ve crossed ${x} before.`,
              f
                ? '今日が/きょうが/today_is 初めて/はじめて/first_time ですね！/ですね/right 橋の/はしの/bridge’s 上は/うえは/on_top 涼しくて、/すずしくて/breezy_and 南/みなみ/south の/-/of 川が/かわが/river とても/とても/very 綺麗ですよ！/きれいですよ/is_pretty|Today’s your first time! Up on the bridge it’s breezy, and the river to the south is really pretty!'
                : 'すごいですね！/すごいですね/nice 橋の/はしの/bridge’s 上は/うえは/on_top 涼しくて、/すずしくて/breezy_and 南/みなみ/south の/-/of 川が/かわが/river とても/とても/very 綺麗ですよね！/きれいですよね/is_pretty|Nice! Up on the bridge it’s breezy, and the river to the south is really pretty!',
              'happy',
              f
                ? '渡ったことがありません gives your coworker a scenic spot to show you.'
                : '渡ったことがあります shares a favorite local view.',
            ],
          ),
      ]),
      scenario('Before a TV Q&A', 'Editor', 'editor', 'Backstage at the studio', 'recall', [
        () =>
          turn(
            '九時/くじ/nine_o’clock から/-/from テレビの/てれびの/TV 質問が/しつもんが/Q&A 始まりますよ！/はじまりますよ/starts 「私」/わたくし/I_(formal) という/という/called 言葉で、/ことばで/with_the_word みんなの前で/みんなのまえで/in_front_of_everyone 話したことは/はなしたことは/speaking ありますか？/ありますか/have_you_ever|The TV Q&A starts at nine! Have you ever spoken in front of everyone using formal “watakushi”?',
            'Tell the editor if you have spoken formally on stage',
            ['みんなの前で/みんなのまえで/in_front_of_everyone', 'テレビの前で/てれびのまえで/on_TV'],
            [
              [
                '話したことがあります/はなしたことがあります/I_have_spoken_before',
                '話す → 話した + ことがあります politely shares past experience.',
              ],
              [
                '話したことがありません/はなしたことがありません/I_have_never_spoken',
                '話したことがありません politely says you have never done it.',
              ],
            ],
            (x, w, f) => [
              f ? `I’ve never spoken ${x}.` : `I’ve spoken ${x} before.`,
              f
                ? '初めて/はじめて/first_time ですね！/ですね/right 大丈夫ですよ。/だいじょうぶですよ/don’t_worry 初め/はじめ/beginning に/-/at 「私」/わたくし/I_(formal) と/-/as ゆっくり/ゆっくり/slowly 練習しましょう。/れんしゅうしましょう/let’s_practice|Your first time! Don’t worry. Let’s practice opening slowly with “watakushi.”'
                : 'おお、/おお/oh すごいですね！/すごいですね/impressive では、/では/then 初め/はじめ/beginning に/-/at 「私」/わたくし/I_(formal) と/-/as ゆっくり/ゆっくり/slowly 練習しましょう。/れんしゅうしましょう/let’s_practice|Oh, impressive! Then let’s practice opening slowly with “watakushi.”',
              'happy',
              f
                ? '話したことがありません invites the editor to coach your formal “watakushi” opener.'
                : '話したことがあります reassures the editor before the cameras roll.',
            ],
          ),
        (h) =>
          turn(
            h[0].f
              ? 'とても/とても/really いい/いい/great 声/こえ/voice ですね！/ですね/is あ、/あ/oh もうすぐ/もうすぐ/almost 九時/くじ/nine_o’clock です。/です/is エレベーター/えれべーたー/elevator で/-/by 上へ/うえへ/upstairs 行きますよ。/いきますよ/we’re_going テレビの/てれびの/TV 部屋に/へやに/room 入ったことは/はいったことは/entering ありますか？/ありますか/have_you_ever|What a great voice! Oh, it’s almost nine. We’re taking the elevator upstairs. Have you ever been inside a TV studio room?'
              : '上手ですね！/じょうずですね/you’re_good あ、/あ/oh もうすぐ/もうすぐ/almost 九時/くじ/nine_o’clock です。/です/is エレベーター/えれべーたー/elevator で/-/by 上へ/うえへ/upstairs 行きますよ。/いきますよ/we’re_going テレビの/てれびの/TV 部屋に/へやに/room 入ったことは/はいったことは/entering ありますか？/ありますか/have_you_ever|You’re good! Oh, it’s almost nine. We’re taking the elevator upstairs. Have you ever been inside a TV studio room?',
            'Tell the editor if you have been in a studio before',
            ['テレビの部屋に/てれびのへやに/a_TV_room', '大きい教室に/おおきいきょうしつに/a_big_hall'],
            [
              [
                '入ったことがあります/はいったことがあります/I_have_entered_before',
                '入る is an u-verb (not ru-verb!), so its た-form is 入った + ことがあります.',
              ],
              [
                '入ったことがありません/はいったことがありません/I_have_never_entered',
                '入ったことがありません politely says this is your first time.',
              ],
            ],
            (x, w, f) => [
              f ? `I’ve never been in ${x}.` : `I’ve been in ${x} before.`,
              f
                ? '今日が/きょうが/today_is 初めて/はじめて/first_time ですね！/ですね/right 面白い/おもしろい/fun 所ですよ。/ところですよ/place 甘い/あまい/sweet 飴/あめ/candy を/-/object_marker 一つ/ひとつ/one どうぞ。/どうぞ/here_you_go 行きましょう！/いきましょう/let’s_go|Today’s your first time! It’s a fun place. Here, have a sweet candy. Let’s go!'
                : 'おお、/おお/oh よかった！/よかった/great では、/では/then 甘い/あまい/sweet 飴/あめ/candy を/-/object_marker 一つ/ひとつ/one どうぞ。/どうぞ/here_you_go 元気に/げんきに/lively 行きましょう！/いきましょう/let’s_go|Oh, great! Here, have a sweet candy. Let’s go in strong!',
              'happy',
              f
                ? '入ったことがありません marks the moment as a fun first time.'
                : '入ったことがあります shows you already feel at home on set.',
            ],
          ),
      ]),
    ],
  ),
};
