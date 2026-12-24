// 日本語・英語以外の11言語のトップページの文言。
// タイプのセリフ、「土砂降り」のミニゲーム、見出しなどは js/travel-stories.js の訳をそのまま使い、
// 小さな星のトップにだけ必要な文言をここに置く。旅で聞く質問と案内の文は home-trip.mjs。
import stories from '../../js/travel-stories.js';

const TIMES = ['7:52', '9:10', '11:30', '13:40', '17:05', '18:40', '20:15', '22:30'];
const CAST = [['ESTJ', 'ISTJ'], ['INTP', 'ISTP'], ['ENFP', 'ENTP'], ['ESTP', 'ENTJ'], ['INTJ', 'INFP'], ['ISFP', 'ESFP'], ['ESFJ', 'ISFJ'], ['INFJ', 'ENFJ']];

const extra = {
  fr: {
    signs: ['PREMIER ARRÊT', 'CINÉMA', 'SOUVENIRS', 'CAFE', 'LIVE'], compat: 'Compatibilité',
    places: [['La gare du départ', 'Tout le monde est sur le quai. Départ dans huit minutes.'], ['Devant le plan des lignes', 'Même une correspondance réserve des surprises.'], ['Le vieux cinéma', 'Il y a foule partout. On va où ?'], ['Le port', 'Le ferry pour l’île va partir.'], ['La colline du couchant', 'Le ciel va bientôt changer de couleur.'], ['La place après la pluie', 'Les néons dansent dans les flaques.'], ['Dîner à l’auberge', 'Tout le monde est là. On trinque avec du thé.'], ['La colline aux étoiles', 'Près du feu, les voix se font plus douces.']],
    finale: ['Tes réponses forment une constellation.', 'Recommencer le voyage'],
    alt: 'Personnage {t}', groups: ['Résoudre avec une idée neuve', 'Suivre ses idéaux et son cœur', 'Veiller à ce que tout tienne', 'Profiter de l’instant'],
    pair: ['Et si vous partiez à deux ?', 'Choisis deux profils pour voir ce qui vous rapproche et ce que vos différences apportent.', 'Moi', 'L’autre', 'Faire le test de compatibilité à deux'],
    how: ['40 questions, quatre regards', 'Les mêmes réponses, lues à travers quatre théories. Environ 5 minutes, sans inscription.'], dl: ['Nos propres questions, pour une vue d’ensemble', 'Le profil dont tu es le plus proche', 'La force de 16 traits de caractère', 'Ta façon d’agir avec les autres'],
    letters: ['vers les autres', 'vers soi', 'concret', 'intuition', 'logique', 'cœur', 'plan', 'impro'], both: '{p} tous les deux', and: '{p} et {q}',
    result: ['Ton compagnon de voyage : {type}', 'Rencontrer {type}'],
    axes: [['Vous rechargez vos batteries de la même façon', 'L’un montre le plaisir du bruit, l’autre celui du calme'], ['Vous abordez les choses par le même côté', 'À deux, vous voyez les détails et l’ensemble'], ['Les mêmes raisons vous décident', 'L’un apporte la justesse, l’autre la douceur'], ['Vous voyagez au même rythme', 'Un plan sûr et des détours dans un même voyage']],
  },
  es: {
    signs: ['PRIMERA PARADA', 'CINE', 'RECUERDOS', 'CAFE', 'LIVE'], compat: 'Compatibilidad',
    places: [['La estación de salida', 'Todos en el andén. Faltan ocho minutos.'], ['Ante el plano de líneas', 'Hasta en un transbordo hay algo curioso.'], ['El viejo cine', 'Todo está lleno. ¿Adónde vamos?'], ['El puerto', 'El ferry a la isla está a punto de salir.'], ['La colina del atardecer', 'El cielo está a punto de cambiar de color.'], ['La plaza tras la lluvia', 'Los neones se reflejan en los charcos.'], ['Cena en la posada', 'Ya estamos todos. Brindamos con té.'], ['La colina de las estrellas', 'Junto al fuego, las voces se suavizan.']],
    finale: ['Tus respuestas forman una constelación.', 'Repetir el viaje'],
    alt: 'Personaje {t}', groups: ['Resolver con ideas nuevas', 'Seguir ideales y sentimientos', 'Cuidar de que todo funcione', 'Disfrutar del momento'],
    pair: ['¿Y si viajáis juntos?', 'Elige dos tipos y mira en qué os parecéis y qué aportan vuestras diferencias.', 'Yo', 'La otra persona', 'Hacer juntos el test de compatibilidad'],
    how: ['40 preguntas, cuatro miradas', 'Las mismas respuestas, leídas desde cuatro teorías. Unos 5 minutos y sin registro.'], dl: ['Preguntas propias para verte al completo', 'A cuál de los 16 tipos te pareces más', 'La intensidad de 16 rasgos', 'Cómo actúas con los demás'],
    letters: ['hacia fuera', 'hacia dentro', 'detalles', 'intuición', 'lógica', 'corazón', 'plan', 'improvisar'], both: '{p} en común', and: '{p} y {q}',
    result: ['Tu compañía de viaje: {type}', 'Visitar a {type}'],
    axes: [['Recargáis energía de la misma forma', 'Podéis enseñaros lo bueno del bullicio y de la calma'], ['Empezáis a hablar desde el mismo punto', 'Juntos veis los detalles y el conjunto'], ['Os convencen las mismas razones', 'Uno aporta justicia y el otro, cariño'], ['Os gusta el mismo ritmo', 'Un plan seguro y algún desvío en el mismo viaje']],
  },
  pt: {
    signs: ['PRIMEIRA PARADA', 'CINEMA', 'LEMBRANÇAS', 'CAFE', 'LIVE'], compat: 'Compatibilidade',
    places: [['A estação de partida', 'Todo mundo na plataforma. Faltam oito minutos.'], ['Diante do mapa das linhas', 'Até uma baldeação tem algo curioso.'], ['O velho cinema', 'Tudo lotado. Para onde vamos?'], ['O porto', 'A balsa para a ilha já vai sair.'], ['A colina do pôr do sol', 'O céu está quase mudando de cor.'], ['A praça depois da chuva', 'Os neons brilham nas poças.'], ['Jantar na pousada', 'Todo mundo chegou. Um brinde com chá.'], ['A colina das estrelas', 'Perto da fogueira, as vozes ficam mais baixas.']],
    finale: ['Suas respostas viram uma constelação.', 'Refazer a viagem'],
    alt: 'Personagem {t}', groups: ['Resolver com ideias novas', 'Seguir ideais e sentimentos', 'Cuidar para tudo dar certo', 'Aproveitar o agora'],
    pair: ['E se vocês viajassem juntos?', 'Escolha dois tipos e veja no que vocês se parecem e o que as diferenças trazem.', 'Eu', 'A outra pessoa', 'Fazer juntos o teste de compatibilidade'],
    how: ['40 perguntas, quatro olhares', 'As mesmas respostas, lidas por quatro teorias. Cerca de 5 minutos, sem cadastro.'], dl: ['Perguntas próprias, para ver o todo', 'De qual dos 16 tipos você está mais perto', 'A intensidade de 16 traços', 'Seu jeito de agir com os outros'],
    letters: ['para fora', 'para dentro', 'detalhes', 'intuição', 'lógica', 'coração', 'plano', 'improviso'], both: '{p} em comum', and: '{p} e {q}',
    result: ['Sua companhia de viagem: {type}', 'Visitar {type}'],
    axes: [['Vocês recarregam as energias do mesmo jeito', 'Um mostra a graça da agitação, o outro a do silêncio'], ['Vocês começam a conversa do mesmo ponto', 'Juntos, vocês veem os detalhes e o todo'], ['As mesmas razões convencem vocês', 'Um traz justiça, o outro traz carinho'], ['Vocês gostam do mesmo ritmo', 'Um plano seguro e alguns desvios na mesma viagem']],
  },
  de: {
    signs: ['ERSTER HALT', 'KINO', 'ANDENKEN', 'CAFE', 'LIVE'], compat: 'Wer passt zu wem',
    places: [['Bahnhof Erster Halt', 'Alle sind am Gleis. Noch acht Minuten.'], ['Vor dem Netzplan', 'Auch beim Umsteigen gibt es etwas zu entdecken.'], ['Das alte Kino', 'Überall ist es voll. Wohin jetzt?'], ['Der Hafen', 'Die Fähre zur Insel legt gleich ab.'], ['Der Hügel im Abendrot', 'Gleich wechselt der Himmel die Farbe.'], ['Der Platz nach dem Regen', 'Neonlicht spiegelt sich in den Pfützen.'], ['Abendessen im Gasthaus', 'Endlich sind alle da. Wir stoßen mit Tee an.'], ['Der Sternenhügel', 'Am Lagerfeuer werden die Stimmen leiser.']],
    finale: ['Aus deinen Antworten wird ein Sternbild.', 'Reise neu starten'],
    alt: 'Figur {t}', groups: ['Mit neuen Ideen lösen', 'Idealen und Gefühlen folgen', 'Allen festen Boden geben', 'Den Moment genießen'],
    pair: ['Wenn ihr zu zweit verreist', 'Wähle zwei Typen und sieh, was euch verbindet und was eure Unterschiede bringen.', 'Ich', 'Du', 'Gemeinsam den Partnertest machen'],
    how: ['40 Fragen, vier Blickwinkel', 'Dieselben Antworten, gelesen mit vier Theorien. Etwa 5 Minuten, ohne Anmeldung.'], dl: ['Eigene Fragen für das ganze Bild', 'Welchem der 16 Typen du am nächsten bist', 'Wie stark 16 Merkmale ausgeprägt sind', 'Wie du mit anderen handelst'],
    letters: ['nach außen', 'nach innen', 'Details', 'Ahnung', 'Logik', 'Gefühl', 'Plan', 'spontan'], both: 'Beide {p}', and: '{p} und {q}',
    result: ['Deine Reisebegleitung: {type}', '{type} besuchen'],
    axes: [['Ihr tankt auf die gleiche Weise auf', 'Ihr zeigt euch, was am Trubel und an der Ruhe schön ist'], ['Ihr beginnt Gespräche am gleichen Punkt', 'Zusammen seht ihr die Details und das Ganze'], ['Euch überzeugen die gleichen Gründe', 'Der eine bringt Fairness mit, der andere Wärme'], ['Ihr mögt das gleiche Tempo', 'Ein sicherer Plan und Umwege in einer Reise']],
  },
  it: {
    signs: ['PRIMA FERMATA', 'CINEMA', 'SOUVENIR', 'CAFE', 'LIVE'], compat: 'Compatibilità',
    places: [['La stazione di partenza', 'Tutti al binario. Mancano otto minuti.'], ['Davanti alla mappa delle linee', 'Anche un cambio di treno ha qualcosa da scoprire.'], ['Il vecchio cinema', 'È tutto pieno. Dove andiamo?'], ['Il porto', 'Il traghetto per l’isola sta per partire.'], ['La collina del tramonto', 'Il cielo sta per cambiare colore.'], ['La piazza dopo la pioggia', 'Le insegne brillano nelle pozzanghere.'], ['Cena in locanda', 'Ci siamo tutti. Si brinda con il tè.'], ['La collina delle stelle', 'Accanto al fuoco le voci si abbassano.']],
    finale: ['Le tue risposte diventano una costellazione.', 'Rifai il viaggio'],
    alt: 'Personaggio {t}', groups: ['Risolvere con idee nuove', 'Seguire ideali e sentimenti', 'Far sì che tutto funzioni', 'Godersi il momento'],
    pair: ['E se partiste in due?', 'Scegli due tipi e scopri in cosa vi somigliate e cosa portano le differenze.', 'Io', 'L’altra persona', 'Fate insieme il test di compatibilità'],
    how: ['40 domande, quattro punti di vista', 'Le stesse risposte, lette con quattro teorie. Circa 5 minuti, senza registrazione.'], dl: ['Domande nostre, per vedere l’insieme', 'A quale dei 16 tipi somigli di più', 'Quanto sono forti 16 tratti', 'Come agisci insieme agli altri'],
    letters: ['verso gli altri', 'verso di sé', 'dettagli', 'intuito', 'logica', 'cuore', 'piano', 'improvviso'], both: '{p} in comune', and: '{p} e {q}',
    result: ['La tua compagnia di viaggio: {type}', 'Vai da {type}'],
    axes: [['Vi ricaricate allo stesso modo', 'Uno mostra il bello della folla, l’altro quello della quiete'], ['Iniziate i discorsi dallo stesso punto', 'Insieme vedete i dettagli e il quadro generale'], ['Vi convincono le stesse ragioni', 'Uno porta equità, l’altro gentilezza'], ['Vi piace lo stesso ritmo', 'Un piano sicuro e qualche deviazione nello stesso viaggio']],
  },
  id: {
    signs: ['STASIUN AWAL', 'BIOSKOP', 'OLEH-OLEH', 'CAFE', 'LIVE'], compat: 'Kecocokan',
    places: [['Stasiun Awal', 'Semua sudah di peron. Delapan menit lagi berangkat.'], ['Di depan peta jalur', 'Saat pindah kereta pun ada yang menarik.'], ['Bioskop tua', 'Semua tempat penuh. Kita ke mana?'], ['Pelabuhan', 'Feri ke pulau sebentar lagi berangkat.'], ['Bukit matahari terbenam', 'Sebentar lagi langit berganti warna.'], ['Alun-alun sehabis hujan', 'Lampu neon terpantul di genangan air.'], ['Makan malam di penginapan', 'Semua sudah berkumpul. Bersulang dengan teh.'], ['Bukit bintang', 'Di dekat api unggun, suara jadi lebih pelan.']],
    finale: ['Jawabanmu menjadi rasi bintang.', 'Ulangi perjalanan'],
    alt: 'Karakter {t}', groups: ['Memecahkan dengan ide baru', 'Mengikuti cita-cita dan perasaan', 'Menjaga semuanya tetap aman', 'Menikmati saat ini'],
    pair: ['Kalau kalian pergi berdua', 'Pilih dua tipe untuk melihat persamaan kalian dan serunya perbedaan kalian.', 'Aku', 'Dia', 'Ikuti tes kecocokan berdua'],
    how: ['40 pertanyaan, empat sudut pandang', 'Jawaban yang sama dibaca lewat empat teori. Sekitar 5 menit, tanpa daftar.'], dl: ['Pertanyaan khas kami untuk gambaran utuh', 'Tipe mana dari 16 yang paling dekat denganmu', 'Kuat lemahnya 16 sifat', 'Caramu bertindak bersama orang lain'],
    letters: ['ke luar', 'ke dalam', 'detail', 'firasat', 'logika', 'perasaan', 'rencana', 'spontan'], both: 'Sama-sama {p}', and: '{p} dan {q}',
    result: ['Teman perjalananmu: {type}', 'Kunjungi {type}'],
    axes: [['Cara kalian mengisi energi mirip', 'Kalian bisa saling mengenalkan serunya ramai dan tenang'], ['Kalian memulai obrolan dari titik yang sama', 'Berdua, kalian melihat detail dan gambaran besarnya'], ['Alasan yang meyakinkan kalian sama', 'Yang satu membawa keadilan, yang lain kehangatan'], ['Kalian suka tempo yang sama', 'Rencana aman dan jalan memutar dalam satu perjalanan']],
  },
  ko: {
    signs: ['시작역', '명화극장', '기념품', '카페', '음악'], compat: '궁합',
    places: [['시작역', '모두 승강장에 모였어요. 출발까지 8분.'], ['노선도 앞', '갈아타는 짧은 시간에도 궁금한 게 생겨요.'], ['오래된 극장이 있는 거리', '유명한 곳은 다 붐벼요. 어디로 갈까요?'], ['항구', '섬으로 가는 배가 곧 떠나요.'], ['노을 언덕', '하늘빛이 곧 바뀌려고 해요.'], ['비 갠 광장', '물웅덩이에 네온사인이 비쳐요.'], ['숙소의 저녁 식사', '드디어 다 모였어요. 찻잔으로 건배!'], ['별 보는 언덕', '모닥불 곁에서 목소리가 조금 작아져요.']],
    finale: ['내가 고른 답이 별자리가 돼요.', '여행 다시 하기'],
    alt: '{t} 캐릭터', groups: ['번뜩이는 생각으로 풀어요', '이상과 마음을 소중히 해요', '모두의 발밑을 든든하게 지켜요', '지금 이 순간을 즐겨요'],
    pair: ['둘이서 여행을 떠난다면', '두 유형을 고르면 닮은 점과 달라서 재미있는 점이 보여요.', '나', '그 사람', '둘이서 궁합 검사 하기'],
    how: ['40가지 질문, 네 가지 시선', '하나의 답을 네 가지 이론으로 읽어 드려요. 약 5분, 가입은 필요 없어요.'], dl: ['고유한 질문으로 보는 나의 전체 모습', '16가지 유형 중 누구와 가까운지', '16가지 성격 요인의 강약', '다른 사람과 움직일 때의 버릇'],
    letters: ['밖으로', '안으로', '확인', '영감', '논리', '마음', '계획', '즉흥'], both: '둘 다 {p}', and: '{p} · {q}',
    result: ['여행 친구는 {type}', '{type} 만나러 가기'],
    axes: [['에너지를 채우는 방식이 닮았어요', '북적임과 고요함, 두 가지 즐거움을 나눌 수 있어요'], ['이야기를 시작하는 지점이 닮았어요', '둘이 함께라면 세부와 전체가 다 보여요'], ['마음을 정하는 기준이 닮았어요', '한 사람은 공정함을, 한 사람은 다정함을 보태요'], ['여행하는 속도가 닮았어요', '든든한 계획과 샛길이 한 여행에 담겨요']],
  },
  zh: {
    signs: ['起点站', '老电影院', '纪念品', '咖啡', '音乐'], compat: '合拍度',
    places: [['起点站', '大家在站台集合，还有八分钟发车。'], ['线路图前', '换乘的空当，也有让人在意的事。'], ['老电影院的街角', '热门景点都挤满了人，去哪儿好呢？'], ['港口', '开往小岛的船就要出发了。'], ['日落山丘', '天空马上就要变色了。'], ['雨后的广场', '霓虹灯映在水洼里。'], ['旅馆的晚餐', '人都到齐了，用茶杯干杯。'], ['看星星的山丘', '篝火旁，说话声渐渐轻了下来。']],
    finale: ['你的选择，连成一个星座。', '重新旅行'],
    alt: '{t} 角色', groups: ['用灵感解开问题', '珍惜理想与感受', '让大家走得安稳', '享受眼前这一刻'],
    pair: ['如果两个人一起旅行', '选两种类型，看看你们哪里相似，又有哪些有趣的不同。', '我', '对方', '两个人一起测合拍度'],
    how: ['40 道题，四个角度', '同一份答案，用四种理论来解读。大约 5 分钟，无需注册。'], dl: ['用原创题目看你的整体样貌', '16 种类型里你最接近哪一种', '16 种性格特质的强弱', '与人共事时的行动习惯'],
    letters: ['向外', '向内', '细节', '灵感', '道理', '感受', '计划', '随性'], both: '都是 {p}', and: '{p} 和 {q}',
    result: ['你的旅伴是 {type}', '去见 {type}'],
    axes: [['你们恢复精力的方式很像', '可以互相分享热闹和安静的乐趣'], ['你们聊天的切入点很像', '两个人一起，细节和全局都看得到'], ['打动你们的理由很像', '一个带来公正，一个带来温柔'], ['你们旅行的节奏很像', '安心的计划和意外的小路，一趟都有']],
  },
  zh_hant: {
    signs: ['起點站', '老電影院', '紀念品', '咖啡', '音樂'], compat: '契合度',
    places: [['起點站', '大家在月台集合，還有八分鐘發車。'], ['路線圖前', '轉車的空檔，也有讓人在意的事。'], ['老電影院的街角', '熱門景點都擠滿了人，去哪裡好呢？'], ['港口', '開往小島的船就要出發了。'], ['夕陽山丘', '天空馬上就要變色了。'], ['雨後的廣場', '霓虹燈映在水窪裡。'], ['旅館的晚餐', '人都到齊了，用茶杯乾杯。'], ['看星星的山丘', '營火旁，說話聲漸漸輕了下來。']],
    finale: ['你的選擇，連成一個星座。', '重新旅行'],
    alt: '{t} 角色', groups: ['用靈感解開問題', '珍惜理想與感受', '讓大家走得安穩', '享受眼前這一刻'],
    pair: ['如果兩個人一起旅行', '選兩種類型，看看你們哪裡相似，又有哪些有趣的不同。', '我', '對方', '兩個人一起測契合度'],
    how: ['40 道題，四個角度', '同一份答案，用四種理論來解讀。大約 5 分鐘，免註冊。'], dl: ['用原創題目看你的整體樣貌', '16 種類型裡你最接近哪一種', '16 種性格特質的強弱', '與人共事時的行動習慣'],
    letters: ['向外', '向內', '細節', '靈感', '道理', '感受', '計畫', '隨性'], both: '都是 {p}', and: '{p} 和 {q}',
    result: ['你的旅伴是 {type}', '去見 {type}'],
    axes: [['你們恢復精力的方式很像', '可以互相分享熱鬧和安靜的樂趣'], ['你們聊天的切入點很像', '兩個人一起，細節和全局都看得到'], ['打動你們的理由很像', '一個帶來公正，一個帶來溫柔'], ['你們旅行的節奏很像', '安心的計畫和意外的小路，一趟都有']],
  },
  ar: {
    signs: ['المحطة الأولى', 'سينما', 'هدايا', 'CAFE', 'LIVE'], compat: 'التوافق',
    places: [['المحطة الأولى', 'الجميع على الرصيف. بقيت ثماني دقائق.'], ['أمام خريطة الخطوط', 'حتى تبديل القطار فيه ما يثير الفضول.'], ['السينما القديمة', 'الزحام في كل مكان. إلى أين نذهب؟'], ['الميناء', 'عبّارة الجزيرة على وشك المغادرة.'], ['تلة الغروب', 'ستتغير ألوان السماء بعد قليل.'], ['الساحة بعد المطر', 'تنعكس أضواء النيون في برك الماء.'], ['العشاء في النزل', 'اكتمل الجميع. نرفع أكواب الشاي.'], ['تلة النجوم', 'قرب النار تهدأ الأصوات قليلًا.']],
    finale: ['إجاباتك ترسم كوكبة من النجوم.', 'أعد الرحلة'],
    alt: 'شخصية {t}', groups: ['يحلّون المشكلات بأفكار جديدة', 'يتبعون المُثل والمشاعر', 'يمنحون الجميع أرضًا ثابتة', 'يستمتعون باللحظة'],
    pair: ['لو سافرتما معًا', 'اختر نمطين لترى ما يجمعكما وما تضيفه اختلافاتكما.', 'أنا', 'الطرف الآخر', 'ابدآ اختبار التوافق معًا'],
    how: ['٤٠ سؤالًا وأربع زوايا', 'الإجابات نفسها تُقرأ عبر أربع نظريات. نحو ٥ دقائق وبلا تسجيل.'], dl: ['أسئلتنا الخاصة لصورة كاملة عنك', 'أي الأنماط الستة عشر أقرب إليك', 'مدى قوة ١٦ سمة لديك', 'أسلوبك في العمل مع الآخرين'],
    letters: ['نحو الخارج', 'نحو الداخل', 'التفاصيل', 'الحدس', 'المنطق', 'المشاعر', 'التخطيط', 'العفوية'], both: 'كلاكما {p}', and: '{p} و{q}',
    result: ['رفيق رحلتك: {type}', 'زر {type}'],
    axes: [['تستعيدان طاقتكما بالطريقة نفسها', 'يعرّف كل منكما الآخر على متعة الصخب ومتعة الهدوء'], ['تبدآن الحديث من النقطة نفسها', 'معًا تريان التفاصيل والصورة الكاملة'], ['تقنعكما الأسباب نفسها', 'أحدكما يأتي بالإنصاف والآخر باللطف'], ['تحبان الإيقاع نفسه', 'خطة مطمئنة وطرق جانبية في رحلة واحدة']],
  },
  hi: {
    signs: ['पहला स्टेशन', 'सिनेमा', 'तोहफ़े', 'CAFE', 'LIVE'], compat: 'तालमेल',
    places: [['पहला स्टेशन', 'सब प्लेटफ़ॉर्म पर आ गए हैं। आठ मिनट बचे हैं।'], ['रूट मैप के सामने', 'ट्रेन बदलते हुए भी कुछ दिलचस्प मिल जाता है।'], ['पुराना सिनेमाघर', 'हर जगह भीड़ है। अब कहाँ चलें?'], ['बंदरगाह', 'द्वीप जाने वाली नाव छूटने ही वाली है।'], ['सूर्यास्त की पहाड़ी', 'आसमान का रंग बदलने ही वाला है।'], ['बारिश के बाद का चौक', 'पानी में नियॉन की रोशनी झिलमिला रही है।'], ['सराय में रात का खाना', 'सब आ गए। चाय के प्यालों से जश्न!'], ['तारों वाली पहाड़ी', 'अलाव के पास आवाज़ें थोड़ी धीमी हो जाती हैं।']],
    finale: ['आपके जवाब एक तारामंडल बनाते हैं।', 'फिर से सफ़र करें'],
    alt: '{t} किरदार', groups: ['नए विचार से हल निकालते हैं', 'आदर्श और भावना को मानते हैं', 'सबका आधार मज़बूत रखते हैं', 'इस पल का आनंद लेते हैं'],
    pair: ['अगर आप दोनों साथ सफ़र करें', 'दो प्रकार चुनिए और देखिए कि क्या मिलता है और फ़र्क से क्या मज़ा आता है।', 'मैं', 'वे', 'साथ में तालमेल टेस्ट दें'],
    how: ['40 सवाल, चार नज़रिए', 'वही जवाब, चार सिद्धांतों से पढ़े जाते हैं। करीब 5 मिनट, बिना साइन अप।'], dl: ['हमारे अपने सवाल, पूरी तस्वीर के लिए', '16 में से किस प्रकार के सबसे करीब हैं', '16 गुण कितने प्रबल हैं', 'दूसरों के साथ काम करने का ढंग'],
    letters: ['बाहर की ओर', 'भीतर की ओर', 'बारीकी', 'अंदाज़ा', 'तर्क', 'भावना', 'योजना', 'सहज'], both: 'दोनों {p}', and: '{p} और {q}',
    result: ['आपका हमसफ़र: {type}', '{type} से मिलिए'],
    axes: [['आप दोनों को ऊर्जा एक ही तरह मिलती है', 'एक रौनक का मज़ा दिखाता है, दूसरा सुकून का'], ['आप दोनों बात एक ही जगह से शुरू करते हैं', 'साथ में बारीकियाँ भी दिखती हैं और पूरी तस्वीर भी'], ['आप दोनों एक जैसे कारणों से फ़ैसला करते हैं', 'एक इंसाफ़ लाता है, दूसरा अपनापन'], ['आप दोनों की रफ़्तार एक जैसी है', 'पक्की योजना और नए रास्ते, एक ही सफ़र में']],
  },
};

