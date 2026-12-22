// Pixel fish for the fishing pages (fishing.html on the pier, fishing-art.html for the big alerts).
// One letter per pixel: o outline, k black, w white, a / b / c the fish's own colors (casino.py FISH), y crown.
// Rarity colors, cheapest to dearest: white, light blue, blue (plain catches), dark purple and bright pink (a small
// alert), red (the dearest ones that can be caught again and again: a big alert in the middle of the stream) and
// gold: only the one-of-a-kind fish, each caught once ever (the biggest alert).

const SHAPES = {
  fish: [
    ".....occo.......",
    "...oooaaooo..oo.",
    "..oaaaaaaaaooco.",
    ".oawkaaaaaaaocco",
    "oaaaaaaaaaaaacco",
    ".obbbbbbbbbbocco",
    "..obbbbbbbbo.oco",
    "...oooccooo...oo"],
  small: [
    "...oooo.....",
    ".ooaaaaoo.o.",
    "okaaaaaaaoco",
    "obbbbbbbbocc",
    ".oobbbboo.o.",
    "...oooo....."],
  tall: [
    "....oc......",
    "...oaco.....",
    "..oaaaao....",
    ".oaaaaaao...",
    "owkaaaaaaooo",
    "oaaaaaaaaocc",
    "obbbbbbbbocc",
    ".obbbbbbbooo",
    "..obbbbbo...",
    "...obcbo....",
    "....oco....."],
  long: [
    "..oooooooooooooooo.....",
    ".okaaaaaaaaaaaaaaaoo.o.",
    "oaaaaaaaaaaaaaaaaaaaoco",
    "obbbbbbbbbbbbbbbbbbbocc",
    ".oobbbbbbbbbbbbbbboo.o.",
    "...ooooooooooooooo....."],
  boot: [
    "..oooooo....",
    "..occcco....",
    "..oaaaao....",
    "..oaaaao....",
    "..oaaaao....",
    "..oaaaao....",
    "..oaaaaooooo",
    ".oaaaaaaaaao",
    ".oaaaaaaaaao",
    ".obbbbbbbbbo",
    "..ooooooooo."],
  can: [
    ".oooooo.",
    "obbbbbbo",
    "oaaaaaao",
    "oacccaao",
    "oacccaao",
    "oaaaaaao",
    "oaaaaaao",
    "obbbbbbo",
    ".oooooo."],
  bottle: [
    "..oo..",
    "..cc..",
    "..oo..",
    ".oaao.",
    "oaaaao",
    "oabaao",
    "oabaao",
    "oaaaao",
    "oaaaao",
    ".oooo."],
  round: [
    "...c.c.c....",
    "..oooooooo..",
    ".oaaaaaaaao.",
    "okwaaaaaaaao",
    "oaaaaaaaaaaoc",
    "oaabbbbbbaaocc",
    "oabbbbbbbbaoc",
    ".obbbbbbbbo.",
    "..oooooooo..",
    "...c.c.c...."],
  flat: [
    ".......oo.......",
    ".....ooaaoo.....",
    "...ooaaaaaaoo...",
    ".ooaakaaaakaaoo.",
    "oaaaaaaaaaaaaaao",
    ".ooaaaaaaaaaaoo.",
    "...oobbbbbboo...",
    ".......oo.......",
    ".......c........",
    "........c......."],
  crab: [
    ".oo........oo.",
    "oaao......oaao",
    "oao........oao",
    ".oa.oooooo.ao.",
    "..oaakaakaao..",
    ".oaaaaaaaaaao.",
    "..oabbbbbbao..",
    ".o.o.o..o.o.o.",
    "o..o......o..o"],
  star: [
    ".....o.....",
    "....oao....",
    "....oao....",
    "oooooaooooo",
    ".oaaaaaaao.",
    "..oakakao..",
    "..oaaaaao..",
    ".oaaoooaao.",
    ".oao...oao.",
    "oo.......oo"],
  squid: [
    "....oo....",
    "...oaao...",
    "..oaaaao..",
    ".oaaaaaao.",
    ".oaaaaaao.",
    ".okaaaakao",
    ".oaaaaaao.",
    ".obbbbbbo.",
    ".oaoaaoao.",
    ".oa.oo.ao.",
    ".o..oa..o.",
    "....o....."],
  chest: [
    "..oooooooooo..",
    ".oaaaaaaaaaao.",
    "oaaaaaaaaaaaao",
    "occcccccccccco",
    "oaaaaabbaaaaao",
    "oaaaaobboaaaao",
    "oaaaaabbaaaaao",
    "oaaaaaaaaaaaao",
    "occcccccccccco",
    ".oooooooooooo."],
  key: [
    ".ooo..........",
    "oaaao.........",
    "oabaoooooooooo",
    "oaaaoaaaaaaaao",
    ".ooo.ooooaoaoo",
    ".........o.o.."],
  // more junk and tiddlers (2026-11-04)
  hook: [
    "...oo...",
    "...oao..",
    "...oao..",
    "...oao..",
    "...oao..",
    "o..oao..",
    "oo.oao..",
    "oao.oao.",
    ".oaaaao.",
    "..oooo.."],
  seaweed: [
    "....o.....",
    "...oao.o..",
    "...oaoobo.",
    "..oao.obo.",
    "..oao.obo.",
    "..oaoobo..",
    "...oaobo..",
    "..oaoobo..",
    "..oao.obo.",
    "..ocooocc.",
    ".occcccccc"],
  stick: [
    "...oooooooo...",
    "..oaaabaaaaoo.",
    ".oaabaaaabaaao",
    "oaaaaaabaaaao.",
    ".oocooooooo..."],
  shell: [
    "....oo....",
    "..ooaaoo..",
    ".oabababo.",
    "oababababo",
    "oababababo",
    ".oabababo.",
    "..occcco..",
    "...oooo..."],
  frog: [
    "..oo....oo..",
    ".owko..okwo.",
    ".oaaaooaaao.",
    "oaaaaaaaaaao",
    "oabbbbbbbbao",
    ".oaaaaaaaao.",
    "oao.oooo.oao",
    "oo........oo"],
  // bonus items: an XP scroll, a four-leaf clover, a rod upgrade kit (a box with a rod)
  scroll: [
    ".oooooooooo.",
    "occcccccccco",
    ".oaaaaaaaao.",
    ".oabbbbbbao.",
    ".oaaaaaaaao.",
    ".oabbbbbaao.",
    ".oaaaaaaaao.",
    ".oabbbbbbao.",
    "occcccccccco",
    ".oooooooooo."],
  clover: [
    "...oo.oo...",
    "..oaaoaao..",
    "..oaaaaao..",
    "oo.oaaao.oo",
    "oaaoaaaoaao",
    "oaaaaaaaaao",
    "oaaoaaaoaao",
    "oo.oaaao.oo",
    "...oobo....",
    "....ob.....",
    "....ob....."],
  rodkit: [
    "..........oo..",
    ".........oco..",
    "........oco...",
    ".......oco....",
    "..oooooooooo..",
    ".oaaaaaaaaaao.",
    "oaaaaabbaaaaao",
    "oaaaaabbaaaaao",
    "oaaaaaaaaaaaao",
    "oooooooooooooo"],
  // the easter-egg legends
  sock: [
    "..oooooo....",
    "..obbbbo....",
    "..oaaaao....",
    "..obbbbo....",
    "..oaaaao....",
    "..oaaaao....",
    "..oaaaao....",
    "..oaaaaoooo.",
    ".oaaaaaaaaao",
    ".oaaaaaaaccco",
    ".occcaaaaccco",
    "..ooooooooo."],
  stare: [
    "....oooooooo....",
    "..ooaaaaaaaaoo.o",
    ".owwwwawwwwaaooc",
    "owwkkwwwkkwwaocc",
    "owwkkwwwkkwwaocc",
    ".owwwwawwwwaaooc",
    "..obbbbbbbbbbo.o",
    "...ooookkoooo..."],
  duck: [
    "...oooo.......",
    "..oaaaao......",
    "..oakaao......",
    "oocoaaao......",
    "occcaaao..oo..",
    ".oooaaaooooao.",
    "...oaaaaaaaaao",
    "..oaabbbbbaaao",
    "..oaaaaaaaaao.",
    "...ooooooooo.."],
  pad: [
    "..oooooooooooo..",
    ".oaaaaaaaaaaaao.",
    "oaaboaaaaaaccaao",
    "oabbboaaaacaacao",
    "oaaboaaaaaaccaao",
    "oaaaaaaaaaaaaaao",
    "oaaaooooooooaaao",
    ".oaao......oaao.",
    "..oo........oo.."],
};
// the boss fish (shown big over the pier) and the bucket by every angler
const BOSS_ROWS = [
  "..........oo................",
  ".........oaao...............",
  "........oaaaao..............",
  "....ooooaaaaaaoooooooo...oo.",
  "..ooaaaaaaaaaaaaaaaaaaoo.oao",
  ".oaaraaaaaaaaaaaaaaaaaaaooaao",
  "oawwaaaaaaaaaaaaaaaaaaaaaaao.",
  ".owbwbbbbbbbbbbbbbbbbbbbaooao",
  "..oobbbbbbbbbbbbbbbbbboo.oao",
  "....oooooooooooooooooo....oo"];
