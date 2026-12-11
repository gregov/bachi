const sheets = [];
const grammarSheets = [];
const quizzes = [];

const SUBJECT_DIR = {
  history: "histoire",
  geography: "geographie",
  literature: "litterature"
};

const GRAMMAR_DIR = {
  vocabulary: "langue/vocabulaire",
  tense: "langue/conjugaison"
};

function getSheetPageUrl(sheet, lang = language) {
  const dir = SUBJECT_DIR[sheet.subject];
  const slug = sheet.slug || sheet.id;
  return dir ? `./pages/${lang}/fiches/${dir}/${slug}.html` : `./pages/${lang}/fiches/index.html`;
}

function getGrammarPageUrl(sheet, lang = language) {
  const dir = GRAMMAR_DIR[sheet.category];
  const slug = sheet.slug || sheet.id;
  return dir ? `./pages/${lang}/fiches/${dir}/${slug}.html` : `./pages/${lang}/fiches/langue/index.html`;
}

function getQuizPageUrl(quiz, lang = language) {
  const dir = SUBJECT_DIR[quiz.subject];
  const slug = quiz.slug || quiz.id;
  return dir ? `./pages/${lang}/quiz/${dir}/${slug}.html` : `./pages/${lang}/quiz/index.html`;
}

const examMethods = [
  {
    id: "history-composition",
    details: {
      fr: {
        label: "Histoire",
        title: "Construire une composition",
        intro: "Une composition répond à une question historique avec un raisonnement organisé, des repères exacts et des exemples expliqués. Le plan sert ton argument : il ne remplace pas la réflexion.",
        purpose: "Répondre précisément au sujet, du début à la fin, sans réciter le cours hors contexte.",
        steps: [
          {
            title: "1. Décoder le sujet",
            explanation: "Repère le verbe de consigne, les bornes chronologiques, les lieux et les notions. Reformule le sujet en une phrase simple et écarte ce qui n'est pas demandé.",
            formulation: "« Le sujet porte sur [thème], dans [espace], entre [dates]. Il s'agit d'expliquer / de comparer… »"
          },
          {
            title: "2. Formuler une problématique et bâtir le plan",
            explanation: "Transforme le sujet en une question qui appelle une réponse nuancée. Regroupe tes connaissances en deux ou trois grandes idées qui répondent progressivement à cette question.",
            formulation: "Problématique : « On peut donc se demander comment / dans quelle mesure… » Plan : « Nous verrons d'abord…, puis…, enfin… »"
          },
          {
            title: "3. Rédiger l'introduction",
            explanation: "Amène le sujet avec un repère utile, définis les termes importants, précise les limites, pose la problématique et annonce le plan. Évite les accroches vagues ou les citations inventées.",
            formulation: "« De [repère de contexte] à [repère final], [thème] évolue profondément. On peut alors se demander… Pour y répondre, nous étudierons…, puis… »"
          },
          {
            title: "4. Développer chaque partie",
            explanation: "Construis chaque paragraphe autour d'une idée. Explique-la, apporte une preuve précise (date, acteur, exemple), puis dis ce que cette preuve démontre. Utilise des transitions pour faire avancer le raisonnement.",
            formulation: "« D'abord, … En effet, … Par exemple, … Cet élément montre que… »"
          },
          {
            title: "5. Conclure et vérifier",
            explanation: "Réponds clairement à la problématique en reprenant les résultats essentiels. Une ouverture est facultative : n'en ajoute une que si elle prolonge réellement le sujet. Vérifie ensuite les dates, les noms et la cohérence du plan.",
            formulation: "« Ainsi, … La période étudiée montre donc que… »"
          }
        ],
        templateTitle: "Le fil conducteur",
        template: ["Introduction : contexte, termes, problématique, annonce du plan", "I. Première réponse argumentée + preuve expliquée", "II. Deuxième réponse argumentée + preuve expliquée", "III. Nuance ou évolution (si le sujet le justifie)", "Conclusion : réponse directe à la problématique"],
        note: "Adapte le nombre de parties et le niveau de détail au sujet, au temps disponible et aux consignes de ton professeur."
      },
      es: {
        label: "Historia",
        title: "Construir una composición",
        intro: "Una composición responde a una pregunta histórica con un razonamiento ordenado, referencias exactas y ejemplos explicados. El plan organiza el argumento: no sustituye la reflexión.",
        purpose: "Responder con precisión al tema de principio a fin, sin recitar el curso fuera de contexto.",
        steps: [
          {
            title: "1. Descifrar el tema",
            explanation: "Identifica el verbo de la consigna, los límites cronológicos, los lugares y los conceptos. Reformula el tema con palabras sencillas y descarta lo que no se pide.",
            formulation: "« El tema trata de [tema], en [espacio], entre [fechas]. Se trata de explicar / comparar… »"
          },
          {
            title: "2. Formular la problemática y el plan",
            explanation: "Convierte el tema en una pregunta que permita una respuesta matizada. Agrupa tus conocimientos en dos o tres ideas principales que respondan progresivamente a esa pregunta.",
            formulation: "Problemática: « Por eso, podemos preguntarnos cómo / hasta qué punto… » Plan: « Primero veremos…, después…, y por último… »"
          },
          {
            title: "3. Redactar la introducción",
            explanation: "Presenta el tema con una referencia útil, define los términos importantes, delimita el tema, formula la problemática y anuncia el plan. Evita las introducciones vagas o las citas inventadas.",
            formulation: "« Entre [referencia inicial] y [referencia final], [tema] evoluciona profundamente. Cabe preguntarse… Para responder, estudiaremos…, y después… »"
          },
          {
            title: "4. Desarrollar cada parte",
            explanation: "Construye cada párrafo alrededor de una idea. Explícala, aporta una prueba precisa (fecha, actor o ejemplo) y explica qué demuestra. Usa transiciones para hacer avanzar el razonamiento.",
            formulation: "« En primer lugar, … En efecto, … Por ejemplo, … Esto demuestra que… »"
          },
          {
            title: "5. Concluir y revisar",
            explanation: "Responde claramente a la problemática y resume los resultados esenciales. Una apertura es opcional: añádela solo si prolonga realmente el tema. Después, comprueba fechas, nombres y coherencia del plan.",
            formulation: "« Así, … El periodo estudiado demuestra, por tanto, que… »"
          }
        ],
        templateTitle: "El hilo conductor",
        template: ["Introducción: contexto, términos, problemática y plan", "I. Primera respuesta argumentada + prueba explicada", "II. Segunda respuesta argumentada + prueba explicada", "III. Matiz o evolución (si el tema lo justifica)", "Conclusión: respuesta directa a la problemática"],
        note: "Adapta el número de partes y el nivel de detalle al tema, al tiempo disponible y a las indicaciones de tu profesor."
      }
    }
  },
  {
    id: "geography-documents",
    details: {
      fr: {
        label: "Géographie",
        title: "Analyser un document géographique",
        intro: "Une analyse ne consiste ni à recopier la légende ni à décrire sans expliquer. Il faut sélectionner des indices précis, les situer et les relier aux notions du cours.",
        purpose: "Passer de ce que le document montre à ce que cela révèle sur l'organisation d'un territoire.",
        steps: [
          {
            title: "1. Présenter le document",
            explanation: "Identifie sa nature (carte, graphique, texte, photographie), son auteur ou sa source, sa date, son échelle et le territoire étudié. Ces informations cadrent ce que tu peux en déduire.",
            formulation: "« Ce document est [nature], réalisé / publicado par [source] en [date]. Il représente [territoire] à l'échelle de… »"
          },
          {
            title: "2. Observer et choisir des indices",
            explanation: "Lis le titre, la légende, les unités et les données. Sélectionne quelques éléments qui répondent à la question : un chiffre, un contraste, un axe, un lieu ou une évolution. Cite-les sans inventer de précision.",
            formulation: "« On observe que… » · « La légende met en évidence… » · « Le chiffre de [valeur] montre… »"
          },
          {
            title: "3. Situer et décrire les dynamiques",
            explanation: "Localise les espaces concernés et repère les centres, les périphéries, les interfaces, les flux ou les contrastes. Compare seulement des éléments comparables et utilise les unités du document.",
            formulation: "« Cette concentration se situe principalement à… » · « À l'inverse, … apparaît moins connecté / moins dense. »"
          },
          {
            title: "4. Expliquer avec le cours",
            explanation: "Relie chaque observation à une notion et à un mécanisme : accessibilité, métropolisation, mondialisation, aménagement ou inégalités. Le cours explique l'indice ; il ne doit pas remplacer l'analyse du document.",
            formulation: "« Cette organisation s'explique par… » · « Cela illustre la notion de… car… »"
          },
          {
            title: "5. Organiser la réponse et nuancer",
            explanation: "Rédige des paragraphes qui associent observation, preuve et explication. Termine en rappelant ce que le document permet de conclure et ses limites (date, échelle, données absentes).",
            formulation: "« Le document montre donc… Toutefois, il ne permet pas de mesurer / d'expliquer… »"
          }
        ],
        templateTitle: "La phrase géographique efficace",
        template: ["J'observe : un fait précis du document", "Je situe : lieu, échelle ou contraste", "Je cite : chiffre, élément de légende ou exemple", "J'explique : notion du cours + mécanisme", "Je nuance : limite de la source ou conclusion"],
        note: "Suis d'abord la consigne : certains sujets demandent de confronter plusieurs documents ou d'ajouter un croquis."
      },
      es: {
        label: "Geografía",
        title: "Analizar un documento geográfico",
        intro: "Analizar no consiste en copiar la leyenda ni en describir sin explicar. Hay que seleccionar indicios precisos, localizarlos y relacionarlos con los conceptos del curso.",
        purpose: "Pasar de lo que muestra el documento a lo que revela sobre la organización de un territorio.",
        steps: [
          {
            title: "1. Presentar el documento",
            explanation: "Identifica su tipo (mapa, gráfico, texto, fotografía), autor o fuente, fecha, escala y territorio estudiado. Estos datos delimitan lo que puedes deducir.",
            formulation: "« Este documento es [tipo], realizado / publicado por [fuente] en [fecha]. Representa [territorio] a escala… »"
          },
          {
            title: "2. Observar y elegir indicios",
            explanation: "Lee el título, la leyenda, las unidades y los datos. Elige elementos que respondan a la pregunta: una cifra, un contraste, un eje, un lugar o un cambio. Cítalos sin inventar información.",
            formulation: "« Se observa que… » · « La leyenda destaca… » · « El dato de [valor] muestra… »"
          },
          {
            title: "3. Localizar y describir las dinámicas",
            explanation: "Localiza los espacios y reconoce centros, periferias, interfaces, flujos o contrastes. Compara solo elementos comparables y utiliza las unidades del documento.",
            formulation: "« Esta concentración se sitúa principalmente en… » · « En cambio, … aparece menos conectado / menos densamente poblado. »"
          },
          {
            title: "4. Explicar con lo aprendido",
            explanation: "Relaciona cada observación con un concepto y un mecanismo: accesibilidad, metropolización, globalización, ordenación o desigualdad. El curso explica el indicio, pero no sustituye el análisis.",
            formulation: "« Esta organización se explica por… » · « Esto ilustra el concepto de… porque… »"
          },
          {
            title: "5. Organizar la respuesta y matizar",
            explanation: "Redacta párrafos que unan observación, prueba y explicación. Termina indicando qué permite concluir el documento y cuáles son sus límites (fecha, escala o datos ausentes).",
            formulation: "« El documento muestra, por tanto,… Sin embargo, no permite medir / explicar… »"
          }
        ],
        templateTitle: "La frase geográfica eficaz",
        template: ["Observo: un dato preciso del documento", "Localizo: lugar, escala o contraste", "Cito: cifra, elemento de la leyenda o ejemplo", "Explico: concepto del curso + mecanismo", "Matizo: límite de la fuente o conclusión"],
        note: "Sigue primero la consigna: algunos ejercicios piden comparar varios documentos o añadir un croquis."
      }
    }
  },
  {
    id: "literature-analysis",
    details: {
      fr: {
        label: "Littérature espagnole",
        title: "Analyser un texte littéraire",
        intro: "Une analyse littéraire défend une interprétation du texte. Le contexte aide à lire, mais chaque idée doit s'appuyer sur des mots, une forme ou un effet réellement présents dans l'extrait.",
        purpose: "Montrer comment l'écriture produit du sens, plutôt que raconter le texte ou réciter une biographie.",
        steps: [
          {
            title: "1. Situer l'extrait sans le résumer",
            explanation: "Repère la voix, la situation et les éléments de contexte que tu connais avec certitude. Résume uniquement ce qui est indispensable pour comprendre l'enjeu.",
            formulation: "« En este fragmento, [voz / personaje] se enfrenta a… » (Dans cet extrait, la voix / le personnage est confronté à…)"
          },
          {
            title: "2. Formuler une question de lecture",
            explanation: "Cherche une tension, une évolution ou un effet dominant. La question doit porter sur la manière dont le texte construit son sens, pas seulement sur son sujet.",
            formulation: "« ¿Cómo presenta el texto…? » · « ¿De qué manera la voz narrativa…? »"
          },
          {
            title: "3. Organiser deux ou trois axes",
            explanation: "Regroupe tes observations en idées complémentaires qui répondent à la question. Chaque axe doit pouvoir être formulé comme une affirmation et s'appuyer sur plusieurs indices.",
            formulation: "« Primero, el texto…; después, la voz…; por último, … » (D'abord…, ensuite…, enfin…)"
          },
          {
            title: "4. Analyser les citations",
            explanation: "Choisis une citation courte, nomme le procédé observable (image, répétition, temps verbal, point de vue, rythme…) et explique son effet dans ce passage. Ne laisse jamais une citation sans commentaire.",
            formulation: "« La expresión “…” sugiere…; la repetición de… intensifica… » (L'expression suggère… ; la répétition renforce…)"
          },
          {
            title: "5. Conclure sur l'interprétation",
            explanation: "Réponds à la question de lecture en reliant les axes. Ouvre éventuellement sur l'œuvre ou son contexte seulement si tu peux établir un lien précis.",
            formulation: "« En conjunto, estos recursos muestran que… » (Dans l'ensemble, ces procédés montrent que…)"
          }
        ],
        templateTitle: "La chaîne d'analyse",
        template: ["Idée interprétative", "Citation brève et exacte", "Procédé repéré dans le texte", "Effet produit sur le lecteur / le sens", "Lien avec la question de lecture"],
        note: "Les formulations espagnoles sont des amorces : adapte-les au texte, au genre et aux attentes de ton professeur."
      },
      es: {
        label: "Literatura española",
        title: "Analizar un texto literario",
        intro: "Un análisis literario defiende una interpretación del texto. El contexto ayuda a leer, pero cada idea debe apoyarse en palabras, formas o efectos que estén realmente presentes en el fragmento.",
        purpose: "Mostrar cómo la escritura produce sentido, en vez de contar el texto o repetir una biografía.",
        steps: [
          {
            title: "1. Situar el fragmento sin resumirlo",
            explanation: "Identifica la voz, la situación y los datos de contexto que conoces con seguridad. Resume solo lo imprescindible para comprender el tema central.",
            formulation: "« En este fragmento, [voz / personaje] se enfrenta a… »"
          },
          {
            title: "2. Formular una pregunta de lectura",
            explanation: "Busca una tensión, un cambio o un efecto dominante. La pregunta debe centrarse en cómo el texto construye sentido, no solo en el tema.",
            formulation: "« ¿Cómo presenta el texto…? » · « ¿De qué manera la voz narrativa…? »"
          },
          {
            title: "3. Organizar dos o tres ejes",
            explanation: "Agrupa tus observaciones en ideas complementarias que respondan a la pregunta. Cada eje debe poder formularse como una afirmación y apoyarse en varios indicios.",
            formulation: "« Primero, el texto…; después, la voz…; por último, … »"
          },
          {
            title: "4. Analizar las citas",
            explanation: "Elige una cita breve, identifica el recurso observable (imagen, repetición, tiempo verbal, punto de vista, ritmo…) y explica su efecto en el fragmento. No dejes ninguna cita sin comentario.",
            formulation: "« La expresión “…” sugiere…; la repetición de… intensifica… »"
          },
          {
            title: "5. Concluir sobre la interpretación",
            explanation: "Responde a la pregunta de lectura relacionando los ejes. Añade una relación con la obra o el contexto solo si puedes justificarla con precisión.",
            formulation: "« En conjunto, estos recursos muestran que… »"
          }
        ],
        templateTitle: "La cadena de análisis",
        template: ["Idea interpretativa", "Cita breve y exacta", "Recurso identificado en el texto", "Efecto sobre el lector / el sentido", "Relación con la pregunta de lectura"],
        note: "Estas formulaciones son comienzos posibles: adáptalos al texto, al género y a las indicaciones de tu profesor."
      }
    }
  },
  {
    id: "spanish-writing",
    details: {
      fr: {
        label: "Expression écrite en espagnol",
        title: "Rédiger une réponse argumentée",
        intro: "Une réponse efficace reste lisible et répond à la consigne. Une idée claire, bien expliquée et illustrée vaut mieux qu'une phrase compliquée ou un vocabulaire risqué.",
        purpose: "Défendre une réponse personnelle et organisée dans un espagnol clair, en respectant le sujet.",
        steps: [
          {
            title: "1. Comprendre la consigne et choisir une réponse",
            explanation: "Repère le thème, le type de texte demandé, le destinataire et le verbe de consigne. Décide ce que tu veux défendre avant de rédiger.",
            formulation: "« En mi opinión, … » · « Estoy de acuerdo / no estoy de acuerdo porque… »"
          },
          {
            title: "2. Préparer un mini-plan",
            explanation: "Note une idée principale, deux arguments et un exemple pour chacun. Prévois une courte introduction et une conclusion qui répond à la question.",
            formulation: "« Primero voy a explicar…; además…; por último… »"
          },
          {
            title: "3. Construire des paragraphes efficaces",
            explanation: "Un paragraphe développe une idée : annonce-la, explique-la, puis illustre-la. Relie explicitement l'exemple à l'argument au lieu de simplement l'énumérer.",
            formulation: "« Una razón importante es… Esto se debe a que… Por ejemplo… Este ejemplo demuestra que… »"
          },
          {
            title: "4. Relier les idées et choisir une langue sûre",
            explanation: "Utilise quelques connecteurs précis (sin embargo, por eso, además, aunque). Privilégie des phrases que tu sais construire et vérifie les temps, les accords et les accents.",
            formulation: "« Por un lado…; por otro lado… » · « Sin embargo… » · « Por eso… »"
          },
          {
            title: "5. Conclure et relire",
            explanation: "Réponds clairement à la consigne sans ajouter un argument nouveau. Garde quelques minutes pour vérifier les verbes, les accords, les accents et la ponctuation.",
            formulation: "« En conclusión, … Por estas razones, considero que… »"
          }
        ],
        templateTitle: "Le paragraphe argumenté",
        template: ["Idée : répondre à la question", "Explication : pourquoi cette idée tient", "Exemple : fait ou situation précise", "Lien : ce que l'exemple démontre", "Conclusion : réponse synthétique à la consigne"],
        note: "Les consignes peuvent demander un format précis (article, lettre, opinion…) : respecte d'abord le genre demandé."
      },
      es: {
        label: "Expresión escrita en español",
        title: "Redactar una respuesta argumentada",
        intro: "Una respuesta eficaz es clara y responde a la consigna. Una idea bien explicada e ilustrada vale más que una frase complicada o un vocabulario arriesgado.",
        purpose: "Defender una respuesta personal y ordenada en un español claro, respetando el tema.",
        steps: [
          {
            title: "1. Comprender la consigna y elegir una postura",
            explanation: "Identifica el tema, el tipo de texto, el destinatario y el verbo de la consigna. Decide qué idea vas a defender antes de escribir.",
            formulation: "« En mi opinión, … » · « Estoy de acuerdo / no estoy de acuerdo porque… »"
          },
          {
            title: "2. Preparar un pequeño plan",
            explanation: "Anota una idea principal, dos argumentos y un ejemplo para cada uno. Prepara una breve introducción y una conclusión que responda a la pregunta.",
            formulation: "« Primero voy a explicar…; además…; por último… »"
          },
          {
            title: "3. Construir párrafos eficaces",
            explanation: "Cada párrafo desarrolla una idea: preséntala, explíquela y luego ilústrala. Relaciona explícitamente el ejemplo con el argumento, sin limitarte a enumerarlo.",
            formulation: "« Una razón importante es… Esto se debe a que… Por ejemplo… Este ejemplo demuestra que… »"
          },
          {
            title: "4. Conectar ideas y elegir un lenguaje seguro",
            explanation: "Utiliza algunos conectores precisos (sin embargo, por eso, además, aunque). Elige frases que sepas construir y revisa tiempos, concordancia y tildes.",
            formulation: "« Por un lado…; por otro lado… » · « Sin embargo… » · « Por eso… »"
          },
          {
            title: "5. Concluir y revisar",
            explanation: "Responde claramente a la consigna sin añadir un argumento nuevo. Reserva unos minutos para revisar verbos, concordancia, tildes y puntuación.",
            formulation: "« En conclusión, … Por estas razones, considero que… »"
          }
        ],
        templateTitle: "El párrafo argumentativo",
        template: ["Idea: responder a la pregunta", "Explicación: por qué se sostiene", "Ejemplo: hecho o situación concreta", "Relación: qué demuestra el ejemplo", "Conclusión: respuesta sintética a la consigna"],
        note: "La consigna puede pedir un formato concreto (artículo, carta, opinión…): respeta primero el género solicitado."
      }
    }
  },
  {
    id: "oral-presentation",
    details: {
      fr: {
        label: "Expression orale en espagnol",
        title: "Présenter et défendre ses idées à l'oral",
        intro: "Une prise de parole claire est construite, audible et adaptée à la consigne. Prépare un fil conducteur plutôt qu'un texte à lire.",
        purpose: "Faire comprendre une réflexion personnelle avec des repères précis, en restant en contact avec le public.",
        steps: [
          {
            title: "1. Clarifier la consigne et le format",
            explanation: "Repère la question, le type d'intervention, le temps disponible, le support autorisé et l'échange éventuellement prévu. Le format exact dépend de l'épreuve et des consignes de ton professeur.",
            formulation: "« La pregunta que voy a responder es… »"
          },
          {
            title: "2. Préparer un fil conducteur",
            explanation: "Formule une idée directrice, puis choisis deux ou trois étapes et un exemple précis pour chacune. Note des mots-clés, pas des phrases complètes : tu pourras parler sans lire.",
            formulation: "« Mi idea principal es…; para explicarla, primero…, después… »"
          },
          {
            title: "3. Ouvrir et annoncer le parcours",
            explanation: "Présente le thème et la question dès le début. Donne juste le contexte nécessaire et annonce les étapes de ta présentation.",
            formulation: "« Buenos días / buenas tardes. Hoy voy a hablar de…; me centraré en… y responderé a la pregunta… »"
          },
          {
            title: "4. Développer en restant audible",
            explanation: "Une idée par étape : affirme, explique, illustre, puis relie l'exemple à la question. Articule, ralentis sur les mots importants, regarde le public et utilise les notes comme repères.",
            formulation: "« En primer lugar…; por ejemplo… Esto demuestra que… » · « Además… » · « Sin embargo… »"
          },
          {
            title: "5. Conclure et répondre aux questions",
            explanation: "Réponds explicitement à la question et résume l'idée essentielle. Écoute jusqu'au bout ; si une question n'est pas claire, demande une précision. Si tu ignores un détail, dis-le honnêtement et raisonne à partir de ce que tu sais.",
            formulation: "« En conclusión… » · « ¿Podría repetir o precisar la pregunta? » · « No recuerdo el dato exacto, pero… »"
          }
        ],
        templateTitle: "Une trame souple",
        template: ["Ouverture : thème, contexte utile et question", "Idée directrice + annonce de deux ou trois étapes", "Développement : une idée, une preuve ou un exemple par étape", "Conclusion : réponse directe et bilan", "Échange : écouter, reformuler si besoin, répondre avec précision"],
        note: "Adapte la durée, le support et la place des questions au format réellement demandé par ton lycée et ton professeur."
      },
      es: {
        label: "Expresión oral en español",
        title: "Presentar y defender ideas oralmente",
        intro: "Una intervención clara tiene una estructura, se oye bien y responde a la consigna. Prepara un hilo conductor, no un texto para leer.",
        purpose: "Transmitir una reflexión personal con referencias precisas y mantener el contacto con el público.",
        steps: [
          {
            title: "1. Comprender la consigna y el formato",
            explanation: "Identifica la pregunta, el tipo de intervención, el tiempo disponible, el apoyo permitido y si habrá un intercambio. El formato concreto depende de la prueba y de las indicaciones del profesor.",
            formulation: "« La pregunta que voy a responder es… »"
          },
          {
            title: "2. Preparar un hilo conductor",
            explanation: "Formula una idea principal y elige dos o tres partes, con un ejemplo preciso para cada una. Anota palabras clave, no frases completas: así podrás hablar sin leer.",
            formulation: "« Mi idea principal es…; para explicarla, primero…, después… »"
          },
          {
            title: "3. Abrir y anunciar el recorrido",
            explanation: "Presenta el tema y la pregunta desde el principio. Añade solo el contexto necesario y anuncia las etapas de tu exposición.",
            formulation: "« Buenos días / buenas tardes. Hoy voy a hablar de…; me centraré en… y responderé a la pregunta… »"
          },
          {
            title: "4. Desarrollar con claridad y contacto",
            explanation: "Una idea por parte: afírmala, explícala, ilústrala y relaciónala con la pregunta. Vocaliza, reduce la velocidad en las ideas clave, mira al público y usa tus notas como guía.",
            formulation: "« En primer lugar…; por ejemplo… Esto demuestra que… » · « Además… » · « Sin embargo… »"
          },
          {
            title: "5. Concluir y responder preguntas",
            explanation: "Responde claramente a la pregunta y resume la idea esencial. Escucha hasta el final; si no entiendes una pregunta, pide una aclaración. Si desconoces un dato, dilo con sinceridad y razona a partir de lo que sí sabes.",
            formulation: "« En conclusión… » · « ¿Podría repetir o precisar la pregunta? » · « No recuerdo el dato exacto, pero… »"
          }
        ],
        templateTitle: "Una estructura flexible",
        template: ["Apertura: tema, contexto necesario y pregunta", "Idea principal + anuncio de dos o tres partes", "Desarrollo: una idea, una prueba o un ejemplo por parte", "Conclusión: respuesta directa y balance", "Intercambio: escuchar, reformular si hace falta y responder con precisión"],
        note: "Adapta el tiempo, el apoyo y el espacio para preguntas al formato que indique tu centro y tu profesor."
      }
    }
  }
];

