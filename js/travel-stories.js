// Shared by the static page generator and the assessment.
const travelStories = {
  "fr": {
    "title": "Test de personnalité gratuit",
    "first": "Et toi,",
    "second": "qui es-tu ?",
    "intro": "Pour un voyage, tu choisis d’abord la destination ou les personnes qui partent avec toi ? Découvre ce que tes petits choix révèlent de tes forces.",
    "start": "Faire le test",
    "duration": "40 questions · 5 min · Sans inscription",
    "shuffle": "Surprends-moi",
    "types": "Les 16 profils",
    "choose": "En voyage entre amis, quelle phrase pourrais-tu dire ? Ouvre une carte pour découvrir la suite et un défi à essayer.",
    "game": "Petit jeu sans points",
    "rain": "À peine à la plage, il pleut à verse !",
    "prompt": "Tu fais quoi en premier ? Compare ta réponse avec celle d’un ami.",
    "cover": "Trouver un abri",
    "coverText": "Sous un auvent, tout le monde souffle. Qui pense d’habitude à prendre soin de toi ?",
    "photo": "Capturer la pluie",
    "photoText": "La ville se reflète dans une flaque. Quel titre donnerais-tu à cette photo ?",
    "ask": "Demander l’avis du groupe",
    "askText": "Sieste ou balade sous la pluie ? Si le groupe se sépare, tu choisis quoi ?",
    "reflection": "Ta réponse peut changer selon les personnes qui t’accompagnent. Dans ton résultat, qu’est-ce qui te ressemble aujourd’hui ?",
    "prev": "Retour",
    "next": "Suite",
    "home": "Accueil",
    "reset": "Recommencer",
    "question": "Question",
    "results": "Résultats",
    "strengths": "Atout",
    "growthTips": "À essayer",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "contact": "Contact",
    "enneagram": "Ennéagramme",
    "stories": {
      "ENFP": {
        "quote": "Et si on tournait un film ici ?",
        "strength": "Créativité",
        "scene": "Un ami s’arrête devant un vieux cinéma. Tu imagines déjà un rôle pour chacun.",
        "tip": "Tourne dix secondes de bande-annonce avant de chercher un scénario."
      },
      "INTJ": {
        "quote": "À quelle heure tombe la nuit ?",
        "strength": "Anticipation",
        "scene": "Tu pars de l’heure du coucher de soleil pour calculer le départ et prévoir un autre chemin.",
        "tip": "Demande à chacun quel moment il ne voudrait surtout pas rater."
      },
      "ISFP": {
        "quote": "Encore un instant dans cette lumière…",
        "strength": "Sens du détail",
        "scene": "Après l’averse, tu remarques le reflet rose des néons sur les pavés.",
        "tip": "Envoie ta photo avec trois mots sur ce que tu as ressenti."
      },
      "ESTJ": {
        "quote": "Je prends les billets, tu trouves des places ?",
        "strength": "Organisation",
        "scene": "Il reste huit minutes. Tu vois tout de suite comment répartir les tâches.",
        "tip": "Laisse chacun choisir sa mission."
      },
      "INFP": {
        "quote": "Une carte pour mon futur moi !",
        "strength": "Introspection",
        "scene": "Une gare sur une carte postale réveille un vieux rêve que tu croyais oublié.",
        "tip": "Réserve quinze minutes cette semaine pour renouer avec ce rêve."
      },
      "ENTP": {
        "quote": "Et si on retournait la carte ?",
        "strength": "Inventivité",
        "scene": "Face aux files d’attente, tu proposes un concours pour dénicher la rue la plus calme.",
        "tip": "Teste ton idée dix minutes avant de voter pour la suite."
      },
      "ISTJ": {
        "quote": "Le samedi, le dernier train part plus tôt.",
        "strength": "Fiabilité",
        "scene": "Une petite note sur les horaires te rappelle une ancienne mésaventure. Le groupe rentrera à temps.",
        "tip": "Vérifie trois points essentiels et laisse une surprise au programme."
      },
      "ESFP": {
        "quote": "On danse ?",
        "strength": "Spontanéité",
        "scene": "Une amie bat la mesure devant un orchestre de rue. Tu reprends son rythme et elle sourit.",
        "tip": "Propose aussi d’écouter ensemble depuis un banc."
      },
      "ENFJ": {
        "quote": "Raconte-leur ton histoire des étoiles !",
        "strength": "Encouragement",
        "scene": "Le ciel se dégage. Tu invites un ami passionné à montrer sa constellation préférée.",
        "tip": "Garde une minute pour raconter ta propre histoire."
      },
      "INTP": {
        "quote": "Pourquoi ce virage sur le plan ?",
        "strength": "Curiosité",
        "scene": "Une courbe du métro te fait imaginer le lit d’une rivière disparue.",
        "tip": "Note ton hypothèse avant de consulter une vieille carte."
      },
      "ISFJ": {
        "quote": "J’ai retrouvé ton thé préféré.",
        "strength": "Attention",
        "scene": "Après une longue marche, tu ressors le thé dont ton amie parlait il y a des mois.",
        "tip": "Dis aussi ce qui te ferait plaisir."
      },
      "ESTP": {
        "quote": "On tente le ferry de midi ?",
        "strength": "Réactivité",
        "scene": "Tu repères deux places libres et gagnes une heure sur l’île en allant te renseigner.",
        "tip": "Vérifie que ce changement convient à tous."
      },
      "INFJ": {
        "quote": "Tu veux faire une pause ?",
        "strength": "Écoute",
        "scene": "Un ami d’habitude enthousiaste laisse soudain tout choisir aux autres. Tu lui parles à part.",
        "tip": "Laisse-lui la possibilité de te dire que tu te trompes."
      },
      "ENTJ": {
        "quote": "Pour voir l’île, on renonce à quoi ?",
        "strength": "Décision",
        "scene": "Six visites en un après-midi, c’est trop. Tu dégages du temps pour celle qui compte le plus.",
        "tip": "Demande ce qui plaisait dans les étapes écartées."
      },
      "ISTP": {
        "quote": "Passe-moi ta valise.",
        "strength": "Débrouillardise",
        "scene": "Tu fais tourner les roues une à une et repères enfin le fil coincé dans l’axe.",
        "tip": "Montre aux autres l’indice qui t’a mis sur la piste."
      },
      "ESFJ": {
        "quote": "Une table où tout le monde se retrouve ?",
        "strength": "Accueil",
        "scene": "Tu penses au dernier train de ton amie et aux boissons sans alcool avant de réserver.",
        "tip": "La prochaine fois, laisse quelqu’un t’inviter."
      }
    },
    "ui": {
      "extroversion": "Extraversion",
      "introversion": "Introversion",
      "sensing": "Sensation",
      "intuition": "Intuition",
      "thinking": "Pensée",
      "feeling": "Sentiment",
      "judging": "Jugement",
      "perceiving": "Perception",
      "fourIndicators": "Quatre préférences",
      "careerAdvice": "Au travail",
      "relationships": "Avec les autres",
      "plan": "Propose un plan en trois étapes et précise ce qui peut changer.",
      "prototype": "Teste une première version avant de peaufiner ton idée.",
      "listen": "Demande si ton ami préfère une solution ou une oreille attentive.",
      "express": "Dis ce que tu ressens avant de deviner les besoins de l’autre.",
      "trademark": "Ce test est indépendant du questionnaire officiel MBTI®.",
      "resetConfirm": "Repartir de zéro ?",
      "viewInApp": "Voir dans l’appli"
    }
  },
  "es": {
    "title": "Test de personalidad gratis",
    "first": "Descubre",
    "second": "cómo eres",
    "intro": "¿Qué eliges primero al viajar, el destino o la compañía? Descubre tus puntos fuertes en las pequeñas decisiones de cada día.",
    "start": "Hacer el test",
    "duration": "40 preguntas · 5 min · Sin registro",
    "shuffle": "Sorpréndeme",
    "types": "Los 16 tipos",
    "choose": "De viaje con amigos, ¿qué frase dirías tú? Abre una tarjeta para leer la historia y probar un reto.",
    "game": "Juego sin puntos",
    "rain": "Llegas a la playa y empieza a diluviar.",
    "prompt": "¿Qué haces primero? Compara tu respuesta con la de un amigo.",
    "cover": "Buscar refugio",
    "coverText": "Bajo un toldo, todos pueden respirar. ¿Quién suele cuidar de ti así?",
    "photo": "Hacer una foto",
    "photoText": "La ciudad se ve al revés en un charco. ¿Qué título le pondrías a la foto?",
    "ask": "Preguntar al grupo",
    "askText": "Unos quieren dormir y otros caminar bajo la lluvia. Si os separáis, ¿qué eliges tú?",
    "reflection": "Tu respuesta puede cambiar con la compañía. Al leer el resultado, piensa en qué te reconoces hoy.",
    "prev": "Anterior",
    "next": "Siguiente",
    "home": "Inicio",
    "reset": "Reiniciar",
    "question": "Pregunta",
    "results": "Resultados",
    "strengths": "Fortaleza",
    "growthTips": "Pruébalo",
    "privacy": "Privacidad",
    "terms": "Condiciones",
    "contact": "Contacto",
    "enneagram": "Eneagrama",
    "stories": {
      "ENFP": {
        "quote": "¿Y si rodamos una peli aquí?",
        "strength": "Imaginación",
        "scene": "Un amigo se detiene ante un cine antiguo y ya imaginas un papel para cada persona.",
        "tip": "Graba diez segundos de tráiler con el móvil."
      },
      "INTJ": {
        "quote": "¿A qué hora se pone el sol?",
        "strength": "Previsión",
        "scene": "Calculas la salida desde la hora del atardecer y trazas otra ruta por si falla el autobús.",
        "tip": "Pregunta qué no se quiere perder cada persona."
      },
      "ISFP": {
        "quote": "Un minuto más con esta luz…",
        "strength": "Sensibilidad",
        "scene": "Cuando para la lluvia ves el reflejo rosa de los letreros en el suelo.",
        "tip": "Envía una foto con tres palabras sobre lo que sentiste."
      },
      "ESTJ": {
        "quote": "Yo saco los billetes. ¿Buscas sitio?",
        "strength": "Organización",
        "scene": "Quedan ocho minutos y enseguida ves qué tareas se pueden hacer a la vez.",
        "tip": "Deja que cada persona elija su tarea."
      },
      "INFP": {
        "quote": "Una postal para mi yo del futuro.",
        "strength": "Reflexión",
        "scene": "Una postal de una estación vacía te recuerda un sueño que habías dejado de lado.",
        "tip": "Dedica quince minutos a ese sueño esta semana."
      },
      "ENTP": {
        "quote": "¿Le damos la vuelta al mapa?",
        "strength": "Ingenio",
        "scene": "Hay colas por todas partes. Propones un concurso para encontrar la calle más tranquila.",
        "tip": "Prueba la idea diez minutos y luego pide opiniones."
      },
      "ISTJ": {
        "quote": "Los sábados sale antes el último tren.",
        "strength": "Rigor",
        "scene": "Una nota al pie del horario te recuerda otra excursión y ahorra al grupo una caminata nocturna.",
        "tip": "Revisa tres detalles clave y deja algo al azar."
      },
      "ESFP": {
        "quote": "¡Esta me la sé! ¿Bailamos?",
        "strength": "Espontaneidad",
        "scene": "Alguien marca el ritmo con el pie y tú conviertes el gesto en un paso de baile.",
        "tip": "Invita a escuchar desde un banco a quien prefiera quedarse al margen."
      },
      "ENFJ": {
        "quote": "¡Cuéntales lo de las estrellas!",
        "strength": "Motivación",
        "scene": "Se despeja el cielo y animas a una amiga a mostrar su constelación favorita.",
        "tip": "Reserva un minuto para contar tu propia historia."
      },
      "INTP": {
        "quote": "¿Por qué gira aquí el metro?",
        "strength": "Curiosidad",
        "scene": "Una curva en el plano te hace pensar en el cauce de un antiguo río.",
        "tip": "Apunta tu hipótesis antes de buscar un mapa histórico."
      },
      "ISFJ": {
        "quote": "Encontré aquel té que te gustaba.",
        "strength": "Atención",
        "scene": "Tras una larga caminata sorprendes a un amigo con el té que mencionó hace meses.",
        "tip": "Cuenta también qué te haría ilusión recibir."
      },
      "ESTP": {
        "quote": "¿Llegamos al ferry de las doce?",
        "strength": "Iniciativa",
        "scene": "Ves plazas libres, preguntas en taquilla y ganas una hora en la isla.",
        "tip": "Comprueba si el cambio le viene bien al grupo."
      },
      "INFJ": {
        "quote": "¿Te apetece descansar un rato?",
        "strength": "Empatía",
        "scene": "Quien ayer proponía mil planes hoy solo dice que le da igual. Buscas un momento a solas para preguntar.",
        "tip": "Expresa tu intuición como una pregunta abierta."
      },
      "ENTJ": {
        "quote": "Si vamos a la isla, ¿qué quitamos?",
        "strength": "Decisión",
        "scene": "Seis visitas en una tarde. Recortas el recorrido para dedicar tiempo a la favorita.",
        "tip": "Pregunta qué tenía de especial el lugar descartado."
      },
      "ISTP": {
        "quote": "Déjame ver esa rueda.",
        "strength": "Habilidad práctica",
        "scene": "La maleta se desvía. Giras las ruedas una por una hasta dar con un hilo en el eje.",
        "tip": "Comparte la pista que te llevó a la solución."
      },
      "ESFJ": {
        "quote": "¿Un sitio donde quepamos todos?",
        "strength": "Hospitalidad",
        "scene": "Antes de reservar piensas en quienes llegan tarde y en las opciones sin alcohol.",
        "tip": "Deja que otra persona organice la próxima cena."
      }
    },
    "ui": {
      "extroversion": "Extraversión",
      "introversion": "Introversión",
      "sensing": "Sensación",
      "intuition": "Intuición",
      "thinking": "Pensamiento",
      "feeling": "Sentimiento",
      "judging": "Juicio",
      "perceiving": "Percepción",
      "fourIndicators": "Cuatro preferencias",
      "careerAdvice": "En el trabajo",
      "relationships": "Relaciones",
      "plan": "Propón tres pasos y aclara cuáles pueden cambiar.",
      "prototype": "Prueba un prototipo antes de pulir la idea.",
      "listen": "Pregunta si tu amigo quiere ideas o que lo escuches.",
      "express": "Expresa cómo te sientes antes de anticipar lo que necesita la otra persona.",
      "trademark": "Este test no es la evaluación oficial MBTI®.",
      "resetConfirm": "¿Volver a empezar?",
      "viewInApp": "Ver en la app"
    }
  },
  "pt": {
    "title": "Teste de personalidade grátis",
    "first": "Descubra",
    "second": "seu jeito",
    "intro": "Na hora de viajar, você escolhe primeiro o destino ou a companhia? Veja o que suas pequenas escolhas revelam sobre seus talentos.",
    "start": "Fazer o teste",
    "duration": "40 perguntas · 5 min · Sem cadastro",
    "shuffle": "Surpreenda-me",
    "types": "Os 16 tipos",
    "choose": "Numa viagem entre amigos, qual frase seria sua? Abra um cartão e descubra uma história e um desafio.",
    "game": "Jogo sem pontuação",
    "rain": "Você chega à praia e cai um temporal.",
    "prompt": "O que faz primeiro? Compare sua resposta com a de um amigo.",
    "cover": "Procurar abrigo",
    "coverText": "Sob a marquise, todo mundo respira. Quem costuma cuidar de você assim?",
    "photo": "Fotografar a chuva",
    "photoText": "A cidade aparece de cabeça para baixo numa poça. Que título você daria à foto?",
    "ask": "Ouvir o grupo",
    "askText": "Metade quer cochilar, metade quer caminhar na chuva. Se o grupo se dividir, o que você prefere?",
    "reflection": "A resposta pode mudar conforme a companhia. Que parte do resultado combina com você hoje?",
    "prev": "Voltar",
    "next": "Avançar",
    "home": "Início",
    "reset": "Recomeçar",
    "question": "Pergunta",
    "results": "Resultados",
    "strengths": "Ponto forte",
    "growthTips": "Experimente",
    "privacy": "Privacidade",
    "terms": "Termos",
    "contact": "Contato",
    "enneagram": "Eneagrama",
    "stories": {
      "ENFP": {
        "quote": "E se a gente gravasse um filme aqui?",
        "strength": "Criatividade",
        "scene": "Um amigo para diante de um cinema antigo. Você já imagina um papel para cada pessoa.",
        "tip": "Grave dez segundos do trailer com o celular."
      },
      "INTJ": {
        "quote": "Que horas o sol se põe?",
        "strength": "Planejamento",
        "scene": "A partir do pôr do sol, você calcula a saída e traça outra rota se o ônibus atrasar.",
        "tip": "Pergunte a cada pessoa o que ela não quer perder."
      },
      "ISFP": {
        "quote": "Só mais um minuto com essa luz.",
        "strength": "Sensibilidade",
        "scene": "Depois da chuva, você repara no reflexo rosa do letreiro na calçada.",
        "tip": "Envie a foto com três palavras sobre o que sentiu."
      },
      "ESTJ": {
        "quote": "Eu compro as passagens. Você vê os lugares?",
        "strength": "Organização",
        "scene": "Faltam oito minutos e você identifica o que dá para fazer em paralelo.",
        "tip": "Deixe cada pessoa escolher uma tarefa."
      },
      "INFP": {
        "quote": "Um cartão para meu eu do futuro.",
        "strength": "Reflexão",
        "scene": "Uma estação vazia num cartão-postal traz de volta um sonho antigo.",
        "tip": "Reserve quinze minutos para esse sonho nesta semana."
      },
      "ENTP": {
        "quote": "Vamos virar o mapa de ponta-cabeça?",
        "strength": "Invenção",
        "scene": "Com filas por toda parte, você inventa uma disputa para achar a rua mais quieta.",
        "tip": "Teste a ideia por dez minutos e ouça o grupo."
      },
      "ISTJ": {
        "quote": "No sábado o último trem sai mais cedo.",
        "strength": "Atenção aos detalhes",
        "scene": "Uma nota no rodapé dos horários lembra um imprevisto antigo e salva a volta para casa.",
        "tip": "Confira três itens essenciais e deixe algo em aberto."
      },
      "ESFP": {
        "quote": "Conheço essa música! Vamos dançar?",
        "strength": "Espontaneidade",
        "scene": "Uma amiga bate o pé no ritmo da banda e você transforma o gesto em um passo.",
        "tip": "Convide quem prefere só ouvir para sentar com você."
      },
      "ENFJ": {
        "quote": "Conta aquela história das estrelas!",
        "strength": "Incentivo",
        "scene": "O céu abre e você convida um amigo a mostrar a constelação favorita dele.",
        "tip": "Guarde um minuto para contar sua própria história."
      },
      "INTP": {
        "quote": "Por que o metrô faz essa curva?",
        "strength": "Curiosidade",
        "scene": "Uma curva na linha do metrô faz você imaginar o caminho de um antigo rio.",
        "tip": "Anote seu palpite antes de buscar um mapa antigo."
      },
      "ISFJ": {
        "quote": "Achei aquele chá de que você gosta.",
        "strength": "Cuidado",
        "scene": "Depois da caminhada, você oferece o chá que uma amiga comentou meses atrás.",
        "tip": "Conte também o que gostaria de ganhar."
      },
      "ESTP": {
        "quote": "Será que dá para pegar a balsa agora?",
        "strength": "Iniciativa",
        "scene": "Você vê vagas, conversa com a equipe e ganha uma hora na ilha.",
        "tip": "Confira se o novo horário funciona para todos."
      },
      "INFJ": {
        "quote": "Quer fazer uma pausa?",
        "strength": "Empatia",
        "scene": "Quem sugeriu mil passeios ontem hoje só diz tanto faz. Você procura um momento a sós para conversar.",
        "tip": "Dê espaço para a pessoa corrigir sua impressão."
      },
      "ENTJ": {
        "quote": "Para ir à ilha, o que dá para cortar?",
        "strength": "Decisão",
        "scene": "Seis passeios numa tarde. Você encurta a rota para aproveitar melhor o favorito.",
        "tip": "Pergunte o que alguém mais queria ver na parada cortada."
      },
      "ISTP": {
        "quote": "Posso olhar essa rodinha?",
        "strength": "Praticidade",
        "scene": "A mala puxa para o lado. Você gira cada roda e acha um fio preso no eixo.",
        "tip": "Mostre a pista que levou à solução."
      },
      "ESFJ": {
        "quote": "Uma mesa para todo mundo?",
        "strength": "Acolhimento",
        "scene": "Ao reservar, você considera quem chega tarde e quem prefere bebidas sem álcool.",
        "tip": "Deixe outra pessoa organizar o próximo jantar."
      }
    },
    "ui": {
      "extroversion": "Extroversão",
      "introversion": "Introversão",
      "sensing": "Sensação",
      "intuition": "Intuição",
      "thinking": "Pensamento",
      "feeling": "Sentimento",
      "judging": "Julgamento",
      "perceiving": "Percepção",
      "fourIndicators": "Quatro preferências",
      "careerAdvice": "No trabalho",
      "relationships": "Relacionamentos",
      "plan": "Proponha três etapas e diga quais podem mudar.",
      "prototype": "Teste um protótipo antes de refinar a ideia.",
      "listen": "Pergunte se a pessoa quer sugestões ou só ser ouvida.",
      "express": "Diga o que sente antes de tentar adivinhar o que o outro precisa.",
      "trademark": "Este não é o teste oficial MBTI®.",
      "resetConfirm": "Recomeçar do zero?",
      "viewInApp": "Ver no app"
    }
  },
  "de": {
    "title": "Kostenloser Persönlichkeitstest",
    "first": "Was macht",
    "second": "dich aus?",
    "intro": "Was steht bei deiner Reise zuerst fest, das Ziel oder die Begleitung? Entdecke deine Stärken in kleinen Entscheidungen.",
    "start": "Test starten",
    "duration": "40 Fragen · 5 Min. · Ohne Anmeldung",
    "shuffle": "Überrasch mich",
    "types": "Die 16 Typen",
    "choose": "Mit Freunden unterwegs – welcher Satz könnte von dir sein? Öffne eine Karte für die Geschichte und eine kleine Aufgabe.",
    "game": "Spiel ohne Punkte",
    "rain": "Kaum am Strand, schon schüttet es.",
    "prompt": "Was machst du zuerst? Vergleicht eure Antworten.",
    "cover": "Schutz suchen",
    "coverText": "Unter dem Vordach atmen alle auf. Wer kümmert sich sonst so um dich?",
    "photo": "Ein Regenfoto machen",
    "photoText": "In einer Pfütze steht die Stadt kopf. Wie würdest du das Bild nennen?",
    "ask": "Die Runde fragen",
    "askText": "Schlafen oder im Regen spazieren? Wenn ihr euch aufteilt, wofür entscheidest du dich?",
    "reflection": "Mit anderen Menschen fällt deine Wahl vielleicht anders aus. Was passt heute zu dir?",
    "prev": "Zurück",
    "next": "Weiter",
    "home": "Startseite",
    "reset": "Neu starten",
    "question": "Frage",
    "results": "Ergebnisse",
    "strengths": "Stärke",
    "growthTips": "Probier es aus",
    "privacy": "Datenschutz",
    "terms": "Bedingungen",
    "contact": "Kontakt",
    "enneagram": "Enneagramm",
    "stories": {
      "ENFP": {
        "quote": "Drehen wir hier einen Film?",
        "strength": "Fantasie",
        "scene": "Vor einem alten Kino bleibt jemand stehen. Schon hast du für alle eine Rolle im Kopf.",
        "tip": "Dreh mit dem Handy zehn Sekunden für den Trailer."
      },
      "INTJ": {
        "quote": "Wann geht die Sonne unter?",
        "strength": "Weitblick",
        "scene": "Vom Sonnenuntergang aus planst du rückwärts und findest sogar eine Ersatzroute.",
        "tip": "Frag alle, was sie auf keinen Fall verpassen wollen."
      },
      "ISFP": {
        "quote": "Noch einen Moment in diesem Licht.",
        "strength": "Feingefühl",
        "scene": "Nach dem Regen entdeckst du rosa Neonlicht auf dem Pflaster.",
        "tip": "Schick das Foto mit drei Worten zu deiner Stimmung."
      },
      "ESTJ": {
        "quote": "Ich hole Tickets. Suchst du Plätze?",
        "strength": "Organisation",
        "scene": "Noch acht Minuten. Du siehst sofort, was gleichzeitig erledigt werden kann.",
        "tip": "Lass alle ihre Aufgabe selbst wählen."
      },
      "INFP": {
        "quote": "Eine Karte an mein späteres Ich.",
        "strength": "Selbstreflexion",
        "scene": "Ein leerer Bahnhof auf einer Postkarte weckt einen alten Traum.",
        "tip": "Nimm dir diese Woche eine Viertelstunde dafür."
      },
      "ENTP": {
        "quote": "Drehen wir die Karte um?",
        "strength": "Erfindergeist",
        "scene": "Überall Warteschlangen. Du machst die Suche nach der ruhigsten Straße zum Spiel.",
        "tip": "Probiert es zehn Minuten aus und stimmt dann ab."
      },
      "ISTJ": {
        "quote": "Samstags fährt der letzte Zug früher.",
        "strength": "Sorgfalt",
        "scene": "Eine Fußnote im Fahrplan erinnert dich an eine frühere Panne und rettet die Rückfahrt.",
        "tip": "Prüfe drei wichtige Punkte und lass eine Entscheidung offen."
      },
      "ESFP": {
        "quote": "Den Song kenne ich! Tanzen wir?",
        "strength": "Spontaneität",
        "scene": "Ein Fuß wippt zur Straßenmusik. Du machst daraus einen Tanzschritt.",
        "tip": "Biete jemandem an, gemeinsam von der Bank aus zuzuhören."
      },
      "ENFJ": {
        "quote": "Erzähl ihnen von den Sternen!",
        "strength": "Ermutigung",
        "scene": "Der Himmel klart auf. Du lädst eine Freundin ein, ihr Lieblingssternbild zu zeigen.",
        "tip": "Nimm dir auch Zeit für deine eigene Geschichte."
      },
      "INTP": {
        "quote": "Warum macht die Bahn hier einen Bogen?",
        "strength": "Neugier",
        "scene": "Eine Kurve im Streckennetz bringt dich auf die Spur eines alten Flussbetts.",
        "tip": "Schreib deine Vermutung auf, bevor du nachforschst."
      },
      "ISFJ": {
        "quote": "Ich habe deinen Lieblingstee gefunden.",
        "strength": "Aufmerksamkeit",
        "scene": "Nach der Wanderung überraschst du jemanden mit einem Tee aus einem Gespräch vor Monaten.",
        "tip": "Sag auch, worüber du dich freuen würdest."
      },
      "ESTP": {
        "quote": "Schaffen wir die frühere Fähre?",
        "strength": "Tatkraft",
        "scene": "Du siehst freie Plätze, fragst nach und gewinnst eine Stunde auf der Insel.",
        "tip": "Prüfe kurz, ob die Änderung für alle passt."
      },
      "INFJ": {
        "quote": "Brauchst du eine Pause?",
        "strength": "Einfühlung",
        "scene": "Gestern voller Ideen, heute ist alles egal. Du fragst unter vier Augen nach.",
        "tip": "Formuliere deine Vermutung als offene Frage."
      },
      "ENTJ": {
        "quote": "Was streichen wir für die Insel?",
        "strength": "Entschlusskraft",
        "scene": "Sechs Ziele an einem Nachmittag. Du kürzt den Weg, damit Zeit fürs Wichtigste bleibt.",
        "tip": "Frag nach dem Reiz des gestrichenen Ziels."
      },
      "ISTP": {
        "quote": "Zeig mal die Rolle.",
        "strength": "Geschick",
        "scene": "Der Koffer zieht nach links. Du prüfst jede Rolle und findest einen Faden an der Achse.",
        "tip": "Zeig anderen den entscheidenden Hinweis."
      },
      "ESFJ": {
        "quote": "Ein Tisch für alle?",
        "strength": "Gastfreundschaft",
        "scene": "Beim Reservieren denkst du an späte Ankünfte und alkoholfreie Getränke.",
        "tip": "Lass beim nächsten Mal jemand anderen einladen."
      }
    },
    "ui": {
      "extroversion": "Extraversion",
      "introversion": "Introversion",
      "sensing": "Wahrnehmung",
      "intuition": "Intuition",
      "thinking": "Denken",
      "feeling": "Fühlen",
      "judging": "Urteilen",
      "perceiving": "Erkunden",
      "fourIndicators": "Vier Präferenzen",
      "careerAdvice": "Im Beruf",
      "relationships": "Beziehungen",
      "plan": "Skizziere drei Schritte und markiere, was flexibel bleibt.",
      "prototype": "Teste einen Entwurf, bevor du die Details ausarbeitest.",
      "listen": "Frag, ob dein Gegenüber Ideen braucht oder einfach erzählen möchte.",
      "express": "Sag, wie es dir geht, bevor du die Wünsche anderer errätst.",
      "trademark": "Dies ist kein offizieller MBTI®-Test.",
      "resetConfirm": "Von vorn beginnen?",
      "viewInApp": "In der App ansehen"
    }
  },
  "it": {
    "title": "Test della personalità gratuito",
    "first": "Scopri",
    "second": "chi sei",
    "intro": "Quando parti scegli prima la meta o la compagnia? Scopri i tuoi punti di forza nelle piccole scelte di ogni giorno.",
    "start": "Inizia il test",
    "duration": "40 domande · 5 min · Senza registrazione",
    "shuffle": "Sorprendimi",
    "types": "I 16 tipi",
    "choose": "In viaggio con gli amici, quale frase diresti tu? Apri una carta per leggere la storia e provare una sfida.",
    "game": "Gioco senza punti",
    "rain": "Arrivi in spiaggia e diluvia.",
    "prompt": "Cosa fai per prima cosa? Confronta la risposta con un amico.",
    "cover": "Cerco riparo",
    "coverText": "Sotto una tettoia tutti tirano il fiato. Chi si prende cura di te così?",
    "photo": "Scatto una foto",
    "photoText": "La città si capovolge in una pozzanghera. Che titolo daresti alla foto?",
    "ask": "Chiedo agli altri",
    "askText": "Un pisolino o una passeggiata sotto la pioggia? Se vi dividete, cosa scegli?",
    "reflection": "La risposta può cambiare con la compagnia. In quale parte del risultato ti riconosci oggi?",
    "prev": "Indietro",
    "next": "Avanti",
    "home": "Home",
    "reset": "Ricomincia",
    "question": "Domanda",
    "results": "Risultati",
    "strengths": "Punto di forza",
    "growthTips": "Prova oggi",
    "privacy": "Privacy",
    "terms": "Condizioni",
    "contact": "Contatti",
    "enneagram": "Enneagramma",
    "stories": {
      "ENFP": {
        "quote": "Giriamo un film qui?",
        "strength": "Fantasia",
        "scene": "Un amico si ferma davanti a un vecchio cinema e immagini già una parte per ciascuno.",
        "tip": "Gira dieci secondi di trailer con il telefono."
      },
      "INTJ": {
        "quote": "A che ora tramonta il sole?",
        "strength": "Lungimiranza",
        "scene": "Parti dal tramonto per calcolare la partenza e trovi anche un percorso alternativo.",
        "tip": "Chiedi a tutti cosa non vogliono perdere."
      },
      "ISFP": {
        "quote": "Ancora un minuto con questa luce.",
        "strength": "Sensibilità",
        "scene": "Dopo il temporale noti il riflesso rosa delle insegne sul selciato.",
        "tip": "Invia la foto con tre parole su ciò che hai provato."
      },
      "ESTJ": {
        "quote": "Prendo i biglietti. Cerchi i posti?",
        "strength": "Organizzazione",
        "scene": "Mancano otto minuti. Vedi subito cosa si può fare in parallelo.",
        "tip": "Lascia che ciascuno scelga un compito."
      },
      "INFP": {
        "quote": "Una cartolina al mio io futuro.",
        "strength": "Introspezione",
        "scene": "La foto di una stazione vuota risveglia un sogno dimenticato.",
        "tip": "Dedicagli un quarto d’ora questa settimana."
      },
      "ENTP": {
        "quote": "Capovolgiamo la mappa?",
        "strength": "Inventiva",
        "scene": "Code ovunque. Proponi una gara per scovare la via più silenziosa.",
        "tip": "Provate per dieci minuti e poi votate."
      },
      "ISTJ": {
        "quote": "Il sabato l’ultimo treno parte prima.",
        "strength": "Precisione",
        "scene": "Una nota in fondo all’orario ti ricorda un vecchio imprevisto e salva il rientro.",
        "tip": "Verifica tre cose essenziali e lascia spazio al caso."
      },
      "ESFP": {
        "quote": "La conosco! Balliamo?",
        "strength": "Spontaneità",
        "scene": "Un’amica tiene il ritmo con il piede. Tu trasformi quel gesto in un passo di danza.",
        "tip": "Proponi anche di ascoltare insieme dalla panchina."
      },
      "ENFJ": {
        "quote": "Racconta quella storia sulle stelle!",
        "strength": "Incoraggiamento",
        "scene": "Il cielo si apre. Inviti un amico a mostrare la sua costellazione preferita.",
        "tip": "Trova un minuto per raccontare anche la tua storia."
      },
      "INTP": {
        "quote": "Perché la metro curva qui?",
        "strength": "Curiosità",
        "scene": "Una curva sulla mappa ti fa immaginare il letto di un antico fiume.",
        "tip": "Scrivi la tua ipotesi prima di cercare una vecchia mappa."
      },
      "ISFJ": {
        "quote": "Ho trovato il tuo tè preferito.",
        "strength": "Premura",
        "scene": "Dopo la passeggiata offri il tè di cui un’amica parlava mesi fa.",
        "tip": "Di’ anche cosa farebbe piacere a te."
      },
      "ESTP": {
        "quote": "Prendiamo il traghetto prima?",
        "strength": "Iniziativa",
        "scene": "Vedi posti liberi, chiedi al personale e guadagni un’ora sull’isola.",
        "tip": "Controlla che il cambio vada bene a tutti."
      },
      "INFJ": {
        "quote": "Ti va una pausa?",
        "strength": "Empatia",
        "scene": "Chi ieri aveva mille idee oggi lascia ogni scelta agli altri. Cerchi un momento per parlarne in privato.",
        "tip": "Lascia spazio a chi vuole correggere la tua impressione."
      },
      "ENTJ": {
        "quote": "Cosa saltiamo per vedere l’isola?",
        "strength": "Decisione",
        "scene": "Sei tappe in un pomeriggio. Accorci il giro per dare spazio alla preferita.",
        "tip": "Chiedi cosa piaceva della tappa esclusa."
      },
      "ISTP": {
        "quote": "Mi fai vedere la ruota?",
        "strength": "Manualità",
        "scene": "La valigia tira a sinistra. Provi ogni ruota e trovi un filo intorno all’asse.",
        "tip": "Mostra agli altri l’indizio decisivo."
      },
      "ESFJ": {
        "quote": "Un tavolo per tutti?",
        "strength": "Accoglienza",
        "scene": "Quando prenoti pensi a chi arriva tardi e alle bevande analcoliche.",
        "tip": "Lascia organizzare la prossima cena a qualcun altro."
      }
    },
    "ui": {
      "extroversion": "Estroversione",
      "introversion": "Introversione",
      "sensing": "Sensazione",
      "intuition": "Intuizione",
      "thinking": "Pensiero",
      "feeling": "Sentimento",
      "judging": "Giudizio",
      "perceiving": "Percezione",
      "fourIndicators": "Quattro preferenze",
      "careerAdvice": "Al lavoro",
      "relationships": "Relazioni",
      "plan": "Proponi tre passi e chiarisci cosa può cambiare.",
      "prototype": "Prova una bozza prima di perfezionare i dettagli.",
      "listen": "Chiedi se il tuo amico cerca idee o ascolto.",
      "express": "Esprimi ciò che senti prima di indovinare i bisogni degli altri.",
      "trademark": "Questo test non è la valutazione ufficiale MBTI®.",
      "resetConfirm": "Ricominciare da zero?",
      "viewInApp": "Apri nell’app"
    }
  },
  "id": {
    "title": "Tes kepribadian gratis",
    "first": "Kenali",
    "second": "dirimu",
    "intro": "Saat merencanakan liburan, kamu pilih tujuan atau teman perjalanan dulu? Temukan kekuatanmu lewat pilihan sehari-hari.",
    "start": "Mulai tes",
    "duration": "40 pertanyaan · 5 menit · Tanpa daftar",
    "shuffle": "Pilih acak",
    "types": "16 tipe kepribadian",
    "choose": "Saat liburan bersama teman, kalimat mana yang paling mirip ucapanmu? Buka kartu untuk membaca cerita dan mencoba tantangan.",
    "game": "Permainan tanpa skor",
    "rain": "Baru sampai pantai, hujan deras!",
    "prompt": "Apa yang kamu lakukan dulu? Bandingkan pilihanmu dengan teman.",
    "cover": "Cari tempat berteduh",
    "coverText": "Semua bisa bernapas lega di bawah atap. Siapa yang biasanya memperhatikanmu seperti ini?",
    "photo": "Memotret hujan",
    "photoText": "Kota terlihat terbalik di genangan air. Apa judul fotomu?",
    "ask": "Tanya teman-teman",
    "askText": "Ada yang mau tidur, ada yang mau jalan di tengah hujan. Kalau berpencar, kamu ikut yang mana?",
    "reflection": "Pilihanmu bisa berubah tergantung teman perjalanan. Bagian mana dari hasil tes yang paling cocok denganmu hari ini?",
    "prev": "Kembali",
    "next": "Lanjut",
    "home": "Beranda",
    "reset": "Ulangi",
    "question": "Pertanyaan",
    "results": "Hasil",
    "strengths": "Kekuatan",
    "growthTips": "Coba hari ini",
    "privacy": "Privasi",
    "terms": "Ketentuan",
    "contact": "Kontak",
    "enneagram": "Enneagram",
    "stories": {
      "ENFP": {
        "quote": "Gimana kalau kita bikin film di sini?",
        "strength": "Imajinasi",
        "scene": "Temanmu berhenti di depan bioskop tua. Kamu langsung membayangkan peran untuk setiap orang.",
        "tip": "Rekam cuplikan sepuluh detik dengan ponsel."
      },
      "INTJ": {
        "quote": "Matahari terbenam jam berapa?",
        "strength": "Perencanaan",
        "scene": "Dari waktu senja, kamu menghitung jam berangkat dan menyiapkan rute cadangan.",
        "tip": "Tanya momen apa yang paling ditunggu tiap teman."
      },
      "ISFP": {
        "quote": "Sebentar, cahayanya bagus banget.",
        "strength": "Kepekaan",
        "scene": "Sehabis hujan kamu melihat pantulan neon merah muda di trotoar.",
        "tip": "Kirim foto dengan tiga kata tentang perasaanmu."
      },
      "ESTJ": {
        "quote": "Aku beli tiket, kamu cari kursi ya?",
        "strength": "Koordinasi",
        "scene": "Waktu tinggal delapan menit. Kamu langsung tahu tugas mana yang bisa dilakukan bersamaan.",
        "tip": "Biarkan teman memilih tugas sendiri."
      },
      "INFP": {
        "quote": "Kartu pos untuk diriku di masa depan.",
        "strength": "Refleksi",
        "scene": "Gambar stasiun sepi mengingatkanmu pada impian lama.",
        "tip": "Luangkan lima belas menit minggu ini untuk impian itu."
      },
      "ENTP": {
        "quote": "Coba balik petanya!",
        "strength": "Kreativitas",
        "scene": "Antrean di mana-mana. Kamu mengusulkan lomba mencari jalan paling sepi.",
        "tip": "Coba sepuluh menit lalu minta pendapat teman."
      },
      "ISTJ": {
        "quote": "Sabtu kereta terakhir lebih awal.",
        "strength": "Ketelitian",
        "scene": "Catatan kecil di jadwal mengingatkanmu pada pengalaman lalu dan menyelamatkan perjalanan pulang.",
        "tip": "Periksa tiga hal utama dan sisakan satu kejutan."
      },
      "ESFP": {
        "quote": "Aku tahu lagunya! Ayo joget!",
        "strength": "Spontanitas",
        "scene": "Kaki temanmu mengikuti irama musik jalanan. Kamu mengubahnya jadi gerakan tari.",
        "tip": "Ajak juga teman yang ingin mendengarkan sambil duduk."
      },
      "ENFJ": {
        "quote": "Ceritakan soal bintang itu, dong!",
        "strength": "Dukungan",
        "scene": "Langit cerah. Kamu mengajak teman menunjukkan rasi bintang kesukaannya.",
        "tip": "Sisakan waktu untuk ceritamu sendiri."
      },
      "INTP": {
        "quote": "Kenapa relnya belok di sini?",
        "strength": "Rasa ingin tahu",
        "scene": "Lengkungan rel di peta membuatmu membayangkan bekas aliran sungai.",
        "tip": "Catat dugaanmu sebelum mencari peta lama."
      },
      "ISFJ": {
        "quote": "Ketemu teh favoritmu!",
        "strength": "Perhatian",
        "scene": "Setelah berjalan jauh, kamu menyuguhkan teh yang disebut temanmu beberapa bulan lalu.",
        "tip": "Ceritakan juga apa yang kamu sukai."
      },
      "ESTP": {
        "quote": "Masih bisa naik feri yang ini?",
        "strength": "Inisiatif",
        "scene": "Kamu melihat kursi kosong, bertanya ke petugas dan mendapat satu jam tambahan di pulau.",
        "tip": "Pastikan jadwal baru cocok untuk semua."
      },
      "INFJ": {
        "quote": "Mau istirahat sebentar?",
        "strength": "Empati",
        "scene": "Teman yang kemarin penuh ide sekarang hanya bilang terserah. Kamu mengajaknya bicara berdua.",
        "tip": "Beri dia kesempatan untuk mengoreksi dugaanmu."
      },
      "ENTJ": {
        "quote": "Demi ke pulau, kita lewati apa?",
        "strength": "Ketegasan",
        "scene": "Enam tujuan dalam satu sore. Kamu memangkas rute agar tempat favorit mendapat cukup waktu.",
        "tip": "Tanyakan apa yang menarik dari tempat yang dicoret."
      },
      "ISTP": {
        "quote": "Coba kulihat rodanya.",
        "strength": "Keterampilan praktis",
        "scene": "Koper miring ke kiri. Kamu memutar setiap roda dan menemukan benang terlilit di poros.",
        "tip": "Tunjukkan petunjuk yang membantumu."
      },
      "ESFJ": {
        "quote": "Cari meja buat kita semua, yuk.",
        "strength": "Keramahan",
        "scene": "Saat memesan meja kamu memikirkan teman yang datang terlambat dan pilihan minuman tanpa alkohol.",
        "tip": "Biarkan teman lain mengatur makan malam berikutnya."
      }
    },
    "ui": {
      "extroversion": "Ekstroversi",
      "introversion": "Introversi",
      "sensing": "Pengindraan",
      "intuition": "Intuisi",
      "thinking": "Pemikiran",
      "feeling": "Perasaan",
      "judging": "Penilaian",
      "perceiving": "Persepsi",
      "fourIndicators": "Empat preferensi",
      "careerAdvice": "Di tempat kerja",
      "relationships": "Hubungan",
      "plan": "Usulkan tiga langkah dan tandai mana yang bisa berubah.",
      "prototype": "Uji rancangan awal sebelum menyempurnakan detail.",
      "listen": "Tanyakan apakah temanmu ingin saran atau hanya ingin didengar.",
      "express": "Ungkapkan perasaanmu sebelum menebak kebutuhan orang lain.",
      "trademark": "Ini bukan tes resmi MBTI®.",
      "resetConfirm": "Mulai lagi dari awal?",
      "viewInApp": "Buka di aplikasi"
    }
  },
  "ko": {
    "title": "무료 성격 검사",
    "first": "몰랐던 나를",
    "second": "만나 봐요",
    "intro": "여행을 계획할 때 어디로 갈지, 누구와 갈지 무엇부터 정하나요? 일상의 작은 선택에서 나만의 강점을 찾아보세요.",
    "start": "검사 시작",
    "duration": "40문항 · 약 5분 · 가입 없이",
    "shuffle": "무작위로 보기",
    "types": "16가지 성격 유형",
    "choose": "친구들과 여행을 떠났어요. 어떤 말이 가장 나답나요? 카드를 열고 이야기와 오늘의 미션을 확인해 보세요.",
    "game": "점수 없는 미니 게임",
    "rain": "바다에 도착하자마자 폭우가 쏟아져요.",
    "prompt": "가장 먼저 무엇을 할까요? 친구와 답을 비교해 보세요.",
    "cover": "비를 피할 곳 찾기",
    "coverText": "처마 밑에서 다들 한숨 돌렸어요. 평소에 나를 이렇게 챙겨 주는 사람은 누구인가요?",
    "photo": "빗속 풍경 찍기",
    "photoText": "물웅덩이에 도시가 거꾸로 비쳐요. 이 사진에 어떤 제목을 붙일까요?",
    "ask": "친구들에게 물어보기",
    "askText": "낮잠을 자자는 쪽과 빗속을 걷자는 쪽이 반반이에요. 따로 움직인다면 나는 어느 쪽인가요?",
    "reflection": "함께하는 사람에 따라 선택은 달라져요. 검사 결과에서 오늘의 나와 닮은 부분을 찾아보세요.",
    "prev": "이전",
    "next": "다음",
    "home": "홈",
    "reset": "다시 시작",
    "question": "질문",
    "results": "검사 결과",
    "strengths": "강점",
    "growthTips": "오늘의 미션",
    "privacy": "개인정보 처리방침",
    "terms": "이용약관",
    "contact": "문의",
    "enneagram": "에니어그램",
    "stories": {
      "ENFP": {
        "quote": "여기서 영화 한 편 찍을까?",
        "strength": "상상력",
        "scene": "친구가 오래된 극장 앞에 멈추자 벌써 각자 맡을 배역이 떠올라요.",
        "tip": "휴대폰으로 10초짜리 예고편을 찍어 보세요."
      },
      "INTJ": {
        "quote": "해가 몇 시에 지지?",
        "strength": "계획력",
        "scene": "일몰 시각부터 거꾸로 계산해 출발 시간과 대체 경로까지 정해요.",
        "tip": "각자 꼭 보고 싶은 것 한 가지를 물어보세요."
      },
      "ISFP": {
        "quote": "이 빛을 조금만 더 보고 싶어.",
        "strength": "감수성",
        "scene": "비가 그친 뒤 보도에 비친 분홍빛 간판을 발견해요.",
        "tip": "사진에 지금 기분을 세 단어로 적어 보내세요."
      },
      "ESTJ": {
        "quote": "내가 표 살게. 자리 좀 맡아 줄래?",
        "strength": "조율 능력",
        "scene": "출발까지 8분. 동시에 할 수 있는 일이 눈에 들어와요.",
        "tip": "각자 원하는 역할을 고르게 해 보세요."
      },
      "INFP": {
        "quote": "미래의 나에게 엽서를 쓰자.",
        "strength": "성찰",
        "scene": "텅 빈 역이 그려진 엽서를 보며 잊고 지낸 꿈을 떠올려요.",
        "tip": "이번 주에 그 꿈을 위해 15분을 비워 두세요."
      },
      "ENTP": {
        "quote": "지도를 거꾸로 볼까?",
        "strength": "발상의 전환",
        "scene": "어디든 줄이 길자 가장 한적한 골목 찾기 대회를 제안해요.",
        "tip": "10분만 해 보고 계속할지 투표해 보세요."
      },
      "ISTJ": {
        "quote": "토요일엔 막차가 일러.",
        "strength": "꼼꼼함",
        "scene": "시간표 아래 작은 글씨를 보고 지난 여행을 떠올려 막차를 놓치지 않아요.",
        "tip": "세 가지만 확인하고 하나는 즉흥적으로 정해 보세요."
      },
      "ESFP": {
        "quote": "이 노래 알아! 같이 춤출래?",
        "strength": "순발력",
        "scene": "거리 공연에 맞춰 까딱이는 친구의 발끝을 보고 춤으로 이어 가요.",
        "tip": "벤치에 앉아 같이 듣자고도 해 보세요."
      },
      "ENFJ": {
        "quote": "그 별 이야기 들려줘!",
        "strength": "격려",
        "scene": "하늘이 개자 친구가 좋아하는 별자리를 소개할 기회를 만들어요.",
        "tip": "내 이야기도 하나 꺼내 보세요."
      },
      "INTP": {
        "quote": "왜 여기서 선로가 휘지?",
        "strength": "호기심",
        "scene": "노선도에서 곡선을 보고 옛날에 강이 흐르던 곳인지 궁금해져요.",
        "tip": "옛 지도를 찾기 전에 추측을 적어 보세요."
      },
      "ISFJ": {
        "quote": "네가 좋아하는 차 찾았어.",
        "strength": "세심함",
        "scene": "한참 걸은 친구에게 몇 달 전에 맛있다던 차를 건네요.",
        "tip": "나도 무엇을 받으면 기쁠지 말해 보세요."
      },
      "ESTP": {
        "quote": "앞 배 탈 수 있을까?",
        "strength": "실행력",
        "scene": "빈자리를 보고 바로 물어본 덕에 섬에서 보낼 시간이 한 시간 늘어요.",
        "tip": "시간을 바꿔도 다들 괜찮은지 확인하세요."
      },
      "INFJ": {
        "quote": "잠깐 쉬고 싶어?",
        "strength": "공감",
        "scene": "어제까지 신나게 제안하던 친구가 오늘은 뭐든 좋다고만 해서 조용히 말을 건네요.",
        "tip": "내 짐작이 틀렸다면 말해 달라고 덧붙여 보세요."
      },
      "ENTJ": {
        "quote": "섬에 가려면 뭘 뺄까?",
        "strength": "결단력",
        "scene": "오후에만 여섯 곳. 가장 기대되는 곳에서 오래 머물도록 동선을 줄여요.",
        "tip": "빠진 장소에서 무엇을 보고 싶었는지 물어보세요."
      },
      "ISTP": {
        "quote": "바퀴 좀 볼게.",
        "strength": "문제 해결력",
        "scene": "캐리어가 기울자 바퀴를 하나씩 돌려 축에 감긴 실을 찾아내요.",
        "tip": "결정적인 단서를 친구에게 알려 주세요."
      },
      "ESFJ": {
        "quote": "다 같이 앉을 자리 있을까?",
        "strength": "배려",
        "scene": "식당을 예약하며 늦는 친구와 술을 마시지 않는 친구까지 떠올려요.",
        "tip": "다음 저녁은 다른 친구에게 맡겨 보세요."
      }
    },
    "ui": {
      "extroversion": "외향",
      "introversion": "내향",
      "sensing": "감각",
      "intuition": "직관",
      "thinking": "사고",
      "feeling": "감정",
      "judging": "판단",
      "perceiving": "인식",
      "fourIndicators": "네 가지 선호 경향",
      "careerAdvice": "일할 때",
      "relationships": "인간관계",
      "plan": "세 단계로 계획을 세우고 바꿀 수 있는 부분을 표시하세요.",
      "prototype": "세부 사항을 다듬기 전에 초안을 시험해 보세요.",
      "listen": "친구에게 조언이 필요한지, 그냥 들어주면 좋을지 물어보세요.",
      "express": "상대의 마음을 짐작하기 전에 내 기분부터 말해 보세요.",
      "trademark": "공식 MBTI® 검사가 아닙니다.",
      "resetConfirm": "처음부터 다시 시작할까요?",
      "viewInApp": "앱에서 보기"
    }
  },
  "zh": {
    "title": "免费性格测试",
    "first": "遇见另一个",
    "second": "自己",
    "intro": "计划旅行时，你先选目的地，还是先想和谁去？从日常的小选择里，发现自己的长处。",
    "start": "开始测试",
    "duration": "40 题 · 约 5 分钟 · 无需注册",
    "shuffle": "随机看看",
    "types": "16 种性格类型",
    "choose": "和朋友一起旅行，哪句话最像你说的？点开卡片，读一段故事，试试今天的小挑战。",
    "game": "不计分的小游戏",
    "rain": "刚到海边，突然下起大雨。",
    "prompt": "你会先做什么？选一个答案，和朋友比一比。",
    "cover": "先找地方躲雨",
    "coverText": "大家在屋檐下松了一口气。平时谁会这样照顾你？",
    "photo": "拍一张雨景",
    "photoText": "水洼里映着倒过来的城市。你会给这张照片起什么名字？",
    "ask": "问问大家的想法",
    "askText": "一半人想睡午觉，一半人想冒雨散步。如果可以分头行动，你想去哪边？",
    "reflection": "同行的人不同，你的答案也可能改变。读完结果，想想哪些地方最像今天的你。",
    "prev": "上一个",
    "next": "下一个",
    "home": "首页",
    "reset": "重新开始",
    "question": "问题",
    "results": "测试结果",
    "strengths": "长处",
    "growthTips": "今天试试",
    "privacy": "隐私政策",
    "terms": "使用条款",
    "contact": "联系我们",
    "enneagram": "九型人格",
    "stories": {
      "ENFP": {
        "quote": "在这里拍部电影怎么样？",
        "strength": "想象力",
        "scene": "朋友在老电影院前停下脚步，你已经想好了每个人的角色。",
        "tip": "用手机拍一段十秒钟的预告片。"
      },
      "INTJ": {
        "quote": "几点日落？",
        "strength": "规划能力",
        "scene": "从日落时间往前推，你算出出发时间，还准备了备用路线。",
        "tip": "问问每个人最不想错过什么。"
      },
      "ISFP": {
        "quote": "好美的光，再看一会儿吧。",
        "strength": "感受力",
        "scene": "雨停了，你注意到路面上映着粉色的霓虹灯。",
        "tip": "分享照片时，用三个词说说当时的心情。"
      },
      "ESTJ": {
        "quote": "我买票，你找座位好吗？",
        "strength": "协调能力",
        "scene": "离发车还有八分钟，你一眼就看出哪些事可以同时做。",
        "tip": "让每个人自己挑一项任务。"
      },
      "INFP": {
        "quote": "给未来的自己寄张明信片吧。",
        "strength": "自省",
        "scene": "明信片上空荡荡的车站，让你想起了搁置已久的梦想。",
        "tip": "这周留十五分钟给那个梦想。"
      },
      "ENTP": {
        "quote": "把地图倒过来看看？",
        "strength": "创意",
        "scene": "到处都在排队，你提议比赛寻找最安静的小巷。",
        "tip": "先玩十分钟，再投票决定是否继续。"
      },
      "ISTJ": {
        "quote": "周六末班车更早。",
        "strength": "细心",
        "scene": "时刻表下的一行小字让你想起上次的教训，大家顺利赶上了车。",
        "tip": "确认三件要紧的事，留一件临时决定。"
      },
      "ESFP": {
        "quote": "这首我会！一起跳吗？",
        "strength": "感染力",
        "scene": "朋友跟着街头乐队打拍子，你把这个小动作变成了舞步。",
        "tip": "也可以邀请朋友坐在长椅上一起听。"
      },
      "ENFJ": {
        "quote": "快讲讲你说的那颗星！",
        "strength": "鼓励他人",
        "scene": "云散了，你给朋友创造机会，介绍最喜欢的星座。",
        "tip": "也留一分钟讲自己的故事。"
      },
      "INTP": {
        "quote": "地铁为什么在这里拐弯？",
        "strength": "好奇心",
        "scene": "线路图上的弧线让你猜想这里以前是不是有条河。",
        "tip": "翻老地图之前先写下自己的猜测。"
      },
      "ISFJ": {
        "quote": "找到你喜欢的茶了！",
        "strength": "体贴",
        "scene": "走了半天，你递给朋友几个月前随口夸过的茶。",
        "tip": "也说说自己收到什么会开心。"
      },
      "ESTP": {
        "quote": "能赶上前一班船吗？",
        "strength": "行动力",
        "scene": "你发现还有空位，立刻去问，让大家在岛上多玩了一小时。",
        "tip": "确认一下改时间对大家是否方便。"
      },
      "INFJ": {
        "quote": "想休息一会儿吗？",
        "strength": "同理心",
        "scene": "昨天还兴致勃勃的朋友今天只说随便，你找机会私下问候。",
        "tip": "给对方留出纠正你猜测的空间。"
      },
      "ENTJ": {
        "quote": "要去岛上，哪站可以跳过？",
        "strength": "决断力",
        "scene": "一个下午六个景点，你缩短路线，把时间留给最期待的地方。",
        "tip": "问问朋友原本想在被删掉的那站看什么。"
      },
      "ISTP": {
        "quote": "让我看看轮子。",
        "strength": "动手能力",
        "scene": "行李箱总往左偏，你逐个转动轮子，找到了缠在轴上的线。",
        "tip": "把帮你找到原因的线索告诉朋友。"
      },
      "ESFJ": {
        "quote": "找个大家都能坐下的地方吧？",
        "strength": "周到",
        "scene": "订餐厅时，你想到晚到的朋友，也看了看无酒精饮料的选择。",
        "tip": "下次让别人安排晚餐，自己也当一回客人。"
      }
    },
    "ui": {
      "extroversion": "外向",
      "introversion": "内向",
      "sensing": "实感",
      "intuition": "直觉",
      "thinking": "思考",
      "feeling": "情感",
      "judging": "判断",
      "perceiving": "知觉",
      "fourIndicators": "四种偏好",
      "careerAdvice": "工作中",
      "relationships": "人际关系",
      "plan": "把计划分成三步，标出哪些可以调整。",
      "prototype": "先试试初稿，再打磨细节。",
      "listen": "先问问朋友是想听建议，还是想找人聊聊。",
      "express": "猜测对方的需求之前，先说说自己的感受。",
      "trademark": "本测试并非官方 MBTI® 测评。",
      "resetConfirm": "要从头开始吗？",
      "viewInApp": "在应用中查看"
    }
  },
  "zh_hant": {
    "title": "免費性格測驗",
    "first": "遇見另一個",
    "second": "自己",
    "intro": "規劃旅行時，你先選目的地，還是先想和誰去？從日常的小選擇裡，發現自己的長處。",
    "start": "開始測驗",
    "duration": "40 題 · 約 5 分鐘 · 免註冊",
    "shuffle": "隨機看看",
    "types": "16 種性格類型",
    "choose": "和朋友一起旅行，哪句話最像你說的？點開卡片，讀一段故事，試試今天的小挑戰。",
    "game": "不計分的小遊戲",
    "rain": "剛到海邊，突然下起大雨。",
    "prompt": "你會先做什麼？選一個答案，和朋友比一比。",
    "cover": "先找地方躲雨",
    "coverText": "大家在屋簷下鬆了一口氣。平時誰會這樣照顧你？",
    "photo": "拍一張雨景",
    "photoText": "水窪裡映著倒過來的城市。你會給這張照片起什麼名字？",
    "ask": "問問大家的想法",
    "askText": "一半人想睡午覺，一半人想冒雨散步。如果可以分頭行動，你想去哪邊？",
    "reflection": "同行的人不同，你的答案也可能改變。讀完結果，想想哪些地方最像今天的你。",
    "prev": "上一個",
    "next": "下一個",
    "home": "首頁",
    "reset": "重新開始",
    "question": "問題",
    "results": "測驗結果",
    "strengths": "長處",
    "growthTips": "今天試試",
    "privacy": "隱私政策",
    "terms": "使用條款",
    "contact": "聯絡我們",
    "enneagram": "九型人格",
    "stories": {
      "ENFP": {
        "quote": "在這裡拍部電影怎麼樣？",
        "strength": "想象力",
        "scene": "朋友在老電影院前停下腳步，你已經想好了每個人的角色。",
        "tip": "用手機拍一段十秒鐘的預告片。"
      },
      "INTJ": {
        "quote": "幾點日落？",
        "strength": "規劃能力",
        "scene": "從日落時間往前推，你算出出發時間，還準備了備用路線。",
        "tip": "問問每個人最不想錯過什麼。"
      },
      "ISFP": {
        "quote": "好美的光，再看一會兒吧。",
        "strength": "感受力",
        "scene": "雨停了，你注意到路面上映著粉色的霓虹燈。",
        "tip": "分享照片時，用三個詞說說當時的心情。"
      },
      "ESTJ": {
        "quote": "我買票，你找座位好嗎？",
        "strength": "協調能力",
        "scene": "離發車還有八分鐘，你一眼就看出哪些事可以同時做。",
        "tip": "讓每個人自己挑一項任務。"
      },
      "INFP": {
        "quote": "給未來的自己寄張明信片吧。",
        "strength": "自省",
        "scene": "明信片上空蕩蕩的車站，讓你想起了擱置已久的夢想。",
        "tip": "這周留十五分鐘給那個夢想。"
      },
      "ENTP": {
        "quote": "把地圖倒過來看看？",
        "strength": "創意",
        "scene": "到處都在排隊，你提議比賽尋找最安靜的小巷。",
        "tip": "先玩十分鐘，再投票決定是否繼續。"
      },
      "ISTJ": {
        "quote": "週六末班車更早。",
        "strength": "細心",
        "scene": "時刻表下的一行小字讓你想起上次的教訓，大家順利趕上了車。",
        "tip": "確認三件要緊的事，留一件臨時決定。"
      },
      "ESFP": {
        "quote": "這首我會！一起跳嗎？",
        "strength": "感染力",
        "scene": "朋友跟著街頭樂隊打拍子，你把這個小動作變成了舞步。",
        "tip": "也可以邀請朋友坐在長椅上一起聽。"
      },
      "ENFJ": {
        "quote": "快講講你說的那顆星！",
        "strength": "鼓勵他人",
        "scene": "雲散了，你給朋友創造機會，介紹最喜歡的星座。",
        "tip": "也留一分鐘講自己的故事。"
      },
      "INTP": {
        "quote": "地鐵為什麼在這裡拐彎？",
        "strength": "好奇心",
        "scene": "線路圖上的弧線讓你猜想這裡以前是不是有條河。",
        "tip": "翻老地圖之前先寫下自己的猜測。"
      },
      "ISFJ": {
        "quote": "找到你喜歡的茶了！",
        "strength": "體貼",
        "scene": "走了半天，你遞給朋友幾個月前隨口誇過的茶。",
        "tip": "也說說自己收到什麼會開心。"
      },
      "ESTP": {
        "quote": "能趕上前一班船嗎？",
        "strength": "行動力",
        "scene": "你發現還有空位，立刻去問，讓大家在島上多玩了一小時。",
        "tip": "確認一下改時間對大家是否方便。"
      },
      "INFJ": {
        "quote": "想休息一會兒嗎？",
        "strength": "同理心",
        "scene": "昨天還興致勃勃的朋友今天只說隨便，你找機會私下問候。",
        "tip": "給對方留出糾正你猜測的空間。"
      },
      "ENTJ": {
        "quote": "要去島上，哪站可以跳過？",
        "strength": "決斷力",
        "scene": "一個下午六個景點，你縮短路線，把時間留給最期待的地方。",
        "tip": "問問朋友原本想在被刪掉的那站看什麼。"
      },
      "ISTP": {
        "quote": "讓我看看輪子。",
        "strength": "動手能力",
        "scene": "行李箱總往左偏，你逐個轉動輪子，找到了纏在軸上的線。",
        "tip": "把幫你找到原因的線索告訴朋友。"
      },
      "ESFJ": {
        "quote": "找個大家都能坐下的地方吧？",
        "strength": "周到",
        "scene": "訂餐廳時，你想到晚到的朋友，也看了看無酒精飲料的選擇。",
        "tip": "下次讓別人安排晚餐，自己也當一回客人。"
      }
    },
    "ui": {
      "extroversion": "外向",
      "introversion": "內向",
      "sensing": "實感",
      "intuition": "直覺",
      "thinking": "思考",
      "feeling": "情感",
      "judging": "判斷",
      "perceiving": "知覺",
      "fourIndicators": "四種偏好",
      "careerAdvice": "工作中",
      "relationships": "人際關係",
      "plan": "把計畫分成三步，標出哪些可以調整。",
      "prototype": "先試試初稿，再打磨細節。",
      "listen": "先問問朋友是想聽建議，還是想找人聊聊。",
      "express": "猜測對方的需求之前，先說說自己的感受。",
      "trademark": "本測驗並非官方 MBTI® 評量。",
      "resetConfirm": "要從頭開始嗎？",
      "viewInApp": "在應用程式中查看"
    }
  },
  "ar": {
    "title": "اختبار شخصية مجاني",
    "first": "اكتشف",
    "second": "شخصيتك",
    "intro": "عند التخطيط لرحلة، هل تختار الوجهة أولًا أم الرفقة؟ اكتشف نقاط قوتك من خلال اختياراتك اليومية.",
    "start": "ابدأ الاختبار",
    "duration": "٤٠ سؤالًا · ٥ دقائق · بلا تسجيل",
    "shuffle": "فاجئني",
    "types": "الأنماط الستة عشر",
    "choose": "في رحلة مع الأصدقاء، أي عبارة تشبهك؟ افتح بطاقة لقراءة القصة وتجربة تحدٍ صغير.",
    "game": "لعبة بلا نقاط",
    "rain": "وصلتم إلى الشاطئ وهطل المطر بغزارة!",
    "prompt": "ماذا تفعل أولًا؟ قارن إجابتك بإجابة صديق.",
    "cover": "أبحث عن مأوى",
    "coverText": "التقط الجميع أنفاسهم تحت المظلة. من يعتني بك عادة بهذه الطريقة؟",
    "photo": "ألتقط صورة للمطر",
    "photoText": "تنعكس المدينة مقلوبة في بركة ماء. ما العنوان الذي تختاره للصورة؟",
    "ask": "أسأل الأصدقاء",
    "askText": "البعض يفضل القيلولة والبعض يحب المشي تحت المطر. إذا انقسمتم، مع من تذهب؟",
    "reflection": "قد يتغير اختيارك بتغير الرفقة. أي جزء من النتيجة يشبهك اليوم؟",
    "prev": "السابق",
    "next": "التالي",
    "home": "الرئيسية",
    "reset": "إعادة الاختبار",
    "question": "السؤال",
    "results": "النتائج",
    "strengths": "نقطة القوة",
    "growthTips": "تجربة اليوم",
    "privacy": "الخصوصية",
    "terms": "الشروط",
    "contact": "اتصل بنا",
    "enneagram": "الإنياجرام",
    "stories": {
      "ENFP": {
        "quote": "ما رأيكم أن نصوّر فيلمًا هنا؟",
        "strength": "الخيال",
        "scene": "يتوقف صديق أمام دار سينما قديمة فتتخيل دورًا لكل واحد منكم.",
        "tip": "صوّر إعلانًا للفيلم في عشر ثوان بهاتفك."
      },
      "INTJ": {
        "quote": "متى تغرب الشمس؟",
        "strength": "التخطيط",
        "scene": "انطلاقًا من موعد الغروب تحسب وقت الخروج وتختار طريقًا بديلًا.",
        "tip": "اسأل كل شخص عن لحظة لا يريد تفويتها."
      },
      "ISFP": {
        "quote": "لنبق قليلًا في هذا الضوء.",
        "strength": "الحس الفني",
        "scene": "بعد المطر تلاحظ انعكاس ضوء وردي على الرصيف.",
        "tip": "أرسل الصورة مع ثلاث كلمات تصف شعورك."
      },
      "ESTJ": {
        "quote": "سأشتري التذاكر، من يحجز المقاعد؟",
        "strength": "التنظيم",
        "scene": "بقيت ثماني دقائق وتعرف فورًا أي المهام يمكن إنجازها معًا.",
        "tip": "دع كل شخص يختار مهمته."
      },
      "INFP": {
        "quote": "بطاقة بريدية لنفسي في المستقبل!",
        "strength": "التأمل",
        "scene": "صورة محطة خالية على بطاقة بريدية تعيد إليك حلمًا قديمًا.",
        "tip": "خصّص لهذا الحلم ربع ساعة هذا الأسبوع."
      },
      "ENTP": {
        "quote": "ماذا لو قلبنا الخريطة؟",
        "strength": "الابتكار",
        "scene": "الطوابير في كل مكان فتقترح مسابقة للعثور على أهدأ شارع.",
        "tip": "جرّبوا اللعبة عشر دقائق ثم صوّتوا على الاستمرار."
      },
      "ISTJ": {
        "quote": "آخر قطار يغادر أبكر يوم السبت.",
        "strength": "الدقة",
        "scene": "تذكّرك ملاحظة صغيرة في الجدول برحلة سابقة فتدركون القطار في الوقت المناسب.",
        "tip": "راجع ثلاثة تفاصيل مهمة واترك قرارًا واحدًا لوقته."
      },
      "ESFP": {
        "quote": "أعرف هذه الأغنية، هل نرقص؟",
        "strength": "العفوية",
        "scene": "تلاحظ صديقًا يحرك قدمه مع الإيقاع فتحوّل الحركة إلى خطوة رقص.",
        "tip": "اقترح أيضًا الجلوس معًا للاستماع."
      },
      "ENFJ": {
        "quote": "احك لهم قصة النجوم!",
        "strength": "التشجيع",
        "scene": "تنقشع الغيوم فتدعو صديقك ليعرّفكم بمجموعته النجمية المفضلة.",
        "tip": "اترك دقيقة لتحكي قصتك أنت أيضًا."
      },
      "INTP": {
        "quote": "لماذا ينحني خط المترو هنا؟",
        "strength": "الفضول",
        "scene": "منحنى على الخريطة يجعلك تتساءل إن كان نهر يمر هنا قديمًا.",
        "tip": "دوّن تخمينك قبل البحث في الخرائط القديمة."
      },
      "ISFJ": {
        "quote": "وجدت الشاي الذي تحبه!",
        "strength": "الاهتمام",
        "scene": "بعد مشي طويل تقدم لصديقك شايًا ذكره قبل أشهر.",
        "tip": "أخبره أيضًا بما يسعدك أنت."
      },
      "ESTP": {
        "quote": "هل نلحق بالعبّارة الأولى؟",
        "strength": "المبادرة",
        "scene": "تلاحظ مقاعد شاغرة وتسأل الموظف فتكسبون ساعة إضافية في الجزيرة.",
        "tip": "تأكد أن الموعد الجديد يناسب الجميع."
      },
      "INFJ": {
        "quote": "هل تحتاج إلى استراحة؟",
        "strength": "التعاطف",
        "scene": "كان صديقك يقترح أنشطة كثيرة بالأمس واليوم يترك لكم كل القرارات. تسأله على انفراد.",
        "tip": "اترك له مجالًا لتصحيح انطباعك."
      },
      "ENTJ": {
        "quote": "أي محطة نترك لنزور الجزيرة؟",
        "strength": "الحسم",
        "scene": "ست محطات في فترة قصيرة. تختصر الطريق لتمنحوا المكان المفضل وقتًا أطول.",
        "tip": "اسأل عن أكثر ما جذب الأصدقاء في المحطة المحذوفة."
      },
      "ISTP": {
        "quote": "دعني أفحص العجلة.",
        "strength": "المهارة العملية",
        "scene": "تميل الحقيبة إلى اليسار فتدير كل عجلة وتجد خيطًا حول المحور.",
        "tip": "اشرح لأصدقائك كيف عرفت السبب."
      },
      "ESFJ": {
        "quote": "ما رأيكم بطاولة تتسع للجميع؟",
        "strength": "حسن الضيافة",
        "scene": "عند حجز المطعم تفكر بمن يصل متأخرًا وتراجع خيارات المشروبات.",
        "tip": "دع صديقًا آخر يتولى ترتيب العشاء القادم."
      }
    },
    "ui": {
      "extroversion": "الانبساط",
      "introversion": "الانطواء",
      "sensing": "الحس",
      "intuition": "الحدس",
      "thinking": "التفكير",
      "feeling": "الشعور",
      "judging": "الحكم",
      "perceiving": "الإدراك",
      "fourIndicators": "أربعة تفضيلات",
      "careerAdvice": "في العمل",
      "relationships": "العلاقات",
      "plan": "اقترح ثلاث خطوات وحدد ما يمكن تغييره.",
      "prototype": "جرّب نسخة أولية قبل تنقيح التفاصيل.",
      "listen": "اسأل صديقك إن كان يريد نصيحة أم من يستمع إليه.",
      "express": "عبّر عن شعورك قبل تخمين ما يحتاجه الآخرون.",
      "trademark": "هذا ليس اختبار MBTI® الرسمي.",
      "resetConfirm": "هل تريد البدء من جديد؟",
      "viewInApp": "عرض في التطبيق"
    }
  },
  "hi": {
    "title": "मुफ़्त व्यक्तित्व परीक्षण",
    "first": "खुद से",
    "second": "मिलिए",
    "intro": "सफ़र की योजना बनाते समय पहले क्या चुनते हैं, मंज़िल या साथी? रोज़ के छोटे फ़ैसलों में अपनी खूबियाँ खोजिए।",
    "start": "टेस्ट शुरू करें",
    "duration": "40 सवाल · 5 मिनट · बिना साइन अप",
    "shuffle": "कोई भी कार्ड",
    "types": "16 व्यक्तित्व प्रकार",
    "choose": "दोस्तों के साथ सफ़र में आप क्या कहेंगे? कहानी और आज की चुनौती पढ़ने के लिए कार्ड खोलिए।",
    "game": "बिना अंकों का खेल",
    "rain": "समुद्र किनारे पहुँचते ही तेज़ बारिश!",
    "prompt": "सबसे पहले क्या करेंगे? अपने जवाब की तुलना किसी दोस्त के जवाब से कीजिए।",
    "cover": "बारिश से बचने की जगह खोजेंगे",
    "coverText": "छत के नीचे सबने राहत की साँस ली। आपका ऐसा ख़याल कौन रखता है?",
    "photo": "बारिश की तस्वीर लेंगे",
    "photoText": "पानी में उलटा शहर दिख रहा है। इस तस्वीर का क्या नाम रखेंगे?",
    "ask": "सबकी राय पूछेंगे",
    "askText": "कुछ लोग सोना चाहते हैं और कुछ बारिश में टहलना। अलग जा सकें तो आप क्या चुनेंगे?",
    "reflection": "साथी बदलें तो जवाब भी बदल सकता है। नतीजे में आज आपको अपनी कौन सी झलक दिखती है?",
    "prev": "पीछे",
    "next": "आगे",
    "home": "होम",
    "reset": "फिर से शुरू करें",
    "question": "सवाल",
    "results": "नतीजे",
    "strengths": "खूबी",
    "growthTips": "आज आज़माएँ",
    "privacy": "गोपनीयता",
    "terms": "शर्तें",
    "contact": "संपर्क",
    "enneagram": "एनीग्राम",
    "stories": {
      "ENFP": {
        "quote": "यहाँ फ़िल्म बनाएँ तो कैसा रहे?",
        "strength": "कल्पनाशक्ति",
        "scene": "पुराने सिनेमाघर के सामने एक दोस्त रुकता है और आपको सबके किरदार सूझने लगते हैं।",
        "tip": "फ़ोन पर दस सेकंड का ट्रेलर बनाइए।"
      },
      "INTJ": {
        "quote": "सूरज कब डूबेगा?",
        "strength": "दूरदर्शिता",
        "scene": "सूर्यास्त से उलटी गिनती करके आप निकलने का समय और दूसरा रास्ता तय करते हैं।",
        "tip": "सबसे पूछिए कि वे क्या नहीं छोड़ना चाहते।"
      },
      "ISFP": {
        "quote": "थोड़ी देर और इस रोशनी में रुकें?",
        "strength": "संवेदनशीलता",
        "scene": "बारिश के बाद सड़क पर गुलाबी रोशनी का अक्स आपको दिख जाता है।",
        "tip": "तस्वीर के साथ तीन शब्दों में अपना एहसास लिखिए।"
      },
      "ESTJ": {
        "quote": "टिकट मेरे ज़िम्मे, सीट कौन देखेगा?",
        "strength": "तालमेल",
        "scene": "आठ मिनट बचे हैं। आपको तुरंत समझ आता है कि कौन से काम साथ हो सकते हैं।",
        "tip": "हर किसी को अपना काम चुनने दीजिए।"
      },
      "INFP": {
        "quote": "भविष्य के नाम एक पोस्टकार्ड!",
        "strength": "आत्मचिंतन",
        "scene": "खाली स्टेशन की तस्वीर से एक पुराना सपना याद आ जाता है।",
        "tip": "इस हफ़्ते उस सपने के लिए पंद्रह मिनट निकालिए।"
      },
      "ENTP": {
        "quote": "नक्शा उलटा करके देखें?",
        "strength": "रचनात्मकता",
        "scene": "हर जगह कतार है। आप सबसे शांत गली खोजने का खेल सुझाते हैं।",
        "tip": "दस मिनट खेलकर सबकी राय लीजिए।"
      },
      "ISTJ": {
        "quote": "शनिवार को आखिरी ट्रेन जल्दी जाती है।",
        "strength": "सावधानी",
        "scene": "समय सारणी के नीचे एक छोटी सी सूचना पुरानी भूल याद दिलाती है और ट्रेन मिल जाती है।",
        "tip": "तीन ज़रूरी बातें जाँचिए और एक फ़ैसला बाद के लिए छोड़िए।"
      },
      "ESFP": {
        "quote": "ये गाना आता है! नाचें?",
        "strength": "सहजता",
        "scene": "दोस्त के पैर ताल पर हिलते हैं और आप उसी से नाच का नया कदम बना लेते हैं।",
        "tip": "किसी को साथ बैठकर सुनने का भी न्योता दीजिए।"
      },
      "ENFJ": {
        "quote": "वो तारों वाली कहानी सुनाओ!",
        "strength": "प्रोत्साहन",
        "scene": "बादल हटते ही आप एक दोस्त को उसका पसंदीदा तारामंडल दिखाने का मौका देते हैं।",
        "tip": "अपनी कहानी के लिए भी एक मिनट रखिए।"
      },
      "INTP": {
        "quote": "मेट्रो यहाँ क्यों मुड़ती है?",
        "strength": "जिज्ञासा",
        "scene": "नक्शे का मोड़ देखकर आप सोचते हैं कि क्या यहाँ पहले नदी थी।",
        "tip": "पुराना नक्शा देखने से पहले अपना अंदाज़ा लिखिए।"
      },
      "ISFJ": {
        "quote": "तुम्हारी पसंद की चाय मिल गई!",
        "strength": "परवाह",
        "scene": "लंबी सैर के बाद आप दोस्त को वही चाय देते हैं जिसका ज़िक्र महीनों पहले हुआ था।",
        "tip": "अपनी पसंद भी बताइए।"
      },
      "ESTP": {
        "quote": "पहली नाव पकड़ सकते हैं क्या?",
        "strength": "पहल",
        "scene": "खाली सीट देखकर आप पूछ लेते हैं और द्वीप पर एक घंटा ज़्यादा मिल जाता है।",
        "tip": "देखिए कि नया समय सबको ठीक लगता है या नहीं।"
      },
      "INFJ": {
        "quote": "थोड़ा आराम करना है?",
        "strength": "सहानुभूति",
        "scene": "कल तक ढेरों सुझाव देने वाला दोस्त आज सब आप पर छोड़ रहा है। आप अकेले में हाल पूछते हैं।",
        "tip": "दोस्त को अपनी धारणा सुधारने का मौका दीजिए।"
      },
      "ENTJ": {
        "quote": "द्वीप जाना है तो क्या छोड़ें?",
        "strength": "निर्णय क्षमता",
        "scene": "आधे दिन में छह जगहें हैं। आप रास्ता छोटा करके पसंदीदा जगह के लिए समय बचाते हैं।",
        "tip": "पूछिए कि छूटी हुई जगह में क्या खास था।"
      },
      "ISTP": {
        "quote": "पहिया दिखाना ज़रा।",
        "strength": "व्यावहारिक समझ",
        "scene": "सूटकेस बाईं ओर खिंचता है। हर पहिया घुमाकर आप धुरी में फँसा धागा खोज लेते हैं।",
        "tip": "वह सुराग सबको दिखाइए जिससे वजह पता चली।"
      },
      "ESFJ": {
        "quote": "ऐसी मेज़ मिलेगी जहाँ सब बैठें?",
        "strength": "मेहमाननवाज़ी",
        "scene": "खाना बुक करते वक्त आप देर से आने वालों और सबकी पसंद का ध्यान रखते हैं।",
        "tip": "अगली बार किसी और को खाने की योजना बनाने दीजिए।"
      }
    },
    "ui": {
      "extroversion": "बहिर्मुखता",
      "introversion": "अंतर्मुखता",
      "sensing": "संवेदन",
      "intuition": "अंतर्ज्ञान",
      "thinking": "विचार",
      "feeling": "भावना",
      "judging": "निर्णय",
      "perceiving": "ग्रहणशीलता",
      "fourIndicators": "चार प्राथमिकताएँ",
      "careerAdvice": "काम पर",
      "relationships": "रिश्ते",
      "plan": "तीन कदम सुझाइए और बताइए कि क्या बदल सकता है।",
      "prototype": "बारीकियों पर काम करने से पहले पहला नमूना आज़माइए।",
      "listen": "दोस्त से पूछिए कि उसे सलाह चाहिए या कोई सुनने वाला।",
      "express": "दूसरों की ज़रूरत का अंदाज़ा लगाने से पहले अपनी भावना बताइए।",
      "trademark": "यह आधिकारिक MBTI® परीक्षण नहीं है।",
      "resetConfirm": "फिर से शुरू करें?",
      "viewInApp": "ऐप में देखें"
    }
  }
};

if (typeof module !== "undefined") module.exports = travelStories;