const BOSS_PAL = { o: "#05070a", a: "#22323e", b: "#5a7a8a", r: "#ff3b3b", w: "#f3efe8" };
const BUCKET_ROWS = [
  ".oooooo.",
  "oggggggo",
  ".oaaaao.",
  ".oaaaao.",
  ".oaaaao.",
  "..oooo.."];
const BUCKET_PAL = { o: "#1b1d22", g: "#a9b4c2", a: "#6a7078" };
// the thief gull: the same little gull as on the pier (facing left), two frames where only the wing moves a pixel
// (fishing-art.html flies it over the whole screen)
const GULL_FLY = [
  ["...ooo....",
   "..owwwo...",
   ".yowkwo...",
   "..owwwwo..",
   "..owwgggo.",
   "...owwgggo",
   "....owwwo.",
   ".....oyo.."],
  ["...ooo....",
   "..owwwo...",
   ".yowkwo...",
   "..owwgggo.",
   "..owwwgggo",
   "...owwwwo.",
   "....owwwo.",
   ".....oyo.."]];
const GULL_FLY_PAL = { o: "#1b1d22", w: "#ffffff", g: "#a9b4c2", k: "#14161a", y: "#f08a3c" };
const CROWN = ["..y.y.y.", "..yyyyy."];  // drawn over one-of-a-kind fish
const BASE = { o: "#1b1d22", k: "#14161a", w: "#ffffff" };
const RARITY = { white: "#e8e8e8", lightblue: "#8fd0ff", blue: "#4f7bff", purple: "#7b3cff", pink: "#ff4fd8", red: "#ff3b3b",
  gold: "#f0c030" };
const TIERS = Object.keys(RARITY);