const practiceTasks = [
  {
    id: "history-composition",
    category: "history",
    summary: { fr: "Sujet original · argumenter avec des repères historiques", es: "Tema original · argumentar con referencias históricas" },
    details: {
      fr: {
        title: "L'Espagne de la Seconde République à la démocratie",
        label: "Composition d'histoire · sujet d'entraînement",
        prompt: "Dans quelle mesure la démocratisation de l'Espagne, de 1931 au début des années 1980, est-elle marquée par des ruptures et des continuités ?",
        support: ["Délimite le sujet de la proclamation de la Seconde République à la consolidation démocratique du début des années 1980.", "Mobilise des repères précis : guerre civile (1936-1939), dictature franquiste, mort de Franco (1975), Constitution (1978), tentative de coup d'État (1981) et alternance (1982).", "Ce sujet est original et n'est pas une annale officielle."],
        tasks: ["Définis les termes et les bornes chronologiques ; formule une problématique.", "Construis un plan organisé en deux ou trois parties.", "Rédige une introduction, un paragraphe argumenté et une conclusion en reliant chaque exemple à ton idée."],
        correction: ["Une première partie peut analyser les réformes et les tensions de la République, puis la rupture de la guerre civile.", "Une deuxième partie peut montrer les caractéristiques et les transformations du franquisme, sans confondre croissance économique et démocratisation.", "Une dernière partie peut expliquer la transition négociée et la consolidation institutionnelle ; appuie chaque étape sur des dates et des acteurs exacts.", "La réponse doit nuancer l'idée de continuité : l'expérience démocratique est interrompue par la dictature, mais les conflits mémoriels et les débats territoriaux se prolongent."],
        note: "Sujet pédagogique original, non officiel. Adapte le temps et la longueur aux consignes données en classe."
      },
      es: {
        title: "España desde la Segunda República hasta la democracia",
        label: "Composición de historia · ejercicio de práctica",
        prompt: "¿En qué medida la democratización de España, desde 1931 hasta comienzos de los años ochenta, estuvo marcada por rupturas y continuidades?",
        support: ["Delimita el tema desde la proclamación de la Segunda República hasta la consolidación democrática de comienzos de los años ochenta.", "Utiliza referencias precisas: Guerra Civil (1936-1939), dictadura franquista, muerte de Franco (1975), Constitución (1978), intento de golpe de Estado (1981) y alternancia (1982).", "Este tema es original y no es un examen oficial anterior."],
        tasks: ["Define los términos y los límites cronológicos; formula una problemática.", "Construye un plan organizado en dos o tres partes.", "Redacta una introducción, un párrafo argumentado y una conclusión relacionando cada ejemplo con tu idea."],
        correction: ["Una primera parte puede analizar las reformas y tensiones de la República y después la ruptura de la Guerra Civil.", "Una segunda parte puede explicar las características y transformaciones del franquismo, sin confundir crecimiento económico con democratización.", "Una última parte puede explicar la transición negociada y la consolidación institucional; apoya cada etapa con fechas y actores precisos.", "Matiza la idea de continuidad: la dictadura interrumpe la experiencia democrática, pero los conflictos de memoria y los debates territoriales continúan."],
        note: "Ejercicio pedagógico original, no oficial. Adapta el tiempo y la extensión a las indicaciones de clase."
      }
    }
  },
  {
    id: "geography-documents",
    category: "geography",
    summary: { fr: "Sujet original · analyser un jeu de données fictif", es: "Tema original · analizar datos ficticios" },
    details: {
      fr: {
        title: "Une métropole et ses mobilités quotidiennes",
        label: "Analyse de documents en géographie · sujet d'entraînement",
        prompt: "À partir des données ci-dessous et de tes connaissances, explique comment les mobilités révèlent l'organisation et les inégalités d'une aire métropolitaine.",
        support: ["Données fictives créées uniquement pour cet exercice : elles ne décrivent aucune ville réelle.", "Centre métropolitain : 62 % des emplois du territoire et 38 % des habitants ; 71 % des actifs entrants utilisent les transports collectifs.", "Couronne périurbaine : 24 % des emplois et 42 % des habitants ; 64 % des actifs utilisent principalement la voiture.", "Les temps de trajet médians indiqués dans ce jeu fictif sont de 28 minutes depuis le centre et 51 minutes depuis la couronne périurbaine."],
        tasks: ["Présente la nature et la limite du support : données synthétiques, sans source réelle.", "Compare au moins deux chiffres et situe les contrastes entre centre et couronne.", "Explique ces écarts avec les notions de métropolisation, périurbanisation et accessibilité.", "Conclue en proposant un enjeu d'aménagement, sans prétendre que les données prouvent une solution unique."],
        correction: ["Le centre concentre davantage d'emplois que d'habitants ; la couronne périurbaine présente la situation inverse.", "Les modes de transport et les temps de trajet suggèrent une dépendance automobile plus forte et des déplacements plus longs en périphérie.", "Relie les observations à la répartition des logements et des emplois, puis nuance : un tableau synthétique ne renseigne ni sur les revenus ni sur les différences entre individus.", "Un enjeu possible est de renforcer les alternatives de transport et la connexion entre quartiers résidentiels et pôles d'emploi."],
        note: "Les chiffres sont explicitement fictifs : ne les cite pas comme des statistiques réelles. Exercice pédagogique original, non officiel."
      },
      es: {
        title: "Una metrópoli y sus desplazamientos cotidianos",
        label: "Análisis de documentos geográficos · ejercicio de práctica",
        prompt: "A partir de los datos siguientes y de tus conocimientos, explica cómo la movilidad revela la organización y las desigualdades de un área metropolitana.",
        support: ["Datos ficticios creados únicamente para este ejercicio: no describen ninguna ciudad real.", "Centro metropolitano: 62 % de los empleos del territorio y 38 % de la población; el 71 % de los trabajadores que llegan utiliza transporte público.", "Corona periurbana: 24 % de los empleos y 42 % de la población; el 64 % de los trabajadores utiliza principalmente el coche.", "Los tiempos medianos de desplazamiento de este conjunto ficticio son de 28 minutos desde el centro y 51 minutos desde la corona periurbana."],
        tasks: ["Presenta el tipo y el límite del material: datos sintéticos, sin fuente real.", "Compara al menos dos cifras y localiza los contrastes entre centro y corona.", "Explica estas diferencias con los conceptos de metropolización, periurbanización y accesibilidad.", "Concluye con un reto de ordenación, sin afirmar que los datos demuestran una única solución."],
        correction: ["El centro concentra más empleos que población; en la corona periurbana ocurre lo contrario.", "Los medios de transporte y los tiempos sugieren una mayor dependencia del coche y desplazamientos más largos en la periferia.", "Relaciona las observaciones con la distribución de viviendas y empleos y matiza: una tabla sintética no informa sobre ingresos ni diferencias individuales.", "Un reto posible es reforzar alternativas de transporte y conexiones entre barrios residenciales y centros de empleo."],
        note: "Las cifras son explícitamente ficticias: no las cites como estadísticas reales. Ejercicio pedagógico original, no oficial."
      }
    }
  },
  {
    id: "literature-analysis",
    category: "literature",
    summary: { fr: "Sujet original · commenter un court texte inédit", es: "Tema original · comentar un texto breve inédito" },
    details: {
      fr: {
        title: "L'école, la mémoire et le silence",
        label: "Analyse littéraire en espagnol · sujet d'entraînement",
        prompt: "Comment ce court texte construit-il le souvenir d'une école et fait-il entendre une absence ?",
        support: ["Texte original, écrit pour cet exercice :", "« Cuando volvimos al pueblo, la escuela seguía allí, pequeña y blanca. En la pared quedaba la marca más clara de un retrato retirado. Mi abuela abrió la puerta, pero no entró. Dijo que algunas voces todavía esperaban en el aula. Yo solo oí el viento pasar entre los pupitres vacíos. »"],
        tasks: ["Situe la voix narrative et repère les oppositions qui structurent le passage.", "Propose une problématique et deux axes d'analyse.", "Appuie chaque idée sur un mot ou une citation brève du texte, puis explique l'effet produit."],
        correction: ["La première personne et le retour au village inscrivent le passage dans un souvenir ; le regard de l'enfant ne sait pas tout, ce qui entretient une part de mystère.", "La salle « pequeña y blanca » contraste avec la trace du portrait retiré et les pupitres vides : l'absence devient visible.", "La grand-mère refuse d'entrer tandis que le narrateur entend seulement le vent ; cette différence de perception suggère une mémoire douloureuse sans l'expliciter.", "Évite d'affirmer un contexte historique précis : le texte ne donne ni date ni événement identifié. Toute hypothèse doit rester appuyée sur ses indices."],
        note: "Le passage est un texte inédit rédigé pour l'entraînement, pas un extrait d'œuvre publiée ni une annale officielle."
      },
      es: {
        title: "La escuela, la memoria y el silencio",
        label: "Análisis literario en español · ejercicio de práctica",
        prompt: "¿Cómo construye este breve texto el recuerdo de una escuela y expresa una ausencia?",
        support: ["Texto original escrito para este ejercicio:", "«Cuando volvimos al pueblo, la escuela seguía allí, pequeña y blanca. En la pared quedaba la marca más clara de un retrato retirado. Mi abuela abrió la puerta, pero no entró. Dijo que algunas voces todavía esperaban en el aula. Yo solo oí el viento pasar entre los pupitres vacíos.»"],
        tasks: ["Sitúa la voz narrativa e identifica las oposiciones que estructuran el fragmento.", "Propón una pregunta de lectura y dos ejes de análisis.", "Apoya cada idea en una palabra o cita breve y explica el efecto producido."],
        correction: ["La primera persona y el regreso al pueblo sitúan el fragmento en un recuerdo; la mirada infantil no lo sabe todo y mantiene cierto misterio.", "El aula «pequeña y blanca» contrasta con la marca del retrato retirado y los pupitres vacíos: la ausencia se vuelve visible.", "La abuela se niega a entrar mientras el narrador solo oye el viento; la diferencia de percepción sugiere una memoria dolorosa sin explicitarla.", "Evita afirmar un contexto histórico preciso: el texto no da una fecha ni identifica un acontecimiento. Toda hipótesis debe apoyarse en indicios."],
        note: "El fragmento es un texto inédito creado para practicar; no procede de una obra publicada ni de un examen oficial."
      }
    }
  },
  {
    id: "spanish-writing",
    category: "spanish",
    summary: { fr: "Sujet original · défendre un point de vue en espagnol", es: "Tema original · defender una postura en español" },
    details: {
      fr: {
        title: "La mémoire a-t-elle sa place à l'école ?",
        label: "Expression écrite en espagnol · sujet d'entraînement",
        prompt: "Redacta en espagnol un texte argumentatif répondant à la question : « ¿Debe la escuela enseñar la memoria de las dictaduras y de los conflictos del pasado? »",
        support: ["Format d'entraînement : article d'opinion pour le journal du lycée.", "Présente clairement ton point de vue, développe deux arguments et donne au moins un exemple concret.", "Utilise un registre adapté, des connecteurs variés et une conclusion qui répond à la question."],
        tasks: ["Prépare une thèse et deux arguments complémentaires.", "Rédige une introduction courte, deux paragraphes et une conclusion en espagnol.", "Relis les temps verbaux, les accords, les accents et la cohérence des connecteurs."],
        correction: ["Une réponse pertinente peut défendre l'enseignement de la mémoire pour comprendre les droits, la démocratie et les expériences des victimes.", "Nuance les risques : simplification, désaccord sur les récits ou manque de temps ; propose de croiser les sources et les points de vue.", "Un paragraphe efficace présente une idée, l'explique, l'illustre et relie l'exemple à la thèse.", "Évalue la réponse sur le respect du genre, la progression argumentative, la précision des exemples et la correction de l'espagnol — pas sur une opinion imposée."],
        note: "Sujet pédagogique original, non officiel. Le contenu et la longueur doivent suivre les consignes données par ton professeur."
      },
      es: {
        title: "¿Tiene la memoria un lugar en la escuela?",
        label: "Expresión escrita en español · ejercicio de práctica",
        prompt: "Redacta un texto argumentativo que responda a la pregunta: «¿Debe la escuela enseñar la memoria de las dictaduras y de los conflictos del pasado?»",
        support: ["Formato de práctica: artículo de opinión para el periódico del instituto.", "Expón claramente tu postura, desarrolla dos argumentos y aporta al menos un ejemplo concreto.", "Utiliza un registro adecuado, conectores variados y una conclusión que responda a la pregunta."],
        tasks: ["Prepara una tesis y dos argumentos complementarios.", "Escribe una breve introducción, dos párrafos y una conclusión en español.", "Revisa los tiempos verbales, la concordancia, las tildes y la coherencia de los conectores."],
        correction: ["Una respuesta pertinente puede defender la enseñanza de la memoria para comprender los derechos, la democracia y las experiencias de las víctimas.", "Matiza los riesgos: simplificación, desacuerdo entre relatos o falta de tiempo; propone contrastar fuentes y puntos de vista.", "Un párrafo eficaz presenta una idea, la explica, la ilustra y relaciona el ejemplo con la tesis.", "Evalúa el respeto del género, la progresión argumentativa, la precisión de los ejemplos y la corrección del español, no una opinión impuesta."],
        note: "Ejercicio pedagógico original, no oficial. El contenido y la extensión deben seguir las indicaciones de tu profesor."
      }
    }
  }
];

