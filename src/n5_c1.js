import { turn, chooseWord, scenario, lesson, makeUnit } from './lesson_helpers.js';

export const N5_C1_UNITS = [
  makeUnit(
    'n5-u3',
    'N5',
    'Topic vs. Subject (は vs. が)',
    'Introduce yourself and answer who is who in class.',
    '〜は vs 〜が — Setting the topic vs. spotlighting who or what',
    [
      ['私', 'わたし', 'I / me'],
      ['先生', 'せんせい', 'teacher'],
      ['学生', 'がくせい', 'student'],
      ['名前', 'なまえ', 'name'],
      ['質問', 'しつもん', 'question'],
      ['教室', 'きょうしつ', 'classroom'],
    ],
  ),
  makeUnit(
    'n5-u4',
    'N5',
    'Polite Affirming & Denying (です / じゃない)',
    'Confirm or gently correct guesses about who you are.',
    '〜です vs 〜じゃないです — Polite “is” vs. polite “is not”',
    [
      ['仕事', 'しごと', 'work / job'],
      ['会社', 'かいしゃ', 'company'],
      ['大学', 'だいがく', 'university'],
      ['留学生', 'りゅうがくせい', 'international student'],
      ['友達', 'ともだち', 'friend'],
      ['医者', 'いしゃ', 'doctor'],
    ],
  ),
  makeUnit(
    'n5-u5',
    'N5',
    'Pointing by Distance (これ・それ・あれ)',
    'Claim lost items by where they are.',
    'これ・それ・あれ — Near me vs. near you vs. over there',
    [
      ['かばん', 'かばん', 'bag'],
      ['財布', 'さいふ', 'wallet'],
      ['鍵', 'かぎ', 'key'],
      ['傘', 'かさ', 'umbrella'],
      ['時計', 'とけい', 'watch / clock'],
      ['箱', 'はこ', 'box'],
    ],
  ),
  makeUnit(
    'n5-u6',
    'N5',
    'Connecting Nouns & Possession (の)',
    'Explain whose things, pets, and photos are whose.',
    'AのB vs Aのです — Linking nouns and saying “someone’s”',
    [
      ['家族', 'かぞく', 'family'],
      ['父', 'ちち', 'my father'],
      ['母', 'はは', 'my mother'],
      ['兄弟', 'きょうだい', 'siblings'],
      ['犬', 'いぬ', 'dog'],
      ['手紙', 'てがみ', 'letter'],
    ],
  ),
  makeUnit(
    'n5-u7',
    'N5',
    'Listing & Adding (も / と / や)',
    'Pack bags and tell a full list from a sample list.',
    '〜も vs 〜と〜 vs 〜や〜 — “Also” vs. complete list vs. open list',
    [
      ['荷物', 'にもつ', 'luggage'],
      ['服', 'ふく', 'clothes'],
      ['靴', 'くつ', 'shoes'],
      ['辞書', 'じしょ', 'dictionary'],
      ['地図', 'ちず', 'map'],
      ['カメラ', 'かめら', 'camera'],
    ],
  ),
];