const WINTER_FISH_SPRITES = {"frost_minnow":{"rows":["...aaaa....","..bbbb.....","cbbbbbbb.d.","eeeeeeee.dd","..eeee....."],"pal":{"a":"#f3f5ef","b":"#a6c5cc","c":"#15191d","d":"#6e9aaf","e":"#e2f5ef"}},"scarf_sprat":{"rows":["..abaa.....","caabaaaa.b.","dddbdddd.bb","..dbbbb...."],"pal":{"a":"#a0abb7","b":"#d84c45","c":"#15191d","d":"#d6e0e5"}},"snowball_fry":{"rows":["..abbbb......",".............",".cccccccc....","decccccccc...","cccccccccc.a.","ccffffffcc.aa","cffffffffc.a.",".ffffffff....",".............","..a.a.a......"],"pal":{"a":"#8dbaca","b":"#f3f5ef","c":"#d8e9ed","d":"#15191d","e":"#faf7e9","f":"#f5fbfb"}},"candy_cane_perch":{"rows":[".....aa.......",".....bb.......","..bbbabbab..a.",".bcdbabbabb.aa","bbbbbabbabbbaa",".bbbbabbabb.aa","..bbbbbbbb...a",".....aa......."],"pal":{"a":"#cf493e","b":"#f6e8cd","c":"#faf7e9","d":"#15191d"}},"gingerbread_guppy":{"rows":[".....aa.......",".....bb.......","..bbbabbba..a.",".bcdbbbabbb.aa","bbbbbbbbbbbbaa",".eeeeeaeeee.aa","..eeeeeeee...a",".....aa......."],"pal":{"a":"#f0dfc0","b":"#af753b","c":"#faf7e9","d":"#15191d","e":"#dcaf70"}},"holly_roach":{"rows":["......aaa.....",".....aab......",".....cc.......","..cccccccc..a.",".cdeccccccc.aa","ccccccccccccaa",".ffffffffff.aa","..ffffffff...a",".....aa......."],"pal":{"a":"#387341","b":"#c84d43","c":"#9eb7a2","d":"#faf7e9","e":"#15191d","f":"#d5ddc0"}},"tinsel_trout":{"rows":[".....aa.......",".....bb.......","..bbcbbcbbc.a.",".bdebbbbbbb.aa","bbbbbbbbbbbbaa",".cccccccccc.aa","..cccccccc...a",".....aa......."],"pal":{"a":"#b6dce5","b":"#4878b4","c":"#a3c6d6","d":"#faf7e9","e":"#15191d"}},"lantern_bream":{"rows":["....a......","...ba......","..bbbb.....",".bbbbbb....","cdbbbbbb...","bbbaaabb.aa","eeeafaee.aa",".eeaaaee...","..eeeee....","...eae.....","....a......"],"pal":{"a":"#d6a649","b":"#647d91","c":"#faf7e9","d":"#15191d","e":"#a5bac4","f":"#f5de9c"}},"pinecone_carp":{"rows":[".....aa.......",".....bb.......","..bbcbbcbbc.a.",".bdebcbbcbb.aa","bbbbcbbcbbcbaa",".cccccccccc.aa","..cccccccc...a",".....aa......."],"pal":{"a":"#45683c","b":"#7b5938","c":"#b5915a","d":"#faf7e9","e":"#15191d"}},"aurora_eel":{"rows":[".abccddccddccddcc.....","bbbbbbbbbbbbbbbbbbb.d.","ccccccccccccccccccc.dd","..ccccccccccccccc....."],"pal":{"a":"#15191d","b":"#366f74","c":"#6aab9a","d":"#a477ba"}},"snowglobe_puffer":{"rows":["..a.a.a......",".............",".bbbbbbcb....","decbbbbbbb...","bbbfffbbbb.a.","bbcfffccbb.aa","bccfffcccb.a.",".cccccccc....",".............","..a.a.a......"],"pal":{"a":"#e5f1ee","b":"#6b9eb7","c":"#c7e4ea","d":"#15191d","e":"#faf7e9","f":"#377b58"}},"sugarplum_betta":{"rows":[".....aa.....aa.",".....bb.....aac","..bbbbbbbb..aac",".bdebbbbbbb.aac","bbbbbbbbbbbbaac",".cccccccccc.aac","..cccccccc..aac",".....aa.....aa."],"pal":{"a":"#d16caa","b":"#9760ab","c":"#c99bbe","d":"#faf7e9","e":"#15191d"}},"nutcracker_pike":{"rows":["...aba................","...aaa................","......................",".cdddddbdddbdddbd.....","dddddddbdddbdddbddd.b.","eeeeeeebeeebeeebeee.bb","..eeeeeeeeeeeeeee....."],"pal":{"a":"#33313a","b":"#d4a543","c":"#15191d","d":"#b44235","e":"#dcba7b"}},"poinsettia_lionfish":{"rows":["...a.......","....a......","...ba......","..bbbb.b...",".bbbbbb....","cdbbbbbb...","bbbbbbbb.aa","eeeeeeae.aa",".eeeeeee...","..eeeee....","...eae.....","....a......"],"pal":{"a":"#51783c","b":"#b93e37","c":"#faf7e9","d":"#15191d","e":"#efc5a5"}},"carol_koi":{"rows":[".....aa.......",".....bb.......","..bbbbabbb..a.",".bcdbbabbab.aa","bbbbbaabbbbbaa",".eeeeeeeeee.aa","..eeeeeeee...a",".....aa......."],"pal":{"a":"#be493c","b":"#e3ddbd","c":"#faf7e9","d":"#15191d","e":"#f2e8cc"}},"blizzard_sturgeon":{"rows":["...a..a..a..a..a......",".bcdccdccdccdccdc.....","ccccccccccccccccccc.d.","aaaaaaaaaaaaaaaaaaa.dd","..aaaaaaaaaaaaaaa....."],"pal":{"a":"#d9e8e5","b":"#15191d","c":"#8cabb7","d":"#c6dfeb"}},"krampus_anglerfish":{"rows":[".....aaa.....",".......a.....","..b....c.....","..b.b.bb.....",".............",".aaaaaaaa....","deaaaaaaaa...","aaaaaaaaaa.b.","aaffffffaa.bb","affffffffa.b.",".ffffffff....",".............","..b.b.b......"],"pal":{"a":"#653a43","b":"#ce4940","c":"#f3bc61","d":"#15191d","e":"#faf7e9","f":"#b35a55"}},"midnight_marlin":{"rows":["...........a..............","..........a...............",".....bccccccccccccccc.....","cccccccccccccccdccccccc.d.","....aaaaaaaaaaaaaaaaaaa.dd","......aaaaaaaaaaaaaaa....."],"pal":{"a":"#829fc2","b":"#15191d","c":"#354c7e","d":"#dcca88"}},"santa_fin":{"rows":["......a.......","...bbbb.......","...bbbb.......","..aaaaaa......",".....bb.......","..bbbbbbbb..c.",".bdebbbbbbb.cc","bbbbbbbbbbbbcc",".aaaaaaaaaa.cc","..aaaaaaaa...c","..aa.cc......."],"pal":{"a":"#eedfc3","b":"#be4438","c":"#f2c65c","d":"#faf7e9","e":"#15191d"}},"yule_leviathan":{"rows":["....a...a...a...a.....","....bb..bb..bb..bb....","....bb..bb..bb..bb....",".cbbbbbbbbbbbbbbb.....","bbbbbdbbbdbbbdbbbdb.d.","aaaaaaaaaaaaaaaaaaa.dd","..aaaaaaaaaaaaaaa....."],"pal":{"a":"#8eaf64","b":"#3f7548","c":"#15191d","d":"#d2ad43"}},"polaris_crownfish":{"rows":[".......a......","....b.b.b.....","....cccccc....",".....bb.......",".....cc.......","..cccccccc..b.",".cdeccccccc.bb","ccccccccccccbb",".aaaaaaaaaa.bb","..aaaaaaaa...b",".....bb......."],"pal":{"a":"#f4eac6","b":"#7ba8cb","c":"#dbc98b","d":"#faf7e9","e":"#15191d"}},"ghost_of_fishmas":{"rows":[".....aa.......",".....bb......c","..bbbbbbbb..c.",".bdebbbbbbb.ac","bbbbbbbbbbbbca",".cccccccccc.ac","..ccccaccc..ca",".....aa.......",".......a......"],"pal":{"a":"#739e97","b":"#548b8b","c":"#a8d7ce","d":"#faf7e9","e":"#15191d"}},"new_year_dragon":{"rows":["....a...................",".....a.a................",".....a..................",".....a....a..a..a.......","...bccccccccccccccc.....","..ccccccccccccccccccc.a.","aaddddddddddddddddddd.aa","....ddddddddddddddd....."],"pal":{"a":"#e4c867","b":"#15191d","c":"#b84538","d":"#e3a65c"}}};
WINTER_FISH_SPRITES.lang_vains_kettle = {"rows":[".......kkkkkkk......","......kc.....ck.....","......kc.....ck.....","......kc..kk.ck.....","......kc..cc.ck.....",".......ccccccc......","......cwwwwwwcc.....","..cc..caaaaaaac.....",".cwwc.cawaaaaaac....","..cawcaaawaaaaac....","...caaaawaaaaaac....","....caaaawaaaaac....",".....cbbbbbbbbc.....","......cccccccc......"],"pal":{"k":"#303238","c":"#727c80","a":"#b3bdbe","w":"#e2e8e4","b":"#929d9e"}};
WINTER_FISH_SPRITES.christmas_present = {rows:["...aa.aa...","..abbaaba..","...aaaaa...",".ccccacccc.",".ccccacccc.",".aaaaaaaaa.",".ddddadddd.",".ddddadddd.",".ddddadddd.",".ddddadddd."],pal:{a:"#ffe1a0",b:"#f5f0d7",c:"#cf536d",d:"#a94668"}};
// Approved compact stream-meme sprites, drawn at native pixel resolution.
WINTER_FISH_SPRITES.germany_20k = {"pal": {"y": "#efc539", "s": "#a7a5a0", "k": "#25282d", "r": "#c94d3d", "g": "#d99d32"}, "rows": [".gggggggggggggggg.", ".gyyyyyyyyyyyyyyg.", ".gykkkykkkykykyyg.", ".gyyykykykykkyyyg.", ".gykkkykykykyyyyg.", ".gykyyykykykkyyyg.", ".gykkkykkkykykyyg.", ".gyyyyyyyyyyyyyyg.", ".gggggggggggggggg.", "........ss........", "........ss........", "........sskkkkkkk.", "........sskkkkkkk.", "........ssrrrrrrr.", "........ssrrrrrrr.", "........ssyyyyyyy.", "........ssyyyyyyy."]};
WINTER_FISH_SPRITES.russian_ushanka = {"pal": {"a": "#416ba3", "b": "#30517d", "c": "#e5d7b6", "w": "#ece9dd", "r": "#bf5047"}, "rows": ["....aaaaaaaaa....", "..aaaaaaaaaaaaa..", "..aaaaaaaaaaaaa..", "..aaaawwwwwaaaa..", ".bbbaabbbbbaabbb.", ".bbbaarrrrraabbb.", ".bbbaaaaaaaaabbb.", ".bbbaaaaaaaaabbb.", ".ccc.........ccc.", ".ccc.........ccc.", ".ccc.........ccc.", "cccc.........cccc", "ccc...........ccc"]};
WINTER_FISH_SPRITES.fish_thief_cat = {"pal": {"a": "#d58b39", "b": "#b3692e", "c": "#efdbb0", "s": "#9eacb5", "k": "#20262c"}, "rows": ["....................cc.", "....................cc.", ".....................aa", ".....aa...aa.........aa", ".....aa...aa.........aa", ".....aaaaaaaa........aa", ".....aakaaaaa......aaaa", ".....aaaaabbaaaaaaaaaa.", "ssssssssaaaaaaaaaaaa...", "..ssssksaaaaaaaaaaa....", "ssssssssa..aaaaaaaa....", "......aaa......aaa.....", "......ccc......ccc....."]};
WINTER_FISH_SPRITES.one_more_cast = {"pal": {"a": "#809250", "b": "#bac088", "k": "#20262c", "h": "#4977af", "c": "#ece0bf", "t": "#967040"}, "rows": [".......hhhh............", "......hhhhhhh..........", "....cchhhhhhh..........", "....cchhhhhhhh.........", "......ccccccccc........", "...aaaaaaaaaaa.....c...", "aaaaaaaaaaaaaaaa...c...", "aaaaaaaaaaaakkaa.......", "aaaaaaaaaaaaaaaa..cttc.", "aaaaabbbbbbbbbaa..ccccc", "aaaaabbbbbbbbbaa..ccccc", "....bbbbbbbbb.....cccc.", "......aaa..............", "......................."]};
WINTER_FISH_SPRITES.no_clue_map = {"pal": {"a": "#e4d6ab", "b": "#bfaa77", "g": "#82985b", "r": "#c45142", "w": "#f1e7ca"}, "rows": ["........rrrr.......", "......wrrrrrr......", "aaaaabwrrwwrraaaaaa", "aaaaabwrrwwrraaaaaa", "aaaaabwrrrrrraaaaaa", "agggabwwrrrrbaaaaaa", "agggabwwwrrwbagggga", "aggggbwwwrrwbagggga", "aaaggbwwwwwwbagggga", "aaaaabwwwwwwbaaaaaa", "aaaaabwwwwwwbaaaaaa", "aaaaabwwwwwwbaaaaaa", "aaaaaa......baaaaaa", "..................."]};
WINTER_FISH_SPRITES.trust_me_art = {"pal": {"a": "#e7d8b5", "b": "#a47543", "c": "#654c32", "f": "#487fae", "k": "#35313e", "r": "#bd5145"}, "rows": ["........bb...kk....", "........bb...kk....", "........bb..kkkkk..", "..aaaaaaaaaakkkkk..", "..arraaaaaakkkkkkk.", "..aaaaaaaaaaaaaa...", "..aaaaffffaaafaa...", "..aaffaaaaffafaa...", "..aafafaaaafffaa...", "..aaffaaaaffafaa...", "..aaaaffffaaafaa...", "..aaaaaaaaaaaaaa...", "..aaaaaaaaaaaaaa...", ".bbbbbbbbbbbbbbbb..", ".bbbbbbbbbbbbbbbb..", "...bb..cccc..bb....", "...bb........bb....", "...bb........bb...."]};
WINTER_FISH_SPRITES.teecults_tea = {"pal": {"a": "#e9bd37", "b": "#c68c2f", "c": "#efe2bf", "t": "#9d5c2c", "r": "#bd4d43"}, "rows": [".....c...c.......", ".....c..c........", "....c...c........", ".................", ".................", "..aaaaaaaaaa.....", ".aattttttttaa....", ".aattttttttaaaaa.", ".aaaaaaaaaaaa..aa", ".aaaaaaaaaaaa..aa", ".aaaarrarraaa..aa", ".aaaarrarraaa..aa", ".aaaaarrraaaaaaa.", ".aaaaaaraaaaa....", "..aaaaaaaaaa.....", "..aaaaaaaaaa.....", "...bbbbbbbb......"]};
// OBS uses a local catalog. Public albums only receive art for discovered catches.
const fishArt = (f) => f.legendSprite || window.LEGEND_ART?.[f.id] || WINTER_FISH_SPRITES[f.id];
const fishPal = (f) => ({ ...BASE, a: f.colors[0], b: f.colors[1], c: f.colors[2], ...(fishArt(f)?.pal || {}), ...(f.collection === "stream_secret" ? f.pal : {}) });
const width = (rows) => Math.max(...rows.map((r) => r.length));
// Rarity is independent of payout. The ID map also supports historical events without a rarity field.
const CANONICAL_FISH_RARITY = {"boot":"white","can":"white","hook":"white","bottle":"white","seaweed":"white","driftwood":"white","minnow":"white","tadpole":"white","shell":"white","roach":"lightblue","gudgeon":"lightblue","perch":"lightblue","bleak":"lightblue","rudd":"lightblue","ruffe":"lightblue","frog":"lightblue","crucian":"lightblue","smelt":"lightblue","herring":"lightblue","sardine":"lightblue","carp":"blue","bream":"blue","tench":"blue","crab":"blue","trout":"blue","pike":"blue","zander":"blue","eel":"purple","catfish":"purple","starfish":"purple","salmon":"purple","puffer":"purple","squid":"purple","stingray":"purple","message":"pink","sturgeon":"pink","lionfish":"pink","koi":"pink","swordfish":"pink","rainbowkoi":"pink","chest":"pink","goldfish":"red","goldkey":"red","crystal":"red","moonray":"red","xpscroll":"purple","clover":"purple","rodkit":"red","barnaby":"gold","pearl":"gold","pierking":"gold","sock":"gold","stare":"gold","duck":"gold","pad":"gold","frost_minnow":"white","scarf_sprat":"white","snowball_fry":"white","candy_cane_perch":"lightblue","gingerbread_guppy":"lightblue","holly_roach":"lightblue","tinsel_trout":"blue","lantern_bream":"blue","pinecone_carp":"blue","aurora_eel":"purple","snowglobe_puffer":"purple","sugarplum_betta":"purple","nutcracker_pike":"pink","poinsettia_lionfish":"pink","carol_koi":"pink","blizzard_sturgeon":"red","krampus_anglerfish":"red","midnight_marlin":"red","santa_fin":"gold","yule_leviathan":"gold","polaris_crownfish":"gold","ghost_of_fishmas":"gold","new_year_dragon":"gold","lang_vains_kettle":"gold","christmas_present":"purple"};
Object.assign(CANONICAL_FISH_RARITY, {"germany_20k": "gold", "russian_ushanka": "gold", "fish_thief_cat": "gold", "one_more_cast": "gold", "no_clue_map": "gold", "trust_me_art": "gold", "teecults_tea": "gold"});
const tierOf = (f) => {
  if (f.tier === "unique") return "gold";
  if ((f.tier || "").startsWith("bonus:")) return f.tier.slice(6);
  const rarity = f.rarity || (window.FISH || []).find(x => x.id === f.id)?.rarity || CANONICAL_FISH_RARITY[f.id];
  return Object.hasOwn(RARITY, rarity) ? rarity : "white";
};
const BIG = new Set(["red", "gold"]);  // these get the big alert in the middle of the stream
const isShimmer = (fish) => fish?.variant === "shimmer";
const bigCatchAlert = (fish) => BIG.has(tierOf(fish)) || (isShimmer(fish) && tierOf(fish) === "pink");
const catchName = (fish) => (isShimmer(fish) ? "✦ Shimmer · " : "") + fish.name;
// how long one catch plays, ms: the cast, the strip, then the result stays. With 2+ more catches waiting a plain
// one goes fast, so the screen keeps up with the chat; red and gold always get their full show.
// fishing.html (the pier), fishing-art.html (the alerts) and duel.html (full-screen duels) all use this, so they stay in step.
// a fishing duel (duel.html): the preview with both sides and the odds ("cast"), six slot reels stopping one by one
// 2.2 s apart, bait re-spins ("spin"), then the result, UPSET and red fish ("hold")
const DUEL_SPIN = 12200, DUEL_BAIT_SPIN = 3500;
function duelTimes(e) {
  const bait = (e.bait || []).some(Boolean), red = (e.fish || []).flat().some((f) => BIG.has(tierOf(f)));
  return { cast: e.sides ? 4000 : 0, spin: DUEL_SPIN + (bait ? DUEL_BAIT_SPIN : 0), hold: 6000 + (red ? 3000 : 0) };
}
const GIFT_WHEEL_MS = 8500;
const CATCH_ALERT_HOLD = { gold: 15000, red: 10000, pink: 7000 };
function giftRewardHold(e) { const tier=tierOf(e.gift_reward);return tier==='gold'?CATCH_ALERT_HOLD.gold:tier==='red'?CATCH_ALERT_HOLD.red:bigCatchAlert(e.gift_reward)?CATCH_ALERT_HOLD.pink:4300; }
function secretAlertHold(secret) {
  if(secret?.quiz)return secret.quiz_hold;
  const base=({secret:13000,hidden:15000,deep:17000})[secret?.secret_level]||13000;
  const music=Number(secret?.secret_audio_ms);
  return Math.max(base,Number.isFinite(music)&&music>0?Math.min(music,30000)+5000:0);
}
// Shared by the pond, fullscreen alerts and duels. Even an invisible
// event must take its slot in all three timelines.
const isFishingRoll = (e) => ["catch", "fishduel", "secret_catch", "secret_test"].includes(e.type);