const literaryWorks = [
  {
    id: "historia-de-una-maestra",
    details: {
      fr: {
        title: "Historia de una maestra",
        author: "Josefina Aldecoa (1926–2011)",
        authorBio: "Écrivaine et pédagogue espagnole, née Josefina Rodríguez Álvarez à La Robla (León). Son expérience de l'enseignement nourrit une œuvre attentive à l'école, à la mémoire et aux transformations sociales.",
        summary: "À travers le regard de Gabriela, institutrice, le roman suit une vocation et plusieurs étapes de vie au fil des bouleversements de l'Espagne du XXe siècle. Les écoles rurales, les inégalités d'accès au savoir, l'expérience en Guinée espagnole et les espoirs de la Seconde République composent un récit où l'histoire collective rejoint l'histoire d'une femme. Le livre fait de l'éducation un enjeu de liberté, sans réduire ses personnages à de simples symboles.",
        readingPath: [
          { title: "1. La vocation de Gabriela", summary: "Repère ce qui attire Gabriela vers l'enseignement. Observe comment le récit associe le métier à l'autonomie, au savoir et à la possibilité d'agir." },
          { title: "2. Les premières écoles", summary: "Les conditions matérielles et sociales des villages montrent les limites auxquelles se heurte l'instruction. Compare les attentes de l'institutrice avec les réalités quotidiennes des élèves." },
          { title: "3. Départ, rencontres et vie familiale", summary: "Les déplacements élargissent le regard de Gabriela sur les inégalités et sur son propre rôle. Suis l'évolution de ses choix et de ses relations, sans confondre récit personnel et chronique historique." },
          { title: "4. Espoirs républicains et rupture", summary: "Les projets de réforme et les tensions politiques transforment le cadre de vie des personnages. Analyse comment le récit fait sentir la fragilité des espoirs et la violence de la rupture." }
        ],
        themes: ["Éducation et émancipation", "École rurale et inégalités", "Condition des femmes", "Mémoire individuelle et histoire collective", "Espoir politique et violence"],
        keyIdeas: [
          "Enseigner peut ouvrir des chemins vers l'autonomie, mais l'accès au savoir reste inégal.",
          "Le parcours de Gabriela relie les choix personnels aux transformations politiques de l'Espagne.",
          "Les espoirs de réforme se heurtent à la fragilité des institutions et à la violence politique.",
          "Le regard d'une femme donne une dimension intime à l'histoire collective."
        ],
        passages: [
          { title: "Le choix de devenir institutrice", cue: "Repère une phrase où Gabriela formule son rapport au métier ou au savoir. Analyse le vocabulaire du désir, du devoir ou de la liberté." },
          { title: "Une classe confrontée au manque de moyens", cue: "Choisis un détail concret sur l'école ou les élèves. Explique comment il rend visible une inégalité sociale." },
          { title: "L'expérience hors de la péninsule", cue: "Retrouve un passage qui modifie le regard de Gabriela sur le monde. Distingue son expérience personnelle du contexte colonial." },
          { title: "La rupture politique", cue: "Relève un passage où les nouvelles politiques ou les tensions entrent dans la vie quotidienne. Observe le changement de ton et de rythme." }
        ],
        charactersTitle: "Personnages à suivre",
        characters: ["Gabriela : institutrice et voix qui relie l'expérience personnelle aux changements historiques.", "Ezequiel : proche de Gabriela dont les choix et les convictions éclairent les tensions de l'époque.", "Juana : fille de Gabriela, qui inscrit le récit dans une nouvelle génération."]
      },
      es: {
        title: "Historia de una maestra",
        author: "Josefina Aldecoa (1926–2011)",
        authorBio: "Escritora y pedagoga española, nacida como Josefina Rodríguez Álvarez en La Robla (León). Su experiencia educativa inspira una obra atenta a la escuela, la memoria y los cambios sociales.",
        summary: "A través de la mirada de Gabriela, maestra, la novela recorre una vocación y varias etapas vitales durante las transformaciones de la España del siglo XX. Las escuelas rurales, las desigualdades educativas, la experiencia en la Guinea española y las esperanzas de la Segunda República forman un relato donde la historia colectiva se cruza con la de una mujer. La educación aparece como una posibilidad de libertad, sin convertir a los personajes en simples símbolos.",
        readingPath: [
          { title: "1. La vocación de Gabriela", summary: "Observa qué atrae a Gabriela hacia la enseñanza. Fíjate en cómo el oficio se relaciona con la autonomía, el conocimiento y la posibilidad de actuar." },
          { title: "2. Las primeras escuelas", summary: "Las condiciones materiales y sociales de los pueblos muestran los límites de la educación. Compara las expectativas de la maestra con la vida cotidiana del alumnado." },
          { title: "3. Viajes, encuentros y vida familiar", summary: "Los desplazamientos amplían la mirada de Gabriela sobre las desigualdades y sobre su propio papel. Sigue sus decisiones y relaciones sin confundir la experiencia personal con la crónica histórica." },
          { title: "4. Esperanzas republicanas y ruptura", summary: "Los proyectos de reforma y las tensiones políticas transforman la vida de los personajes. Analiza cómo el relato muestra la fragilidad de las esperanzas y la violencia de la ruptura." }
        ],
        themes: ["Educación y emancipación", "Escuela rural y desigualdad", "Condición de la mujer", "Memoria individual e historia colectiva", "Esperanza política y violencia"],
        keyIdeas: [
          "Enseñar puede abrir caminos hacia la autonomía, pero el acceso al saber sigue siendo desigual.",
          "El recorrido de Gabriela une las decisiones personales con los cambios políticos de España.",
          "Las esperanzas de reforma chocan con la fragilidad institucional y la violencia política.",
          "La mirada de una mujer da una dimensión íntima a la historia colectiva."
        ],
        passages: [
          { title: "La decisión de ser maestra", cue: "Busca una frase en la que Gabriela exprese su relación con el oficio o el conocimiento. Analiza el vocabulario del deseo, el deber o la libertad." },
          { title: "Un aula con pocos recursos", cue: "Elige un detalle concreto sobre la escuela o el alumnado. Explica cómo hace visible una desigualdad social." },
          { title: "La experiencia fuera de la península", cue: "Localiza un pasaje que cambie la mirada de Gabriela sobre el mundo. Distingue su experiencia personal del contexto colonial." },
          { title: "La ruptura política", cue: "Encuentra un pasaje donde las nuevas políticas o las tensiones entren en la vida cotidiana. Observa el cambio de tono y ritmo." }
        ],
        charactersTitle: "Personajes principales",
        characters: ["Gabriela: maestra y voz que conecta la experiencia personal con los cambios históricos.", "Ezequiel: persona cercana a Gabriela; sus decisiones e ideas reflejan tensiones de la época.", "Juana: hija de Gabriela, que incorpora al relato una nueva generación."]
      }
    }
  },
  {
    id: "entre-lineas",
    sourceUrl: "https://crisol.parisnanterre.fr/index.php/crisol/es/article/view/840",
    sourceTitle: "El cuento y la vida: Entre líneas: el cuento o la vida de Luis Landero — CRISOL, Universidad Paris Nanterre",
    details: {
      fr: {
        title: "Entre líneas: el cuento o la vida",
        category: "RÉCIT HYBRIDE",
        author: "Luis Landero",
        authorBio: "Écrivain espagnol, Luis Landero s'est fait connaître avec son premier roman, Juegos de la edad tardía (1989). La narration, les récits populaires et le rapport entre fiction et réalité traversent son œuvre.",
        summary: "Cette œuvre n'est pas un roman linéaire : elle mêle essai, récit de fiction et réflexion autobiographique pour interroger notre besoin de raconter. Manuel Pérez Aguado, professeur de littérature, lecteur et écrivain, sert de fil conducteur à une réflexion sur la façon dont les histoires façonnent notre perception du réel. Avec un ton à la fois humoristique et pédagogique, le livre met en valeur la tradition orale, l'école et la transmission de la culture humaniste.",
        readingPath: [
          { title: "1. Manuel et ses origines", summary: "Repère les souvenirs d'enfance et les récits populaires qui nourrissent l'imaginaire de Manuel. Observe le contraste entre tradition orale, culture scolaire et modernité." },
          { title: "2. Le lecteur, le professeur et l'écrivain", summary: "Suis les différentes facettes de Manuel. Demande-toi comment l'expérience de la lecture et de l'enseignement éclaire la vocation d'écrire." },
          { title: "3. Deux voix entre fiction et vie", summary: "Observe l'alternance entre le récit à la troisième personne consacré à Manuel et les interventions à la première personne. La voix qui évoque l'auteur ne se confond pas automatiquement avec l'auteur réel." },
          { title: "4. Transmettre les histoires", summary: "Relie la réflexion sur les récits à la place de l'école et de la culture humaniste. La scène finale de l'enfant et de la vieille femme sous un évonyme condense l'idée de transmission." }
        ],
        themes: ["Raconter et comprendre le réel", "Fiction, autobiographie et mémoire", "Tradition orale et culture écrite", "École et transmission", "Le métier exigeant d'écrivain", "Culture humaniste face à la modernité audiovisuelle"],
        keyIdeas: [
          "Les histoires entendues dans l'enfance aident à interpréter la vie et à imaginer d'autres mondes.",
          "Lire, enseigner et écrire sont présentés comme différentes façons de faire vivre les récits.",
          "L'alternance des voix invite à distinguer le narrateur, le personnage et l'auteur réel.",
          "Transmettre des histoires relie les générations et entretient un dialogue avec la culture."
        ],
        passages: [
          { title: "Les souvenirs du village", cue: "Retrouve un passage sur l'enfance de Manuel et les histoires entendues. Analyse comment la mémoire populaire devient une matière littéraire." },
          { title: "Manuel lecteur ou professeur", cue: "Choisis une scène liée à la lecture, à l'enseignement ou à l'écriture. Observe le ton humoristique et ce qu'il révèle de la vocation." },
          { title: "Les réflexions sur le récit", cue: "Repère un passage où les voix narratives ou les commentaires questionnent les frontières entre fiction et réalité. N'assimile pas directement le narrateur à Landero." },
          { title: "L'image finale de transmission", cue: "Examine la scène finale de l'enfant et de la vieille femme sous l'évonyme. Explique comment cette image résume la transmission d'une histoire." }
        ],
        charactersTitle: "Figures à suivre",
        characters: ["Manuel Pérez Aguado : professeur de littérature, lecteur et écrivain ; « Manolito » pour ses amis et « don Manuel » en classe.", "La voix à la première personne : elle fait écho à Landero et intervient en contrepoint ; distingue la voix narrative de l'auteur biographique.", "L'enfant et la vieille femme : figures anonymes de l'image finale, associées à la transmission des récits."]
      },
      es: {
        title: "Entre líneas: el cuento o la vida",
        category: "OBRA HÍBRIDA",
        author: "Luis Landero",
        authorBio: "Escritor español, Luis Landero se dio a conocer con su primera novela, Juegos de la edad tardía (1989). La narración, los relatos populares y la relación entre ficción y realidad atraviesan su obra.",
        summary: "Esta obra no es una novela lineal: combina ensayo, relato de ficción y reflexión autobiográfica para explorar nuestra necesidad de contar. Manuel Pérez Aguado, profesor de literatura, lector y escritor, sirve de hilo conductor para pensar cómo los relatos moldean nuestra percepción de lo real. Con un tono humorístico y pedagógico, el libro destaca la tradición oral, la escuela y la transmisión de la cultura humanística.",
        readingPath: [
          { title: "1. Manuel y sus orígenes", summary: "Localiza los recuerdos de infancia y los relatos populares que alimentan la imaginación de Manuel. Observa el contraste entre tradición oral, cultura escolar y modernidad." },
          { title: "2. El lector, el profesor y el escritor", summary: "Sigue las distintas facetas de Manuel. Pregúntate cómo la experiencia de la lectura y la enseñanza ilumina la vocación de escribir." },
          { title: "3. Dos voces entre ficción y vida", summary: "Observa la alternancia entre el relato en tercera persona sobre Manuel y las intervenciones en primera persona. La voz que evoca al autor no se identifica automáticamente con el autor real." },
          { title: "4. Transmitir los relatos", summary: "Relaciona la reflexión sobre los relatos con el papel de la escuela y la cultura humanística. La escena final del niño y la anciana bajo un evónimo condensa la idea de transmisión." }
        ],
        themes: ["Contar y comprender lo real", "Ficción, autobiografía y memoria", "Tradición oral y cultura escrita", "Escuela y transmisión", "El exigente oficio de escribir", "Cultura humanística frente a la modernidad audiovisual"],
        keyIdeas: [
          "Las historias escuchadas en la infancia ayudan a interpretar la vida e imaginar otros mundos.",
          "Leer, enseñar y escribir aparecen como distintas formas de dar vida a los relatos.",
          "La alternancia de voces invita a distinguir entre narrador, personaje y autor real.",
          "Transmitir historias une generaciones y mantiene vivo el diálogo con la cultura."
        ],
        passages: [
          { title: "Los recuerdos del pueblo", cue: "Busca un pasaje sobre la infancia de Manuel y las historias que escucha. Analiza cómo la memoria popular se convierte en materia literaria." },
          { title: "Manuel lector o profesor", cue: "Elige una escena relacionada con la lectura, la enseñanza o la escritura. Observa el tono humorístico y lo que revela sobre la vocación." },
          { title: "Las reflexiones sobre el relato", cue: "Localiza un pasaje donde las voces narrativas o los comentarios cuestionen los límites entre ficción y realidad. No identifiques automáticamente al narrador con Landero." },
          { title: "La imagen final de transmisión", cue: "Examina la escena final del niño y la anciana bajo el evónimo. Explica cómo esa imagen resume la transmisión de un relato." }
        ],
        charactersTitle: "Figuras principales",
        characters: ["Manuel Pérez Aguado: profesor de literatura, lector y escritor; «Manolito» para sus amigos y «don Manuel» en clase.", "La voz en primera persona: dialoga con Landero y aparece en contrapunto; distingue la voz narrativa del autor biográfico.", "El niño y la anciana: figuras anónimas de la imagen final, asociadas a la transmisión de los relatos."]
      }
    }
  }
];

