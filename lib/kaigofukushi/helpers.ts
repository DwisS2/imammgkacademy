import { kaigoQuestions } from "./questions";
import type { KaigoQuestion, KaigoTryoutConfig } from "./types";

export const KAIGO_CONFIG_STORAGE_KEY = "kaigoTryoutConfig";
export const KAIGO_HISTORY_STORAGE_KEY = "kaigoTryoutHistory";
export const KAIGO_FURIGANA_STORAGE_KEY = "kaigoFuriganaEnabled";

export function getQuestionsForConfig(config: KaigoTryoutConfig | null): KaigoQuestion[] {
  if (!config) {
    return kaigoQuestions;
  }

  if (config.questionIds?.length) {
    const ids = new Set(config.questionIds);
    return kaigoQuestions.filter((question) => ids.has(question.id));
  }

  if (config.mode === "year" && config.year) {
    return kaigoQuestions.filter((question) => question.year === config.year);
  }

  if (config.mode === "subject" && config.subjectId) {
    return kaigoQuestions.filter((question) => question.subjectId === config.subjectId);
  }

  return kaigoQuestions;
}

export function stripHtml(value: string) {
  return value.replace(/<rt>.*?<\/rt>/g, "").replace(/<[^>]+>/g, "");
}

const kaigoFuriganaTerms = ([
  ["介護福祉職", "かいごふくししょく"],
  ["介護福祉士", "かいごふくしし"],
  ["介護老人福祉施設", "かいごろうじんふくししせつ"],
  ["社会福祉法人", "しゃかいふくしほうじん"],
  ["社会福祉法", "しゃかいふくしほう"],
  ["介護保険制度", "かいごほけんせいど"],
  ["地域包括支援センター", "ちいきほうかつしえんセンター"],
  ["定期巡回", "ていきじゅんかい"],
  ["訪問介護看護", "ほうもんかいごかんご"],
  ["生活保護", "せいかつほご"],
  ["障害者総合支援法", "しょうがいしゃそうごうしえんほう"],
  ["障害者差別解消法", "しょうがいしゃさべつかいしょうほう"],
  ["認知症疾患医療センター", "にんちしょうしっかんいりょうセンター"],
  ["高次脳機能障害", "こうじのうきのうしょうがい"],
  ["両側性感音難聴", "りょうそくせいかんおんなんちょう"],
  ["筋ジストロフィー", "きんジストロフィー"],
  ["脳梗塞", "のうこうそく"],
  ["脳出血", "のうしゅっけつ"],
  ["左片麻痺", "ひだりかたまひ"],
  ["右片麻痺", "みぎかたまひ"],
  ["片麻痺", "かたまひ"],
  ["要介護", "ようかいご"],
  ["要支援", "ようしえん"],
  ["自立", "じりつ"],
  ["尊厳", "そんげん"],
  ["人間関係", "にんげんかんけい"],
  ["コミュニケーション", "コミュニケーション"],
  ["心理症状", "しんりしょうじょう"],
  ["心理", "しんり"],
  ["自己同一性", "じこどういつせい"],
  ["自己中心性", "じこちゅうしんせい"],
  ["自己覚知", "じこかくち"],
  ["自己開示", "じこかいじ"],
  ["自己防衛", "じこぼうえい"],
  ["自己実現欲求", "じこじつげんよっきゅう"],
  ["自己紹介", "じこしょうかい"],
  ["自己免疫", "じこめんえき"],
  ["自己愛", "じこあい"],
  ["自我", "じが"],
  ["自己", "じこ"],
  ["確立", "かくりつ"],
  ["存在", "そんざい"],
  ["他人", "たにん"],
  ["区別", "くべつ"],
  ["認識", "にんしき"],
  ["日常生活動作", "にちじょうせいかつどうさ"],
  ["日常生活", "にちじょうせいかつ"],
  ["日常行動", "にちじょうこうどう"],
  ["表面化", "ひょうめんか"],
  ["意識", "いしき"],
  ["影響", "えいきょう"],
  ["与える", "あたえる"],
  ["行動", "こうどう"],
  ["自分", "じぶん"],
  ["社会の理解", "しゃかいのりかい"],
  ["介護の基本", "かいごのきほん"],
  ["生活支援技術", "せいかつしえんぎじゅつ"],
  ["介護過程", "かいごかてい"],
  ["老化", "ろうか"],
  ["理解", "りかい"],
  ["障害", "しょうがい"],
  ["医療的ケア", "いりょうてきケア"],
  ["総合問題", "そうごうもんだい"],
  ["適切", "てきせつ"],
  ["記述", "きじゅつ"],
  ["選び", "えらび"],
  ["解答", "かいとう"],
  ["正解", "せいかい"],
  ["利用者", "りようしゃ"],
  ["家族", "かぞく"],
  ["希望", "きぼう"],
  ["意思", "いし"],
  ["実現", "じつげん"],
  ["視覚障害者", "しかくしょうがいしゃ"],
  ["情報", "じょうほう"],
  ["十分", "じゅうぶん"],
  ["説明", "せつめい"],
  ["同意", "どうい"],
  ["介護計画", "かいごけいかく"],
  ["作成", "さくせい"],
  ["他職種", "たしょくしゅ"],
  ["専門的", "せんもんてき"],
  ["助言", "じょげん"],
  ["趣味", "しゅみ"],
  ["活動", "かつどう"],
  ["収益事業", "しゅうえきじぎょう"],
  ["禁止", "きんし"],
  ["所轄庁", "しょかつちょう"],
  ["内閣府", "ないかくふ"],
  ["設立時", "せつりつじ"],
  ["認可", "にんか"],
  ["不要", "ふよう"],
  ["評議員会", "ひょうぎいんかい"],
  ["必要", "ひつよう"],
  ["解散", "かいさん"],
  ["保健所", "ほけんじょ"],
  ["業務", "ぎょうむ"],
  ["制度", "せいど"],
  ["法律", "ほうりつ"],
  ["支援", "しえん"],
  ["施設", "しせつ"],
  ["職員", "しょくいん"],
  ["高齢者", "こうれいしゃ"],
  ["女性", "じょせい"],
  ["男性", "だんせい"],
  ["一人暮らし", "ひとりぐらし"],
  ["食事", "しょくじ"],
  ["入浴", "にゅうよく"],
  ["排泄", "はいせつ"],
  ["睡眠", "すいみん"],
  ["口腔", "こうくう"],
  ["清拭", "せいしき"],
  ["終末期", "しゅうまつき"],
  ["身体", "しんたい"],
  ["機能", "きのう"],
  ["症状", "しょうじょう"],
  ["疾患", "しっかん"],
  ["麻痺", "まひ"],
  ["歩行", "ほこう"],
  ["認知", "にんち"],
  ["相談", "そうだん"],
  ["確認", "かくにん"],
  ["最初", "さいしょ"],
  ["次", "つぎ"],
  ["中", "なか"],
  ["時", "とき"],
  ["前", "まえ"],
  ["後", "あと"],
] as Array<[string, string]>).sort((a, b) => b[0].length - a[0].length);