async function fetchFishingFeed(url, cursor) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetch(url + "&since=" + (cursor ?? "init"),
      { cache: "no-store", signal: controller.signal });
    if (!response.ok) throw new Error("Fishing feed unavailable");
    const data = await response.json();
    // Translate the server's wall clock once. Monotonic time survives a local clock adjustment.
    const now = performance.now();
    for (const e of data.events) if (e.timeline) {
      e._start = now + (e.timeline.start - data.now) * 1000;
    }
    return data;
  } finally { clearTimeout(timer); }
}

function reportRoll(e) {
  if(!e.reaction||!e.timeline||rollDone(e))return;
  fetch("http://127.0.0.1:8778/fish/do?do=roll_visible&arg="+encodeURIComponent(e.id),
    {cache:"no-store"}).catch(()=>{});
}
const rollAge = e => e._start == null ? 0 : performance.now()-e._start;
const rollWait = (e, offset, fallback=offset) => {
  const ms = e._start == null ? fallback : offset-rollAge(e);
  return ms > 0 ? new Promise(resolve => setTimeout(resolve,ms)) : Promise.resolve();
};
const rollDone = e => e.timeline && rollAge(e) >= e.timeline.cast+e.timeline.spin+e.timeline.hold+300;
const alertLeft = (e, duration) => e.timeline ? Math.max(0, Math.min(duration,
  e.timeline.cast+e.timeline.spin+e.timeline.hold+100-rollAge(e))) : duration;
const outputs = new WeakMap();
function gameOutput(ac) {
  if (!ac.createDynamicsCompressor) return ac.destination;
  if (!outputs.has(ac)) {
    const limiter=ac.createDynamicsCompressor();
    limiter.threshold.value=-16; limiter.knee.value=6; limiter.ratio.value=8;
    limiter.attack.value=.004; limiter.release.value=.18;
    limiter.connect(ac.destination); outputs.set(ac,limiter);
  }
  return outputs.get(ac);
}