const translations = {
  fr: {
    skip: "Aller aux fiches", brandLabel: "Revision Bachi — accueil", navLabel: "Navigation principale", filterLabel: "Filtrer par matière", scrollExplore: "DÉFILE POUR EXPLORER",
    heroArtLabel: "Illustration d'un bureau de révision", statsLabel: "Contenu du site", artSheet: "FICHE Nº 04", artSubject: "HISTOIRE · TERMINALE",
    artNote: "Une démocratie qui se construit.", galleryLabelOne: "01 / TERRITOIRES", galleryTitleOne: "Séville, entre héritage et mouvement",
    galleryLabelTwo: "02 / GÉOGRAPHIE", galleryTitleTwo: "Lire un paysage", galleryLabelThree: "03 / MÉMOIRES", galleryTitleThree: "Les murs se souviennent",
    galleryAltOne: "Vue de la Plaza de España à Séville", galleryAltTwo: "Paysage rural espagnol au coucher du soleil", galleryAltThree: "Rue historique dans une ville espagnole",
    navSheets: "Les fiches", navGrammar: "Grammaire", navMethod: "La méthode", navExam: "Les épreuves", navWorks: "Les œuvres", navArchive: "Annales", navAbout: "À propos", start: "Commencer",
    heroEyebrow: "TON ESPACE DE RÉVISION BACHIBAC", heroPill: "TERMINALE · ÉDITION 2027", heroTitle: "Moins de stress.<br /><span>Plus de déclics.</span>",
    heroDescription: "Des fiches claires, des idées qui restent et un petit pas de plus chaque jour. On révise ensemble ?",
    exploreSheets: "Explorer les fiches", howItWorks: "Comment ça marche",
    heroProof: "<strong>Une notion à la fois.</strong><br />À ton rythme, dans les deux langues.",
    artLabelOne: "COMPRENDRE", artLabelTwo: "RÉVISER À TA FAÇON", heroBottom: "HISTOIRE · GÉOGRAPHIE · LITTÉRATURE ESPAGNOLE",
    statSheets: "fiches pour réviser", statSubjects: "matières essentielles", statLanguages: "un parcours bilingue", statNote: "Le progrès, pas la perfection.",
    sheetsEyebrow: "TA BOÎTE À OUTILS", sheetsTitle: "Les idées clés,<br /><span>sans le brouillard.</span>",
    sheetsIntro: "Choisis un thème, explore sa fiche, puis teste-toi. Pas besoin de tout retenir d'un coup.",
    gramEyebrow: "GRAMMAIRE SANS PANIQUE", gramTitle: "Les bons mots.<br /><span>Les bons temps.</span>",
    gramIntro: "Du vocabulaire utile et des fiches claires pour choisir et former les temps espagnols.",
    grammarFilterLabel: "Filtrer les fiches de grammaire", gramFilterAll: "Tout voir", gramFilterVocab: "Vocabulaire", gramFilterTenses: "Temps verbaux",
    gramWord: "Expression en espagnol", gramMeaning: "Sens / emploi", gramAlternatives: "Synonymes / termes proches", gramExample: "Exemple",
    gramUses: "Quand l'employer", gramFormation: "Formation", gramIrregulars: "Formes irrégulières",
    gramOpen: "Ouvrir la fiche", gramCategoryVocab: "VOCABULAIRE", gramCategoryTense: "TEMPS VERBAL",
    worksEyebrow: "LECTURES & ANALYSES", worksTitle: "Les œuvres,<br /><span>en profondeur.</span>",
    worksIntro: "Résumé, parcours de lecture, passages à analyser et repères sur les auteurs.",
    workNovel: "ROMAN", workText: "ŒUVRE AU PROGRAMME",
    workHistoriaSummary: "Le parcours de Gabriela, institutrice, dans une Espagne en pleine transformation.",
    workLinesSummary: "Une œuvre hybride sur les récits, la mémoire et le lien entre fiction et réalité.",
    workLinesAuthor: "Luis Landero", workOpen: "Ouvrir la fiche de lecture",
    workOpenHistoria: "Ouvrir la fiche de Historia de una maestra", workOpenLines: "Ouvrir la fiche de Entre líneas",
    worksNote: "Les œuvres au programme peuvent varier selon les classes et les années.",
    workBack: "Retour aux œuvres", workSummary: "Résumé", workAuthor: "L'autrice", workSource: "Référence universitaire",
    workReadingPath: "Parcours de lecture", workPassages: "Passages importants à analyser",
    workCharacters: "Personnages", workThemes: "Thèmes clés", workCitations: "Phrases-clés reformulées",
    workCitationNote: "Ces formulations résument des idées de l'œuvre, ce ne sont pas des citations exactes. Si tu dois citer le texte, choisis la phrase directement dans ton exemplaire.",
    workNeedSource: "J'identifie le bon texte avant de préparer la fiche.",
    workNeedSourceDetails: "Il existe plusieurs œuvres intitulées « Entre líneas ». Il me faut le nom de l'auteur (ou une photo du titre / de ta liste de lecture) pour rédiger le bon résumé, les passages et les repères.",
    filterAll: "Tout voir <span>0</span>", filterHistory: "Histoire <span>0</span>", filterGeography: "Géographie <span>0</span>", filterLiterature: "Littérature <span>0</span>",
    searchPlaceholder: "Chercher un thème…", noResults: "Aucune fiche ne correspond. Essaie un autre mot-clé.",
    progressStart: "Tu n'as pas encore commencé — choisis une fiche pour te lancer.",
    progressPartial: "fiches terminées — chaque petit pas compte.", progressDone: "Bravo ! Toutes les fiches sont terminées.",
    curriculumNote: "<strong>Un repère utile :</strong> les programmes d'histoire-géographie sont nationaux. En littérature, les œuvres étudiées peuvent varier selon les classes et les années ; ces fiches couvrent les grands repères et méthodes, pas une liste figée d'œuvres au programme.",
    methodEyebrow: "UNE MÉTHODE QUI TIENT LA ROUTE", methodTitle: "Comprendre.<br /><span>Se rappeler.</span><br />Réussir.",
    methodDescription: "Relis moins. Récupère l'information de mémoire, vérifie, puis reviens-y plus tard. C'est l'effort qui fait la différence.",
    tryMethod: "Tester la méthode", stepOneTitle: "Lis pour comprendre", stepOneBody: "Repère les dates, les notions et les liens de cause à effet. Pas de surlignage arc-en-ciel.",
    stepTwoTitle: "Cache et rappelle", stepTwoBody: "Retourne la carte et formule la réponse avec tes propres mots, à voix haute ou par écrit.",
    stepThreeTitle: "Reviens-y demain", stepThreeBody: "Une courte révision espacée vaut mieux qu'une longue nuit blanche. Tu construis des réflexes.",
    examEyebrow: "LE MODE EXAMEN, SANS PANIQUE", examTitle: "Tu sais plus<br /><span>que tu ne crois.</span>",
    examIntro: "Des méthodes pas-à-pas pour organiser tes idées et montrer ce que tu sais. Adapte toujours ta réponse au sujet et aux consignes de ton professeur.",
    examHistoryLabel: "HISTOIRE", examHistoryTitle: "Construire une composition",
    examHistoryIntro: "Une réponse organisée, avec une idée directrice et des repères précis.",
    examHistoryStepOneTitle: "Décode le sujet", examHistoryStepOne: "Repère le verbe, les dates, les lieux et les mots-clés.",
    examHistoryStepTwoTitle: "Pose ta question", examHistoryStepTwo: "Transforme le sujet en une problématique claire.",
    examHistoryStepThreeTitle: "Bâtis ton plan", examHistoryStepThree: "Classe tes idées en 2 ou 3 parties qui répondent au sujet.",
    examHistoryStepFourTitle: "Prouve chaque idée", examHistoryStepFour: "Ajoute dates, acteurs et exemples, puis explique leur intérêt.",
    examHistoryStepFiveTitle: "Conclue franchement", examHistoryStepFive: "Réponds à la problématique en quelques phrases.",
    examHistoryReminder: "✦ Repère → question → plan → preuves",
    examGeoLabel: "GÉOGRAPHIE", examGeoTitle: "Lire un document avec méthode",
    examGeoIntro: "Décris ce que tu observes, puis explique ce que ça révèle sur l’espace.",
    examGeoStepOneTitle: "Présente la source", examGeoStepOne: "Nature, date, auteur, échelle et territoire représenté.",
    examGeoStepTwoTitle: "Lis la légende ou les données", examGeoStepTwo: "Choisis un chiffre, un lieu ou un contraste précis à citer.",
    examGeoStepThreeTitle: "Fais ressortir l’organisation", examGeoStepThree: "Repère les centres, les axes, les marges et les évolutions.",
    examGeoStepFourTitle: "Explique avec le cours", examGeoStepFour: "Relie l’observation à une notion et à un exemple situé.",
    examGeoStepFiveTitle: "Garde du recul", examGeoStepFive: "Précise ce que le document montre — et ce qu’il ne montre pas.",
    examGeoReminder: "✦ Je vois… / Cela s’explique par…",
    examLitLabel: "LITTÉRATURE ESPAGNOLE", examLitTitle: "Analyser un texte, pas le résumer",
    examLitIntro: "Chaque interprétation s’appuie sur un détail du texte et explique son effet.",
    examLitStepOneTitle: "Situe l’extrait", examLitStepOne: "Repère l’œuvre, la voix, la situation et le contexte utile.",
    examLitStepTwoTitle: "Trouve l’enjeu", examLitStepTwo: "Demande-toi ce que le texte fait comprendre ou ressentir.",
    examLitStepThreeTitle: "Organise tes axes", examLitStepThree: "Construis 2 ou 3 idées qui font avancer ton interprétation.",
    examLitStepFourTitle: "Cite et analyse", examLitStepFour: "Courte citation, procédé repéré, effet expliqué : les trois vont ensemble.",
    examLitStepFiveTitle: "Relie au sens", examLitStepFive: "Montre comment les choix d’écriture servent l’idée principale.",
    examLitReminder: "✦ Idée + citation + interprétation",
    examEsLabel: "RÉDIGER EN ESPAGNOL", examEsTitle: "Fais entendre ta pensée",
    examEsIntro: "Une langue claire et des arguments bien reliés valent mieux que des phrases compliquées.",
    examEsStepOneTitle: "Réponds à la consigne", examEsStepOne: "Prends position ou annonce clairement l’idée que tu défends.",
    examEsStepTwoTitle: "Un paragraphe, une idée", examEsStepTwo: "Explique l’argument et appuie-le sur un exemple pertinent.",
    examEsStepThreeTitle: "Relie tes idées", examEsStepThree: "Utilise des connecteurs pour guider la lecture, sans les empiler.",
    examEsStepFourTitle: "Choisis des phrases sûres", examEsStepFour: "Vérifie les temps, les accords, les accents et les mots de liaison.",
    examEsStepFiveTitle: "Garde 5 minutes pour relire", examEsStepFive: "Corrige d’abord les erreurs que tu sais repérer facilement.",
    examEsReminder: "✦ Consigne → idée → exemple → relecture",
    examOralLabel: "EXPRESSION ORALE EN ESPAGNOL", examOralTitle: "Prendre la parole avec méthode",
    examOralIntro: "Structure ton intervention, appuie tes idées sur des exemples et parle sans lire un texte rédigé.",
    examOralStepOneTitle: "Clarifie le format", examOralStepOne: "Vérifie le sujet, la durée, le support et l'échange attendu.",
    examOralStepTwoTitle: "Prépare ta réponse", examOralStepTwo: "Choisis une idée directrice, deux ou trois étapes et des exemples.",
    examOralStepThreeTitle: "Lance clairement l'exposé", examOralStepThree: "Présente le thème, la question et le chemin que tu vas suivre.",
    examOralStepFourTitle: "Développe sans lire", examOralStepFour: "Utilise des notes brèves, des phrases claires et des transitions.",
    examOralStepFiveTitle: "Conclue et échange", examOralStepFive: "Réponds au sujet, écoute la question et reformule si besoin.",
    examOralReminder: "✦ sujet → idée → exemples → échange",
    examFootnote: "Petit rappel : les formats et consignes peuvent varier. Le sujet et les indications de ton professeur passent toujours en premier.",
    examOpen: "Voir le plan détaillé",
    coefficientEyebrow: "BACCALAURÉAT · SESSION",
    coefficientTitle: "Les coefficients en un coup d’œil",
    coefficientIntro: "Une vue claire de la répartition des coefficients du Bac général et des épreuves spécifiques Bachibac.",
    coefficientTotalLabel: "coefficients au total",
    coefficientBachibacLabel: "coefficients spécifiques Bachibac",
    coefficientBachibacCaption: "épreuves spécifiques",
    coefficientShareLabel: "du total",
    coefficientGroupTerminal: "Épreuves terminales",
    coefficientGroupContinuous: "Contrôle continu",
    coefficientGroupAnticipated: "Épreuve anticipée",
    coefficientNote: "Les sous-totaux sont recalculés à partir des coefficients détaillés. Vérifie les règles officielles de ta session.",
    contentLoadError: "Les ajouts éditables ne peuvent pas être chargés ici. Ouvre le site publié pour voir les dernières fiches et le graphique.",
    contentInvalidError: "Le fichier de contenus en ligne est invalide. Les fiches principales restent disponibles, mais les ajouts ne sont pas affichés.",
    practiceEyebrow: "S'ENTRAÎNER POUR DE VRAI", practiceTitle: "Annales &amp;<br /><span>bac blanc.</span>",
    practiceIntro: "Les sujets officiels sont clairement distingués des exercices originaux. Entraîne-toi sur les quatre formats, puis vérifie ton raisonnement.",
    archiveOfficialTitle: "Annales officielles", archiveOfficialText: "Sujets écrits de Bachibac publiés par l'Académie de Normandie : littérature et histoire-géographie, classés par session.",
    archiveOfficialLink: "Consulter les sujets officiels", archiveNotice: "Les formats, durées et consignes peuvent évoluer : vérifie toujours la session et les indications de ton professeur.",
    practiceTitleHistory: "Composition d'histoire", practiceTitleGeography: "Analyse de documents en géographie",
    practiceTitleLiterature: "Analyse littéraire en espagnol", practiceTitleWriting: "Expression écrite en espagnol",
    practiceCardHistory: "Sujet original · argumenter avec des repères historiques",
    practiceCardGeography: "Sujet original · analyser un jeu de données fictif",
    practiceCardLiterature: "Sujet original · commenter un court texte inédit",
    practiceCardWriting: "Sujet original · défendre un point de vue en espagnol",
    practiceOpen: "Ouvrir le sujet d'entraînement", trainingBack: "Retour aux annales et entraînements",
    trainingPrompt: "Consigne", trainingSupport: "Document / support", trainingQuestions: "Travail demandé",
    trainingCorrection: "Pistes de correction", trainingNote: "Sujet pédagogique original, non officiel. Adapte le temps et la longueur aux consignes données en classe.",
    galleryEyebrow: "UN PEU D'INSPIRATION", galleryTitle: "Des lieux, des voix,<br /><span>des histoires.</span>",
    galleryIntro: "L'histoire se lit aussi dans les paysages et les traces qu'on laisse derrière soi.",
    galleryCaption: "Observer, c'est déjà commencer à comprendre.",
    aboutEyebrow: "POUR LE PARCOURS BACHIBAC", aboutTitle: "Deux langues.<br /><span>Un même élan.</span>",
    aboutDescription: "Revision Bachi est un espace de révision pensé pour les élèves de Terminale Bachibac. Des repères accessibles pour naviguer entre les programmes français et espagnols, gagner en confiance et avancer à ton rythme.",
    aboutDisclaimer: "Un support de révision, pas un remplacement de tes cours : vérifie toujours les consignes et les œuvres données par ton professeur.",
    libraryLink: "Toutes les fiches détaillées", quizLibraryLink: "Tous les quiz", teacherGuide: "Guide enseignants",
    backToSheets: "À toi de jouer", footerLine: "Fait avec soin pour celles et ceux qui avancent entre deux cultures.", backTop: "Retour en haut ↑",
    subject: { history: "Histoire", geography: "Géographie", literature: "Littérature" },
    open: "Ouvrir la fiche", complete: "Marquer comme révisée", completed: "Révisée", completeAction: "Marquer comme révisée",
    detailBackSheet: "Retour aux fiches", detailBackMethod: "Retour aux épreuves", detailBackGrammar: "Retour à la grammaire",
    detailPurpose: "L'objectif", detailExplanation: "Pourquoi cette étape compte", detailFormulation: "Formulation possible",
    detailTemplate: "Le plan à retenir", detailReminder: "À adapter au sujet et aux consignes de ton professeur.",
    detailReview: "Marquer comme révisée", detailReviewed: "Fiche révisée",
    lead: "L'ESSENTIEL", facts: "REPÈRES À RETENIR", dates: "DATES & NOTIONS", takeaway: "À GARDER EN TÊTE",
    selfTest: "CARTE MÉMOIRE", flashcardDeck: "CARTES MÉMOIRE", flashcardCounter: "Carte", flashcardDatePrompt: "Que faut-il retenir de {date} ?", flashcardPrevious: "Précédente", flashcardNext: "Suivante",
    hideAnswer: "Masquer la réponse", revealAnswer: "Voir la réponse", close: "Fermer", question: "À toi : ",
    navQuiz: "Quiz", quizEyebrow: "PETITS QUIZ, GRANDS DÉCLICS", quizTitle: "Teste tes repères.<br /><span>À ton rythme.</span>",
    quizIntro: "Un quiz bilingue par matière, avec une correction immédiate pour comprendre tes erreurs.",
    quizStart: "Commencer le quiz", quizNext: "Question suivante", quizFinish: "Voir mon score", quizRetry: "Recommencer",
    quizQuestion: "Question", quizCorrect: "Bien joué !", quizIncorrect: "Pas tout à fait.", quizExplanation: "À retenir",
    quizScore: "Ton score", quizResult: "Quiz terminé", diagramsTitle: "SCHÉMAS DU COURS",
    diagramModeLabel: "Version du schéma", diagramBlank: "À compléter", diagramCorrected: "Corrigé",
    diagramBlankHint: "Essaie de compléter le schéma à partir de ton cours, puis affiche la correction.",
    diagramReviewHint: "Compare la correction avec ton cours et vérifie les notions que tu veux retenir.",
    diagramBlankLine: "________________", diagramBaseline: "Ligne de base / côte", diagramNauticalMiles: "milles nautiques",
    searchTitle: "Chercher parmi les fiches", menuOpen: "Ouvrir le menu", menuClose: "Fermer le menu"
  },
  es: {
    skip: "Ir a las fichas", brandLabel: "Revision Bachi — inicio", navLabel: "Navegación principal", filterLabel: "Filtrar por materia", scrollExplore: "DESLIZA PARA EXPLORAR",
    heroArtLabel: "Ilustración de un escritorio de estudio", statsLabel: "Contenido del sitio", artSheet: "FICHA Nº 04", artSubject: "HISTORIA · TERMINALE",
    artNote: "Una democracia en construcción.", galleryLabelOne: "01 / TERRITORIOS", galleryTitleOne: "Sevilla, entre herencia y cambio",
    galleryLabelTwo: "02 / GEOGRAFÍA", galleryTitleTwo: "Leer un paisaje", galleryLabelThree: "03 / MEMORIA", galleryTitleThree: "Las paredes recuerdan",
    galleryAltOne: "Vista de la Plaza de España en Sevilla", galleryAltTwo: "Paisaje rural español al atardecer", galleryAltThree: "Calle histórica en una ciudad española",
    navSheets: "Las fichas", navGrammar: "Gramática", navMethod: "El método", navExam: "Los exámenes", navWorks: "Las obras", navArchive: "Exámenes pasados", navAbout: "Acerca de", start: "Empezar",
    heroEyebrow: "TU ESPACIO DE REPASO BACHIBAC", heroPill: "TERMINALE · EDICIÓN 2027", heroTitle: "Menos estrés.<br /><span>Más claridad.</span>",
    heroDescription: "Fichas claras, ideas que permanecen y un pequeño paso cada día. ¿Repasamos juntos?",
    exploreSheets: "Explorar las fichas", howItWorks: "Cómo funciona",
    heroProof: "<strong>Una idea a la vez.</strong><br />A tu ritmo, en las dos lenguas.",
    artLabelOne: "COMPRENDER", artLabelTwo: "REPASAR A TU MANERA", heroBottom: "HISTORIA · GEOGRAFÍA · LITERATURA ESPAÑOLA",
    statSheets: "fichas para repasar", statSubjects: "materias esenciales", statLanguages: "un recorrido bilingüe", statNote: "Progreso, no perfección.",
    sheetsEyebrow: "TU CAJA DE HERRAMIENTAS", sheetsTitle: "Las ideas clave,<br /><span>sin confusión.</span>",
    sheetsIntro: "Elige un tema, explora su ficha y ponte a prueba. No hace falta memorizarlo todo de golpe.",
    gramEyebrow: "GRAMÁTICA SIN PÁNICO", gramTitle: "Las palabras justas.<br /><span>Los tiempos clave.</span>",
    gramIntro: "Vocabulario útil y fichas claras para elegir y formar los tiempos verbales en español.",
    grammarFilterLabel: "Filtrar las fichas de gramática", gramFilterAll: "Ver todo", gramFilterVocab: "Vocabulario", gramFilterTenses: "Tiempos verbales",
    gramWord: "Expresión en español", gramMeaning: "Significado / uso", gramAlternatives: "Sinónimos / términos cercanos", gramExample: "Ejemplo",
    gramUses: "Cuándo usarlo", gramFormation: "Formación", gramIrregulars: "Formas irregulares",
    gramOpen: "Abrir la ficha", gramCategoryVocab: "VOCABULARIO", gramCategoryTense: "TIEMPO VERBAL",
    worksEyebrow: "LECTURAS Y ANÁLISIS", worksTitle: "Las obras,<br /><span>a fondo.</span>",
    worksIntro: "Resumen, recorrido de lectura, pasajes para analizar e información sobre los autores.",
    workNovel: "NOVELA", workText: "OBRA DEL PROGRAMA",
    workHistoriaSummary: "El recorrido de Gabriela, maestra, en una España en plena transformación.",
    workLinesSummary: "Una obra híbrida sobre los relatos, la memoria y el vínculo entre ficción y realidad.",
    workLinesAuthor: "Luis Landero", workOpen: "Abrir la ficha de lectura",
    workOpenHistoria: "Abrir la ficha de Historia de una maestra", workOpenLines: "Abrir la ficha de Entre líneas",
    worksNote: "Las obras del programa pueden variar según el centro y el curso.",
    workBack: "Volver a las obras", workSummary: "Resumen", workAuthor: "La autora", workSource: "Referencia académica",
    workReadingPath: "Recorrido de lectura", workPassages: "Pasajes importantes para analizar",
    workCharacters: "Personajes", workThemes: "Temas clave", workCitations: "Ideas clave reformuladas",
    workCitationNote: "Estas formulaciones resumen ideas de la obra; no son citas literales. Si necesitas citar el texto, elige la frase directamente en tu ejemplar.",
    workNeedSource: "Identifico el texto correcto antes de preparar la ficha.",
    workNeedSourceDetails: "Hay varias obras tituladas «Entre líneas». Necesito el nombre del autor (o una foto de la portada / de tu lista de lectura) para redactar el resumen y seleccionar los pasajes adecuados.",
    filterAll: "Ver todo <span>0</span>", filterHistory: "Historia <span>0</span>", filterGeography: "Geografía <span>0</span>", filterLiterature: "Literatura <span>0</span>",
    searchPlaceholder: "Buscar un tema…", noResults: "No hay fichas que coincidan. Prueba con otra palabra.",
    progressStart: "Todavía no has empezado — elige una ficha para comenzar.",
    progressPartial: "fichas completadas — cada pequeño paso cuenta.", progressDone: "¡Enhorabuena! Has terminado todas las fichas.",
    curriculumNote: "<strong>Una referencia útil:</strong> los programas de historia y geografía son nacionales. En literatura, las obras estudiadas pueden variar según el centro y el curso; estas fichas cubren los grandes referentes y métodos, no una lista fija de obras obligatorias.",
    methodEyebrow: "UN MÉTODO QUE FUNCIONA", methodTitle: "Comprender.<br /><span>Recordar.</span><br />Avanzar.",
    methodDescription: "Lee menos veces. Intenta recordar la información, compruébala y vuelve a ella más tarde. El esfuerzo marca la diferencia.",
    tryMethod: "Probar el método", stepOneTitle: "Lee para comprender", stepOneBody: "Identifica fechas, conceptos y relaciones de causa y efecto. No hace falta subrayarlo todo.",
    stepTwoTitle: "Tapa y recuerda", stepTwoBody: "Gira la tarjeta y formula la respuesta con tus propias palabras, en voz alta o por escrito.",
    stepThreeTitle: "Vuelve mañana", stepThreeBody: "Un repaso breve y espaciado es mejor que una noche en vela. Así construyes automatismos.",
    examEyebrow: "MODO EXAMEN, SIN PÁNICO", examTitle: "Sabes más<br /><span>de lo que crees.</span>",
    examIntro: "Métodos paso a paso para organizar tus ideas y demostrar lo que sabes. Adapta siempre la respuesta al enunciado y a las indicaciones de tu profesor.",
    examHistoryLabel: "HISTORIA", examHistoryTitle: "Construir una composición",
    examHistoryIntro: "Una respuesta organizada, con una idea directriz y referencias precisas.",
    examHistoryStepOneTitle: "Descifra el enunciado", examHistoryStepOne: "Identifica el verbo, las fechas, los lugares y las palabras clave.",
    examHistoryStepTwoTitle: "Formula la pregunta", examHistoryStepTwo: "Convierte el tema en una problemática clara.",
    examHistoryStepThreeTitle: "Prepara el plan", examHistoryStepThree: "Ordena tus ideas en 2 o 3 partes que respondan al tema.",
    examHistoryStepFourTitle: "Demuestra cada idea", examHistoryStepFour: "Añade fechas, actores y ejemplos; explica por qué son relevantes.",
    examHistoryStepFiveTitle: "Concluye con claridad", examHistoryStepFive: "Responde a la problemática en unas pocas frases.",
    examHistoryReminder: "✦ Referencias → pregunta → plan → pruebas",
    examGeoLabel: "GEOGRAFÍA", examGeoTitle: "Analizar un documento paso a paso",
    examGeoIntro: "Describe lo que observas y explica qué revela sobre el espacio.",
    examGeoStepOneTitle: "Presenta la fuente", examGeoStepOne: "Tipo, fecha, autor, escala y territorio representado.",
    examGeoStepTwoTitle: "Lee la leyenda o los datos", examGeoStepTwo: "Elige una cifra, un lugar o un contraste concreto para citar.",
    examGeoStepThreeTitle: "Reconoce la organización", examGeoStepThree: "Localiza centros, ejes, periferias y cambios.",
    examGeoStepFourTitle: "Explica con lo aprendido", examGeoStepFour: "Relaciona la observación con un concepto y un ejemplo situado.",
    examGeoStepFiveTitle: "Mantén la perspectiva", examGeoStepFive: "Aclara qué muestra el documento y qué no permite afirmar.",
    examGeoReminder: "✦ Observo… / Se explica por…",
    examLitLabel: "LITERATURA ESPAÑOLA", examLitTitle: "Analizar un texto, no resumirlo",
    examLitIntro: "Cada interpretación se apoya en un detalle del texto y explica su efecto.",
    examLitStepOneTitle: "Sitúa el fragmento", examLitStepOne: "Identifica la obra, la voz, la situación y el contexto necesario.",
    examLitStepTwoTitle: "Encuentra el tema central", examLitStepTwo: "Pregúntate qué hace comprender o sentir el texto.",
    examLitStepThreeTitle: "Organiza tus ideas", examLitStepThree: "Construye 2 o 3 ejes que desarrollen tu interpretación.",
    examLitStepFourTitle: "Cita y analiza", examLitStepFour: "Cita breve, recurso identificado y efecto explicado: van juntos.",
    examLitStepFiveTitle: "Conecta con el sentido", examLitStepFive: "Muestra cómo las decisiones de escritura sostienen la idea principal.",
    examLitReminder: "✦ Idea + cita + interpretación",
    examEsLabel: "ESCRIBIR EN ESPAÑOL", examEsTitle: "Haz que se entienda tu idea",
    examEsIntro: "Un lenguaje claro y argumentos bien conectados valen más que frases complicadas.",
    examEsStepOneTitle: "Responde a la consigna", examEsStepOne: "Expón tu postura o la idea que vas a defender.",
    examEsStepTwoTitle: "Un párrafo, una idea", examEsStepTwo: "Explica el argumento y apóyalo con un ejemplo pertinente.",
    examEsStepThreeTitle: "Conecta tus ideas", examEsStepThree: "Usa conectores para guiar la lectura, sin acumularlos.",
    examEsStepFourTitle: "Elige frases seguras", examEsStepFour: "Revisa tiempos verbales, concordancia, tildes y conectores.",
    examEsStepFiveTitle: "Reserva 5 minutos para revisar", examEsStepFive: "Corrige primero los errores que puedas detectar fácilmente.",
    examEsReminder: "✦ Consigna → idea → ejemplo → revisión",
    examOralLabel: "EXPRESIÓN ORAL EN ESPAÑOL", examOralTitle: "Hablar con método",
    examOralIntro: "Organiza tu intervención, apoya las ideas con ejemplos y habla sin leer un texto redactado.",
    examOralStepOneTitle: "Aclara el formato", examOralStepOne: "Comprueba el tema, el tiempo, el apoyo y si habrá intercambio.",
    examOralStepTwoTitle: "Prepara tu respuesta", examOralStepTwo: "Elige una idea principal, dos o tres partes y ejemplos.",
    examOralStepThreeTitle: "Abre con claridad", examOralStepThree: "Presenta el tema, la pregunta y el recorrido de tu exposición.",
    examOralStepFourTitle: "Desarrolla sin leer", examOralStepFour: "Usa notas breves, frases claras y transiciones.",
    examOralStepFiveTitle: "Concluye y dialoga", examOralStepFive: "Responde al tema, escucha la pregunta y reformúlala si hace falta.",
    examOralReminder: "✦ tema → idea → ejemplos → intercambio",
    examFootnote: "Recuerda: los formatos y las consignas pueden variar. El enunciado y las indicaciones de tu profesor son prioritarios.",
    examOpen: "Ver el plan detallado",
    coefficientEyebrow: "BACHILLERATO · CONVOCATORIA",
    coefficientTitle: "Los coeficientes de un vistazo",
    coefficientIntro: "Una visión clara del reparto de coeficientes del Bachillerato general y de las pruebas específicas del Bachibac.",
    coefficientTotalLabel: "coeficientes en total",
    coefficientBachibacLabel: "coeficientes específicos Bachibac",
    coefficientBachibacCaption: "pruebas específicas",
    coefficientShareLabel: "del total",
    coefficientGroupTerminal: "Pruebas finales",
    coefficientGroupContinuous: "Evaluación continua",
    coefficientGroupAnticipated: "Prueba anticipada",
    coefficientNote: "Los subtotales se recalculan a partir de los coeficientes detallados. Comprueba las normas oficiales de tu convocatoria.",
    contentLoadError: "No se pueden cargar aquí los contenidos editables. Abre el sitio publicado para ver las últimas fichas y el gráfico.",
    contentInvalidError: "El archivo de contenidos en línea no es válido. Las fichas principales siguen disponibles, pero no se muestran los añadidos.",
    practiceEyebrow: "PRACTICAR EN SERIO", practiceTitle: "Exámenes pasados &amp;<br /><span>simulacros.</span>",
    practiceIntro: "Los exámenes oficiales se distinguen claramente de los ejercicios originales. Practica los cuatro formatos y comprueba tu razonamiento.",
    archiveOfficialTitle: "Exámenes oficiales", archiveOfficialText: "Pruebas escritas de Bachibac publicadas por la Academia de Normandía: literatura e historia-geografía, organizadas por convocatoria.",
    archiveOfficialLink: "Consultar las pruebas oficiales", archiveNotice: "Los formatos, la duración y las consignas pueden cambiar: comprueba siempre la convocatoria y las indicaciones de tu profesor.",
    practiceTitleHistory: "Composición de historia", practiceTitleGeography: "Análisis de documentos geográficos",
    practiceTitleLiterature: "Análisis literario en español", practiceTitleWriting: "Expresión escrita en español",
    practiceCardHistory: "Tema original · argumentar con referencias históricas",
    practiceCardGeography: "Tema original · analizar datos ficticios",
    practiceCardLiterature: "Tema original · comentar un texto breve inédito",
    practiceCardWriting: "Tema original · defender una postura en español",
    practiceOpen: "Abrir el ejercicio de práctica", trainingBack: "Volver a exámenes pasados y simulacros",
    trainingPrompt: "Consigna", trainingSupport: "Documento / material", trainingQuestions: "Tareas", trainingCorrection: "Orientaciones para corregir",
    trainingNote: "Ejercicio pedagógico original, no oficial. Adapta el tiempo y la extensión a las indicaciones de clase.",
    galleryEyebrow: "UN POCO DE INSPIRACIÓN", galleryTitle: "Lugares, voces,<br /><span>historias.</span>",
    galleryIntro: "La historia también se lee en los paisajes y en las huellas que dejamos.",
    galleryCaption: "Observar ya es empezar a comprender.",
    aboutEyebrow: "PARA EL RECORRIDO BACHIBAC", aboutTitle: "Dos lenguas.<br /><span>Un mismo impulso.</span>",
    aboutDescription: "Revision Bachi es un espacio de repaso pensado para estudiantes de Terminale Bachibac. Referencias accesibles para moverse entre los programas francés y español, ganar confianza y avanzar a tu ritmo.",
    aboutDisclaimer: "Un apoyo para repasar, no un sustituto de tus clases: comprueba siempre las indicaciones y las obras que te haya dado tu profesor.",
    libraryLink: "Todas las fichas detalladas", quizLibraryLink: "Todos los quiz", teacherGuide: "Guía para docentes",
    backToSheets: "Ahora te toca", footerLine: "Hecho con cariño para quienes avanzan entre dos culturas.", backTop: "Volver arriba ↑",
    subject: { history: "Historia", geography: "Geografía", literature: "Literatura" },
    open: "Abrir la ficha", complete: "Marcar como repasada", completed: "Repasada", completeAction: "Marcar como repasada",
    detailBackSheet: "Volver a las fichas", detailBackMethod: "Volver a los exámenes", detailBackGrammar: "Volver a la gramática",
    detailPurpose: "El objetivo", detailExplanation: "Por qué importa este paso", detailFormulation: "Una formulación posible",
    detailTemplate: "El plan que conviene recordar", detailReminder: "Adapta el método al tema y a las indicaciones de tu profesor.",
    detailReview: "Marcar como repasada", detailReviewed: "Ficha repasada",
    lead: "LO ESENCIAL", facts: "IDEAS CLAVE", dates: "FECHAS Y CONCEPTOS", takeaway: "PARA RECORDAR",
    selfTest: "TARJETA DE MEMORIA", flashcardDeck: "TARJETAS DE MEMORIA", flashcardCounter: "Tarjeta", flashcardDatePrompt: "¿Qué hay que recordar sobre {date}?", flashcardPrevious: "Anterior", flashcardNext: "Siguiente",
    hideAnswer: "Ocultar la respuesta", revealAnswer: "Ver la respuesta", close: "Cerrar", question: "Te toca: ",
    navQuiz: "Quiz", quizEyebrow: "PEQUEÑOS QUIZ, GRANDS DÉCLICS", quizTitle: "Pon a prueba tus ideas.<br /><span>A tu ritmo.</span>",
    quizIntro: "Un quiz bilingüe por materia, con corrección inmediata para entender tus errores.",
    quizStart: "Empezar el quiz", quizNext: "Siguiente pregunta", quizFinish: "Ver mi puntuación", quizRetry: "Repetir",
    quizQuestion: "Pregunta", quizCorrect: "¡Muy bien!", quizIncorrect: "No exactamente.", quizExplanation: "Para recordar",
    quizScore: "Tu puntuación", quizResult: "Quiz terminado", diagramsTitle: "ESQUEMAS DEL CURSO",
    diagramModeLabel: "Versión del esquema", diagramBlank: "Para completar", diagramCorrected: "Corregido",
    diagramBlankHint: "Intenta completar el esquema con tus apuntes y después consulta la solución.",
    diagramReviewHint: "Compara la solución con tus apuntes y repasa los conceptos que quieras recordar.",
    diagramBlankLine: "________________", diagramBaseline: "Línea de base / costa", diagramNauticalMiles: "millas náuticas",
    searchTitle: "Buscar entre las fichas", menuOpen: "Abrir el menú", menuClose: "Cerrar el menú"
  }
};

