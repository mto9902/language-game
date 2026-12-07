// Shared lesson authoring helpers, unit builder, and Modified Hepburn romaji.

export const chunk = (spec) => {
  const [jp, reading, en] = spec.split('/');
  return { jp, reading: reading === '-' ? jp : reading, en: en?.replaceAll('_', ' ') };
};

export function line(spec, mood = 'expectant') {
  const [parts, en] = spec.split('|');
  const tokens = parts.trim().split(/\s+/).map(chunk);
  return { tokens, jp: tokens.map((t) => t.jp).join(''), en, mood };
}

export function turn(incoming, goal, words, forms, reply, character) {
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

export function chooseWord(makeTurn, prompt, form = 0) {
  return (history) => ({ ...makeTurn(history), replyFocus: { prompt, form } });
}

export const scenario = (title, who, character, setting, mode, turns) => ({
  title,
  who,
  character,
  setting,
  mode,
  turns,
});

export const lesson = (title, who, character, focus, turns, warmup, followups = []) => ({
  title,
  who,
  character,
  focus,
  turns,
  warmup,
  scenarios: [scenario(title, who, character, '', 'guided', turns), ...followups],
});

export function makeUnit(id, level, title, summary, grammarRowDetail, vocabList) {
  return {
    id,
    level,
    title,
    summary,
    grammarRowDetail,
    teachVocab: {
      vocabItems: vocabList.map(([c, reading, gloss]) => ({ chunk: c, reading, gloss })),
    },
  };
}

// Handwritten overrides preserve particle pronunciation and natural word boundaries.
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
  なまびーる: 'nama bīru',
  がいまきれていて: 'ga ima kirete ite',
  びんびーる: 'bin bīru',
  か: 'ka',
  うーろんちゃ: 'ūroncha',
  ならあります: 'nara arimasu',
  かしこまりました: 'kashikomarimashita',
  をおもちしますね: 'o omochi shimasu ne',
  ひつようなものは: 'hitsuyō na mono wa',
  ありますか: 'arimasu ka',
  とりざら: 'torizara',
  おひや: 'ohiya',
  おもちします: 'omochi shimasu',
  たんじょうび: 'tanjōbi',
  おめでとう: 'omedetō',
  らーめん: 'rāmen',
  すし: 'sushi',
  にする: 'ni suru',
  えっ: 'e',
  たんじょうびなのに: 'tanjōbi na noni',
  それでいいの: 'sore de ii no',
  うまいみせ: 'umai mise',
  よやくするよ: 'yoyaku suru yo',
  おみせに: 'omise ni',
  ついたよ: 'tsuita yo',
  さきに: 'saki ni',
  てんいんさん: 'ten’insan',
  にたのむ: 'ni tanomu',
  けんばいきは: 'kenbaiki wa',
  げんきんだけ: 'genkin dake',
  なんです: 'nan desu',
  ひゃくえん: 'hyaku en',
  りょうがえ: 'ryōgae',
  できますよ: 'dekimasu yo',
  しょっけんを: 'shokken o',
  かみえぷろん: 'kami epuron',
  りょうしゅうしょ: 'ryōshūsho',
  おべんとう: 'obentō',
  おちゃで: 'ocha de',
  はっぴゃくえん: 'happyaku en',
  だいじょうぶ: 'daijōbu',
  じゃあ: 'jaa',
  おれが: 'ore ga',
  かすよ: 'kasu yo',
  れじに: 'reji ni',
  いこう: 'ikō',
  てんいんさんが: 'ten’insan ga',
  おはしと: 'ohashi to',
  どうするって: 'dō suru tte',
  きいてるよ: 'kiiteru yo',
  おはし: 'ohashi',
  りょうかい: 'ryōkai',
  てんいんさんに: 'ten’insan ni',
  つたえるね: 'tsutaeru ne',
  こんにちは: 'konnichiwa',
  こんばんは: 'konbanwa',
  いう: 'iu',
  とおい: 'tōi',
  とおく: 'tōku',
  おおい: 'ōi',
  おおぜい: 'ōzei',
  とおり: 'tōri',
  とおる: 'tōru',
  こおり: 'kōri',
  とおか: 'tōka',
  とお: 'tō',
  はつか: 'hatsuka',
};

const HEPBURN_DIGRAPHS = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho', しぇ: 'she',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', ちぇ: 'che',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  じゃ: 'ja', じゅ: 'ju', じょ: 'jo', じぇ: 'je',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo',
  てぃ: 'ti', でぃ: 'di', とぅ: 'tu', どぅ: 'du',
  うぃ: 'wi', うぇ: 'we', うぉ: 'wo',
  ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo',
  つぁ: 'tsa', つぃ: 'tsi', つぇ: 'tse', つぉ: 'tso',
};

const HEPBURN_SINGLE = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', ゐ: 'wi', ゑ: 'we', を: 'o', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ペ: 'pe', ぺ: 'pe', ぽ: 'po',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゔ: 'vu',
};

const MACRON = { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' };

function kanaToHepburn(raw) {
  const hira = String(raw ?? '')
    .normalize('NFKC')
    .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  let out = '';
  for (let i = 0; i < hira.length; i++) {
    const ch = hira[i];
    const pair = hira.slice(i, i + 2);
    if (ch === 'ー') {
      const last = out.slice(-1);
      if (MACRON[last]) out = out.slice(0, -1) + MACRON[last];
      continue;
    }
    if (ch === 'っ') {
      const nextPair = hira.slice(i + 1, i + 3);
      const nextSound = HEPBURN_DIGRAPHS[nextPair] || HEPBURN_SINGLE[hira[i + 1]] || '';
      if (nextSound.startsWith('ch')) out += 't';
      else if (nextSound && /^[a-z]/.test(nextSound)) out += nextSound[0];
      continue;
    }
    if (HEPBURN_DIGRAPHS[pair]) {
      out += HEPBURN_DIGRAPHS[pair];
      i++;
      continue;
    }
    if (ch === 'ん') {
      const nextPair = hira.slice(i + 1, i + 3);
      const nextSound = HEPBURN_DIGRAPHS[nextPair] || HEPBURN_SINGLE[hira[i + 1]] || '';
      out += /^[aiueoy]/.test(nextSound) ? 'n’' : 'n';
      continue;
    }
    out += HEPBURN_SINGLE[ch] ?? ch;
  }
  return out
    .replace(/ou/g, 'ō')
    .replace(/uu/g, 'ū')
    .replace(/[。、？！…「」]/g, '');
}

export function getRomaji(reading, jp = '') {
  const cleanJp = String(jp ?? '').replace(/[。、？！…「」]/g, '');
  if (cleanJp === 'は') return 'wa';
  if (cleanJp === 'へ') return 'e';
  if (cleanJp === 'を') return 'o';
  if (cleanJp === '歯' && reading === 'は') return 'ha';
  if (ROMAJI[reading]) return ROMAJI[reading];
  const converted = kanaToHepburn(reading);
  if (cleanJp.endsWith('は') && converted.endsWith('ha') && cleanJp.length > 1) {
    return converted.slice(0, -2) + ' wa';
  }
  return converted;
}
