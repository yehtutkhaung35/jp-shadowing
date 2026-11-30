// Tokyo IT & QA Japanese Shadowing Phrase Bank
// Categories: ending | office | qa | tech | interview

window.SHADOWING_CATEGORIES = [
  { id: "all", label: "All Phrases", jp: "すべて" },
  { id: "ending", label: "Ending & Habit Fix", jp: "語尾・話し方" },
  { id: "office", label: "Office & Hou-Ren-So", jp: "報連相・職場" },
  { id: "qa", label: "QA & Telecom", jp: "テスト・通信" },
  { id: "tech", label: "Debug, AWS & AI", jp: "調査・技術" },
  { id: "interview", label: "Interview & Career", jp: "面接・自己紹介" }
];

window.SHADOWING_PHRASES = [
  // ==========================================
  // 1. ENDING & HABIT FIX (Fixing ~ね, ~形になって, い-adj + だ, とか)
  // ==========================================
  {
    id: "end-01",
    category: "ending",
    title: "Drop 'ね' on opinions",
    jp: "日本の料理は、バランスがいいと思います。",
    hira: "にほん の りょうり は、ばらんす が いい と おもいます。",
    romaji: "Nihon no ryōri wa, baransu ga ii to omoimasu.",
    en: "I think Japanese food is well-balanced.",
    tip: "No 'だ' after いい (i-adj), and no 'ね' at the end!"
  },
  {
    id: "end-02",
    category: "ending",
    title: "Drop 'ね' on feelings",
    jp: "東京のオフィスは、とても雰囲気がいいと感じました。",
    hira: "とうきょう の おふぃす は、とても ふんいき が いい と かんじました。",
    romaji: "Tōkyō no ofisu wa, totemo fun'iki ga ii to kanjimashita.",
    en: "I felt that the Tokyo office has a really great atmosphere.",
    tip: "End cleanly with 感じました (kanjimashita) instead of 思いましたね."
  },
  {
    id: "end-03",
    category: "ending",
    title: "Direct verb (No 形になっています)",
    jp: "将来は、日本とミャンマーをつなぐブリッジSEを目指しています。",
    hira: "しょうらい は、にほん と みゃんまー を つなぐ ぶりっじ えすいー を めざしています。",
    romaji: "Shōrai wa, Nihon to Myanmā o tsunagu burijji esu-ī o mezashite imasu.",
    en: "In the future, I am aiming to become a Bridge SE connecting Japan and Myanmar.",
    tip: "Say 目指しています directly instead of 目指す形になっています."
  },
  {
    id: "end-04",
    category: "ending",
    title: "Clean resignation status",
    jp: "今の会社は契約期間がもうすぐ終わるので、問題なく退職できます。",
    hira: "いま の かいしゃ は けいやく きかん が もうすぐ おわる ので、もんだい なく たいしょく できます。",
    romaji: "Ima no kaisha wa keiyaku kikan ga mōsugu owaru node, mondai naku taishoku dekimasu.",
    en: "My contract period at my current company ends soon, so I can resign without any trouble.",
    tip: "Say 退職できます directly instead of 退職できる状態になっていますね."
  },
  {
    id: "end-05",
    category: "ending",
    title: "No 'だ' after い-adjectives",
    jp: "日本で働くのは少し大変だと思いますが、ぜひ挑戦したいです。",
    hira: "にほん で はたらく のは すこし たいへん だ と おもいます が、ぜひ ちょうせん したい です。",
    romaji: "Nihon de hataraku no wa sukoshi taihen da to omoimasu ga, zehi chōsen shitai desu.",
    en: "I think working in Japan will be a little tough, but I really want to take on the challenge.",
    tip: "大変 (na-adj) uses だ; 美味しい / いい / 難しい (i-adj) NEVER use だ!"
  },
  {
    id: "end-06",
    category: "ending",
    title: "No 'だ' after 〜たい",
    jp: "いつか日本で生活して、働いてみたいと思いました。",
    hira: "いつか にほん で せいかつ して、はたらいて みたい と おもいました。",
    romaji: "Itsuka Nihon de seikatsu shite, hataraite mitai to omoimashita.",
    en: "I came to feel that I wanted to live and work in Japan someday.",
    tip: "Remember: みたい (like い-adj) → NO だ! Say 働いてみたいと思いました."
  },
  {
    id: "end-07",
    category: "ending",
    title: "Replace 'とか' with 'や'",
    jp: "これまでテストやQA、AWSの運用を経験しました。",
    hira: "これまで てすと や きゅーえー、えーだぶりゅーえす の うんよう を けいけん しました。",
    romaji: "Koremade tesuto ya kyū-ē, ē-daburyū-esu no un'yō o keiken shimashita.",
    en: "So far, I have experienced testing, QA, and AWS operations.",
    tip: "Use や (ya) instead of repeating とか (toka) in business conversations."
  },
  {
    id: "end-08",
    category: "ending",
    title: "Formal family words",
    jp: "ミャンマーには母と兄がいますが、二人とも日本行きに賛成しています。",
    hira: "みゃんまー に は はは と あに が います が、ふたり とも にほん いき に さんせい しています。",
    romaji: "Myanmā ni wa haha to ani ga imasu ga, futari tomo Nihon-iki ni sansei shite imasu.",
    en: "My mother and older brother are in Myanmar, and both support my move to Japan.",
    tip: "To bosses/interviewers, call your own family 母 (haha) and 兄 (ani)."
  },
  {
    id: "end-09",
    category: "ending",
    title: "Polite 'I don't know that word'",
    jp: "すみません、その言葉の意味がまだよく分かりません。教えていただけますか。",
    hira: "すみません、その ことば の いみ が まだ よく わかりません。おしえて いただけます か。",
    romaji: "Sumimasen, sono kotoba no imi ga mada yoku wakarimasen. Oshiete itadakemasu ka.",
    en: "Excuse me, I don't know the meaning of that word yet. Could you explain it?",
    tip: "Softer and warmer than saying 理解できないです."
  },
  {
    id: "end-10",
    category: "ending",
    title: "Clean finish to presentations",
    jp: "私からの説明は以上です。よろしくお願いいたします。",
    hira: "わたし から の せつめい は いじょう です。よろしく おねがい いたします。",
    romaji: "Watashi kara no setsumei wa ijō desu. Yoroshiku onegai itashimasu.",
    en: "That is all from me. Thank you very much.",
    tip: "Short, crisp ending instead of 以上で終わりたいと思います."
  },
  {
    id: "end-11",
    category: "ending",
    title: "Clean location memory",
    jp: "新しい会社のオフィスは、東京の港区にあります。",
    hira: "あたらしい かいしゃ の おふぃす は、とうきょう の みなとく に あります。",
    romaji: "Atarashii kaisha no ofisu wa, Tōkyō no Minato-ku ni arimasu.",
    en: "The new company's office is in Minato-ku, Tokyo.",
    tip: "Clean sentence structure for describing an office location."
  },
  {
    id: "end-12",
    category: "ending",
    title: "Smooth apology for mistakes",
    jp: "申し訳ございません。ご指摘ありがとうございます。次から気をつけます。",
    hira: "もうしわけ ございません。ごしてき ありがとう ございます。つぎ から き を つけます。",
    romaji: "Mōshiwake gozaimasen. Goshiteki arigatō gozaimasu. Tsugi kara ki o tsukemasu.",
    en: "I apologize. Thank you for pointing that out. I will be careful from next time.",
    tip: "Magic Japanese workplace response when corrected."
  },

  // ==========================================
  // 2. OFFICE & HOU-REN-SO (Daily Tokyo Work Culture)
  // ==========================================
  {
    id: "off-01",
    category: "office",
    title: "Morning greeting & arrival",
    jp: "おはようございます。今日も一日よろしくお願いいたします。",
    hira: "おはよう ございます。きょう も いちにち よろしく おねがい いたします。",
    romaji: "Ohayō gozaimasu. Kyō mo ichinichi yoroshiku onegai itashimasu.",
    en: "Good morning. Let's have a great workday today.",
    tip: "Standard cheerful greeting when entering the Tokyo office or Slack."
  },
  {
    id: "off-02",
    category: "office",
    title: "Asking a question politely",
    jp: "佐藤さん、恐れ入りますが、今の件について一つ質問してもよろしいでしょうか。",
    hira: "さとう さん、おそれいります が、いま の けん に ついて ひとつ しつもん しても よろしい でしょうか。",
    romaji: "Satō-san, osoreirimasu ga, ima no ken ni tsuite hitotsu shitsumon shite mo yoroshii deshō ka.",
    en: "Sato-san, excuse me, may I ask one question about the current matter?",
    tip: "Adding 恐れ入りますが (Excuse me / sorry to bother you) makes any interruption polite."
  },
  {
    id: "off-03",
    category: "office",
    title: "Asking early when stuck (Hou-Ren-So)",
    jp: "十五分ほど自分で調べましたが、原因が分かりません。少しご相談できますか。",
    hira: "じゅうごふん ほど じぶん で しらべました が、げんいん が わかりません。すこし ごそうだん できます か。",
    romaji: "Jūgo-fun hodo jibun de shirabemashita ga, gen'in ga wakarimasen. Sukoshi gosōdan dekimasu ka.",
    en: "I investigated on my own for about 15 minutes, but I don't know the cause. May I consult you briefly?",
    tip: "Never stay stuck silently for hours—show what you tried and ask early!"
  },
  {
    id: "off-04",
    category: "office",
    title: "Confirming understanding",
    jp: "つまり、こちらの仕様を優先して確認するということで、認識合っていますか。",
    hira: "つまり、こちら の しよう を ゆうせん して かくにん する という こと で、にんしき あっています か。",
    romaji: "Tsumari, kochira no shiyō o yūsen shite kakunin suru to iu koto de, ninshiki atte imasu ka.",
    en: "In other words, we prioritize checking this specification—is my understanding correct?",
    tip: "「認識合っていますか」 prevents misunderstandings before you start work."
  },
  {
    id: "off-05",
    category: "office",
    title: "Reporting task completion",
    jp: "ご依頼いただいたテストがすべて完了しました。ご確認をお願いいたします。",
    hira: "ごいらい いただいた てすと が すべて かんりょう しました。ごかくにん を おねがい いたします。",
    romaji: "Go-irai itadaita tesuto ga subete kanryō shimashita. Go-kakunin o onegai itashimasu.",
    en: "All the tests you requested are complete. Please check them when you have time.",
    tip: "Clean Slack or verbal report when finishing a task."
  },
  {
    id: "off-06",
    category: "office",
    title: "Reporting a delay early",
    jp: "少し作業に時間がかかっており、完了が本日の夕方になりそうです。",
    hira: "すこし さぎょう に じかん が かかって おり、かんりょう が ほんじつ の ゆうがた に なりそう です。",
    romaji: "Sukoshi sagyō ni jikan ga kakatte ori, kanryō ga honjitsu no yūgata ni narisō desu.",
    en: "The task is taking a bit more time, so completion looks like it will be this evening.",
    tip: "In Japan, reporting delays BEFORE the deadline is essential."
  },
  {
    id: "off-07",
    category: "office",
    title: "Repeating to clarify",
    jp: "恐れ入りますが、もう一度ゆっくりお願いできますでしょうか。",
    hira: "おそれいります が、もう いちど ゆっくり おねがい できます でしょうか。",
    romaji: "Osoreirimasu ga, mō ichido yukkuri onegai dekimasu deshō ka.",
    en: "Excuse me, could you please say that once more slowly?",
    tip: "Much smoother than just saying 'え？' or guessing what someone said."
  },
  {
    id: "off-08",
    category: "office",
    title: "Asking for document review",
    jp: "テスト仕様書を作成いたしました。お時間のある時にレビューをお願いいたします。",
    hira: "てすと しようしょ を さくせい いたしました。おじかん の ある とき に れびゅー を おねがい いたします。",
    romaji: "Tesuto shiyōsho o sakusei itashimashita. O-jikan no aru toki ni rebyū o onegai itashimasu.",
    en: "I have created the test specification. Please review it when you have time.",
    tip: "Japanese engineering teams closely review written deliverables."
  },
  {
    id: "off-09",
    category: "office",
    title: "Thanking after review",
    jp: "レビューありがとうございます。ご指摘いただいた箇所を修正しました。",
    hira: "れびゅー ありがとう ございます。ごしてき いただいた かしょ を しゅうせい しました。",
    romaji: "Rebyū arigatō gozaimasu. Go-shiteki itadaita kasho o shūsei shimashita.",
    en: "Thank you for the review. I fixed the points you mentioned.",
    tip: "Use ご指摘いただいた箇所 (goshiteki itadaita kasho) for 'the parts you pointed out'."
  },
  {
    id: "off-10",
    category: "office",
    title: "Leaving the office politely",
    jp: "本日の作業は以上です。お先に失礼いたします。お疲れ様でした。",
    hira: "ほんじつ の さぎょう は いじょう です。おさき に しつれい いたします。おつかれさま でした。",
    romaji: "Honjitsu no sagyō wa ijō desu. Osaki ni shitsurei itashimasu. Otsukaresama deshita.",
    en: "That's all for my work today. Excuse me for leaving before you. Good work today.",
    tip: "Always say お先に失礼いたします before leaving your desk in Tokyo."
  },
  {
    id: "off-11",
    category: "office",
    title: "Small talk: Futsal / Weekends",
    jp: "週末に、もしよろしければ皆さんと一緒にフットサルをしてみたいです。",
    hira: "しゅうまつ に、もし よろしければ みなさん と いっしょ に ふっとさる を してみたい です。",
    romaji: "Shūmatsu ni, moshi yoroshikereba minasan to issho ni futtosaru o shite mitai desu.",
    en: "If you don't mind, I'd love to try playing futsal with everyone on the weekend.",
    tip: "Great casual small talk line for teammates!"
  },
  {
    id: "off-12",
    category: "office",
    title: "Small talk: Commute & Weather",
    jp: "東京の電車は少し複雑ですが、毎日乗って少しずつ慣れてきました。",
    hira: "とうきょう の でんしゃ は すこし ふくざつ です が、まいにち のって すこしずつ なれて きました。",
    romaji: "Tōkyō no densha wa sukoshi fukuzatsu desu ga, mainichi notte sukoshizutsu narete kimashita.",
    en: "Tokyo trains are a little complicated, but riding every day I am gradually getting used to them.",
    tip: "Natural small talk for your first few weeks in Tokyo."
  },
  {
    id: "off-13",
    category: "office",
    title: "Accepting a task politely",
    jp: "承知いたしました。優先度を確認して、すぐに対応いたします。",
    hira: "しょうち いたしました。ゆうせんど を かくにん して、すぐ に たいおう いたします。",
    romaji: "Shōchi itashimashita. Yūsendō o kakunin shite, sugu ni taiō itashimasu.",
    en: "Understood. I will check the priority and handle it right away.",
    tip: "承知いたしました (Shōchi itashimashita) is the gold-standard 'Understood' to bosses."
  },

  // ==========================================
  // 3. QA, TESTING & TELECOM DOMAIN
  // ==========================================
  {
    id: "qa-01",
    category: "qa",
    title: "Explaining test phases",
    jp: "開発側で単体テストと結合テストを終えたあと、私たちが総合テストを行います。",
    hira: "かいはつ がわ で たんたい てすと と けつごう てすと を おえた あと、わたしたち が そうごう てすと を おこないます。",
    romaji: "Kaihatsu-gawa de tantai tesuto to ketsugō tesuto o oeta ato, watashitachi ga sōgō tesuto o okonaimasu.",
    en: "After the dev team finishes unit and integration tests, we perform the comprehensive system test.",
    tip: "Matches standard Japanese enterprise QA workflow!"
  },
  {
    id: "qa-02",
    category: "qa",
    title: "Normal vs Abnormal cases",
    jp: "正常系だけでなく、エラーが起きる異常系のパターンもしっかり確認します。",
    hira: "せいじょうけい だけ で なく、えらー が おきる いじょうけい の ぱたーん も しっかり かくにん します。",
    romaji: "Seijōkei dake de naku, erā ga okiru ijōkei no patān mo shikkari kakunin shimasu.",
    en: "We verify not only happy paths, but also abnormal/error patterns thoroughly.",
    tip: "正常系 (Seijōkei) and 異常系 (Ijōkei) are used EVERY day in Japanese QA!"
  },
  {
    id: "qa-03",
    category: "qa",
    title: "Checking Impact Scope (影響範囲)",
    jp: "修正した機能だけでなく、他の画面への影響範囲も確認する必要があります。",
    hira: "しゅうせい した きのう だけ で なく、ほか の がめん へ の えいきょう はんい も かくにん する ひつよう が あります。",
    romaji: "Shūsei shita kinō dake de naku, hoka no gamen e no eikyō han'i mo kakunin suru hitsuyō ga arimasu.",
    en: "We need to check not only the fixed feature, but also the impact scope on other screens.",
    tip: "影響範囲 (eikyō han'i) is one of the most important QA words in Japan."
  },
  {
    id: "qa-04",
    category: "qa",
    title: "Regression / Degrade check",
    jp: "修正後に、以前動いていた機能でデグレードが起きていないか再テストします。",
    hira: "しゅうせい ご に、いぜん うごいて いた きのう で でぐれーど が おきて いない か さいてすと します。",
    romaji: "Shūsei-go ni, izen ugoite ita kinō de degurēdo ga okite inai ka saitesuto shimasu.",
    en: "After the fix, we re-test to make sure no regression bugs occurred in previously working features.",
    tip: "In Japan, regression bugs are almost always called デグレード (Degurēdo)."
  },
  {
    id: "qa-05",
    category: "qa",
    title: "Capturing Test Evidence",
    jp: "期待値通りに画面が動いたことを確認し、スクリーンショットでエビデンスを取得しました。",
    hira: "きたいち どおり に がめん が うごいた こと を かくにん し、すくりーんしょっと で えびでんす を しゅとく しました。",
    romaji: "Kitaichi-dōri ni gamen ga ugoita koto o kakunin shi, sukurīnshotto de ebidensu o shutoku shimashita.",
    en: "I confirmed the screen behaved as expected and captured evidence via screenshots.",
    tip: "期待値 (kitaichi = expected value) & エビデンス (ebidensu = proof)."
  },
  {
    id: "qa-06",
    category: "qa",
    title: "Reporting a bug concisely",
    jp: "テスト中に不具合を発見しました。再現手順とエラーログをチケットにまとめました。",
    hira: "てすと ちゅう に ふぐあい を はっけん しました。さいげん てじゅん と えらー ろぐ を ちけっと に まとめました。",
    romaji: "Tesuto-chū ni fuguai o hakken shimashita. Saigen tejun to erā rogu o chiketto ni matomemashita.",
    en: "I found a bug during testing. I summarized the reproduction steps and error logs in the ticket.",
    tip: "不具合 (fuguai) sounds more professional than バグ in written tickets."
  },
  {
    id: "qa-07",
    category: "qa",
    title: "Bug reproduction check",
    jp: "同じ手順をもう一度試したところ、同じエラーが再現することを確認できました。",
    hira: "おなじ てじゅん を もう いちど ためした ところ、おなじ えらー が さいげん する こと を かくにん できました。",
    romaji: "Onaji tejun o mō ichido tameshita tokoro, onaji erā ga saigen suru koto o kakunin dekimashita.",
    en: "When I tried the same steps once more, I confirmed that the same error reproduces.",
    tip: "再現する (saigen suru = to reproduce)."
  },
  {
    id: "qa-08",
    category: "qa",
    title: "Checking specs vs actual behavior",
    jp: "設計書の記載と実際の画面の動きに違いがあるため、開発側に確認します。",
    hira: "せっけいしょ の きさい と じっさい の がめん の うごき に ちがい が ある ため、かいはつ がわ に かくにん します。",
    romaji: "Sekkeisho no kisai to jissai no gamen no ugoki ni chigai ga aru tame, kaihatsu-gawa ni kakunin shimasu.",
    en: "Because there is a difference between the design doc and actual screen behavior, I will check with the dev side.",
    tip: "Great line for raising spec mismatches politely."
  },
  {
    id: "qa-09",
    category: "qa",
    title: "Boundary value & validation",
    jp: "文字数の上限や、空白を入力した時の境界値テストを追加しました。",
    hira: "もじすう の じょうげん や、くうはく を にゅうりょく した とき の きょうかいち てすと を ついか しました。",
    romaji: "Mojisū no jōgen ya, kūhaku o nyūryoku shita toki no kyōkaichi tesuto o tsuika shimashita.",
    en: "I added boundary value tests for maximum character limits and blank inputs.",
    tip: "境界値 (kyōkaichi = boundary value) — classic JSTQB term!"
  },
  {
    id: "qa-10",
    category: "qa",
    title: "Monthly QA Cycle (Estimation)",
    jp: "来月のリリースに向けて、テスト項目の数と工数の見積もりを作成しています。",
    hira: "らいげつ の りりーす に むけて、てすと こうもく の かず と こうすう の みつもり を さくせい しています。",
    romaji: "Raigetsu no rirīsu ni mukete, tesuto kōmoku no kazu to kōsū no mitsumori o sakusei shite imasu.",
    en: "For next month's release, I am preparing the test item count and effort estimate.",
    tip: "工数 (kōsū = man-hours/effort) & 見積もり (mitsumori = estimate)."
  },
  {
    id: "qa-11",
    category: "qa",
    title: "Telecom: New contract & Plan change",
    jp: "新規契約とプラン変更の画面で、料金が正しく計算されるかテストしています。",
    hira: "しんき けいやく と ぷらん へんこう の がめん で、りょうきん が ただしく けいさん される か てすと しています。",
    romaji: "Shinki keiyaku to puran henkō no gamen de, ryōkin ga tadashiku keisan sareru ka tesuto shite imasu.",
    en: "I am testing whether billing fees calculate properly on the new contract and plan change screens.",
    tip: "Telecom domain vocabulary: 新規契約, プラン変更, 料金計算."
  },
  {
    id: "qa-12",
    category: "qa",
    title: "Telecom: Device upgrade & KYC",
    jp: "機種変更の申し込みでは、本人確認の書類アップロードが必須になっています。",
    hira: "きしゅ へんこう の もうしこみ で は、ほんにん かくにん の しょるい あっぷろーど が ひっす に なっています。",
    romaji: "Kishu henkō no mōshikomi de wa, honnin kakunin no shorui appurōdo ga hissu ni natte imasu.",
    en: "In device upgrade applications, uploading identity verification documents is required.",
    tip: "機種変更 (device upgrade) & 本人確認 (identity verification)."
  },
  {
    id: "qa-13",
    category: "qa",
    title: "Telecom: Call center & Customer DB",
    jp: "コールセンターの顧客管理画面で、契約者の情報が正しく表示されるか確認しました。",
    hira: "こーるせんたー の こきゃく かんり がめん で、けいやくしゃ の じょうほう が ただしく ひょうじ される か かくにん しました。",
    romaji: "Kōru sentā no kokyaku kanri gamen de, keiyakusha no jōhō ga tadashiku hyōji sareru ka kakunin shimashita.",
    en: "I checked whether subscriber info displays correctly on the call center's customer management screen.",
    tip: "Essential vocabulary for telecom call center & customer management systems!"
  },
  {
    id: "qa-14",
    category: "qa",
    title: "Telecom: Cancellation & MNP",
    jp: "解約手続きを行った後、データベースのステータスが無効に変わるか確認します。",
    hira: "かいやく てつづき を おこなった あと、でーたべーす の すてーたす が むこう に かわる か かくにん します。",
    romaji: "Kaiyaku tetsuzuki o okonatta ato, dētabēsu no sutētasu ga mukō ni kawaru ka kakunin shimasu.",
    en: "After running the cancellation procedure, I will check if the database status changes to inactive.",
    tip: "解約 (kaiyaku = cancellation) & 無効 (mukō = invalid/inactive)."
  },
  {
    id: "qa-15",
    category: "qa",
    title: "User Perspective Testing",
    jp: "開発者ではなくユーザーの目線に立って、分かりにくい画面がないかチェックしています。",
    hira: "かいはつしゃ で は なく ゆーざー の めせん に たって、わかりにくい がめん が ない か ちぇっく しています。",
    romaji: "Kaihatsusha de wa naku yūzā no mesen ni tatte, wakarinikui gamen ga nai ka chekku shite imasu.",
    en: "Standing from the user's perspective rather than a developer's, I check if any screens are confusing.",
    tip: "ユーザー目線 (user's perspective) — a phrase Japanese QA managers love!"
  },

  // ==========================================
  // 4. DEBUG, AWS, LOGS & AI AUTOMATION
  // ==========================================
  {
    id: "tech-01",
    category: "tech",
    title: "Polished Deadlock Story (Part 1)",
    jp: "十分ごとに動くバッチ処理で、月に一度だけニュースが更新されない障害がありました。",
    hira: "じゅっぷん ごと に うごく ばっち しょり で、つき に いちど だけ にゅーす が こうしん されない しょうがい が ありました。",
    romaji: "Juppun-goto ni ugoku batchi shori de, tsuki ni ichido dake nyūsu ga kōshin sarenai shōgai ga arimashita.",
    en: "In a batch job running every 10 minutes, there was an incident once a month where news stopped updating.",
    tip: "Clean, polished way to describe a production incident!"
  },
  {
    id: "tech-02",
    category: "tech",
    title: "Polished Deadlock Story (Part 2)",
    jp: "エラーログにはタイムアウトと出ていましたが、本当の原因はデータベースのデッドロックでした。",
    hira: "えらー ろぐ に は たいむあうと と でて いました が、ほんとう の げんいん は でーたべーす の でっどろっく でした。",
    romaji: "Erā rogu ni wa taimuauto to dete imashita ga, hontō no gen'in wa dētabēsu no deddorokku deshita.",
    en: "The error log said timeout, but the true root cause was a database deadlock.",
    tip: "Short, powerful sentence—zero filler words!"
  },
  {
    id: "tech-03",
    category: "tech",
    title: "Polished Deadlock Story (Part 3)",
    jp: "前の処理が終わる前に次のバッチが動き、二重実行になっていたため設計を修正しました。",
    hira: "まえ の しょり が おわる まえ に つぎ の ばっち が うごき、にじゅう じっこう に なって いた ため せっけい を しゅうせい しました。",
    romaji: "Mae no shori ga owaru mae ni tsugi no batchi ga ugoki, nijū jikkō ni natte ita tame sekkei o shūsei shimashita.",
    en: "Because the next batch ran before the previous job finished, causing double execution, I fixed the design.",
    tip: "二重実行 (nijū jikkō = double/concurrent execution) sounds super sharp!"
  },
  {
    id: "tech-04",
    category: "tech",
    title: "Fault isolation (切り分け)",
    jp: "まずフロントエンドとバックエンドのどちらに原因があるか、問題の切り分けを行いました。",
    hira: "まず ふろんとえんど と ばっくえんど の どちら に げんいん が ある か、もんだい の きりわけ を おこないました。",
    romaji: "Mazu furontoendo to bakkuendo no dochira ni gen'in ga aru ka, mondai no kiriwake o okonaimashita.",
    en: "First, I isolated the issue to determine whether the cause was in the frontend or backend.",
    tip: "切り分け (kiriwake = isolating the fault) is a must-know Japanese engineering word."
  },
  {
    id: "tech-05",
    category: "tech",
    title: "Checking AWS & API logs",
    jp: "AWSのCloudWatchでサーバーログを確認したところ、APIからエラーが返っていました。",
    hira: "えーだぶりゅーえす の くらうどうぉっち で さーばー ろぐ を かくにん した ところ、えーぴーあい から えらー が かえって いました。",
    romaji: "Ē-daburyū-esu no KuraudoWotchi de sābā rogu o kakunin shita tokoro, Ē-pī-ai kara erā ga kaette imashita.",
    en: "When I checked the server logs on AWS CloudWatch, the API was returning an error.",
    tip: "Shows how your AWS background helps in QA investigation."
  },
  {
    id: "tech-06",
    category: "tech",
    title: "SQL Data Verification",
    jp: "テストの前後でデータベースの中身が正しく変わったか、SQLを実行して確認します。",
    hira: "てすと の ぜんご で でーたべーす の なかみ が ただしく かわった か、えすきゅーえる を じっこう して かくにん します。",
    romaji: "Tesuto no zengo de dētabēsu no nakami ga tadashiku kawatta ka, Esu-kyū-eru o jikkō shite kakunin shimasu.",
    en: "Before and after the test, I run SQL to verify whether the database contents updated properly.",
    tip: "Essential daily QA skill in enterprise systems."
  },
  {
    id: "tech-07",
    category: "tech",
    title: "Test Automation with Playwright",
    jp: "毎回手動で行うテストは、PlaywrightやPythonを使って自動化することで時間を短縮できます。",
    hira: "まいかい しゅどう で おこなう てすと は、ぷれいらいと や ぱいそん を つかって じどうか する こと で じかん を たんしゅく できます。",
    romaji: "Maikai shudō de okonau tesuto wa, Pureiraito ya Paison o tsukatte jidōka suru koto de jikan o tanshuku dekimasu.",
    en: "Tests done manually every time can save lead time by automating with Playwright or Python.",
    tip: "Great way to explain reducing QA lead time!"
  },
  {
    id: "tech-08",
    category: "tech",
    title: "AI + Human QA Philosophy",
    jp: "AIがコードを書ける時代だからこそ、最後に人間が品質をチェックする役割が重要です。",
    hira: "えーあい が こーど を かける じだい だ から こそ、さいご に にんげん が ひんしつ を ちぇっく する やくわり が じゅうよう です。",
    romaji: "Ē-ai ga kōdo o kakeru jidai da kara koso, saigo ni ningen ga hinshitsu o chekku suru yakuwari ga jūyō desu.",
    en: "Precisely because we are in an era where AI can write code, the human role of checking quality at the end is vital.",
    tip: "Strong modern QA mindset for AI-era engineering!"
  },
  {
    id: "tech-09",
    category: "tech",
    title: "Using AI to generate test cases",
    jp: "設計書をもとに生成AIを活用して、テストケースの抜け漏れがないか確認しています。",
    hira: "せっけいしょ を もと に せいせい えーあい を かつよう して、てすとけーす の ぬけもれ が ない か かくにん しています。",
    romaji: "Sekkeisho o moto ni seisei Ē-ai o katsuyō shite, tesutokēsu no nukemore ga nai ka kakunin shite imasu.",
    en: "Using Generative AI based on the design specs, I check that there are no missing test cases.",
    tip: "抜け漏れ (nukemore = omissions/gaps) is a huge QA keyword in Japan."
  },
  {
    id: "tech-10",
    category: "tech",
    title: "Explaining Legacy Migration",
    jp: "古いPHPのシステムをLaravelへ移行し、長期間にわたって保守と不具合修正を担当しました。",
    hira: "ふるい ぴーえいちぴー の しすてむ を ららべる へ いこう し、ちょうきかん に わたって ほしゅ と ふぐあい しゅうせい を たんとう しました。",
    romaji: "Furui Pī-eichi-pī no shisutemu o Raraberu e ikō shi, chōkikan ni watatte hoshu to fuguai shūsei o tantō shimashita.",
    en: "I migrated a legacy PHP system to Laravel and handled maintenance and bug fixes over a long period.",
    tip: "Polished version of your event reservation project explanation."
  },

  // ==========================================
  // 5. INTERVIEW & CAREER (Polished Versions)
  // ==========================================
  {
    id: "int-01",
    category: "interview",
    title: "Polished Self-Intro (Part 1)",
    jp: "初めまして。日本語を三年間勉強し、JLPTのN2に合格しました。",
    hira: "はじめまして。にほんご を さんねんかん べんきょう し、じぇーえるぴーてぃー の えぬに に ごうかく しました。",
    romaji: "Hajimemashite. Nihongo o san-nenkan benkyō shi, JLPT no N2 ni gōkaku shimashita.",
    en: "Nice to meet you. I studied Japanese for 3 years and passed JLPT N2.",
    tip: "Insert your name after 初めまして and speak slowly on N2."
  },
  {
    id: "int-02",
    category: "interview",
    title: "Polished Self-Intro (Part 2)",
    jp: "Webエンジニアとして四年間の経験があり、バックエンドだけでなくフロントエンドやAWSも担当できます。",
    hira: "うぇぶ えんじにあ と して よねんかん の けいけん が あり、ばっくえんど だけ で なく ふろんとえんど や えーだぶりゅーえす も たんとう できます。",
    romaji: "Webu enjinia to shite yo-nenkan no keiken ga ari, bakkuendo dake de naku furontoendo ya AWS mo tantō dekimasu.",
    en: "I have 4 years of experience as a Web engineer, and can handle not just backend, but also frontend and AWS.",
    tip: "Say だけでなく (not only) — in Interview 2 Whisper heard ではなく!"
  },
  {
    id: "int-03",
    category: "interview",
    title: "Polished Self-Intro (Part 3 - Strength)",
    jp: "私の強みは、エラー調査力と、未経験の技術でも自分で学んで最後までやりきることです。",
    hira: "わたし の つよみ は、えらー ちょうさりょく と、みけいけん の ぎじゅつ でも じぶん で まなんで さいご まで やりきる こと です。",
    romaji: "Watashi no tsuyomi wa, erā chōsa-ryoku to, mikeiken no gijutsu demo jibun de manande saigo made yarikiru koto desu.",
    en: "My strength is error investigation and learning unfamiliar technologies myself to see work through to the end.",
    tip: "Clean and powerful! Remember: 活用して (utilize), not 活躍して."
  },
  {
    id: "int-04",
    category: "interview",
    title: "Why This Company (Short & Sharp)",
    jp: "社長がエンジニア出身で、技術者を大切にする社風に魅力を感じました。",
    hira: "しゃちょう が えんじにあ しゅっしん で、ぎじゅつしゃ を たいせつ に する しゃふう に みりょく を かんじました。",
    romaji: "Shachō ga enjinia shusshin de, gijutsusha o taisetsu ni suru shafū ni miryoku o kanjimashita.",
    en: "The president comes from an engineering background, and I was attracted to the culture that values engineers.",
    tip: "社風 (shafū = company culture)."
  },
  {
    id: "int-05",
    category: "interview",
    title: "Accepting QA over Coding",
    jp: "開発経験があるからこそ、品質保証とテスト設計の重要性をよく理解しています。",
    hira: "かいはつ けいけん が ある から こそ、ひんしつ ほしょう と てすと せっけい の じゅうようせい を よく りかい しています。",
    romaji: "Kaihatsu keiken ga aru kara koso, hinshitsu hoshō to tesuto sekkei no jūyōsei o yoku rikai shite imasu.",
    en: "Precisely because I have development experience, I deeply understand the importance of QA and test design.",
    tip: "Strongest way to remove any worry about job mismatch."
  },
  {
    id: "int-06",
    category: "interview",
    title: "Long-term Career Vision",
    jp: "最初の二年間はテストと業務知識を徹底的に学び、将来はチームをまとめるリーダーになりたいです。",
    hira: "さいしょ の にねんかん は てすと と ぎょうむ ちしき を しっかり まなび、しょうらい は ちーむ を まとめる りーだー に なりたい です。",
    romaji: "Saisho no ni-nenkan wa tesuto to gyōmu chishiki o shikkari manabi, shōrai wa chīmu o matomeru rīdā ni naritai desu.",
    en: "For the first two years I will thoroughly learn testing and business knowledge, and in the future I want to become a team leader.",
    tip: "Clear, realistic 2-to-5 year plan."
  },
  {
    id: "int-07",
    category: "interview",
    title: "Salary Culture Understanding",
    jp: "日本では額面から税金や保険が引かれて手取りになることを、しっかり理解しています。",
    hira: "にほん で は がくめん から ぜいきん や ほけん が ひかれて てどり に なる こと を、しっかり りかい しています。",
    romaji: "Nihon de wa gakumen kara zeikin ya hoken ga hikarete tedori ni naru koto o, shikkari rikai shite imasu.",
    en: "I clearly understand that in Japan, taxes and insurance are deducted from gross pay to get net take-home pay.",
    tip: "Important Japanese payroll concept (Gross vs Net)!"
  },
  {
    id: "int-08",
    category: "interview",
    title: "Why Change Jobs to Japan",
    jp: "現在の会社では日本人と直接話せていますが、来日して日本で長く働くために応募しました。",
    hira: "げんざい の かいしゃ で は にほんじん と ちょくせつ はなせて います が、らいにち して にほん で ながく はたらく ため に おうぼ しました。",
    romaji: "Genzai no kaisha de wa Nihonjin to chokusetsu hanasete imasu ga, rainichi shite Nihon de nagaku hataraku tame ni ōbo shimashita.",
    en: "At my current company I can speak directly with Japanese staff, and I applied in order to move to Japan and work long-term.",
    tip: "Positive reason—never criticize your old company."
  },
  {
    id: "int-09",
    category: "interview",
    title: "Asking about Salary & Benefits",
    jp: "給与や待遇につきましては、御社の規定に従いたいと考えております。",
    hira: "きゅうよ や たいぐう に つきまして は、おんしゃ の きてい に したがいたい と かんがえて おります。",
    romaji: "Kyūyo ya taigū ni tsukimashite wa, onsha no kitei ni shitagaitai to kangaete orimasu.",
    en: "Regarding salary and benefits, I am happy to follow your company's regulations.",
    tip: "Classic polite phrase for Japanese interviews!"
  },
  {
    id: "int-10",
    category: "interview",
    title: "Asking about Relocation & Housing",
    jp: "東京の住居の手配や、日本への渡航費のサポート制度について教えていただけますか。",
    hira: "とうきょう の じゅうきょ の てはい や、にほん へ の とこうひ の さぽーと せいど に ついて おしえて いただけます か。",
    romaji: "Tōkyō no jūkyo no tehai ya, Nihon e no tokōhi no sapōto seido ni tsuite oshiete itadakemasu ka.",
    en: "Could you tell me about Tokyo housing arrangements and support policies for travel expenses to Japan?",
    tip: "Polite way to verify exact terms before signing any contract."
  }
];