const grid = document.querySelector("#sheets-grid");
const grammarGrid = document.querySelector("#grammar-grid");
const practiceGrid = document.querySelector("#practice-grid");
const quizGrid = document.querySelector("#quiz-grid");
const searchInput = document.querySelector("#search-input");
const detailView = document.querySelector("#detail-view");
const detailContent = document.querySelector("#detail-content");
const overviewSections = [...document.querySelectorAll("main > section:not(#detail-view)")];
let revealObserver = null;
let activeFlashcardSheetId = "";
let activeFlashcardIndex = 0;
let flashcardRevealed = false;
const quizStates = new Map();
const QUIZ_QUESTIONS_PER_SESSION = 5;
const QUIZ_PERFORMANCE_STORAGE_KEY = "revision-bachi-quiz-performance";
const quizPerformance = loadQuizPerformance();
const diagramModes = new Map();
const completedSheets = new Set(loadArray("revision-bachi-completed"));
const savedLanguage = localStorage.getItem("revision-bachi-language");
let language = savedLanguage === "es" ? "es" : "fr";
let activeFilter = "all";
let activeGrammarFilter = "all";
let coefficientData = null;
let contentLoadErrorKey = "";

function loadArray(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data.filter((item) => typeof item === "string") : [];
  } catch (error) {
    console.warn(`Could not read saved setting "${key}".`, error);
    return [];
  }
}

