/* =========================================================
   Project data: one entry per friend in the claw machine.
   `items` is the strip, left to right:
     photo(file, width, height, alt, quote)   full-height picture; the quote sticker overlaps its bottom
     page(file, width, height, alt)           smaller book / magazine spread
     text(kind, ...columns)                   "overview" or "approach"; a column is a list of paragraphs
   `size` is the height of each artwork in its original export, so that all of them share one scale.
   ========================================================= */

const photo = (file, w, h, alt, quote) => ({ type: "photo", file, w, h, alt, quote });
const page = (file, w, h, alt) => ({ type: "page", file, w, h, alt });
const text = (kind, ...columns) => ({ type: "text", kind, columns });

const vietPages = ["13", "contents", "25", "10", "5", "34", "7", "26", "15", "35", "9"];
const plartPages = ["03", "32", "09", "41", "24", "12", "28", "07", "14", "63", "22", "11", "04", "58", "29", "34", "20", "23", "13", "10", "59", "08", "21"];

const PROJECTS = {
  bloom: {
    label: "bloom in your\nown season ♡", // "\n" = line break on the machine screen
    title: "Bloom in your own season",
    tag: "Exhibition · 2026",
    sub: "An interactive exhibition that turns social pressure into reflection, and invites young adults to grow at their own pace.",
    size: { title: 103, tag: 147, sub: 163 },
    items: [
      photo("1.jpg", 1909, 1100, "Visitors in a dark room in front of a glowing LED flower wall"),
      photo("2.jpg", 807, 1100, "Green and yellow Bloom in your own season tote bag"),
      text("overview", [
        "Bloom in Your Own Season is an interactive exhibition and environmental graphic design project for young adults aged 18–30 who feel the weight of social expectations around career, relationships, appearance and comparison. Using botanical growth as a metaphor, the project combines interactive LED installations, infographic walls, reflective spaces and a hands-on workshop across four experiences. Visitors move from pressure to understanding to acceptance, learning that personal growth does not follow one fixed timeline.",
      ]),
      photo("4.jpg", 1850, 1100, "Six flowers in vases projected on a long gallery wall", { file: "quote.png", size: 307, alt: "Every flower has its own season to bloom" }),
      photo("5.jpg", 1484, 1100, "Stickers and posters from the exhibition"),
      text("approach", [
        "Pressure around growing up is something almost every young adult knows, yet it is rarely talked about directly. Rather than lecturing visitors, Bloom in Your Own Season uses a gentle botanical metaphor to turn everyday questions about salary, relationships and appearance into something visitors can see, touch and reflect on.",
        "The exhibition follows a three-stage emotional journey: Pressure, Understanding, Acceptance. It begins with an interactive flower garden where familiar social questions make flowers wilt.",
      ], [
        "It continues through a species analysis of different growth patterns and ends in a mirrored Refraction Room, where layered reflections help visitors see themselves from new perspectives. The design reflects on social pressure rather than assessing individuals, and visitors never have to share personal information.",
        "Visually, the project mixes botanical imagery with experimental digital graphics, including pixel fragments, halftone textures and glowing gradients. A palette of deep navy, coral, pastel yellow and mint green balances a futuristic mood with organic warmth.",
      ]),
      photo("7.jpg", 753, 1100, "Bloom in your own season exhibition photo"),
      photo("8.jpg", 619, 1100, "Bloom in your own season exhibition photo"),
      photo("9.jpg", 1956, 1100, "Bloom in your own season exhibition photo"),
      photo("10.jpg", 791, 1100, "Bloom in your own season exhibition photo"),
      photo("11.jpg", 619, 1100, "Bloom in your own season exhibition photo"),
      photo("12.jpg", 1971, 1100, "The expected timeline infographic wall"),
      photo("13.jpg", 843, 1100, "Yellow cap with an embroidered flower"),
      photo("14.jpg", 619, 1100, "Bloom in your own season exhibition photo"),
      photo("15.jpg", 619, 1100, "Bloom in your own season exhibition photo"),
    ],
  },

  vietechoes: {
    label: "vietechoes ♡",
    title: "VietEchoes",
    tag: "Book · 2025",
    sub: "A magazine book that turns five UNESCO-recognised Vietnamese music traditions into color, type and texture, so heritage can be seen and felt.",
    size: { title: 103, tag: 146, sub: 163 },
    items: [
      photo("1.jpg", 1971, 1100, "VietEchoes book with a wavy pink cover"),
      photo("2.jpg", 1473, 1100, "Overview of VietEchoes spreads"),
      text("overview", [
        "VietEchoes is an editorial design project: a art magazine on the five Vietnamese music heritages recognised by UNESCO between 2003 and 2013. They are Nhã nhạc (Royal Court Music of Huế), Cồng chiêng (Central Highlands Gong Culture), Quan họ, Ca trù and Đờn ca tài tử. Aimed at young Vietnamese readers, design students and international audiences, the book combines risograph-inspired color, halftone imagery, a 7-column grid and a pairing of Apple Garamond and Miss Fajardose script. Each chapter has its own visual rhythm, so the book is a journey through five cultural milestones.",
      ]),
      photo("4.jpg", 1971, 1100, "Open ring-bound book reading With every fiber of one's being", { file: "quote.png", size: 339, alt: "Heritage you can hear in the type" }),
      photo("5.jpg", 1376, 768, "Introduction spread on pink fabric"),
      photo("6.jpg", 830, 1100, "Hands holding the open book in a forest"),
      photo("7.jpg", 818, 1100, "The open book among wild flowers"),
      text("approach", [
        "Vietnamese folk music is a living heritage, yet most young people meet it only through festivals, television or dry archives. Rather than recreating the music, VietEchoes asks how sound could be seen. Each musical trait became a design decision: call-and-response became two-column spreads, resonance became dense halftone, ceremony became a precise grid and improvisation became a broken rhythm.",
        "The book is structured like a performance. Opening spreads act as an overture, each chapter as a movement, and empty pages as pauses. Archival photographs are turned into large-grain halftone and shifted into pink and green, so five different eras feel like one story.",
      ], [
        "Wavy page edges, cut in three different shapes across the five sections, work as “music lines” that guide the eye and give the book a tactile rhythm.",
        "Visually, the palette of pink, two greens and soft yellow evokes lyricism, mountains and rice fields, and stage light. Apple Garamond is the steady “underlying music” for body text, while Miss Fajardose is used for milestone headings, so each UNESCO recognition stands out like a melody.",
      ]),
      ...vietPages.map((n) => page(`page-${n}.png`, 907, 652, "VietEchoes spread")),
    ],
  },

  plart: {
    label: "plart ♡",
    title: "PLART",
    tag: "Magazine · 2024",
    sub: "An interactive art magazine where design, play and culture collide, exploring art toys as a visual language and a collectible form of contemporary memory.",
    size: { title: 98, tag: 147, sub: 163 },
    items: [
      photo("1.jpg", 1971, 1100, "PLART magazine spread on blue satin"),
      photo("2.jpg", 1543, 1100, "Overview of PLART spreads"),
      text("overview", [
        "PLART is an interactive magazine about the world of art toys, from vinyl figures to blind box culture. No longer just objects of entertainment, art toys have become a visual language shaped by character, form and collectibility, and each piece carries its own story, identity and artistic intention. Through dynamic layouts, bold typography and playful compositions, the magazine presents toys as a visual and cultural phenomenon, and invites readers to look, engage and discover design in a more tactile and emotional way.",
      ]),
      photo("4.jpg", 860, 1100, "A reader holding PLART magazine", { file: "quote-1.png", size: 475, alt: "Where imagination becomes form, and design becomes collectible." }),
      photo("5.jpg", 1971, 1100, "Takashi Murakami spread"),
      text("approach", [
        "Art toys sit between objects and artworks. They are made to be played with, but also to be collected, displayed and remembered. PLART approaches the topic as culture rather than product catalogue, asking how a small figure can carry a story, an identity and an artist’s intention.",
        "The magazine’s design mirrors the spirit of the art toy universe: unexpected, expressive and constantly evolving. Dynamic layouts break the usual rhythm of a magazine, bold typography gives each page its own voice, and playful compositions treat toys as characters rather than still objects. The reading experience is meant to feel tactile and emotional, so that readers do not just look at design but engage with it.",
      ]),
      photo("7.jpg", 1558, 1100, "Arkiv Vilmansa interactive spread"),
      photo("8.jpg", 1395, 1100, "Illustrated fold-out spread", { file: "quote-2.png", size: 491, alt: "Art toys as a visual language of play, character and memory." }),
      photo("9.jpg", 1541, 1100, "Vinyl toy care pop-up spread"),
      ...plartPages.map((n) => page(`page-${n}.jpg`, 1400, 812, "PLART magazine spread")),
    ],
  },

  "fruit-race": {
    label: "fruit race:\nthe last freshness ♡",
    title: "Fruit Race: The Last Freshness",
    tag: "3d modeling · 2026",
    sub: "A 3D toy-style Ludo board game where Vietnamese fruits race against time to be chosen, turning food waste into play.",
    size: { title: 103, tag: 147, sub: 163 },
    items: [
      photo("1.jpg", 854, 1100, "Fruit Race board game on a tiled table"),
      text("overview", [
        "Fruit Race: The Last Freshness is a 3D modeling project that reimagines Ludo, known in Vietnam as Cờ Cá Ngựa, as a miniature garden diorama. Four chibi fruit characters, Orange, Watermelon, Mangosteen and Dragon Fruit, each represent a real challenge in Vietnamese agriculture, from overproduction to export blockages. Using rounded shape language, soft subsurface-scattered materials and a warm, high-saturation palette, the project turns the “good harvest, low price” struggle into a playful game that speaks to Gen Z and young players.",
      ]),
      photo("3.jpg", 1971, 1100, "Fruit characters on the garden board", { file: "quote.png", size: 590, alt: "A race against time before the fruits wither or are discarded." }),
      photo("4.jpg", 828, 1100, "Close-up of the watermelon characters"),
      text("approach", [
        "Ludo is a game many Vietnamese generations remember, with a simple structure that leaves room for new visuals and a new message. The project keeps that familiar base and gives it a purpose: in a country where “good harvest, low prices” remains a struggle, the uncertainty of the dice becomes a metaphor for the uncertainty farmers face every season.",
        "The fruits are designed as characters with their own stories. Orange stands for surplus and the urgency to be chosen, Watermelon for resilience through export blockages, Mangosteen for national branding and premium value, and Dragon Fruit for fruits that need “rescue” and the creativity of rescue products.",
      ], [
        "Sketched from circles and four emotional states, Excitement, Perseverance, Confidence and Hope, they are chibi in proportion and rendered with soft, jelly-like materials so that viewers want to reach out and touch them.",
        "The board is a miniature diorama of farmland, stepping stones and a wooden cart at its centre. Reaching the cart means the fruit is eaten and appreciated rather than wasted. A palette of vibrant warm tones against deep moss green keeps the characters standing out and gives the whole scene an energetic “vibrant and organic” feel.",
      ]),
      photo("6.jpg", 1971, 1100, "The four fruit characters on the board"),
    ],
  },

  "phuc-long": {
    label: "phuc long tea ♡",
    title: "Phuc Long Tea",
    tag: "Packaging re-design · 2025",
    sub: "A premium tea packaging collection where Vietnamese lotus and jasmine meet European afternoon-tea elegance, shown in an exhibition called “The Scent of Tea in a Wonderland.”",
    size: { title: 103, tag: 146, sub: 163 },
    items: [
      photo("1.jpg", 862, 1100, "Phuc Long lotus and jasmine tea tins"),
      photo("2.jpg", 825, 1100, "Phuc Long tea exhibition photo"),
      text("overview", [
        "This project redesigns the packaging of two signature Phúc Long teas, Lotus Tea and Jasmine Tea, together with an exhibition space that presents them. It targets tea lovers aged 25–45 and international tourists looking for culturally distinctive Vietnamese gifts. Hand-drawn lotus and jasmine illustrations, classical European patterns, a palette of pastel pink, soft blue, cream yellow and navy, and materials such as matte paper, gold foil and a tin can combine into packaging that is both refined and approachable. The exhibition adds soft lighting, floral arrangements and a tea-tasting table, so visitors experience the brand through sight, scent and touch.",
      ]),
      photo("4.jpg", 1882, 1100, "Blue gift box and two tea tins on green velvet"),
      photo("5.jpg", 956, 1100, "Phuc Long tea exhibition photo"),
      text("approach", [
        "Phúc Long is a long-established Vietnamese tea brand, but in the premium gift market, packaging has to do more than protect the tea. It must tell a cultural story. Research with tea drinkers and international tourists showed a clear need: packaging that is beautiful, protective, easy to tell apart by variety, and quietly Vietnamese.",
        "The path to the final design took several attempts. Early drafts used a Tày woman carrying tea, a simplified mountain scene, watercolor florals and Bát Tràng ceramic motifs. Each taught a lesson: the first looked too childlike for a premium brand, the second lost its focal point, the third lacked hierarchy, and the fourth risked being mistaken for ceramics.",
      ], [
        "The final direction pairs hand-drawn lotus and jasmine, which also help customers distinguish the two teas at a glance, with classical European patterns, a light aqua blue refined after user feedback, an embossed logo and gold-foil borders on the gift box.",
        "The exhibition carries the same story. Products sit on navy fabric to make the aqua packaging stand out, surrounded by flowers, a British-style porcelain tea set, a wooden tray of dried leaves and LED string lights. Visitors move from visual impression to scent to emotion, ending with the idea of “The Scent of Tea in a Wonderland.”",
      ]),
      photo("7.jpg", 825, 1100, "Phuc Long tea exhibition photo"),
      photo("8.jpg", 825, 1100, "Tea tins on a terracotta tiled table", { file: "quote.png", size: 528, alt: "Luxe enough to gift, fresh enough to share." }),
      photo("9.jpg", 826, 1100, "Tea tins with a cup of tea and lotus petals"),
      photo("10.jpg", 619, 1100, "Visitors at the tea exhibition"),
    ],
  },
};
