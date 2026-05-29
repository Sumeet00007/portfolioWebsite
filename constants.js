/**
 * constants.js
 * Single source of truth for all project data.
 * Used by index.html (project cards) and project.html (detail page).
 *
 * HOW TO ADD / EDIT A PROJECT:
 *  - id          : URL-safe slug, used as ?id=<slug> in the URL
 *  - title       : Full display title
 *  - engine      : Engine / framework label shown in the badge
 *  - role        : Your role(s) on the project
 *  - shortDesc   : 1–2 sentences shown on the index card
 *  - longDesc    : Full description shown on the detail page (supports \n for paragraphs)
 *  - tags        : Array of technology / genre tags
 *  - badge       : Optional badge label shown on the card (e.g. "Award Nominated")
 *  - coverEmoji  : Fallback emoji shown when no coverImage is set
 *  - coverImage  : Path to thumbnail / hero image  (leave "" if not ready)
 *  - screenshots : Array of image paths shown in the detail gallery (leave [] if not ready)
 *  - itchUrl     : itch.io link  (leave "" to hide the button)
 *  - youtubeUrl  : YouTube video link (leave "" to hide the embed)
 *  - githubUrl   : GitHub repo link  (leave "" to hide the button)
 */

const PROJECTS = [
  {
    id: "tatya",
    title: "Tatya (3D)",
    engine: "Unity 3D",
    role: "Project Lead & Programmer",
    shortDesc:
      "A 3D horror game built with a 7-member team. Nominated for Best 3D Game at Seamedu Awards and showcased at IGDC 2025.",
    longDesc:
      "A slow-burning horror tale where one wrong offering can seal your fate. You arrive at an abandoned motel after being cursed by a wandering Saadhu. The Saadhu’s final words lead you here—to Tatya, a mysterious figure said to hold the key to your freedom. But as you explore the motel’s haunted halls, it becomes clear that every object, every whisper, and every ritual hides something sinister. The only question that remains is who is truly trapped here?",
    tags: ["Unity 3D", "C#", "Horror", "Team Lead", "AI Systems", "Narrative"],
    badge: "Award Nominated",
    coverEmoji: "🎮",
    coverImage: "img/tatya.png",           // e.g. "images/tatya-cover.jpg"
    screenshots: ["img/tatya_1.png","img/tatya_2.png","img/tatya_3.png","img/tatya_4.png","img/tatya_5.png"],          // e.g. ["images/tatya-1.jpg", "images/tatya-2.jpg"]
    itchUrl: "https://desnik.itch.io/tatya",              // e.g. "https://itch.io/your-game"
    youtubeUrl: "https://youtu.be/C7iebICbj2E?si=Xdhrm6m2i7YuA_v5",           // e.g. "https://www.youtube.com/embed/VIDEO_ID"
    githubUrl: "https://github.com/Sumeet00007/Tatya_2.O",            // e.g. "https://github.com/Sumeet00007/tatya"
  },
  {
    id: "sun-temple-escape",
    title: "Sun Temple Escape (3D)",
    engine: "Unity 3D",
    role: "Programmer & Level Designer",
    shortDesc:
      "A solo endless runner inspired by Subway Surfer and Temple Run — built from the ground up with custom level generation.",
    longDesc:
      "Sun Temple Escape is a solo 3D endless runner project inspired by popular mobile games like Subway Surfer and Temple Run.\n\nI handled everything from scratch — player movement with lane-switching and jump/slide mechanics, procedural level generation using a tile-pooling system, dynamic obstacle spawning with increasing difficulty curves, coin collection and scoring systems, and a polished UI including menus, HUD, and game-over screens.\n\nBuilding this solo gave me deep experience in object pooling patterns (essential for mobile performance), level generation algorithms, and iterative playtesting to tune the difficulty feel.",
    tags: ["Unity 3D", "C#", "Endless Runner", "Solo Project", "Level Design", "Object Pooling"],
    badge: "",
    coverEmoji: "🏃",
    coverImage: "img/sun_temple_cover.png",           // e.g. "images/sun-temple-cover.jpg" 
    screenshots: ["img/ste_1.png","img/ste_2.png","img/ste_3.png","img/ste_4.png","img/ste_5.png"],          // e.g. ["images/sun-temple-1.jpg", "images/sun-temple-2.jpg"]
    itchUrl: "https://sumeet-wakde.itch.io/sun-temple-escape",
    youtubeUrl: "https://youtu.be/yAwPAplRmZI",
    githubUrl: "",
  },
  {
    id: "shades-of-shogun",
    title: "Shades of Shogun (2D)",
    engine: "Unity 2D",
    role: "Gameplay Programmer & Enemy Programmer",
    shortDesc:
      "A 2D platformer inspired by Ninja Arashi, featuring challenging enemy AI systems and tight gameplay mechanics.",
    longDesc:
      "Shades of Shogun is a 2D action platformer inspired by the acclaimed Ninja Arashi series.\n\nMy focus was on two core pillars: tight, responsive gameplay programming and enemy AI that challenges the player meaningfully without feeling unfair.\n\nI designed and implemented a state-machine-based enemy AI system supporting patrol, alert, chase, attack, and death states with smooth transitions. I also built the player controller with frame-precise jump mechanics, wall-sliding, and a combo attack system.\n\nThe project gave me extensive hands-on experience with Unity's 2D physics system, animator controllers, and designing enemies that complement the level layout rather than simply block progress.",
    tags: ["Unity 2D", "C#", "Platformer", "Enemy AI", "State Machines", "2D Physics"],
    badge: "",
    coverEmoji: "⚔️",
    coverImage: "img/ss_cover.png",
    screenshots: ["img/ss_2.png","img/ss_3.png","img/ss_4.png","img/ss_5.png", "img/ss_6.png","img/ss_7.png","img/ss_8.png"],          // e.g. ["images/shades-1.jpg", "images/shades-2.jpg"]
    itchUrl: "https://sumeet-wakde.itch.io/shades-of-shogun",
    youtubeUrl: "https://youtu.be/Noan3TNkbOE",
    githubUrl: "https://github.com/Kratos8830/SHADES-OF-SHOGUN-REAL",
  },
  {
    id: "last-signal",
    title: "Last Signal",
    engine: "Unreal Engine",
    role: "Game Designer, Project Manager & Programmer",
    shortDesc:
      "A third-person stealth survival adventure prototype in Unreal Engine using C++ and Blueprints, with advanced stealth AI.",
    longDesc:
      "Last Signal is a third-person stealth survival adventure prototype built in Unreal Engine 5 using a combination of C++ and Blueprints.\n\nAs the sole programmer and designer I built a stealth AI system using Unreal's Perception system — guards have sight cones, hearing radii, and escalating alert states (Unaware → Suspicious → Alerted → Searching). Environmental puzzles were designed to reward observational thinking and creative use of the environment.\n\nThe survival layer adds resource scarcity — players must manage stamina and limited tools while avoiding detection or dealing with enemies when necessary.\n\nThis project pushed my Unreal + C++ skills significantly, particularly around AI Behaviour Trees, Environment Query System (EQS), and Blueprint/C++ interop patterns.",
    tags: ["Unreal Engine 5", "C++", "Blueprints", "Stealth AI", "Behaviour Trees", "EQS", "Survival"],
    badge: "",
    coverEmoji: "🔦",
    coverImage: "img/LS_CoverIMG.png",
    screenshots: ["img/LS_1.png","img/LS_2.png","img/LS_3.png","img/LS_4.png","img/LS_5.png","img/LS_6.png","img/LS_7.png "],          // e.g. ["images/last-signal-1.jpg", "images/last-signal-2.jpg"]
    youtubeUrl: "https://youtu.be/i0RVhwN67e0",
    githubUrl: "",
  },
];

// Export for use in both index.html and project.html
// (plain script tag — no bundler needed)
if (typeof module !== "undefined") {
  module.exports = { PROJECTS };
}