function loadQuizPerformance() {
  try {
    const data = JSON.parse(localStorage.getItem(QUIZ_PERFORMANCE_STORAGE_KEY) || "{}");
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      console.warn("Saved quiz performance data had an invalid format.");
      return new Map();
    }

    return new Map(Object.entries(data)
      .filter(([, stats]) => stats && Number.isFinite(stats.mistakes) && Number.isFinite(stats.correctAnswers))
      .map(([key, stats]) => [key, {
        mistakes: Math.max(0, Math.min(4, Math.floor(stats.mistakes))),
        correctAnswers: Math.max(0, Math.min(10, Math.floor(stats.correctAnswers)))
      }]));
  } catch (error) {
    console.warn("Could not read saved quiz performance data.", error);
    return new Map();
  }
}

function saveQuizPerformance() {
  const data = {};
  quizPerformance.forEach((stats, key) => { data[key] = stats; });
  try {
    localStorage.setItem(QUIZ_PERFORMANCE_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn("Could not save quiz performance data.", error);
  }
}

function recordQuizAnswer(quizId, questionIndex, isCorrect) {
  const key = `${quizId}:${questionIndex}`;
  const previous = quizPerformance.get(key) || { mistakes: 0, correctAnswers: 0 };
  quizPerformance.set(key, {
    mistakes: isCorrect ? Math.max(0, previous.mistakes - 1) : Math.min(4, previous.mistakes + 1),
    correctAnswers: isCorrect ? Math.min(10, previous.correctAnswers + 1) : 0
  });
  saveQuizPerformance();
}

function getQuizQuestionWeight(quizId, questionIndex) {
  const stats = quizPerformance.get(`${quizId}:${questionIndex}`) || { mistakes: 0, correctAnswers: 0 };
  return Math.max(0.25, (1 + stats.mistakes * 2) / (1 + stats.correctAnswers * 0.35));
}

function chooseQuizQuestion(quiz, previousQuestionIndex = -1, masteredQuestionIndices = []) {
  const mastered = new Set(masteredQuestionIndices);
  const candidates = quiz.questions
    .map((question, index) => index)
    .filter((index) => index !== previousQuestionIndex && !mastered.has(index));
  if (!candidates.length) throw new Error(`Quiz "${quiz.id}" has no eligible questions.`);

  const weightedCandidates = candidates.map((index) => ({ index, weight: getQuizQuestionWeight(quiz.id, index) }));
  const totalWeight = weightedCandidates.reduce((total, item) => total + item.weight, 0);
  let threshold = Math.random() * totalWeight;
  for (const item of weightedCandidates) {
    threshold -= item.weight;
    if (threshold < 0) return item.index;
  }
  return weightedCandidates[weightedCandidates.length - 1].index;
}

function quizSessionLength(quiz) {
  return Math.min(QUIZ_QUESTIONS_PER_SESSION, quiz.questions.length);
}

function createQuizSession(quiz) {
  return {
    started: true,
    index: 0,
    score: 0,
    answered: false,
    complete: false,
    currentQuestionIndex: chooseQuizQuestion(quiz),
    masteredQuestionIndices: []
  };
}

function text(value) {
  return value[language];
}

function t(key) {
  return key.split(".").reduce((value, part) => value && value[part], translations[language]);
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  localStorage.setItem("revision-bachi-language", language);
  document.documentElement.lang = language;
  document.querySelector("#language-label").textContent = language.toUpperCase();
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[language][key]) element.placeholder = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    if (translations[language][key]) element.setAttribute("aria-label", translations[language][key]);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const key = element.dataset.i18nAlt;
    if (translations[language][key]) element.alt = translations[language][key];
  });
  document.querySelectorAll("[data-lang-href]").forEach((element) => {
    element.href = element.dataset.langHref.replace("{lang}", language);
  });
  document.querySelector("#language-switch").setAttribute("aria-label", language === "fr" ? "Cambiar idioma a español" : "Changer la langue en français");
  document.querySelector("#menu-toggle").setAttribute("aria-label", t("menuOpen"));
  renderAll();
  if (contentLoadErrorKey) {
    document.querySelector("#content-load-error").textContent = t(contentLoadErrorKey);
  }
}

function renderAll() {
  [renderSheets, renderGrammarCards, renderPracticeCards, renderQuizzes, renderProgress, renderCoefficients, renderRoute].forEach((render) => {
    try {
      render();
    } catch (error) {
      console.error(`Revision Bachi: ${render.name} failed.`, error);
    }
  });
}

function getSearchText(sheet) {
  return [
    sheet.title.fr, sheet.title.es, sheet.subtitle.fr, sheet.subtitle.es,
    sheet.lead.fr, sheet.lead.es, ...sheet.tags.fr, ...sheet.tags.es,
    ...sheet.facts.fr, ...sheet.facts.es,
    ...(sheet.extraFacts ? [...sheet.extraFacts.fr, ...sheet.extraFacts.es] : [])
  ].join(" ").toLocaleLowerCase();
}

function renderSheets() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = sheets.filter((sheet) => {
    return (activeFilter === "all" || sheet.subject === activeFilter) &&
      (!query || getSearchText(sheet).includes(query));
  });

  grid.innerHTML = filtered.map((sheet, index) => {
    const isComplete = completedSheets.has(sheet.id);
    const sheetNumber = String(sheets.indexOf(sheet) + 1).padStart(2, "0");
    const tags = text(sheet.tags).map((tag) => `<span class="card-tag">${escapeHtml(tag)}</span>`).join("");
    const pageUrl = getSheetPageUrl(sheet);
    return `<article class="sheet-card${isComplete ? " is-complete" : ""}" data-subject="${sheet.subject}" style="--reveal-delay:${Math.min(index * 45, 315)}ms">
      <div class="card-top"><span class="subject-label">${escapeHtml(t(`subject.${sheet.subject}`))}</span><span class="card-number">${sheetNumber} / ${sheets.length}</span></div>
      <h3>${escapeHtml(text(sheet.title))}</h3>
      <p class="card-subtitle">${escapeHtml(text(sheet.subtitle))}</p>
      <button class="card-complete${isComplete ? " is-complete" : ""}" data-complete="${sheet.id}" type="button" aria-label="${isComplete ? t("completed") : t("complete")}">
        <span class="checkmark">${isComplete ? "✓" : ""}</span>${isComplete ? t("completed") : t("complete")}
      </button>
      <div class="card-footer"><div class="card-tags">${tags}</div><span class="open-sheet" aria-hidden="true">↗</span></div>
      <a class="sheet-card-open" href="${escapeHtml(pageUrl)}" aria-label="${t("open")}: ${escapeHtml(text(sheet.title))}"></a>
    </article>`;
  }).join("");
  const filterCounts = {
    all: sheets.length,
    history: sheets.filter((sheet) => sheet.subject === "history").length,
    geography: sheets.filter((sheet) => sheet.subject === "geography").length,
    literature: sheets.filter((sheet) => sheet.subject === "literature").length
  };
  document.querySelectorAll(".filter-chip").forEach((button) => {
    const count = filterCounts[button.dataset.filter];
    const countLabel = button.querySelector("span");
    if (countLabel && Number.isInteger(count)) countLabel.textContent = String(count);
  });
  document.querySelector("#stat-sheet-count").textContent = String(sheets.length);
  document.querySelector("#no-results").hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
  observeScrollReveals(grid);
}

function renderGrammarCards() {
  const filtered = grammarSheets.filter((sheet) => activeGrammarFilter === "all" || sheet.category === activeGrammarFilter);
  grammarGrid.innerHTML = filtered.map((sheet, index) => {
    const details = text(sheet.content);
    const pageUrl = getGrammarPageUrl(sheet);
    return `<article class="grammar-card grammar-card-${sheet.category}" style="--reveal-delay:${Math.min(index * 45, 315)}ms">
      <div class="grammar-card-top"><span class="grammar-icon" aria-hidden="true">${sheet.icon}</span><span class="grammar-category">${t(sheet.category === "vocabulary" ? "gramCategoryVocab" : "gramCategoryTense")}</span></div>
      <h3>${escapeHtml(details.title)}</h3>
      <p>${escapeHtml(details.short)}</p>
      <span class="grammar-card-cta" aria-hidden="true">${t("gramOpen")} <span>↗</span></span>
      <a class="grammar-card-open" href="${escapeHtml(pageUrl)}" aria-label="${t("gramOpen")}: ${escapeHtml(details.title)}"></a>
    </article>`;
  }).join("");
  observeScrollReveals(grammarGrid);
}

function renderPracticeCards() {
  practiceGrid.innerHTML = practiceTasks.map((task, index) => {
    const details = task.details[language];
    return `<article class="practice-card practice-card-${task.category}" style="--reveal-delay:${Math.min(index * 55, 220)}ms">
      <span class="practice-card-label">${escapeHtml(details.label)}</span>
      <h3>${escapeHtml(details.title)}</h3>
      <p>${escapeHtml(task.summary[language])}</p>
      <span class="practice-card-cta">${t("practiceOpen")} <span aria-hidden="true">↗</span></span>
      <button class="practice-card-open" data-training="${task.id}" type="button" aria-label="${t("practiceOpen")}: ${escapeHtml(details.title)}"></button>
    </article>`;
  }).join("");
  observeScrollReveals(practiceGrid);
}

function renderQuizzes() {
  quizGrid.innerHTML = quizzes.map((quiz, index) => {
    const description = quiz.description ? quiz.description[language] : "";
    const pageUrl = getQuizPageUrl(quiz);
    return `<article class="quiz-card" data-quiz-id="${quiz.id}" style="--reveal-delay:${index * 65}ms">
      <div class="quiz-card-heading"><span class="quiz-index">${String(index + 1).padStart(2, "0")}</span><div><h3>${escapeHtml(quiz.title[language])}</h3>${description ? `<p>${escapeHtml(description)}</p>` : ""}</div></div>
      <div class="quiz-card-footer"><span>${t("navQuiz")}</span><a class="quiz-action" href="${escapeHtml(pageUrl)}">${t("quizStart")} <span aria-hidden="true">↗</span></a></div>
    </article>`;
  }).join("");
  observeScrollReveals(quizGrid);
}

function observeScrollReveals(scope = document) {
  if (!revealObserver) return;
  scope.querySelectorAll(".quick-stats, .sheets-section, .gram-section, .works-section, .quiz-section, .method-section, .exam-section, .gallery-section, .about-section, .sheet-card, .grammar-card, .work-card, .quiz-card, .exam-card, .practice-card, .archive-card").forEach((element, index) => {
    if (element.classList.contains("scroll-reveal")) return;
    element.classList.add("scroll-reveal");
    if (element.matches(".exam-card")) element.style.setProperty("--reveal-delay", `${index * 70}ms`);
    revealObserver.observe(element);
  });
}

function renderProgress() {
  const done = completedSheets.size;
  const total = sheets.length;
  const pct = total > 0 ? (done / total) * 100 : 0;
  document.querySelector("#progress-fill").style.width = `${pct}%`;
  document.querySelector("#progress-count").textContent = `${done} / ${total}`;
  const copy = total === 0 || done === 0
    ? t("progressStart")
    : done === total
      ? t("progressDone")
      : `${done} / ${total} ${t("progressPartial")}`;
  document.querySelector("#progress-text").textContent = copy;
}

const coefficientPalette = ["#2456a6", "#438bd1", "#de4656", "#e88919", "#f0bf37", "#66a64b", "#22a59a", "#7d5da8", "#db76a2", "#68b9cf", "#4db9ad", "#a99bc7", "#9299a3"];

function renderCoefficients() {
  const host = document.querySelector("#coefficient-content");
  const sessionLabel = document.querySelector("#coefficient-session");
  if (!host || !sessionLabel || !coefficientData) return;

  const total = coefficientData.items.reduce((sum, item) => sum + item.value, 0);
  const bachibacItems = coefficientData.items.filter((item) => item.bachibacSpecific);
  const bachibacTotal = bachibacItems.reduce((sum, item) => sum + item.value, 0);
  const bachibacShare = (bachibacTotal / total * 100).toLocaleString(language === "fr" ? "fr-FR" : "es-ES", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  });
  const groups = [
    { id: "terminal", label: t("coefficientGroupTerminal") },
    { id: "continuous", label: t("coefficientGroupContinuous") },
    { id: "anticipated", label: t("coefficientGroupAnticipated") }
  ];
  const maxValue = Math.max(...coefficientData.items.map((item) => item.value));
  let position = 0;
  const donutStops = coefficientData.items.map((item, index) => {
    const start = position;
    position += item.value / total * 100;
    return `${coefficientPalette[index % coefficientPalette.length]} ${start}% ${position}%`;
  });

  sessionLabel.textContent = `${language === "fr" ? "Session" : "Convocatoria"} ${coefficientData.session}`;
  host.innerHTML = `
    <div class="coefficient-overview">
      <div class="coefficient-donut" role="img" aria-label="${escapeHtml(String(total))} ${escapeHtml(t("coefficientTotalLabel"))}" style="--coefficient-donut:conic-gradient(${donutStops.join(",")})">
        <div class="coefficient-donut-center"><strong>${total}</strong><span>${escapeHtml(t("coefficientTotalLabel"))}</span></div>
      </div>
      <div class="coefficient-highlights">
        <article class="coefficient-highlight">
          <span>${escapeHtml(t("coefficientBachibacLabel"))}</span>
          <strong>${bachibacTotal}</strong>
          <small>${bachibacItems.length} ${escapeHtml(t("coefficientBachibacCaption"))}</small>
        </article>
        <article class="coefficient-highlight coefficient-highlight-share">
          <span>${escapeHtml(t("coefficientShareLabel"))}</span>
          <strong>${escapeHtml(bachibacShare)}%</strong>
          <small>${escapeHtml(t("coefficientBachibacLabel"))}</small>
        </article>
      </div>
    </div>
    <div class="coefficient-groups">${groups.map((group) => {
      const items = coefficientData.items.filter((item) => item.group === group.id);
      const groupTotal = items.reduce((sum, item) => sum + item.value, 0);
      return `<section class="coefficient-group coefficient-group-${group.id}" aria-label="${escapeHtml(group.label)}">
        <div class="coefficient-group-heading"><h4>${escapeHtml(group.label)}</h4><strong>${groupTotal}</strong></div>
        <ul>${items.map((item) => {
          const itemIndex = coefficientData.items.indexOf(item);
          const color = coefficientPalette[itemIndex % coefficientPalette.length];
          return `<li class="coefficient-item${item.bachibacSpecific ? " is-bachibac" : ""}">
            <div class="coefficient-item-copy"><span>${escapeHtml(item.title[language])}${item.bachibacSpecific ? `<i aria-label="${escapeHtml(t("coefficientBachibacCaption"))}">✦</i>` : ""}</span>
              <span class="coefficient-meter" aria-hidden="true"><span style="width:${item.value / maxValue * 100}%;--item-color:${color}"></span></span>
            </div>
            <strong>${item.value}</strong>
          </li>`;
        }).join("")}</ul>
      </section>`;
    }).join("")}</div>`;
}

function requireLocalizedText(value, label) {
  if (!value || typeof value !== "object" || typeof value.fr !== "string" || typeof value.es !== "string" ||
      !value.fr.trim() || !value.es.trim()) {
    throw new Error(`Missing French or Spanish text for ${label}.`);
  }
  return { fr: value.fr.trim(), es: value.es.trim() };
}

function requireLocalizedList(value, label, allowEmpty) {
  if (!value || typeof value !== "object" || !Array.isArray(value.fr) || !Array.isArray(value.es) ||
      (!allowEmpty && (!value.fr.length || !value.es.length)) ||
      !value.fr.every((item) => typeof item === "string" && item.trim()) ||
      !value.es.every((item) => typeof item === "string" && item.trim())) {
    throw new Error(`Missing or invalid French or Spanish list for ${label}.`);
  }
  return { fr: value.fr.map((item) => item.trim()), es: value.es.map((item) => item.trim()) };
}