export const N5_C1_LESSONS = {
  // =========================================================================
  // n5-u3: は vs. が (First day in class)
  // =========================================================================
  'n5-u3': lesson(
    'First day in class',
    'Sensei',
    'editor',
    '〜は · 〜が',
    [
      () =>
        turn(
          '皆さん、/みなさん/everyone こんにちは！/こんにちは/hello 日本語/にほんご/Japanese の/-/of 教室/きょうしつ/classroom へ/-/to ようこそ。/ようこそ/welcome あ、/あ/oh 新しい/あたらしい/new 学生/がくせい/student ですか？/ですか/are_you|Hello everyone! Welcome to the Japanese classroom. Oh, are you a new student?',
          'Introduce yourself smoothly',
          ['私/わたし/I'],
          [
            [
              'は学生です/はがくせいです/am_a_student',
              'Use は to calmly introduce yourself as the topic. Read topic は as “wa”.',
            ],
            [
              'が学生です/ががくせいです/am_the_student',
              'が spotlights you exclusively — as if nobody else in the room is a student.',
            ],
          ],
          (x, w, f) => [
            f ? 'I am the one who is a student.' : 'I’m a student.',
            f
              ? 'ああ、/ああ/oh とても/-/very 元気/げんき/energetic ですね！/ですね/isn’t_it みんな/-/everyone も/-/also 学生/がくせい/students ですよ。/ですよ/you_know|Oh, so energetic! Everyone else here is a student too, you know.'
              : 'はい、/はい/yes ようこそ！/ようこそ/welcome クラス/くらす/class へ/-/to どうぞ。/どうぞ/please_come_in|Welcome! Come right on into the class.',
            f ? 'shocked' : 'happy',
            f
              ? 'が put an exclusive spotlight on you, so Sensei gently reminded you that everyone else is a student too.'
              : 'は sets the topic calmly for a natural self-introduction.',
          ],
        ),
      () =>
        turn(
          'では、/では/now 質問/しつもん/question です！/です/is 誰/だれ/who が/-/subject 英語/えいご/English で/-/in 答えますか？/こたえますか/will_answer|Now, a question! Who will answer in English?',
          'Volunteer to answer “who?”',
          ['私/わたし/I'],
          [
            [
              'が答えます/がこたえます/will_answer',
              'Use が to directly answer a “who?” question — it puts the spotlight right on you.',
            ],
            [
              'は答えます/はこたえます/as_for_me_will_answer',
              'は adds contrast, sounding like you’re implying nobody else will answer.',
            ],
          ],
          (x, w, f) => [
            f ? 'Well, as for me, I’ll answer.' : 'I’ll answer!',
            f
              ? 'あはは、/あはは/haha みんな/-/everyone も/-/also いますよ！/いますよ/are_here でも、/でも/still どうぞ。/どうぞ/go_ahead|Haha, everyone else is here too! Still, go right ahead.'
              : 'はい、/はい/yes いいですね！/いいですね/great では、/では/then どうぞ。/どうぞ/go_ahead|Great! Go right ahead.',
            f ? 'unimpressed' : 'happy',
            f
              ? 'は sounded contrastive instead of cleanly answering 誰が (“who?”).'
              : 'が directly answers 誰が (“who?”) by spotlighting the volunteer.',
          ],
        ),
      () =>
        turn(
          '英語/えいご/English が/-/subject じょうず/-/good ですね！/ですね/is あ、/あ/oh けんさん/-/Ken と/-/and 国/くに/country も/-/also 言葉/ことば/language も/-/also 同じ/おなじ/same ですか？/ですか/are_they|Your English is so good! Oh, do you and Ken share the same country and language?',
          'Clarify what matches',
          ['言葉/ことば/our_language'],
          [
            [
              'は同じです/はおなじです/as_for…is_the_same',
              'は sets a neat contrast: our language is the same, even if our country isn’t.',
            ],
            [
              'が同じです/がおなじです/is_what’s_the_same',
              'が pinpoints the exact thing that matches.',
            ],
          ],
          (x, w, f) => [
            f ? 'It’s our language that’s the same.' : 'As for our language, that’s the same.',
            f
              ? 'ああ、/ああ/oh 英語/えいご/English ですね！/ですね/right それは/-/that いいですね！/いいですね/is_great|Oh, English! That’s awesome!'
              : 'なるほど！/なるほど/I_see 言葉/ことば/language は/-/as_for 同じ/おなじ/same 英語/えいご/English ですね。/ですね/right|I see! So the language you share is English.',
            'happy',
            f
              ? 'が pinpoints the exact match with enthusiasm.'
              : 'は creates a crisp contrast, signaling that only the language matches.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜は',
          slot: 'Noun',
          attach: '+ は',
          feel: 'Sets the topic calmly (“Speaking of…”), or contrasts it with something else.',
          exampleStem: '私',
          exampleEnd: 'は',
          exampleAfter: '学生です',
          exampleEn: 'I’m a student.',
        },
        {
          label: '〜が',
          slot: 'Noun',
          attach: '+ が',
          feel: 'Spotlights the exact answer to “who?” or “what?”.',
          exampleStem: '私',
          exampleEnd: 'が',
          exampleAfter: '答えます',
          exampleEn: 'I’ll answer!',
        },
      ],
      moments: [
        {
          tag: 'INTRO',
          prompt: 'Sensei: Are you a new student?',
          stem: '私',
          end: 'は',
          after: '学生です',
          caption: 'Calm topic',
        },
        {
          tag: 'WHO?',
          prompt: 'Sensei: Who will answer in English?',
          stem: '私',
          end: 'が',
          after: '答えます',
          caption: 'Direct spotlight',
        },
      ],
    },
    [
      scenario('Hallway between classes', 'Ken', 'ken', 'Outside the classroom', 'transfer', [
        () =>
          turn(
            'あの、/あの/um すみません！/すみません/excuse_me この/-/this クラス/くらす/class の/-/of 先生/せんせい/teacher は/-/as_for 誰/だれ/who ですか？/ですか/is|Um, excuse me! Who is the teacher for this class?',
            'Answer “who is the teacher?”',
            ['たなかさん/-/Tanaka-san'],
            [
              [
                'が先生です/がせんせいです/is_the_teacher',
                'Use が to pinpoint the person who answers 誰 (“who?”).',
              ],
              [
                'は先生です/はせんせいです/as_for…is_a_teacher',
                'は sounds like a general comment (“Tanaka-san is a teacher”) rather than identifying *this* class’s teacher.',
              ],
            ],
            (x, w, f) => [
              f ? 'As for Tanaka-san, they’re a teacher.' : 'Tanaka-san is the teacher.',
              f
                ? 'ええ、/ええ/yes たなかさん/-/Tanaka-san は/-/as_for 先生/せんせい/teacher ですね。/ですね/right この/-/this クラス/くらす/class も/-/also たなかさん/-/Tanaka-san ですね！/ですね/right|Yes, Tanaka-san is a teacher. Oh, so Tanaka-san teaches this class too!'
                : 'ああ、/ああ/oh たなかさん！/たなかさん/Tanaka-san 明るい/あかるい/cheerful 先生/せんせい/teacher ですね。/ですね/right|Oh, Tanaka-san! What a cheerful teacher.',
              f ? 'expectant' : 'happy',
              f
                ? 'は felt like a side fact about Tanaka-san, leaving Ken to connect the dots.'
                : 'が spotlighted Tanaka-san directly as the answer to “who?”.',
            ],
          ),
        () =>
          turn(
            'あ、/あ/oh ありがとうございます！/ありがとうございます/thank_you 私/わたし/I は/-/as_for けん/-/Ken です。/です/am お名前/おなまえ/your_name は/-/as_for 何/なん/what ですか？/ですか/is|Oh, thank you! I’m Ken. What’s your name?',
            'Introduce your name naturally',
            ['名前/なまえ/my_name'],
            [
              [
                'はれんです/はれんです/is_Ren',
                'Use は to calmly state your name as the topic.',
              ],
              [
                'がれんです/がれんです/is_what’s_Ren',
                'が puts an odd spotlight on “name”, as if emphasizing your name rather than something else.',
              ],
            ],
            (x, w, f) => [
              f ? 'It’s my name that’s Ren.' : 'My name is Ren.',
              f
                ? 'おっ、/おっ/whoa 名前/なまえ/your_name が！/-/spotlight では、/では/well_then れんさん、/れんさん/Ren よろしくお願いします！/よろしくおねがいします/nice_to_meet_you|Whoa, your *name* is! Well then, nice to meet you, Ren!'
                : 'れんさん/-/Ren ですね！/ですね/got_it いい/-/nice 名前/なまえ/name ですね。/ですね/isn’t_it よろしくお願いします！/よろしくおねがいします/nice_to_meet_you|Ren, got it! That’s a nice name. Nice to meet you!',
              f ? 'unimpressed' : 'happy',
              f
                ? 'が over-emphasized 名前 (“name”), which sounded a little dramatic for a casual intro.'
                : 'は introduces your name smoothly and naturally.',
            ],
          ),
      ]),
      scenario('School reception desk', 'Staff', 'clerk', 'Language school lobby', 'transfer', [
        () =>
          turn(
            'こんにちは。/こんにちは/hello すみません、/すみません/excuse_me どなた/-/who_(polite) が/-/subject 先生/せんせい/teacher ですか？/ですか/is|Hello. Excuse me, who is the teacher?',
            'Answer polite “who?” clearly',
            ['さとうさん/-/Sato-san'],
            [
              [
                'が先生です/がせんせいです/is_the_teacher',
                'Use が to answer polite どなたが (“who?”) cleanly.',
              ],
              [
                'は先生です/はせんせいです/as_for…is_a_teacher',
                'は states a general fact about Sato-san instead of directly answering “who?”.',
              ],
            ],
            (x, w, f) => [
              f ? 'As for Sato-san, they’re a teacher.' : 'Sato-san is the teacher.',
              f
                ? 'あ、/あ/oh さとうさん/-/Sato-san は/-/as_for 先生/せんせい/teacher ですね。/ですね/right わかりました。/わかりました/understood|Oh, Sato-san is a teacher. Understood.'
                : 'はい、/はい/yes ありがとうございます！/ありがとうございます/thank_you さとう先生/さとうせんせい/Teacher_Sato ですね。/ですね/right|Thank you! Teacher Sato.',
              f ? 'expectant' : 'happy',
              f
                ? 'は drifted slightly from directly answering どなたが (“who?”).'
                : 'が pinpointed Sato-san right away in response to どなたが.',
            ],
          ),
        () =>
          turn(
            'では、/では/now こちら/-/here は/-/as_for 教室/きょうしつ/classroom の/-/of カード/かーど/card です。/です/is どなた/-/who_(polite) が/-/subject 新しい/あたらしい/new 生徒/せいと/pupil ですか？/ですか/is|Now then, here is the classroom pass. Who is the new student?',
            'Speak up for your pass',
            ['私/わたし/I'],
            [
              [
                'が生徒です/がせいとです/am_the_student',
                'Use が to spotlight yourself in answer to どなたが (“who?”).',
              ],
              [
                'は生徒です/はせいとです/as_for_me_am_a_student',
                'は sounds like a general statement rather than stepping forward for “who?”.',
              ],
            ],
            (x, w, f) => [
              f ? 'As for me, I’m a student.' : 'I’m the student.',
              f
                ? 'あ、/あ/oh わかりました！/わかりました/got_it こちら/-/here が/-/subject 生徒/せいと/student の/-/of カード/かーど/card です。/です/is どうぞ。/どうぞ/please_take_it|Oh, got it! Here is the student pass. Please take it.'
                : 'はい、/はい/yes どうぞ！/どうぞ/here_you_go いい/-/nice 教室/きょうしつ/classroom ですよ。/ですよ/you_know|Here you go! It’s a great classroom.',
              f ? 'expectant' : 'happy',
              f
                ? 'は softened the spotlight instead of directly answering 誰が.'
                : 'が immediately tells the receptionist the pass is for you.',
            ],
          ),
      ]),
      scenario('Language exchange table', 'Mika', 'mika', 'Café study table', 'transfer', [
        () =>
          turn(
            'ねえ、/ねえ/hey 英語/えいご/English の/-/of 質問/しつもん/question だよ！/-/it_is 誰/だれ/who が/-/subject 答える？/こたえる/will_answer 私？/わたし/me れんさん？/-/Ren|Hey, an English trivia question! Who’s answering — me, or you?',
            'Claim the turn warmly',
            ['私/わたし/I'],
            [
              [
                'が答えます/がこたえます/will_answer',
                'Use が to clearly step up and answer “who?”.',
              ],
              [
                'は答えます/はこたえます/as_for_me_will_answer',
                'は adds a playful contrast — as if hinting Mika won’t answer.',
              ],
            ],
            (x, w, f) => [
              f ? 'Well, *I* will answer.' : 'I’ll answer!',
              f
                ? 'えっ、/えっ/hey 私/わたし/I も/-/also 答えるよ！/こたえるよ/will_answer|Hey, I’m answering too!'
                : 'すごい！/すごい/awesome じゃあ、/じゃあ/then どうぞ！/どうぞ/go_for_it|Awesome! Then go for it!',
              f ? 'unimpressed' : 'happy',
              f
                ? 'Contrastive は teased Mika into jumping in too.'
                : 'が cleanly stepped up as the volunteer.',
            ],
          ),
        (h) =>
          turn(
            h[0].f === 0
              ? 'じゃあ、/じゃあ/then イギリス/いぎりす/the_UK と/-/and アメリカ、/あめりか/the_US 何/なに/what が/-/subject 同じ？/おなじ/same|All right — between the UK and the US, what is the same?'
              : 'じゃあ、/じゃあ/okay いっしょ/-/together に！/-/let’s_go イギリス/いぎりす/the_UK と/-/and アメリカ、/あめりか/the_US 何/なに/what が/-/subject 同じ？/おなじ/same|Okay, together then! Between the UK and the US, what is the same?',
            'Spotlight the exact answer',
            ['言葉/ことば/the_language'],
            [
              [
                'が同じです/がおなじです/is_what’s_the_same',
                'Use が to spotlight the exact answer to 何が (“what?”).',
              ],
              [
                'は同じです/はおなじです/as_for…is_the_same',
                'は frames it as a contrast (“the language is the same, though other things aren’t”).',
              ],
            ],
            (x, w, f) => [
              f ? 'As for the language, that’s the same.' : 'The language is the same!',
              f
                ? 'なるほど！/なるほど/I_see 言葉/ことば/language は/-/as_for 同じ/おなじ/same 英語/えいご/English だね。/だね/right いい/-/good 答え/こたえ/answer だよ！/-/is|I see! The language is the same — English. Good answer!'
                : 'うん、/うん/yes そう！/そう/that’s_right 同じ/おなじ/same 英語/えいご/English だね！/だね/right|Yes, that’s right! Both share English!',
              'happy',
              f
                ? 'は gave a thoughtful contrastive answer instead of a crisp quiz shout-out.'
                : 'が directly nailed the quiz prompt 何が (“what?”).',
            ],
          ),
      ]),
      scenario('Study group check-in', 'Host', 'editor', 'Community center', 'recall', [
        () =>
          turn(
            '皆さん、/みなさん/everyone こんにちは！/こんにちは/hello 誰/だれ/who が/-/subject 新しい/あたらしい/new クラス/くらす/class の/-/of 学生/がくせい/student ですか？/ですか/is|Hello everyone! Who is a student from the new class?',
            'Identify yourself in the group',
            ['私/わたし/I'],
            [
              [
                'が学生です/ががくせいです/am_the_student',
                'Use が to directly answer 誰が (“who?”).',
              ],
              [
                'は学生です/はがくせいです/as_for_me_am_a_student',
                'は sounds like a calm intro rather than stepping up for “who?”.',
              ],
            ],
            (x, w, f) => [
              f ? 'As for me, I’m a student.' : 'I’m the student.',
              f
                ? 'あ、/あ/oh 新しい/あたらしい/new クラス/くらす/class の/-/of 方/かた/person_(polite) ですね！/ですね/right みんな/-/everyone この/-/this 教室/きょうしつ/classroom ですよ。/ですよ/you_know|Oh, you’re from the new class! Everyone is in this classroom.'
                : 'はい、/はい/yes ようこそ！/ようこそ/welcome みんな/-/everyone この/-/this 教室/きょうしつ/classroom ですよ。/ですよ/you_know|Welcome! Everyone is in this classroom.',
              f ? 'expectant' : 'happy',
              f
                ? 'は softened your answer instead of directly spotlighting yourself.'
                : 'が answered 誰が cleanly so the host knew right away.',
            ],
          ),
        () =>
          turn(
            'ありがとうございます。/ありがとうございます/thank_you お名前/おなまえ/your_name は/-/as_for 何/なん/what ですか？/ですか/is|Thank you. What is your name?',
            'Give your name calmly',
            ['私/わたし/I'],
            [
              [
                'はれんです/はれんです/am_Ren',
                'Use は to calmly give your name as the topic.',
              ],
              [
                'がれんです/がれんです/am_the_Ren',
                'が sounds like everyone in the room was specifically searching for “Ren”.',
              ],
            ],
            (x, w, f) => [
              f ? 'I’m the one who is Ren.' : 'I’m Ren.',
              f
                ? 'あ、/あ/oh とても/-/very 元気/げんき/energetic ですね！/ですね/isn’t_it れんさん、/れんさん/Ren よろしくお願いします！/よろしくおねがいします/nice_to_meet_you|Oh, so lively! Nice to meet you, Ren!'
                : 'れんさん/-/Ren ですね！/ですね/got_it よろしくお願いします。/よろしくおねがいします/nice_to_meet_you|Ren, got it! Nice to meet you.',
              f ? 'shocked' : 'happy',
              f
                ? 'が made your name sound like a grand reveal.'
                : 'は introduced your name smoothly and politely.',
            ],
          ),
      ]),
    ],
  ),

  // =========================================================================
  // n5-u4: です / じゃない (Meeting the neighbors)
  // =========================================================================
  'n5-u4': lesson(
    'Meeting the neighbors',
    'Ken',
    'ken',
    '〜です · 〜じゃないです',
    [
      () =>
        turn(
          'こんにちは！/こんにちは/hello はじめまして、/はじめまして/nice_to_meet_you けん/-/Ken です。/です/am 学生/がくせい/student ですか？/ですか/are_you|Hello! Nice to meet you, I’m Ken. Are you a student?',
          'Confirm or gently correct Ken',
          ['学生/がくせい/a_student'],
          [
            [
              'です/-/am',
              'Add です after a noun to politely say “I am…” or “It is…”.',
            ],
            [
              'じゃないです/-/am_not',
              'Add じゃないです after a noun to politely say “I am not…” or “It is not…”.',
            ],
          ],
          (x, w, f) => [
            f ? 'I’m not a student.' : 'I’m a student.',
            f
              ? 'あ、/あ/oh すみません！/すみません/sorry 違いましたね。/ちがいましたね/I_guessed_wrong|Oh, sorry! I guessed wrong.'
              : 'そうですか！/そうですか/I_see いいですね！/いいですね/nice|Oh really! Nice!',
            f ? 'shocked' : 'happy',
            f
              ? 'じゃないです politely corrected Ken’s guess without sounding blunt.'
              : 'です warmly confirmed Ken’s guess.',
          ],
        ),
      (h) =>
        h[0].f === 0
          ? turn(
              '私/わたし/I は/-/as_for 会社員/かいしゃいん/company_employee です。/です/am 学校/がっこう/school は/-/as_for 日本/にほん/Japan の/-/of 大学/だいがく/university ですか？/ですか/is_it|I’m a company employee. Is your school a university in Japan?',
              'Tell Ken about your school',
              ['日本の大学/にほんのだいがく/a_Japanese_university'],
              [
                ['です/-/is', 'Confirm politely with です.'],
                ['じゃないです/-/is_not', 'Correct gently with じゃないです.'],
              ],
              (x, w, f) => [
                f ? 'It’s not a Japanese university.' : 'It’s a Japanese university.',
                f
                  ? 'そうですか！/そうですか/I_see 日本語/にほんご/Japanese の/-/of 学校/がっこう/school ですね。/ですね/right|I see! A Japanese language school then.'
                  : '本当ですか！/ほんとうですか/really すごい/-/awesome ですね！/ですね/isn’t_it|Really! That’s awesome!',
                'happy',
                f
                  ? 'じゃないです clarified the detail smoothly.'
                  : 'です confirmed your university clearly.',
              ],
            )
          : turn(
              'では、/では/then お仕事/おしごと/your_job は/-/as_for 会社/かいしゃ/company ですか？/ですか/is_it|Then do you work at a company?',
              'Clarify where you work',
              ['会社/かいしゃ/a_company'],
              [
                ['です/-/is', 'Confirm politely with です.'],
                ['じゃないです/-/is_not', 'Politely say it’s not a company.'],
              ],
              (x, w, f) => [
                f ? 'It’s not a company.' : 'Yes, a company.',
                f
                  ? 'あ、/あ/oh 違いましたね！/ちがいましたね/wrong_again ほかの/-/another 仕事/しごと/job ですね。/ですね/I_see|Oh, I guessed wrong again! A different kind of work then.'
                  : 'そうですか！/そうですか/I_see 私/わたし/I も/-/also 会社員/かいしゃいん/company_employee です。/です/am 同じ/おなじ/same ですね！/ですね/right|Oh really! I’m a company employee too. Same here!',
                'happy',
                f
                  ? 'じゃないです kept the conversation warm while steering Ken away from a wrong guess.'
                  : 'です confirmed you both work at companies.',
              ],
            ),
      () =>
        turn(
          'あ、/あ/oh となり/-/next_door の/-/of みかさん、/みかさん/Mika 友達/ともだち/friend ですか？/ですか/are_you|Oh, Mika next door — are you two friends?',
          'Say whether you know Mika',
          ['友達/ともだち/a_friend'],
          [
            ['です/-/am', 'Confirm politely with です.'],
            ['じゃないです/-/am_not', 'Politely clarify you aren’t friends yet.'],
          ],
          (x, w, f) => [
            f ? 'We’re not friends yet.' : 'Yes, she’s a friend.',
            f
              ? 'そうですか！/そうですか/I_see でも、/でも/but すぐ/-/soon 友達/ともだち/friends になりますよ。/になりますよ/you’ll_become よろしく！/よろしく/nice_to_meet_you|I see! You’ll become friends right away though. Nice to meet you!'
              : '本当ですか！/ほんとうですか/really 私/わたし/I も/-/also みかさん/-/Mika と/-/with よく/-/often 話/はなし/chat を/-/object します。/します/do よろしく！/よろしく/nice_to_meet_you|Really! I chat with Mika all the time too. Nice to meet you!',
            f ? 'expectant' : 'happy',
            f
              ? 'じゃないです clarified cleanly, and Ken reassured you warmly.'
              : 'です confirmed the connection right away.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜です',
          slot: 'Noun',
          attach: '+ です',
          feel: 'Politely affirms what someone or something is.',
          exampleStem: '学生',
          exampleEnd: 'です',
          exampleEn: 'I’m a student.',
        },
        {
          label: '〜じゃないです',
          slot: 'Noun',
          attach: '+ じゃないです',
          feel: 'Politely denies or corrects a guess without sounding harsh.',
          exampleStem: '学生',
          exampleEnd: 'じゃないです',
          exampleEn: 'I’m not a student.',
        },
      ],
      moments: [
        {
          tag: 'CONFIRM',
          prompt: 'Ken: Are you a student?',
          stem: '学生',
          end: 'です',
          caption: 'Polite “yes, I am”',
        },
        {
          tag: 'CORRECT',
          prompt: 'Ken: Are you a student?',
          stem: '学生',
          end: 'じゃないです',
          caption: 'Polite “no, I’m not”',
        },
      ],
    },
    [
      scenario('At the museum ticket booth', 'Clerk', 'clerk', 'Museum entrance', 'transfer', [
        () =>
          turn(
            'いらっしゃいませ！/いらっしゃいませ/welcome 切符/きっぷ/ticket は/-/as_for 大人/おとな/adult の/-/of 方/かた/person_(polite) ですか？/ですか/is_it|Welcome! Is the ticket for an adult?',
            'Confirm or correct the ticket type',
            ['大人/おとな/an_adult'],
            [
              ['です/-/is', 'Confirm politely with です.'],
              ['じゃないです/-/is_not', 'Politely correct to a child ticket with じゃないです.'],
            ],
            (x, w, f) => [
              f ? 'Not an adult.' : 'Yes, an adult.',
              f
                ? 'あ、/あ/oh すみません！/すみません/sorry 子供/こども/child ですね。/ですね/right|Oh, excuse me! A child ticket then.'
                : 'はい、/はい/yes 大人/おとな/adult ですね！/ですね/got_it|Yes, one adult ticket!',
              f ? 'expectant' : 'happy',
              f
                ? 'じゃないです quickly caught the wrong ticket rate.'
                : 'です confirmed the adult ticket cleanly.',
            ],
          ),
        (h) =>
          turn(
            h[0].f === 0
              ? 'あ、/あ/oh かわいい/-/adorable 子/こ/child ですね！/ですね/so 男の子/おとこのこ/boy ですか？/ですか/is_he|Oh, what an adorable child! Is he a boy?'
              : 'あ、/あ/oh いっしょ/-/with_you の/-/of 子/こ/child は/-/as_for 男の子/おとこのこ/boy ですか？/ですか/is_he|Oh, is the child with you a boy?',
            'Confirm or gently correct the clerk',
            ['男の子/おとこのこ/a_boy'],
            [
              ['です/-/is', 'Confirm politely with です.'],
              ['じゃないです/-/is_not', 'Gently correct with じゃないです.'],
            ],
            (x, w, f) => [
              f ? 'Not a boy.' : 'Yes, a boy.',
              f
                ? 'あ、/あ/oh 女の子/おんなのこ/girl ですね！/ですね/right すみません。/すみません/excuse_me 切符/きっぷ/tickets を/-/object どうぞ。/どうぞ/here_you_are|Oh, a girl! Excuse me. Here are your tickets.'
                : 'はい、/はい/yes 男の子/おとこのこ/boy ですね！/ですね/got_it 切符/きっぷ/tickets を/-/object どうぞ。/どうぞ/here_you_are|Yes, a boy! Here are your tickets.',
              'happy',
              f
                ? 'じゃないです corrected the mix-up politely.'
                : 'です confirmed and wrapped up smoothly.',
            ],
          ),
      ]),
      scenario('Outside the police box', 'Mika', 'mika', 'Neighborhood corner', 'transfer', [
        () =>
          turn(
            'ねえ、/ねえ/hey あの/-/that 男/おとこ/man の/-/of 人、/ひと/person おまわりさん？/-/neighborhood_officer|Hey, that man over there — is he the neighborhood police officer?',
            'Tell Mika whether he’s an officer',
            ['警官/けいかん/a_police_officer'],
            [
              ['です/-/is', 'Confirm politely with です.'],
              ['じゃないです/-/is_not', 'Correct Mika politely with じゃないです.'],
            ],
            (x, w, f) => [
              f ? 'He’s not a police officer.' : 'He’s a police officer.',
              f
                ? 'えっ、/えっ/whoa 違うの！/ちがうの/not_him おまわりさん/-/officer に/-/to そっくり/-/identical だね！/だね/he_looks|Whoa, not him! He looks just like the neighborhood officer!'
                : '本当！/ほんとう/really 毎日/まいにち/every_day 「おはよう！」/おはよう/good_morning と/-/quote 言うよ、/いうよ/says 明るい/あかるい/cheerful 人/ひと/person だね！/だね/he_is|Really! He says “Good morning!” every day — such a cheerful guy!',
              f ? 'shocked' : 'happy',
              f
                ? 'じゃないです saved Mika from waving at a total stranger.'
                : 'です confirmed who he is, and Mika shared how friendly he is.',
            ],
          ),
        (h) =>
          turn(
            h[0].f === 0
              ? 'あ、/あ/oh となり/-/next_to_him の/-/of 女/おんな/woman の/-/of 人/ひと/person も/-/also 警官？/けいかん/police_officer|Oh, is the woman next to him a police officer too?'
              : 'じゃあ、/じゃあ/then となり/-/next_to_him の/-/of 女/おんな/woman の/-/of 人/ひと/person は/-/as_for 警官？/けいかん/police_officer|Then is the woman next to him a police officer?',
            'Clarify whether she is an officer',
            ['警官/けいかん/a_police_officer'],
            [
              ['です/-/is', 'Confirm politely with です.'],
              ['じゃないです/-/is_not', 'Clarify with じゃないです.'],
            ],
            (x, w, f) => [
              f ? 'She’s not a police officer.' : 'Yes, she’s a police officer.',
              f
                ? 'あ、/あ/oh そうか！/そうか/I_see まち/-/town の/-/of 人/ひと/person だね。/だね/just|Oh, I see! Just someone from the neighborhood.'
                : '本当！/ほんとう/really 女/おんな/female の/-/of おまわりさん、/おまわりさん/police_officer かっこいい/-/cool ね！/ね/so|Really! A female police officer — so cool!',
              f ? 'expectant' : 'happy',
              f
                ? 'じゃないです clarified clearly.'
                : 'です confirmed right away.',
            ],
          ),
      ]),
      scenario('Clinic reception', 'Clerk', 'clerk', 'Neighborhood clinic', 'transfer', [
        () =>
          turn(
            'こんにちは。/こんにちは/hello すみません、/すみません/excuse_me 新しい/あたらしい/new お医者さん/おいしゃさん/doctor ですか？/ですか/are_you|Hello. Excuse me, are you the new doctor?',
            'Confirm or correct the receptionist',
            ['医者/いしゃ/a_doctor'],
            [
              ['です/-/am', 'Confirm politely with です.'],
              ['じゃないです/-/am_not', 'Politely clarify with じゃないです.'],
            ],
            (x, w, f) => [
              f ? 'I’m not a doctor.' : 'I’m a doctor.',
              f
                ? 'あ、/あ/oh すみません！/すみません/sorry 違いました。/ちがいました/I_was_mistaken|Oh, excuse me! I was mistaken.'
                : 'あ、/あ/oh そうですか！/そうですか/indeed よろしくお願いします！/よろしくおねがいします/nice_to_meet_you|Oh, indeed! Very nice to meet you!',
              f ? 'shocked' : 'happy',
              f
                ? 'じゃないです cleared up the mistaken identity politely.'
                : 'です confirmed your role cleanly.',
            ],
          ),
        (h) =>
          h[0].f === 0
            ? turn(
                'あ、/あ/oh いっしょ/-/with_you の/-/of 方/かた/person_(polite) は/-/as_for お友達/おともだち/friend ですか？/ですか/is|Oh, is the person with you a friend?',
                'Explain who came with you',
                ['友達/ともだち/a_friend'],
                [
                  ['です/-/is', 'Confirm politely with です.'],
                  ['じゃないです/-/is_not', 'Clarify politely with じゃないです.'],
                ],
                (x, w, f) => [
                  f ? 'Not a friend.' : 'Yes, a friend.',
                  f
                    ? 'あ、/あ/oh お仕事/おしごと/work の/-/of 方/かた/colleague_(polite) ですね！/ですね/got_it どうぞ、/どうぞ/please こちらへ。/こちらへ/this_way|Oh, a colleague from work! Right this way, please.'
                    : 'そうですか！/そうですか/I_see どうぞ、/どうぞ/please こちらへ。/こちらへ/this_way|I see! Right this way, please.',
                  'happy',
                  f
                    ? 'じゃないです signaled a work connection instead.'
                    : 'です answered smoothly.',
                ],
              )
            : turn(
                'では、/では/then たなか先生/たなかせんせい/Dr._Tanaka の/-/of お友達/おともだち/friend ですか？/ですか/are_you|Then are you Dr. Tanaka’s friend?',
                'Explain your visit',
                ['友達/ともだち/a_friend'],
                [
                  ['です/-/am', 'Confirm politely with です.'],
                  ['じゃないです/-/am_not', 'Clarify politely with じゃないです.'],
                ],
                (x, w, f) => [
                  f ? 'I’m not a friend.' : 'Yes, I’m a friend.',
                  f
                    ? 'あ、/あ/oh わかりました！/わかりました/understood では、/では/then お名前/おなまえ/your_name を/-/object お願いします。/おねがいします/please|Oh, understood! Your name, please.'
                    : 'そうですか！/そうですか/I_see たなか先生/たなかせんせい/Dr._Tanaka を/-/object よびますね。/よびますね/I’ll_call|I see! I’ll call Dr. Tanaka for you.',
                  f ? 'expectant' : 'happy',
                  f
                    ? 'じゃないです shifted you smoothly to regular check-in.'
                    : 'です let the clerk fetch Dr. Tanaka right away.',
                ],
              ),
      ]),
      scenario('University welcome desk', 'Staff', 'editor', 'Campus orientation booth', 'recall', [
        () =>
          turn(
            'ようこそ！/ようこそ/welcome すみません、/すみません/excuse_me 外国/がいこく/abroad の/-/of 方/かた/person_(polite) ですか？/ですか/are_you|Welcome! Excuse me, are you visiting from abroad?',
            'Confirm or clarify at check-in',
            ['外国人/がいこくじん/a_foreign_national'],
            [
              ['です/-/am', 'Confirm politely with です.'],
              ['じゃないです/-/am_not', 'Politely clarify with じゃないです.'],
            ],
            (x, w, f) => [
              f ? 'I’m not from abroad.' : 'Yes, I’m from abroad.',
              f
                ? 'あ、/あ/oh 日本/にほん/Japan の/-/of 方/かた/person_(polite) ですね！/ですね/got_it すみません。/すみません/excuse_me|Oh, you’re from Japan! Excuse me.'
                : 'そうですか！/そうですか/I_see ようこそ/-/welcome 日本/にほん/Japan へ！/へ/to|I see! Welcome to Japan!',
              f ? 'expectant' : 'happy',
              f
                ? 'じゃないです politely corrected the staff’s guess.'
                : 'です answered smoothly at the welcome desk.',
            ],
          ),
        (h) =>
          h[0].f === 0
            ? turn(
                'こちらへ/-/this_way どうぞ。/どうぞ/please すみません、/すみません/excuse_me 留学生/りゅうがくせい/international_student ですか？/ですか/are_you|Right this way, please. Excuse me, are you an international student?',
                'Confirm your student status',
                ['留学生/りゅうがくせい/an_international_student'],
                [
                  ['です/-/am', 'Confirm politely with です.'],
                  ['じゃないです/-/am_not', 'Clarify politely with じゃないです.'],
                ],
                (x, w, f) => [
                  f ? 'I’m not an international student.' : 'Yes, I’m an international student.',
                  f
                    ? 'あ、/あ/oh お仕事/おしごと/work の/-/of 方/かた/person_(polite) ですね！/ですね/got_it どうぞ！/どうぞ/welcome|Oh, here for work then! Welcome!'
                    : 'そうですか！/そうですか/I_see 大学/だいがく/university の/-/of カード/かーど/card を/-/object どうぞ！/どうぞ/here_you_go|I see! Here is your university pass!',
                  'happy',
                  f
                    ? 'じゃないです clarified you’re here for something else.'
                    : 'です wrapped up check-in warmly.',
                ],
              )
            : turn(
                'では、/では/then 大学/だいがく/university の/-/of 学生/がくせい/student ですか？/ですか/are_you|Then are you a university student?',
                'Confirm your student status',
                ['学生/がくせい/a_student'],
                [
                  ['です/-/am', 'Confirm politely with です.'],
                  ['じゃないです/-/am_not', 'Clarify politely with じゃないです.'],
                ],
                (x, w, f) => [
                  f ? 'I’m not a student.' : 'Yes, I’m a student.',
                  f
                    ? 'あ、/あ/oh わかりました！/わかりました/understood こちらへ/-/this_way どうぞ！/どうぞ/welcome|Oh, understood! Right this way, please!'
                    : 'そうですか！/そうですか/I_see ようこそ！/ようこそ/welcome|I see! Welcome!',
                  'happy',
                  f
                    ? 'じゃないです clarified cleanly.'
                    : 'です wrapped up check-in smoothly.',
                ],
              ),
      ]),
    ],
  ),

  // =========================================================================
  // n5-u5: これ・それ・あれ (Lost and found)
  // =========================================================================
  'n5-u5': lesson(
    'Lost and found',
    'Clerk',
    'clerk',
    'これ · それ · あれ',
    [
      chooseWord(
        () =>
          turn(
            'いらっしゃいませ！/いらっしゃいませ/welcome ここ/-/here に/-/at 財布/さいふ/wallets が/-/subject あります。/あります/there_are どれ/-/which_one ですか？/ですか/is_it|Welcome! We have some wallets right here. Which one is yours?',
            'Point to the wallet in the clerk’s hand',
            ['それ/-/that_one_(by_you)', 'これ/-/this_one_(by_me)'],
            [
              ['です/-/is', 'Pair それ with an item closer to the other person.'],
              ['じゃないです/-/is_not', 'Use じゃないです to say it isn’t that one.'],
            ],
            (x, w, f) => [
              f ? (w ? 'Not this one.' : 'Not that one.') : w ? 'This one (by me).' : 'That one (by you).',
              f
                ? 'そうですか、/そうですか/I_see ほかの/-/another 財布/さいふ/wallet ですね。/ですね/got_it|I see, a different wallet then.'
                : w
                  ? 'えっ、/えっ/whoa そこ/-/there_by_you ですか！/ですか/really ポケット/ぽけっと/pocket の/-/of 物/もの/thing じゃないですよ。/じゃないですよ/not_that|Whoa, by you! Not the thing in your pocket.'
                  : 'はい、/はい/yes この/-/this 財布/さいふ/wallet ですね！/ですね/got_it よかったです。/よかったです/what_a_relief|Yes, this wallet right here! What a relief.',
              f ? 'expectant' : w ? 'shocked' : 'happy',
              f
                ? 'じゃないです ruled that wallet out.'
                : w
                  ? 'これ points near you, which made the clerk glance at your pocket instead.'
                  : 'それ cleanly points to the wallet near the clerk.',
            ],
          ),
        'Point to the wallet in the clerk’s hand',
      ),
      chooseWord(
        () =>
          turn(
            'それから、/それから/also あそこ/-/over_there に/-/at 傘/かさ/umbrellas も/-/also あります。/あります/there_are どれ/-/which_one ですか？/ですか/is_it|Also, there are umbrellas over there too. Which one is yours?',
            'Point to the umbrella across the room',
            ['あれ/-/that_one_(over_there)', 'これ/-/this_one_(by_me)'],
            [
              ['です/-/is', 'Use あれ for something far from both of you.'],
              ['じゃないです/-/is_not', 'Use じゃないです to rule an item out.'],
            ],
            (x, w, f) => [
              f ? (w ? 'Not this one.' : 'Not that one over there.') : w ? 'This one (right here).' : 'That one over there.',
              f
                ? 'わかりました、/わかりました/understood ほかの/-/another 傘/かさ/umbrella ですね。/ですね/got_it|Understood, another umbrella then.'
                : w
                  ? 'うーん、/うーん/hmm そこ/-/there_by_you には/-/at 傘/かさ/umbrella が/-/subject ありませんよ。/ありませんよ/there_is_none あそこ/-/over_there ですね！/ですね/right|Hmm, there’s no umbrella right there by you. Over there, right!'
                  : 'はい、/はい/yes あの/-/that_over_there 傘/かさ/umbrella ですね！/ですね/got_it すぐ/-/right_away とりますね。/とりますね/I’ll_grab_it|Yes, that umbrella over there! I’ll grab it right away.',
              f ? 'expectant' : w ? 'unimpressed' : 'happy',
              f
                ? 'じゃないです ruled that umbrella out.'
                : w
                  ? 'これ points right next to you, where there is no umbrella.'
                  : 'あれ cleanly points to the umbrella stand far from both of you.',
            ],
          ),
        'Point to the umbrella across the room',
      ),
      chooseWord(
        () =>
          turn(
            'あ、/あ/oh テーブル/てーぶる/counter に/-/on かばん/-/bag も/-/also ありますね。/ありますね/there_is その/-/that_(by_you) かばん/-/bag ですか？/ですか/is_it|Oh, there’s a bag on the counter too. Is it that bag right next to you?',
            'Confirm the bag right next to you',
            ['これ/-/this_one_(by_me)', 'あれ/-/that_one_(over_there)'],
            [
              ['です/-/is', 'Use これ when the item is right next to you.'],
              ['じゃないです/-/is_not', 'Use じゃないです to say it isn’t that bag.'],
            ],
            (x, w, f) => [
              f ? (w ? 'Not that one over there.' : 'Not this one.') : w ? 'That one over there.' : 'Yes, this one.',
              f
                ? 'そうですか！/そうですか/I_see わかりました。/わかりました/understood|Oh, I see! Understood.'
                : w
                  ? 'あ、/あ/oh あそこ/-/over_there の/-/of かばん/-/bag ですね！/ですね/got_it すぐ/-/right_away 見ますね。/みますね/I’ll_check|Oh, the bag over there! Let me check right away.'
                  : 'はい、/はい/yes わかりました！/わかりました/got_it 全部/ぜんぶ/everything そろいましたね。/そろいましたね/all_set|Yes, got it! That’s everything then.',
              f ? 'expectant' : w ? 'shocked' : 'happy',
              f
                ? 'じゃないです ruled out that bag.'
                : w
                  ? 'あれ pointed across the room instead of the bag beside you.'
                  : 'これ matched the bag sitting right by your hand.',
            ],
          ),
        'Confirm the bag right next to you',
      ),
    ],
    {
      forms: [
        {
          label: 'これ / それ',
          slot: 'Near me / you',
          attach: 'これ · それ',
          feel: 'これ is near you (the speaker); それ is near the person you’re talking to.',
          exampleStem: '',
          exampleEnd: 'それ',
          exampleAfter: 'です',
          exampleEn: 'That one (near you).',
        },
        {
          label: 'あれ',
          slot: 'Over there',
          attach: 'あれ',
          feel: 'あれ points to something far from both of you.',
          exampleStem: '',
          exampleEnd: 'あれ',
          exampleAfter: 'です',
          exampleEn: 'That one over there.',
        },
      ],
      moments: [
        {
          tag: 'IN THEIR HAND',
          prompt: 'Clerk: I have a wallet right here. Which one?',
          stem: '',
          end: 'それ',
          after: 'です',
          caption: 'Near the clerk',
        },
        {
          tag: 'ACROSS THE ROOM',
          prompt: 'Clerk: Umbrellas are over there. Which one?',
          stem: '',
          end: 'あれ',
          after: 'です',
          caption: 'Far from both',
        },
      ],
    },
    [
      scenario('Desk supplies before a quiz', 'Ken', 'ken', 'Classroom desk', 'transfer', [
        chooseWord(
          () =>
            turn(
              'ねえ、/ねえ/hey ここ/-/here に/-/at ノート/のーと/notebook と/-/and 本/ほん/book が/-/subject あるよ。/あるよ/I_have 日本語/にほんご/Japanese の/-/of クラス/くらす/class は/-/as_for どれ？/-/which_one|Hey, I have a notebook and a book right here. Which one is for Japanese class?',
              'Point to the notebook in Ken’s hand',
              ['そのノート/そののーと/that_notebook', 'このノート/こののーと/this_notebook'],
              [
                ['です/-/is', 'Use その + Noun for something near the other person.'],
                ['じゃないです/-/is_not', 'Rule out the notebook politely.'],
              ],
              (x, w, f) => [
                f ? (w ? 'Not this notebook.' : 'Not that notebook.') : w ? 'This notebook.' : 'That notebook (you’re holding).',
                f
                  ? 'ああ、/ああ/oh 本/ほん/book の/-/of ほうだね！/ほうだね/the_one ありがとう！/ありがとう/thanks|Oh, the book then! Thanks!'
                  : w
                    ? 'おっと、/おっと/whoa ここ/-/here の/-/of ノート/のーと/notebook だね！/だね/right ありがとう！/ありがとう/thanks|Whoa, you mean this notebook right here! Thanks!'
                    : 'ああ、/ああ/oh この/-/this ノート/のーと/notebook だね！/だね/got_it ありがとう！/ありがとう/thanks|Oh, this notebook! Thanks!',
                f ? 'expectant' : w ? 'unimpressed' : 'happy',
                f
                  ? 'じゃないです pointed Ken to the book instead.'
                  : w
                    ? 'この points near you instead of the notebook Ken is holding.'
                    : 'その matches an item right in the other person’s hands.',
              ],
            ),
          'Point to the notebook in Ken’s hand',
        ),
        chooseWord(
          () =>
            turn(
              'あ、/あ/oh 鉛筆/えんぴつ/pencil と/-/and ペン/ぺん/pen と/-/and ボールペン/ぼーるぺん/ballpoint_pen が/-/subject あるね！/あるね/you_have テスト/てすと/the_test は/-/as_for どの/-/which ペン？/ぺん/pen|Oh, you’ve got a pencil, a pen, and a ballpoint pen! Which pen is for the test?',
              'Point to the ballpoint pen right by you',
              ['このボールペン/このぼーるぺん/this_ballpoint_pen', 'あのボールペン/あのぼーるぺん/that_ballpoint_pen_over_there'],
              [
                ['です/-/is', 'Use この + Noun for something right in front of you.'],
                ['じゃないです/-/is_not', 'Rule out that ballpoint pen.'],
              ],
              (x, w, f) => [
                f ? (w ? 'Not that ballpoint pen over there.' : 'Not this ballpoint pen.') : w ? 'That ballpoint pen over there.' : 'This ballpoint pen.',
                f
                  ? 'ああ、/ああ/oh 鉛筆/えんぴつ/pencil だね！/だね/got_it わかったよ！/わかったよ/got_it|Oh, the pencil then! Got it!'
                  : w
                    ? 'えっ、/えっ/whoa あそこ！/-/over_there わかった、/わかった/got_it とるね！/とるね/I’ll_grab_it|Whoa, way over there! Got it, I’ll grab it!'
                    : 'おお、/おお/oh その/-/that ボールペン/ぼーるぺん/ballpoint_pen だね！/だね/got_it ありがとう！/ありがとう/thanks|Oh, that ballpoint pen! Thanks!',
                f ? 'expectant' : w ? 'shocked' : 'happy',
                f
                  ? 'じゃないです steered Ken to the pencil instead.'
                  : w
                    ? 'あの sent Ken searching across the room.'
                    : 'この cleanly referred to the ballpoint pen right beside you.',
              ],
            ),
          'Point to the ballpoint pen right by you',
        ),
      ]),
      scenario('Packing up the classroom', 'Mika', 'mika', 'Back of the classroom', 'transfer', [
        chooseWord(
          () =>
            turn(
              'ふう、/ふう/phew この/-/this 箱、/はこ/box おもいよ！/おもいよ/is_heavy どこ？/-/where|Phew, this box is heavy! Where does it go?',
              'Point right beside your feet',
              ['ここ/-/here', 'あそこ/-/over_there'],
              [
                ['です/-/is', 'Use ここ for right where you are standing.'],
                ['じゃないです/-/is_not', 'Say it doesn’t go there.'],
              ],
              (x, w, f) => [
                f ? (w ? 'Not over there.' : 'Not here.') : w ? 'Over there!' : 'Right here!',
                f
                  ? 'わかった、/わかった/got_it ほか/-/somewhere_else に/-/to おくね！/おくね/I’ll_put_it|Got it, I’ll put it somewhere else!'
                  : w
                    ? 'うわあ、/うわあ/whoa あそこ！/-/over_there ちょっと/-/a_bit とおいね！/とおいね/far|Whoa, over there! That’s a bit far!'
                    : 'よかった、/よかった/what_a_relief すぐ/-/right そこ/-/there だね！/だね/is ありがとう！/ありがとう/thanks|Thank goodness, right there! Thanks!',
                f ? 'expectant' : w ? 'unimpressed' : 'happy',
                f
                  ? 'じゃないです kept Mika from setting it in the wrong spot.'
                  : w
                    ? 'あそこ made Mika carry the heavy box all the way across the room.'
                    : 'ここ had her set the heavy box right beside you.',
              ],
            ),
          'Point right beside your feet',
        ),
        chooseWord(
          () =>
            turn(
              'あ、/あ/oh あの/-/that_over_there 大きい/おおきい/big 箱/はこ/box は/-/as_for 何？/なに/what|Oh, what is that big box over there?',
              'Point to the box across the room',
              ['あれ/-/that_one_(over_there)', 'これ/-/this_one_(here)'],
              [
                ['は本の箱です/はほんのはこです/is_the_book_box', 'Use あれ for the box far from both of you.'],
                ['は傘の箱です/はかさのはこです/is_the_umbrella_box', 'Identify the umbrella box instead.'],
              ],
              (x, w, f) => [
                w
                  ? f
                    ? 'This one is the umbrella box.'
                    : 'This one is the book box.'
                  : f
                    ? 'That one over there is the umbrella box.'
                    : 'That one over there is the book box.',
                w
                  ? 'ああ、/ああ/oh そこ/-/there_by_you の/-/of 箱/はこ/box が/-/subject 本/ほん/books だね！/だね/got_it じゃあ、/じゃあ/then あそこ/-/over_there は/-/as_for ほかの/-/other 物/もの/things だね。/だね/must_be|Oh, the box by you is the books! Then over there must be the other stuff.'
                  : 'なるほど、/なるほど/got_it 本/ほん/book の/-/of 箱/はこ/box だね！/だね/got_it わかったよ！/わかったよ/understood|Got it, the book box! Understood!',
                w ? 'expectant' : 'happy',
                w
                  ? 'これ pointed to the box next to you instead of the far one Mika asked about.'
                  : 'あれ cleanly matched the far box Mika was pointing at.',
              ],
            ),
          'Point to the box across the room',
        ),
      ]),
      scenario('Hotel checkout counter', 'Clerk', 'clerk', 'Hotel front desk', 'transfer', [
        chooseWord(
          () =>
            turn(
              'おはようございます！/おはようございます/good_morning お部屋/おへや/your_room の/-/of 鍵/かぎ/key は/-/as_for どれ/-/which_one ですか？/ですか/is|Good morning! Which one is your room key?',
              'Hand over the key from your pocket',
              ['この鍵/このかぎ/this_key', 'その鍵/そのかぎ/that_key'],
              [
                ['です/-/is', 'Use この for the key right in your own hand.'],
                ['じゃないです/-/is_not', 'Say it’s not that key.'],
              ],
              (x, w, f) => [
                f ? (w ? 'Not that key.' : 'Not this key.') : w ? 'It’s that key (by you).' : 'It’s this key.',
                f
                  ? 'そうですか、/そうですか/I_see ゆっくり/-/take_your_time どうぞ。/どうぞ/please|I see, take your time.'
                  : w
                    ? 'えっ、/えっ/whoa ここ/-/here の/-/of 鍵/かぎ/key ですか！/ですか/really あ、/あ/oh 本当/ほんとう/really に/-/indeed ありました！/ありました/it_was_here|Whoa, this key right here! Oh, it really was here!'
                    : 'はい、/はい/yes ありがとうございます！/ありがとうございます/thank_you お部屋/おへや/room の/-/of 鍵/かぎ/key ですね。/ですね/got_it|Yes, thank you! Your room key, got it.',
                f ? 'expectant' : w ? 'shocked' : 'happy',
                f
                  ? 'じゃないです let the clerk wait while you checked.'
                  : w
                    ? 'その pointed to the clerk’s side of the desk instead of your own hand.'
                    : 'この matched the key you pulled from your pocket.',
              ],
            ),
          'Hand over the key from your pocket',
        ),
        chooseWord(
          () =>
            turn(
              'あ、/あ/oh すみません！/すみません/excuse_me ここ/-/here に/-/at 時計/とけい/watches が/-/subject ふたつ/-/two あります。/あります/there_are どの/-/which 時計/とけい/watch ですか？/ですか/is_yours|Oh, excuse me! There are two watches here. Which watch is yours?',
              'Point to the watch the clerk holds up',
              ['その時計/そのとけい/that_watch_(by_you)', 'この時計/このとけい/this_watch_(by_me)'],
              [
                ['です/-/is', 'Use その for the watch in the clerk’s hand.'],
                ['じゃないです/-/is_not', 'Say it’s not that watch.'],
              ],
              (x, w, f) => [
                f ? (w ? 'Not this watch.' : 'Not that watch.') : w ? 'This watch (by me).' : 'That watch (by you).',
                f
                  ? 'ああ、/ああ/oh もう/-/the_other ひとつ/-/one ですね！/ですね/got_it どうぞ。/どうぞ/here_you_go|Oh, the other one then! Here you go.'
                  : w
                    ? 'あ、/あ/oh そちら/-/over_by_you に/-/at ありましたね！/ありましたね/you_had_it よかったです！/よかったです/great|Oh, you already had it right there! Good!'
                    : 'はい、/はい/yes どうぞ！/どうぞ/here_you_go よかったです。/よかったです/what_a_relief|Yes, here you go! What a relief.',
                f ? 'expectant' : 'happy',
                f
                  ? 'じゃないです narrowed it down to the other watch.'
                  : w
                    ? 'この pointed to a watch on your own side instead.'
                    : 'その pointed straight to the watch in the clerk’s hand.',
              ],
            ),
          'Point to the watch the clerk holds up',
        ),
      ]),
      scenario('Leaving the café', 'Mika', 'mika', 'Café table', 'recall', [
        chooseWord(
          () =>
            turn(
              'あ、/あ/oh ここ/-/here に/-/at ペン/ぺん/pen と/-/and 鉛筆/えんぴつ/pencil が/-/subject あるよ！/あるよ/there_are どれ？/-/which_one|Oh, there’s a pen and a pencil right here! Which one is yours?',
              'Claim the pen by Mika',
              ['それ/-/that_one_(by_you)', 'あれ/-/that_one_(over_there)'],
              [
                ['です/-/is', 'Use それ for the pen near Mika.'],
                ['じゃないです/-/is_not', 'Say it isn’t that one.'],
              ],
              (x, w, f) => [
                f ? (w ? 'Not that one over there.' : 'Not that one.') : w ? 'That one over there.' : 'That one (by you).',
                f
                  ? 'ああ、/ああ/oh 私/わたし/mine の/-/of だったね！/だったね/it_was ごめん！/ごめん/sorry|Oh, that one was mine! Sorry!'
                  : w
                    ? 'えっ、/えっ/whoa あそこ/-/over_there にも/-/also ペン/ぺん/pen が/-/subject あるの！/あるの/there_is びっくり/-/surprising だよ！/だよ/really|Whoa, there’s a pen over there too! What a surprise!'
                    : 'はい、/はい/yes この/-/this ペン/ぺん/pen だね！/だね/got_it どうぞ。/どうぞ/here_you_go|Here, this pen! Go ahead.',
                f ? 'expectant' : w ? 'shocked' : 'happy',
                f
                  ? 'じゃないです cleared up whose pen it was.'
                  : w
                    ? 'あれ pointed across the café instead of the table in front of Mika.'
                    : 'それ pointed right to the pen near Mika.',
              ],
            ),
          'Claim the pen by Mika',
        ),
        chooseWord(
          () =>
            turn(
              '傘/かさ/umbrella は/-/as_for どこ？/-/where あそこ？/-/over_there|Where’s your umbrella? Over there?',
              'Point to the umbrella stand across the room',
              ['あそこ/-/over_there', 'ここ/-/right_here'],
              [
                ['です/-/is', 'Use あそこ for a spot far from both of you.'],
                ['じゃないです/-/is_not', 'Say it isn’t there.'],
              ],
              (x, w, f) => [
                f ? (w ? 'Not right here.' : 'Not over there.') : w ? 'Right here!' : 'Over there!',
                f
                  ? 'ああ、/ああ/oh かばん/-/bag の/-/of 中/なか/inside だね！/だね/got_it またね！/またね/see_ya|Oh, inside your bag then! See ya!'
                  : w
                    ? 'ああ、/ああ/oh かばん/-/bag の/-/of 中/なか/inside だね！/だね/got_it よかった、/よかった/good またね！/またね/see_ya|Oh, right inside your bag! Good — see ya!'
                    : 'うん、/うん/yep あの/-/that 傘/かさ/umbrella だね！/だね/got_it またね！/またね/see_ya|Yep, that umbrella over there! See ya!',
                'happy',
                f
                  ? 'じゃないです told Mika to look elsewhere.'
                  : w
                    ? 'ここ pointed right to your own bag.'
                    : 'あそこ confirmed the stand across the room.',
              ],
            ),
          'Point to the umbrella stand across the room',
        ),
      ]),
    ],
  ),

  // =========================================================================
  // n5-u6: の possession (Family photos)
  // =========================================================================
  'n5-u6': lesson(
    'Family photos',
    'Mika',
    'mika',
    'AのB · Aのです',
    [
      () =>
        turn(
          'わあ、/わあ/whoa いい/-/lovely 家族/かぞく/family の/-/of 写真！/しゃしん/photo あ、/あ/oh この/-/this 時計/とけい/watch は/-/as_for 誰/だれ/whose の？/-/is_it|Whoa, what a lovely family photo! Oh, whose watch is this?',
          'Say the watch belongs to your dad',
          ['父/ちち/my_father'],
          [
            [
              'のです/-/’s_(belongs_to)',
              'Add のです after a person to say “it’s theirs” without repeating the object.',
            ],
            [
              'です/-/is',
              'Without の, you’re saying the watch literally *is* your father!',
            ],
          ],
          (x, w, f) => [
            f ? 'It is my father.' : 'It’s my father’s.',
            f
              ? 'えっ、/えっ/whoa 時計/とけい/watch が/-/subject お父さん！/おとうさん/your_dad びっくり/-/shocked だよ！/だよ/I_am|Whoa, the watch IS your dad! What a shock!'
              : 'いいね！/いいね/nice お父さん、/おとうさん/your_dad かっこいい/-/cool 時計/とけい/watch だね！/だね/is|Nice! Your dad has such a cool watch!',
            f ? 'shocked' : 'happy',
            f
              ? 'Leaving out の turned “my father’s” into “is my father”!'
              : 'のです cleanly shows ownership — and notice you use humble 父 for your own dad while Mika says polite お父さん.',
          ],
        ),
      () =>
        turn(
          'あ、/あ/oh この/-/this 犬、/いぬ/dog かわいい！/かわいい/cute 家族/かぞく/family の/-/of ペット？/ぺっと/pet|Oh, this dog is adorable! Is it your family’s pet?',
          'Connect “our home” and “pet” with の',
          ['うち/-/our_home'],
          [
            [
              'のペットです/のぺっとです/’s_pet',
              'Use AのB to link two nouns: うちのペット = our family’s pet.',
            ],
            [
              'はペットです/はぺっとです/is_a_pet',
              'Using は instead of の says your house itself is a pet!',
            ],
          ],
          (x, w, f) => [
            f ? 'My house is a pet.' : 'It’s our family’s pet.',
            f
              ? 'あはは、/あはは/haha うち/-/your_house が/-/subject ペット！/ぺっと/a_pet おもしろいね！/おもしろいね/that’s_hilarious|Haha, your house is a pet! That’s hilarious!'
              : 'わあ、/わあ/whoa かわいい/-/cute 犬/いぬ/dog だね！/だね/isn’t_it うち/-/my_home にも/-/also ほしいな！/ほしいな/I_want_one|Whoa, what a cute dog! I want one at my house too!',
            f ? 'shocked' : 'happy',
            f
              ? 'は equated “house” and “pet” instead of linking them with の.'
              : 'の linked うち and ペット cleanly into “our family’s pet”.',
          ],
        ),
      () =>
        turn(
          'ご両親、/ごりょうしん/your_parents いい/-/nice 顔/かお/faces だね！/だね/have この/-/this 手紙/てがみ/letter は/-/as_for お母さん/おかあさん/your_mom の？/-/is_it|Your parents have such warm faces! Is this letter your mother’s?',
          'Say it’s your mother’s letter',
          ['母/はは/my_mother'],
          [
            [
              'の手紙です/のてがみです/’s_letter',
              'Use AのB to connect 母 (my mother) and 手紙 (letter).',
            ],
            [
              'は手紙です/はてがみです/is_a_letter',
              'Using は instead of の says your mother *is* a letter!',
            ],
          ],
          (x, w, f) => [
            f ? 'My mother is a letter.' : 'It’s my mother’s letter.',
            f
              ? 'ええっ、/ええっ/whoa お母さん/おかあさん/your_mom が/-/subject 手紙！/てがみ/a_letter それは/-/that 違うよ！/ちがうよ/can’t_be_right|Whoa, your mother IS a letter! That can’t be right!'
              : 'あたたかいね！/あたたかいね/how_warm お母さん/おかあさん/your_mom の/-/of 手紙、/てがみ/letter いいね！/いいね/lovely|How warm! A letter from your mom is so lovely!',
            f ? 'shocked' : 'happy',
            f
              ? 'は turned your mother into a piece of mail instead of the letter’s author.'
              : 'の linked 母 and 手紙 naturally — humble 母 for your own mom.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: 'AのB',
          slot: 'Noun + Noun',
          attach: 'A の B',
          feel: 'Links two nouns so the first describes or owns the second.',
          exampleStem: 'うち',
          exampleEnd: 'の',
          exampleAfter: 'ペットです',
          exampleEn: 'It’s our family’s pet.',
        },
        {
          label: 'Aのです',
          slot: 'Owner',
          attach: '+ のです',
          feel: 'Says “it’s someone’s” without repeating the object.',
          exampleStem: '父',
          exampleEnd: 'のです',
          exampleEn: 'It’s my father’s.',
        },
      ],
      moments: [
        {
          tag: 'WHOSE?',
          prompt: 'Mika: Whose watch is this?',
          stem: '父',
          end: 'のです',
          caption: 'Belongs to Dad',
        },
        {
          tag: 'LINKING',
          prompt: 'Mika: Is this dog your family’s pet?',
          stem: 'うち',
          end: 'の',
          after: 'ペットです',
          caption: 'Our family’s pet',
        },
      ],
    },
    [
      scenario('Mail at the front door', 'Ken', 'ken', 'Apartment entryway', 'transfer', [
        () =>
          turn(
            'あ、/あ/oh 手紙/てがみ/letter が/-/subject あるよ！/あるよ/is_here お兄さん/おにいさん/older_brother のか、/のか/or お姉さん/おねえさん/older_sister の？/-/is_it|Oh, there’s a letter here! Is it your older brother’s or your older sister’s?',
            'Say it’s your older sister’s',
            ['姉/あね/my_older_sister'],
            [
              ['のです/-/’s', 'Use のです to show the letter belongs to your older sister.'],
              ['です/-/is', 'Without の, you’re calling the letter itself your older sister!'],
            ],
            (x, w, f) => [
              f ? 'It is my older sister.' : 'It’s my older sister’s.',
              f
                ? 'えっ、/えっ/whoa 手紙/てがみ/letter が/-/subject お姉さん！/おねえさん/your_sister それは/-/that ちょっと/-/a_bit こわいよ！/こわいよ/spooky|Whoa, the letter IS your sister! That’s a bit spooky!'
                : 'お姉さん/おねえさん/your_sister のだね！/のだね/hers 兄弟、/きょうだい/siblings いいなあ！/いいなあ/sounds_nice|Your older sister’s! Having siblings sounds so nice!',
              f ? 'shocked' : 'happy',
              f
                ? 'Missing の turned the envelope into your sister.'
                : 'のです cleanly answered whose mail it is.',
            ],
          ),
        () =>
          turn(
            'じゃあ、/じゃあ/then この/-/this かばん/-/bag は/-/as_for お兄さん/おにいさん/older_brother の？/-/is_it|Then is this bag your older brother’s?',
            'Claim it as your own bag',
            ['自分/じぶん/myself'],
            [
              ['のかばんです/のかばんです/’s_bag', 'Use 自分のかばん to say “my own bag”.'],
              ['はかばんです/はかばんです/am_a_bag', 'Using は instead of の says *you* are a bag!'],
            ],
            (x, w, f) => [
              f ? 'I am a bag.' : 'It’s my own bag.',
              f
                ? 'えっ、/えっ/whoa 「自分」/じぶん/yourself が/-/subject かばん！/かばん/a_bag あはは、/あはは/haha おもしろいね！/おもしろいね/funny|Wait, “myself” IS a bag! Haha, funny!'
                : 'ああ、/ああ/oh れんさん/-/Ren の/-/of かばん/-/bag だね！/だね/got_it お兄さん/おにいさん/your_brother のじゃないね。/のじゃないね/not_his|Oh, your own bag! Not your brother’s.',
              f ? 'shocked' : 'happy',
              f
                ? 'は equated you with the bag instead of linking them with の.'
                : 'の linked 自分 and かばん into “my own bag”.',
            ],
          ),
      ]),
      scenario('A cat on the porch', 'Mika', 'mika', 'Sunny front porch', 'transfer', [
        () =>
          turn(
            'わあ、/わあ/whoa かわいい/-/cute 猫！/ねこ/cat 誰か/だれか/someone の/-/of ペット/ぺっと/pet かな？/かな/I_wonder お兄さん/おにいさん/older_brother の？/-/is_it|Whoa, cute cat! I wonder whose pet it is — your older brother’s?',
            'Say the cat is your younger sister’s',
            ['妹/いもうと/my_younger_sister'],
            [
              ['のです/-/’s', 'Use のです to say the cat belongs to your younger sister.'],
              ['です/-/is', 'Without の, you’re saying the cat *is* your younger sister!'],
            ],
            (x, w, f) => [
              f ? 'She is my younger sister.' : 'It’s my younger sister’s.',
              f
                ? 'ええっ、/ええっ/whoa 猫/ねこ/cat が/-/subject 妹！/いもうと/your_sister それは/-/that びっくり/-/surprise だよ！/だよ/what_a|Whoa, the cat IS your younger sister! What a surprise!'
                : 'へえ、/へえ/oh 妹さん/いもうとさん/your_sister の/-/of 猫/ねこ/cat だね！/だね/it_is かわいいね！/かわいいね/so_cute|Oh, it’s your younger sister’s cat! So cute!',
              f ? 'shocked' : 'happy',
              f
                ? 'Dropping の made the cat your literal sibling.'
                : 'のです clearly marked ownership.',
            ],
          ),
        () =>
          turn(
            'あ、/あ/oh この/-/this 本/ほん/book も/-/also 妹さん/いもうとさん/your_younger_sister の？/-/is_it|Oh, is this book your younger sister’s too?',
            'Say it’s your younger brother’s',
            ['弟/おとうと/my_younger_brother'],
            [
              ['のです/-/’s', 'Use のです to say it belongs to your younger brother.'],
              ['です/-/is', 'Without の, you’re saying the book *is* your younger brother!'],
            ],
            (x, w, f) => [
              f ? 'It is my younger brother.' : 'It’s my younger brother’s.',
              f
                ? 'えっ、/えっ/whoa 本/ほん/book が/-/subject 弟！/おとうと/your_brother あはは、/あはは/haha おもしろいね！/おもしろいね/too_funny|Wait, the book IS your younger brother! Haha, too funny!'
                : 'なるほど！/なるほど/I_see お兄さん/おにいさん/older_brother も/-/also 妹さん/いもうとさん/younger_sister も/-/also 弟さん/おとうとさん/younger_brother も、/も/also にぎやかな/-/lively 兄弟/きょうだい/siblings だね！/だね/what|I see! Older brother, younger sister, younger brother — what a lively bunch of siblings!',
              f ? 'shocked' : 'happy',
              f
                ? 'Without の, you called the book your brother.'
                : 'のです smoothly showed the book is your younger brother’s.',
            ],
          ),
      ]),
      scenario('At your grandparents’ house', 'Mika', 'mika', 'Grandparents’ living room', 'transfer', [
        () =>
          turn(
            'いい/-/lovely おうち/-/home ですね！/ですね/what_a この/-/this 時計/とけい/clock は/-/as_for おじいさん/-/your_grandfather のですか？/のですか/is_it|What a lovely home! Is this clock your grandfather’s?',
            'Confirm it’s your grandfather’s',
            ['おじいさん/-/my_grandfather'],
            [
              ['のです/-/’s', 'Use のです to confirm it belongs to your grandfather.'],
              ['です/-/is', 'Without の, you’re saying the clock *is* your grandfather!'],
            ],
            (x, w, f) => [
              f ? 'It is my grandfather.' : 'It’s my grandfather’s.',
              f
                ? 'えっ、/えっ/whoa 時計/とけい/clock が/-/subject おじいさん！/おじいさん/grandfather びっくり/-/startled しましたよ！/しましたよ/I_was|Whoa, the clock IS your grandfather! You startled me!'
                : 'わあ、/わあ/whoa いい/-/nice 時計/とけい/clock ですね！/ですね/isn’t_it おばあさん/-/your_grandmother の/-/of 写真/しゃしん/photo も/-/also きれい/-/lovely ですね！/ですね/is|Whoa, what a nice clock! Your grandmother’s photo is lovely too!',
              f ? 'shocked' : 'happy',
              f
                ? 'Dropping の turned the clock into your grandfather.'
                : 'のです clearly confirmed who owns the clock.',
            ],
          ),
        () =>
          turn(
            'あ、/あ/oh となり/-/next_to_it の/-/of 写真！/しゃしん/photo お兄さん/おにいさん/your_older_brother の/-/of 写真/しゃしん/photo ですか？/ですか/is_it|Oh, the photo next to it! Is it your older brother’s photo?',
            'Confirm it’s your older brother’s photo',
            ['兄/あに/my_older_brother'],
            [
              ['の写真です/のしゃしんです/’s_photo', 'Use AのB to say “my older brother’s photo”.'],
              ['は写真です/はしゃしんです/is_a_photo', 'Using は instead of の says your brother *is* a photo!'],
            ],
            (x, w, f) => [
              f ? 'My older brother is a photo.' : 'It’s my older brother’s photo.',
              f
                ? 'えっ、/えっ/whoa お兄さん/おにいさん/your_brother が/-/subject 写真！/しゃしん/a_photo あはは、/あはは/haha おもしろい/-/funny ですね！/ですね/that_is|Whoa, your older brother IS a photo! Haha, too funny!'
                : 'いいですね！/いいですね/so_nice 写真/しゃしん/photo の/-/of 子供たち/こどもたち/the_kids も/-/also みんな/-/all いい/-/great 顔/かお/smiles ですね！/ですね/have|So nice! All the kids in the photo have such great smiles too!',
              f ? 'shocked' : 'happy',
              f
                ? 'は equated your brother with a photograph.'
                : 'の cleanly linked 兄 and 写真.',
            ],
          ),
      ]),
      scenario('Dorm lounge lost items', 'Staff', 'clerk', 'Dormitory lounge', 'recall', [
        () =>
          turn(
            'すみません！/すみません/excuse_me ここ/-/here に/-/at 誰か/だれか/someone の/-/of ノート/のーと/notebook が/-/subject あります。/あります/is お友達/おともだち/your_friend のですか？/のですか/is_it|Excuse me! Someone’s notebook is here. Is it your friend’s?',
            'Claim the notebook as yours',
            ['自分/じぶん/myself'],
            [
              ['のです/-/’s_(mine)', 'Use 自分のです to say “it’s my own”.'],
              ['です/-/am', 'Without の, you’re saying the notebook *is* you!'],
            ],
            (x, w, f) => [
              f ? 'It is me.' : 'It’s mine.',
              f
                ? 'えっ、/えっ/whoa ノート/のーと/notebook が/-/subject 「自分」！/じぶん/yourself あはは、/あはは/haha どうぞ！/どうぞ/here_you_go|Wait, the notebook IS “myself”! Haha, here you go!'
                : 'あ、/あ/oh よかった！/よかった/good どうぞ！/どうぞ/here_you_go|Oh, good! Here you go!',
              f ? 'shocked' : 'happy',
              f
                ? 'Dropping の made you sound like you *were* the notebook.'
                : '自分のです cleanly claimed your own notebook.',
            ],
          ),
        () =>
          turn(
            'あ、/あ/oh この/-/this 犬/いぬ/dog と/-/and 猫/ねこ/cat の/-/of 傘/かさ/umbrella も、/も/also どなた/-/whose のですか？/のですか/is_it|Oh, this umbrella with dogs and cats — whose is it?',
            'Say it belongs to all of you',
            ['私たち/わたしたち/us'],
            [
              ['のです/-/’s_(ours)', 'Use 私たちのです to say “it’s ours”.'],
              ['です/-/are', 'Without の, you’re saying the umbrella *is* all of you!'],
            ],
            (x, w, f) => [
              f ? 'It is us.' : 'It’s ours.',
              f
                ? 'えっ、/えっ/whoa 傘/かさ/umbrella が/-/subject 皆さん！/みなさん/all_of_you びっくり/-/startled しましたよ！/しましたよ/I_was|Whoa, the umbrella IS you all! That gave me a start!'
                : 'はい、/はい/yes どうぞ！/どうぞ/here_you_go かわいい/-/cute 犬/いぬ/dogs と/-/and 猫/ねこ/cats ですね！/ですね/aren’t_they|Yes, here you go! Such cute dogs and cats!',
              f ? 'shocked' : 'happy',
              f
                ? 'Dropping の turned the whole group into an umbrella.'
                : '私たちのです claimed the shared umbrella cleanly.',
            ],
          ),
      ]),
    ],
  ),

  // =========================================================================
  // n5-u7: も / と / や (Packing for the week)
  // =========================================================================
  'n5-u7': lesson(
    'Packing for the week',
    'Ken',
    'ken',
    '〜も · 〜と〜 · 〜や〜',
    [
      () =>
        turn(
          'わあ、/わあ/whoa 大きい/おおきい/big 荷物/にもつ/luggage だね！/だね/what_a 中/なか/inside に/-/in 何/なに/what が/-/subject あるの？/あるの/is_there|Whoa, big suitcase! What’s inside?',
          'Name sample items vs. an exhaustive list',
          ['服/ふく/clothes'],
          [
            [
              'や靴などです/やくつなどです/and_shoes_and_so_on',
              'Use や…など to give examples when there are other things in the bag too.',
            ],
            [
              'と靴です/とくつです/and_shoes_(complete_list)',
              'と lists everything exhaustively — sounding like you ONLY packed clothes and shoes.',
            ],
          ],
          (x, w, f) => [
            f ? 'Clothes and shoes (that’s all).' : 'Clothes, shoes, and things like that.',
            f
              ? 'えっ、/えっ/whoa それだけ！/-/just_those ハンカチ/はんかち/handkerchief や/-/and 帽子/ぼうし/hat も/-/also いるよ！/いるよ/you’ll_need|Whoa, just those two! You’ll need a handkerchief and a hat too!'
              : 'なるほど、/なるほど/got_it 色々/いろいろ/various_things あるね！/あるね/you_have ばっちり/-/all_set だよ！/だよ/it_is|Got it, you’ve got all sorts of things! All set!',
            f ? 'shocked' : 'happy',
            f
              ? 'と made the list sound completely exhaustive, so Ken worried you forgot essentials.'
              : 'や…など naturally signaled an open list with more items inside.',
          ],
        ),
      (h) =>
        turn(
          (h[0].f === 0
            ? '帽子/ぼうし/hat と/-/and ハンカチ/はんかち/handkerchief は/-/as_for もう/-/already あるね。/あるね/you_have カメラ/かめら/camera は/-/as_for どう？/どう/how_about|You’ve already got a hat and a handkerchief. What about a camera?'
            : 'じゃあ、/じゃあ/then 帽子/ぼうし/hat と/-/and ハンカチ/はんかち/handkerchief も/-/also 入れるね！/いれるね/we’ll_pack カメラ/かめら/camera は/-/as_for どう？/どう/how_about|Then let’s pack a hat and handkerchief too! What about a camera?'),
          'Add the camera with も or say you don’t have one',
          ['カメラ/かめら/a_camera'],
          [
            [
              'もあります/もあります/also_have',
              'Use も (“also / too”) to add one more item to what you packed.',
            ],
            [
              'はありません/はありません/don’t_have',
              'Use はありません to say you didn’t pack a camera.',
            ],
          ],
          (x, w, f) => [
            f ? 'I don’t have a camera.' : 'I have a camera too.',
            f
              ? 'ああ、/ああ/oh 電話/でんわ/phone の/-/of カメラ/かめら/camera が/-/subject あるね！/あるね/there_is|Oh, you’ve got your phone’s camera!'
              : 'いいね！/いいね/nice きれいな/-/pretty 写真/しゃしん/photos が/-/subject たのしみ/-/exciting だよ！/だよ/is|Nice! I can’t wait for the great photos!',
            f ? 'expectant' : 'happy',
            f
              ? 'はありません ruled out a separate camera, so Ken thought of your phone.'
              : 'も smoothly added the camera to your packed list.',
          ],
        ),
      () =>
        turn(
          'あ、/あ/oh 辞書/じしょ/dictionary と/-/and 地図、/ちず/map どっち/-/which を/-/object 荷物/にもつ/luggage に/-/in 入れる？/いれる/will_you_pack|Oh, between a dictionary and a map, which one are you putting in your luggage?',
          'Choose an exact pair (と) or an open list (や)',
          ['辞書/じしょ/a_dictionary'],
          [
            [
              'と地図です/とちずです/and_a_map_(both)',
              'Use と to name both exact items you’re packing.',
            ],
            [
              'や地図です/やちずです/and_a_map_(among_others)',
              'Use や when you’re packing those plus other study tools too.',
            ],
          ],
          (x, w, f) => [
            f ? 'A dictionary, a map, and stuff like that.' : 'Both a dictionary and a map.',
            f
              ? 'ほかにも/-/besides_those 色々/いろいろ/various_things だね！/だね/right ノート/のーと/notebook や/-/and 紙/かみ/paper も/-/also べんり/-/handy だよ！/だよ/you_know|And various other things too! A notebook and paper are handy too!'
              : 'ふたつとも/-/both_of_them だね！/だね/got_it それで/-/with_that ばっちり/-/all_set だよ！/だよ/it_is|Both of them! Then you’re completely set!',
            'happy',
            f
              ? 'や signaled you’re bringing extra study supplies beyond those two.'
              : 'と cleanly confirmed you’re taking both exact items.',
          ],
        ),
    ],
    {
      forms: [
        {
          label: '〜や〜など',
          slot: 'Open list',
          attach: 'A や B など',
          feel: 'Gives sample items when there are more things in the group.',
          exampleStem: '服',
          exampleEnd: 'や靴などです',
          exampleEn: 'Clothes, shoes, and things like that.',
        },
        {
          label: '〜も',
          slot: 'Adding one more',
          attach: '+ も',
          feel: 'Means “also / too”, adding an item to what’s already mentioned.',
          exampleStem: 'カメラ',
          exampleEnd: 'もあります',
          exampleEn: 'I have a camera too.',
        },
      ],
      moments: [
        {
          tag: 'OPEN LIST',
          prompt: 'Ken: What’s inside your suitcase?',
          stem: '服',
          end: 'や靴などです',
          caption: 'Examples (more inside)',
        },
        {
          tag: 'ALSO',
          prompt: 'Ken: What about a camera?',
          stem: 'カメラ',
          end: 'もあります',
          caption: 'Adding one more',
        },
      ],
    },
    [
      scenario('At the clothing shop', 'Clerk', 'clerk', 'Neighborhood boutique', 'transfer', [
        () =>
          turn(
            'いらっしゃいませ！/いらっしゃいませ/welcome 今日/きょう/today の/-/of お買い物/おかいもの/shopping ですね。/ですね/is 何/なに/what が/-/subject いいですか？/いいですか/would_you_like|Welcome! Out shopping today? What are you looking for?',
            'Give an exact pair (と) or a browsing list (や)',
            ['洋服/ようふく/Western-style_clothes'],
            [
              [
                'とボタンです/とぼたんです/and_buttons_(exact_two)',
                'Use と when those are the exact two things you came for.',
              ],
              [
                'やボタンなどです/やぼたんなどです/and_buttons_and_so_on',
                'Use や…など when you’re browsing for a few different items.',
              ],
            ],
            (x, w, f) => [
              f ? 'Western-style clothes, buttons, and things like that.' : 'Western-style clothes and buttons.',
              f
                ? '色々/いろいろ/all_kinds ありますよ！/ありますよ/we_have 帽子/ぼうし/hats や/-/and ハンカチ/はんかち/handkerchiefs も/-/also きれいです。/きれいです/are_lovely|We have all kinds of things! Our hats and handkerchiefs are lovely too.'
                : 'はい、/はい/yes 洋服/ようふく/clothes と/-/and ボタン/ぼたん/buttons ですね！/ですね/got_it こちらへ/-/this_way どうぞ。/どうぞ/please|Yes, clothes and buttons! Right this way, please.',
              'happy',
              f
                ? 'や…など invited the clerk to suggest other items around the shop.'
                : 'と sent you straight to the exact two items you needed.',
            ],
          ),
        (h) =>
          turn(
            h[0].f === 0
              ? 'はい、/はい/okay 洋服/ようふく/clothes と/-/and ボタン/ぼたん/buttons ですね！/ですね/got_it ハンカチ/はんかち/handkerchief は/-/as_for どうですか？/どうですか/how_about|Okay, Western-style clothes and buttons! What about a handkerchief?'
              : 'はい、/はい/okay 洋服/ようふく/clothes や/-/and 帽子/ぼうし/hat ですね！/ですね/got_it ハンカチ/はんかち/handkerchief は/-/as_for どうですか？/どうですか/how_about|Okay, clothes and a hat! What about a handkerchief?',
            'Add a handkerchief with も (or switch to “only”)',
            ['ハンカチ/はんかち/a_handkerchief'],
            [
              [
                'もお願いします/もおねがいします/too,_please',
                'Use も (“also”) to add a handkerchief to your order.',
              ],
              [
                'だけお願いします/だけおねがいします/only,_please',
                'だけ means “only” — dropping the rest of your order!',
              ],
            ],
            (x, w, f) => [
              f ? 'Just the handkerchief, please.' : 'A handkerchief too, please.',
              f
                ? h[0].f === 0
                  ? 'あ、/あ/oh 洋服/ようふく/clothes と/-/and ボタン/ぼたん/buttons は/-/as_for なし/-/none ですね！/ですね/understood わかりました、/わかりました/got_it ハンカチ/はんかち/handkerchief だけ/-/only ですね。/ですね/right|Oh, no clothes or buttons then! Got it, just the handkerchief.'
                  : 'あ、/あ/oh ほか/-/the_rest は/-/as_for なし/-/none ですね！/ですね/understood わかりました、/わかりました/got_it ハンカチ/はんかち/handkerchief だけ/-/only ですね。/ですね/right|Oh, none of the rest then! Got it, just the handkerchief.'
                : 'はい、/はい/yes わかりました！/わかりました/got_it ありがとうございます！/ありがとうございます/thank_you|Yes, got it! Thank you very much!',
              f ? 'shocked' : 'happy',
              f
                ? 'だけ canceled the rest of your basket and left only the handkerchief.'
                : 'も added the handkerchief cleanly to everything else.',
            ],
          ),
      ]),
      scenario('New apartment visit', 'Mika', 'mika', 'Your living room', 'transfer', [
        () =>
          turn(
            '新しい/あたらしい/new へや、/へや/room ひろいね！/ひろいね/spacious テレビ/てれび/TV と/-/and ラジオ、/らじお/radio どっち/-/which が/-/subject あるの？/あるの/do_you_have|Your new room is spacious! Between a TV and a radio, which do you have?',
            'Tell Mika what you have in the room',
            ['テレビ/てれび/a_TV'],
            [
              [
                'とラジオがあります/とらじおがあります/and_a_radio',
                'Use と to say you have both the TV and the radio.',
              ],
              [
                'やラジオなどがあります/やらじおなどがあります/and_a_radio_and_so_on',
                'Use や…など to say you have a TV, a radio, and more besides.',
              ],
            ],
            (x, w, f) => [
              f ? 'I have a TV, a radio, and things like that.' : 'I have a TV and a radio.',
              f
                ? 'すごい、/すごい/awesome 色々/いろいろ/all_sorts あるね！/あるね/you_have 電話/でんわ/phone も/-/also べんり/-/handy だね。/だね/is|Awesome, you’ve got all sorts of things! The phone is handy too.'
                : 'わあ、/わあ/whoa ふたつとも/-/both あるね！/あるね/you_have 電話/でんわ/phone も/-/also ここ/-/here だね。/だね/is|Whoa, you have both! And the phone is right here too.',
              'happy',
              f
                ? 'や…など showed you’ve already set up plenty of appliances.'
                : 'と confirmed you have both of the exact two items Mika asked about.',
            ],
          ),
        () =>
          turn(
            'あ、/あ/oh テーブル/てーぶる/table の/-/of 上/うえ/top に/-/on 新聞/しんぶん/newspaper が/-/subject あるね！/あるね/there_is 雑誌/ざっし/magazines も/-/also ある？/ある/do_you_have|Oh, there’s a newspaper on the table! Do you have magazines too?',
            'Add magazines with も or say you don’t have any',
            ['雑誌/ざっし/magazines'],
            [
              ['もあります/もあります/also_have', 'Use も (“also”) to add magazines to the newspaper.'],
              ['はありません/はありません/don’t_have', 'Use はありません to say there are no magazines.'],
            ],
            (x, w, f) => [
              f ? 'I don’t have magazines.' : 'I have magazines too.',
              f
                ? 'そうか！/そうか/I_see また/-/again こんど、/こんど/next_time 私/わたし/my の/-/of 雑誌/ざっし/magazines を/-/object かすね！/かすね/I’ll_lend|I see! Next time I’ll lend you my magazines!'
                : 'わあ、/わあ/whoa いいね！/いいね/nice また/-/again 来るね！/くるね/I’ll_come|Whoa, nice! I’ll come by again!',
              f ? 'expectant' : 'happy',
              f
                ? 'はありません let Mika offer to share her own magazines.'
                : 'も confirmed you have magazines alongside the newspaper.',
            ],
          ),
      ]),
      scenario('Organizing the bookshelf', 'Ken', 'ken', 'Study corner', 'transfer', [
        () =>
          turn(
            '大きい/おおきい/big 本棚/ほんだな/bookshelf だね！/だね/what_a ここ/-/here に/-/in 何/なに/what を/-/object 入れる？/いれる/will_you_put|Big bookshelf! What are you putting in here?',
            'Give a sample list (や) vs. an exact two-item list (と)',
            ['辞書/じしょ/dictionaries'],
            [
              [
                'や雑誌などです/やざっしなどです/and_magazines_and_so_on',
                'Use や…など for a sample list of what goes on the shelves.',
              ],
              [
                'と雑誌です/とざっしです/and_magazines_(only)',
                'と sounds like the huge bookshelf will hold ONLY dictionaries and magazines.',
              ],
            ],
            (x, w, f) => [
              f ? 'Dictionaries and magazines (just those).' : 'Dictionaries, magazines, and stuff like that.',
              f
                ? 'おお、/おお/oh すっきり！/-/so_neat まだ/-/still たくさん/-/plenty 入るね。/はいるね/will_fit|Oh, super neat! Plenty more will still fit.'
                : 'なるほど！/なるほど/got_it 本/ほん/books や/-/and ノート/のーと/notebooks も/-/also 色々/いろいろ/various_things 入るね。/はいるね/will_fit|Got it! Books and notebooks and all sorts of things will fit too.',
              f ? 'expectant' : 'happy',
              f
                ? 'と sounded ultra-minimalist — only those two categories.'
                : 'や…など naturally described filling a big bookshelf with a mix of items.',
            ],
          ),
        () =>
          turn(
            'あ、/あ/oh 本棚/ほんだな/bookshelf の/-/of 紙/かみ/paper に/-/on 名前/なまえ/labels を/-/object かくの？/かくの/will_you_write テープ/てーぷ/tape も/-/also ある？/ある/do_you_have|Oh, are you writing labels on paper for the bookshelf? Do you have tape too?',
            'Confirm with も or say you need tape',
            ['テープ/てーぷ/tape'],
            [
              ['もあります/もあります/also_have', 'Use も to add tape to the paper you already have.'],
              ['はありません/はありません/don’t_have', 'Use はありません to say you don’t have tape.'],
            ],
            (x, w, f) => [
              f ? 'I don’t have tape.' : 'I have tape too.',
              f
                ? '大丈夫！/だいじょうぶ/no_problem こっち/-/over_here に/-/at テープ/てーぷ/tape が/-/subject あるよ。/あるよ/I_have どうぞ！/どうぞ/here_you_go|No problem! I’ve got tape right here. Here you go!'
                : 'よかった！/よかった/great 紙/かみ/paper と/-/and テープ/てーぷ/tape で/-/with ばっちり/-/all_set だね！/だね/you_are|Great! With paper and tape, you’re all set!',
              'happy',
              f
                ? 'はありません prompted Ken to lend you his roll of tape.'
                : 'も confirmed you have both supplies ready.',
            ],
          ),
      ]),
      scenario('Day-trip bag check', 'Guide', 'editor', 'Hotel lobby', 'recall', [
        () =>
          turn(
            'おはようございます！/おはようございます/good_morning いい/-/nice 天気/てんき/weather ですね。/ですね/isn’t_it その/-/that 荷物/にもつ/bag の/-/of 中/なか/inside に/-/in 何/なに/what が/-/subject ありますか？/ありますか/is_there|Good morning! Lovely weather. What do you have inside that bag?',
            'Name examples (や) or an exact pair (と)',
            ['地図/ちず/a_map'],
            [
              [
                'やカメラなどです/やかめらなどです/and_a_camera_and_so_on',
                'Use や…など to give a sample list of your day-trip essentials.',
              ],
              [
                'とカメラです/とかめらです/and_a_camera_(only)',
                'と lists only those two exact items.',
              ],
            ],
            (x, w, f) => [
              f ? 'A map and a camera.' : 'A map, a camera, and things like that.',
              f
                ? 'かるい/-/light 荷物/にもつ/bag ですね！/ですね/is たのしみ/-/exciting ですね！/ですね/is|Nice and light! How exciting!'
                : 'いいですね！/いいですね/great 旅行/りょこう/trip の/-/of 荷物、/にもつ/bag ばっちり/-/all_set です！/です/is|Great! Your trip bag is all set!',
              'happy',
              f
                ? 'と told the guide you’re traveling super light with just those two.'
                : 'や…など naturally gave a quick overview of a full daypack.',
            ],
          ),
        () =>
          turn(
            '帽子/ぼうし/hat も/-/also ありますね。/ありますね/you_have 電話/でんわ/phone も/-/also ありますか？/ありますか/do_you_have|You have a hat too. Do you have your phone as well?',
            'Confirm with も or let the guide know',
            ['電話/でんわ/my_phone'],
            [
              ['もあります/もあります/also_have', 'Use も (“also”) to confirm you brought your phone too.'],
              ['はありません/はありません/don’t_have', 'Use はありません to say you didn’t bring a phone.'],
            ],
            (x, w, f) => [
              f ? 'I don’t have a phone.' : 'I have my phone too.',
              f
                ? 'わかりました！/わかりました/understood では、/では/then ホテル/ほてる/hotel の/-/of 地図/ちず/map と/-/and 紙/かみ/paper を/-/object どうぞ。/どうぞ/here_you_go また/-/again あとで！/あとで/later|Understood! Then here’s a hotel map and info sheet. See you in a bit!'
                : 'はい、/はい/yes ばっちり/-/all_set ですね！/ですね/you_are では、/では/then また/-/again あとで！/あとで/later|All set then! See you in a bit!',
              f ? 'expectant' : 'happy',
              f
                ? 'はありません let the guide hand you a paper hotel map and info sheet.'
                : 'も finished the packing check smoothly.',
            ],
          ),
      ]),
    ],
  ),
};