export function addKaigoFurigana(html: string) {
  if (html.includes("<ruby")) {
    return html;
  }

  return html
    .split(/(<[^>]+>)/g)
    .map((chunk) => {
      if (chunk.startsWith("<")) return chunk;

      let result = chunk;
      for (const [term, reading] of kaigoFuriganaTerms) {
        result = result.replaceAll(term, `<ruby>${term}<rt>${reading}</rt></ruby>`);
      }
      return result;
    })
    .join("");
}

type KuroshiroInstance = {
  init(analyzer: unknown): Promise<void>;
  convert(
    value: string,
    options: { to: "hiragana"; mode: "furigana" },
  ): Promise<string>;
};

type KuroshiroConstructor = new () => KuroshiroInstance;

let kuroshiroPromise: Promise<KuroshiroInstance> | null = null;

function getKuroshiro() {
  if (!kuroshiroPromise) {
    kuroshiroPromise = Promise.all([
      import("kuroshiro"),
      import("kuroshiro-analyzer-kuromoji"),
    ]).then(async ([kuroshiroModule, analyzerModule]) => {
      const Kuroshiro = (kuroshiroModule.default.default ??
        kuroshiroModule.default) as KuroshiroConstructor;
      const KuromojiAnalyzer = analyzerModule.default;
      const kuroshiro = new Kuroshiro();

      await kuroshiro.init(
        new KuromojiAnalyzer({
          dictPath: "/kuromoji-dict",
        }),
      );

      return kuroshiro;
    });
  }

  return kuroshiroPromise;
}

function splitHtmlChunks(html: string) {
  return html.split(/(<[^>]+>)/g);
}

function removeExistingFurigana(html: string) {
  return html.replace(
    /<ruby\b[^>]*>([\s\S]*?)<rt\b[^>]*>[\s\S]*?<\/rt>([\s\S]*?)<\/ruby>/gi,
    "$1$2",
  );
}

export async function addKaigoFuriganaAsync(html: string) {
  try {
    const kuroshiro = await getKuroshiro();
    const normalizedHtml = removeExistingFurigana(html);
    const chunks = await Promise.all(
      splitHtmlChunks(normalizedHtml).map((chunk) => {
        if (chunk.startsWith("<")) {
          return chunk;
        }

        return kuroshiro.convert(chunk, { to: "hiragana", mode: "furigana" });
      }),
    );

    return chunks.join("");
  } catch {
    return html;
  }
}

export function formatTimer(totalSeconds: number) {
  const safeSeconds = Math.max(0, totalSeconds);
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  return [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":");
}
