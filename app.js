import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const STORAGE_KEY = "soon-solar-lang";
  const LANGS = ["ar", "en", "fr"];

  const BODIES = {
    ar: {
      sun: {
        title: "الشمس",
        definition: "نجمٌ يقع في مركز المجموعة الشمسية؛ مصدر الضوء والدفء لكواكبنا.",
        lead: "نجم في وسط المجموعة الشمسية يعطينا ضوءاً ودفئاً.",
        facts: [
          "الشمس ليست كوكباً، بل نجمٌ كبيرٌ من الغاز المتوهج (أهمّه الهيدروجين والهيليوم).",
          "جاذبيتها القوية تمسك الكواكب والأقمار في مدارات حولها.",
          "بدون الشمس لما كانت هناك حياة على الأرض كما نعرفها، لأن النباتات تحتاج ضوءها لصنع الغذاء.",
          "تبدو الشمس صغيرة من بعيد، لكنها أضخم بكثير من كلّ الكواكب مجتمعة.",
        ],
        extra:
          "للمتعة: تخيّل أن الشمس كرة سلة ضخمة، وأن الأرض حبة بازلاء صغيرة تدور حولها من بعيد!",
      },
      mercury: {
        title: "عطارد",
        definition: "كوكبٌ صخريٌّ صغيرٌ؛ أقرب الكواكب إلى الشمس وأخفّها حجماً.",
        lead: "أقرب كوكب إلى الشمس، وسريعٌ في دورانه حولها.",
        facts: [
          "سطحه مليء بالفوهات مثل القمر لأنه لا يملك غلافاً جوياً يحميه من النيازك.",
          "نهاره شديد الحرارة، وليله بارد جداً لأن الحرارة تهرب بسرعة من غياب الغلاف الجوي.",
          "لا نستطيع العيش عليه؛ الظروف قاسية جداً للبشر.",
        ],
        extra:
          "اسم «عطارد» يذكّرنا بالسرعة، وهو فعلاً يكمل دورة حول الشمس أسرع من بقية الكواكب الكبيرة.",
      },
      venus: {
        title: "الزهرة",
        definition: "كوكبٌ صخريٌّ شبيهٌ بالأرض من الحجم، لكنه ملفوفٌ بغلافٍ جويٍّ كثيفٍ وساخنٍ جداً.",
        lead: "كوكب لامع نراه أحياناً في السماء، لكنه ليس ودوداً للزيارة.",
        facts: [
          "غلافه الجوي كثيف جداً ويحبس الحرارة، فيصبح من أحرّ الأجرام في المجموعة الشمسية.",
          "الضغط على سطحه هائل مقارنة بضغط الهواء على الأرض.",
          "يدور على نفسه باتجاه عكس معظم الكواكب — ظاهرة مثيرة للفضول!",
        ],
        extra:
          "لذلك سمّيناه باسم نجمة المساء أو نجمة الصباح؛ يبيّض في السماء قبل شروق الشمس وبعد غروبها.",
      },
      earth: {
        title: "الأرض",
        definition: "الكوكب الصخري الوحيد الذي نعرف أن عليه ماءً سائلاً وحياة على سطحه.",
        lead: "كوكبنا المنزل — الماء والهواء والحياة.",
        facts: [
          "ثلاثة أرباع سطحه ماء، وهذا نادرٌ في الكواكب القريبة من الشمس.",
          "لدينا غلافٌ جويٌّ يحمينا من أجزاء كبيرة من الإشعاع الضار ويحافظ على دفء معتدل.",
          "القمر قمرٌ طبيعيٌّ يدور حول الأرض ويساعد على المدّ والجزر في المحيطات.",
        ],
        extra:
          "عندما تنظر إلى السماء ليلاً، تذكّر أنك تقف على كوكب يدور مثل بقية الكواكب حول الشمس.",
      },
      mars: {
        title: "المريخ",
        definition: "كوكبٌ صخريٌّ رابعُ الكواكب من الشمس؛ سطحه يميل للحمرة من أكاسيد الحديد.",
        lead: "الكوكب الأحمر بسبب أكاسيد الحديد على سطحه.",
        facts: [
          "أصغر من الأرض، وجاذبيته أضعف، لذلك قفزات الإنسان على سطحه ستكون أطول لو زرناه يوماً!",
          "له قمم جبلية ووديان وجليدٌ في القطبين — يدرسه العلماء عن كثب.",
          "يعتقد البعض أنه في الماضي البعيد كان أكثر دفئاً ورطوبة، ربما مع ماءٍ سائلاً.",
        ],
        extra:
          "المسبارات والمركبات الآلية التي نرسلها تلتقط صوراً مفصّلة وتبحث عن آثار للماء أو حياة قديمة.",
      },
      jupiter: {
        title: "المشتري",
        definition: "أضخم كواكب المجموعة الشمسية؛ عملاقٌ غازيٌّ يتكوّن غالباً من الهيدروجين والهيليوم.",
        lead: "أضخم كوكب في المجموعة الشمسية — غالباً يُسمّى عملاقاً غازياً.",
        facts: [
          "يتكوّن بشكل رئيسي من غازات، وليس له سطح صلبٌ كالأرض يمكن المشي عليه.",
          "له عاصفةٌ ضخمةٌ لم تختفِ مئات السنين تُعرَف باسم البقعة الحمراء العظيمة.",
          "يدور بسرعة فائقة فيومه القصير جداً بالمقارنة بيوم الأرض.",
        ],
        extra: "له عشرات الأقمار؛ «غانيميد» و«أوروبا» و«آيو» من أشهرها وتفتح أبواب بحثٍ علمي رائعة.",
      },
      saturn: {
        title: "زحل",
        definition: "عملاقٌ غازيٌّ سادسٌ من الشمس؛ يشتهر بحلقاتٍ من الجليد والغبار تدور حوله.",
        lead: "مشهور بحلقاته الجميلة المصنوعة من جليدٍ وصخور صغيرة.",
        facts: [
          "مثل المشتري، هو عملاق غازي، لكن حلقاته تجعله مميزاً في الرسوم والصور.",
          "كثافة زحل أقل من كثافة الماء — لو وُجدَت بحيرةٌ هائلة، لطفا زحل على السطح!",
          "له أقمارٌ كثيرة، وأشهرها «تيتان» الذي له غلاف جوي كثيف.",
        ],
        extra: "الحلقات ليست قطعة واحدة صلبة، بل ملايين الجسيمات تدور معاً حول الكوكب.",
      },
      uranus: {
        title: "أورانوس",
        definition: "عملاقٌ جليديٌّ سابعٌ من الشمس؛ كتلته خليطٌ من الجليد والصخور والغازات، وميل محوره غريبٌ.",
        lead: "عملاق جليدي يميل على جانبه كأنه يدور وهو مستلقٍ!",
        facts: [
          "لونه مائل للأزرق بسبب غاز الميثان في غلافه الجوي العلوي.",
          "يبعد عن الشمس بُعداً كبيراً، فيكون بارداً جداً.",
          "له حلقات خافتة لا تظهر مثل حلقات زحل دون أدوات خاصة.",
        ],
        extra: "دراسته تساعدنا نفهم كيف تتكوّن الكواكب البعيدة والغريبة.",
      },
      neptune: {
        title: "نبتون",
        definition: "عملاقٌ جليديٌّ ثامنٌ من الشمس؛ أبعدُ الكواكب الرئيسية الثمانية.",
        lead: "أبعد كوكب رئيسي عن الشمس.",
        facts: [
          "نسميه أزرق عميق أيضاً بسبب الميثان في غلافه.",
          "رياحه من أسرع الرياح في المجموعة الشمسية.",
          "طبقاته العلوية مليئة بعواصف وغيوم ديناميكية رغم البرد الشديد.",
        ],
        extra:
          "اكتُشف بالحسابات قبل رؤيته بالتلسكوب — قصة تُظهر قوة الرياضيات في علم الفضاء.",
      },
      pluto: {
        title: "بلوتو",
        definition: "كوكبٌ قزمٌ في منطقة «كايبر» بعد نبتون؛ جرمٌ جليديٌّ صغيرٌ لا يُعدّ من الكواكب الثمانية الرئيسية.",
        lead: "عالمٌ بعيدٌ وباردٌ، اشتهر كوكباً ثم أعيد تصنيفُه لاحقاً إلى كوكبٍ قزمٍ.",
        facts: [
          "سطحه من الجليد والصخور، ودرجة الحرارة منخفضةٌ جداً لأنه بعيدٌ عن الشمس.",
          "له أقمارٌ منها «شارون» الكبير الذي يشكّل مع بلوتو نظاماً مزدوجاً تقريباً.",
          "مدارُه مائلٌ وبيضاويٌّ أكثر من مدارات الكواكب الكبيرة الثمانية.",
          "استكشافُه يعلّمنا عن أطراف المجموعة الشمسية حيث تكثر الأجرام الجليدية الصغيرة.",
        ],
        extra:
          "الاتحاد الفلكي الدولي عرّف «الكوكب القزم» عام 2006: جسمٌ يدور حول الشمس ويكون كبيراً بما يكفي ليكون كروياً، لكنه لم يفرّغ محيط مداره من الأجرام المشابهة كما تفعل الكواكب الثمانية.",
      },
    },
    en: {
      sun: {
        title: "The Sun",
        definition: "The star at the center of our solar system; it gives planets light and heat.",
        lead: "A star at the center of the solar system that gives us light and warmth.",
        facts: [
          "The Sun is not a planet. It is a huge ball of glowing gas, mostly hydrogen and helium.",
          "Its strong gravity holds planets and moons in orbit around it.",
          "Without the Sun, life on Earth as we know it would not exist, because plants need its light to make food.",
          "It looks small from far away, but it is much bigger than all the planets put together.",
        ],
        extra:
          "For fun: picture the Sun as a giant basketball and Earth as a tiny pea circling far around it!",
      },
      mercury: {
        title: "Mercury",
        definition: "A small rocky planet—the closest major planet to the Sun and the smallest one.",
        lead: "The closest planet to the Sun, and speedy on its path around it.",
        facts: [
          "Its surface is covered in craters like the Moon’s because it has almost no atmosphere to protect it from space rocks.",
          "Days are extremely hot and nights are freezing—heat escapes quickly without a thick air blanket.",
          "People could not live there; conditions are too harsh.",
        ],
        extra:
          "Mercury’s name sounds like “quick,” and it really does orbit the Sun faster than the other major planets.",
      },
      venus: {
        title: "Venus",
        definition: "A rocky planet about Earth’s size, wrapped in an extremely thick, super-hot atmosphere.",
        lead: "A bright planet we sometimes spot in the sky—not a friendly place to visit.",
        facts: [
          "Its thick atmosphere traps heat, making it one of the hottest worlds in the solar system.",
          "The air pressure on the surface is enormous compared with sea-level pressure on Earth.",
          "It spins backward compared with most planets—a neat puzzle for scientists!",
        ],
        extra:
          "That is why it is called the morning star or evening star: it shines before sunrise and after sunset.",
      },
      earth: {
        title: "Earth",
        definition: "A rocky planet with liquid water on the surface—the only world we know has life like ours.",
        lead: "Our home world—water, air, and life.",
        facts: [
          "About three-quarters of its surface is water, which is rare among planets this close to the Sun.",
          "We have an atmosphere that blocks a lot of harmful radiation and keeps temperatures comfortable.",
          "The Moon orbits Earth and helps create tides in the oceans.",
        ],
        extra:
          "When you look up at night, remember you are standing on a planet spinning and orbiting the Sun like other worlds.",
      },
      mars: {
        title: "Mars",
        definition: "The fourth rocky planet from the Sun; its red color comes from rusty iron minerals in the soil.",
        lead: "The red planet, colored by iron-rich dust and rocks on its surface.",
        facts: [
          "It is smaller than Earth with weaker gravity, so astronauts would jump higher if they walked there!",
          "It has tall volcanoes, deep valleys, and ice at the poles—scientists study it closely.",
          "Long ago it may have been warmer and wetter, perhaps with liquid water.",
        ],
        extra:
          "Rovers and orbiters send back amazing photos and search for signs of ancient water or tiny fossils of life.",
      },
      jupiter: {
        title: "Jupiter",
        definition: "The biggest planet in the solar system—a gas giant made mostly of hydrogen and helium.",
        lead: "The largest planet—a gas giant made mostly of light gases.",
        facts: [
          "It is mostly gas with no solid ground like Earth to stand on.",
          "A giant storm called the Great Red Spot has lasted for hundreds of years.",
          "It spins very fast, so one “day” on Jupiter is much shorter than a day on Earth.",
        ],
        extra:
          "It has dozens of moons; Ganymede, Europa, and Io are famous targets for space research.",
      },
      saturn: {
        title: "Saturn",
        definition: "A gas giant famous for rings made of ice and dust chunks orbiting around it.",
        lead: "Famous for its beautiful rings of ice and small rocky bits.",
        facts: [
          "Like Jupiter, it is a gas giant, but the rings make it stand out in pictures.",
          "Saturn’s average density is less than water—a huge imaginary ocean could float it!",
          "It has many moons; Titan is well known for its thick atmosphere.",
        ],
        extra:
          "The rings are not one solid plate; they are countless little pieces orbiting together.",
      },
      uranus: {
        title: "Uranus",
        definition: "An ice giant with a tilted axis—mostly ices, rock, and gases, and very far from the Sun.",
        lead: "An ice giant that seems to roll on its side as it orbits.",
        facts: [
          "It looks blue-green because of methane high in its atmosphere.",
          "It is very far from the Sun, so it is extremely cold.",
          "It has faint rings that are hard to see without special tools.",
        ],
        extra:
          "Studying Uranus helps us learn how weird, distant planets form and evolve.",
      },
      neptune: {
        title: "Neptune",
        definition: "The eighth major planet from the Sun—the farthest of the big eight worlds.",
        lead: "The farthest major planet from the Sun.",
        facts: [
          "It is deep blue partly because of methane in its atmosphere.",
          "Its winds are among the fastest in the solar system.",
          "Clouds and storms still swirl even in the deep cold.",
        ],
        extra:
          "Mathematicians predicted where to find it before it was seen through a telescope—math powers space science!",
      },
      pluto: {
        title: "Pluto",
        definition: "A dwarf planet in the Kuiper Belt beyond Neptune—round, but smaller and not one of the eight major planets.",
        lead: "A tiny, icy world that was called a planet for many years, then reclassified as a dwarf planet.",
        facts: [
          "Its surface is a mix of rock and ice, and it is very cold so far from the Sun.",
          "It has moons; big Charon is so large that Pluto and Charon almost act like a double world.",
          "Its orbit is more tilted and stretched out than the orbits of the eight major planets.",
          "Studying Pluto teaches us about the outer solar system, where many icy small bodies live.",
        ],
        extra:
          "In 2006 astronomers set rules: a dwarf planet orbits the Sun and is round, but has not cleared other objects out of its orbit neighborhood like the eight big planets have.",
      },
    },
    fr: {
      sun: {
        title: "Le Soleil",
        definition: "L’étoile au centre de notre système solaire ; elle apporte lumière et chaleur aux planètes.",
        lead: "Une étoile au centre du système solaire qui nous apporte lumière et chaleur.",
        facts: [
          "Le Soleil n’est pas une planète : c’est une immense boule de gaz lumineux, surtout d’hydrogène et d’hélium.",
          "Sa gravité puissante retient planètes et lunes sur leurs orbites.",
          "Sans le Soleil, la vie sur Terre telle que nous la connaîtrions n’existerait pas : les plantes ont besoin de sa lumière.",
          "Vu de loin il semble petit, pourtant il est bien plus grand que toutes les planètes réunies.",
        ],
        extra:
          "Pour s’amuser : imagine le Soleil comme un ballon de basket géant et la Terre comme un petit pois qui tourne autour !",
      },
      mercury: {
        title: "Mercure",
        definition: "Une petite planète rocheuse : la plus proche du Soleil et la plus petite des huit planètes majeures.",
        lead: "La planète la plus proche du Soleil, et très rapide sur son orbite.",
        facts: [
          "Sa surface est pleine de cratères comme la Lune, car elle n’a presque pas d’atmosphère pour se protéger.",
          "Le jour y fait une chaleur extrême et la nuit un grand froid : la chaleur s’échappe vite.",
          "Les humains ne pourraient pas y vivre : l’environnement est trop dur.",
        ],
        extra:
          "Son nom évoque la vitesse : Mercure boucle son tour du Soleil plus vite que les autres grosses planètes.",
      },
      venus: {
        title: "Vénus",
        definition: "Une planète rocheuse de taille voisine de la Terre, entourée d’une atmosphère très dense et brûlante.",
        lead: "Une planète brillante visible parfois dans le ciel, mais peu accueillante.",
        facts: [
          "Son atmosphère très épaisse emprisonne la chaleur : c’est l’un des mondes les plus chauds du système solaire.",
          "La pression à sa surface est énorme comparée à la pression de l’air sur Terre.",
          "Elle tourne à l’envers par rapport à la plupart des planètes : une drôle de curiosité !",
        ],
        extra:
          "On l’appelle souvent étoile du matin ou du soir, car elle brille avant le lever du Soleil et après son coucher.",
      },
      earth: {
        title: "La Terre",
        definition: "Une planète rocheuse avec de l’eau liquide en surface — le seul monde connu avec une vie comme la nôtre.",
        lead: "Notre maison : eau, air et vie.",
        facts: [
          "Environ les trois quarts de sa surface sont recouverts d’eau — rare si près du Soleil.",
          "Notre atmosphère nous protège d’une partie des rayonnements dangereux et garde une température douce.",
          "La Lune tourne autour de la Terre et participe aux marées dans les océans.",
        ],
        extra:
          "La nuit, en regardant le ciel, rappelez-vous que vous êtes sur une planète qui tourne autour du Soleil.",
      },
      mars: {
        title: "Mars",
        definition: "La quatrième planète rocheuse après le Soleil ; sa couleur rousse vient de poussières riches en fer.",
        lead: "La planète rouge, colorée par des poussières riches en fer.",
        facts: [
          "Elle est plus petite que la Terre et a une gravité plus faible : on pourrait sauter plus haut en marchant dessus !",
          "On y trouve d’immenses volcans, des vallées et de la glace aux pôles : les scientifiques l’étudient beaucoup.",
          "Autrefois elle était peut-être plus chaude et plus humide, avec de l’eau liquide.",
        ],
        extra:
          "Robots et sondes envoient des images détaillées et cherchent des traces d’eau ou de vie ancienne.",
      },
      jupiter: {
        title: "Jupiter",
        definition: "La plus grande planète du système solaire — une géante gazeuse surtout faite d’hydrogène et d’hélium.",
        lead: "La plus grande planète — une géante gazeuse.",
        facts: [
          "Elle est surtout faite de gaz, sans sol solide comme sur Terre.",
          "Une immense tempête, la Grande Tache rouge, dure depuis des siècles.",
          "Elle tourne très vite : un « jour » y est court comparé à un jour terrestre.",
        ],
        extra:
          "Elle possède des dizaines de lunes ; Ganymède, Europe et Io passionnent les chercheurs.",
      },
      saturn: {
        title: "Saturne",
        definition: "Une géante gazeuse célèbre pour ses anneaux formés de glace et de poussière en orbite.",
        lead: "Célèbre pour ses anneaux faits de glace et de petits cailloux.",
        facts: [
          "Comme Jupiter, c’est une géante gazeuse, mais ses anneaux la rendent unique en photo.",
          "Sa densité moyenne est plus faible que celle de l’eau : dans un océan imaginaire gigantesque, elle flotterait !",
          "Elle a de nombreuses lunes ; Titan est connue pour son atmosphère épaisse.",
        ],
        extra:
          "Les anneaux ne sont pas une seule plaque : ce sont des millions de fragments qui orbitent ensemble.",
      },
      uranus: {
        title: "Uranus",
        definition: "Une géante de glace très inclinée — mélange de glaces, de roche et de gaz, très loin du Soleil.",
        lead: "Une géante de glace qui semble rouler sur le côté en orbite.",
        facts: [
          "Sa couleur bleu-vert vient en partie du méthane haut dans l’atmosphère.",
          "Elle est très loin du Soleil, donc extrêmement froide.",
          "Elle possède des anneaux discrets, difficiles à voir sans instruments spéciaux.",
        ],
        extra:
          "L’étudier aide à comprendre comment se forment les planètes lointaines et étranges.",
      },
      neptune: {
        title: "Neptune",
        definition: "La huitième planète majeure du Soleil — la plus éloignée des huit grands mondes.",
        lead: "La planète majeure la plus éloignée du Soleil.",
        facts: [
          "Son bleu profond vient aussi en partie du méthane.",
          "Ses vents comptent parmi les plus rapides du système solaire.",
          "Nuages et tempêtes bougent encore malgré le grand froid.",
        ],
        extra:
          "On l’a d’abord devinée par le calcul avant de la voir au télescope — un bel exemple de mathématiques en astronomie !",
      },
      pluto: {
        title: "Pluton",
        definition: "Une planète naine dans la ceinture de Kuiper au-delà de Neptune — ronde, mais petite et hors des huit planètes majeures.",
        lead: "Un tout petit monde de glace, longtemps appelé planète, puis classé planète naine.",
        facts: [
          "Son mélange de roche et de glace et sa grande distance rendent la surface très froide.",
          "Il possède des lunes ; Charon est si grosse que Pluton et Charon forment presque un système double.",
          "Son orbite est plus inclinée et plus allongée que celles des huit planètes majeures.",
          "L’étudier aide à comprendre la zone externe du système solaire, pleine de petits corps glacés.",
        ],
        extra:
          "En 2006, les astronomes ont précisé les règles : une planète naine orbite le Soleil et est ronde, mais n’a pas « nettoyé » son voisinage orbital comme les huit grandes planètes.",
      },
    },
  };

  const UI = {
    ar: {
      docTitle: "رحلة المجموعة الشمسية للأطفال",
      h1: "رحلة إلى المجموعة الشمسية",
      tagline:
        "مشهد ثلاثي الأبعاد: اسحب لتدوير الرؤية وقرّب بالتمرير. اضغط على الشمس أو كوكب أو بلوتو (بدون سحب) لعرض الشرح. أسفل الرسم يمكنك إيقاف الحركة أو تغيير سرعة المدارات.",
      canvasHelp: "اسحب لتدوير المشهد، ومرّر للتكبير والتصغير. انقر جرماً لعرض المعلومات.",
      defLabel: "التعريف:",
      pause: "إيقاف الحركة",
      resume: "تشغيل الحركة",
      orbitSpeed: "سرعة المدارات",
      stageLabel: "نموذج المجموعة الشمسية",
      controlsLabel: "أدوات العرض",
      hint: "على الهاتف: لو ضغطت وسحبت قد يدوّر المشهد فقط — انقر بسرعة على كوكب لقراءة النص.",
      footer:
        "هذا العرض مبسّط: الأحجام والمسافات ليست حقيقية، لكن ترتيب الشمس والكواكب الثمانية وبلوتو كوكب قزم يعكس الأفكار العلمية الصحيحة للمبتدئين.",
      closeAria: "إغلاق",
      langLabel: "اللغة",
      aria: {
        sun: "الشمس — اضغط للشرح",
        mercury: "عطارد",
        venus: "الزهرة",
        earth: "الأرض",
        mars: "المريخ",
        jupiter: "المشتري",
        saturn: "زحل",
        uranus: "أورانوس",
        neptune: "نبتون",
        pluto: "بلوتو — كوكب قزم",
      },
    },
    en: {
      docTitle: "Solar System Journey for Kids",
      h1: "A Journey Through the Solar System",
      tagline:
        "3D scene: drag to orbit the view, scroll to zoom. Click (without dragging) the Sun, a planet, or Pluto for details. Pause or change orbit speed below.",
      canvasHelp: "Drag to rotate; scroll to zoom. Click a body to read.",
      defLabel: "Definition:",
      pause: "Pause motion",
      resume: "Play motion",
      orbitSpeed: "Orbit speed",
      stageLabel: "Solar system model",
      controlsLabel: "Display controls",
      hint: "On touch devices, a quick tap on a planet works best; a long drag spins the camera.",
      footer:
        "This model is simplified: sizes and distances are not to scale, but the Sun, eight major planets, and Pluto as a dwarf planet follow the right science ideas for beginners.",
      closeAria: "Close",
      langLabel: "Language",
      aria: {
        sun: "Sun — tap to read",
        mercury: "Mercury",
        venus: "Venus",
        earth: "Earth",
        mars: "Mars",
        jupiter: "Jupiter",
        saturn: "Saturn",
        uranus: "Uranus",
        neptune: "Neptune",
        pluto: "Pluto — dwarf planet",
      },
    },
    fr: {
      docTitle: "Voyage dans le système solaire pour enfants",
      h1: "Voyage dans le système solaire",
      tagline:
        "Scène 3D : glisser pour tourner la vue, molette pour zoomer. Cliquer (sans glisser) le Soleil, une planète ou Pluton pour lire le texte. Pause ou vitesse ci-dessous.",
      canvasHelp: "Glisser pour tourner ; molette pour zoomer. Cliquer sur un astre pour lire.",
      defLabel: "Définition :",
      pause: "Arrêter le mouvement",
      resume: "Relancer le mouvement",
      orbitSpeed: "Vitesse des orbites",
      stageLabel: "Modèle du système solaire",
      controlsLabel: "Commandes d’affichage",
      hint: "Sur téléphone : un tap court sur une planète ouvre le texte ; glisser fait surtout tourner la caméra.",
      footer:
        "Modèle simplifié : tailles et distances ne sont pas réelles, mais le Soleil, les huit planètes majeures et Pluton comme planète naine illustrent les bonnes idées pour débuter.",
      closeAria: "Fermer",
      langLabel: "Langue",
      aria: {
        sun: "Soleil — appuie pour lire",
        mercury: "Mercure",
        venus: "Vénus",
        earth: "Terre",
        mars: "Mars",
        jupiter: "Jupiter",
        saturn: "Saturne",
        uranus: "Uranus",
        neptune: "Neptune",
        pluto: "Pluton — planète naine",
      },
    },
  };

  const solarSystem = document.getElementById("solar-system");
  const canvas = document.getElementById("solar-canvas");
  const panel = document.getElementById("panel");
  const panelTitle = document.getElementById("panel-title");
  const panelLead = document.getElementById("panel-lead");
  const panelFacts = document.getElementById("panel-facts");
  const panelExtra = document.getElementById("panel-extra");
  const panelClose = document.getElementById("panel-close");
  const btnPause = document.getElementById("btn-pause");
  const speedInput = document.getElementById("speed");
  const langSelect = document.getElementById("lang-select");
  const appHeading = document.getElementById("app-heading");
  const appTagline = document.getElementById("app-tagline");
  const speedLabelText = document.getElementById("speed-label-text");
  const hintText = document.getElementById("hint-text");
  const footerText = document.getElementById("footer-text");
  const langLabelText = document.getElementById("lang-label-text");
  const stageSection = document.getElementById("stage-section");
  const controlsBar = document.getElementById("controls-bar");
  const panelDefinitionBlock = document.getElementById("panel-definition-block");
  const panelDefinitionLabel = document.getElementById("panel-definition-label");
  const panelDefinitionText = document.getElementById("panel-definition-text");

  let currentLang = "ar";
  let isPaused = false;
  let lastOpenKey = null;
  let canvasEl = null;
  let speedMul = 1;

  function normalizeLang(code) {
    const c = String(code || "").slice(0, 2).toLowerCase();
    return LANGS.indexOf(c) >= 0 ? c : "ar";
  }

  function initialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return normalizeLang(saved);
    } catch (e) {
      /* ignore */
    }
    const nav = (navigator.language || "ar").slice(0, 2).toLowerCase();
    if (nav === "fr") return "fr";
    if (nav === "en") return "en";
    return "ar";
  }

  function applyLang(lang) {
    currentLang = normalizeLang(lang);
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (e) {
      /* ignore */
    }

    const u = UI[currentLang];
    const dir = currentLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = currentLang;
    document.documentElement.dir = dir;

    document.title = u.docTitle;
    appHeading.textContent = u.h1;
    appTagline.textContent = u.tagline;
    speedLabelText.textContent = u.orbitSpeed;
    hintText.textContent = u.hint;
    footerText.textContent = u.footer;
    langLabelText.textContent = u.langLabel;
    stageSection.setAttribute("aria-label", u.stageLabel);
    controlsBar.setAttribute("aria-label", u.controlsLabel);
    panelClose.setAttribute("aria-label", u.closeAria);

    if (canvasEl) {
      canvasEl.setAttribute("aria-label", u.stageLabel + ". " + u.canvasHelp);
      canvasEl.setAttribute("role", "img");
    }

    btnPause.textContent = isPaused ? u.resume : u.pause;

    langSelect.value = currentLang;

    if (lastOpenKey && !panel.hidden) openPanel(lastOpenKey);
  }

  function setSpeed(v) {
    speedMul = parseFloat(v, 10) || 1;
  }

  function openPanel(key) {
    const data = BODIES[currentLang][key];
    if (!data) return;
    lastOpenKey = key;
    const u = UI[currentLang];
    panelDefinitionLabel.textContent = u.defLabel;
    if (data.definition) {
      panelDefinitionText.textContent = data.definition;
      panelDefinitionBlock.hidden = false;
    } else {
      panelDefinitionText.textContent = "";
      panelDefinitionBlock.hidden = true;
    }
    panelTitle.textContent = data.title;
    panelLead.textContent = data.lead;
    panelFacts.innerHTML = "";
    data.facts.forEach(function (text) {
      const li = document.createElement("li");
      li.textContent = text;
      panelFacts.appendChild(li);
    });
    panelExtra.textContent = data.extra || "";
    panel.hidden = false;
  }

  function closePanel() {
    panel.hidden = true;
    lastOpenKey = null;
  }

  function initThree() {
    if (!canvas || !solarSystem) return;
    canvasEl = canvas;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a1028);

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 400);
    camera.position.set(-6, 32, 46);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 22;
    controls.maxDistance = 100;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(0, 0, 0);

    scene.add(new THREE.AmbientLight(0x6a78cc, 0.28));
    scene.add(new THREE.HemisphereLight(0x4466aa, 0x1a1030, 0.35));
    const sunLight = new THREE.PointLight(0xfff5e6, 2.85, 300, 1.25);
    scene.add(sunLight);

    const starPos = [];
    for (let i = 0; i < 1000; i++) {
      const rad = 85 + Math.random() * 95;
      const u = Math.random();
      const v = Math.random();
      const th = 2 * Math.PI * u;
      const ph = Math.acos(2 * v - 1);
      starPos.push(
        rad * Math.sin(ph) * Math.cos(th),
        rad * Math.sin(ph) * Math.sin(th),
        rad * Math.cos(ph)
      );
    }
    const starGeom = new THREE.BufferGeometry();
    starGeom.setAttribute("position", new THREE.Float32BufferAttribute(starPos, 3));
    scene.add(
      new THREE.Points(
        starGeom,
        new THREE.PointsMaterial({
          color: 0xc8d4ff,
          size: 0.38,
          transparent: true,
          opacity: 0.9,
          sizeAttenuation: true,
        })
      )
    );

    function orbitRing(radius) {
      const curve = new THREE.EllipseCurve(0, 0, radius, radius, 0, 2 * Math.PI, false, 0);
      const pts = curve.getPoints(72).map((p) => new THREE.Vector3(p.x, 0, p.y));
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color: 0x8b9eff, transparent: true, opacity: 0.5 });
      scene.add(new THREE.LineLoop(geo, mat));
    }

    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(2.12, 40, 40),
      new THREE.MeshStandardMaterial({
        color: 0xffe138,
        emissive: 0xff8c00,
        emissiveIntensity: 1.05,
        roughness: 0.32,
      })
    );
    sunMesh.userData.bodyKey = "sun";
    scene.add(sunMesh);

    const pickMeshes = [sunMesh];
    const animPlanets = [];

    function planetCanvasTexture(draw) {
      const el = document.createElement("canvas");
      el.width = 512;
      el.height = 256;
      const ctx = el.getContext("2d");
      draw(ctx, el.width, el.height);
      const tex = new THREE.CanvasTexture(el);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      return tex;
    }

    const planetMaps = {
      mercury: planetCanvasTexture((ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "#f0e8ff");
        g.addColorStop(0.35, "#c4b0ff");
        g.addColorStop(0.7, "#7c5fff");
        g.addColorStop(1, "#4a32a8");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 65; i++) {
          const cx = Math.random() * w;
          const cy = Math.random() * h;
          const r = 2 + Math.random() * 8;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(30,20,120,${0.15 + Math.random() * 0.3})`;
          ctx.fill();
        }
      }),
      venus: planetCanvasTexture((ctx, w, h) => {
        const g = ctx.createRadialGradient(w * 0.35, h * 0.35, 0, w * 0.5, h * 0.5, w * 0.72);
        g.addColorStop(0, "#ffff99");
        g.addColorStop(0.3, "#ffdd00");
        g.addColorStop(0.55, "#ff9900");
        g.addColorStop(0.8, "#ff5500");
        g.addColorStop(1, "#cc2200");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 0.28;
        for (let y = 0; y < h; y += 3) {
          ctx.fillStyle = Math.random() > 0.5 ? "#ffffcc" : "#ff8800";
          ctx.fillRect(0, y, w, 2);
        }
        ctx.globalAlpha = 1;
      }),
      earth: planetCanvasTexture((ctx, w, h) => {
        const gOcean = ctx.createLinearGradient(0, 0, w, h);
        gOcean.addColorStop(0, "#00a8ff");
        gOcean.addColorStop(0.45, "#0066ff");
        gOcean.addColorStop(1, "#0033cc");
        ctx.fillStyle = gOcean;
        ctx.fillRect(0, 0, w, h);
        const land = ["#00ff66", "#00dd44", "#39ff14", "#22c55e", "#84ff00"];
        for (let i = 0; i < 32; i++) {
          ctx.beginPath();
          ctx.ellipse(
            Math.random() * w,
            Math.random() * h,
            22 + Math.random() * 95,
            16 + Math.random() * 55,
            Math.random() * Math.PI,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = land[i % land.length];
          ctx.globalAlpha = 0.9 + Math.random() * 0.1;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.fillRect(0, 0, w, h * 0.08);
        ctx.fillRect(0, h * 0.91, w, h * 0.09);
      }),
      mars: planetCanvasTexture((ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "#ff8866");
        g.addColorStop(0.4, "#ff3333");
        g.addColorStop(1, "#990000");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 48; i++) {
          ctx.beginPath();
          ctx.ellipse(
            Math.random() * w,
            Math.random() * h,
            10 + Math.random() * 38,
            7 + Math.random() * 28,
            Math.random() * Math.PI,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = `rgba(60,0,20,${0.3 + Math.random() * 0.45})`;
          ctx.fill();
        }
      }),
      jupiter: planetCanvasTexture((ctx, w, h) => {
        const bands = [
          ["#ffe066", "#ff9500"],
          ["#fff9c4", "#ffc107"],
          ["#8d4e1a", "#4a1a00"],
          ["#ffeb3b", "#ff9800"],
          ["#d84315", "#6d1b00"],
          ["#ffca28", "#f57c00"],
          ["#ff7043", "#e65100"],
          ["#fff59d", "#ffa000"],
        ];
        const bh = h / bands.length;
        bands.forEach((pair, i) => {
          const lg = ctx.createLinearGradient(0, i * bh, 0, (i + 1) * bh);
          lg.addColorStop(0, pair[0]);
          lg.addColorStop(1, pair[1]);
          ctx.fillStyle = lg;
          ctx.fillRect(0, i * bh, w, bh + 1);
        });
        ctx.fillStyle = "rgba(220,40,0,0.75)";
        ctx.beginPath();
        ctx.ellipse(w * 0.52, h * 0.38, w * 0.14, h * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
      }),
      saturn: planetCanvasTexture((ctx, w, h) => {
        const bands = ["#ffff88", "#ffee00", "#ffcc00", "#ffaa00", "#ffdd44", "#ff9900"];
        const bh = h / bands.length;
        bands.forEach((col, i) => {
          ctx.fillStyle = col;
          ctx.fillRect(0, i * bh, w, bh + 1);
        });
      }),
      uranus: planetCanvasTexture((ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "#bfffff");
        g.addColorStop(0.35, "#00ffff");
        g.addColorStop(0.55, "#00d4ff");
        g.addColorStop(0.75, "#0099ff");
        g.addColorStop(1, "#0066cc");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 0.3;
        for (let y = 0; y < h; y += 5) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, y, w, 1);
        }
        ctx.globalAlpha = 1;
      }),
      neptune: planetCanvasTexture((ctx, w, h) => {
        const g = ctx.createRadialGradient(w * 0.28, h * 0.32, 0, w * 0.5, h * 0.5, w * 0.68);
        g.addColorStop(0, "#88aaff");
        g.addColorStop(0.35, "#3366ff");
        g.addColorStop(0.65, "#0022dd");
        g.addColorStop(1, "#110066");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        ctx.beginPath();
        ctx.ellipse(w * 0.35, h * 0.4, w * 0.18, h * 0.1, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(80,0,200,0.5)";
        ctx.beginPath();
        ctx.ellipse(w * 0.62, h * 0.55, w * 0.12, h * 0.15, -0.2, 0, Math.PI * 2);
        ctx.fill();
      }),
      pluto: planetCanvasTexture((ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, "#ffaaff");
        g.addColorStop(0.25, "#ff44ff");
        g.addColorStop(0.5, "#cc66ff");
        g.addColorStop(0.72, "#8855aa");
        g.addColorStop(1, "#442244");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 30; i++) {
          ctx.beginPath();
          ctx.arc(Math.random() * w, Math.random() * h, 3 + Math.random() * 14, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,0,180,${0.25 + Math.random() * 0.35})`;
          ctx.fill();
        }
        ctx.fillStyle = "rgba(255,220,255,0.65)";
        ctx.beginPath();
        ctx.ellipse(w * 0.45, h * 0.35, w * 0.2, h * 0.18, 0.2, 0, Math.PI * 2);
        ctx.fill();
      }),
    };

    const specs = [
      { key: "mercury", d: 6.9, r: 0.33, w: 0.52 },
      { key: "venus", d: 9.3, r: 0.48, w: 0.4 },
      { key: "earth", d: 11.9, r: 0.5, w: 0.33 },
      { key: "mars", d: 14.5, r: 0.39, w: 0.27 },
      { key: "jupiter", d: 19.8, r: 1.2, w: 0.14 },
      { key: "saturn", d: 24.8, r: 1.02, w: 0.11, ring: true },
      { key: "uranus", d: 29.8, r: 0.7, w: 0.085 },
      { key: "neptune", d: 34.6, r: 0.68, w: 0.072 },
      { key: "pluto", d: 39, r: 0.2, w: 0.055 },
    ];

    specs.forEach((p) => {
      orbitRing(p.d);
      const grp = new THREE.Group();
      const geo = new THREE.SphereGeometry(p.r, 40, 32);
      const map = planetMaps[p.key];
      const mat = new THREE.MeshStandardMaterial({
        map,
        color: 0xffffff,
        roughness: p.key === "jupiter" || p.key === "saturn" ? 0.32 : 0.38,
        metalness: p.key === "earth" ? 0.06 : 0.12,
      });
      if (p.key === "mercury") {
        mat.emissive = new THREE.Color(0xb794f6);
        mat.emissiveIntensity = 0.14;
      } else if (p.key === "venus") {
        mat.emissive = new THREE.Color(0xff8800);
        mat.emissiveIntensity = 0.22;
      } else if (p.key === "uranus") {
        mat.emissive = new THREE.Color(0x00ffff);
        mat.emissiveIntensity = 0.24;
      } else if (p.key === "neptune") {
        mat.emissive = new THREE.Color(0x2266ff);
        mat.emissiveIntensity = 0.2;
      } else if (p.key === "mars") {
        mat.emissive = new THREE.Color(0xff2200);
        mat.emissiveIntensity = 0.16;
      } else if (p.key === "earth") {
        mat.emissive = new THREE.Color(0x0099ff);
        mat.emissiveIntensity = 0.11;
      } else if (p.key === "jupiter") {
        mat.emissive = new THREE.Color(0xff9911);
        mat.emissiveIntensity = 0.1;
      } else if (p.key === "saturn") {
        mat.emissive = new THREE.Color(0xffdd00);
        mat.emissiveIntensity = 0.14;
      } else if (p.key === "pluto") {
        mat.emissive = new THREE.Color(0xff44ee);
        mat.emissiveIntensity = 0.16;
      }
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(p.d, 0, 0);
      mesh.userData.bodyKey = p.key;
      grp.add(mesh);
      if (p.ring) {
        const ringMesh = new THREE.Mesh(
          new THREE.TorusGeometry(p.r * 1.52, p.r * 0.1, 12, 64),
          new THREE.MeshStandardMaterial({
            color: 0xffee66,
            emissive: 0xffaa00,
            emissiveIntensity: 0.22,
            transparent: true,
            opacity: 0.94,
            side: THREE.DoubleSide,
            metalness: 0.28,
            roughness: 0.28,
          })
        );
        ringMesh.rotation.x = Math.PI / 2;
        mesh.add(ringMesh);
      }
      scene.add(grp);
      pickMeshes.push(mesh);
      animPlanets.push({ group: grp, w: p.w, ang: Math.random() * Math.PI * 2 });
    });

    function resize() {
      const w = solarSystem.clientWidth;
      const h = solarSystem.clientHeight || w;
      const ww = Math.max(1, Math.floor(w));
      const hh = Math.max(200, Math.floor(h));
      camera.aspect = ww / hh;
      camera.updateProjectionMatrix();
      renderer.setSize(ww, hh, false);
    }
    resize();
    window.addEventListener("resize", resize);
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => resize());
      ro.observe(solarSystem);
    }

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let ptrDown = null;

    canvas.addEventListener("pointerdown", (e) => {
      ptrDown = { x: e.clientX, y: e.clientY };
    });
    canvas.addEventListener("pointercancel", () => {
      ptrDown = null;
    });
    canvas.addEventListener("pointerup", (e) => {
      if (!ptrDown) return;
      const moved = Math.hypot(e.clientX - ptrDown.x, e.clientY - ptrDown.y);
      ptrDown = null;
      if (moved > 10) return;
      const rect = canvas.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(pickMeshes, false);
      if (hits.length && hits[0].object.userData.bodyKey) {
        openPanel(hits[0].object.userData.bodyKey);
      }
    });

    const clock = new THREE.Clock();
    let sunSpin = 0;

    function tick() {
      requestAnimationFrame(tick);
      const dt = clock.getDelta();
      if (!isPaused) {
        sunSpin += dt * 0.2;
        sunMesh.rotation.y = sunSpin;
        animPlanets.forEach((o) => {
          o.ang += o.w * dt * speedMul;
          o.group.rotation.y = o.ang;
        });
      }
      controls.update();
      renderer.render(scene, camera);
    }
    tick();

    const u = UI[currentLang];
    canvas.setAttribute("aria-label", u.stageLabel + ". " + u.canvasHelp);
    canvas.setAttribute("role", "img");
  }

  panelClose.addEventListener("click", closePanel);

  btnPause.addEventListener("click", function () {
    isPaused = !isPaused;
    solarSystem.classList.toggle("is-paused", isPaused);
    btnPause.setAttribute("aria-pressed", isPaused ? "true" : "false");
    btnPause.textContent = isPaused ? UI[currentLang].resume : UI[currentLang].pause;
  });

  speedInput.addEventListener("input", function () {
    setSpeed(parseFloat(speedInput.value, 10) || 1);
  });

  langSelect.addEventListener("change", function () {
    applyLang(langSelect.value);
  });

  currentLang = initialLang();
  langSelect.value = currentLang;
  applyLang(currentLang);
  setSpeed(parseFloat(speedInput.value, 10) || 1);
  initThree();