function playTimes(e, waiting) {
  if(e.timeline){
    const t=e.timeline;
    // Keep the shared end time. Only borrow 300 ms from the fast, ordinary reel.
    if(t.cast===400 && t.spin===1800 && t.hold===800 && !e.stolen && !e.reaction)
      return {...t,spin:1500,hold:1100};
    return t;
  }
  if(e.secret)return {cast:900,spin:3500,hold:secretAlertHold(e.secret)};
  if(e.gift && e.gift_reward)return {cast:900,spin:3500,hold:GIFT_WHEEL_MS+giftRewardHold(e)+300};
  return e.type === "fishduel" ? duelTimes(e) : catchTimes(e.fish, waiting);
}
function catchTimes(fish, waiting) {
  const tier = tierOf(fish);
  if (tier === "gold") return { cast: 900, spin: 3500, hold: CATCH_ALERT_HOLD.gold };
  if (tier === "red") return { cast: 900, spin: 3500, hold: CATCH_ALERT_HOLD.red };
  if (isShimmer(fish)) return { cast: 900, spin: 3500, hold: tier === "pink" ? 7000 : 4300 };
  return waiting >= 2 ? { cast: 400, spin: 1500, hold: 1100 } : { cast: 900, spin: 3500, hold: 1800 };
}
const priceColor = (f) => f.collection === "stream_secret" ? (f.secret_color || "#55d6a0") : RARITY[tierOf(f)];
// "2–5", "300", and for gold "500–?" (nobody knows how much the dearest one is worth)
function tierRange(tier) {
  const p = (window.FISH || []).filter((f) => tierOf(f) === tier).map((f) => f.price);
  if (!p.length) return "";
  const lo = Math.min(...p), hi = Math.max(...p);
  return tier === "gold" ? `${lo}–?` : lo === hi ? `${lo}` : `${lo}–${hi}`;
}
// a tier's fish silhouette: one color with a darker outline, a "?" goes on top in the page
function silhouette(tier, scale) {
  const c = RARITY[tier];
  const dark = "#" + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * 0.45).toString(16).padStart(2, "0")).join("");
  return spriteCanvas(SHAPES.fish, { o: dark, k: c, w: c, a: c, b: c, c: c }, scale);
}

function drawRows(ctx, rows, pal, x, y, flip = false, scale = 1) {
  const w = width(rows);
  rows.forEach((r, j) => {
    for (let i = 0; i < r.length; i++) {
      const col = pal[r[i]];
      if (!col) continue;
      ctx.fillStyle = col;
      ctx.fillRect((x + (flip ? w - 1 - i : i)) * scale, (y + j) * scale, scale, scale);
    }
  });
}
function spriteCanvas(rows, pal, scale) {
  const c = document.createElement("canvas");
  c.className = "px";
  c.style.imageRendering = "pixelated";
  c.width = width(rows) * scale;
  c.height = rows.length * scale;
  drawRows(c.getContext("2d"), rows, pal, 0, 0, false, scale);
  return c;
}
// ---- anglers: 16x24, facing right (the pier mirrors the left side) ----
// The free one is built from parts: the body (s skin, h hair, k eyes, m mouth, c coat, d its shade, z belt,
// p pants, b boots), then a hat; every chatter gets a look from their login. Bought skins (casino.py
// ANGLER_SKINS, !skin) are whole sprites of the same size, the hand that holds the rod at (13, 13).
const BODY = [
  "................",
  "................",
  "................",
  ".....hhhhhh.....",
  "....hhhhhhhh....",
  "....hsssssss....",
  "....hssksssk....",
  "....hsssssss....",
  "....hssssssss...",
  ".....sssssms....",
  "......ssss......",
  ".....cccccc.....",
  "....cccccccc....",
  "...dccccccccss..",
  "...dcccccccsss..",
  "...dcccccccc....",
  "....cccccccc....",
  "....zzzzzzzz....",
  "....pppppppp....",
  "....ppp..ppp....",
  "....ppp..ppp....",
  "....bbb..bbb....",
  "...bbbb..bbbb...",
  "................"];
const HATS = {
  hardhat: ["", "......yyyy......", ".....yyyyyy.....", "....yyyyyyyy....", "...yyyyyyyyyyy.."],
  cap: ["", "", ".....aaaaaa.....", "....aaaaaaaa....", "....aaaaaaaaaaa."],
  beanie: ["", ".......w........", ".....aaaaaa.....", "....aaaaaaaa....", "....wwwwwwww...."],
  bucket: ["", "", ".....aaaaaa.....", ".....aaaaaa.....", "...aaaaaaaaaa..."],
  none: [],
};
const SKIN_TONES = ["#f1c27d", "#ffdbac", "#e0ac69", "#c68642", "#8d5524"];
const HAIRS = ["#3a2a1a", "#7a4a24", "#d8b060", "#1b1d22", "#b84a2a", "#9aa3ad"];
const HAT_KINDS = ["hardhat", "cap", "beanie", "bucket", "none"];
const COATS = ["#f5c542", "#e8553d", "#3d8fe8", "#4fbf6a", "#b06bd6", "#f08a3c", "#e86ab0", "#5fd3d3"];
const shade = (hex) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.72).toString(16).padStart(2, "0")).join("");
const hashOf = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
function lookOf(login) {  // the same login always gets the same look
  let h = hashOf(login);
  const pick = (arr) => { const v = arr[h % arr.length]; h = Math.floor(h / arr.length) + 13; return v; };
  return { coat: pick(COATS), skin: pick(SKIN_TONES), hair: pick(HAIRS), hat: pick(HAT_KINDS), hatColor: pick(COATS) };
}
const SKIN_SPRITES = {
  cat: {
    rows: [
      "................",
      "................",
      "................",
      "....o......o....",
      "...oao....oao...",
      "...oaaoooooaao..",
      "...oaaaaaaaaao..",
      "...oaaawaaawao..",
      "...oaaakaaakao..",
      "...oaaaapaaaao..",
      "....oaaawwaao...",
      ".....oaaaaao....",
      "....oaaaaaaao...",
      "...oaaabbbaaaa..",
      "...oaaabbbaaaa..",
      "...oaaabbbaao...",
      "....oaaaaaao....",
      "....oaaaaaao..o.",
      "....oaao.oaaooao",
      "....oaao.oao.oa.",
      "....oaao.oao....",
      "...oaaao.oaao...",
      "...ooooo.oooo...",
      "................"],
    pal: { o: "#3a2a1a", a: "#f08a3c", b: "#ffd8b0", w: "#ffffff", k: "#14161a", p: "#ff8fa0" },
  },
  donutdad: {  // a bald yellow dad in a white shirt
    rows: [
      "................",
      "................",
      "......k.k.......",
      ".....ssssss.....",
      "....ssssssss....",
      "....sssswwsww...",
      "....ssssswkswk..",
      "....sssssssssss.",
      "....ssssssssss..",
      "....sbbbbbbbs...",
      "....bbbmmmbb....",
      ".....bbbbbb.....",
      "....wwwwwwww....",
      "...wwwwwwwwwss..",
      "...wwwwwwwwsss..",
      "...wwwwwwwww....",
      "....wwwwwwww....",
      "....pppppppp....",
      "....pppppppp....",
      "....ppp..ppp....",
      "....ppp..ppp....",
      "....ppp..ppp....",
      "...kkkk..kkkk...",
      "................"],
    pal: { s: "#ffd90f", b: "#c8a878", w: "#ffffff", k: "#14161a", m: "#8a3a3a", p: "#4a7ad8" },
  },
  darklord: {  // a black helmet, a cape and the blinking chest panel
    rows: [
      "................",
      "................",
      ".....oooooo.....",
      "....ohkkkkko....",
      "...ohhkkkkkko...",
      "...okkgkkgkko...",
      "...okkkkkkkko...",
      "...okkkmmkkko...",
      "..okkkkmmkkkko..",
      "..okkkkkkkkkko..",
      "...oooooooooo...",
      "..cckkkkkkkkcc..",
      ".cckkkkkkkkkkcc.",
      ".ckkkrvbkkkkkss.",
      ".ckkkkkkkkkkkss.",
      ".ckkkkzzzzkkkc..",
      ".cckkkkkkkkkkc..",
      ".cc.kkkkkkkk.c..",
      "....kkk..kkk....",
      "....kkk..kkk....",
      "....kkk..kkk....",
      "...kkkk..kkkk...",
      "...kkkk..kkkk...",
      "................"],
    pal: { o: "#000000", k: "#1b1d22", h: "#4a5060", g: "#3a3f48", m: "#5a6068", c: "#2a1a24", r: "#e8402a",
      v: "#4fbf6a", b: "#3d8fe8", z: "#a9b4c2", s: "#3a3f48" },
  },
};
SKIN_SPRITES.skeleton = {  // bones, dark eye holes, a grin
  rows: [
    "................",
    "................",
    "................",
    ".....owwwwo.....",
    "....owwwwwwo....",
    "....owkkwkkwo...",
    "....owkkwkkwo...",
    "....owwwkwwwo...",
    ".....wkwkwkw....",
    "......owwwo.....",
    ".......ww.......",
    ".....wwwwww.....",
    "....w.wwww.w....",
    "...w..wwww..ww..",
    "...w.wwwwww.ww..",
    "...w..wwww......",
    "......wwww......",
    ".....ww..ww.....",
    ".....ww..ww.....",
    ".....w....w.....",
    ".....w....w.....",
    ".....w....w.....",
    "....ww....ww....",
    "................"],
  pal: { o: "#8a8f99", w: "#f3efe8", k: "#14161a" },
};
SKIN_SPRITES.seagull = {  // a big upright gull, wing for an arm, orange beak and legs
  rows: [
    "................",
    "................",
    "................",
    "......oooo......",
    ".....owwwwo.....",
    "....owwwwwwo....",
    "....owwwkwwoyy..",
    "....owwwwwwoyyy.",
    "....owwwwwwo....",
    ".....owwwwo.....",
    "....owwwwwwo....",
    "...ogwwwwwwwo...",
    "...oggwwwwwwyy..",
    "...ogggwwwwwyy..",
    "...ogggwwwwwwo..",
    "....oggwwwwwo...",
    ".....owwwwwo....",
    "......owwwo.....",
    "......y...y.....",
    "......y...y.....",
    "......y...y.....",
    "......y...y.....",
    ".....yy..yy.....",
    "................"],
  pal: { o: "#2a2f38", w: "#ffffff", g: "#a9b4c2", k: "#14161a", y: "#f08a3c" },
};
SKIN_SPRITES.fishman = {  // a fish on legs, a fin for a hand
  rows: [
    "................",
    "................",
    "......oooo......",
    ".....oaaaao.....",
    "....oaaaaaao....",
    "...oaaaaaaaao...",
    "...oaawkaaaao...",
    "...oaakkaaaao...",
    "...oaaaaaaaao...",
    "...okkkaaaaao...",
    "...oaaaaaaaaocc.",
    "...obbbbbbbbocc.",
    "...oaaaaaaaao...",
    "...obbbbbbbbo...",
    "....oaaaaaao....",
    ".....oaaaao.....",
    "......oaao......",
    ".....occcco.....",
    "....oc.oo.co....",
    "......p..p......",
    "......p..p......",
    "......p..p......",
    ".....pp..pp.....",
    "................"],
  pal: { o: "#1b2a3a", a: "#3d8fe8", b: "#8fd0ff", c: "#f08a3c", w: "#ffffff", k: "#14161a", p: "#f08a3c" },
};
SKIN_SPRITES.detective = {  // a boy detective: spiky hair, big round glasses, blue blazer, red bow tie, shorts
  rows: [
    "................",
    ".......h........",
    "......hh........",
    ".....hhhhhh.....",
    "....hhhhhhhh....",
    "...hhhhhhhhhh...",
    "...hhshhshhsh...",
    "...hgggsgggsh...",
    "...hgwkgwkgs....",
    "...hgggsgggs....",
    "....ssssmsss....",
    ".....sssss......",
    "....cwwwwwc.....",
    "...ccrrqrrccss..",
    "...ccrwwwrccss..",
    "...cccwwwccc....",
    "....cccwcccc....",
    "....pppppppp....",
    "....ppp..ppp....",
    "....sss..sss....",
    "....www..www....",
    "....www..www....",
    "...bbbb..bbbb...",
    "................"],
  pal: { h: "#2a2a34", s: "#ffdbac", g: "#4a5262", w: "#ffffff", k: "#14161a", m: "#a0504a",
    c: "#2f5fb8", r: "#e8302a", q: "#9a1a18", p: "#5a6070", b: "#6a3a22" },
};
// rods (casino.py RODS, !rod buy): body, handle and a glint, the same on the pier, the duel and the shop
const ROD_LOOK = {
  stick: { b: "#6a4422", h: "#4a2e14" },
  bamboo: { b: "#d8c070", h: "#7a5a22", n: "#8a7a3a" },  // n: bamboo knots
  fiberglass: { b: "#5fd3ff", h: "#ffffff" },
  carbon: { b: "#2a2d36", h: "#e8553d", n: "#6a7080" },
  golden: { b: "#f5c542", h: "#b8862a", n: "#fff3a0" },
};
const rodLook = (id) => ROD_LOOK[id] || ROD_LOOK.stick;
function iceRodIcon(id, scale) {
  const look = rodLook(id);
  return spriteCanvas(["........bbb.", "....bbbn..l.", "hhbb......l.", ".hr.......o.", "..r.......w."],
    {b:look.b, n:look.n || look.b, h:look.h, r:"#a9b4c2", l:"#dfe6ee", o:"#e8553d", w:"#ffffff"}, scale);
}
// a 12x12 rod icon: the rod from the handle (bottom left) to the tip, a reel, the line and the bobber
const ROD_ICON = [
  "...........b",
  "..........nl",
  ".........b.l",
  "........b..l",
  ".......n...l",
  "......b....l",
  ".....b.....o",
  "....n......w",
  "...brr......",
  "..h.rr......",
  ".h..........",
  "h..........."];
