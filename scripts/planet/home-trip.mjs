// 旅のなかで40問の診断に答えるための設定と文言。
// ASK は停留所ごとに聞く質問の番号(js/questions.js と同じ)。場所の雰囲気に合う質問を5問ずつ集めている。
// 質問文と選択肢は js/translations.js から読むので、ここには書かない。
export const ASK = [
  [20, 2, 19, 11, 6], // 駅: 準備ときまりごと
  [16, 15, 32, 10, 24], // 路線図: 考えかた
  [39, 30, 21, 28, 26], // 名画座の街: 想像と表現
  [4, 23, 3, 37, 29], // みなと: 踏み出すとき
  [34, 14, 40, 27, 36], // 夕日の丘: 心の揺れ
  [8, 33, 17, 5, 13], // 雨上がりの広場: 気持ちと人前
  [9, 35, 1, 25, 38], // 夕ごはん: 人といるとき
  [12, 18, 31, 22, 7], // 星見の丘: 打ち明けること
];

// lead: 見出しの下 / go: 旅を始める / direct: 質問だけの画面へ / cont: 途中から再開 / cast: 最初の停留所での住人の紹介
// note: 結果のひと言 / detail: 結果ページへ / left: 残りの質問数
export const COPY = {
  ja: {
    lead: '小さな星を旅しながら答える、無料の性格診断です。8つの場所で5問ずつ、全部で40問。旅の終わりに、16人の住人のうち誰があなたに近いかが分かります。',
    go: '旅しながら診断する', direct: '質問だけに答える(約5分)', cont: '旅をつづける',
    cast: '住人たちは16人。それぞれが、ちがう性格タイプです。',
    note: '40問の答えから選びました。仕事や学びかたの傾向も、結果のページで読めます。', detail: 'くわしい結果を見る', left: 'あと{n}問で、あなたに近い住人が分かります。',
  },
  en: {
    lead: 'A free personality test you answer while traveling a small planet. Eight places, five questions each, 40 in all. At the end, you’ll learn which of its 16 residents is most like you.',
    go: 'Take the test as a trip', direct: 'Just the questions (5 min)', cont: 'Continue the trip',
    cast: 'Sixteen residents live here, each with a different personality type.',
    note: 'Chosen from your 40 answers. The results page also covers how you work and learn.', detail: 'See your full results', left: '{n} more to go before you learn who’s most like you.',
  },
  fr: {
    lead: 'Un test de personnalité gratuit à faire en voyageant sur une petite planète. Huit lieux, cinq questions à chaque fois, 40 en tout. À la fin, tu sauras lequel des 16 habitants te ressemble le plus.',
    go: 'Faire le test en voyage', direct: 'Seulement les questions (5 min)', cont: 'Continuer le voyage',
    cast: 'Seize habitants vivent ici, chacun avec son type de personnalité.',
    note: 'Choisi d’après tes 40 réponses. La page de résultats parle aussi de ta façon de travailler et d’apprendre.', detail: 'Voir tous mes résultats', left: 'Questions restantes avant de découvrir qui te ressemble : {n}.',
  },
  es: {
    lead: 'Un test de personalidad gratis que respondes mientras viajas por un pequeño planeta. Ocho lugares, cinco preguntas en cada uno, 40 en total. Al final sabrás cuál de sus 16 habitantes se parece más a ti.',
    go: 'Hacer el test viajando', direct: 'Solo las preguntas (5 min)', cont: 'Seguir el viaje',
    cast: 'Aquí viven dieciséis habitantes, cada uno con un tipo de personalidad distinto.',
    note: 'Elegido a partir de tus 40 respuestas. En los resultados también verás cómo trabajas y aprendes.', detail: 'Ver mis resultados completos', left: 'Preguntas que faltan para saber quién se parece más a ti: {n}.',
  },
  pt: {
    lead: 'Um teste de personalidade grátis para responder enquanto você viaja por um pequeno planeta. Oito lugares, cinco perguntas em cada um, 40 no total. No fim, você descobre qual dos 16 moradores mais se parece com você.',
    go: 'Fazer o teste viajando', direct: 'Só as perguntas (5 min)', cont: 'Continuar a viagem',
    cast: 'Dezesseis moradores vivem aqui, cada um com um tipo de personalidade.',
    note: 'Escolhido a partir das suas 40 respostas. Os resultados também mostram como você trabalha e aprende.', detail: 'Ver meus resultados completos', left: 'Perguntas que faltam para descobrir quem se parece com você: {n}.',
  },
  de: {
    lead: 'Ein kostenloser Persönlichkeitstest, den du auf einer Reise über einen kleinen Planeten beantwortest. Acht Orte mit je fünf Fragen, insgesamt 40. Am Ende weißt du, wer von den 16 Bewohnern dir am ähnlichsten ist.',
    go: 'Test als Reise starten', direct: 'Nur die Fragen (5 Min.)', cont: 'Weiterreisen',
    cast: 'Hier leben sechzehn Bewohner, jeder mit einem anderen Persönlichkeitstyp.',
    note: 'Ausgewählt nach deinen 40 Antworten. In den Ergebnissen steht auch, wie du arbeitest und lernst.', detail: 'Alle Ergebnisse ansehen', left: 'Offene Fragen, bis du weißt, wer dir ähnelt: {n}.',
  },
  it: {
    lead: 'Un test della personalità gratuito, da fare viaggiando su un piccolo pianeta. Otto luoghi, cinque domande ciascuno, 40 in tutto. Alla fine scoprirai quale dei 16 abitanti ti somiglia di più.',
    go: 'Fai il test in viaggio', direct: 'Solo le domande (5 min)', cont: 'Continua il viaggio',
    cast: 'Qui vivono sedici abitanti, ognuno con un tipo di personalità diverso.',
    note: 'Scelto in base alle tue 40 risposte. Nei risultati trovi anche come lavori e impari.', detail: 'Vedi tutti i risultati', left: 'Domande che mancano per scoprire chi ti somiglia: {n}.',
  },
  id: {
    lead: 'Tes kepribadian gratis yang kamu jawab sambil berkeliling planet kecil. Delapan tempat, masing-masing lima pertanyaan, total 40. Di akhir, kamu akan tahu siapa dari 16 penghuninya yang paling mirip denganmu.',
    go: 'Ikuti tes sambil berkelana', direct: 'Pertanyaannya saja (5 menit)', cont: 'Lanjutkan perjalanan',
    cast: 'Enam belas penghuni tinggal di sini, masing-masing dengan tipe kepribadian berbeda.',
    note: 'Dipilih dari 40 jawabanmu. Halaman hasil juga membahas cara kamu bekerja dan belajar.', detail: 'Lihat hasil lengkap', left: 'Tinggal {n} pertanyaan sebelum kamu tahu siapa yang paling mirip denganmu.',
  },
  ko: {
    lead: '작은 별을 여행하며 답하는 무료 성격 검사예요. 여덟 곳에서 다섯 문항씩, 모두 40문항. 여행이 끝나면 16명의 주민 중 누가 나와 가장 닮았는지 알 수 있어요.',
    go: '여행하며 검사하기', direct: '질문에만 답하기 (약 5분)', cont: '여행 계속하기',
    cast: '이 별에는 16명의 주민이 살아요. 저마다 성격 유형이 달라요.',
    note: '40개의 답으로 골랐어요. 일하고 배우는 방식도 결과 페이지에서 볼 수 있어요.', detail: '자세한 결과 보기', left: '{n}문항만 더 답하면 나와 닮은 주민을 알 수 있어요.',
  },
  zh: {
    lead: '一边在小小的星球上旅行，一边完成的免费性格测试。八个地方，每处五题，共 40 题。旅程结束时，你会知道 16 位居民中谁和你最像。',
    go: '边旅行边测试', direct: '只答题（约 5 分钟）', cont: '继续旅行',
    cast: '这里住着 16 位居民，每位都是不同的性格类型。',
    note: '根据你的 40 个答案选出。结果页还会介绍你工作和学习的方式。', detail: '查看完整结果', left: '再答 {n} 题，就知道谁和你最像。',
  },
  zh_hant: {
    lead: '一邊在小小的星球上旅行，一邊完成的免費性格測驗。八個地方，每處五題，共 40 題。旅程結束時，你會知道 16 位居民中誰和你最像。',
    go: '邊旅行邊測驗', direct: '只答題（約 5 分鐘）', cont: '繼續旅行',
    cast: '這裡住著 16 位居民，每位都是不同的性格類型。',
    note: '根據你的 40 個答案選出。結果頁還會介紹你工作和學習的方式。', detail: '查看完整結果', left: '再答 {n} 題，就知道誰和你最像。',
  },
  ar: {
    lead: 'اختبار شخصية مجاني تجيب عنه وأنت تسافر على كوكب صغير. ثمانية أماكن، في كل منها خمسة أسئلة، أي ٤٠ سؤالًا. في النهاية تعرف من يشبهك أكثر بين سكانه الستة عشر.',
    go: 'ابدأ الاختبار كرحلة', direct: 'الأسئلة فقط (٥ دقائق)', cont: 'تابع الرحلة',
    cast: 'يعيش هنا ستة عشر ساكنًا، لكل منهم نمط شخصية مختلف.',
    note: 'اخترناه من إجاباتك الأربعين. وتجد في صفحة النتائج أيضًا أسلوبك في العمل والتعلم.', detail: 'اعرض النتائج الكاملة', left: 'الأسئلة المتبقية لتعرف من يشبهك: {n}.',
  },
  hi: {
    lead: 'एक छोटे ग्रह पर सफ़र करते हुए दिया जाने वाला मुफ़्त व्यक्तित्व टेस्ट। आठ जगहें, हर जगह पाँच सवाल, कुल 40। अंत में पता चलेगा कि 16 निवासियों में से कौन आपसे सबसे ज़्यादा मिलता है।',
    go: 'सफ़र के साथ टेस्ट दें', direct: 'सिर्फ़ सवाल (5 मिनट)', cont: 'सफ़र जारी रखें',
    cast: 'यहाँ सोलह निवासी रहते हैं, हर एक का व्यक्तित्व प्रकार अलग है।',
    note: 'आपके 40 जवाबों से चुना गया। नतीजों में आपके काम करने और सीखने का ढंग भी है।', detail: 'पूरे नतीजे देखें', left: 'आपसे कौन मिलता है, यह जानने में {n} सवाल बाकी हैं।',
  },
};