function normalizeDates(value, label) {
  if (!Array.isArray(value)) throw new Error(`Invalid dates for ${label}.`);
  return value.map((item, index) => {
    if (!item || typeof item !== "object" || typeof item.date !== "string" || !item.date.trim()) {
      throw new Error(`Missing date ${index + 1} for ${label}.`);
    }
    return {
      date: item.date.trim(),
      fr: requireLocalizedText({ fr: item.fr, es: item.es }, `${label} date ${index + 1}`).fr,
      es: item.es.trim()
    };
  });
}

function validateEditableContent(data) {
  if (!data || typeof data !== "object" || !Array.isArray(data.coefficients) ||
      !Array.isArray(data.addedSheets) || !Array.isArray(data.sheetAdditions) ||
      typeof data.session !== "string" || !data.session.trim()) {
    throw new Error("The editable content file does not match the expected structure.");
  }

  const validGroups = new Set(["terminal", "continuous", "anticipated"]);
  const items = data.coefficients.map((item, index) => {
    if (!item || !validGroups.has(item.group) || !Number.isSafeInteger(item.value) || item.value <= 0 ||
        typeof item.bachibacSpecific !== "boolean") {
      throw new Error(`Invalid coefficient entry ${index + 1}.`);
    }
    return {
      group: item.group,
      title: requireLocalizedText(item.title, `coefficient ${index + 1}`),
      value: item.value,
      bachibacSpecific: item.bachibacSpecific
    };
  });
  if (!items.length || [...validGroups].some((group) => !items.some((item) => item.group === group))) {
    throw new Error("The coefficient list must contain all three exam groups.");
  }

  const knownIds = new Set(sheets.map((sheet) => sheet.id));
  const addedSheets = data.addedSheets.map((item, index) => {
    const label = `added sheet ${index + 1}`;
    if (!item || typeof item !== "object" || typeof item.id !== "string" ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id) ||
        knownIds.has(item.id) ||
        !["history", "geography", "literature"].includes(item.subject)) {
      throw new Error(`Invalid or duplicate ID or subject for ${label}.`);
    }
    knownIds.add(item.id);
    return {
      id: item.id,
      slug: typeof item.slug === "string" && item.slug.trim() ? item.slug.trim() : undefined,
      subject: item.subject,
      title: requireLocalizedText(item.title, `${label} title`),
      subtitle: requireLocalizedText(item.subtitle, `${label} subtitle`),
      tags: requireLocalizedList(item.tags, `${label} tags`, true),
      lead: requireLocalizedText(item.lead, `${label} introduction`),
      facts: requireLocalizedList(item.facts, `${label} facts`, false),
      dates: normalizeDates(item.dates || [], label),
      takeaway: requireLocalizedText(item.takeaway, `${label} summary`),
      question: requireLocalizedText(item.question, `${label} flashcard question`),
      answer: requireLocalizedText(item.answer, `${label} flashcard answer`)
    };
  });

  const sheetAdditions = data.sheetAdditions.map((item, index) => {
    const label = `sheet addition ${index + 1}`;
    if (!item || typeof item !== "object" || typeof item.sheetId !== "string" || !knownIds.has(item.sheetId)) {
      throw new Error(`Unknown sheet ID for ${label}.`);
    }
    const extraFacts = item.extraFacts || { fr: [], es: [] };
    return {
      sheetId: item.sheetId,
      extraFacts: requireLocalizedList(extraFacts, `${label} ideas`, true),
      dates: normalizeDates(item.dates || [], label)
    };
  });

  return { session: data.session.trim(), items, addedSheets, sheetAdditions };
}

const CONTENT_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isContentId(id) {
  return typeof id === "string" && CONTENT_ID_PATTERN.test(id);
}

function localized(value) {
  if (typeof value === "string") return { fr: value.trim(), es: value.trim() };
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const fr = typeof value.fr === "string" ? value.fr.trim() : "";
    const es = typeof value.es === "string" ? value.es.trim() : "";
    return { fr: fr || es, es: es || fr };
  }
  return { fr: "", es: "" };
}

function stringList(value) {
  return (Array.isArray(value) ? value : [])
    .filter((item) => typeof item === "string" && item.trim())
    .map((item) => item.trim());
}

function localizedList(value) {
  if (Array.isArray(value)) {
    const list = stringList(value);
    return { fr: list, es: [...list] };
  }
  if (value && typeof value === "object") {
    const fr = stringList(value.fr);
    const es = stringList(value.es);
    return { fr: fr.length ? fr : es, es: es.length ? es : fr };
  }
  return { fr: [], es: [] };
}

function objectList(value, keys) {
  return (Array.isArray(value) ? value : [])
    .filter((item) => item && typeof item === "object")
    .map((item) => Object.fromEntries(keys.map((key) => [key, typeof item[key] === "string" ? item[key] : ""])));
}

function normalizeSheetEntry(raw) {
  if (!raw || !isContentId(raw.id) || !["history", "geography", "literature"].includes(raw.subject)) return null;
  const title = localized(raw.title);
  if (!title.fr) return null;
  const sheet = {
    id: raw.id,
    slug: typeof raw.slug === "string" && raw.slug.trim() ? raw.slug.trim() : undefined,
    subject: raw.subject,
    number: typeof raw.number === "string" ? raw.number : "",
    title,
    subtitle: localized(raw.subtitle),
    tags: localizedList(raw.tags),
    lead: localized(raw.lead),
    facts: localizedList(raw.facts),
    dates: (Array.isArray(raw.dates) ? raw.dates : [])
      .filter((item) => item && typeof item.date === "string" && item.date.trim())
      .map((item) => ({ date: item.date.trim(), ...localized({ fr: item.fr, es: item.es }) }))
      .filter((item) => item.fr),
    takeaway: localized(raw.takeaway),
    question: localized(raw.question),
    answer: localized(raw.answer)
  };
  if (raw.extraFacts) sheet.extraFacts = localizedList(raw.extraFacts);
  return sheet;
}