function rodIcon(id, scale) {
  const L = rodLook(id);
  return spriteCanvas(ROD_ICON, { b: L.b, n: L.n || L.b, h: L.h, r: "#a9b4c2", l: "#dfe6ee", o: "#e8553d", w: "#ffffff" }, scale);
}
// ---- the angler in 3 parts (casino.py ANGLER_PARTS, !head / !torso / !legs): head = sprite rows 0-10,
// torso = 11-17 (the hand that holds the rod at (13, 13)), legs = 18-23. "angler" in a slot = the free part in the
// viewer's own colors; the old whole skins are cut into parts; NEW_PARTS are drawn for one slot only. ----
const PART_ROWS = { head: [0, 11], torso: [11, 18], legs: [18, 24] };
const SKIN = "#ffdbac";
const NEW_PARTS = {
  head: {
    robot: { rows: ["................", ".......a........", ".......o........", "....oooooooo....", "....obbbbbbo....", "....obebbebo....",
      "....obbbbbbo....", "....obrrrrbo....", "....obbbbbbo....", "....oooooooo....", "......oooo......"],
      pal: { o: "#2a2f38", b: "#a9b4c2", a: "#e8553d", e: "#5fd3ff", r: "#3a3f48" } },
    alien: { rows: ["................", "...o........o...", "....o......o....", "....oaaaaaao....", "...oaaaaaaaao...", "...okkaaaakko...",
      "...okkaaaakko...", "...oaaaaaaaao...", "....oaaaaaao....", ".....oaaaao.....", "......oaao......"],
      pal: { a: "#7fd18b", k: "#14161a", o: "#2a5a2a" } },
    pumpkin: { rows: [".......gg.......", "......g.........", "....oooooooo....", "...oaaaaaaaao...", "..oaakaaaakaao..", "..oaakkaakkaao..",
      "..oaaaaaaaaaao..", "..oakakakakaao..", "...oaakakakao...", "....oooooooo....", "......ssss......"],
      pal: { a: "#f08a3c", k: "#3a1a0a", o: "#a04a1a", g: "#4fbf6a", s: SKIN } },
    frog: { rows: ["................", "................", "...ooo....ooo...", "..owkwo..owkwo..", "..oaaaooooaaao..", "..oaaaaaaaaaao..",
      "..oaaaaaaaaaao..", "..oammmmmmmmao..", "...oaaaaaaaao...", "....oooooooo....", "......aaaa......"],
      pal: { a: "#5aa83a", w: "#ffffff", k: "#14161a", m: "#c0504a", o: "#2a5a1a" } },
    wizard: { rows: [".......o........", "......oho.......", ".....ohhho......", "....ohhyhho.....", "...ohhhhhhho....", "..ooooooooooo...",
      "....ssssssss....", "....skssskss....", "....wwssssww....", "....wwwwwwww....", ".....wwwwww....."],
      pal: { h: "#5a3aa8", y: "#f5c542", o: "#2a1a4a", s: SKIN, k: "#14161a", w: "#e8e8e8" } },
    viking: { rows: ["................", "..w..........w..", "..ww........ww..", "...wyyyyyyyyw...", "...oyyyyyyyyo...", "....ssssssss....",
      "....skssskss....", "....ssssssss....", "....rrrrrrrr....", "....rrrrrrrr....", ".....rrrrrr....."],
      pal: { w: "#f3efe8", o: "#6a7080", y: "#a9b4c2", s: SKIN, k: "#14161a", r: "#b84a2a" } },
    astronaut: { rows: ["................", "....oooooooo....", "...owwwwwwwwo...", "..owwggggggwwo..", "..owghggggggwo..", "..owggggggggwo..",
      "..owggggggggwo..", "..owwggggggwwo..", "...owwwwwwwwo...", "....oooooooo....", "......wwww......"],
      pal: { o: "#6a7080", w: "#f3efe8", g: "#2a5aa8", h: "#a8d8ff" } },
    clown: { rows: ["................", "..gg........gg..", ".gggg......gggg.", ".ggg.wwwwww.ggg.", "....wwwwwwww....", "....wbwwwwbw....",
      "....wkwwwwkw....", "....wwwnnwww....", "....wrrrrrrw....", ".....wwwwww.....", "......wwww......"],
      pal: { g: "#4fbf6a", w: "#ffffff", b: "#3d8fe8", k: "#14161a", n: "#e8302a", r: "#e8302a" } },
    shiba: { rows: ["................", "...o........o...", "...oao....oao...", "...oaaooooaao...", "...oaaaaaaaao...", "...oawkaawkao...",
      "...oaaaaaaaao...", "...owwwkkwwwo...", "....owwwwwwo....", ".....oaaaao.....", "......aaaa......"],
      pal: { a: "#e8a050", w: "#fff3e0", k: "#14161a", o: "#6a3a1a" } },
    shades: { rows: ["................", "................", ".....hhhhhh.....", "....hhhhhhhh....", "....hsssssss....", "...kkkkkkkkkk...",
      "...kkwkk.kwkk...", "....ssssssss....", "....sssmmsss....", ".....ssssss.....", "......ssss......"],
      pal: { h: "#3a2a1a", s: "#c68642", k: "#14161a", w: "#ffffff", m: "#8a3a3a" } },
  },
  torso: {
    hoodie: { rows: [".....cccccc.....", "....ccwccwcc....", "...dccwccwccss..", "...dcccccccsss..", "...dcppppppc....", "....cppppppc....", "....cccccccc...."],
      pal: { c: "#5a6070", d: "#3a3f48", w: "#e8e8e8", p: "#4a5060", s: SKIN } },
    tuxedo: { rows: [".....kwwwwk.....", "....kkwrrwkk....", "...kkkwwwwkkss..", "...kkkwkwkksss..", "...kkkwwwwkk....", "....kkwkwwkk....", "....kkkkkkkk...."],
      pal: { k: "#1b1d22", w: "#ffffff", r: "#e8302a", s: SKIN } },
    hawaiian: { rows: [".....rrrrrr.....", "....rryrrgrr....", "...drrrgrryrss..", "...dryrrrrrsss..", "...drrrgryrr....", "....rgrrrrgr....", "....zzzzzzzz...."],
      pal: { r: "#e8553d", y: "#f5c542", g: "#4fbf6a", d: "#a03a2a", z: "#6a4a2a", s: SKIN } },
    armor: { rows: [".....mmmmmm.....", "....mmmmmmmm....", "...dmmllllmmgg..", "...dmmlmmlmggg..", "...dmmllllmm....", "....mmmmmmmm....", "....zzyyzzzz...."],
      pal: { m: "#a9b4c2", l: "#e8e8e8", d: "#6a7080", g: "#6a7080", z: "#3a3f48", y: "#f5c542" } },
    lifevest: { rows: [".....oooooo.....", "....oowwwwoo....", "...dowwwwwwoss..", "...dooooooosss..", "...dowwwwwwo....", "....oooooooo....", "....zzzzzzzz...."],
      pal: { o: "#f08a3c", w: "#e8e8e8", d: "#a05a20", z: "#3a3a48", s: SKIN } },
    sailor: { rows: [".....wbwbwb.....", "....bwbwbwbw....", "...dwbwbwbwbss..", "...dbwbwbwbsss..", "...dwbwbwbwb....", "....bwbwbwbw....", "....zzzzzzzz...."],
      pal: { w: "#ffffff", b: "#2a5aa8", d: "#1a3a78", z: "#2a2a30", s: SKIN } },
    hero: { rows: [".....cccccc.....", "....ccyyyycc....", "...dccyrrycccss.", "...dcccyycccsss.", "...dcccccccc....", "....cccccccc....", "....yyyyyyyy...."],
      pal: { c: "#3d8fe8", y: "#f5c542", r: "#e8302a", d: "#e8302a", s: SKIN } },
    labcoat: { rows: [".....wwkkww.....", "....wwwkkwww....", "...gwwwkkwwwss..", "...gwwwkkwwsss..", "...gwbwwwwbw....", "....wwwwwwww....", "....wwwwwwww...."],
      pal: { w: "#f3f3f3", k: "#5fa8d8", g: "#c8ccd4", b: "#3d8fe8", s: SKIN } },
    fishsweater: { rows: [".....cccccc.....", "....cccccccc....", "...dccffffcfss..", "...dcfkffffsss..", "...dccffffcfc...", "....cccccccc....", "....zzzzzzzz...."],
      pal: { c: "#e86ab0", d: "#a04a80", f: "#5fd3ff", k: "#14161a", z: "#3a3a48", s: SKIN } },
    rainbow: { rows: [".....rrrrrr.....", "....oooooooo....", "...dyyyyyyyyss..", "...dggggggggsss.", "...dbbbbbbbb....", "....pppppppp....", "....zzzzzzzz...."],
      pal: { r: "#e8302a", o: "#f08a3c", y: "#f5c542", g: "#4fbf6a", b: "#3d8fe8", p: "#9b6ad6", d: "#c8402a", z: "#3a3a48", s: SKIN } },
  },
  legs: {
    jeans: { rows: ["....jjjjjjjj....", "....jjj..jjj....", "....jjj..jjj....", "....jjj..jjj....", "...wwww..wwww...", "................"],
      pal: { j: "#3d6ab8", w: "#f3efe8" } },
    sandals: { rows: ["....yyyyyyyy....", "....yyy..yyy....", "....sss..sss....", "....sss..sss....", "...bbbb..bbbb...", "................"],
      pal: { y: "#f5c542", s: SKIN, b: "#6a4a2a" } },
    kilt: { rows: ["....rgrgrgrg....", "...rgrgrgrgrg...", "....sss..sss....", "....www..www....", "...kkkk..kkkk...", "................"],
      pal: { r: "#c8302a", g: "#2a6a3a", s: SKIN, w: "#f3efe8", k: "#1b1d22" } },
    robolegs: { rows: ["....mmmmmmmm....", "....mlm..mlm....", "....mmm..mmm....", "....mlm..mlm....", "...mmmm..mmmm...", "................"],
      pal: { m: "#a9b4c2", l: "#5fd3ff" } },
    skates: { rows: ["....pppppppp....", "....ppp..ppp....", "....ppp..ppp....", "...rrrr..rrrr...", "...rrrr..rrrr...", "...w.w....w.w..."],
      pal: { p: "#3a3a48", r: "#e86ab0", w: "#f5c542" } },
    flippers: { rows: ["....pppppppp....", "....ppp..ppp....", "....sss..sss....", "...ggg....ggg...", "..gggg....gggg..", ".ggggg....ggggg."],
      pal: { p: "#2a5aa8", s: SKIN, g: "#4fbf6a" } },
    cowboy: { rows: ["....jjjjjjjj....", "....jjj..jjj....", "....bbb..bbb....", "....bbb..bbb....", "...bbbby.bbbby..", "....kk....kk...."],
      pal: { j: "#4a6aa8", b: "#8a5a2a", y: "#f5c542", k: "#3a2a1a" } },
    tutu: { rows: ["..pppppppppppp..", ".pppppppppppppp.", "....sss..sss....", "....sss..sss....", "...pppp..pppp...", "................"],
      pal: { p: "#ff8fd0", s: SKIN } },
    pegleg: { rows: ["....pppppppp....", "....ppp..ppp....", "....ppp...w.....", "....ppp...w.....", "...bbbb...w.....", "................"],
      pal: { p: "#3a2a1a", b: "#1b1d22", w: "#b8946a" } },
    clownshoes: { rows: ["....rrrrrrrr....", "....rrr..rrr....", "....yyy..yyy....", "....yyy..yyy....", ".rrrrrr..rrrrrr.", ".rrrrrr..rrrrrr."],
      pal: { r: "#e8302a", y: "#f5c542" } },
  },
};
// one part: { rows (its own rows only), pal }, or null for the free one
function partOf(slot, id) {
  if (NEW_PARTS[slot][id]) return NEW_PARTS[slot][id];
  const whole = SKIN_SPRITES[id];
  return whole ? { rows: whole.rows.slice(...PART_ROWS[slot]), pal: whole.pal } : null;
}
// look: { head, torso, legs } (an old skin id string still works: the whole skin)
// Originalkenz's personal shark in a suit; pectoral fin holds the rod at (13,13).
const KANZ_FISH_ANGLER = { rows: [".......oo.......", "......oggo......", ".....oggggo.....", "....oggggggo....", "...oggggggggo...", "..oggggggggggo..", ".ogggggggwkggo..", "oggggggggwkggo..", "ogggggggggggggoo", ".oggbbbbbbbbmmo.", "..obwbwbwbwbbo..", "...obbbbbbbbo...", "....okwwwwko....", "...okkwrrwkogg..", "..okkkwrrwkkggg.", ".okkkkwrrwkkko..", "okkkkkwwwwkkko..", ".okkkkwwwwkkko..", "..okkkyyykkko...", "...okkkokkko....", "...okko.okko....", "...okko.okko....", "..ooooo.ooooo...", "................"],
  pal: {o:"#142632", g:"#7999a9", b:"#d6e7ea", m:"#66313b", w:"#ffffff", k:"#253344", r:"#e45353", y:"#d6ad61"} };
