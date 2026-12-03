// Inline Tap-Any-Word Japanese Lexicon & Longest-Match Segmenter
// Enables 1-tap lookup inside every chat bubble without leaving flow.

export const LEXICON = {
  // N4 〜ている vs 〜てある & everyday chat words
  駅: { r: 'えき', m: 'train station', n: 'N5 noun' },
  着いた: { r: 'ついた', m: 'arrived', n: '着く (intransitive) past' },
  人気: { r: 'にんき', m: 'popular', n: '人気の + noun' },
  イタリアン: { r: 'いたりあん', m: 'Italian restaurant', n: 'casual loanword' },
  すぐ: { r: 'すぐ', m: 'right away / immediately', n: 'adverb' },
  入れる: { r: 'はいれる', m: 'can get in / enter', n: '入る potential form' },
  席: { r: 'せき', m: 'seat / table', n: 'N4 noun' },
  空いていた: { r: 'あいていた', m: 'happened to be open', n: '空く (intransitive) + ていた: pure state/luck' },
  空いてた: { r: 'あいてた', m: 'happened to be open', n: 'casual contraction of 空いていた' },
  予約してある: { r: 'よやくしてある', m: 'already booked (on purpose)', n: '予約する (transitive) + てある: arranged ahead' },
  予約してあった: { r: 'よやくしてあった', m: 'had been booked ahead', n: 'past of 予約してある' },
  予約してなかった: { r: 'よやくしてなかった', m: "hadn't booked?!", n: 'casual negative past of 予約していなかった' },
  予約しておく: { r: 'よやくしておく', m: 'book now for later', n: '〜ておく: action done in preparation' },
  たまたま: { r: 'たまたま', m: 'by chance / purely by luck', n: 'N3 adverb' },
  ちゃんと: { r: 'ちゃんと', m: 'properly / reliably', n: 'reassuring conversational adverb' },
  窓: { r: 'まど', m: 'window', n: 'N5 noun' },
  開いていた: { r: 'あいていた', m: 'was open (natural state)', n: '開く (intransitive) + ていた' },
  開けてあった: { r: 'あけてあった', m: 'had been opened on purpose', n: '開ける (transitive) + てあった' },
  鍵: { r: 'かぎ', m: 'lock / key', n: 'N5 noun' },
  閉めてある: { r: 'しめてある', m: 'is locked/shut intentionally', n: '閉める (transitive) + てある' },
  閉まっていた: { r: 'しまっていた', m: 'was shut/closed', n: '閉まる (intransitive) + ていた' },
  冷やしてある: { r: 'ひやしてある', m: 'chilled ahead of time (for us)', n: '冷やす (transitive) + てある' },
  冷えていた: { r: 'ひえていた', m: 'happened to be cold', n: '冷える (intransitive) + ていた' },
  ビール: { r: 'びーる', m: 'beer', n: 'noun' },
  冷蔵庫: { r: 'れいぞうこ', m: 'refrigerator', n: 'N5 noun' },
  メモ: { r: 'めも', m: 'note / memo', n: 'noun' },
  書いてある: { r: 'かいてある', m: 'is written down (for someone to read)', n: '書く + てある' },
  パスワード: { r: 'ぱすわーど', m: 'password', n: 'noun' },
  裏: { r: 'うら', m: 'back side', n: 'N4 noun' },
  貼ってある: { r: 'はってある', m: 'is taped/posted up intentionally', n: '貼る + てある' },
  資料: { r: 'しりょう', m: 'handouts / meeting materials', n: 'N3 workplace noun' },
  並べてある: { r: 'ならべてある', m: 'laid out neatly in advance', n: '並べる (transitive) + てある' },
  会議室: { r: 'かいぎしつ', m: 'meeting room', n: 'N4 noun' },
  机: { r: 'つくえ', m: 'desk / table', n: 'N5 noun' },
  買っておく: { r: 'かっておく', m: 'go buy now in advance', n: '買う + ておく' },
  買ってある: { r: 'かってある', m: 'already bought and ready', n: '買う + てある' },
  チケット: { r: 'ちけっと', m: 'tickets', n: 'noun' },
  エアコン: { r: 'えあこん', m: 'air conditioner', n: 'noun' },
  つけてある: { r: 'つけてある', m: 'turned on ahead of time (so room is comfy)', n: 'つける (transitive) + てある' },
  ついていた: { r: 'ついていた', m: 'was left on (maybe by mistake!)', n: 'つく (intransitive) + ていた' },

  // N5 ください vs でいい & Register pack
  水: { r: 'みず', m: 'water', n: 'N5 noun' },
  ください: { r: 'ください', m: 'please give me', n: 'polite direct request' },
  水でいい: { r: 'みずでいい', m: 'water will do (settling)', n: '〜でいい implies settling for second-best' },
  水がいい: { r: 'みずがいい', m: "I'd love water (active preference)", n: '〜がいい marks positive choice' },
  コーヒー: { r: 'こーひー', m: 'coffee', n: 'noun' },
  紅茶: { r: 'こうちゃ', m: 'black tea', n: 'N5 noun' },
  おすすめ: { r: 'おすすめ', m: 'recommendation / house specialty', n: 'noun' },
  会計: { r: 'かいけい', m: 'the bill / checkout', n: 'お会計をお願いします = check please' },
  現金: { r: 'げんきん', m: 'cash', n: '現 (actual) + 金 (money)' },
  袋: { r: 'ふくろ', m: 'shopping bag', n: 'レジ袋 = plastic store bag' },
  レシート: { r: 'れしーと', m: 'receipt', n: 'store receipt' },
  お釣り: { r: 'おつり', m: 'change (money returned)', n: 'お釣りが多い/少ない' },
  足りる: { r: 'たりる', m: 'to be enough', n: 'N4/N5 verb' },
  足りない: { r: 'たりない', m: 'not enough / short by...', n: 'negative of 足りる' },
  百円: { r: 'ひゃくえん', m: '100 yen', n: 'currency' },

  // N4 〜てしまう
  ケーキ: { r: 'けーき', m: 'cake', n: 'noun' },
  食べちゃった: { r: 'たべちゃった', m: 'ate it all up (oops!)', n: '食べてしまった casual contraction' },
  食べた: { r: 'たべた', m: 'ate (neutral fact)', n: 'plain past — zero apology/regret nuance' },
  終電: { r: 'しゅうでん', m: 'last train of the night', n: '終 (end) + 電 (train)' },
  逃しちゃった: { r: 'のがしちゃった', m: 'ended up missing it (regret)', n: '逃してしまった contraction' },
  忘れちゃった: { r: 'わすれちゃった', m: 'accidentally forgot!', n: '忘れてしまった contraction' },
  財布: { r: 'さいふ', m: 'wallet', n: 'N5 noun' },

  // N3 Running Late Pack & 〜わけじゃない / 〜わけだ
  寝坊: { r: 'ねぼう', m: 'oversleeping', n: '寝 (sleep) + 坊 (boy/person); takes する' },
  寝坊した: { r: 'ねぼうした', m: 'overslept', n: 'past of 寝坊する' },
  渋滞: { r: 'じゅうたい', m: 'traffic jam', n: '渋滞に巻き込まれる = caught in traffic' },
  遅刻: { r: 'ちこく', m: 'being late (to work/school/appointment)', n: '遅 (late) + 刻 (time); takes する' },
  言い訳: { r: 'いいわけ', m: 'excuse', n: '言い訳をする = make excuses' },
  ごまかす: { r: 'ごまかす', m: 'smooth over / dodge / fudge the truth', n: '笑ってごまかす = laugh it off to dodge' },
  ごまかさないで: { r: 'ごまかさないで', m: "don't dodge the question!", n: 'negative request of ごまかす' },
  間に合う: { r: 'まにあう', m: 'make it in time', n: '時間に間に合う' },
  間に合いそう: { r: 'まにあいそう', m: 'looks like I will make it in time', n: 'stem + そう (appearance)' },
  嫌い: { r: 'きらい', m: 'dislike / hate', n: 'な-adjective' },
  わけじゃない: { r: 'わけじゃない', m: "it's not that... (partial denial)", n: 'softens or clarifies a wrong assumption' },
  わけだ: { r: 'わけだ', m: 'no wonder! / so that explains why!', n: 'logical conclusion from evidence' },
  わけがない: { r: 'わけがない', m: 'there is zero chance / impossible!', n: 'strong flat-out denial' },

  // N2 〜かねる vs 〜かねない & Deals Pack
  承諾しかねます: { r: 'しょうだくしかねます', m: 'we are unable to accept (polite refusal)', n: 'stem + かねる = polite professional "cannot"' },
  承諾しかねません: { r: 'しょうだくしかねません', m: 'we might dangerously end up accepting?!', n: 'stem + かねない = risk of bad outcome!' },
  承諾せざるを得ません: { r: 'しょうだくせざるをえません', m: 'we have no choice but to accept', n: '〜ざるを得ない = forced to do' },
  お答えしかねます: { r: 'おこたえしかねます', m: 'we cannot answer/comment on that', n: 'standard polite refusal' },
  事故になりかねない: { r: 'じこになりかねない', m: 'could easily cause an accident', n: '〜かねない warns of a negative risk' },
  信用: { r: 'しんよう', m: 'trust / credibility', n: '信用を失う = lose trust' },
  失いかねない: { r: 'うしないかねない', m: 'risk losing completely', n: '失う + かねない' },
  交渉: { r: 'こうしょう', m: 'negotiation', n: '交渉する = negotiate' },
  妥協: { r: 'だきょう', m: 'compromise', n: '妥協案 = compromise proposal' },
  条件: { r: 'じょうけん', m: 'terms / conditions', n: '条件を飲む = accept terms' },
  譲る: { r: 'ゆずる', m: 'yield / concede / hand over', n: '一歩も譲らない = refuse to budge' },
  合意: { r: 'ごうい', m: 'mutual agreement', n: '合意に達する = reach agreement' },
  白紙: { r: 'はくし', m: 'blank slate / back to square one', n: '白紙に戻る = scrapped completely' },

  // N1 Grammar & Scandal Pack
  余儀なくされた: { r: 'よぎなくされた', m: 'was forced into (reluctantly)', n: 'Noun + を余儀なくされる' },
  余儀なくされる: { r: 'よぎなくされる', m: 'be forced into (by circumstances)', n: 'high-register N1 expression' },
  凍結: { r: 'とうけつ', m: 'freeze / suspension (of a plan/budget)', n: '計画の凍結' },
  撤退: { r: 'てったい', m: 'withdrawal / pulling out of a market', n: '撤退する' },
  とは限らない: { r: 'とはかぎらない', m: 'not necessarily true in every case', n: 'warns against jumping to 100% conclusions' },
  ないとも限らない: { r: 'ないともかぎらない', m: 'cannot rule out that it might happen', n: 'double negative = slim real possibility' },
  不祥事: { r: 'ふしょうじ', m: 'scandal / misconduct', n: 'corporate or political scandal' },
  隠蔽: { r: 'いんぺい', m: 'cover-up / concealment', n: '隠 (hide) + 蔽 (cover); 隠蔽する' },
  発覚: { r: 'はっかく', m: 'coming to light / getting exposed', n: '不祥事が発覚する' },
  釈明: { r: 'しゃくめい', m: 'public explanation / defense', n: '釈明会見 = explanation press conference' },
  責任逃れ: { r: 'せきにんのがれ', m: 'dodging responsibility / shifting blame', n: '責任 (responsibility) + 逃れ (evasion)' },
  辞任: { r: 'じにん', m: 'stepping down / resignation from post', n: '辞任する' }
};

const SORTED_KEYS = Object.keys(LEXICON).sort((a, b) => b.length - a.length);

export function renderTokenizedJapanese(text, inspectedKey = null) {
  let html = '';
  let i = 0;
  while (i < text.length) {
    let matched = null;
    for (const key of SORTED_KEYS) {
      if (text.startsWith(key, i)) {
        matched = key;
        break;
      }
    }
    if (matched) {
      const isSelected = inspectedKey === matched ? ' is-inspected' : '';
      html += `<button class="pd-token${isSelected}" data-word="${matched}">${matched}</button>`;
      i += matched.length;
    } else {
      html += escapeHtml(text[i]);
      i += 1;
    }
  }
  return html;
}

function escapeHtml(ch) {
  if (ch === '&') return '&amp;';
  if (ch === '<') return '&lt;';
  if (ch === '>') return '&gt;';
  return ch;
}