const LETTERS = ['E', 'I', 'S', 'N', 'T', 'F', 'J', 'P'];
const QUOTES = { fr: ['« ', ' »'], es: ['«', '»'], it: ['«', '»'], ar: ['«', '»'], de: ['„', '“'], zh_hant: ['「', '」'] };

export default Object.fromEntries(Object.entries(extra).map(([lang, x]) => {
  const t = stories[lang];
  return [lang, {
    tag: lang === 'zh_hant' ? 'zh-Hant' : lang, rtl: lang === 'ar', title: t.title, description: t.intro, appStore: 'https://apps.apple.com/app/id6747016000',
    signs: Object.fromEntries(['station', 'cinema', 'shop', 'cafe', 'music'].map((k, i) => [k, x.signs[i]])),
    nav: [t.types, x.compat, t.enneagram], navLabel: 'Profilecode', footLabel: t.home, langLabel: 'Languages', other: ['en', 'English'], test: t.start,
    h1: `${t.first}<br>${t.second}`, quote: QUOTES[lang] || ['“', '”'],
    stops: TIMES.map((time, i) => [time, ...x.places[i],
      CAST[i].map(id => { const s = t.stories[id]; return [id.toLowerCase(), s.strength, s.quote]; })]),
    finale: { h2: x.finale[0], again: x.finale[1] },
    types: { h2: t.types, p: t.choose, alt: x.alt, groups: x.groups },
    pair: { h2: x.pair[0], p: x.pair[1], me: x.pair[2], you: x.pair[3], cta: x.pair[4] },
    rain: { h2: t.rain, p: t.prompt, a: [[t.cover, t.coverText], [t.photo, t.photoText], [t.ask, t.askText]], end: t.reflection },
    how: { h2: x.how[0], p: x.how[1], cta: t.start, dl: ['Profilecode', 'MBTI', '16PF', 'DISC'].map((k, i) => [k, x.dl[i]]) },
    foot: [x.compat, t.privacy, t.terms, t.contact],
    strings: {
      letters: Object.fromEntries(LETTERS.map((k, i) => [k, x.letters[i]])), both: x.both, and: x.and,
      result: x.result[0], visit: x.result[1], axes: x.axes,
    },
  }];
}));