function drawAnglerSprite(ctx, login, skin, x, y, flip = false, scale = 1) {
  if (String(login).toLowerCase() === "originalkenz" || skin === "kanzfish") {
    drawRows(ctx, KANZ_FISH_ANGLER.rows, KANZ_FISH_ANGLER.pal, x, y, flip, scale);
    return;
  }
  const look = typeof skin === "string" ? { head: skin, torso: skin, legs: skin } : skin || {};
  const L = lookOf(login);
  const free = { ...BASE, s: L.skin, h: L.hair, m: "#8a3a3a", c: L.coat, d: shade(L.coat), z: "#2a2320", p: "#3a3a48", b: "#2a2a30" };
  for (const slot of ["legs", "torso", "head"]) {
    const [a, b] = PART_ROWS[slot], part = partOf(slot, look[slot] || "angler");
    if (part) drawRows(ctx, part.rows, part.pal, x, y + a, flip, scale);
    else {
      drawRows(ctx, BODY.slice(a, b), free, x, y + a, flip, scale);
      if (slot === "head") drawRows(ctx, HATS[L.hat], { y: "#f5c542", a: L.hatColor, w: "#f3efe8" }, x, y, flip, scale);
    }
  }
}
function anglerCanvas(login, skin, scale) {
  const c = document.createElement("canvas");
  c.className = "px";
  c.style.imageRendering = "pixelated";
  c.width = 16 * scale;
  c.height = 24 * scale;
  drawAnglerSprite(c.getContext("2d"), login, skin, 0, 0, false, scale);
  return c;
}
// one part on its own (the shops): the default angler wears it, so it is seen on a body
function partCanvas(slot, id, scale) {
  return anglerCanvas("shop", { head: "angler", torso: "angler", legs: "angler", [slot]: id }, scale);
}