function normalizeGrammarDetails(raw, lang) {
  const perLanguage = raw.content && raw.content.fr && typeof raw.content.fr === "object";
  const source = perLanguage ? raw.content[lang] || raw.content.fr : raw.content || raw;
  const pick = (value) => localized(value)[lang];
  const details = { title: pick(source.title), short: pick(source.short), intro: pick(source.intro) };
  if (!details.title) return null;

  if (raw.category === "vocabulary") {
    details.groups = (Array.isArray(source.groups) ? source.groups : []).map((group) => ({
      title: pick(group && group.title),
      items: (group && Array.isArray(group.items) ? group.items : []).map((item) => {
        const fields = Array.isArray(item) ? item
          : item && typeof item === "object"
            ? [item.term, pick(item.meaning), item.example, Array.isArray(item.alternatives) ? item.alternatives.join(", ") : item.alternatives]
            : [];
        return [0, 1, 2, 3].map((index) => typeof fields[index] === "string" ? fields[index] : "");
      }).filter((item) => item[0])
    })).filter((group) => group.items.length);
    return details;
  }

  const table = source.table;
  if (!Array.isArray(source.uses) || !table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return null;
  return {
    ...source,
    ...details,
    example: pick(source.example),
    formTitle: pick(source.formTitle),
    extra: pick(source.extra),
    irregularTitle: pick(source.irregularTitle),
    irregular: stringList(source.irregular)
  };
}

function normalizeGrammarEntry(raw) {
  if (!raw || !isContentId(raw.id) || !["vocabulary", "tense"].includes(raw.category)) return null;
  const content = {};
  for (const lang of ["fr", "es"]) {
    content[lang] = normalizeGrammarDetails(raw, lang);
    if (!content[lang]) return null;
  }
  const icon = typeof raw.icon === "string" && raw.icon.trim() ? raw.icon.trim() : "📚";
  return {
    id: raw.id,
    slug: typeof raw.slug === "string" && raw.slug.trim() ? raw.slug.trim() : undefined,
    category: raw.category,
    icon,
    content
  };
}

function normalizeWorkEntry(raw) {
  if (!raw || !isContentId(raw.id)) return null;
  const details = {};
  for (const lang of ["fr", "es"]) {
    const source = raw.details && typeof raw.details === "object"
      ? raw.details[lang] || raw.details.fr || raw.details.es || {}
      : raw;
    const pick = (value, fallback) => localized(value)[lang] || localized(fallback)[lang];
    const title = pick(source.title, raw.title);
    if (!title) return null;
    details[lang] = {
      title,
      author: pick(source.author, raw.author),
      category: pick(source.category),
      summary: pick(source.summary, raw.summary),
      authorBio: pick(source.authorBio),
      charactersTitle: pick(source.charactersTitle) || (lang === "fr" ? "Personnages" : "Personajes"),
      characters: stringList(source.characters),
      themes: stringList(source.themes),
      keyIdeas: stringList(source.keyIdeas),
      readingPath: objectList(source.readingPath, ["title", "summary"]),
      passages: objectList(source.passages, ["title", "cue"])
    };
  }
  return { id: raw.id, details };
}

function normalizeQuizQuestion(raw) {
  if (!raw || typeof raw !== "object") return null;
  const prompt = localized(raw.prompt !== undefined ? raw.prompt : raw.question);
  let choices;
  let answer;
  if (Array.isArray(raw.choices)) {
    choices = raw.choices.map(localized);
    answer = raw.answer;
  } else if (Array.isArray(raw.options)) {
    choices = raw.options.map((option) => localized(option && typeof option === "object" ? option.text : option));
    const correct = raw.options.flatMap((option, index) => (option && option.correct === true ? [index] : []));
    answer = correct.length === 1 ? correct[0] : -1;
  } else {
    return null;
  }
  if (!prompt.fr || choices.length < 2 || choices.some((choice) => !choice.fr) ||
      !Number.isInteger(answer) || answer < 0 || answer >= choices.length) {
    return null;
  }
  return { prompt, choices, answer, explanation: localized(raw.explanation) };
}

function normalizeQuizEntry(raw) {
  if (!raw || !isContentId(raw.id)) return null;
  const title = localized(raw.title);
  if (!title.fr) return null;
  const rawQuestions = Array.isArray(raw.questions) ? raw.questions : [];
  const questions = rawQuestions.map(normalizeQuizQuestion).filter(Boolean);
  if (questions.length < rawQuestions.length) {
    console.warn(`Revision Bachi: ${rawQuestions.length - questions.length} question(s) of quiz "${raw.id}" are incomplete (a prompt, at least two answers and exactly one correct answer are needed) and are not shown.`);
  }
  if (!questions.length) return null;
  return {
    id: raw.id,
    slug: typeof raw.slug === "string" && raw.slug.trim() ? raw.slug.trim() : undefined,
    subject: typeof raw.subject === "string" && raw.subject.trim() ? raw.subject.trim() : undefined,
    title,
    description: localized(raw.description),
    questions
  };
}

const EDITABLE_CONTENT_FILES = [
  { file: "sheets.json", key: "sheets", target: sheets, normalize: normalizeSheetEntry },
  { file: "grammar.json", key: "sheets", target: grammarSheets, normalize: normalizeGrammarEntry },
  { file: "works.json", key: "works", target: literaryWorks, normalize: normalizeWorkEntry },
  { file: "quizzes.json", key: "quizzes", target: quizzes, normalize: normalizeQuizEntry }
];

function addContentEntries({ file, key, target, normalize }, data) {
  if (!data || !Array.isArray(data[key])) throw new Error(`content/${file} has no "${key}" list.`);
  const knownIds = new Set(target.map((entry) => entry.id));
  data[key].forEach((raw, index) => {
    const entry = normalize(raw);
    if (!entry) {
      console.warn(`Revision Bachi: entry ${index + 1} of content/${file} is incomplete and is not shown.`, raw);
      return;
    }
    if (knownIds.has(entry.id)) {
      console.warn(`Revision Bachi: "${entry.id}" in content/${file} already exists on the site; the built-in version is kept.`);
      return;
    }
    knownIds.add(entry.id);
    target.push(entry);
  });
}

function applySiteContent(data) {
  const content = validateEditableContent(data);
  const allSheets = [...sheets, ...content.addedSheets];
  content.sheetAdditions.forEach((addition) => {
    const sheet = allSheets.find((item) => item.id === addition.sheetId);
    const existingFacts = sheet.extraFacts || { fr: [], es: [] };
    sheet.extraFacts = {
      fr: [...existingFacts.fr, ...addition.extraFacts.fr],
      es: [...existingFacts.es, ...addition.extraFacts.es]
    };
    sheet.dates.push(...addition.dates);
  });
  sheets.push(...content.addedSheets);
  coefficientData = { session: content.session, items: content.items };
}

async function fetchContentFile(file) {
  const response = await fetch(`./content/${file}`, { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`content/${file}: request failed with status ${response.status}.`);
  return response.json();
}

async function loadEditableContent() {
  const status = document.querySelector("#content-load-error");
  if (window.location.protocol === "file:") {
    contentLoadErrorKey = "contentLoadError";
    status.hidden = false;
    status.textContent = t(contentLoadErrorKey);
    return;
  }

  const sources = [
    { file: "site-content.json", apply: applySiteContent },
    ...EDITABLE_CONTENT_FILES.map((source) => ({ file: source.file, apply: (data) => addContentEntries(source, data) }))
  ];
  const downloads = await Promise.allSettled(sources.map((source) => fetchContentFile(source.file)));
  let failed = false;
  sources.forEach((source, index) => {
    try {
      if (downloads[index].status === "rejected") throw downloads[index].reason;
      if (downloads[index].value !== null) source.apply(downloads[index].value);
    } catch (error) {
      failed = true;
      console.error(`Could not load editable Revision Bachi content from content/${source.file}.`, error);
    }
  });

  contentLoadErrorKey = failed ? "contentInvalidError" : "";
  status.hidden = !failed;
  status.textContent = failed ? t(contentLoadErrorKey) : "";
  renderAll();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function getSheetFlashcards(sheet) {
  return [
    ...(text(sheet.question) ? [{ question: text(sheet.question), answer: text(sheet.answer) }] : []),
    ...sheet.dates.map((item) => ({
      question: t("flashcardDatePrompt").replace("{date}", item.date),
      answer: item[language]
    }))
  ];
}

function renderFlashcard(sheet) {
  if (activeFlashcardSheetId !== sheet.id) {
    activeFlashcardSheetId = sheet.id;
    activeFlashcardIndex = 0;
    flashcardRevealed = false;
  }
  const host = document.querySelector("#detail-flashcard-host");
  if (!host) return;
  const cards = getSheetFlashcards(sheet);
  const current = cards[activeFlashcardIndex];
  if (!current) {
    host.innerHTML = "";
    return;
  }
  host.innerHTML = `<div class="detail-flashcard${flashcardRevealed ? "" : " is-hidden"}" id="detail-flashcard">
      <span class="detail-label">${t("flashcardCounter")} ${activeFlashcardIndex + 1} / ${cards.length}</span>
      <p>${escapeHtml(current.question)}</p>
      <p class="detail-flash-answer" aria-hidden="${!flashcardRevealed}">${escapeHtml(current.answer)}</p>
    </div>
    <div class="flashcard-navigation">
      <button class="detail-flash-toggle flashcard-nav-button" type="button" data-flashcard-action="previous" ${activeFlashcardIndex === 0 ? "disabled" : ""}>← ${t("flashcardPrevious")}</button>
      <button class="detail-flash-toggle flashcard-reveal-button" type="button" data-flashcard-action="reveal">${flashcardRevealed ? t("hideAnswer") : t("revealAnswer")}</button>
      <button class="detail-flash-toggle flashcard-nav-button" type="button" data-flashcard-action="next" ${activeFlashcardIndex === cards.length - 1 ? "disabled" : ""}>${t("flashcardNext")} →</button>
    </div>`;
}

function renderDiagramAnswer(value, mode) {
  const isCorrected = mode === "corrected";
  return `<span class="diagram-answer" aria-hidden="${!isCorrected}">${escapeHtml(text(value))}</span><span class="diagram-placeholder" aria-hidden="${isCorrected}">${t("diagramBlankLine")}</span>`;
}

function renderDiagramGraphic(diagram, mode) {
  if (diagram.type === "flow") {
    return `<div class="diagram-flow-board">
      <div class="diagram-flow-center"><span aria-hidden="true">≋</span><strong>${escapeHtml(text(diagram.hub))}</strong></div>
      <div class="diagram-flow-nodes">${diagram.nodes.map((node, index) => `
        <article class="diagram-flow-node diagram-flow-node-${index + 1}">
          <span class="diagram-node-number">${String(index + 1).padStart(2, "0")}</span>
          <h4>${escapeHtml(text(node.label))}</h4>
          <p>${renderDiagramAnswer(node.answer, mode)}</p>
        </article>`).join("")}</div>
    </div>`;
  }

  if (diagram.type === "zones") {
    return `<div class="diagram-zones-board">
      <div class="diagram-baseline"><span>${t("diagramBaseline")}</span><i></i></div>
      <div class="diagram-ruler" aria-label="${t("diagramNauticalMiles")}">
        <span>0</span><span>12</span><span>24</span><span>200+</span><small>${t("diagramNauticalMiles")}</small>
      </div>
      <div class="diagram-zone-grid">${diagram.zones.map((zone, index) => `
        <article class="diagram-zone-card diagram-zone-card-${index + 1}">
          <span class="diagram-zone-range">${escapeHtml(text(zone.range))}</span>
          <h4>${renderDiagramAnswer(zone.label, mode)}</h4>
          <p>${renderDiagramAnswer(zone.answer, mode)}</p>
        </article>`).join("")}</div>
      ${diagram.note ? `<p class="diagram-scale-note">${escapeHtml(text(diagram.note))}</p>` : ""}
    </div>`;
  }

  if (diagram.type === "routes") {
    return `<div class="diagram-routes-board">
      <div class="diagram-route-list">${diagram.routes.map((route, routeIndex) => `
        <article class="diagram-route-card">
          <h4><span class="diagram-node-number">${String(routeIndex + 1).padStart(2, "0")}</span>${escapeHtml(text(route.label))}</h4>
          <ol class="diagram-route-stops">${route.nodes.map((node, nodeIndex) => `
            <li><span class="diagram-route-stop-number">${nodeIndex + 1}</span><span class="diagram-route-stop-label">${renderDiagramAnswer(node, mode)}</span></li>
          `).join("")}</ol>
        </article>`).join("")}</div>
      <p class="diagram-route-issue"><strong>${escapeHtml(text(diagram.issueLabel))} :</strong> ${escapeHtml(text(diagram.issue))}</p>
    </div>`;
  }

  throw new Error(`Unknown study diagram type "${diagram.type}".`);
}

function renderStudyDiagram(diagram) {
  const mode = diagramModes.get(diagram.id) || "blank";
  return `<figure class="detail-diagram study-diagram" data-diagram-id="${escapeHtml(diagram.id)}" data-mode="${mode}">
    <div class="study-diagram-heading">
      <figcaption class="study-diagram-title">${escapeHtml(text(diagram.title))}</figcaption>
      <div class="diagram-mode-controls" role="group" aria-label="${t("diagramModeLabel")}">
        <button type="button" class="diagram-mode-button${mode === "blank" ? " is-active" : ""}" data-diagram-id="${escapeHtml(diagram.id)}" data-diagram-mode="blank" aria-pressed="${mode === "blank"}">${t("diagramBlank")}</button>
        <button type="button" class="diagram-mode-button${mode === "corrected" ? " is-active" : ""}" data-diagram-id="${escapeHtml(diagram.id)}" data-diagram-mode="corrected" aria-pressed="${mode === "corrected"}">${t("diagramCorrected")}</button>
      </div>
    </div>
    <p class="diagram-prompt">${escapeHtml(text(diagram.prompt))}</p>
    <div class="diagram-graphic">${renderDiagramGraphic(diagram, mode)}</div>
    <p class="diagram-help">${mode === "blank" ? t("diagramBlankHint") : t("diagramReviewHint")}</p>
  </figure>`;
}

function renderSheetDetail(sheet) {
  const isComplete = completedSheets.has(sheet.id);
  const sheetNumber = String(sheets.indexOf(sheet) + 1).padStart(2, "0");
  const facts = [...text(sheet.facts)];
  if (sheet.extraFacts) facts.splice(4, 0, ...text(sheet.extraFacts));
  detailContent.innerHTML = `
    <a class="detail-back" href="#fiches">← ${t("detailBackSheet")}</a>
    <header class="detail-hero detail-subject-${sheet.subject}">
      <div class="detail-kicker"><span>${escapeHtml(t(`subject.${sheet.subject}`))}</span><span>${sheetNumber} / ${sheets.length}</span></div>
      <h1 id="detail-title">${escapeHtml(text(sheet.title))}</h1>
      <p class="detail-subtitle">${escapeHtml(text(sheet.subtitle))}</p>
      <p class="detail-lead">${escapeHtml(text(sheet.lead))}</p>
      <button class="detail-complete${isComplete ? " is-complete" : ""}" data-detail-complete="${sheet.id}" type="button">
        ${isComplete ? "✓ " + t("detailReviewed") : t("detailReview")}
      </button>
    </header>
    <div class="detail-columns">
      <section class="detail-panel">
        <h2>${t("facts")}</h2>
        <div class="detail-facts">${facts.map((fact, index) => `
          <article class="detail-fact"><span>${String(index + 1).padStart(2, "0")}</span><p>${escapeHtml(fact)}</p></article>
        `).join("")}</div>
      </section>
      <aside class="detail-aside">
        <section class="detail-panel detail-dates">
          <h2>${t("dates")}</h2>
          <ol>${sheet.dates.map((item) => `<li><strong>${escapeHtml(item.date)}</strong><span>${escapeHtml(item[language])}</span></li>`).join("")}</ol>
        </section>
        <section class="detail-takeaway"><span class="detail-label">${t("takeaway")}</span><p>${escapeHtml(text(sheet.takeaway))}</p></section>
        <section class="detail-panel detail-recall">
          <h2>${t("flashcardDeck")}</h2>
          <div id="detail-flashcard-host"></div>
        </section>
        <div class="detail-tags">${text(sheet.tags).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
      </aside>
    </div>
    ${sheet.diagrams && sheet.diagrams.length ? `<section class="detail-diagrams">
      <h2>${t("diagramsTitle")}</h2>
      <div class="detail-diagram-grid">${sheet.diagrams.map(renderStudyDiagram).join("")}</div>
    </section>` : ""}`;
  renderFlashcard(sheet);
}

function renderMethodDetail(method) {
  const details = method.details.es;
  detailContent.innerHTML = `
    <a class="detail-back" href="#epreuves">← Volver a los exámenes</a>
    <header class="detail-hero detail-method-hero">
      <div class="detail-kicker"><span>${escapeHtml(details.label)}</span><span>TERMINALE BACHIBAC</span></div>
      <h1 id="detail-title">${escapeHtml(details.title)}</h1>
      <p class="detail-lead">${escapeHtml(details.intro)}</p>
      <div class="detail-purpose"><span class="detail-label">Objetivo</span><p>${escapeHtml(details.purpose)}</p></div>
    </header>
    <section class="method-plan">
      <h2>Explicación paso a paso</h2>
      <div class="method-plan-steps">${details.steps.map((step) => `
        <article class="method-plan-step">
          <h3>${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.explanation)}</p>
          <div class="method-formulation"><span class="detail-label">Formulación posible</span><p>${escapeHtml(step.formulation)}</p></div>
        </article>
      `).join("")}</div>
    </section>
    <section class="method-template">
      <h2>Esquema para recordar</h2>
      <ol>${details.template.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
    </section>
    <p class="detail-note"><span aria-hidden="true">✦</span>${escapeHtml(details.note)}</p>`;
}

function renderTrainingDetail(task) {
  const details = task.details[language];
  detailContent.innerHTML = `
    <a class="detail-back" href="#annales">← ${t("trainingBack")}</a>
    <header class="detail-hero detail-training-hero detail-training-${task.category}">
      <div class="detail-kicker"><span>${escapeHtml(details.label)}</span><span>${escapeHtml(t("practiceOpen"))}</span></div>
      <h1 id="detail-title">${escapeHtml(details.title)}</h1>
      <p class="detail-lead">${escapeHtml(details.prompt)}</p>
    </header>
    <div class="training-detail-grid">
      <section class="training-panel">
        <h2>${t("trainingSupport")}</h2>
        <ul>${details.support.map((item, index) => task.category === "literature" && index === 1
          ? `<li class="training-original-text"><blockquote lang="es">${escapeHtml(item)}</blockquote></li>`
          : `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
      <section class="training-panel">
        <h2>${t("trainingQuestions")}</h2>
        <ol>${details.tasks.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
      </section>
      <section class="training-panel training-correction">
        <h2>${t("trainingCorrection")}</h2>
        <ul>${details.correction.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </section>
    </div>
    <p class="detail-note"><span aria-hidden="true">✦</span>${escapeHtml(details.note)}</p>`;
}

function renderGrammarDetail(sheet) {
  const details = text(sheet.content);
  const backLabel = t("detailBackGrammar");
  const category = t(sheet.category === "vocabulary" ? "gramCategoryVocab" : "gramCategoryTense");
  const content = sheet.category === "vocabulary"
    ? `<div class="vocabulary-groups">${details.groups.map((group) => `
        <section class="grammar-detail-section vocabulary-group">
          <h2>${escapeHtml(group.title)}</h2>
          <div class="vocabulary-entries">${group.items.map(([term, meaning, example, alternatives]) => `
            <article class="vocabulary-entry">
              <h3 lang="es">${escapeHtml(term)}</h3>
              <p>${escapeHtml(meaning)}</p>
              ${alternatives ? `<p class="vocabulary-alternatives" lang="es"><strong>${t("gramAlternatives")}:</strong> ${escapeHtml(alternatives)}</p>` : ""}
              <blockquote lang="es">${escapeHtml(example)}</blockquote>
            </article>
          `).join("")}</div>
        </section>
      `).join("")}</div>`
    : `<div class="tense-detail-layout">
        <section class="grammar-detail-section tense-uses">
          <h2>${t("gramUses")}</h2>
          <ul>${details.uses.map((use) => `<li>${escapeHtml(use)}</li>`).join("")}</ul>
          <div class="tense-example"><span class="detail-label">${t("gramExample")}</span><p lang="es">${escapeHtml(details.example)}</p></div>
        </section>
        <section class="grammar-detail-section tense-formation">
          <h2>${escapeHtml(details.formTitle)}</h2>
          <div class="grammar-table-wrap"><table class="grammar-table">
            <thead><tr>${details.table.headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join("")}</tr></thead>
            <tbody>${details.table.rows.map((row) => `<tr>${row.map((cell, index) => index === 0
              ? `<th scope="row">${escapeHtml(cell)}</th>`
              : `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table></div>
          <p class="tense-extra">${escapeHtml(details.extra)}</p>
          ${details.irregular && details.irregular.length ? `<h3>${escapeHtml(details.irregularTitle)}</h3><ul class="irregular-list">${details.irregular.map((item) => `<li lang="es">${escapeHtml(item)}</li>`).join("")}</ul>` : ""}
        </section>
      </div>`;
  detailContent.innerHTML = `
    <a class="detail-back" href="#grammaire">← ${backLabel}</a>
    <header class="detail-hero detail-grammar-hero">
      <div class="detail-kicker"><span>${category}</span><span>${escapeHtml(details.short)}</span></div>
      <h1 id="detail-title">${escapeHtml(details.title)}</h1>
      <p class="detail-lead">${escapeHtml(details.intro)}</p>
    </header>
    ${content}`;
}

function renderWorkDetail(work) {
  if (!work.details) {
    detailContent.innerHTML = `
      <a class="detail-back" href="#oeuvres">← ${t("workBack")}</a>
      <header class="detail-hero detail-work-hero">
        <div class="detail-kicker"><span>${t("workText")}</span><span>LECTURE</span></div>
        <h1 id="detail-title">Entre líneas</h1>
        <p class="detail-lead">${t("workNeedSource")}</p>
      </header>
      <section class="grammar-detail-section work-source-note"><p>${t("workNeedSourceDetails")}</p></section>`;
    return;
  }
  const details = work.details[language];
  detailContent.innerHTML = `
    <a class="detail-back" href="#oeuvres">← ${t("workBack")}</a>
    <header class="detail-hero detail-work-hero">
      <div class="detail-kicker"><span>${escapeHtml(details.category || t("workNovel"))}</span><span>${escapeHtml(details.author)}</span></div>
      <h1 id="detail-title" lang="es">${escapeHtml(details.title)}</h1>
      <p class="detail-lead">${escapeHtml(details.summary)}</p>
    </header>
    <div class="work-detail-layout">
      <section class="grammar-detail-section work-author-panel">
        <h2>${t("workAuthor")}</h2>
        <h3>${escapeHtml(details.author)}</h3>
        <p>${escapeHtml(details.authorBio)}</p>
        <h3>${escapeHtml(details.charactersTitle)}</h3>
        <ul>${details.characters.map((character) => `<li>${escapeHtml(character)}</li>`).join("")}</ul>
      </section>
      <section class="grammar-detail-section work-themes-panel">
        <h2>${t("workThemes")}</h2>
        <ul class="work-theme-list">${details.themes.map((theme) => `<li>${escapeHtml(theme)}</li>`).join("")}</ul>
        <h2>${t("workCitations")}</h2>
        <ul class="work-theme-list work-key-ideas">${details.keyIdeas.map((idea) => `<li>${escapeHtml(idea)}</li>`).join("")}</ul>
        <p>${t("workCitationNote")}</p>
      </section>
    </div>
    <section class="grammar-detail-section work-reading-path">
      <h2>${t("workReadingPath")}</h2>
      <div class="reading-path-grid">${details.readingPath.map((part) => `
        <article class="reading-path-card">
          <h3>${escapeHtml(part.title)}</h3>
          <p>${escapeHtml(part.summary)}</p>
        </article>`).join("")}
      </div>
    </section>
    <section class="grammar-detail-section work-passages">
      <h2>${t("workPassages")}</h2>
      <div class="passage-grid">${details.passages.map((passage) => `
        <article class="passage-card">
          <h3>${escapeHtml(passage.title)}</h3>
          <p>${escapeHtml(passage.cue)}</p>
        </article>`).join("")}
      </div>
    </section>
    ${work.sourceUrl ? `<p class="detail-source"><span>${t("workSource")}</span><a href="${escapeHtml(work.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(work.sourceTitle)}</a></p>` : ""}`;
}

function renderRoute() {
  const match = window.location.hash.match(/^#(fiche|methode|grammaire|oeuvre|entrainement)\/([a-z0-9-]+)$/);
  if (!match) {
    detailView.hidden = true;
    overviewSections.forEach((section) => { section.hidden = false; });
    document.title = "Revision Bachi — Révise avec confiance";
    return;
  }

  const [, type, id] = match;
  const collections = {
    fiche: sheets,
    methode: examMethods,
    grammaire: grammarSheets,
    oeuvre: literaryWorks,
    entrainement: practiceTasks
  };
  const item = collections[type].find((entry) => entry.id === id);
  if (!item) {
    detailView.hidden = true;
    overviewSections.forEach((section) => { section.hidden = false; });
    return;
  }

  overviewSections.forEach((section) => { section.hidden = true; });
  detailView.hidden = false;
  if (type === "fiche") renderSheetDetail(item);
  else if (type === "methode") renderMethodDetail(item);
  else if (type === "grammaire") renderGrammarDetail(item);
  else if (type === "entrainement") renderTrainingDetail(item);
  else renderWorkDetail(item);
  const pageTitle = type === "fiche" ? text(item.title)
    : type === "methode" ? item.details.es.title
    : type === "grammaire" ? text(item.content).title
    : type === "entrainement" ? item.details[language].title
    : item.details ? item.details[language].title : "Entre líneas";
  document.title = `${pageTitle} — Revision Bachi`;
  detailView.scrollIntoView({ block: "start", behavior: "smooth" });
}

function toggleComplete(id) {
  if (completedSheets.has(id)) completedSheets.delete(id);
  else completedSheets.add(id);
  localStorage.setItem("revision-bachi-completed", JSON.stringify([...completedSheets]));
  renderSheets();
  renderProgress();
  renderRoute();
}

document.querySelector("#language-switch").addEventListener("click", () => setLanguage(language === "fr" ? "es" : "fr"));
document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip === button);
      chip.setAttribute("aria-pressed", String(chip === button));
    });
    renderSheets();
  });
});
document.querySelectorAll(".grammar-filter").forEach((button) => {
  button.addEventListener("click", () => {
    activeGrammarFilter = button.dataset.grammarFilter;
    document.querySelectorAll(".grammar-filter").forEach((chip) => {
      chip.classList.toggle("is-active", chip === button);
      chip.setAttribute("aria-pressed", String(chip === button));
    });
    renderGrammarCards();
  });
});
searchInput.addEventListener("input", renderSheets);
grid.addEventListener("click", (event) => {
  const completeButton = event.target.closest("[data-complete]");
  if (completeButton) toggleComplete(completeButton.dataset.complete);
});
document.querySelector(".exam-grid").addEventListener("click", (event) => {
  const methodButton = event.target.closest("[data-method]");
  if (methodButton) window.location.hash = `methode/${methodButton.dataset.method}`;
});
document.querySelector(".works-grid").addEventListener("click", (event) => {
  const workButton = event.target.closest("[data-work]");
  if (workButton) window.location.hash = `oeuvre/${workButton.dataset.work}`;
});
practiceGrid.addEventListener("click", (event) => {
  const trainingButton = event.target.closest("[data-training]");
  if (trainingButton) window.location.hash = `entrainement/${trainingButton.dataset.training}`;
});
detailContent.addEventListener("click", (event) => {
  const diagramButton = event.target.closest("[data-diagram-mode]");
  if (diagramButton) {
    const diagramId = diagramButton.dataset.diagramId;
    const mode = diagramButton.dataset.diagramMode;
    const diagram = sheets.flatMap((sheet) => sheet.diagrams || []).find((item) => item.id === diagramId);
    if (diagram && (mode === "blank" || mode === "corrected")) {
      diagramModes.set(diagramId, mode);
      const figure = diagramButton.closest(".study-diagram");
      figure.outerHTML = renderStudyDiagram(diagram);
      const nextControl = [...detailContent.querySelectorAll("[data-diagram-mode]")]
        .find((button) => button.dataset.diagramId === diagramId && button.dataset.diagramMode === mode);
      if (nextControl) nextControl.focus({ preventScroll: true });
    }
    return;
  }
  const flashcardButton = event.target.closest("[data-flashcard-action]");
  if (flashcardButton) {
    const sheet = sheets.find((item) => item.id === activeFlashcardSheetId);
    if (sheet) {
      const action = flashcardButton.dataset.flashcardAction;
      if (action === "reveal") flashcardRevealed = !flashcardRevealed;
      if (action === "previous" && activeFlashcardIndex > 0) {
        activeFlashcardIndex -= 1;
        flashcardRevealed = false;
      }
      if (action === "next" && activeFlashcardIndex < getSheetFlashcards(sheet).length - 1) {
        activeFlashcardIndex += 1;
        flashcardRevealed = false;
      }
      renderFlashcard(sheet);
      const nextControl = detailContent.querySelector(`[data-flashcard-action="${action}"]`);
      if (nextControl) nextControl.focus({ preventScroll: true });
    }
  }
  const completeButton = event.target.closest("[data-detail-complete]");
  if (completeButton) toggleComplete(completeButton.dataset.detailComplete);
});
window.addEventListener("hashchange", renderRoute);
document.querySelector("#menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("is-open");
  button.setAttribute("aria-expanded", String(isOpen));
  button.setAttribute("aria-label", isOpen ? t("menuClose") : t("menuOpen"));
});
document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.remove("is-open");
    document.querySelector("#menu-toggle").setAttribute("aria-expanded", "false");
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName) && detailView.hidden) {
    event.preventDefault();
    searchInput.focus();
  }
});

if ("IntersectionObserver" in window) {
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.01, rootMargin: "0px 0px -24px 0px" });
}

observeScrollReveals();
setLanguage(language);
void loadEditableContent();