import take from '../images/tekkan.jpg'
import shadow from '../images/shadow.jpg'
import street from '../images/street.jpg'
import call from '../images/call.jpg'
import mortal from '../images/mortal.jpg'
const fightmaps = [
    {
        id: 15,
        name: "Tekken 3",
        image: take,

        p1: "Tekken 3",

        p2: "Average Score:",
        p2a: "96/100",

        p3: "Last Modified",
        p3a: "2025-11-09 17:44:12",

        p4: "Release Date:",
        p4a: "March 20, 1997 (Arcade), March 1998 (PlayStation)",

        p5: "Genre:",
        p5a: "Fighting / Action",

        p6: "Platform(s)",
        p6a: "PlayStation",
        p6b: "Arcade",
        p6c: "PlayStation Classic",

        p7: "Made/Published by:",
        p7a: "Namco",

        p8: "Game Description",

        p9: "Tekken 3 is widely considered one of the greatest fighting games of all time, known for its smooth gameplay, iconic characters, and major leap in graphics and animations.",

        p10: "The game introduces faster movement, sidestepping mechanics, fluid combos, and responsive controls that set a new standard for the fighting genre.",
        p10a: "The roster includes legendary characters like Jin Kazama, Hwoarang, Ling Xiaoyu, Eddy Gordo, and Ogre, each with unique fighting styles.",

        p11: "Original Version (1997–2000)",
        p12: "Tekken 3 originally launched in arcades before becoming a massive PlayStation hit. It introduced new protagonists like Jin Kazama and changed the series timeline. The game featured game modes such as Tekken Force, Tekken Ball, and Arcade Mode, which became fan favorites. Its animation quality and combat depth were unmatched at the time.",

        p13: "Legacy & Modern Impact (2000–2025)",
        p14: "Tekken 3 remains a landmark title in gaming history, influencing future Tekken games with its movement system, character design, and combo mechanics. It is still celebrated through re-releases, tournaments, and fan communities. Many of Tekken 7 and Tekken 8’s characters and story arcs trace their origins back to Tekken 3’s events."
    },

    {
        id: 16,
        name: "Shadow Fight 3",
        image: shadow,

        p1: "Shadow Fight 3",

        p2: "Average Score:",
        p2a: "89/100",

        p3: "Last Modified",
        p3a: "2025-11-09 17:44:12",

        p4: "Release Date:",
        p4a: "November 16, 2017",

        p5: "Genre:",
        p5a: "Action / RPG Fighting",

        p6: "Platform(s)",
        p6a: "Android",
        p6b: "iOS",
        p6c: "Nintendo Switch (Special Edition)",

        p7: "Made/Published by:",
        p7a: "Nekki",

        p8: "Game Description",

        p9: "Shadow Fight 3 is a story-driven action RPG fighting game where players choose between three powerful factions, each offering unique combat styles, weapons, and abilities.",

        p10: "Unlike previous titles, Shadow Fight 3 introduces full 3D graphics, fast-paced weapon combat, and customizable fighting styles while still retaining the signature shadow abilities.",
        p10a: "Players can build their own warrior, upgrade gear, unlock special moves, and use Shadow Form to unleash devastating supernatural attacks.",

        p11: "Original Version (2017–2020)",
        p12: "The early version focused heavily on the Hero’s journey through the Legion, Dynasty, and Heralds factions. The game introduced equipment-based combat, faction abilities, unique story chapters, and cinematic cutscenes. PvP duels and seasonal quests started shaping the competitive Shadow Fight community.",

        p13: "Modern Updates & Impact (2020–2025)",
        p14: "Over the years, Shadow Fight 3 evolved with new story arcs, special events, new weapon classes, and expanded Shadow abilities. Regular updates added new bosses, challenge modes, and online tournaments. The game remains a cornerstone of mobile fighting games, known for its smooth animations, deep customization, and engaging lore."
    },
    {
    id: 17,
    name: "Call of Duty: Modern Warfare II",
    image: call,

    p1: "Call of Duty: Modern Warfare II",

    p2: "Average Score:",
    p2a: "92/100",

    p3: "Last Modified",
    p3a: "2025-11-09 17:44:12",

    p4: "Release Date:",
    p4a: "October 28, 2022",

    p5: "Genre:",
    p5a: "First-Person Shooter / Action",

    p6: "Platform(s)",
    p6a: "PC (Battle.net / Steam)",
    p6b: "PlayStation 4 / PlayStation 5",
    p6c: "Xbox One / Xbox Series X|S",

    p7: "Made/Published by:",
    p7a: "Infinity Ward / Activision",

    p8: "Game Description",

    p9: "Call of Duty: Modern Warfare II is a high-intensity first-person shooter that continues the rebooted Modern Warfare storyline, featuring cinematic missions, tactical combat, and iconic characters like Captain Price, Ghost, Soap, and Gaz.",

    p10: "The game delivers realistic gunplay, advanced AI, large-scale battles, and a refined multiplayer system with new modes, weapon customization, and improved movement mechanics.",
    p10a: "Players fight across global hotspots, using modern military gear, stealth strategies, and explosive heavy combat to complete missions.",

    p11: "Original Release & Features (2022–2023)",
    p12: "Modern Warfare II launched with a full cinematic campaign, fast-paced multiplayer, Spec Ops co-op missions, and a revamped Gunsmith 2.0 system. Early seasons introduced new maps, weapons, operators, and battle pass content that expanded competitive gameplay.",

    p13: "Ongoing Updates & Impact (2023–2025)",
    p14: "The game continued evolving with seasonal updates, new story-driven Spec Ops missions, competitive Ranked Play, and integration with Warzone 2.0. Modern Warfare II is considered one of the strongest entries in the rebooted series thanks to its polished graphics, deep weapon mechanics, and large active player base."
},
{
    id: 18,
    name: "Street Fighter 6",
    image: street,

    p1: "Street Fighter 6",

    p2: "Average Score:",
    p2a: "94/100",

    p3: "Last Modified",
    p3a: "2025-11-09 17:44:12",

    p4: "Release Date:",
    p4a: "June 2, 2023",

    p5: "Genre:",
    p5a: "Fighting / Action",

    p6: "Platform(s)",
    p6a: "PC (Steam)",
    p6b: "PlayStation 4 / PlayStation 5",
    p6c: "Xbox Series X|S",

    p7: "Made/Published by:",
    p7a: "Capcom",

    p8: "Game Description",

    p9: "Street Fighter 6 is a next-generation fighting game delivering high-energy battles, fluid animations, and a diverse roster of characters including Ryu, Chun-Li, Luke, Ken, Juri, and many new fighters.",

    p10: "The game introduces the Drive System, combining offense, defense, parries, and power-ups into a single mechanic that rewards creativity and strategy.",
    p10a: "Street Fighter 6 also features three core modes: World Tour (story RPG), Fighting Ground (classic arcade + versus), and Battle Hub (online lobby + tournaments).",

    p11: "Original Release & Features (2023–2024)",
    p12: "Upon release, Street Fighter 6 received praise for its modern control schemes, deep combo system, impressive netcode, and innovative character customization in World Tour mode. Seasonal updates introduced new characters, stages, and balance changes supporting competitive esports events.",

    p13: "Ongoing Updates & Impact (2024–2025)",
    p14: "Street Fighter 6 continues to thrive with DLC fighters, live events, tournaments, and global esports recognition. Its accessible controls, advanced mechanics, and stylish presentation make it one of the most successful Street Fighter titles ever released."
},
{
    id: 19,
    name: "Mortal Kombat 11: Ultimate",
    image: mortal,

    p1: "Mortal Kombat 11: Ultimate",

    p2: "Average Score:",
    p2a: "93/100",

    p3: "Last Modified",
    p3a: "2025-11-09 17:44:12",

    p4: "Release Date:",
    p4a: "April 23, 2019 (MK11), November 17, 2020 (Ultimate Edition)",

    p5: "Genre:",
    p5a: "Fighting / Action",

    p6: "Platform(s)",
    p6a: "PC (Steam / Epic)",
    p6b: "PlayStation 4 / PlayStation 5",
    p6c: "Xbox One / Xbox Series X|S",

    p7: "Made/Published by:",
    p7a: "NetherRealm Studios / Warner Bros. Games",

    p8: "Game Description",

    p9: "Mortal Kombat 11: Ultimate is a brutal, cinematic fighting game known for its fast-paced kombat, iconic fighters, and high-quality graphics. It features a time-bending storyline that brings together classic and modern Mortal Kombat characters.",

    p10: "The game includes customizable fighters, enhanced fatalities, brutalities, stage interactions, and strategic meter-based combat with offensive and defensive gauges.",
    p10a: "MK11 Ultimate features 37 characters including Scorpion, Sub-Zero, Raiden, Liu Kang, Mileena, Rambo, Terminator, and many more guest fighters.",

    p11: "Original Release & Features (2019–2020)",
    p12: "At launch, Mortal Kombat 11 introduced a deeper story mode, improved kombat mechanics, new Fatal Blows, and a revamped gear system. DLC packs such as Kombat Pack 1 and Aftermath expanded the story and added new fighters, stages, and finishing moves.",

    p13: "Ongoing Updates & Impact (2020–2025)",
    p14: "MK11 Ultimate became the definitive version, praised for its balanced gameplay, massive roster, and high replay value. It remains a top-tier competitive fighting title with esports tournaments, character updates, and a strong online community."
}






]

export default fightmaps