const fishRows = (f) => (f.collection === "stream_secret" && f.rows) || fishArt(f)?.rows || (f.tier === "unique" ? [...CROWN, ...(SHAPES[f.shape] || SHAPES.fish)] : SHAPES[f.shape] || SHAPES.fish);
const shimmerSprites = new Set();
let shimmerFrame = null;
function animateShimmerSprites(now) {
  for (const item of shimmerSprites) {
    if (item.canvas.isConnected) item.connected = true;
    else if (item.connected || now-item.created>1000) { shimmerSprites.delete(item); continue; }
    const {canvas,base,mask,scale} = item, g=canvas.getContext('2d'), m=mask.getContext('2d');
    const w=canvas.width,h=canvas.height,center=-.35*w+(now/3400%1)*1.7*w;
    g.clearRect(0,0,w,h);g.drawImage(base,0,0);
    m.clearRect(0,0,w,h);m.globalCompositeOperation='source-over';m.drawImage(base,0,0);m.globalCompositeOperation='source-in';
    const grad=m.createLinearGradient(center-.22*w,0,center+.22*w,.25*h);
    grad.addColorStop(0,'rgba(120,225,230,0)');grad.addColorStop(.24,'rgba(131,248,232,.25)');grad.addColorStop(.46,'rgba(244,239,255,.92)');grad.addColorStop(.55,'rgba(255,255,255,.98)');grad.addColorStop(.72,'rgba(188,163,255,.28)');grad.addColorStop(1,'rgba(160,190,255,0)');
    m.fillStyle=grad;m.fillRect(0,0,w,h);g.drawImage(mask,0,0);
    const pixel=Math.max(1,Math.round(scale*.35));
    for(let j=0;j<3;j++){
      const x=Math.round(w*(.15+j*.34)),y=j%2?h-2*pixel:pixel;
      g.globalAlpha=.25+.75*Math.max(0,Math.sin(now/620+j*2));g.fillStyle=j%2?'#e1caff':'#baffee';g.fillRect(x-2*pixel,y,5*pixel,pixel);g.fillRect(x,y-2*pixel,pixel,5*pixel);
    }
    g.globalAlpha=1;
  }
  shimmerFrame=shimmerSprites.size?requestAnimationFrame(animateShimmerSprites):null;
}
const fishCanvas = (f, scale) => {
  const original=spriteCanvas(fishRows(f), { ...fishPal(f), y: "#f0c030" }, scale);
  if(!isShimmer(f))return original;
  const canvas=document.createElement('canvas'),base=document.createElement('canvas'),mask=document.createElement('canvas'),pad=2*scale;
  canvas.width=base.width=mask.width=original.width+pad*2;canvas.height=base.height=mask.height=original.height+pad*2;
  base.getContext('2d').drawImage(original,pad,pad);canvas.getContext('2d').drawImage(base,0,0);
  canvas.classList.add('shimmer-sprite');canvas.style.filter='drop-shadow(-3px 0 4px #29dfcaaa) drop-shadow(3px -2px 4px #b067ee99) drop-shadow(0 3px 3.5px #f6b44d80)';
  shimmerSprites.add({canvas,base,mask,scale,created:performance.now(),connected:false});
  if(shimmerFrame===null)shimmerFrame=requestAnimationFrame(animateShimmerSprites);
  return canvas;
};

// Tiny shared glyphs keep OBS and the browser on the same pixel grid.
const fishingGlyphs={
 coin:["..yyyyy..",".ywwyyyo.","ywyyyyyyo","ywyyoyyyo","yyyyoyyyo","yyyyoyyyo","yyyyyyyyo",".yoyyyoo.","..ooooo.."],
 crown:["....y....","y..yyy..y","yy.yyy.yy","yyyyyyyyy","yyryyyryy",".yyyyyyy.",".ooooooo.",".yyyyyyy."],
 swords:["ww.....ww","www...www",".www.www.","..wwwww..","...www...",".y.www.y.","..yy.yy..",".oyy.yyo.","y..y.y..y"],
 rod:[".....yyyy","....y...w","...y....w","..y.....w",".o......r","ooy....rr","oyy.....w","o.......w"],
 cat:["..o...o..","..oo.oo..","..ooooo..","o.okoko..","o.owwwo..",".ooooo...","..o..o...","..w..w..."],
 gull:["...www...","..wkwg...","yywwwg...","..wwggg..","..wwgggg.","...wwwggg","...o.o..."],
 lock:["...yyy...","..y...y..","..y...y..",".yyyyyyy.",".yyykyyy.",".yykkkyy.",".yyykyyy.",".ooooooo."],
 star:["....y....","...yyy...","...yyy...","yyyyyyyyy",".yyyyyyy.","..yyyyy..","..yy.yy..",".yy...yy."],
 clover:[".gg...gg.","gggg.gggg","gggg.gggg",".ggggggg.","...ggg...",".ggggggg.","gggg.gggg",".gg.g.gg.","....g...."]
};
const pixelMarkup={};
function pixelIcon(kind){
  if(pixelMarkup[kind])return pixelMarkup[kind];
  const colors={y:"#ffce48",w:"#eaf4ff",o:"#e98732",g:kind==="gull"?"#8ea5b7":"#62da8b",r:"#fd5949",k:"#1a2028"};
  const paths={};
  fishingGlyphs[kind].forEach((row,y)=>[...row].forEach((c,x)=>{
    if(colors[c])paths[c]=(paths[c]||"")+`M${x} ${y}h1v1h-1Z`;
  }));
  return pixelMarkup[kind]=`<svg aria-hidden="true" width="1em" height="1em" style="position:static;display:inline-block;width:1em;height:1em;vertical-align:-.1em" viewBox="0 0 9 9" shape-rendering="crispEdges">${Object.entries(paths).map(([c,path])=>`<path fill="${colors[c]}" d="${path}"/>`).join("")}</svg>`;
}
