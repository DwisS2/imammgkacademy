declare module "kuroshiro" {
  type KuroshiroOptions = {
    to: "hiragana";
    mode: "furigana";
  };

  class Kuroshiro {
    init(analyzer: unknown): Promise<void>;
    convert(value: string, options: KuroshiroOptions): Promise<string>;
  }

  const exported: {
    default: typeof Kuroshiro;
  };

  export default exported;
}

declare module "kuroshiro-analyzer-kuromoji" {
  class KuromojiAnalyzer {
    constructor(options?: { dictPath?: string });
  }

  export default KuromojiAnalyzer;
}
