const characters=[
  {id:'riku',label:'りく',fullbody:['waving','correct','hint','retry','complete','arms-crossed','hands-in-pockets','leaning','over-shoulder','pointing','hand-over-heart','reaching-out','chin-rest','looking-away','brushing-bangs']},
  {id:'sora',label:'そら',fullbody:['arms-up','complete','correct','dynamic','fists','greeting','hint','jumping','laughing','reaching','retry','running','stretching','thumbs-up','waving']},
  {id:'kai',label:'かい',fullbody:['adjusting-glasses','checking-note','chin-rest','complete','correct','hands-clasped','hint','looking-over-glasses','pointing','quiet-victory','reaching-out','reading','retry','thinking','waving']},
  {id:'saku',label:'さく',fullbody:['complete','correct','curtsy','finger-heart','hand-on-cheek','hands-behind-back','hands-clasped','head-tilt','heart-hands','hint','reading','retry','soft-wave','twirling','waving']},
  {id:'tsuki',label:'つき',fullbody:['complete','correct','dynamic-pose','hands-on-hips','hands-up','hint','jumping','laughing','peace-sign','reaching-out','retry','running','stretching','tying-hair','waving']},
  {id:'nami',label:'なみ',fullbody:['brush-hair','chin-rest','complete','correct','finger-to-lips','hand-over-heart','hands-behind-back','hint','holding-umbrella','looking-away','reaching-out','reading','retry','sitting','waving']},
  {id:'shin',label:'しん',fullbody:['standing'],expressions:[]},
  {id:'rin',label:'りん',fullbody:['standing'],expressions:[]}
].map(c=>({expressions:['01-normal-smile','02-happy','03-thinking','04-idea','05-surprised','06-troubled','07-encouraging','08-celebrating','09-frustrated','10-confident'],...c}));
const fantasyCharacters=[
  {id:'kai',label:'かい',job:'魔導士',base:'kai-mage',standing:'kai-mage'},
  {id:'sora',label:'そら',job:'剣士',base:'sora-swordsman',standing:'sora-swordsman'},
  {id:'riku',label:'りく',job:'忍者',base:'riku-ninja',standing:'riku-ninja'},
  {id:'nami',label:'なみ',job:'騎士',base:'nami-knight',standing:'nami-guardian-knight'},
  {id:'saku',label:'さく',job:'僧侶',base:'saku-cleric',standing:'saku-cleric-healer'},
  {id:'tsuki',label:'つき',job:'アーチャー',base:'tsuki-archer',standing:'tsuki-archer'}
].map(c=>({...c,fullbody:'standing'}));
const fantasyMonsterSets=[
  {id:'zako',label:'ナビアン',path:'monsters/zako',names:["happa-squirrel-leafy","hinoko-ember-newt","kinoko-apple-mushroom","komorin-little-night-bat","koro-golem-pebble-golem","mofu-wolf-frost-pup","purun-little-magic-slime","yukimaru-snow-puff","acorn-leafy","ember-frost-pup","forest-puru","moss-pebble-golem","sakura-snow-puff","sand-ember-newt","snow-mushroom","star-bat","autumn-mushroom","berry-leafy","night-snow-puff","rainy-bat","spring-moss-pup","sunset-puru","sunstone-golem","tidal-newt","mizutama-kappa","clover-mandragora","coral-bubble-crab","lantern-firefly","thunder-spark-fox","moon-moth","cloud-rain-rabbit","honeycomb-bee","vine-chameleon","pebble-ram","ember-lantern-salamander","dusk-feather-owl","rainbow-shell-snail","puddle-mudling","shadow-crest-ferret","bubblefin-frog","peach-puff-panda","sprout-shell-turtle","ribbon-tailed-mouse","honeydrop-bear","shadow-crest-lynx","cobalt-blade-mantis","stormhorn-kid","emberwing-raven","frostfang-weasel","ironleaf-panther","prism-tail-drake","thunderclaw-ram","duskblade-fox","glacier-crest-hawk","skyfin-shark","aurora-shell-lizard","whispering-mask-imp","lantern-eye-moth","hollow-hat-scarecrow","root-tangle-goblin","pond-mirror-spirit","shadow-puppet-cat","moonlit-wisp","candy-coral-slug","cogwheel-beetle","paper-crane-spirit","mossy-porcupine","violet-reef-seahorse","gearbit-mouse","steam-sprocket-mole","rivet-bloom-beetle","hoshizora-penguin","sango-octopus","yume-kurage","kumo-whale","matcha-tanuki","haru-swallow","biribiri-eel","yoru-glider","nanahoshi-ladybug","kuwagata-stag-beetle","marshmallow-alpaca","nami-seagull","tanpopo-fluff-fairy","hikari-butterfly","yousei-shrimp","kaze-cheetah","sumi-squid","yume-koala","kamonohashi-platypus","tane-hamster","yuyake-flamingo","taiyo-meerkat","onsen-capybara","korogari-armadillo","hitomoshiro","feather-nova","youganga","hanabit","higamba","fuigon","rousokuru","takibin","kumofuwa","tatsumakin","kazagurun","orihiko","soyoribbon","hanepen","shabol","fuuringo","houkiboshi","inkron","kuronowa","kasaneko","mirajun","yumekuira"]},
  {id:'zakoEvolved',label:'エボナビ',path:'monsters/zako-evolved',names:["happa-squirrel-leafy-evolved","hinoko-ember-newt-evolved","kinoko-apple-mushroom-evolved","komorin-little-night-bat-evolved","koro-golem-pebble-golem-evolved","mofu-wolf-frost-pup-evolved","purun-little-magic-slime-evolved","yukimaru-snow-puff-evolved","acorn-leafy-evolved","ember-frost-pup-evolved","forest-puru-evolved","moss-pebble-golem-evolved","sakura-snow-puff-evolved","sand-ember-newt-evolved","snow-mushroom-evolved","star-bat-evolved","autumn-mushroom-evolved","berry-leafy-evolved","night-snow-puff-evolved","rainy-bat-evolved","spring-moss-pup-evolved","sunset-puru-evolved","sunstone-golem-evolved","tidal-newt-evolved","mizutama-kappa-evolved","clover-mandragora-evolved","coral-bubble-crab-evolved","lantern-firefly-evolved","thunder-spark-fox-evolved","moon-moth-evolved","cloud-rain-rabbit-evolved","honeycomb-bee-evolved","vine-chameleon-evolved","pebble-ram-evolved","ember-lantern-salamander-evolved","dusk-feather-owl-evolved","rainbow-shell-snail-evolved","puddle-mudling-evolved","bubblefin-frog-evolved","candy-coral-slug-evolved","cobalt-blade-mantis-evolved","cogwheel-beetle-evolved","duskblade-fox-evolved","emberwing-raven-evolved","frostfang-weasel-evolved","glacier-crest-hawk-evolved","hollow-hat-scarecrow-evolved","honeydrop-bear-evolved","ironleaf-panther-evolved","lantern-eye-moth-evolved","mossy-porcupine-evolved","moonlit-wisp-evolved","paper-crane-spirit-evolved","peach-puff-panda-evolved","pond-mirror-spirit-evolved","prism-tail-drake-evolved","ribbon-tailed-mouse-evolved","root-tangle-goblin-evolved","shadow-crest-ferret-evolved","shadow-crest-lynx-evolved","shadow-puppet-cat-evolved","skyfin-shark-evolved","sprout-shell-turtle-evolved","stormhorn-kid-evolved","thunderclaw-ram-evolved","violet-reef-seahorse-evolved","whispering-mask-imp-evolved","aurora-shell-lizard-evolved","gearbit-mouse-evolved","steam-sprocket-mole-evolved","rivet-bloom-beetle-evolved","hoshizora-penguin-evolved","sango-octopus-evolved","yume-kurage-evolved","kumo-whale-evolved","matcha-tanuki-evolved","haru-swallow-evolved","biribiri-eel-evolved","yoru-glider-evolved","nanahoshi-ladybug-evolved","kuwagata-stag-beetle-evolved","marshmallow-alpaca-evolved","nami-seagull-evolved","tanpopo-fluff-fairy-evolved","hikari-butterfly-evolved","yousei-shrimp-evolved","kaze-cheetah-evolved","sumi-squid-evolved","yume-koala-evolved","kamonohashi-platypus-evolved","tane-hamster-evolved","yuyake-flamingo-evolved","taiyo-meerkat-evolved","onsen-capybara-evolved","korogari-armadillo-evolved","hitomoshiro-evolved","feather-nova-evolved","youganga-evolved","hanabit-evolved","higamba-evolved","fuigon-evolved","rousokuru-evolved","takibin-evolved","kumofuwa-evolved","tatsumakin-evolved","kazagurun-evolved","orihiko-evolved","soyoribbon-evolved","hanepen-evolved","shabol-evolved","fuuringo-evolved","houkiboshi-evolved","inkron-evolved","kuronowa-evolved","kasaneko-evolved","mirajun-evolved","yumekuira-evolved"]},
  {id:'zakoLastevo',label:'ラスエボ',path:'monsters/zako-lastevo',names:["happa-squirrel-leafy-lastevo","hinoko-ember-newt-lastevo","kinoko-apple-mushroom-lastevo","komorin-little-night-bat-lastevo","koro-golem-pebble-golem-lastevo","mofu-wolf-frost-pup-lastevo","purun-little-magic-slime-lastevo","yukimaru-snow-puff-lastevo","acorn-leafy-lastevo","ember-frost-pup-lastevo","forest-puru-lastevo","moss-pebble-golem-lastevo","sakura-snow-puff-lastevo","sand-ember-newt-lastevo","snow-mushroom-lastevo","star-bat-lastevo","autumn-mushroom-lastevo","berry-leafy-lastevo","night-snow-puff-lastevo","rainy-bat-lastevo","spring-moss-pup-lastevo","sunset-puru-lastevo","sunstone-golem-lastevo","tidal-newt-lastevo","mizutama-kappa-lastevo","clover-mandragora-lastevo","coral-bubble-crab-lastevo","lantern-firefly-lastevo","thunder-spark-fox-lastevo","moon-moth-lastevo","cloud-rain-rabbit-lastevo","honeycomb-bee-lastevo","vine-chameleon-lastevo","pebble-ram-lastevo","ember-lantern-salamander-lastevo","dusk-feather-owl-lastevo","rainbow-shell-snail-lastevo","puddle-mudling-lastevo","shadow-crest-ferret-lastevo","bubblefin-frog-lastevo","peach-puff-panda-lastevo","sprout-shell-turtle-lastevo","ribbon-tailed-mouse-lastevo","honeydrop-bear-lastevo","shadow-crest-lynx-lastevo","cobalt-blade-mantis-lastevo","stormhorn-kid-lastevo","emberwing-raven-lastevo","frostfang-weasel-lastevo","ironleaf-panther-lastevo","prism-tail-drake-lastevo","thunderclaw-ram-lastevo","duskblade-fox-lastevo","glacier-crest-hawk-lastevo","skyfin-shark-lastevo","aurora-shell-lizard-lastevo","whispering-mask-imp-lastevo","lantern-eye-moth-lastevo","hollow-hat-scarecrow-lastevo","root-tangle-goblin-lastevo","pond-mirror-spirit-lastevo","shadow-puppet-cat-lastevo","moonlit-wisp-lastevo","candy-coral-slug-lastevo","cogwheel-beetle-lastevo","paper-crane-spirit-lastevo","mossy-porcupine-lastevo","violet-reef-seahorse-lastevo","gearbit-mouse-lastevo","steam-sprocket-mole-lastevo","rivet-bloom-beetle-lastevo","hoshizora-penguin-lastevo","sango-octopus-lastevo","yume-kurage-lastevo","kumo-whale-lastevo","matcha-tanuki-lastevo","haru-swallow-lastevo","biribiri-eel-lastevo","yoru-glider-lastevo","nanahoshi-ladybug-lastevo","kuwagata-stag-beetle-lastevo","marshmallow-alpaca-lastevo","nami-seagull-lastevo","tanpopo-fluff-fairy-lastevo","hikari-butterfly-lastevo","yousei-shrimp-lastevo","kaze-cheetah-lastevo","sumi-squid-lastevo","yume-koala-lastevo","kamonohashi-platypus-lastevo","tane-hamster-lastevo","yuyake-flamingo-lastevo","taiyo-meerkat-lastevo","onsen-capybara-lastevo","korogari-armadillo-lastevo","hitomoshiro-lastevo","feather-nova-lastevo","youganga-lastevo","hanabit-lastevo","higamba-lastevo","fuigon-lastevo","rousokuru-lastevo","takibin-lastevo","kumofuwa-lastevo","tatsumakin-lastevo","kazagurun-lastevo","orihiko-lastevo","soyoribbon-lastevo","hanepen-lastevo","shabol-lastevo","fuuringo-lastevo","houkiboshi-lastevo","inkron-lastevo","kuronowa-lastevo","kasaneko-lastevo","mirajun-lastevo","yumekuira-lastevo"]},
  {id:'boss',label:'ボスナビ',path:'monsters/boss',names:['aqua-slime-king','bakuretsu-boar','crystal-golem','forest-horn-king','thunder-griffon','twilight-cat-mage','autumn-horn-king','berry-boar-king','dawn-cat-mage','moon-crystal-golem','solar-griffon-king','tide-slime-king','aurora-slime-king','dream-cat-mage','moss-ruin-horn-king','prism-crystal-golem','sky-ruin-griffon','volcano-boar-king','azure-sky-dragon','flare-leo','lumina-moon-phoenix','crimson-inferno-dragon','frost-crystal-lion','eclipse-shadow-phoenix','noxstella-star-eater','coral-tide-serpent','stormcloud-owl-king','verdant-shell-titan','amber-dune-scarab','aurora-ice-moth','void-moon-wyvern','abyssal-mirror-leviathan','gloomthorn-forest-titan','nightveil-raven-king','obsidian-comet-wyvern','phantom-lantern-dragon','ironclock-colossus','magitech-gear-dragon','moon-rabbit-queen','volcano-turtle-king','aurora-sky-whale','desert-sphinx','ancient-treant','storm-unicorn','frost-swan-queen','golden-kabuto-emperor','abyss-kraken','clockwork-peacock','glacier-fox-queen','tempest-albatross-king','magma-cerberus']}
];
const groups=[
  {path:'group-standing',label:'基本集合・紹介',category:'集合'},
  {path:'group-cheering',label:'スタート・正解',category:'集合'},
  {path:'group-studying',label:'教材一覧・学習ポータル',category:'集合'},
  {path:'group-celebration',label:'クリア・バッジ獲得',category:'集合'},
  {path:'group-huddle',label:'協力・仲間感',category:'集合'},
  {path:'group-jumping',label:'ジャンプ・一体感',category:'集合',originalExt:'jpg'},
  {path:'group-presenting',label:'中央を案内・タイトル表示',category:'集合'},
  {path:'group-start-dash',label:'スタート・挑戦開始',category:'集合'},
  {path:'group-thinking',label:'考える・ヒント',category:'集合'},
  {path:'group-peeking',label:'端からのぞく・カード装飾',category:'集合'},
  {path:'group-moving-forward',label:'次へ進む・単元終了',category:'集合'},
  {path:'daily/group-daily-arrival',label:'登校・朝の出会い',category:'日常'},
  {path:'daily/group-daily-classroom',label:'教室・授業前の準備',category:'日常'},
  {path:'daily/group-daily-study',label:'協力して学ぶ時間',category:'日常'},
  {path:'daily/group-daily-recess',label:'休み時間・遊び',category:'日常'},
  {path:'daily/group-daily-cleanup',label:'掃除・協力',category:'日常'},
  {path:'daily/group-daily-spring',label:'春・桜とチューリップ',category:'日常'},
  {path:'daily/group-daily-summer',label:'夏・スイカと水遊び',category:'日常'},
  {path:'daily/group-daily-autumn',label:'秋・紅葉とどんぐり',category:'日常'},
  {path:'daily/group-daily-winter',label:'冬・雪遊びと雪だるま',category:'日常'},
  {path:'learning/group-learning-japanese-reading',label:'国語①・文章を読む',category:'学習'},
  {path:'learning/group-learning-japanese-discussion',label:'国語②・考えを伝え合う',category:'学習'},
  {path:'learning/group-learning-math-diagram',label:'算数①・図を使って考える',category:'学習'},
  {path:'learning/group-learning-math-shapes',label:'算数②・図形を調べる',category:'学習'},
  {path:'learning/group-learning-science-observation',label:'理科①・観察する',category:'学習'},
  {path:'learning/group-learning-science-experiment',label:'理科②・実験して確かめる',category:'学習'},
  {path:'learning/group-learning-social-map',label:'社会①・地図から調べる',category:'学習'},
  {path:'learning/group-learning-social-sources',label:'社会②・資料を比べて考える',category:'学習'},
  {path:'learning/group-learning-pair-consulting',label:'二人組①・机を並べて相談',category:'学習'},
  {path:'learning/group-learning-pair-exchange',label:'二人組②・立って考えを交流',category:'学習'},
  {path:'learning/group-learning-pair-diagram',label:'二人組③・図で考え方を説明',category:'学習'},
  {path:'learning/group-learning-pair-reading',label:'二人組④・音読を聞き合う',category:'学習'},
  {path:'learning/group-learning-pair-observation',label:'二人組⑤・観察して記録する',category:'学習'},
  {path:'learning/group-learning-pair-map',label:'二人組⑥・地図と資料を調べる',category:'学習'},
  {path:'learning/group-learning-pair-tablet',label:'二人組⑦・タブレットで相談',category:'学習'},
  {path:'learning/group-learning-pair-blackboard',label:'二人組⑧・黒板の前で説明',category:'学習'},
  {path:'learning/group-learning-pair-measure-length',label:'二人組⑨・長さを測る',category:'学習'},
  {path:'learning/group-learning-pair-carry-tools',label:'二人組⑩・学習道具を運ぶ',category:'学習'},
  {path:'learning/group-learning-pair-balance',label:'二人組⑪・はかりで重さを測る',category:'学習'},
  {path:'learning/group-learning-pair-measure-shadow',label:'二人組⑫・影の長さを測る',category:'学習'},
  {path:'learning/group-learning-science-lab',label:'理科③・未来のラボで実験',category:'学習'},
  {path:'learning/group-learning-math-room',label:'算数③・図形の部屋',category:'学習'},
  {path:'learning/group-learning-japanese-story',label:'国語③・物語の世界へ',category:'学習'},
  {path:'learning/group-learning-research-book',label:'調べ学習・大きな図鑑',category:'学習'},
  {path:'learning/group-learning-roundtable',label:'グループ学習・円卓で学び合い',category:'学習'},
  {path:'learning/group-learning-magic-library',label:'図書館・魔法の本の世界',category:'学習'},
  {path:'learning/group-learning-social-globe',label:'社会③・地球儀で世界を調べる',category:'学習'}
];
const dailyBackgrounds=[
  {id:'daily-classroom',label:'教室・授業'},
  {id:'daily-gymnasium',label:'体育館・運動'},
  {id:'daily-library',label:'図書室・読書'},
  {id:'daily-cafe',label:'カフェ・ひと休み'},
  {id:'daily-shopping-street',label:'まち・商店街'},
  {id:'daily-bedroom',label:'自分の部屋・勉強'},
  {id:'daily-park',label:'公園・遊び'},
  {id:'daily-schoolyard',label:'校庭・放課後'},
  {id:'daily-living-room',label:'リビング・団らん'},
  {id:'daily-riverside',label:'川沿い・散歩'},
  {id:'daily-grassland-path',label:'草原の道・池'},
  {id:'daily-night-path',label:'夜の道・ほたる'},
  {id:'daily-beach-boardwalk',label:'浜辺・木の道'},
  {id:'daily-play-classroom',label:'あそびの教室'},
  {id:'daily-cookie-path',label:'クッキーの道'},
  {id:'daily-stone-plaza',label:'石畳の広場'}
];
const fantasyGroups=[
  {id:'group-fantasy-town',label:'ファンタジーの町・出発'},
  {id:'group-fantasy-adventure',label:'森の探索・冒険'},
  {id:'group-fantasy-battle',label:'遺跡・戦闘準備'},
  {id:'group-fantasy-celebration',label:'クエスト成功・お祝い'},
  {id:'group-fantasy-training',label:'練習場・作戦会議'},
  {id:'group-fantasy-festival',label:'町のお祭り'},
  {id:'group-navian-meadow',label:'ナビアン集合・草原'},
  {id:'group-navian-beach',label:'ナビアン集合・海辺'},
  {id:'group-navian-snow',label:'ナビアン集合・雪と温泉'},
  {id:'group-navian-festival',label:'ナビアン集合・お祭り'},
  {id:'group-navian-picnic',label:'ナビアン集合・ピクニック'},
  {id:'group-navian-sky',label:'ナビアン集合・雲の上'},
  {id:'group-navian-river',label:'ナビアン集合・川あそび'},
  {id:'group-navian-camp',label:'ナビアン集合・キャンプ'},
  {id:'group-navian-training',label:'ナビアン集合・練習場'},
  {id:'group-navian-dojo',label:'ナビアン集合・朝の修行'},
  {id:'group-navian-mockbattle',label:'ナビアン集合・模擬バトル'},
  {id:'group-navian-magicshow',label:'ナビアン集合・わざ発表会'},
  {id:'group-navian-lastbattle',label:'ラスエボ集合・決戦'},
  {id:'group-navian-lastcastle',label:'ラスエボ集合・月夜の城'},
  {id:'group-navian-lastsky',label:'ラスエボ集合・浮島'},
  {id:'group-navian-evoadventure',label:'エボル集合・冒険の旅'},
  {id:'group-navian-fantasy-picnic',label:'なかよし集合・草原ピクニック'},
  {id:'group-navian-fantasy-campfire',label:'なかよし集合・焚き火キャンプ'},
  {id:'group-navian-fantasy-river',label:'なかよし集合・川あそび'},
  {id:'group-navian-fantasy-festival',label:'なかよし集合・町のお祭り'},
  {id:'group-navian-fantasy-snow',label:'なかよし集合・雪あそび'},
  {id:'group-navian-fantasy-beach',label:'なかよし集合・海辺の砂のお城'},
  {id:'group-navian-fantasy-library',label:'なかよし集合・図書館で読み聞かせ'},
  {id:'group-navian-fantasy-sakura',label:'なかよし集合・桜の下で花冠づくり'},
  {id:'group-navian-fantasy-training',label:'なかよし集合・模擬バトル練習'},
  {id:'group-navian-fantasy-gate',label:'なかよし集合・町の門を守ろう'},
  {id:'group-navian-fantasy-victory',label:'なかよし集合・勝利の歓声'},
  {id:'group-navian-fantasy-boss-slime',label:'なかよし集合・アクアスライム王とボスバトル'},
  {id:'group-navian-fantasy-boss-golem',label:'なかよし集合・クリスタルゴーレムとボスバトル'},
  {id:'group-navian-fantasy-boss-hornking',label:'なかよし集合・森のホーンキングとボスバトル'},
  {id:'group-navian-fantasy-boss-dragon',label:'なかよし集合・アジュールスカイドラゴンとボスバトル'},
  {id:'group-navian-fantasy-newyear',label:'なかよし集合・お正月'},
  {id:'group-navian-fantasy-balloon',label:'なかよし集合・気球の旅'},
  {id:'group-navian-fantasy-bakery',label:'なかよし集合・パン屋さんのお手伝い'},
  {id:'group-navian-fantasy-teaparty',label:'なかよし集合・ボスとお茶会'},
  {id:'group-navian-fantasy-cave',label:'なかよし集合・洞窟で宝探し'},
  {id:'group-navian-fantasy-undersea',label:'なかよし集合・海底探検'},
  {id:'group-navian-fantasy-lastevo',label:'なかよし集合・進化系の集合'},
  {id:'group-navian-fantasy-bosses',label:'なかよし集合・ボスの集合'},
  {id:'initial/group-fantasy-town',label:'初期案｜ファンタジーの町・出発'},
  {id:'initial/group-fantasy-adventure',label:'初期案｜森の探索・冒険'},
  {id:'initial/group-fantasy-battle',label:'初期案｜遺跡・戦闘準備'},
  {id:'initial/group-fantasy-celebration',label:'初期案｜クエスト成功・お祝い'},
  {id:'initial/group-fantasy-training',label:'初期案｜練習場・作戦会議'}
];
const grid=document.querySelector('#characterGrid'),library=document.querySelector('#libraryCard'),assetGrid=document.querySelector('#assetGrid'),groupGrid=document.querySelector('#groupGrid'),backgroundLibrary=document.querySelector('#backgroundLibrary'),backgroundGrid=document.querySelector('#backgroundGrid'),backgroundCount=document.querySelector('#backgroundCount'),usage=document.querySelector('#usageModal'),usageImage=document.querySelector('#usageImage'),usageTitle=document.querySelector('#usageTitle'),usageCode=document.querySelector('#usageCode'),copyButton=document.querySelector('#copyButton'),copyStatus=document.querySelector('#copyStatus'),webDownload=document.querySelector('#webDownload'),originalDownload=document.querySelector('#originalDownload'),title=document.querySelector('#libraryTitle'),count=document.querySelector('#libraryCount'),modeTabs=document.querySelector('.mode-tabs'),tabs=document.querySelector('.tabs'),monsterLibrary=document.querySelector('#monsterLibrary'),monsterGrid=document.querySelector('#monsterGrid'),monsterCount=document.querySelector('#monsterCount'),monsterFilters=document.querySelector('#monsterFilters'),monsterGroups=document.querySelector('#monsterGroups'),monsterAttrFilters=document.querySelector('#monsterAttrFilters'),groupLibrary=document.querySelector('#groupLibrary');
const fantasyGroupLibrary=document.querySelector('#fantasyGroupLibrary'),fantasyGroupGrid=document.querySelector('#fantasyGroupGrid'),fantasyGroupCount=document.querySelector('#fantasyGroupCount');
const itemsLibrary=document.querySelector('#itemsLibrary'),itemsGrid=document.querySelector('#itemsGrid'),itemsCount=document.querySelector('#itemsCount');
const wordsLibrary=document.querySelector('#wordsLibrary'),wordsGrid=document.querySelector('#wordsGrid'),wordsCount=document.querySelector('#wordsCount');
let mode='standard',selected=null,tab='fullbody',monsterFilter='all',monsterGroup='all',monsterAttribute='all';

const schoolItems=[
  {id:'randoseru',label:'ランドセル',cat:'学用品'},
  {id:'uwabaki',label:'上履き',cat:'学用品'},
  {id:'kouhaku-boshi',label:'紅白帽子',cat:'学用品'},
  {id:'enpitsu',label:'鉛筆',cat:'学用品'},
  {id:'keshigomu',label:'消しゴム',cat:'学用品'},
  {id:'jougi',label:'定規',cat:'学用品'},
  {id:'hasami',label:'はさみ',cat:'学用品'},
  {id:'nori',label:'のり',cat:'学用品'},
  {id:'note',label:'ノート',cat:'学用品'},
  {id:'kyoukasho',label:'教科書',cat:'学用品'},
  {id:'tablet',label:'タブレット',cat:'学用品'},
  {id:'fudebako',label:'筆箱',cat:'学用品'},
  {id:'kokuban-keshi',label:'黒板消し',cat:'学用品'},
  {id:'chalk',label:'チョーク',cat:'学用品'},
  {id:'tokei',label:'時計',cat:'学用品'},
  {id:'chikyugi',label:'地球儀',cat:'理科・算数'},
  {id:'mushimegane',label:'虫めがね',cat:'理科・算数'},
  {id:'suitou',label:'水筒',cat:'生活・安全'},
  {id:'kasa',label:'傘',cat:'生活・安全'},
  {id:'bousai-zukin',label:'防災頭巾',cat:'生活・安全'},
  {id:'gyunyu-bin',label:'牛乳瓶',cat:'生活・安全'},
  {id:'recorder',label:'リコーダー',cat:'音楽'},
  {id:'nawatobi',label:'なわとび',cat:'体育・外遊び'},
  {id:'houki',label:'ほうき',cat:'生活・安全'},
  {id:'oudan-ki',label:'横断旗',cat:'生活・安全'},
  {id:'kyukyu-bako',label:'救急箱',cat:'生活・安全'},
  {id:'helmet',label:'ヘルメット',cat:'生活・安全'},
  {id:'mask',label:'マスク',cat:'生活・安全'},
  {id:'taionkei',label:'体温計',cat:'生活・安全'},
  {id:'haburashi',label:'歯ブラシ',cat:'生活・安全'},
  {id:'hand-soap',label:'ハンドソープ',cat:'生活・安全'},
  {id:'whistle',label:'ホイッスル',cat:'体育・外遊び'},
  {id:'megaphone',label:'メガホン',cat:'体育・外遊び'},
  {id:'bucket',label:'バケツ',cat:'生活・安全'},
  {id:'chiritori',label:'ちりとり',cat:'生活・安全'},
  {id:'mop',label:'モップ',cat:'生活・安全'},
  {id:'koinobori',label:'こいのぼり',cat:'季節・行事'},
  {id:'kagami-mochi',label:'鏡餅',cat:'季節・行事'},
  {id:'kadomatsu',label:'門松',cat:'季節・行事'},
  {id:'tanabata',label:'七夕の笹飾り',cat:'季節・行事'},
  {id:'furin',label:'風鈴',cat:'季節・行事'},
  {id:'suika',label:'スイカ',cat:'季節・行事'},
  {id:'asagao',label:'朝顔',cat:'季節・行事'},
  {id:'sakura',label:'桜',cat:'季節・行事'},
  {id:'momiji',label:'紅葉',cat:'季節・行事'},
  {id:'pumpkin',label:'ハロウィンかぼちゃ',cat:'季節・行事'},
  {id:'christmas-tree',label:'クリスマスツリー',cat:'季節・行事'},
  {id:'yukidaruma',label:'雪だるま',cat:'季節・行事'},
  {id:'shikenkan',label:'試験管',cat:'理科・算数'},
  {id:'beaker',label:'ビーカー',cat:'理科・算数'},
  {id:'alcohol-lamp',label:'アルコールランプ',cat:'理科・算数'},
  {id:'tenbin',label:'上皿てんびん',cat:'理科・算数'},
  {id:'soroban',label:'そろばん',cat:'理科・算数'},
  {id:'bundoki',label:'分度器',cat:'理科・算数'},
  {id:'compass',label:'コンパス',cat:'理科・算数'},
  {id:'sankaku-jougi',label:'三角定規',cat:'理科・算数'},
  {id:'pianica',label:'ピアニカ',cat:'音楽'},
  {id:'tambourine',label:'タンバリン',cat:'音楽'},
  {id:'mokkin',label:'木琴',cat:'音楽'},
  {id:'enogu',label:'絵の具',cat:'学用品'},
  {id:'tobibako',label:'跳び箱',cat:'体育・外遊び'},
  {id:'shoukaki',label:'消火器',cat:'生活・安全'},
  {id:'soccer-ball',label:'サッカーボール',cat:'体育・外遊び'},
  {id:'basketball',label:'バスケットボール',cat:'体育・外遊び'},
  {id:'beatban',label:'ビート板',cat:'体育・外遊び'},
  {id:'postbox',label:'ポスト',cat:'乗り物・まち'},
  {id:'ukiwa',label:'浮き輪',cat:'体育・外遊び'},
  {id:'triangle',label:'トライアングル',cat:'音楽'},
  {id:'castanet',label:'カスタネット',cat:'音楽'},
  {id:'dodgeball',label:'ドッジボール',cat:'体育・外遊び'},
  {id:'mat',label:'マット',cat:'体育・外遊び'},
  {id:'bat',label:'バット',cat:'体育・外遊び'},
  {id:'harmonica',label:'ハーモニカ',cat:'音楽'},
  {id:'volleyball',label:'バレーボール',cat:'体育・外遊び'},
  {id:'crayon',label:'クレヨン',cat:'学用品'},
  {id:'iro-enpitsu',label:'色鉛筆',cat:'学用品'},
  {id:'fude',label:'筆',cat:'学用品'},
  {id:'suzuri',label:'すずり',cat:'学用品'},
  {id:'shitajiki',label:'下敷き',cat:'学用品'},
  {id:'kokugo-jiten',label:'国語辞典',cat:'学用品'},
  {id:'candy',label:'キャンディ',cat:'食べ物'},
  {id:'chocolate',label:'チョコレート',cat:'食べ物'},
  {id:'firetruck',label:'消防車',cat:'乗り物・まち'},
  {id:'ambulance',label:'救急車',cat:'乗り物・まち'},
  {id:'policecar',label:'パトカー',cat:'乗り物・まち'},
  {id:'tetsubo',label:'鉄棒',cat:'体育・外遊び'},
  {id:'buranko',label:'ブランコ',cat:'体育・外遊び'},
  {id:'suberidai',label:'すべり台',cat:'体育・外遊び'},
  {id:'hula-hoop',label:'フラフープ',cat:'体育・外遊び'},
  {id:'badminton-racket',label:'バドミントンラケット',cat:'体育・外遊び'},
  {id:'takkyu-racket',label:'卓球ラケット',cat:'体育・外遊び'},
  {id:'baseball-glove',label:'野球グローブ',cat:'体育・外遊び'},
  {id:'kendama',label:'けん玉',cat:'体育・外遊び'},
  {id:'taiko',label:'太鼓',cat:'音楽'},
  {id:'maracas',label:'マラカス',cat:'音楽'},
  {id:'handbell',label:'ハンドベル',cat:'音楽'},
  {id:'kenbikyo',label:'顕微鏡',cat:'理科・算数'},
  {id:'jogo',label:'じょうご',cat:'理科・算数'},
  {id:'jishaku',label:'磁石',cat:'理科・算数'},
  {id:'sougankyo',label:'双眼鏡',cat:'理科・算数'},
  {id:'bento-bako',label:'弁当箱',cat:'生活・安全'},
  {id:'zokin',label:'雑巾',cat:'生活・安全'},
  {id:'apron',label:'エプロン',cat:'生活・安全'},
  {id:'hina-ningyo',label:'ひな人形',cat:'季節・行事'},
  {id:'tako',label:'凧',cat:'季節・行事'},
  {id:'tsumiki',label:'積み木',cat:'体育・外遊び'},
  {id:'kaichu-dento',label:'懐中電灯',cat:'生活・安全'},
  {id:'mushitori-set',label:'虫取り網と虫かご',cat:'理科・算数'},
  {id:'joro',label:'ジョウロ',cat:'生活・安全'},
  {id:'bankoku-ki',label:'万国旗',cat:'季節・行事'},
  {id:'birthday-cake',label:'誕生日ケーキ',cat:'季節・行事'},
  {id:'hanabi',label:'花火',cat:'季節・行事'},
  {id:'otsukimi',label:'お月見',cat:'季節・行事'},
  {id:'setsubun',label:'節分',cat:'季節・行事'},
  {id:'kabuto-kazari',label:'兜飾り',cat:'季節・行事'},
  {id:'ajisai',label:'アジサイ',cat:'季節・行事'},
  {id:'chochin',label:'提灯',cat:'季節・行事'},
  {id:'kokuban',label:'黒板',cat:'学用品'},
  {id:'locker',label:'ロッカー',cat:'学用品'},
  {id:'hondana',label:'本棚',cat:'学用品'},
  {id:'tsukue-isu',label:'机と椅子',cat:'学用品'},
  {id:'nafuda',label:'名札',cat:'学用品'},
  {id:'hankachi-tissue',label:'ハンカチとティッシュ',cat:'生活・安全'},
  {id:'cup',label:'コップ',cat:'生活・安全'},
  {id:'kyushoku-bukuro',label:'給食袋とランチョンマット',cat:'生活・安全'},
  {id:'hashi-set',label:'箸セット',cat:'生活・安全'},
  {id:'suiei-set',label:'水泳セット',cat:'体育・外遊び'},
  {id:'nagagutsu',label:'長靴',cat:'生活・安全'},
  {id:'flask',label:'フラスコ',cat:'理科・算数'},
  {id:'ondokei',label:'温度計',cat:'理科・算数'},
  {id:'denchi-mamedengyu',label:'電池と豆電球',cat:'理科・算数'},
  {id:'furiko',label:'振り子',cat:'理科・算数'},
  {id:'kazoebou',label:'数え棒',cat:'理科・算数'},
  {id:'ohajiki',label:'おはじき',cat:'理科・算数'},
  {id:'makijaku',label:'巻尺',cat:'理科・算数'},
  {id:'ichi-l-masu',label:'1Lます',cat:'理科・算数'},
  {id:'piano',label:'ピアノ',cat:'音楽'},
  {id:'odaiko',label:'大太鼓',cat:'音楽'},
  {id:'cymbal',label:'シンバル',cat:'音楽'},
  {id:'suzu',label:'鈴',cat:'音楽'},
  {id:'color-cone',label:'カラーコーン',cat:'体育・外遊び'},
  {id:'heikindai',label:'平均台',cat:'体育・外遊び'},
  {id:'ichirinsha',label:'一輪車',cat:'体育・外遊び'},
  {id:'hurdle',label:'ハードル',cat:'体育・外遊び'},
  {id:'origami-tsuru',label:'折り紙の鶴',cat:'体育・外遊び'},
  {id:'karuta',label:'かるた',cat:'体育・外遊び'},
  {id:'koma',label:'こま',cat:'体育・外遊び'},
  {id:'sotsugyo-shosho',label:'卒業証書の筒',cat:'季節・行事'},
  {id:'ensoku-bus',label:'遠足バス',cat:'乗り物・まち'},
  {id:'onpu',label:'音符',cat:'音楽'},
  {id:'carnation',label:'カーネーション',cat:'季節・行事'},
  {id:'gomibako',label:'ゴミ箱',cat:'生活・安全'},
  {id:'asagao-hachiue',label:'あさがおの鉢植え',cat:'理科・算数'},
  {id:'tebukuro-muffler',label:'手袋とマフラー',cat:'生活・安全'},
  {id:'hagoita',label:'羽子板',cat:'季節・行事'},
  {id:'mesu-cylinder',label:'メスシリンダー',cat:'理科・算数'},
  {id:'kodaiko',label:'小太鼓',cat:'音楽'},
  {id:'takeuma',label:'竹馬',cat:'体育・外遊び'},
  {id:'kingyobachi',label:'金魚鉢',cat:'理科・算数'},
  {id:'houki-chiritori',label:'ほうきとちりとり',cat:'生活・安全'},
  {id:'kyukyubako',label:'救急箱',cat:'生活・安全'},
  {id:'sugoroku',label:'すごろく',cat:'体育・外遊び'},
  {id:'shabondama',label:'シャボン玉',cat:'体育・外遊び'},
  {id:'trump',label:'トランプ',cat:'体育・外遊び'},
  {id:'puzzle',label:'パズル',cat:'体育・外遊び'},
  {id:'mizudeppo',label:'水鉄砲',cat:'体育・外遊び'},
  {id:'frisbee',label:'フリスビー',cat:'体育・外遊び'},
  {id:'hidokei',label:'日時計',cat:'理科・算数'},
  {id:'motor',label:'モーター',cat:'理科・算数'},
  {id:'sentakumono',label:'洗濯物',cat:'生活・安全'},
  {id:'hijou-mochidashi',label:'非常持ち出し袋',cat:'生活・安全'},
  {id:'tamaire',label:'玉入れ',cat:'季節・行事'},
  {id:'otoshidama',label:'お年玉袋',cat:'季節・行事'},
  {id:'corsage',label:'コサージュ',cat:'季節・行事'},
  {id:'christmas-wreath',label:'クリスマスリース',cat:'季節・行事'},
  {id:'trophy',label:'トロフィー',cat:'季節・行事'},
  {id:'gold-medal',label:'金メダル',cat:'季節・行事'},
  {id:'sotsugyo-album',label:'卒業アルバム',cat:'季節・行事'},
  {id:'hanataba',label:'花束',cat:'季節・行事'},
  {id:'shimenawa-kazari',label:'しめ縄飾り',cat:'季節・行事'},
  {id:'nengajo',label:'年賀状',cat:'季節・行事'},
  {id:'joya-no-kane',label:'除夜の鐘',cat:'季節・行事'},
  {id:'fukuwarai',label:'福笑い',cat:'季節・行事'},
  {id:'gg-kokugo-kyoukasho',label:'国語の教科書',cat:'学用品'},
  {id:'gg-kanji-drill',label:'漢字ドリル',cat:'学用品'},
  {id:'gg-tategaki-note',label:'縦書きノート',cat:'学用品'},
  {id:'gg-genkouyoushi',label:'原稿用紙',cat:'学用品'},
  {id:'gg-sakubun-pen',label:'作文用紙・ペン',cat:'学用品'},
  {id:'gg-shuuji-set',label:'習字セット',cat:'学用品'},
  {id:'gg-kenban-harmonica',label:'鍵盤ハーモニカ',cat:'音楽'},
  {id:'gg-metronome',label:'メトロノーム',cat:'音楽'},
  {id:'gg-guitar',label:'ギター',cat:'音楽'},
  {id:'gg-violin',label:'バイオリン',cat:'音楽'},
  {id:'gg-trumpet',label:'トランペット',cat:'音楽'},
  {id:'gg-flute',label:'フルート',cat:'音楽'},
  {id:'gg-drum-set',label:'ドラムセット',cat:'音楽'},
  {id:'gg-koto',label:'琴',cat:'音楽'},
  {id:'gg-shamisen',label:'三味線',cat:'音楽'},
  {id:'gg-fumendai',label:'譜面台',cat:'音楽'},
  {id:'gg-shikibou',label:'指揮棒',cat:'音楽'},
  {id:'gg-gakufu',label:'楽譜',cat:'音楽'},
  {id:'gg-choukokutou',label:'彫刻刀',cat:'図工'},
  {id:'gg-hanga-roller',label:'版画のローラーとバレン',cat:'図工'},
  {id:'gg-nendo',label:'粘土',cat:'図工'},
  {id:'gg-danball',label:'段ボール',cat:'図工'},
  {id:'gg-palette-mizuire',label:'パレットと水入れ',cat:'図工'},
  {id:'gg-cutter-knife',label:'カッターナイフ',cat:'図工'},
  {id:'gg-itonokogiri',label:'糸のこぎり',cat:'図工'},
  {id:'gg-mokkou-bond',label:'木工用ボンド',cat:'図工'},
  {id:'gg-crayon-set',label:'クレヨンセット',cat:'図工'},
  {id:'gg-origami',label:'おりがみ',cat:'図工'},
  {id:'gg-mishin',label:'ミシン',cat:'家庭科'},
  {id:'gg-saihou-set',label:'裁縫セット',cat:'家庭科'},
  {id:'gg-hari-ito',label:'針と糸',cat:'家庭科'},
  {id:'gg-button',label:'ボタン',cat:'家庭科'},
  {id:'gg-houchou-manaita',label:'包丁とまな板',cat:'家庭科'},
  {id:'gg-frying-pan',label:'フライパン',cat:'家庭科'},
  {id:'gg-nabe',label:'鍋',cat:'家庭科'},
  {id:'gg-suihanki',label:'炊飯器',cat:'家庭科'},
  {id:'gg-sentakuki',label:'洗濯機',cat:'家庭科'},
  {id:'gg-iron',label:'アイロン',cat:'家庭科'},
  {id:'gg-apron-sankakukin',label:'エプロンと三角巾',cat:'家庭科'},
  {id:'gg-keiryou-cup',label:'計量カップとスプーン',cat:'家庭科'},
  {id:'gg-bowl-awadateki',label:'ボウルと泡だて器',cat:'家庭科'},
  {id:'gg-line-hiki',label:'ライン引き',cat:'体育・外遊び'},
  {id:'gg-shinpanki',label:'審判旗',cat:'体育・外遊び'},
  {id:'gg-course-rope',label:'プールのコースロープ',cat:'体育・外遊び'},
  {id:'gg-note-pc',label:'ノートパソコン',cat:'学用品'},
  {id:'gg-tablet-pen',label:'タブレットとタッチペン',cat:'学用品'},
  {id:'gg-headphones',label:'ヘッドホン',cat:'学用品'},
  {id:'gg-projector',label:'プロジェクター',cat:'学用品'},
  {id:'gg-programming-robot',label:'プログラミングロボ',cat:'学用品'},
  {id:'gg-usb-memory',label:'USBメモリ',cat:'学用品'},
  {id:'gg-printer',label:'プリンター',cat:'学用品'},
  {id:'gg-pc-mouse',label:'パソコンとマウス',cat:'学用品'},
  {id:'gg-keyboard',label:'キーボード',cat:'学用品'},
  {id:'gg-denshi-kokuban',label:'電子黒板',cat:'学用品'},
  {id:'gg-drone',label:'ドローン',cat:'学用品'},
  {id:'gg-printer-3d',label:'3Dプリンター',cat:'学用品'},
  {id:'gg-enpitsu-kezuri',label:'鉛筆削り',cat:'学用品'},
  {id:'gg-cellophane-tape',label:'セロハンテープ',cat:'学用品'},
  {id:'gg-hochikisu',label:'ホチキス',cat:'学用品'},
  {id:'gg-anaake-punch',label:'穴あけパンチ',cat:'学用品'},
  {id:'gg-gaban',label:'画板',cat:'学用品'},
  {id:'gg-kyoutaku',label:'教卓',cat:'学用品'},
  {id:'gg-gakushuu-tsukue',label:'学習机',cat:'学用品'},
  {id:'gg-gakkou-isu',label:'椅子',cat:'学用品'},
  {id:'gg-keijiban',label:'掲示板',cat:'学用品'},
  {id:'gg-koumon',label:'校門',cat:'学校生活・行事'},
  {id:'gg-koutei',label:'校庭',cat:'学校生活・行事'},
  {id:'gg-pool',label:'プール',cat:'学校生活・行事'},
  {id:'gg-taiikukan',label:'体育館',cat:'学校生活・行事'},
  {id:'gg-toshoshitsu',label:'図書室',cat:'学校生活・行事'},
  {id:'gg-hokenshitsu-bed',label:'保健室のベッド',cat:'学校生活・行事'},
  {id:'gg-kyuushoku-hat-mask',label:'給食当番の帽子とマスク',cat:'学校生活・行事'},
  {id:'gg-nicchoku-badge',label:'日直バッジ',cat:'学校生活・行事'},
  {id:'gg-sekigae-kuji',label:'席替えのくじ',cat:'学校生活・行事'},
  {id:'gg-renrakuchou',label:'連絡帳',cat:'学校生活・行事'},
  {id:'gg-tsuuchihyou',label:'通知表',cat:'学校生活・行事'},
  {id:'gg-shinchoukei',label:'身長計',cat:'学校生活・行事'},
  {id:'gg-shiryoku-kensa',label:'視力検査表',cat:'学校生活・行事'},
  {id:'gg-taijuukei',label:'体重計',cat:'学校生活・行事'},
  {id:'gg-bansoukou',label:'ばんそうこう',cat:'生活・安全'},
  {id:'gg-houtai',label:'包帯',cat:'生活・安全'},
  {id:'gg-hoken-choushinki',label:'聴診器',cat:'生活・安全'},
  {id:'gg-kokkaku-mokei',label:'骨格模型',cat:'理科・算数'},
  {id:'gg-jintai-mokei',label:'人体模型',cat:'理科・算数'},
  {id:'gg-ha-no-mokei',label:'歯の模型',cat:'理科・算数'},
  {id:'gg-shinzou-mokei',label:'心臓模型',cat:'理科・算数'},
  {id:'gg-hai-no-mokei',label:'肺の模型',cat:'理科・算数'},
  {id:'gg-kouhakumaku',label:'紅白幕',cat:'学校生活・行事'},
  {id:'gg-kusudama',label:'くす玉',cat:'学校生活・行事'},
  {id:'gg-nyuujoumon',label:'入場門',cat:'学校生活・行事'},
  {id:'gg-ouenki',label:'応援旗',cat:'学校生活・行事'},
  {id:'gg-yuushouki',label:'優勝旗',cat:'学校生活・行事'},
  {id:'gg-baton-relay',label:'リレーのバトン',cat:'学校生活・行事'},
  {id:'gg-hanamichi-arch',label:'花道のアーチ',cat:'学校生活・行事'},
  {id:'gg-hare',label:'晴れ',cat:'季節・行事'},
  {id:'gg-kumori',label:'曇り',cat:'季節・行事'},
  {id:'gg-yuki',label:'雪雲',cat:'季節・行事'},
  {id:'gg-kaminari',label:'雷',cat:'季節・行事'},
  {id:'gg-nyuudougumo',label:'入道雲',cat:'季節・行事'},
  {id:'gg-yuki-kesshou',label:'雪の結晶',cat:'季節・行事'},
  {id:'gg-ume',label:'梅',cat:'季節・行事'},
  {id:'gg-momo',label:'桃',cat:'季節・行事'},
  {id:'gg-sakura',label:'桜の花',cat:'季節・行事'},
  {id:'gg-fuji',label:'藤',cat:'季節・行事'},
  {id:'gg-shoubu',label:'菖蒲',cat:'季節・行事'},
  {id:'gg-cosmos',label:'コスモス',cat:'季節・行事'},
  {id:'gg-kiku',label:'菊',cat:'季節・行事'},
  {id:'gg-tsubaki',label:'椿',cat:'季節・行事'},
  {id:'gg-usagi',label:'うさぎ',cat:'自然・生き物'},
  {id:'gg-panda',label:'パンダ',cat:'自然・生き物'},
  {id:'gg-zou',label:'ゾウ',cat:'自然・生き物'},
  {id:'gg-kirin',label:'キリン',cat:'自然・生き物'},
  {id:'gg-penguin',label:'ペンギン',cat:'自然・生き物'},
  {id:'gg-fukurou',label:'フクロウ',cat:'自然・生き物'},
  {id:'gg-kaigara',label:'貝殻',cat:'自然・生き物'},
  {id:'gg-hitode',label:'ヒトデ',cat:'自然・生き物'},
  {id:'gg-kani',label:'カニ',cat:'自然・生き物'},
  {id:'gg-tako',label:'タコ',cat:'自然・生き物'},
  {id:'gg-kujira',label:'クジラ',cat:'自然・生き物'},
  {id:'gg-nasu',label:'ナス',cat:'食べ物'},
  {id:'gg-piman',label:'ピーマン',cat:'食べ物'},
  {id:'gg-toumorokoshi',label:'トウモロコシ',cat:'食べ物'},
  {id:'gg-satsumaimo',label:'サツマイモ',cat:'食べ物'},
  {id:'gg-chou',label:'チョウ',cat:'自然・生き物'},
  {id:'gg-kaeru-otamajakushi',label:'カエルとオタマジャクシ',cat:'自然・生き物'},
  {id:'gg-tulip',label:'チューリップ',cat:'自然・生き物'},
  {id:'gg-donguri',label:'どんぐり',cat:'自然・生き物'},
  {id:'gg-matsubokkuri',label:'松ぼっくり',cat:'自然・生き物'},
  {id:'gg-hakushu-hand',label:'拍手する手',cat:'気持ち・スタンプ'},
  {id:'gg-good-hand',label:'グッドの手',cat:'気持ち・スタンプ'},
  {id:'gg-yubisashi',label:'指さし',cat:'気持ち・スタンプ'},
  {id:'gg-guts-pose',label:'ガッツポーズ',cat:'気持ち・スタンプ'},
  {id:'gg-oukan',label:'王冠',cat:'気持ち・スタンプ'},
  {id:'gg-ribbon',label:'リボン',cat:'気持ち・スタンプ'},
  {id:'gg-hoshi',label:'星のスタンプ',cat:'気持ち・スタンプ'},
  {id:'gg-heart',label:'ハート',cat:'気持ち・スタンプ'},
  {id:'gg-fukidashi',label:'吹き出し',cat:'気持ち・スタンプ'},
  {id:'gg-check-mark',label:'チェックマーク',cat:'気持ち・スタンプ'},
  {id:'gg-seiza-ohitsuji',label:'おひつじ座',cat:'理科・算数'},
  {id:'gg-seiza-oushi',label:'おうし座',cat:'理科・算数'},
  {id:'gg-seiza-futago',label:'ふたご座',cat:'理科・算数'},
  {id:'gg-seiza-kani',label:'かに座',cat:'理科・算数'},
  {id:'gg-seiza-shishi',label:'しし座',cat:'理科・算数'},
  {id:'gg-seiza-otome',label:'おとめ座',cat:'理科・算数'},
  {id:'gg-seiza-tenbin',label:'てんびん座',cat:'理科・算数'},
  {id:'gg-seiza-sasori',label:'さそり座',cat:'理科・算数'},
  {id:'gg-seiza-ite',label:'いて座',cat:'理科・算数'},
  {id:'gg-seiza-yagi',label:'やぎ座',cat:'理科・算数'},
  {id:'gg-seiza-mizugame',label:'みずがめ座',cat:'理科・算数'},
  {id:'gg-seiza-uo',label:'うお座',cat:'理科・算数'},
  {id:'gg-chizu-shouchuugakkou',label:'地図記号：小・中学校（文）',cat:'社会・地理'},
  {id:'gg-chizu-koukou',label:'地図記号：高等学校（〇に文）',cat:'社会・地理'},
  {id:'gg-chizu-yuubinkyoku',label:'地図記号：郵便局（〒）',cat:'社会・地理'},
  {id:'gg-chizu-shoubousho',label:'地図記号：消防署',cat:'社会・地理'},
  {id:'gg-chizu-keisatsusho',label:'地図記号：警察署（〇に×）',cat:'社会・地理'},
  {id:'gg-chizu-kouban',label:'地図記号：交番（×）',cat:'社会・地理'},
  {id:'gg-chizu-byouin',label:'地図記号：病院',cat:'社会・地理'},
  {id:'gg-chizu-shiyakusho',label:'地図記号：市役所（◎）',cat:'社会・地理'},
  {id:'gg-chizu-jinja',label:'地図記号：神社（鳥居）',cat:'社会・地理'},
  {id:'gg-chizu-jiin',label:'地図記号：寺院（卍）',cat:'社会・地理'},
  {id:'gg-chizu-ta',label:'地図記号：田（||）',cat:'社会・地理'},
  {id:'gg-chizu-hatake',label:'地図記号：畑（∨）',cat:'社会・地理'},
  {id:'gg-chizu-onsen',label:'地図記号：温泉（♨）',cat:'社会・地理'},
  {id:'gg-chizu-toshokan',label:'地図記号：図書館',cat:'社会・地理'},
  {id:'gg-chizu-hakubutsukan',label:'地図記号：博物館',cat:'社会・地理'},
  {id:'gg-chizu-koujou',label:'地図記号：工場',cat:'社会・地理'},
  {id:'gg-chizu-hatsudensho',label:'地図記号：発電所等',cat:'社会・地理'},
  {id:'gg-chizu-shiroato',label:'地図記号：城跡',cat:'社会・地理'},
  {id:'gg-chizu-toudai',label:'地図記号：灯台',cat:'社会・地理'},
  {id:'gg-chizu-kajuen',label:'地図記号：果樹園',cat:'社会・地理'},
  {id:'gg-chizu-chabatake',label:'地図記号：茶畑（∵）',cat:'社会・地理'},
  {id:'gg-chizu-kouyoujurin',label:'地図記号：広葉樹林',cat:'社会・地理'},
  {id:'gg-chizu-shinyoujurin',label:'地図記号：針葉樹林',cat:'社会・地理'},
  {id:'gg-chizu-roujin-home',label:'地図記号：老人ホーム',cat:'社会・地理'},
  {id:'gg-chizu-hokenjo',label:'地図記号：保健所',cat:'社会・地理'},
  {id:'gg-chizu-fuusha',label:'地図記号：風車',cat:'社会・地理'},
  {id:'gg-chizu-kinenhi',label:'地図記号：記念碑',cat:'社会・地理'},
  {id:'gg-chizu-shiseki',label:'地図記号：史跡・名勝・天然記念物（∴）',cat:'社会・地理'},
  {id:'gg-chizu-todoufukenchou',label:'地図記号：都道府県庁（◉）',cat:'社会・地理'},
  {id:'gg-chizu-chouson-yakuba',label:'地図記号：町村役場（〇）',cat:'社会・地理'},
  {id:'gg-chizu-saibansho',label:'地図記号：裁判所',cat:'社会・地理'},
  {id:'gg-chizu-zeimusho',label:'地図記号：税務署',cat:'社会・地理'},
  {id:'gg-chizu-shizen-saigai-denshouhi',label:'地図記号：自然災害伝承碑',cat:'社会・地理'},
  {id:'gg-chizu-sankakuten',label:'地図記号：三角点',cat:'社会・地理'},
  {id:'gg-chizu-suijunten',label:'地図記号：水準点',cat:'社会・地理'},
  {id:'gg-chizu-kuwabatake',label:'地図記号：桑畑',cat:'社会・地理'},
  {id:'gg-chizu-chikurin',label:'地図記号：竹林',cat:'社会・地理'},
  {id:'gg-chizu-arechi',label:'地図記号：荒地',cat:'社会・地理'},
  {id:'gg-chizu-denpatou',label:'地図記号：電波塔',cat:'社会・地理'},
  {id:'gg-chizu-bochi',label:'地図記号：墓地（⊥）',cat:'社会・地理'},
  {id:'gg-chizu-kouwan',label:'地図記号：港・港湾（いかり）',cat:'社会・地理'},
  {id:'gg-chizu-entotsu',label:'地図記号：煙突',cat:'社会・地理'},
  {id:'gg-chizu-shitchi',label:'地図記号：湿地',cat:'社会・地理'},
  {id:'gg-chizu-konkourin',label:'地図記号：針葉樹・広葉樹の混交林',cat:'社会・地理'},
  {id:'gg-chizu-eki',label:'地図記号：駅',cat:'社会・地理'},
  {id:'gg-chizu-kuukou',label:'地図記号：空港',cat:'社会・地理'},
  {id:'gg-chizu-saikouchi',label:'地図記号：採鉱地',cat:'社会・地理'},
  {id:'gg-chizu-sarekichi',label:'地図記号：砂れき地',cat:'社会・地理'},
  {id:'gg-mt-fuji',label:'富士山',cat:'社会・地理'},
  {id:'gg-gojuunotou',label:'五重塔',cat:'社会・地理'},
  {id:'gg-torii',label:'鳥居',cat:'社会・地理'},
  {id:'gg-tokyo-tower',label:'東京タワー',cat:'社会・地理'},
  {id:'gg-toudai',label:'灯台',cat:'社会・地理'},
  {id:'gg-dam',label:'ダム',cat:'社会・地理'},
  {id:'gg-hashi',label:'赤い橋',cat:'社会・地理'},
  {id:'gg-tanbo',label:'田んぼ',cat:'社会・地理'},
  {id:'gg-hatake',label:'畑',cat:'社会・地理'},
  {id:'gg-gyokou',label:'漁港',cat:'社会・地理'},
  {id:'gg-bokujou',label:'牧場',cat:'社会・地理'},
  {id:'gg-koujou',label:'工場',cat:'社会・地理'},
  {id:'gg-fuuryoku-hatsuden',label:'風力発電',cat:'社会・地理'},
  {id:'gg-taiyoukou-panel',label:'太陽光パネル',cat:'社会・地理'},
  {id:'gg-onsen',label:'温泉',cat:'社会・地理'},
  {id:'gg-kamakura',label:'かまくら',cat:'社会・地理'},
  {id:'gg-tokyo-skytree',label:'東京スカイツリー',cat:'社会・地理'},
  {id:'gg-kaminarimon',label:'雷門',cat:'社会・地理'},
  {id:'gg-itsukushima-torii',label:'厳島神社の大鳥居',cat:'社会・地理'},
  {id:'gg-himeji-castle',label:'姫路城',cat:'社会・地理'},
  {id:'gg-sapporo-tokeidai',label:'札幌時計台',cat:'社会・地理'},
  {id:'gg-shuri-castle',label:'首里城',cat:'社会・地理'},
  {id:'gg-shirakawago',label:'白川郷の合掌造り',cat:'社会・地理'},
  {id:'gg-tsutenkaku',label:'通天閣',cat:'社会・地理'},
  {id:'gg-pyramid',label:'ピラミッド',cat:'社会・地理'},
  {id:'gg-eiffel-tower',label:'エッフェル塔',cat:'社会・地理'},
  {id:'gg-statue-of-liberty',label:'自由の女神',cat:'社会・地理'},
  {id:'gg-great-wall',label:'万里の長城',cat:'社会・地理'},
  {id:'gg-opera-house',label:'オペラハウス',cat:'社会・地理'},
  {id:'gg-big-ben',label:'ビッグ・ベン',cat:'社会・地理'},
  {id:'gg-leaning-tower-pisa',label:'ピサの斜塔',cat:'社会・地理'},
  {id:'gg-colosseum',label:'コロッセオ',cat:'社会・地理'},
  {id:'gg-taj-mahal',label:'タージ・マハル',cat:'社会・地理'},
  {id:'gg-sagrada-familia',label:'サグラダ・ファミリア',cat:'社会・地理'},
  {id:'gg-moai-statues',label:'モアイ像',cat:'社会・地理'},
  {id:'gg-sphinx',label:'スフィンクス',cat:'社会・地理'},
  {id:'gg-arc-de-triomphe',label:'凱旋門',cat:'社会・地理'},
  {id:'gg-merlion',label:'マーライオン',cat:'社会・地理'},
  {id:'gg-angkor-wat',label:'アンコールワット',cat:'社会・地理'},
  {id:'gg-shouboushi-helmet',label:'消防士のヘルメット',cat:'社会・地理'},
  {id:'gg-keisatsukan-boushi',label:'警察官の帽子',cat:'社会・地理'},
  {id:'gg-yuubin-bag',label:'郵便配達のバッグ',cat:'社会・地理'},
  {id:'gg-kuwa',label:'鍬',cat:'社会・地理'},
  {id:'gg-ryoushi-ami',label:'漁師の網',cat:'社会・地理'},
  {id:'gg-daiku-dougu',label:'大工の道具',cat:'社会・地理'},
  {id:'gg-panya-kama',label:'パン屋さんの窯',cat:'社会・地理'},
  {id:'gg-aed',label:'AED',cat:'生活・安全'},
  {id:'gg-tanka',label:'担架',cat:'生活・安全'},
  {id:'gg-hijoushoku',label:'非常食',cat:'生活・安全'},
  {id:'gg-hozonsui',label:'保存水',cat:'生活・安全'},
  {id:'gg-hinanjo-kanban',label:'避難所の看板',cat:'生活・安全'},
  {id:'gg-orizuru',label:'折り鶴',cat:'季節・行事'},
  {id:'gg-matcha-chawan',label:'茶道の抹茶と茶碗',cat:'季節・行事'},
  {id:'gg-sensu',label:'扇子',cat:'季節・行事'},
  {id:'gg-daruma',label:'だるま',cat:'季節・行事'},
  {id:'gg-kimono-yukata',label:'着物・浴衣',cat:'季節・行事'},
  {id:'gg-maneki-neko',label:'招き猫',cat:'季節・行事'},
  {id:'gg-ev-nyuugakushiki',label:'入学式',cat:'学校生活・行事'},
  {id:'gg-ev-shigyoushiki',label:'始業式・終業式',cat:'学校生活・行事'},
  {id:'gg-ev-sotsugyoushiki',label:'卒業式',cat:'学校生活・行事'},
  {id:'gg-ev-rininshiki',label:'離任式',cat:'学校生活・行事'},
  {id:'gg-ev-nibunnoichi-seijinshiki',label:'二分の一成人式',cat:'学校生活・行事'},
  {id:'gg-ev-undoukai',label:'運動会',cat:'学校生活・行事'},
  {id:'gg-ev-rikujou-kirokukai',label:'陸上記録会',cat:'学校生活・行事'},
  {id:'gg-ev-jikyuusou-taikai',label:'持久走大会',cat:'学校生活・行事'},
  {id:'gg-ev-suiei-kirokukai',label:'水泳記録会',cat:'学校生活・行事'},
  {id:'gg-ev-nawatobi-taikai',label:'なわとび大会',cat:'学校生活・行事'},
  {id:'gg-ev-kyuugi-taikai',label:'校内球技大会',cat:'学校生活・行事'},
  {id:'gg-ev-ongakukai',label:'音楽会',cat:'学校生活・行事'},
  {id:'gg-ev-gakushuu-happyoukai',label:'学習発表会',cat:'学校生活・行事'},
  {id:'gg-ev-bunkasai',label:'文化祭',cat:'学校生活・行事'},
  {id:'gg-ev-sakuhinten',label:'作品展',cat:'学校生活・行事'},
  {id:'gg-ev-engeki-kanshoukai',label:'演劇鑑賞会',cat:'学校生活・行事'},
  {id:'gg-ev-geijutsu-kanshou',label:'芸術鑑賞教室',cat:'学校生活・行事'},
  {id:'gg-ev-ensoku',label:'遠足',cat:'学校生活・行事'},
  {id:'gg-ev-shakaika-kengaku',label:'社会科見学',cat:'学校生活・行事'},
  {id:'gg-ev-shuugaku-ryokou',label:'修学旅行',cat:'学校生活・行事'},
  {id:'gg-ev-rinkan-gakkou',label:'林間学校',cat:'学校生活・行事'},
  {id:'gg-ev-shukuhaku-gakushuu',label:'宿泊学習',cat:'学校生活・行事'},
  {id:'gg-ev-walk-rally',label:'校外ウォークラリー',cat:'学校生活・行事'},
  {id:'gg-ev-jidou-shuukai',label:'児童集会',cat:'学校生活・行事'},
  {id:'gg-ev-daihyou-iinkai',label:'代表委員会',cat:'学校生活・行事'},
  {id:'gg-ev-rokunensei-okurukai',label:'6年生を送る会',cat:'学校生活・行事'},
  {id:'gg-ev-ichinensei-mukaerukai',label:'1年生を迎える会',cat:'学校生活・行事'},
  {id:'gg-ev-tatewari-han',label:'縦割り班活動',cat:'学校生活・行事'},
  {id:'gg-ev-nakayoshi-shuukai',label:'なかよし集会',cat:'学校生活・行事'},
  {id:'gg-ev-aisatsu-undou',label:'あいさつ運動',cat:'学校生活・行事'},
  {id:'gg-ev-hinan-kunren',label:'避難訓練',cat:'学校生活・行事'},
  {id:'gg-ev-koutsuu-anzen',label:'交通安全教室',cat:'学校生活・行事'},
  {id:'gg-ev-bouhan-kyoushitsu',label:'防犯教室',cat:'学校生活・行事'},
  {id:'gg-ev-hikiwatashi-kunren',label:'引き渡し訓練',cat:'学校生活・行事'},
  {id:'gg-ev-tairyoku-test',label:'体力テスト',cat:'学校生活・行事'},
  {id:'gg-ev-kenkou-shindan',label:'健康診断',cat:'学校生活・行事'},
  {id:'gg-ev-tanabata-shuukai',label:'七夕集会',cat:'学校生活・行事'},
  {id:'gg-ev-mamemaki-shuukai',label:'豆まき集会',cat:'学校生活・行事'},
  {id:'gg-ev-mochitsuki-taikai',label:'もちつき大会',cat:'学校生活・行事'},
  {id:'gg-ev-inasaku-taiken',label:'稲作体験',cat:'学校生活・行事'},
  {id:'gg-ev-chiiki-tanken',label:'地域探検',cat:'学校生活・行事'},
  {id:'gg-ev-hana-ippai',label:'花いっぱい運動',cat:'学校生活・行事'},
  {id:'gg-ev-kansha-no-kai',label:'感謝の会',cat:'学校生活・行事'},
  {id:'gg-kyuushoku-tray',label:'給食トレーと牛乳',cat:'食べ物'},
  {id:'gg-otama-shokkan',label:'おたまと食缶',cat:'食べ物'},
  {id:'gg-kyuushoku-hakui',label:'給食当番の白衣',cat:'食べ物'},
  {id:'gg-kyuushoku-milk',label:'牛乳パック',cat:'食べ物'},
  {id:'gg-hashi-spoon',label:'はしと先割れスプーン',cat:'食べ物'},
  {id:'gg-agepan',label:'あげパン',cat:'食べ物'},
  {id:'gg-kyuushoku-wagon',label:'給食ワゴン',cat:'食べ物'},
  {id:'gg-kyuushoku-menu',label:'献立表',cat:'食べ物'},
  {id:'gg-onigiri',label:'おにぎり',cat:'食べ物'},
  {id:'gg-gohan',label:'ごはん',cat:'食べ物'},
  {id:'gg-misoshiru',label:'味噌汁',cat:'食べ物'},
  {id:'gg-mikan',label:'みかん',cat:'食べ物'},
  {id:'gg-banana',label:'バナナ',cat:'食べ物'},
  {id:'gg-baketsu-zoukin',label:'バケツとぞうきん',cat:'生活・安全'},
  {id:'gg-kokuban-keshi',label:'黒板けし',cat:'生活・安全'},
  {id:'gg-hataki',label:'はたき',cat:'生活・安全'},
  {id:'gg-soujiki',label:'そうじき',cat:'生活・安全'},
  {id:'gg-eraser-cleaner',label:'黒板けしクリーナー',cat:'生活・安全'},
  {id:'gg-chizu-kigou',label:'地図記号セット',cat:'社会・地理'},
  {id:'gg-nihon-chizu',label:'日本地図',cat:'社会・地理'},
  {id:'gg-sekai-chizu',label:'世界地図',cat:'社会・地理'},
  {id:'gg-shingouki',label:'信号機',cat:'社会・地理'},
  {id:'gg-oudanhodou',label:'横断歩道',cat:'社会・地理'},
  {id:'gg-kouban',label:'交番',cat:'社会・地理'},
  {id:'gg-gomi-shuushuusha',label:'ゴミ収集車',cat:'社会・地理'},
  {id:'gg-crane-sha',label:'クレーン車',cat:'社会・地理'},
  {id:'gg-shovel-car',label:'ショベルカー',cat:'社会・地理'},
  {id:'gg-densha',label:'電車',cat:'社会・地理'},
  {id:'gg-shinkansen',label:'新幹線',cat:'社会・地理'},
  {id:'gg-jitensha',label:'自転車',cat:'社会・地理'},
  {id:'gg-fune',label:'船',cat:'社会・地理'},
  {id:'gg-hikouki',label:'飛行機',cat:'社会・地理'},
  {id:'gg-kurumaisu',label:'車いす',cat:'生活・安全'},
  {id:'gg-hakujou',label:'白杖',cat:'生活・安全'},
  {id:'gg-tenji-block',label:'点字ブロック',cat:'生活・安全'},
  {id:'gg-houchouki',label:'補聴器',cat:'生活・安全'},
  {id:'gg-slope',label:'スロープ',cat:'生活・安全'},
  {id:'gg-moudouken',label:'盲導犬・介助犬',cat:'生活・安全'},
  {id:'gg-shuwa-mark',label:'手話マーク',cat:'生活・安全'},
  {id:'gg-help-mark',label:'ヘルプマーク',cat:'生活・安全'},
  {id:'gg-mimi-mark',label:'耳マーク',cat:'生活・安全'},
  {id:'gg-ostomate-mark',label:'オストメイトマーク',cat:'生活・安全'},
  {id:'gg-yuusenseki',label:'優先席',cat:'生活・安全'},
  {id:'gg-sansuu-set',label:'算数セット',cat:'理科・算数'},
  {id:'gg-keisan-card',label:'計算カード',cat:'理科・算数'},
  {id:'gg-sansuu-dokei',label:'算数時計',cat:'理科・算数'},
  {id:'gg-ichi-liter-masu',label:'1リットルます',cat:'理科・算数'},
  {id:'gg-rittai-zukei',label:'立体図形',cat:'理科・算数'},
  {id:'gg-dentaku',label:'電卓',cat:'理科・算数'},
  {id:'gg-kamihikouki',label:'紙飛行機',cat:'学校生活・行事'},
  {id:'gg-taketonbo',label:'竹とんぼ',cat:'学校生活・行事'},
  {id:'gg-fuusen',label:'風船',cat:'学校生活・行事'},
  {id:'gg-otedama',label:'お手玉',cat:'学校生活・行事'},
  {id:'gg-ayatori',label:'あやとり',cat:'学校生活・行事'},
  {id:'gg-biidama',label:'ビー玉',cat:'学校生活・行事'},
  {id:'gg-hyakunin-isshu',label:'百人一首',cat:'学校生活・行事'},
  {id:'gg-shougi',label:'将棋',cat:'学校生活・行事'},
  {id:'gg-igo',label:'囲碁',cat:'学校生活・行事'},
  {id:'gg-othello',label:'オセロ',cat:'学校生活・行事'},
  {id:'gg-rocket',label:'ロケット',cat:'学校生活・行事'},
  {id:'gg-wakusei',label:'惑星',cat:'学校生活・行事'},
  {id:'gg-otoshidama',label:'お年玉',cat:'季節・行事'},
  {id:'gg-mamemaki-set',label:'豆まきセット',cat:'季節・行事'},
  {id:'gg-kabuto',label:'兜',cat:'季節・行事'},
  {id:'gg-tanabata-sasa',label:'七夕の笹',cat:'季節・行事'},
  {id:'gg-uchiage-hanabi',label:'打ち上げ花火',cat:'季節・行事'},
  {id:'gg-tsukimi-dango',label:'お月見だんご',cat:'季節・行事'},
  {id:'gg-uchuuhikoushi',label:'宇宙飛行士',cat:'学校生活・行事'},
  {id:'gg-pudding',label:'プリン',cat:'食べ物'},
  {id:'gg-kakigoori',label:'かき氷',cat:'食べ物'},
  {id:'gg-taiyaki',label:'たい焼き',cat:'食べ物'},
  {id:'gg-dango',label:'団子',cat:'食べ物'},
  {id:'gg-usu-kine',label:'餅つきの臼と杵',cat:'学校生活・行事'},
  {id:'gg-eto-nezumi',label:'ねずみ（子）',cat:'季節・行事'},
  {id:'gg-eto-ushi',label:'うし（丑）',cat:'季節・行事'},
  {id:'gg-eto-tora',label:'とら（寅）',cat:'季節・行事'},
  {id:'gg-eto-usagi',label:'うさぎ（卯）',cat:'季節・行事'},
  {id:'gg-eto-tatsu',label:'たつ（辰）',cat:'季節・行事'},
  {id:'gg-eto-hebi',label:'へび（巳）',cat:'季節・行事'},
  {id:'gg-eto-uma',label:'うま（午）',cat:'季節・行事'},
  {id:'gg-eto-hitsuji',label:'ひつじ（未）',cat:'季節・行事'},
  {id:'gg-eto-saru',label:'さる（申）',cat:'季節・行事'},
  {id:'gg-eto-tori',label:'とり（酉）',cat:'季節・行事'},
  {id:'gg-eto-inu',label:'いぬ（戌）',cat:'季節・行事'},
  {id:'gg-eto-inoshishi',label:'いのしし（亥）',cat:'季節・行事'},
  {id:'gg-hitsudan-board',label:'筆談ボード',cat:'生活・安全'},
  {id:'gg-tenji-book',label:'点字の本',cat:'生活・安全'},
  {id:'gg-tamokuteki-toilet',label:'多目的トイレ',cat:'生活・安全'},
  {id:'gg-shougai-parking',label:'障がい者用駐車マーク',cat:'生活・安全'},
  {id:'prop-barrel',label:'木のたる',cat:'小物'},
  {id:'prop-beach-umbrella',label:'ビーチパラソル',cat:'小物'},
  {id:'prop-bench',label:'木のベンチ',cat:'小物'},
  {id:'prop-bush',label:'まるい茂み',cat:'小物'},
  {id:'prop-campfire',label:'たき火',cat:'小物'},
  {id:'prop-carousel-tent',label:'サーカスのテント',cat:'小物'},
  {id:'prop-cookie-bench',label:'クッキーのベンチ',cat:'小物'},
  {id:'prop-cupcake-house',label:'カップケーキの家',cat:'小物'},
  {id:'prop-flower-cluster',label:'花の茂み',cat:'小物'},
  {id:'prop-gift-box',label:'プレゼント箱',cat:'小物'},
  {id:'prop-lantern-post',label:'ランタンの柱',cat:'小物'},
  {id:'prop-lollipop-tree',label:'ペロペロキャンディの木',cat:'小物'},
  {id:'prop-palm-tree',label:'ヤシの木',cat:'小物'},
  {id:'prop-rock',label:'苔むした岩',cat:'小物'},
  {id:'prop-sandcastle',label:'砂の城',cat:'小物'},
  {id:'prop-signpost',label:'木の道しるべ',cat:'小物'},
  {id:'prop-telescope',label:'天体望遠鏡',cat:'小物'},
  {id:'prop-tent',label:'キャンプのテント',cat:'小物'},
  {id:'prop-treasure-chest',label:'宝箱',cat:'小物'},
  {id:'prop-tree',label:'大きな木',cat:'小物'}
];
const fantasyPresets=[
  {id:'forest-zako',label:'森のザコ戦',background:'forest',characterMode:'random',action:'attack',monsterMode:'selected',monster:'purun-little-magic-slime'},
  {id:'cave-midboss',label:'洞窟の中ボス戦',background:'cave',characterMode:'random',action:'attack',monsterMode:'selected',monster:'crystal-golem'},
  {id:'ruins-boss',label:'遺跡のボス戦',background:'ruins',characterMode:'random',action:'attack',monsterMode:'selected',monster:'forest-horn-king'},
  {id:'volcano-grandboss',label:'火山の大ボス戦',background:'volcano',characterMode:'random',action:'special',monsterMode:'selected',monster:'crimson-inferno-dragon'},
  {id:'sky-special',label:'浮島のSPECIAL戦',background:'sky-island',characterMode:'random',action:'special',monsterMode:'selected',monster:'azure-sky-dragon'}
];
const fantasyBackgrounds=[['forest','森'],['grassland','草原'],['cave','洞窟'],['riverbank','河原'],['sea','海'],['volcano','火山'],['ruins','遺跡'],['sky-island','浮島・空'],['town','町・スタート'],['training-ground','練習広場']];
const factoryBackgrounds=[['factory','ナンバーファクトリーの工場']];
const previewStage=document.querySelector('#fantasyStage'),previewPreset=document.querySelector('#previewPreset'),previewBackground=document.querySelector('#previewBackground'),previewCharacterMode=document.querySelector('#previewCharacterMode'),previewCharacterSelect=document.querySelector('#previewCharacterSelect'),previewCharacterAction=document.querySelector('#previewCharacterAction'),previewMonsterMode=document.querySelector('#previewMonsterMode'),previewMonsterSelect=document.querySelector('#previewMonsterSelect'),previewBackgroundImage=document.querySelector('#previewBackgroundImage'),previewCharacterImage=document.querySelector('#previewCharacterImage'),previewMonsterImage=document.querySelector('#previewMonsterImage'),previewRandomize=document.querySelector('#previewRandomize');
const monsterNamesJa={"happa-squirrel-leafy":"はっぱリス","hinoko-ember-newt":"ひのこイモリ","kinoko-apple-mushroom":"りんごキノコ","komorin-little-night-bat":"こもりんナイトバット","koro-golem-pebble-golem":"ころゴーレム","mofu-wolf-frost-pup":"もふウルフ","purun-little-magic-slime":"ぷるんスライム","yukimaru-snow-puff":"ゆきまるスノーパフ","acorn-leafy":"どんぐりリーフ","ember-frost-pup":"エンバーフロストパップ","forest-puru":"森ぷる","moss-pebble-golem":"モスこいしゴーレム","sakura-snow-puff":"さくらスノーパフ","sand-ember-newt":"サンドエンバーイモリ","snow-mushroom":"スノーキノコ","star-bat":"スターバット","autumn-mushroom":"オータムキノコ","berry-leafy":"ベリーリーフ","night-snow-puff":"ナイトスノーパフ","rainy-bat":"雨ふりバット","spring-moss-pup":"スプリングモスパップ","sunset-puru":"サンセットぷる","sunstone-golem":"サンストーンゴーレム","tidal-newt":"タイダルイモリ","mizutama-kappa":"みずたまカッパ","clover-mandragora":"クローバーマンドラゴラ","coral-bubble-crab":"コーラルバブルクラブ","lantern-firefly":"ランタンホタル","thunder-spark-fox":"サンダースパークフォックス","moon-moth":"月夜のモス","cloud-rain-rabbit":"くもあめウサギ","honeycomb-bee":"ハニカムビー","vine-chameleon":"ヴァインカメレオン","pebble-ram":"こいしラム","ember-lantern-salamander":"エンバーランタン・サラマンダー","dusk-feather-owl":"たそがれフクロウ","rainbow-shell-snail":"レインボーシェル・スネイル","puddle-mudling":"みずたまりマドリン","shadow-crest-ferret":"シャドウクレストフェレット","bubblefin-frog":"バブルフィンカエル","peach-puff-panda":"ピーチパフパンダ","sprout-shell-turtle":"スプラウトシェルカメ","ribbon-tailed-mouse":"リボンテイルねずみ","honeydrop-bear":"ハニードロップベア","shadow-crest-lynx":"シャドウクレストリンクス","cobalt-blade-mantis":"コバルトブレードカマキリ","stormhorn-kid":"ストームホーンキッド","emberwing-raven":"エンバーウィングレイヴン","frostfang-weasel":"フロストファングイタチ","ironleaf-panther":"アイアンリーフパンサー","prism-tail-drake":"プリズムテイルドレイク","thunderclaw-ram":"サンダークローラム","duskblade-fox":"ダスクブレードフォックス","glacier-crest-hawk":"グレイシャークレストホーク","skyfin-shark":"スカイフィンシャーク","aurora-shell-lizard":"オーロラシェルリザード","whispering-mask-imp":"ささやきマスクインプ","lantern-eye-moth":"ランタンアイモス","hollow-hat-scarecrow":"ホロウハットかかし","root-tangle-goblin":"ルートタングルゴブリン","pond-mirror-spirit":"みずうみミラー精霊","shadow-puppet-cat":"シャドウあやつりネコ","moonlit-wisp":"月あかりウィスプ","candy-coral-slug":"キャンディコーラルナメクジ","cogwheel-beetle":"コグホイール甲虫","paper-crane-spirit":"ペーパーつる精霊","mossy-porcupine":"モッシーヤマアラシ","violet-reef-seahorse":"ヴァイオレットリーフタツノオトシゴ","gearbit-mouse":"ギアビットねずみ","steam-sprocket-mole":"スチームスプロケット・モグラ","rivet-bloom-beetle":"リベットブルーム甲虫","happa-squirrel-leafy-evolved":"はっぱリス・エボル","hinoko-ember-newt-evolved":"ひのこイモリ・エボル","kinoko-apple-mushroom-evolved":"りんごキノコ・エボル","komorin-little-night-bat-evolved":"こもりんナイトバット・エボル","koro-golem-pebble-golem-evolved":"ころゴーレム・エボル","mofu-wolf-frost-pup-evolved":"もふウルフ・エボル","purun-little-magic-slime-evolved":"ぷるんスライム・エボル","yukimaru-snow-puff-evolved":"ゆきまるスノーパフ・エボル","acorn-leafy-evolved":"どんぐりリーフ・エボル","ember-frost-pup-evolved":"エンバーフロストパップ・エボル","forest-puru-evolved":"森ぷる・エボル","moss-pebble-golem-evolved":"モスこいしゴーレム・エボル","sakura-snow-puff-evolved":"さくらスノーパフ・エボル","sand-ember-newt-evolved":"サンドエンバーイモリ・エボル","snow-mushroom-evolved":"スノーキノコ・エボル","star-bat-evolved":"スターバット・エボル","autumn-mushroom-evolved":"オータムキノコ・エボル","berry-leafy-evolved":"ベリーリーフ・エボル","night-snow-puff-evolved":"ナイトスノーパフ・エボル","rainy-bat-evolved":"雨ふりバット・エボル","spring-moss-pup-evolved":"スプリングモスパップ・エボル","sunset-puru-evolved":"サンセットぷる・エボル","sunstone-golem-evolved":"サンストーンゴーレム・エボル","tidal-newt-evolved":"タイダルイモリ・エボル","mizutama-kappa-evolved":"みずたまカッパ・エボル","clover-mandragora-evolved":"クローバーマンドラゴラ・エボル","coral-bubble-crab-evolved":"コーラルバブルクラブ・エボル","lantern-firefly-evolved":"ランタンホタル・エボル","thunder-spark-fox-evolved":"サンダースパークフォックス・エボル","moon-moth-evolved":"月夜のモス・エボル","cloud-rain-rabbit-evolved":"くもあめウサギ・エボル","honeycomb-bee-evolved":"ハニカムビー・エボル","vine-chameleon-evolved":"ヴァインカメレオン・エボル","pebble-ram-evolved":"こいしラム・エボル","ember-lantern-salamander-evolved":"エンバーランタン・サラマンダー・エボル","dusk-feather-owl-evolved":"たそがれフクロウ・エボル","rainbow-shell-snail-evolved":"レインボーシェル・スネイル・エボル","puddle-mudling-evolved":"みずたまりマドリン・エボル","bubblefin-frog-evolved":"バブルフィンカエル・エボル","candy-coral-slug-evolved":"キャンディコーラルナメクジ・エボル","cobalt-blade-mantis-evolved":"コバルトブレードカマキリ・エボル","cogwheel-beetle-evolved":"コグホイール甲虫・エボル","duskblade-fox-evolved":"ダスクブレードフォックス・エボル","emberwing-raven-evolved":"エンバーウィングレイヴン・エボル","frostfang-weasel-evolved":"フロストファングイタチ・エボル","glacier-crest-hawk-evolved":"グレイシャークレストホーク・エボル","hollow-hat-scarecrow-evolved":"ホロウハットかかし・エボル","honeydrop-bear-evolved":"ハニードロップベア・エボル","ironleaf-panther-evolved":"アイアンリーフパンサー・エボル","lantern-eye-moth-evolved":"ランタンアイモス・エボル","mossy-porcupine-evolved":"モッシーヤマアラシ・エボル","moonlit-wisp-evolved":"月あかりウィスプ・エボル","paper-crane-spirit-evolved":"ペーパーつる精霊・エボル","peach-puff-panda-evolved":"ピーチパフパンダ・エボル","pond-mirror-spirit-evolved":"みずうみミラー精霊・エボル","prism-tail-drake-evolved":"プリズムテイルドレイク・エボル","ribbon-tailed-mouse-evolved":"リボンテイルねずみ・エボル","root-tangle-goblin-evolved":"ルートタングルゴブリン・エボル","shadow-crest-ferret-evolved":"シャドウクレストフェレット・エボル","shadow-crest-lynx-evolved":"シャドウクレストリンクス・エボル","shadow-puppet-cat-evolved":"シャドウあやつりネコ・エボル","skyfin-shark-evolved":"スカイフィンシャーク・エボル","sprout-shell-turtle-evolved":"スプラウトシェルカメ・エボル","stormhorn-kid-evolved":"ストームホーンキッド・エボル","thunderclaw-ram-evolved":"サンダークローラム・エボル","violet-reef-seahorse-evolved":"ヴァイオレットリーフタツノオトシゴ・エボル","whispering-mask-imp-evolved":"ささやきマスクインプ・エボル","aurora-shell-lizard-evolved":"オーロラシェルリザード・エボル","gearbit-mouse-evolved":"ギアビットねずみ・エボル","steam-sprocket-mole-evolved":"スチームスプロケット・モグラ・エボル","rivet-bloom-beetle-evolved":"リベットブルーム甲虫・エボル","aqua-slime-king":"アクアスライム王（ボス）","bakuretsu-boar":"ばくれつイノシシ（ボス）","crystal-golem":"クリスタルゴーレム（ボス）","forest-horn-king":"森のホーンキング（ボス）","thunder-griffon":"サンダーグリフォン（ボス）","twilight-cat-mage":"黄昏ネコ魔導士（ボス）","autumn-horn-king":"オータムホーンキング（ボス）","berry-boar-king":"ベリーイノシシキング（ボス）","dawn-cat-mage":"あかつきネコメイジ","moon-crystal-golem":"ムーンクリスタルゴーレム（ボス）","solar-griffon-king":"太陽グリフォンキング（ボス）","tide-slime-king":"タイドスライムキング（ボス）","aurora-slime-king":"オーロラスライムキング（ボス）","dream-cat-mage":"夢見ネコメイジ","moss-ruin-horn-king":"モス遺跡ホーンキング（ボス）","prism-crystal-golem":"プリズムクリスタルゴーレム（ボス）","sky-ruin-griffon":"スカイ遺跡グリフォン（ボス）","volcano-boar-king":"ボルケーノイノシシキング（ボス）","azure-sky-dragon":"蒼天ドラゴン（ボス）","flare-leo":"フレアレオ（ボス）","lumina-moon-phoenix":"月夜のフェニックス（ボス）","crimson-inferno-dragon":"深紅の魔獣王（ボス）","frost-crystal-lion":"フロストクリスタルライオン","eclipse-shadow-phoenix":"エクリプスシャドウフェニックス（ボス）","noxstella-star-eater":"星喰いのノクステラ（ボス）","coral-tide-serpent":"コーラルタイドサーペント（ボス）","stormcloud-owl-king":"ストームクラウドフクロウキング（ボス）","verdant-shell-titan":"翠緑シェルタイタン（ボス）","amber-dune-scarab":"アンバー砂丘スカラベ（ボス）","aurora-ice-moth":"オーロラアイスモス","void-moon-wyvern":"ヴォイドムーンワイバーン（ボス）","abyssal-mirror-leviathan":"深海ミラーリヴァイアサン（ボス）","gloomthorn-forest-titan":"グルームソーンフォレストタイタン（ボス）","nightveil-raven-king":"ナイトヴェールレイヴンキング（ボス）","obsidian-comet-wyvern":"黒曜コメットワイバーン（ボス）","phantom-lantern-dragon":"ファントムランタンドラゴン（ボス）","ironclock-colossus":"アイアンクロック・コロッサス（ボス）","magitech-gear-dragon":"マギテック・ギアドラゴン（ボス）","hoshizora-penguin":"ほしぞらペンギン","sango-octopus":"サンゴタコ","yume-kurage":"ゆめクラゲ","kumo-whale":"くもクジラ","matcha-tanuki":"まっちゃタヌキ","haru-swallow":"はるツバメ","biribiri-eel":"ビリビリウナギ","yoru-glider":"よるモモンガ","nanahoshi-ladybug":"ほしぼしテントウ","kuwagata-stag-beetle":"クワガタマン","marshmallow-alpaca":"マシュマロアルパカ","nami-seagull":"なみウミネコ","tanpopo-fluff-fairy":"たんぽぽワタゲ","hikari-butterfly":"ひかりチョウ","yousei-shrimp":"ようせいエビ","kaze-cheetah":"かぜチーター","sumi-squid":"すみイカ","yume-koala":"ゆめコアラ","kamonohashi-platypus":"ミズノハシ","tane-hamster":"たねハムスター","yuyake-flamingo":"ゆうやけフラミンゴ","taiyo-meerkat":"たいようミーアキャット","onsen-capybara":"おんせんカピバラ","korogari-armadillo":"ころがりアルマジロ","hoshizora-penguin-evolved":"ほしぞらペンギン・エボル","sango-octopus-evolved":"サンゴタコ・エボル","yume-kurage-evolved":"ゆめクラゲ・エボル","kumo-whale-evolved":"くもクジラ・エボル","matcha-tanuki-evolved":"まっちゃタヌキ・エボル","haru-swallow-evolved":"はるツバメ・エボル","biribiri-eel-evolved":"ビリビリウナギ・エボル","yoru-glider-evolved":"よるモモンガ・エボル","nanahoshi-ladybug-evolved":"ほしぼしテントウ・エボル","kuwagata-stag-beetle-evolved":"クワガタマン・エボル","marshmallow-alpaca-evolved":"マシュマロアルパカ・エボル","nami-seagull-evolved":"なみウミネコ・エボル","tanpopo-fluff-fairy-evolved":"たんぽぽワタゲ・エボル","hikari-butterfly-evolved":"ひかりチョウ・エボル","yousei-shrimp-evolved":"ようせいエビ・エボル","kaze-cheetah-evolved":"かぜチーター・エボル","sumi-squid-evolved":"すみイカ・エボル","yume-koala-evolved":"ゆめコアラ・エボル","kamonohashi-platypus-evolved":"ミズノハシ・エボル","tane-hamster-evolved":"たねハムスター・エボル","yuyake-flamingo-evolved":"ゆうやけフラミンゴ・エボル","taiyo-meerkat-evolved":"たいようミーアキャット・エボル","onsen-capybara-evolved":"おんせんカピバラ・エボル","korogari-armadillo-evolved":"ころがりアルマジロ・エボル","happa-squirrel-leafy-lastevo":"はっぱリス・ラスエボ","hinoko-ember-newt-lastevo":"ひのこイモリ・ラスエボ","koro-golem-pebble-golem-lastevo":"ころゴーレム・ラスエボ","mofu-wolf-frost-pup-lastevo":"もふウルフ・ラスエボ","purun-little-magic-slime-lastevo":"ぷるんスライム・ラスエボ","komorin-little-night-bat-lastevo":"こもりんナイトバット・ラスエボ","ember-frost-pup-lastevo":"エンバーフロストパップ・ラスエボ","sakura-snow-puff-lastevo":"さくらスノーパフ・ラスエボ","star-bat-lastevo":"スターバット・ラスエボ","night-snow-puff-lastevo":"ナイトスノーパフ・ラスエボ","sunset-puru-lastevo":"サンセットぷる・ラスエボ","mizutama-kappa-lastevo":"みずたまカッパ・ラスエボ","lantern-firefly-lastevo":"ランタンホタル・ラスエボ","cloud-rain-rabbit-lastevo":"くもあめウサギ・ラスエボ","pebble-ram-lastevo":"こいしラム・ラスエボ","rainbow-shell-snail-lastevo":"レインボーシェル・スネイル・ラスエボ","bubblefin-frog-lastevo":"バブルフィンカエル・ラスエボ","ribbon-tailed-mouse-lastevo":"リボンテイルねずみ・ラスエボ","cobalt-blade-mantis-lastevo":"コバルトブレードカマキリ・ラスエボ","frostfang-weasel-lastevo":"フロストファングイタチ・ラスエボ","thunderclaw-ram-lastevo":"サンダークローラム・ラスエボ","skyfin-shark-lastevo":"スカイフィンシャーク・ラスエボ","lantern-eye-moth-lastevo":"ランタンアイモス・ラスエボ","pond-mirror-spirit-lastevo":"みずうみミラー精霊・ラスエボ","candy-coral-slug-lastevo":"キャンディコーラルナメクジ・ラスエボ","mossy-porcupine-lastevo":"モッシーヤマアラシ・ラスエボ","steam-sprocket-mole-lastevo":"スチームスプロケット・モグラ・ラスエボ","yukimaru-snow-puff-lastevo":"ゆきまるスノーパフ・ラスエボ","forest-puru-lastevo":"森ぷる・ラスエボ","sand-ember-newt-lastevo":"サンドエンバーイモリ・ラスエボ","autumn-mushroom-lastevo":"オータムキノコ・ラスエボ","rainy-bat-lastevo":"雨ふりバット・ラスエボ","sunstone-golem-lastevo":"サンストーンゴーレム・ラスエボ","clover-mandragora-lastevo":"クローバーマンドラゴラ・ラスエボ","thunder-spark-fox-lastevo":"サンダースパークフォックス・ラスエボ","honeycomb-bee-lastevo":"ハニカムビー・ラスエボ","ember-lantern-salamander-lastevo":"エンバーランタン・サラマンダー・ラスエボ","puddle-mudling-lastevo":"みずたまりマドリン・ラスエボ","peach-puff-panda-lastevo":"ピーチパフパンダ・ラスエボ","honeydrop-bear-lastevo":"ハニードロップベア・ラスエボ","stormhorn-kid-lastevo":"ストームホーンキッド・ラスエボ","ironleaf-panther-lastevo":"アイアンリーフパンサー・ラスエボ","duskblade-fox-lastevo":"ダスクブレードフォックス・ラスエボ","aurora-shell-lizard-lastevo":"オーロラシェルリザード・ラスエボ","hollow-hat-scarecrow-lastevo":"ホロウハットかかし・ラスエボ","shadow-puppet-cat-lastevo":"シャドウあやつりネコ・ラスエボ","cogwheel-beetle-lastevo":"コグホイール甲虫・ラスエボ","violet-reef-seahorse-lastevo":"ヴァイオレットリーフタツノオトシゴ・ラスエボ","kinoko-apple-mushroom-lastevo":"りんごキノコ・ラスエボ","acorn-leafy-lastevo":"どんぐりリーフ・ラスエボ","moss-pebble-golem-lastevo":"モスこいしゴーレム・ラスエボ","snow-mushroom-lastevo":"スノーキノコ・ラスエボ","berry-leafy-lastevo":"ベリーリーフ・ラスエボ","spring-moss-pup-lastevo":"スプリングモスパップ・ラスエボ","tidal-newt-lastevo":"タイダルイモリ・ラスエボ","coral-bubble-crab-lastevo":"コーラルバブルクラブ・ラスエボ","moon-moth-lastevo":"月夜のモス・ラスエボ","vine-chameleon-lastevo":"ヴァインカメレオン・ラスエボ","dusk-feather-owl-lastevo":"たそがれフクロウ・ラスエボ","shadow-crest-ferret-lastevo":"シャドウクレストフェレット・ラスエボ","sprout-shell-turtle-lastevo":"スプラウトシェルカメ・ラスエボ","shadow-crest-lynx-lastevo":"シャドウクレストリンクス・ラスエボ","emberwing-raven-lastevo":"エンバーウィングレイヴン・ラスエボ","prism-tail-drake-lastevo":"プリズムテイルドレイク・ラスエボ","glacier-crest-hawk-lastevo":"グレイシャークレストホーク・ラスエボ","whispering-mask-imp-lastevo":"ささやきマスクインプ・ラスエボ","root-tangle-goblin-lastevo":"ルートタングルゴブリン・ラスエボ","moonlit-wisp-lastevo":"月あかりウィスプ・ラスエボ","paper-crane-spirit-lastevo":"ペーパーつる精霊・ラスエボ","gearbit-mouse-lastevo":"ギアビットねずみ・ラスエボ","hoshizora-penguin-lastevo":"ほしぞらペンギン・ラスエボ","sango-octopus-lastevo":"サンゴタコ・ラスエボ","yume-kurage-lastevo":"ゆめクラゲ・ラスエボ","kumo-whale-lastevo":"くもクジラ・ラスエボ","matcha-tanuki-lastevo":"まっちゃタヌキ・ラスエボ","haru-swallow-lastevo":"はるツバメ・ラスエボ","biribiri-eel-lastevo":"ビリビリウナギ・ラスエボ","yoru-glider-lastevo":"よるモモンガ・ラスエボ","nanahoshi-ladybug-lastevo":"ほしぼしテントウ・ラスエボ","kuwagata-stag-beetle-lastevo":"クワガタマン・ラスエボ","marshmallow-alpaca-lastevo":"マシュマロアルパカ・ラスエボ","nami-seagull-lastevo":"なみウミネコ・ラスエボ","tanpopo-fluff-fairy-lastevo":"たんぽぽワタゲ・ラスエボ","hikari-butterfly-lastevo":"ひかりチョウ・ラスエボ","yousei-shrimp-lastevo":"ようせいエビ・ラスエボ","kaze-cheetah-lastevo":"かぜチーター・ラスエボ","sumi-squid-lastevo":"すみイカ・ラスエボ","yume-koala-lastevo":"ゆめコアラ・ラスエボ","kamonohashi-platypus-lastevo":"ミズノハシ・ラスエボ","tane-hamster-lastevo":"たねハムスター・ラスエボ","yuyake-flamingo-lastevo":"ゆうやけフラミンゴ・ラスエボ","taiyo-meerkat-lastevo":"たいようミーアキャット・ラスエボ","onsen-capybara-lastevo":"おんせんカピバラ・ラスエボ","korogari-armadillo-lastevo":"ころがりアルマジロ・ラスエボ","rivet-bloom-beetle-lastevo":"リベットブルーム甲虫・ラスエボ","moon-rabbit-queen":"つきうさぎ女王（ボス）","volcano-turtle-king":"ようがんガメ王（ボス）","aurora-sky-whale":"オーロラクジラ（ボス）","desert-sphinx":"さばくスフィンクス（ボス）","ancient-treant":"こだいトレント（ボス）","storm-unicorn":"あらしユニコーン（ボス）","frost-swan-queen":"こおりハクチョウ女王（ボス）","golden-kabuto-emperor":"おうごんカブト皇帝（ボス）","abyss-kraken":"しんかいクラーケン（ボス）","clockwork-peacock":"ぜんまいクジャク（ボス）","glacier-fox-queen":"ひょうがキツネ女王（ボス）","tempest-albatross-king":"あらしアホウドリ王（ボス）","magma-cerberus":"ようがんケルベロス（ボス）","hitomoshiro":"ヒトモシロ","hitomoshiro-evolved":"ヒトモシロ・エボル","hitomoshiro-lastevo":"ヒトモシロ・ラスエボ","feather-nova":"フェザーノヴァ","feather-nova-evolved":"フェザーノヴァ・エボル","feather-nova-lastevo":"フェザーノヴァ・ラスエボ","youganga":"ヨウガンガ","youganga-evolved":"ヨウガンガ・エボル","youganga-lastevo":"ヨウガンガ・ラスエボ","hanabit":"ハナビット","hanabit-evolved":"ハナビット・エボル","hanabit-lastevo":"ハナビット・ラスエボ","higamba":"ヒガンバ","higamba-evolved":"ヒガンバ・エボル","higamba-lastevo":"ヒガンバ・ラスエボ","fuigon":"フイゴン","fuigon-evolved":"フイゴン・エボル","fuigon-lastevo":"フイゴン・ラスエボ","rousokuru":"ロウソクル","rousokuru-evolved":"ロウソクル・エボル","rousokuru-lastevo":"ロウソクル・ラスエボ","takibin":"タキビン","takibin-evolved":"タキビン・エボル","takibin-lastevo":"タキビン・ラスエボ","kumofuwa":"クモフワ","kumofuwa-evolved":"クモフワ・エボル","kumofuwa-lastevo":"クモフワ・ラスエボ","tatsumakin":"タツマキン","tatsumakin-evolved":"タツマキン・エボル","tatsumakin-lastevo":"タツマキン・ラスエボ","kazagurun":"カザグルン","kazagurun-evolved":"カザグルン・エボル","kazagurun-lastevo":"カザグルン・ラスエボ","orihiko":"オリヒコ","orihiko-evolved":"オリヒコ・エボル","orihiko-lastevo":"オリヒコ・ラスエボ","soyoribbon":"ソヨリボン","soyoribbon-evolved":"ソヨリボン・エボル","soyoribbon-lastevo":"ソヨリボン・ラスエボ","hanepen":"ハネペン","hanepen-evolved":"ハネペン・エボル","hanepen-lastevo":"ハネペン・ラスエボ","shabol":"シャボル","shabol-evolved":"シャボル・エボル","shabol-lastevo":"シャボル・ラスエボ","fuuringo":"フウリンゴ","fuuringo-evolved":"フウリンゴ・エボル","fuuringo-lastevo":"フウリンゴ・ラスエボ","houkiboshi":"ホウキボシ","houkiboshi-evolved":"ホウキボシ・エボル","houkiboshi-lastevo":"ホウキボシ・ラスエボ","inkron":"インクロン","inkron-evolved":"インクロン・エボル","inkron-lastevo":"インクロン・ラスエボ","kuronowa":"クロノワ","kuronowa-evolved":"クロノワ・エボル","kuronowa-lastevo":"クロノワ・ラスエボ","kasaneko":"カサネコ","kasaneko-evolved":"カサネコ・エボル","kasaneko-lastevo":"カサネコ・ラスエボ","mirajun":"ミラージュン","mirajun-evolved":"ミラージュン・エボル","mirajun-lastevo":"ミラージュン・ラスエボ","yumekuira":"ユメクイラ","yumekuira-evolved":"ユメクイラ・エボル","yumekuira-lastevo":"ユメクイラ・ラスエボ"};
const monsterGroupAssignments={"happa-squirrel-leafy":1,"hinoko-ember-newt":2,"kinoko-apple-mushroom":3,"komorin-little-night-bat":1,"koro-golem-pebble-golem":2,"mofu-wolf-frost-pup":3,"purun-little-magic-slime":1,"yukimaru-snow-puff":2,"acorn-leafy":3,"ember-frost-pup":1,"forest-puru":2,"moss-pebble-golem":3,"sakura-snow-puff":1,"sand-ember-newt":2,"snow-mushroom":3,"star-bat":1,"autumn-mushroom":2,"berry-leafy":3,"night-snow-puff":1,"rainy-bat":2,"spring-moss-pup":3,"sunset-puru":1,"sunstone-golem":2,"tidal-newt":3,"mizutama-kappa":1,"clover-mandragora":2,"coral-bubble-crab":3,"lantern-firefly":1,"thunder-spark-fox":2,"moon-moth":3,"cloud-rain-rabbit":1,"honeycomb-bee":2,"vine-chameleon":3,"pebble-ram":1,"ember-lantern-salamander":2,"dusk-feather-owl":3,"rainbow-shell-snail":1,"puddle-mudling":2,"shadow-crest-ferret":3,"bubblefin-frog":1,"peach-puff-panda":2,"sprout-shell-turtle":3,"ribbon-tailed-mouse":1,"honeydrop-bear":2,"shadow-crest-lynx":3,"cobalt-blade-mantis":1,"stormhorn-kid":2,"emberwing-raven":3,"frostfang-weasel":1,"ironleaf-panther":2,"prism-tail-drake":3,"thunderclaw-ram":1,"duskblade-fox":2,"glacier-crest-hawk":3,"skyfin-shark":1,"aurora-shell-lizard":2,"whispering-mask-imp":3,"lantern-eye-moth":1,"hollow-hat-scarecrow":2,"root-tangle-goblin":3,"pond-mirror-spirit":1,"shadow-puppet-cat":2,"moonlit-wisp":3,"candy-coral-slug":1,"cogwheel-beetle":2,"paper-crane-spirit":3,"mossy-porcupine":1,"violet-reef-seahorse":2,"gearbit-mouse":3,"steam-sprocket-mole":1,"rivet-bloom-beetle":2,"happa-squirrel-leafy-evolved":1,"hinoko-ember-newt-evolved":2,"kinoko-apple-mushroom-evolved":3,"komorin-little-night-bat-evolved":1,"koro-golem-pebble-golem-evolved":2,"mofu-wolf-frost-pup-evolved":3,"purun-little-magic-slime-evolved":1,"yukimaru-snow-puff-evolved":2,"acorn-leafy-evolved":3,"ember-frost-pup-evolved":1,"forest-puru-evolved":2,"moss-pebble-golem-evolved":3,"sakura-snow-puff-evolved":1,"sand-ember-newt-evolved":2,"snow-mushroom-evolved":3,"star-bat-evolved":1,"autumn-mushroom-evolved":2,"berry-leafy-evolved":3,"night-snow-puff-evolved":1,"rainy-bat-evolved":2,"spring-moss-pup-evolved":3,"sunset-puru-evolved":1,"sunstone-golem-evolved":2,"tidal-newt-evolved":3,"mizutama-kappa-evolved":1,"clover-mandragora-evolved":2,"coral-bubble-crab-evolved":3,"lantern-firefly-evolved":1,"thunder-spark-fox-evolved":2,"moon-moth-evolved":3,"cloud-rain-rabbit-evolved":1,"honeycomb-bee-evolved":2,"vine-chameleon-evolved":3,"pebble-ram-evolved":1,"ember-lantern-salamander-evolved":2,"dusk-feather-owl-evolved":3,"rainbow-shell-snail-evolved":1,"puddle-mudling-evolved":2,"bubblefin-frog-evolved":1,"candy-coral-slug-evolved":1,"cobalt-blade-mantis-evolved":1,"cogwheel-beetle-evolved":2,"duskblade-fox-evolved":2,"emberwing-raven-evolved":3,"frostfang-weasel-evolved":1,"glacier-crest-hawk-evolved":3,"hollow-hat-scarecrow-evolved":2,"honeydrop-bear-evolved":2,"ironleaf-panther-evolved":2,"lantern-eye-moth-evolved":1,"mossy-porcupine-evolved":1,"moonlit-wisp-evolved":3,"paper-crane-spirit-evolved":3,"peach-puff-panda-evolved":2,"pond-mirror-spirit-evolved":1,"prism-tail-drake-evolved":3,"ribbon-tailed-mouse-evolved":1,"root-tangle-goblin-evolved":3,"shadow-crest-ferret-evolved":3,"shadow-crest-lynx-evolved":3,"shadow-puppet-cat-evolved":2,"skyfin-shark-evolved":1,"sprout-shell-turtle-evolved":3,"stormhorn-kid-evolved":2,"thunderclaw-ram-evolved":1,"violet-reef-seahorse-evolved":2,"whispering-mask-imp-evolved":3,"aurora-shell-lizard-evolved":2,"gearbit-mouse-evolved":3,"steam-sprocket-mole-evolved":1,"rivet-bloom-beetle-evolved":2,"aqua-slime-king":1,"bakuretsu-boar":2,"crystal-golem":3,"forest-horn-king":1,"thunder-griffon":2,"twilight-cat-mage":3,"autumn-horn-king":1,"berry-boar-king":2,"dawn-cat-mage":3,"moon-crystal-golem":1,"solar-griffon-king":2,"tide-slime-king":3,"aurora-slime-king":1,"dream-cat-mage":2,"moss-ruin-horn-king":3,"prism-crystal-golem":1,"sky-ruin-griffon":2,"volcano-boar-king":3,"azure-sky-dragon":1,"flare-leo":2,"lumina-moon-phoenix":3,"crimson-inferno-dragon":1,"frost-crystal-lion":2,"eclipse-shadow-phoenix":3,"noxstella-star-eater":1,"coral-tide-serpent":2,"stormcloud-owl-king":3,"verdant-shell-titan":1,"amber-dune-scarab":2,"aurora-ice-moth":3,"void-moon-wyvern":1,"abyssal-mirror-leviathan":2,"gloomthorn-forest-titan":3,"nightveil-raven-king":1,"obsidian-comet-wyvern":2,"phantom-lantern-dragon":3,"ironclock-colossus":1,"magitech-gear-dragon":2,"hoshizora-penguin":4,"sango-octopus":4,"yume-kurage":4,"kumo-whale":4,"matcha-tanuki":4,"haru-swallow":4,"biribiri-eel":4,"yoru-glider":4,"nanahoshi-ladybug":4,"kuwagata-stag-beetle":4,"marshmallow-alpaca":4,"nami-seagull":4,"tanpopo-fluff-fairy":4,"hikari-butterfly":4,"yousei-shrimp":4,"kaze-cheetah":4,"sumi-squid":4,"yume-koala":4,"kamonohashi-platypus":4,"tane-hamster":4,"yuyake-flamingo":4,"taiyo-meerkat":4,"onsen-capybara":4,"korogari-armadillo":4,"hoshizora-penguin-evolved":4,"sango-octopus-evolved":4,"yume-kurage-evolved":4,"kumo-whale-evolved":4,"matcha-tanuki-evolved":4,"haru-swallow-evolved":4,"biribiri-eel-evolved":4,"yoru-glider-evolved":4,"nanahoshi-ladybug-evolved":4,"kuwagata-stag-beetle-evolved":4,"marshmallow-alpaca-evolved":4,"nami-seagull-evolved":4,"tanpopo-fluff-fairy-evolved":4,"hikari-butterfly-evolved":4,"yousei-shrimp-evolved":4,"kaze-cheetah-evolved":4,"sumi-squid-evolved":4,"yume-koala-evolved":4,"kamonohashi-platypus-evolved":4,"tane-hamster-evolved":4,"yuyake-flamingo-evolved":4,"taiyo-meerkat-evolved":4,"onsen-capybara-evolved":4,"korogari-armadillo-evolved":4,"happa-squirrel-leafy-lastevo":1,"hinoko-ember-newt-lastevo":2,"koro-golem-pebble-golem-lastevo":2,"mofu-wolf-frost-pup-lastevo":3,"purun-little-magic-slime-lastevo":1,"komorin-little-night-bat-lastevo":1,"ember-frost-pup-lastevo":1,"sakura-snow-puff-lastevo":1,"star-bat-lastevo":1,"night-snow-puff-lastevo":1,"sunset-puru-lastevo":1,"mizutama-kappa-lastevo":1,"lantern-firefly-lastevo":1,"cloud-rain-rabbit-lastevo":1,"pebble-ram-lastevo":1,"rainbow-shell-snail-lastevo":1,"bubblefin-frog-lastevo":1,"ribbon-tailed-mouse-lastevo":1,"cobalt-blade-mantis-lastevo":1,"frostfang-weasel-lastevo":1,"thunderclaw-ram-lastevo":1,"skyfin-shark-lastevo":1,"lantern-eye-moth-lastevo":1,"pond-mirror-spirit-lastevo":1,"candy-coral-slug-lastevo":1,"mossy-porcupine-lastevo":1,"steam-sprocket-mole-lastevo":1,"yukimaru-snow-puff-lastevo":2,"forest-puru-lastevo":2,"sand-ember-newt-lastevo":2,"autumn-mushroom-lastevo":2,"rainy-bat-lastevo":2,"sunstone-golem-lastevo":2,"clover-mandragora-lastevo":2,"thunder-spark-fox-lastevo":2,"honeycomb-bee-lastevo":2,"ember-lantern-salamander-lastevo":2,"puddle-mudling-lastevo":2,"peach-puff-panda-lastevo":2,"honeydrop-bear-lastevo":2,"stormhorn-kid-lastevo":2,"ironleaf-panther-lastevo":2,"duskblade-fox-lastevo":2,"aurora-shell-lizard-lastevo":2,"hollow-hat-scarecrow-lastevo":2,"shadow-puppet-cat-lastevo":2,"cogwheel-beetle-lastevo":2,"violet-reef-seahorse-lastevo":2,"kinoko-apple-mushroom-lastevo":3,"acorn-leafy-lastevo":3,"moss-pebble-golem-lastevo":3,"snow-mushroom-lastevo":3,"berry-leafy-lastevo":3,"spring-moss-pup-lastevo":3,"tidal-newt-lastevo":3,"coral-bubble-crab-lastevo":3,"moon-moth-lastevo":3,"vine-chameleon-lastevo":3,"dusk-feather-owl-lastevo":3,"shadow-crest-ferret-lastevo":3,"sprout-shell-turtle-lastevo":3,"shadow-crest-lynx-lastevo":3,"emberwing-raven-lastevo":3,"prism-tail-drake-lastevo":3,"glacier-crest-hawk-lastevo":3,"whispering-mask-imp-lastevo":3,"root-tangle-goblin-lastevo":3,"moonlit-wisp-lastevo":3,"paper-crane-spirit-lastevo":3,"gearbit-mouse-lastevo":3,"hoshizora-penguin-lastevo":4,"sango-octopus-lastevo":4,"yume-kurage-lastevo":4,"kumo-whale-lastevo":4,"matcha-tanuki-lastevo":4,"haru-swallow-lastevo":4,"biribiri-eel-lastevo":4,"yoru-glider-lastevo":4,"nanahoshi-ladybug-lastevo":4,"kuwagata-stag-beetle-lastevo":4,"marshmallow-alpaca-lastevo":4,"nami-seagull-lastevo":4,"tanpopo-fluff-fairy-lastevo":4,"hikari-butterfly-lastevo":4,"yousei-shrimp-lastevo":4,"kaze-cheetah-lastevo":4,"sumi-squid-lastevo":4,"yume-koala-lastevo":4,"kamonohashi-platypus-lastevo":4,"tane-hamster-lastevo":4,"yuyake-flamingo-lastevo":4,"taiyo-meerkat-lastevo":4,"onsen-capybara-lastevo":4,"korogari-armadillo-lastevo":4,"rivet-bloom-beetle-lastevo":2,"moon-rabbit-queen":4,"volcano-turtle-king":4,"aurora-sky-whale":4,"desert-sphinx":4,"ancient-treant":4,"storm-unicorn":4,"frost-swan-queen":4,"golden-kabuto-emperor":4,"abyss-kraken":4,"clockwork-peacock":4,"glacier-fox-queen":4,"tempest-albatross-king":4,"magma-cerberus":4,"hitomoshiro":5,"hitomoshiro-evolved":5,"hitomoshiro-lastevo":5,"feather-nova":5,"feather-nova-evolved":5,"feather-nova-lastevo":5,"youganga":5,"youganga-evolved":5,"youganga-lastevo":5,"hanabit":5,"hanabit-evolved":5,"hanabit-lastevo":5,"higamba":5,"higamba-evolved":5,"higamba-lastevo":5,"fuigon":5,"fuigon-evolved":5,"fuigon-lastevo":5,"rousokuru":5,"rousokuru-evolved":5,"rousokuru-lastevo":5,"takibin":5,"takibin-evolved":5,"takibin-lastevo":5,"kumofuwa":5,"kumofuwa-evolved":5,"kumofuwa-lastevo":5,"tatsumakin":5,"tatsumakin-evolved":5,"tatsumakin-lastevo":5,"kazagurun":5,"kazagurun-evolved":5,"kazagurun-lastevo":5,"orihiko":5,"orihiko-evolved":5,"orihiko-lastevo":5,"soyoribbon":5,"soyoribbon-evolved":5,"soyoribbon-lastevo":5,"hanepen":5,"hanepen-evolved":5,"hanepen-lastevo":5,"shabol":5,"shabol-evolved":5,"shabol-lastevo":5,"fuuringo":5,"fuuringo-evolved":5,"fuuringo-lastevo":5,"houkiboshi":5,"houkiboshi-evolved":5,"houkiboshi-lastevo":5,"inkron":5,"inkron-evolved":5,"inkron-lastevo":5,"kuronowa":5,"kuronowa-evolved":5,"kuronowa-lastevo":5,"kasaneko":5,"kasaneko-evolved":5,"kasaneko-lastevo":5,"mirajun":5,"mirajun-evolved":5,"mirajun-lastevo":5,"yumekuira":5,"yumekuira-evolved":5,"yumekuira-lastevo":5};
const monsterLabel=name=>monsterNamesJa[name]||name.replace(/-/g,' ');
const allFantasyMonsters=fantasyMonsterSets.flatMap(set=>set.names.map(name=>({name,set:set.label,path:set.path,label:monsterLabel(name),group:monsterGroupAssignments[name]||1})));
function randomItem(list){return list[Math.floor(Math.random()*list.length)];}
function setupFantasyPreview(){if(!previewBackground.options.length){previewPreset.innerHTML='<option value="free">自由に選ぶ</option>'+fantasyPresets.map(p=>'<option value="'+p.id+'">'+p.label+'</option>').join('');previewBackground.innerHTML=fantasyBackgrounds.map(([id,label])=>'<option value="'+id+'">'+label+'</option>').join('');previewCharacterSelect.innerHTML=fantasyCharacters.map(c=>'<option value="'+c.id+'">'+c.label+'（'+c.job+'）</option>').join('');previewMonsterSelect.innerHTML=allFantasyMonsters.map(m=>'<option value="'+m.name+'">'+m.label+'（'+m.set+'／グループ'+m.group+'）</option>').join('');previewBackground.value='forest';previewCharacterSelect.value='kai';previewMonsterSelect.value=allFantasyMonsters[0]?.name||'';}updatePreviewSelectState();renderFantasyPreview();}
function applyFantasyPreset(id){const p=fantasyPresets.find(x=>x.id===id);if(!p)return;previewBackground.value=p.background;previewCharacterMode.value=p.characterMode;previewCharacterAction.value=p.action;previewMonsterMode.value=p.monsterMode;previewMonsterSelect.value=p.monster;updatePreviewSelectState();renderFantasyPreview();}
function updatePreviewSelectState(){previewCharacterSelect.disabled=previewCharacterMode.value==='random';previewMonsterSelect.disabled=previewMonsterMode.value==='random';}
function renderFantasyPreview(){if(!previewStage||mode!=='fantasy')return;const c=previewCharacterMode.value==='random'?randomItem(fantasyCharacters):fantasyCharacters.find(x=>x.id===previewCharacterSelect.value)||fantasyCharacters[0];const m=previewMonsterMode.value==='random'?randomItem(allFantasyMonsters):allFantasyMonsters.find(x=>x.name===previewMonsterSelect.value)||allFantasyMonsters[0];const bg=previewBackground.value||'forest';const action=previewCharacterAction.value==='random'?randomItem(['standing','attack','damage','special']):previewCharacterAction.value;const characterFile=action==='standing'?c.standing:c.base+'-'+action;previewBackgroundImage.src='assets/web/fantasy/backgrounds/'+bg+'.webp';previewCharacterImage.dataset.action=action;previewCharacterImage.src=action==='standing'?'assets/web/fantasy/'+characterFile+'.webp':'assets/web/fantasy/'+action+'/'+characterFile+'.webp';previewMonsterImage.src='assets/web/fantasy/monsters/'+m.path.replace(/^monsters\//,'')+'/'+m.name+'.webp';previewCharacterImage.alt=c.label+' '+c.job;previewMonsterImage.alt=m.label;}
previewPreset?.addEventListener('change',()=>{if(previewPreset.value==='free')renderFantasyPreview();else applyFantasyPreset(previewPreset.value);});previewBackground?.addEventListener('change',()=>{previewPreset.value='free';renderFantasyPreview();});previewCharacterMode?.addEventListener('change',()=>{updatePreviewSelectState();renderFantasyPreview();});previewMonsterMode?.addEventListener('change',()=>{updatePreviewSelectState();renderFantasyPreview();});previewCharacterSelect?.addEventListener('change',renderFantasyPreview);previewMonsterSelect?.addEventListener('change',renderFantasyPreview);previewCharacterAction?.addEventListener('change',renderFantasyPreview);previewRandomize?.addEventListener('click',renderFantasyPreview);

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const base='assets/characters';
const webBase='assets/web/characters';
const webAssetPath=(id,type,name)=>`${webBase}/${id}/${type}/${name}.webp`;
const originalAssetPath=(id,type,name)=>`${base}/${id}/${type}/${name}.png`;
function renderCards(){if(mode==='monsters'||mode==='backgrounds'||mode==='items'||mode==='words'||mode==='toys'||mode==='history'||mode==='science'||mode==='medals'){grid.innerHTML='';return;}const list=mode==='fantasy'?fantasyCharacters:characters;grid.innerHTML=list.map((c,i)=>{const image=mode==='fantasy'?`assets/web/fantasy/${c.standing}.webp`:webAssetPath(c.id,'fullbody',c.fullbody.includes('waving')?'waving':c.fullbody[0]);const detail=mode==='fantasy'?`${c.job} / 立ち絵・ATTACK・DAMAGE・SPECIAL`:`${c.fullbody.length}ポーズ / ${c.expressions.length}表情`;return`<article class="character-card ${selected?.id===c.id?'selected':''}" data-id="${c.id}"><button class="character-button" type="button"><img class="character-image" src="${image}" alt="${c.label}"><div class="character-info"><div class="character-index">${mode==='fantasy'?'FANTASY':'CHARACTER'} ${String(i+1).padStart(2,'0')}</div><h3>${c.label}</h3><p>${detail}</p></div></button></article>`}).join('');}
function renderAssets(){if(!selected)return;const names=mode==='fantasy'?['立ち絵','ATTACK','DAMAGE','SPECIAL']:selected[tab].map(name=>name);assetGrid.innerHTML=names.map(name=>{const type=mode==='fantasy'?(name==='立ち絵'?'standing':name.toLowerCase()):tab;const fileBase=mode==='fantasy'&&type==='standing'?selected.standing:selected.base;const suffix=type==='standing'?'':`-${type}`;const webPath=mode==='fantasy'?(type==='standing'?`assets/web/fantasy/${fileBase}.webp`:`assets/web/fantasy/${type}/${fileBase}${suffix}.webp`):webAssetPath(selected.id,type,name);const originalPath=mode==='fantasy'?`assets/fantasy/${type==='standing'?'':`${type}/`}${fileBase}${suffix}.png`:originalAssetPath(selected.id,type,name);return`<button class="asset-item ${mode==='fantasy'?'fantasy-asset':''}" data-path="${webPath}" data-original="${originalPath}" data-label="${selected.label}・${name}"><img src="${webPath}" alt="${selected.label} ${name}"><span>${esc(name)}</span></button>`}).join('');count.textContent=`${names.length} files`;tabs.hidden=mode==='fantasy';}
function renderItems(){if(!itemsGrid)return;const cats=['all','学用品','生活・安全','体育・外遊び','音楽','理科・算数','季節・行事','食べ物','乗り物・まち','家庭科','図工','社会・地理','自然・生き物','学校生活・行事','気持ち・スタンプ','小物'];const catBox=document.querySelector('#itemCats');if(catBox){catBox.innerHTML=cats.map(c=>'<button class="chip'+((itemCat||'all')===c?' active':'')+'" data-item-cat="'+c+'" type="button">'+(c==='all'?'すべて':c)+'</button>').join('');}const list=schoolItems.filter(item=>!itemCat||itemCat==='all'||item.cat===itemCat);itemsCount.textContent=list.length===schoolItems.length?schoolItems.length+' files':list.length+' / '+schoolItems.length+' files';itemsGrid.innerHTML=list.map(item=>{const webPath=`assets/web/items/${item.id}.webp`;const originalPath=`assets/items/${item.id}.png`;return`<button class="item-card" data-path="${webPath}" data-original="${originalPath}" data-label="${item.label}"><img src="${webPath}" alt="${item.label}" loading="lazy"><span>${item.label}</span><small>${item.cat||'学用品'} / WebP・PNG</small></button>`;}).join('');}
const wordItems=[
  {id:'ame',label:'あめ'},
  {id:'inu',label:'いぬ'},
  {id:'uma',label:'うま'},
  {id:'ehon',label:'えほん'},
  {id:'ousama',label:'おうさま'},
  {id:'kaeru',label:'かえる'},
  {id:'kinoko',label:'きのこ'},
  {id:'kuma',label:'くま'},
  {id:'keito',label:'けいと'},
  {id:'koara',label:'こあら'},
  {id:'sakana',label:'さかな'},
  {id:'shika',label:'しか'},
  {id:'semi',label:'せみ'},
  {id:'sora',label:'そら'},
  {id:'tamago',label:'たまご'},
  {id:'chou',label:'ちょう'},
  {id:'tsuki',label:'つき'},
  {id:'tebukuro',label:'てぶくろ'},
  {id:'tora',label:'とら'},
  {id:'nashi',label:'なし'},
  {id:'niji',label:'にじ'},
  {id:'nuigurumi',label:'ぬいぐるみ'},
  {id:'neko',label:'ねこ'},
  {id:'norimono',label:'のりもの'},
  {id:'hana',label:'はな'},
  {id:'himawari',label:'ひまわり'},
  {id:'fune',label:'ふね'},
  {id:'hebi',label:'へび'},
  {id:'hoshi',label:'ほし'},
  {id:'mame',label:'まめ'},
  {id:'mimi',label:'みみ'},
  {id:'mushi',label:'むし'},
  {id:'megane',label:'めがね'},
  {id:'momo',label:'もも'},
  {id:'yama',label:'やま'},
  {id:'yuki',label:'ゆき'},
  {id:'yoru',label:'よる'},
  {id:'lion',label:'らいおん'},
  {id:'ribbon',label:'りぼん'},
  {id:'saru',label:'さる'},
  {id:'reizouko',label:'れいぞうこ'},
  {id:'rousoku',label:'ろうそく'},
  {id:'waffle',label:'わっふる'},
  {id:'ringo',label:'りんご'},
  {id:'ice',label:'アイス'},
  {id:'iruka',label:'イルカ'},
  {id:'wiener',label:'ウインナー'},
  {id:'apron',label:'エプロン'},
  {id:'oumu',label:'オウム'},
  {id:'camera',label:'カメラ'},
  {id:'kiwi',label:'キウイ'},
  {id:'cookie',label:'クッキー'},
  {id:'cake',label:'ケーキ'},
  {id:'cup',label:'コップ'},
  {id:'salad',label:'サラダ'},
  {id:'shimauma',label:'シマウマ'},
  {id:'surippa',label:'スリッパ'},
  {id:'sweater',label:'セーター'},
  {id:'socks',label:'ソックス'},
  {id:'taxi',label:'タクシー'},
  {id:'choco',label:'チョコ'},
  {id:'terebi',label:'テレビ'},
  {id:'tomato',label:'トマト'},
  {id:'nattsu',label:'ナッツ'},
  {id:'nyuusu',label:'ニュース'},
  {id:'canoe',label:'カヌー'},
  {id:'nekutai',label:'ネクタイ'},
  {id:'hamburger',label:'ハンバーガー'},
  {id:'hero',label:'ヒーロー'},
  {id:'fork',label:'フォーク'},
  {id:'helicopter',label:'ヘリコプター'},
  {id:'hotel',label:'ホテル'},
  {id:'mic',label:'マイク'},
  {id:'milk',label:'ミルク'},
  {id:'melon',label:'メロン'},
  {id:'monster',label:'モンスター'},
  {id:'yashi',label:'ヤシ'},
  {id:'unicorn',label:'ユニコーン'},
  {id:'yacht',label:'ヨット'},
  {id:'ruby',label:'ルビー'},
  {id:'lemon',label:'レモン'},
  {id:'robot',label:'ロボット'},
  {id:'pan',label:'パン'}
];
const toyItems=[
  {id:'plush-bear',label:'ミントくまちゃん',cat:'ぬいぐるみ'},
  {id:'plush-cat',label:'クリームねこちゃん',cat:'ぬいぐるみ'},
  {id:'plush-panda',label:'ふわふわパンダ',cat:'ぬいぐるみ'},
  {id:'plush-hamster',label:'ほっぺハムスター',cat:'ぬいぐるみ'},
  {id:'plush-sheep',label:'わたあめひつじ',cat:'ぬいぐるみ'},
  {id:'plush-otter',label:'かわうそちゃん',cat:'ぬいぐるみ'},
  {id:'plush-bunny',label:'ぽかぽかうさぎ',cat:'ぬいぐるみ'},
  {id:'plush-dog',label:'もこもこわんこ',cat:'ぬいぐるみ'},
  {id:'plush-fox',label:'あんずキツネ',cat:'ぬいぐるみ'},
  {id:'plush-koala',label:'ミントコアラ',cat:'ぬいぐるみ'},
  {id:'plush-squirrel',label:'どんぐりリス',cat:'ぬいぐるみ'},
  {id:'plush-hedgehog',label:'まるまるハリネズミ',cat:'ぬいぐるみ'},
  {id:'plush-alpaca',label:'もふもふアルパカ',cat:'ぬいぐるみ'},
  {id:'plush-penguin',label:'そらいろペンギン',cat:'ぬいぐるみ'},
  {id:'plush-dino',label:'ミントきょうりゅう',cat:'ぬいぐるみ'},
  {id:'plush-owl',label:'おひるねフクロウ',cat:'ぬいぐるみ'},
  {id:'plush-whale',label:'みずいろクジラ',cat:'ぬいぐるみ'},
  {id:'plush-unicorn',label:'ゆめかわユニコーン',cat:'ぬいぐるみ'},
  {id:'plush-seal',label:'しろいろアザラシ',cat:'ぬいぐるみ'},
  {id:'plush-redpanda',label:'しましまレッサーパンダ',cat:'ぬいぐるみ'},
  {id:'vehicle-train',label:'オレンジきかんしゃ',cat:'のりもの'},
  {id:'vehicle-bus',label:'ひだまりバス',cat:'のりもの'},
  {id:'vehicle-taxi',label:'きいろタクシー',cat:'のりもの'},
  {id:'vehicle-scooter',label:'ミントスクーター',cat:'のりもの'},
  {id:'vehicle-tractor',label:'はたけのトラクター',cat:'のりもの'},
  {id:'vehicle-police',label:'まもりパトカー',cat:'のりもの'},
  {id:'vehicle-plane',label:'あおぞらプロペラ機',cat:'のりもの'},
  {id:'vehicle-ship',label:'そらいろフェリー',cat:'のりもの'},
  {id:'vehicle-ambulance',label:'あんしんきゅうきゅうしゃ',cat:'のりもの'},
  {id:'vehicle-heli',label:'そらとぶヘリコプター',cat:'のりもの'},
  {id:'vehicle-cruiser',label:'きらめきヨット',cat:'のりもの'},
  {id:'vehicle-excavator',label:'きいろショベルカー',cat:'のりもの'},
  {id:'vehicle-mixer',label:'くるくるミキサー車',cat:'のりもの'},
  {id:'vehicle-car',label:'サンシャインレーサー',cat:'のりもの'},
  {id:'vehicle-firetruck',label:'オレンジしょうぼうしゃ',cat:'のりもの'},
  {id:'vehicle-submarine',label:'うみのせんすいかん',cat:'のりもの'},
  {id:'vehicle-balloon',label:'にじいろききゅう',cat:'のりもの'},
  {id:'vehicle-cablecar',label:'やまのロープウェイ',cat:'のりもの'},
  {id:'vehicle-blimp',label:'ぷかぷかひこうせん',cat:'のりもの'},
  {id:'vehicle-tram',label:'ちんちんでんしゃ',cat:'のりもの'},
  {id:'mega-rocket',label:'ギガロケット',cat:'うちゅう・メカ'},
  {id:'mega-shinkansen',label:'ちょうそくリニア',cat:'うちゅう・メカ'},
  {id:'mega-rover',label:'げつめんたんさしゃ',cat:'うちゅう・メカ'},
  {id:'mega-drill',label:'ちていドリルマシン',cat:'うちゅう・メカ'},
  {id:'mega-shuttle',label:'スペースシャトル',cat:'うちゅう・メカ'},
  {id:'mega-pod',label:'たんさポッド',cat:'うちゅう・メカ'},
  {id:'mega-ufo',label:'ほしぞらUFO',cat:'うちゅう・メカ'},
  {id:'mega-satellite',label:'まんてん人工えいせい',cat:'うちゅう・メカ'},
  {id:'mega-starship',label:'ぎんがクルーザー',cat:'うちゅう・メカ'},
  {id:'mega-telescope',label:'うちゅうぼうえんきょう',cat:'うちゅう・メカ'},
  {id:'mega-lander',label:'ほしおりランダー',cat:'うちゅう・メカ'},
  {id:'mega-crane',label:'きょだいクレーンメカ',cat:'うちゅう・メカ'},
  {id:'mega-sub',label:'しんかいタイタン',cat:'うちゅう・メカ'},
  {id:'mega-mech',label:'きょだいギアロボ',cat:'うちゅう・メカ'},
  {id:'mega-station',label:'うちゅうステーション',cat:'うちゅう・メカ'},
  {id:'mega-carrier',label:'くうちゅうぼかん',cat:'うちゅう・メカ'},
  {id:'mega-dragon',label:'メカスタードラゴン',cat:'うちゅう・メカ'},
  {id:'mega-fortress',label:'ぎんがのとりで',cat:'うちゅう・メカ'},
  {id:'mega-phoenix',label:'メカフェニックス',cat:'うちゅう・メカ'},
  {id:'mega-base',label:'ムーンベース',cat:'うちゅう・メカ'},
  {id:'robot-mint',label:'ぜんまいミントロボ',cat:'ロボット'},
  {id:'robot-dog',label:'メカわんこ',cat:'ロボット'},
  {id:'robot-cat',label:'メカにゃんこ',cat:'ロボット'},
  {id:'robot-gardener',label:'おはなばたけロボ',cat:'ロボット'},
  {id:'robot-clock',label:'めざましロボ',cat:'ロボット'},
  {id:'robot-bee',label:'みつばちロボ',cat:'ロボット'},
  {id:'robot-coral',label:'たんけんコーラルロボ',cat:'ロボット'},
  {id:'robot-chef',label:'パティシエロボ',cat:'ロボット'},
  {id:'robot-painter',label:'おえかきロボ',cat:'ロボット'},
  {id:'robot-doctor',label:'お医者さんロボ',cat:'ロボット'},
  {id:'robot-train',label:'ミニきかんしゃロボ',cat:'ロボット'},
  {id:'robot-penguin',label:'こおりペンギンロボ',cat:'ロボット'},
  {id:'robot-baker',label:'パンやさんロボ',cat:'ロボット'},
  {id:'robot-gold',label:'きんのはぐるまロボ',cat:'ロボット'},
  {id:'robot-music',label:'メロディロボ',cat:'ロボット'},
  {id:'robot-astronaut',label:'うちゅうロボ',cat:'ロボット'},
  {id:'robot-owl',label:'けいさんフクロウロボ',cat:'ロボット'},
  {id:'robot-star',label:'キラキラほしロボ',cat:'ロボット'},
  {id:'robot-frog',label:'ぴょんぴょんカエルロボ',cat:'ロボット'},
  {id:'robot-knight',label:'ナイトシールドロボ',cat:'ロボット'},
  {id:'block-castle',label:'つみきのおしろ',cat:'ブロック'},
  {id:'block-house',label:'ひだまりの家',cat:'ブロック'},
  {id:'block-tree',label:'つみきのたいぼく',cat:'ブロック'},
  {id:'block-arch',label:'おほしさまゲート',cat:'ブロック'},
  {id:'block-shop',label:'おもちゃやさん',cat:'ブロック'},
  {id:'block-train-station',label:'つみきえきしゃ',cat:'ブロック'},
  {id:'block-pyramid',label:'カラフルピラミッド',cat:'ブロック'},
  {id:'block-tower',label:'とけいだいタワー',cat:'ブロック'},
  {id:'block-lighthouse',label:'うみのとうだい',cat:'ブロック'},
  {id:'block-rocket',label:'つみきロケット',cat:'ブロック'},
  {id:'block-ship',label:'つみきのはんせん',cat:'ブロック'},
  {id:'block-barn',label:'まきばのぼうしゃ',cat:'ブロック'},
  {id:'block-carousel',label:'つみきゆうえんち',cat:'ブロック'},
  {id:'block-bridge',label:'にじいろアーチばし',cat:'ブロック'},
  {id:'block-windmill',label:'かざぐるま風車',cat:'ブロック'},
  {id:'block-ferris',label:'つみきかんらんしゃ',cat:'ブロック'},
  {id:'block-pagoda',label:'ごじゅうのとう',cat:'ブロック'},
  {id:'block-garden',label:'はこにわガーデン',cat:'ブロック'},
  {id:'block-observatory',label:'ほしみてんもんだい',cat:'ブロック'},
  {id:'block-aquarium',label:'つみきすいぞくかん',cat:'ブロック'},
  {id:'wonder-globe',label:'おほしさまスノードーム',cat:'ふしぎ'},
  {id:'wonder-kaleidoscope',label:'きらきらまんげきょう',cat:'ふしぎ'},
  {id:'wonder-prism',label:'にじいろプリズム',cat:'ふしぎ'},
  {id:'wonder-mobile',label:'そらのモビール',cat:'ふしぎ'},
  {id:'wonder-jackbox',label:'びっくりミュージックボックス',cat:'ふしぎ'},
  {id:'wonder-terracube',label:'ひかりのキューブ',cat:'ふしぎ'},
  {id:'wonder-top',label:'にじいろコマ',cat:'ふしぎ'},
  {id:'wonder-hourglass',label:'きんのすなどけい',cat:'ふしぎ'},
  {id:'wonder-pendulum',label:'ふしぎふりこ',cat:'ふしぎ'},
  {id:'wonder-lantern',label:'ほしあかりランタン',cat:'ふしぎ'},
  {id:'wonder-chime',label:'かぜのウインドチャイム',cat:'ふしぎ'},
  {id:'wonder-marionette',label:'おどるピエロ人形',cat:'ふしぎ'},
  {id:'wonder-magicbook',label:'とびだすまほうのえほん',cat:'ふしぎ'},
  {id:'wonder-musicbox',label:'ほしぞらオルゴール',cat:'ふしぎ'},
  {id:'wonder-carousel',label:'ゆめいろメリーゴーランド',cat:'ふしぎ'},
  {id:'wonder-orrery',label:'わくせいもけい',cat:'ふしぎ'},
  {id:'wonder-compass',label:'ゆめみるらしんばん',cat:'ふしぎ'},
  {id:'wonder-crystal',label:'きらめきクリスタルたま',cat:'ふしぎ'},
  {id:'wonder-dreamcatcher',label:'ゆめいろドリームキャッチャー',cat:'ふしぎ'},
  {id:'wonder-aurora-jar',label:'オーロラのまほうびん',cat:'ふしぎ'},
  {id:'master-starter-badge',label:'きらきら3れんぞくバッジ',cat:'マスター'},
  {id:'master-medal-bronze',label:'はじまりのギアメダル',cat:'マスター'},
  {id:'master-trophy-streak5',label:'きらめき5れんぞくトロフィー',cat:'マスター'},
  {id:'master-toolbox',label:'しょくにんのこうぐばこ',cat:'マスター'},
  {id:'master-silver-key',label:'ぎんいろギアのかぎ',cat:'マスター'},
  {id:'master-crown-mint',label:'ミントおうかん',cat:'マスター'},
  {id:'master-trophy-streak10',label:'ひかりの10れんぞくカップ',cat:'マスター'},
  {id:'master-compass',label:'ぜんエリアたんけんコンパス',cat:'マスター'},
  {id:'master-star-ribbon',label:'ほしぞらリボンロゼット',cat:'マスター'},
  {id:'master-clockwork-owl',label:'はかせのぜんまいフクロウ',cat:'マスター'},
  {id:'master-trophy-streak15',label:'ミラクル15れんぞくトロフィー',cat:'マスター'},
  {id:'master-gear-lantern',label:'マスターギアランタン',cat:'マスター'},
  {id:'master-rainbow-gear',label:'にじいろマスターギア',cat:'マスター'},
  {id:'master-trophy-streak20',label:'スーパー20れんぞくカップ',cat:'マスター'},
  {id:'master-clockwork-bell',label:'しあわせのぜんまいベル',cat:'マスター'},
  {id:'master-crystal-factory',label:'クリスタルミニこうじょう',cat:'マスター'},
  {id:'master-golden-gearmaru',label:'おうごんのギアまる像',cat:'マスター'},
  {id:'master-trophy-streak30',label:'レジェンド30れんぞくおうかん',cat:'マスター'},
  {id:'master-diamond-gear',label:'ダイヤのスーパーギア',cat:'マスター'},
  {id:'master-galaxy-globe',label:'ぎんがマスタースノードーム',cat:'マスター'},
  {id:'kaiju-baby-dragon',label:'ちびファイヤードラゴン',cat:'かいじゅう'},
  {id:'kaiju-kappa',label:'ミントかっぱ',cat:'かいじゅう'},
  {id:'kaiju-pegasus',label:'そらいろペガサス',cat:'かいじゅう'},
  {id:'kaiju-star-slime',label:'ほしくずスライム',cat:'かいじゅう'},
  {id:'kaiju-thunder-kitsune',label:'いなずま九尾キツネ',cat:'かいじゅう'},
  {id:'kaiju-golem',label:'つみきゴーレム',cat:'かいじゅう'},
  {id:'kaiju-griffin',label:'おうごんグリフォン',cat:'かいじゅう'},
  {id:'kaiju-sea-serpent',label:'うみのリヴァイアサン',cat:'かいじゅう'},
  {id:'kaiju-tengu',label:'そらとぶてんぐちゃん',cat:'かいじゅう'},
  {id:'kaiju-cerberus',label:'みつごケルベロス',cat:'かいじゅう'},
  {id:'kaiju-kirin',label:'にじいろキリン獣',cat:'かいじゅう'},
  {id:'kaiju-mecha-rex',label:'ギガかいじゅうレックス',cat:'かいじゅう'},
  {id:'kaiju-cosmic-leviathan',label:'ぎんがクジラ神',cat:'かいじゅう'},
  {id:'kaiju-crystal-phoenix',label:'クリスタルフェニックス',cat:'かいじゅう'},
  {id:'kaiju-stone-tortoise',label:'しまのげんぶ',cat:'かいじゅう'},
  {id:'kaiju-star-unicorn',label:'ほしぞらペガコーン',cat:'かいじゅう'},
  {id:'kaiju-raijin-lion',label:'らいじんシーサー',cat:'かいじゅう'},
  {id:'kaiju-wind-dragon',label:'そらのかぜドラゴン',cat:'かいじゅう'},
  {id:'kaiju-king-kaiju',label:'だいおうカイジュウ',cat:'かいじゅう'},
  {id:'kaiju-rainbow-bahamut',label:'でんせつのにじドラゴン',cat:'かいじゅう'},
  {id:'gearmaru-idle',label:'ギアまる・通常',cat:'ギアまる'},
  {id:'gearmaru-happy',label:'ギアまる・よろこぶ',cat:'ギアまる'},
  {id:'gearmaru-hint',label:'ギアまる・ヒント',cat:'ギアまる'},
  {id:'gearmaru-encourage',label:'ギアまる・はげます',cat:'ギアまる'}
];
const scienceItems=[
  {id:'sci_a01',label:'豆電球',cat:'エネルギー'},
  {id:'sci_a02',label:'乾電池',cat:'エネルギー'},
  {id:'sci_a03',label:'棒磁石',cat:'エネルギー'},
  {id:'sci_a04',label:'電磁石',cat:'エネルギー'},
  {id:'sci_a05',label:'検流計',cat:'エネルギー'},
  {id:'sci_a06',label:'虫眼鏡',cat:'エネルギー'},
  {id:'sci_a07',label:'鏡',cat:'エネルギー'},
  {id:'sci_a08',label:'振り子',cat:'エネルギー'},
  {id:'sci_a09',label:'てこ',cat:'エネルギー'},
  {id:'sci_a10',label:'光電池',cat:'エネルギー'},
  {id:'sci_a11',label:'手回し発電機',cat:'エネルギー'},
  {id:'sci_a12',label:'音叉',cat:'エネルギー'},
  {id:'sci_a13',label:'ばねばかり',cat:'エネルギー'},
  {id:'sci_a14',label:'ものさし',cat:'エネルギー'},
  {id:'sci_a15',label:'巻尺',cat:'エネルギー'},
  {id:'sci_a16',label:'ストップウォッチ',cat:'エネルギー'},
  {id:'sci_a17',label:'スイッチ',cat:'エネルギー'},
  {id:'sci_a18',label:'導線',cat:'エネルギー'},
  {id:'sci_a19',label:'電流計',cat:'エネルギー'},
  {id:'sci_a20',label:'電圧計',cat:'エネルギー'},
  {id:'sci_a21',label:'電気回路',cat:'エネルギー'},
  {id:'sci_a22',label:'直列つなぎ・並列つなぎ',cat:'エネルギー'},
  {id:'sci_a23',label:'電流',cat:'エネルギー'},
  {id:'sci_a24',label:'コイル',cat:'エネルギー'},
  {id:'sci_a25',label:'モーター',cat:'エネルギー'},
  {id:'sci_a26',label:'N極・S極',cat:'エネルギー'},
  {id:'sci_a27',label:'磁石の極のはたらき',cat:'エネルギー'},
  {id:'sci_a28',label:'磁力',cat:'エネルギー'},
  {id:'sci_a29',label:'力',cat:'エネルギー'},
  {id:'sci_a30',label:'ばねののび',cat:'エネルギー'},
  {id:'sci_a31',label:'摩擦',cat:'エネルギー'},
  {id:'sci_a32',label:'支点・力点・作用点',cat:'エネルギー'},
  {id:'sci_a33',label:'光',cat:'エネルギー'},
  {id:'sci_a34',label:'光の反射',cat:'エネルギー'},
  {id:'sci_a35',label:'光の色',cat:'エネルギー'},
  {id:'sci_a36',label:'光を集める',cat:'エネルギー'},
  {id:'sci_a37',label:'影',cat:'エネルギー'},
  {id:'sci_a38',label:'音',cat:'エネルギー'},
  {id:'sci_a39',label:'振動',cat:'エネルギー'},
  {id:'sci_a40',label:'音の大きさ',cat:'エネルギー'},
  {id:'sci_a41',label:'音の高さ',cat:'エネルギー'},
  {id:'sci_a42',label:'音の伝わり方',cat:'エネルギー'},
  {id:'sci_a43',label:'発光ダイオード（LED）',cat:'エネルギー'},
  {id:'sci_a44',label:'エネルギーの変換',cat:'エネルギー'},
  {id:'sci_a45',label:'再生可能エネルギー',cat:'エネルギー'},
  {id:'sci_b01',label:'メスシリンダー',cat:'粒子'},
  {id:'sci_b02',label:'ビーカー',cat:'粒子'},
  {id:'sci_b03',label:'試験管',cat:'粒子'},
  {id:'sci_b04',label:'ろうと',cat:'粒子'},
  {id:'sci_b05',label:'電子てんびん',cat:'粒子'},
  {id:'sci_b06',label:'実験用ガスコンロ',cat:'粒子'},
  {id:'sci_b07',label:'アルコール温度計',cat:'粒子'},
  {id:'sci_b08',label:'リトマス紙',cat:'粒子'},
  {id:'sci_b09',label:'石灰水',cat:'粒子'},
  {id:'sci_b10',label:'気体検知管',cat:'粒子'},
  {id:'sci_b11',label:'蒸発皿',cat:'粒子'},
  {id:'sci_b12',label:'注射器',cat:'粒子'},
  {id:'sci_b13',label:'計量カップ',cat:'粒子'},
  {id:'sci_b14',label:'試験管立て',cat:'粒子'},
  {id:'sci_b15',label:'アルコールランプ',cat:'粒子'},
  {id:'sci_b16',label:'三脚',cat:'粒子'},
  {id:'sci_b17',label:'金網',cat:'粒子'},
  {id:'sci_b18',label:'ガラス棒',cat:'粒子'},
  {id:'sci_b19',label:'水蒸気',cat:'粒子'},
  {id:'sci_b20',label:'蒸発',cat:'粒子'},
  {id:'sci_b21',label:'融解',cat:'粒子'},
  {id:'sci_b22',label:'凝固',cat:'粒子'},
  {id:'sci_b23',label:'固体・液体・気体',cat:'粒子'},
  {id:'sci_b24',label:'状態変化',cat:'粒子'},
  {id:'sci_b25',label:'沸騰',cat:'粒子'},
  {id:'sci_b26',label:'水の蒸発と凝結',cat:'粒子'},
  {id:'sci_b27',label:'溶解',cat:'粒子'},
  {id:'sci_b28',label:'食塩',cat:'粒子'},
  {id:'sci_b29',label:'砂糖',cat:'粒子'},
  {id:'sci_b30',label:'水溶液',cat:'粒子'},
  {id:'sci_b31',label:'鉄の性質',cat:'粒子'},
  {id:'sci_b32',label:'金属',cat:'粒子'},
  {id:'sci_b33',label:'ろ過',cat:'粒子'},
  {id:'sci_b34',label:'蒸発させる',cat:'粒子'},
  {id:'sci_b35',label:'飽和水溶液',cat:'粒子'},
  {id:'sci_b36',label:'溶解度',cat:'粒子'},
  {id:'sci_b37',label:'結晶',cat:'粒子'},
  {id:'sci_b38',label:'溶ける量',cat:'粒子'},
  {id:'sci_b39',label:'化学変化',cat:'粒子'},
  {id:'sci_b40',label:'さび',cat:'粒子'},
  {id:'sci_b41',label:'燃焼',cat:'粒子'},
  {id:'sci_b42',label:'ろうの変化',cat:'粒子'},
  {id:'sci_b43',label:'温度',cat:'粒子'},
  {id:'sci_b44',label:'熱の伝わり方',cat:'粒子'},
  {id:'sci_b45',label:'熱の伝わりやすさ',cat:'粒子'},
  {id:'sci_b46',label:'対流',cat:'粒子'},
  {id:'sci_b47',label:'熱による体積変化',cat:'粒子'},
  {id:'sci_b48',label:'膨張',cat:'粒子'},
  {id:'sci_b49',label:'収縮',cat:'粒子'},
  {id:'sci_b50',label:'酸性雨',cat:'粒子'},
  {id:'sci_c01',label:'顕微鏡',cat:'生命'},
  {id:'sci_c02',label:'解剖顕微鏡',cat:'生命'},
  {id:'sci_c03',label:'モンシロチョウ',cat:'生命'},
  {id:'sci_c04',label:'ヒマワリ',cat:'生命'},
  {id:'sci_c05',label:'アサガオ',cat:'生命'},
  {id:'sci_c06',label:'メダカ',cat:'生命'},
  {id:'sci_c07',label:'ツバメ',cat:'生命'},
  {id:'sci_c08',label:'ヘチマ',cat:'生命'},
  {id:'sci_c09',label:'心臓',cat:'生命'},
  {id:'sci_c10',label:'肺',cat:'生命'},
  {id:'sci_c11',label:'胃',cat:'生命'},
  {id:'sci_c12',label:'気孔',cat:'生命'},
  {id:'sci_c13',label:'ホウセンカ',cat:'生命'},
  {id:'sci_c14',label:'サクラ',cat:'生命'},
  {id:'sci_c15',label:'インゲンマメ',cat:'生命'},
  {id:'sci_c16',label:'タンポポ',cat:'生命'},
  {id:'sci_c17',label:'ジャガイモ',cat:'生命'},
  {id:'sci_c18',label:'アブラナ',cat:'生命'},
  {id:'sci_c19',label:'カブトムシ',cat:'生命'},
  {id:'sci_c20',label:'トノサマバッタ',cat:'生命'},
  {id:'sci_c21',label:'アゲハチョウ',cat:'生命'},
  {id:'sci_c22',label:'カエル',cat:'生命'},
  {id:'sci_c23',label:'ミジンコ',cat:'生命'},
  {id:'sci_c24',label:'ほねと関節',cat:'生命'},
  {id:'sci_c25',label:'筋肉',cat:'生命'},
  {id:'sci_c26',label:'小腸・大腸',cat:'生命'},
  {id:'sci_c27',label:'じん臓',cat:'生命'},
  {id:'sci_c28',label:'だ液',cat:'生命'},
  {id:'sci_c29',label:'胎児とへそのお',cat:'生命'},
  {id:'sci_c30',label:'双眼実体顕微鏡',cat:'生命'},
  {id:'sci_c31',label:'虫取り網',cat:'生命'},
  {id:'sci_c32',label:'ピンセット',cat:'生命'},
  {id:'sci_c33',label:'シャーレ',cat:'生命'},
  {id:'sci_c34',label:'スライドガラス',cat:'生命'},
  {id:'sci_c35',label:'カバーガラス',cat:'生命'},
  {id:'sci_c36',label:'スポイト',cat:'生命'},
  {id:'sci_c37',label:'解剖皿',cat:'生命'},
  {id:'sci_c38',label:'根',cat:'生命'},
  {id:'sci_c39',label:'茎',cat:'生命'},
  {id:'sci_c40',label:'葉',cat:'生命'},
  {id:'sci_c41',label:'花',cat:'生命'},
  {id:'sci_c42',label:'花粉',cat:'生命'},
  {id:'sci_c43',label:'種子',cat:'生命'},
  {id:'sci_c44',label:'子葉',cat:'生命'},
  {id:'sci_c45',label:'果実',cat:'生命'},
  {id:'sci_c46',label:'光合成',cat:'生命'},
  {id:'sci_c47',label:'蒸散',cat:'生命'},
  {id:'sci_c48',label:'トンボ',cat:'生命'},
  {id:'sci_c49',label:'テントウムシ',cat:'生命'},
  {id:'sci_c50',label:'セミ',cat:'生命'},
  {id:'sci_c51',label:'ミミズ',cat:'生命'},
  {id:'sci_c52',label:'魚の体',cat:'生命'},
  {id:'sci_c53',label:'鳥の体',cat:'生命'},
  {id:'sci_c54',label:'ほ乳類の体',cat:'生命'},
  {id:'sci_c55',label:'肝臓',cat:'生命'},
  {id:'sci_c56',label:'脳',cat:'生命'},
  {id:'sci_c57',label:'血液',cat:'生命'},
  {id:'sci_c58',label:'さなぎ',cat:'生命'},
  {id:'sci_c59',label:'おたまじゃくし',cat:'生命'},
  {id:'sci_c60',label:'発芽',cat:'生命'},
  {id:'sci_c61',label:'受粉',cat:'生命'},
  {id:'sci_c62',label:'食物連鎖',cat:'生命'},
  {id:'sci_c63',label:'分解者',cat:'生命'},
  {id:'sci_c64',label:'呼吸',cat:'生命'},
  {id:'sci_c65',label:'消化',cat:'生命'},
  {id:'sci_c66',label:'血液の循環',cat:'生命'},
  {id:'sci_c67',label:'水の通り道',cat:'生命'},
  {id:'sci_c68',label:'食物網',cat:'生命'},
  {id:'sci_c69',label:'生態系',cat:'生命'},
  {id:'sci_c70',label:'外来種',cat:'生命'},
  {id:'sci_c71',label:'生物多様性',cat:'生命'},
  {id:'sci_c72',label:'環境保全',cat:'生命'},
  {id:'sci_c73',label:'水質調査',cat:'生命'},
  {id:'sci_d01',label:'方位磁針',cat:'地球'},
  {id:'sci_d02',label:'星座早見',cat:'地球'},
  {id:'sci_d03',label:'百葉箱',cat:'地球'},
  {id:'sci_d04',label:'積乱雲',cat:'地球'},
  {id:'sci_d05',label:'台風',cat:'地球'},
  {id:'sci_d06',label:'地層',cat:'地球'},
  {id:'sci_d07',label:'化石',cat:'地球'},
  {id:'sci_d08',label:'火山',cat:'地球'},
  {id:'sci_d09',label:'太陽',cat:'地球'},
  {id:'sci_d10',label:'月の満ち欠け',cat:'地球'},
  {id:'sci_d11',label:'オリオン座',cat:'地球'},
  {id:'sci_d12',label:'流れる水のはたらき',cat:'地球'},
  {id:'sci_d13',label:'ひなたとひかげ',cat:'地球'},
  {id:'sci_d14',label:'雲の動きと天気',cat:'地球'},
  {id:'sci_d15',label:'雨量ます',cat:'地球'},
  {id:'sci_d16',label:'アメダス',cat:'地球'},
  {id:'sci_d17',label:'露と結露',cat:'地球'},
  {id:'sci_d18',label:'雨水のゆくえ',cat:'地球'},
  {id:'sci_d19',label:'れき・砂・どろ',cat:'地球'},
  {id:'sci_d20',label:'たい積岩',cat:'地球'},
  {id:'sci_d21',label:'地震と断層',cat:'地球'},
  {id:'sci_d22',label:'火山灰',cat:'地球'},
  {id:'sci_d23',label:'かげの動き',cat:'地球'},
  {id:'sci_d24',label:'遮光板',cat:'地球'},
  {id:'sci_d25',label:'夏の大三角',cat:'地球'},
  {id:'sci_d26',label:'北斗七星と北極星',cat:'地球'},
  {id:'sci_d27',label:'地球',cat:'地球'},
  {id:'sci_d28',label:'日食と月食',cat:'地球'},
  {id:'sci_d29',label:'日時計',cat:'地球'},
  {id:'sci_d30',label:'雨量計',cat:'地球'},
  {id:'sci_d31',label:'風向計',cat:'地球'},
  {id:'sci_d32',label:'風速計',cat:'地球'},
  {id:'sci_d33',label:'天体望遠鏡',cat:'地球'},
  {id:'sci_d34',label:'雲',cat:'地球'},
  {id:'sci_d35',label:'巻雲',cat:'地球'},
  {id:'sci_d36',label:'雲の量',cat:'地球'},
  {id:'sci_d37',label:'風向',cat:'地球'},
  {id:'sci_d38',label:'風',cat:'地球'},
  {id:'sci_d39',label:'雨',cat:'地球'},
  {id:'sci_d40',label:'雪',cat:'地球'},
  {id:'sci_d41',label:'水の循環',cat:'地球'},
  {id:'sci_d42',label:'川',cat:'地球'},
  {id:'sci_d43',label:'川原の石',cat:'地球'},
  {id:'sci_d44',label:'堆積',cat:'地球'},
  {id:'sci_d45',label:'れき',cat:'地球'},
  {id:'sci_d46',label:'砂',cat:'地球'},
  {id:'sci_d47',label:'どろ',cat:'地球'},
  {id:'sci_d48',label:'しま模様',cat:'地球'},
  {id:'sci_d49',label:'火成岩',cat:'地球'},
  {id:'sci_d50',label:'月',cat:'地球'},
  {id:'sci_d51',label:'新月',cat:'地球'},
  {id:'sci_d52',label:'満月',cat:'地球'},
  {id:'sci_d53',label:'月と太陽の位置関係',cat:'地球'},
  {id:'sci_d54',label:'星',cat:'地球'},
  {id:'sci_d55',label:'星座',cat:'地球'},
  {id:'sci_d56',label:'太陽系',cat:'地球'},
  {id:'sci_d57',label:'温室効果',cat:'地球'},
  {id:'sci_d58',label:'地球温暖化',cat:'地球'},
  {id:'sci_d59',label:'洪水',cat:'地球'},
  {id:'sci_d60',label:'土砂災害',cat:'地球'},
  {id:'sci_d61',label:'津波',cat:'地球'},
  {id:'sci_d62',label:'ハザードマップ',cat:'地球'},
  {id:'sci_d63',label:'防災',cat:'地球'},
  {id:'sci_d64',label:'日食',cat:'地球'},
  {id:'sci_d65',label:'月食',cat:'地球'},
  {id:'sci_d66',label:'オーロラ',cat:'地球'},
  {id:'sci_d67',label:'人工衛星',cat:'地球'},
  {id:'sci_d68',label:'流星',cat:'地球'}
];
const historyItems=[
  {id:'fig_basho',label:'松尾芭蕉',cat:'人物'},
  {id:'fig_chikamatsu',label:'近松門左衛門',cat:'人物'},
  {id:'fig_fuhito',label:'藤原不比等',cat:'人物'},
  {id:'fig_fukuzawa',label:'福沢諭吉',cat:'人物'},
  {id:'fig_ganjin',label:'鑑真',cat:'人物'},
  {id:'fig_genmei',label:'元明天皇',cat:'人物'},
  {id:'fig_genpaku',label:'杉田玄白',cat:'人物'},
  {id:'fig_gyoki',label:'行基',cat:'人物'},
  {id:'fig_hideyoshi',label:'豊臣秀吉',cat:'人物'},
  {id:'fig_himiko',label:'卑弥呼',cat:'人物'},
  {id:'fig_hiroshige',label:'歌川広重',cat:'人物'},
  {id:'fig_hokusai',label:'葛飾北斎',cat:'人物'},
  {id:'fig_ichiyo',label:'樋口一葉',cat:'人物'},
  {id:'fig_iemitsu',label:'徳川家光',cat:'人物'},
  {id:'fig_ieyasu',label:'徳川家康',cat:'人物'},
  {id:'fig_ikkyu',label:'一休宗純',cat:'人物'},
  {id:'fig_imoko',label:'小野妹子',cat:'人物'},
  {id:'fig_ino',label:'伊能忠敬',cat:'人物'},
  {id:'fig_itagaki',label:'板垣退助',cat:'人物'},
  {id:'fig_ito',label:'伊藤博文',cat:'人物'},
  {id:'fig_kamatari',label:'中臣鎌足',cat:'人物'},
  {id:'fig_kanmu',label:'桓武天皇',cat:'人物'},
  {id:'fig_katsu',label:'勝海舟',cat:'人物'},
  {id:'fig_kenshin',label:'上杉謙信',cat:'人物'},
  {id:'fig_kido',label:'木戸孝允',cat:'人物'},
  {id:'fig_kiyomori',label:'平清盛',cat:'人物'},
  {id:'fig_komura',label:'小村寿太郎',cat:'人物'},
  {id:'fig_kukai',label:'空海',cat:'人物'},
  {id:'fig_masakado',label:'平将門',cat:'人物'},
  {id:'fig_masako',label:'北条政子',cat:'人物'},
  {id:'fig_masamune',label:'伊達政宗',cat:'人物'},
  {id:'fig_meiji',label:'明治天皇',cat:'人物'},
  {id:'fig_michinaga',label:'藤原道長',cat:'人物'},
  {id:'fig_michizane',label:'菅原道真',cat:'人物'},
  {id:'fig_mitsuhide',label:'明智光秀',cat:'人物'},
  {id:'fig_murasaki',label:'紫式部',cat:'人物'},
  {id:'fig_mutsu',label:'陸奥宗光',cat:'人物'},
  {id:'fig_nakanooe',label:'中大兄皇子',cat:'人物'},
  {id:'fig_nichiren',label:'日蓮',cat:'人物'},
  {id:'fig_nintoku',label:'仁徳天皇',cat:'人物'},
  {id:'fig_nobunaga',label:'織田信長',cat:'人物'},
  {id:'fig_noguchi',label:'野口英世',cat:'人物'},
  {id:'fig_norinaga',label:'本居宣長',cat:'人物'},
  {id:'fig_okubo',label:'大久保利通',cat:'人物'},
  {id:'fig_okuma',label:'大隈重信',cat:'人物'},
  {id:'fig_perry',label:'ペリー',cat:'人物'},
  {id:'fig_ryoma',label:'坂本龍馬',cat:'人物'},
  {id:'fig_sadanobu',label:'松平定信',cat:'人物'},
  {id:'fig_saigo',label:'西郷隆盛',cat:'人物'},
  {id:'fig_seishonagon',label:'清少納言',cat:'人物'},
  {id:'fig_sesshu',label:'雪舟',cat:'人物'},
  {id:'fig_shibusawa',label:'渋沢栄一',cat:'人物'},
  {id:'fig_shingen',label:'武田信玄',cat:'人物'},
  {id:'fig_shinran',label:'親鸞',cat:'人物'},
  {id:'fig_shomu',label:'聖武天皇',cat:'人物'},
  {id:'fig_shotoku',label:'聖徳太子',cat:'人物'},
  {id:'fig_soseki',label:'夏目漱石',cat:'人物'},
  {id:'fig_takauji',label:'足利尊氏',cat:'人物'},
  {id:'fig_tanuma',label:'田沼意次',cat:'人物'},
  {id:'fig_tenmu',label:'天武天皇',cat:'人物'},
  {id:'fig_togo',label:'東郷平八郎',cat:'人物'},
  {id:'fig_tokimune',label:'北条時宗',cat:'人物'},
  {id:'fig_unkei',label:'運慶',cat:'人物'},
  {id:'fig_wakatakeru',label:'ワカタケル大王',cat:'人物'},
  {id:'fig_xavier',label:'フランシスコ・ザビエル',cat:'人物'},
  {id:'fig_yoritomo',label:'源頼朝',cat:'人物'},
  {id:'fig_yoshiie',label:'源義家',cat:'人物'},
  {id:'fig_yoshimasa',label:'足利義政',cat:'人物'},
  {id:'fig_yoshimitsu',label:'足利義満',cat:'人物'},
  {id:'fig_yoshimune',label:'徳川吉宗',cat:'人物'},
  {id:'fig_yoshinobu',label:'徳川慶喜',cat:'人物'},
  {id:'fig_yoshitsune',label:'源義経',cat:'人物'},
  {id:'fig_zeami',label:'世阿弥',cat:'人物'},
  {id:'rel_amanohashidate',label:'天橋立図',cat:'関連'},
  {id:'rel_azuchijo',label:'安土城',cat:'関連'},
  {id:'rel_benkei',label:'武蔵坊弁慶・一ノ谷',cat:'関連'},
  {id:'rel_borui',label:'博多湾の防塁',cat:'関連'},
  {id:'rel_bunmei',label:'文明開化',cat:'関連'},
  {id:'rel_bushi_rise',label:'武士の成長',cat:'関連'},
  {id:'rel_chosen',label:'朝鮮通信使',cat:'関連'},
  {id:'rel_daibutsu',label:'奈良の大仏',cat:'関連'},
  {id:'rel_daiichi_bank',label:'第一国立銀行・近代産業',cat:'関連'},
  {id:'rel_daisenkofun',label:'大仙古墳（前方後円墳）',cat:'関連'},
  {id:'rel_doken',label:'道鏡',cat:'関連'},
  {id:'rel_dokyo',label:'銅鏡',cat:'関連'},
  {id:'rel_edobakufu',label:'江戸幕府',cat:'関連'},
  {id:'rel_fugaku',label:'富嶽三十六景',cat:'関連'},
  {id:'rel_gakumon',label:'学問のすゝめ・慶應義塾',cat:'関連'},
  {id:'rel_ganjinzo',label:'鑑真和上坐像',cat:'関連'},
  {id:'rel_genji',label:'源氏物語',cat:'関連'},
  {id:'rel_genko',label:'元寇（文永・弘安の役）',cat:'関連'},
  {id:'rel_genpei',label:'源平合戦・壇ノ浦の戦い',cat:'関連'},
  {id:'rel_ginkaku',label:'銀閣・東山文化（書院造）',cat:'関連'},
  {id:'rel_gishiwajinden',label:'魏志倭人伝',cat:'関連'},
  {id:'rel_gokajo',label:'五箇条の御誓文',cat:'関連'},
  {id:'rel_gokenin',label:'御恩と奉公（御家人）',cat:'関連'},
  {id:'rel_goningumi',label:'五人組',cat:'関連'},
  {id:'rel_haihan',label:'廃藩置県',cat:'関連'},
  {id:'rel_haiku',label:'俳諧・俳句',cat:'関連'},
  {id:'rel_hakusukinoe',label:'白村江の戦い',cat:'関連'},
  {id:'rel_haniwa',label:'埴輪',cat:'関連'},
  {id:'rel_hashi',label:'橋',cat:'関連'},
  {id:'rel_heiankyo',label:'平安京',cat:'関連'},
  {id:'rel_heiankyutei',label:'平安時代の貴族・宮廷',cat:'関連'},
  {id:'rel_heijokyo',label:'平城京',cat:'関連'},
  {id:'rel_honnoji',label:'本能寺の変',cat:'関連'},
  {id:'rel_horyuji',label:'法隆寺',cat:'関連'},
  {id:'rel_inozu',label:'伊能図',cat:'関連'},
  {id:'rel_itsukushima',label:'厳島神社・日宋貿易',cat:'関連'},
  {id:'rel_iwakura',label:'岩倉使節団',cat:'関連'},
  {id:'rel_jinshin',label:'壬申の乱',cat:'関連'},
  {id:'rel_jodoshinshu',label:'浄土真宗（浄土思想）',cat:'関連'},
  {id:'rel_jokyu',label:'承久の乱',cat:'関連'},
  {id:'rel_joruri',label:'人形浄瑠璃・歌舞伎',cat:'関連'},
  {id:'rel_junihitoe',label:'十二単（平安の装束）',cat:'関連'},
  {id:'rel_kabunakama',label:'株仲間・商業政策',cat:'関連'},
  {id:'rel_kaikoku',label:'開国・浦賀来航',cat:'関連'},
  {id:'rel_kairitsu',label:'仏教の戒律',cat:'関連'},
  {id:'rel_kaitai',label:'解体新書',cat:'関連'},
  {id:'rel_kamakurabakufu',label:'鎌倉幕府',cat:'関連'},
  {id:'rel_kamatari',label:'乙巳の変・藤原姓',cat:'関連'},
  {id:'rel_kameyama',label:'亀山社中・海援隊',cat:'関連'},
  {id:'rel_kanamoji',label:'かな文字',cat:'関連'},
  {id:'rel_kango',label:'勘合貿易（勘合）',cat:'関連'},
  {id:'rel_kani12',label:'冠位十二階',cat:'関連'},
  {id:'rel_kansei',label:'寛政の改革',cat:'関連'},
  {id:'rel_katanagari',label:'刀狩',cat:'関連'},
  {id:'rel_kawanakajima',label:'川中島の戦い',cat:'関連'},
  {id:'rel_kenchi',label:'太閤検地',cat:'関連'},
  {id:'rel_kenpo17',label:'十七条の憲法',cat:'関連'},
  {id:'rel_kentoshi',label:'遣唐使（と停止）',cat:'関連'},
  {id:'rel_kenzuishi',label:'遣隋使',cat:'関連'},
  {id:'rel_kindai_bungaku',label:'近代文学',cat:'関連'},
  {id:'rel_kinin',label:'金印・邪馬台国',cat:'関連'},
  {id:'rel_kinkaku',label:'金閣',cat:'関連'},
  {id:'rel_kitayama',label:'北山文化',cat:'関連'},
  {id:'rel_kochikomin',label:'公地公民',cat:'関連'},
  {id:'rel_kojiki',label:'古事記',cat:'関連'},
  {id:'rel_kokkai',label:'国会開設・帝国議会',cat:'関連'},
  {id:'rel_kokubunji',label:'国分寺・国分尼寺',cat:'関連'},
  {id:'rel_kokugaku',label:'国学・古事記伝',cat:'関連'},
  {id:'rel_kongorikishi',label:'金剛力士像・東大寺南大門',cat:'関連'},
  {id:'rel_konoyoba',label:'この世をば',cat:'関連'},
  {id:'rel_koyasan',label:'高野山',cat:'関連'},
  {id:'rel_kurofune',label:'黒船',cat:'関連'},
  {id:'rel_kyoho',label:'享保の改革',cat:'関連'},
  {id:'rel_magatama',label:'勾玉',cat:'関連'},
  {id:'rel_makura',label:'枕草子',cat:'関連'},
  {id:'rel_meijiishin',label:'明治維新',cat:'関連'},
  {id:'rel_meijikenpo',label:'大日本帝国憲法',cat:'関連'},
  {id:'rel_meyasubako',label:'目安箱',cat:'関連'},
  {id:'rel_minken',label:'自由民権運動',cat:'関連'},
  {id:'rel_mokoemaki',label:'蒙古襲来絵詞',cat:'関連'},
  {id:'rel_muketsu',label:'江戸城無血開城・咸臨丸',cat:'関連'},
  {id:'rel_murasakinikki',label:'紫式部日記',cat:'関連'},
  {id:'rel_muromachibakufu',label:'室町幕府',cat:'関連'},
  {id:'rel_nagashino',label:'長篠の戦い',cat:'関連'},
  {id:'rel_naikaku',label:'内閣制度・初代総理',cat:'関連'},
  {id:'rel_nanban',label:'南蛮貿易・キリスト教',cat:'関連'},
  {id:'rel_nichimin',label:'日明貿易',cat:'関連'},
  {id:'rel_nichirenshu',label:'日蓮宗・法華経',cat:'関連'},
  {id:'rel_nichiro',label:'日露戦争・日本海海戦',cat:'関連'},
  {id:'rel_noh',label:'能・風姿花伝',cat:'関連'},
  {id:'rel_okashi',label:'をかし（国風の美意識）',cat:'関連'},
  {id:'rel_okunohosomichi',label:'奥の細道',cat:'関連'},
  {id:'rel_onin',label:'応仁の乱',cat:'関連'},
  {id:'rel_osakajo',label:'大阪城',cat:'関連'},
  {id:'rel_osakanojin',label:'大坂の陣',cat:'関連'},
  {id:'rel_portsmouth',label:'ポーツマス条約',cat:'関連'},
  {id:'rel_rakuichi',label:'楽市・楽座',cat:'関連'},
  {id:'rel_rangaku',label:'蘭学',cat:'関連'},
  {id:'rel_ryotaku',label:'前野良沢との翻訳',cat:'関連'},
  {id:'rel_saccho',label:'薩長同盟',cat:'関連'},
  {id:'rel_saikingaku',label:'細菌学・黄熱病研究',cat:'関連'},
  {id:'rel_sakoku',label:'鎖国政策',cat:'関連'},
  {id:'rel_samuraidokoro',label:'侍所',cat:'関連'},
  {id:'rel_sankin',label:'参勤交代',cat:'関連'},
  {id:'rel_sansuiga',label:'山水画',cat:'関連'},
  {id:'rel_seinan',label:'西南戦争',cat:'関連'},
  {id:'rel_sekigahara',label:'関ヶ原の戦い',cat:'関連'},
  {id:'rel_sekkan',label:'摂関政治',cat:'関連'},
  {id:'rel_sendai',label:'仙台',cat:'関連'},
  {id:'rel_shindenzukuri',label:'寝殿造',cat:'関連'},
  {id:'rel_shingentsutsumi',label:'信玄堤',cat:'関連'},
  {id:'rel_shokusan',label:'殖産興業・富岡製糸場',cat:'関連'},
  {id:'rel_shosoin',label:'正倉院',cat:'関連'},
  {id:'rel_shugojito',label:'守護と地頭',cat:'関連'},
  {id:'rel_sokuryo',label:'測量器具',cat:'関連'},
  {id:'rel_suibokuga',label:'水墨画',cat:'関連'},
  {id:'rel_tabigasa',label:'旅笠・江戸の旅',cat:'関連'},
  {id:'rel_tahel',label:'本草の本',cat:'関連'},
  {id:'rel_taihoritsuryo',label:'大宝律令',cat:'関連'},
  {id:'rel_taika',label:'大化の改新',cat:'関連'},
  {id:'rel_taisei',label:'大政奉還',cat:'関連'},
  {id:'rel_tameike',label:'ため池',cat:'関連'},
  {id:'rel_tekken',label:'稲荷山古墳・鉄剣',cat:'関連'},
  {id:'rel_tenman',label:'太宰府天満宮・天神信仰',cat:'関連'},
  {id:'rel_teppo',label:'鉄砲伝来',cat:'関連'},
  {id:'rel_todaiji',label:'東大寺',cat:'関連'},
  {id:'rel_tokaido53',label:'東海道五十三次',cat:'関連'},
  {id:'rel_tonofune',label:'遣唐使船',cat:'関連'},
  {id:'rel_toshodaiji',label:'唐招提寺',cat:'関連'},
  {id:'rel_toshogu',label:'日光東照宮',cat:'関連'},
  {id:'rel_treaty_rev',label:'条約改正・不平等条約',cat:'関連'},
  {id:'rel_ukiyoe',label:'浮世絵',cat:'関連'},
  {id:'rel_wadokaichin',label:'和同開珎',cat:'関連'},
  {id:'rel_washin',label:'日米和親条約',cat:'関連'},
  {id:'rel_yoshiie_war',label:'前九年・後三年の役',cat:'関連'},
  {id:'rel_zen_ikkyu',label:'禅と一休',cat:'関連'}
];
function renderScience(){const scienceGrid=document.querySelector('#scienceGrid'),scienceCount=document.querySelector('#scienceCount');if(!scienceGrid)return;const cats=['all','エネルギー','粒子','生命','地球'];const catBox=document.querySelector('#scienceCats');if(catBox){catBox.innerHTML=cats.map(c=>'<button class="chip'+((scienceCat||'all')===c?' active':'')+'" data-science-cat="'+c+'" type="button">'+(c==='all'?'すべて':c)+'</button>').join('');}const list=scienceItems.filter(item=>!scienceCat||scienceCat==='all'||item.cat===scienceCat);scienceCount.textContent=list.length===scienceItems.length?scienceItems.length+' files（エネルギー45＋粒子50＋生命73＋地球68）':list.length+' / '+scienceItems.length+' files';scienceGrid.innerHTML=list.map(item=>{const webPath=`assets/web/science/${item.id}.webp`;const originalPath=`assets/science/${item.id}.png`;return`<button class="item-card" data-path="${webPath}" data-original="${originalPath}" data-label="${item.label}"><img src="${webPath}" alt="${item.label}" loading="lazy"><span>${item.label}</span><small>${item.cat} / WebP・PNG</small></button>`;}).join('');}
function renderHistory(){const historyGrid=document.querySelector('#historyGrid'),historyCount=document.querySelector('#historyCount');if(!historyGrid)return;const cats=['all','人物','関連'];const catBox=document.querySelector('#historyCats');if(catBox){catBox.innerHTML=cats.map(c=>'<button class="chip'+((historyCat||'all')===c?' active':'')+'" data-history-cat="'+c+'" type="button">'+(c==='all'?'すべて':c)+'</button>').join('');}const list=historyItems.filter(item=>!historyCat||historyCat==='all'||item.cat===historyCat);historyCount.textContent=list.length===historyItems.length?historyItems.length+' files（人物73＋関連136）':list.length+' / '+historyItems.length+' files';historyGrid.innerHTML=list.map(item=>{const webPath=`assets/web/history/${item.id}.webp`;const originalPath=`assets/history/${item.id}.png`;return`<button class="item-card" data-path="${webPath}" data-original="${originalPath}" data-label="${item.label}"><img src="${webPath}" alt="${item.label}" loading="lazy"><span>${item.label}</span><small>${item.cat} / WebP・PNG</small></button>`;}).join('');}
function renderWords(){if(!wordsGrid)return;const rows=['all','あ行','か行','さ行','た行','な行','は行','ま行','や行','ら行','わ行'];const rowBox=document.querySelector('#wordRows');if(rowBox){rowBox.innerHTML=rows.map(r=>'<button class="chip'+((wordRow||'all')===r?' active':'')+'" data-word-row="'+r+'" type="button">'+(r==='all'?'すべて':r)+'</button>').join('');}const list=wordItems.filter(item=>!wordRow||wordRow==='all'||kanaRowOf(item.label)===wordRow);wordsCount.textContent=list.length===wordItems.length?wordItems.length+' files':list.length+' / '+wordItems.length+' files';wordsGrid.innerHTML=list.map(item=>{const webPath=`assets/web/words/${item.id}.webp`;const originalPath=`assets/words/${item.id}.png`;return`<button class="item-card" data-path="${webPath}" data-original="${originalPath}" data-label="${item.label}"><img src="${webPath}" alt="${item.label}" loading="lazy"><span>${item.label}</span><small>ことば / WebP・PNG</small></button>`;}).join('');}
function renderToys(){const toysGrid=document.querySelector('#toysGrid'),toysCount=document.querySelector('#toysCount');if(!toysGrid)return;const cats=['all','ぬいぐるみ','のりもの','うちゅう・メカ','ロボット','ブロック','ふしぎ','マスター','かいじゅう','ギアまる'];const catBox=document.querySelector('#toyCats');if(catBox){catBox.innerHTML=cats.map(c=>'<button class="chip'+((toyCat||'all')===c?' active':'')+'" data-toy-cat="'+c+'" type="button">'+(c==='all'?'すべて':c)+'</button>').join('');}const list=toyItems.filter(item=>!toyCat||toyCat==='all'||item.cat===toyCat);toysCount.textContent=list.length===toyItems.length?toyItems.length+' files（おもちゃ160＋ギアまる4）':list.length+' / '+toyItems.length+' files';toysGrid.innerHTML=list.map(item=>{const webPath=`assets/web/toys/${item.id}.webp`;const originalPath=`assets/toys/${item.id}.png`;return`<button class="item-card" data-path="${webPath}" data-original="${originalPath}" data-label="${item.label}"><img src="${webPath}" alt="${item.label}" loading="lazy"><span>${item.label}</span><small>${item.cat} / WebP・PNG</small></button>`;}).join('');}
const medalItems=[
  {id:'medal_star',label:'ほしのメダル'},
  {id:'medal_heart',label:'はなのメダル'},
  {id:'medal_acorn',label:'どんぐりたんけんメダル'},
  {id:'medal_zukan_25',label:'きらきらダイヤメダル'},
  {id:'medal_zukan_40',label:'にじいろリボンメダル'},
  {id:'medal_crown',label:'ステージマスターおうかん'},
  {id:'medal_zukan_complete',label:'ずかんグランドマスター'},
  {id:'medal_cat_maru',label:'まるマスター'},
  {id:'medal_cat_sankaku',label:'さんかくマスター'},
  {id:'medal_cat_shikaku',label:'ましかくマスター'},
  {id:'medal_cat_nagashikaku',label:'ながしかくマスター'},
  {id:'medal_cat_hako',label:'はこマスター'},
  {id:'medal_cat_tsutsu',label:'つつマスター'},
  {id:'medal_cat_tama',label:'たまマスター'}
];
function renderMedals(){const medalsGrid=document.querySelector('#medalsGrid'),medalsCount=document.querySelector('#medalsCount');if(!medalsGrid)return;medalsCount.textContent=medalItems.length+' files';medalsGrid.innerHTML=medalItems.map(item=>{const webPath=`assets/web/medals/${item.id}.webp`;const originalPath=`assets/medals/${item.id}.png`;return`<button class="item-card" data-path="${webPath}" data-original="${originalPath}" data-label="${item.label}"><img src="${webPath}" alt="${item.label}" loading="lazy"><span>${item.label}</span><small>メダル / WebP・PNG</small></button>`;}).join('');}
function renderBackgrounds(){if(!backgroundGrid)return;backgroundCount.textContent=`${dailyBackgrounds.length} files`;backgroundGrid.innerHTML=dailyBackgrounds.map(item=>{const webPath=`assets/web/backgrounds/daily/${item.id}.webp`;const originalPath=`assets/backgrounds/daily/${item.id}.png`;return`<button class="background-item" data-path="${webPath}" data-original="${originalPath}" data-label="${item.label}"><img src="${webPath}" alt="${item.label}"><span>${item.label}</span><small>日常背景 / 16:9 / WebP・PNG</small></button>`}).join('');const fantasyBgGrid=document.querySelector('#fantasyBackgroundGrid');if(fantasyBgGrid){fantasyBgGrid.innerHTML=fantasyBackgrounds.map(([id,label])=>{const webPath=`assets/web/fantasy/backgrounds/${id}.webp`;const originalPath=`assets/fantasy/backgrounds/${id}.png`;return`<button class="background-item" data-path="${webPath}" data-original="${originalPath}" data-label="${label}"><img src="${webPath}" alt="${label}"><span>${label}</span><small>ファンタジー背景 / 16:9 / WebP・PNG</small></button>`}).join('');}const factoryBgGrid=document.querySelector('#factoryBackgroundGrid');if(factoryBgGrid){factoryBgGrid.innerHTML=factoryBackgrounds.map(([id,label])=>{const webPath=`assets/web/backgrounds/factory/${id}.webp`;const originalPath=`assets/backgrounds/factory/${id}.png`;return`<button class="background-item" data-path="${webPath}" data-original="${originalPath}" data-label="${label}"><img src="${webPath}" alt="${label}"><span>${label}</span><small>工場背景 / 2:1 / WebP・PNG</small></button>`}).join('');}backgroundCount.textContent=`${dailyBackgrounds.length+fantasyBackgrounds.length+factoryBackgrounds.length} files`;}
let fantasySceneItems=[];
let fantasyGroupFilter='all';
const fantasyGroupKind=it=>{const stem=it.web.split('/').pop().replace(/\.[^.]+$/,'');if(stem.startsWith('group-navian-'))return'navian';return'party';};
function renderFantasyGroups(){if(!fantasyGroupGrid)return;const catItems=fantasySceneItems.map(it=>({web:it.web,original:it.original,label:it.label}));const initialItems=fantasyGroups.filter(g=>g.id.startsWith('initial/')).map(item=>({web:`assets/web/fantasy/groups/${item.id}.webp`,original:`assets/fantasy/groups/${item.id}.png`,label:item.label}));const items=catItems.length?[...catItems,...initialItems]:fantasyGroups.map(item=>({web:`assets/web/fantasy/groups/${item.id}.webp`,original:`assets/fantasy/groups/${item.id}.png`,label:item.label}));const kinds=[['all','すべて'],['party','6人の集合絵'],['navian','ナビアン集合絵']];const filterBox=document.querySelector('#fantasyGroupFilters');if(filterBox){filterBox.innerHTML=kinds.map(([key,label])=>{const n=key==='all'?items.length:items.filter(it=>fantasyGroupKind(it)===key).length;return'<button class="chip'+(fantasyGroupFilter===key?' active':'')+'" data-fantasy-group-filter="'+key+'" type="button">'+label+'（'+n+'）</button>';}).join('');}const list=fantasyGroupFilter==='all'?items:items.filter(it=>fantasyGroupKind(it)===fantasyGroupFilter);fantasyGroupCount.textContent=list.length===items.length?`${items.length} files`:`${list.length} / ${items.length} files`;fantasyGroupGrid.innerHTML=list.map(it=>`<button class="group-item fantasy-group-item" data-path="${it.web}" data-original="${it.original}" data-label="${esc(it.label)}"><img src="${it.web}" alt="${esc(it.label)}" loading="lazy"><span>${esc(it.label)}<small>ファンタジー集合 / WebP・PNG</small></span></button>`).join('');}
document.querySelector('#fantasyGroupFilters')?.addEventListener('click',e=>{const b=e.target.closest('[data-fantasy-group-filter]');if(!b)return;fantasyGroupFilter=b.dataset.fantasyGroupFilter;renderFantasyGroups();});
/* ===== ナビアン属性（2026-12-13：catalog.json の fantasy.monsters.attributes から読む）===== */
const monsterAttributeLabels={fire:'火',grass:'草',water:'水',wind:'風',light:'光',dark:'闇'};
let monsterAttributeOf={},monsterAttributeColors={};
const monsterAttrOfName=name=>monsterAttributeOf[name.replace(/-evolved$/,'').replace(/-lastevo$/,'')]||'';
const monsterAttrColor=attr=>attr==='wind'?'#9E9E9E':(monsterAttributeColors[attr]||'');
const monsterAttrBadge=attr=>{if(!attr)return '';const bg=monsterAttributeColors[attr]||'#ffffff';const fg=attr==='dark'?'#ffffff':'#333333';const border=attr==='wind'?'1px solid #9E9E9E':'none';return '<i class="monster-attr" style="background:'+bg+';color:'+fg+';border:'+border+'">'+monsterAttributeLabels[attr]+'</i>';};
const monsterAttrStyle=attr=>{if(!attr)return '';return ' style="border:2px solid '+monsterAttrColor(attr)+'"';};
async function initMonsterAttributes(){
  try{
    const res=await fetch('catalog.json');if(!res.ok)throw new Error('catalog');
    const cat=await res.json();const m=cat.fantasy&&cat.fantasy.monsters;
    if(!m||!m.attributes||!m.attributeColors)throw new Error('attributes');
    monsterAttributeOf=Object.assign({},m.attributes.zako||{},m.attributes.boss||{});
    monsterAttributeColors=m.attributeColors;
    const box=document.querySelector('#monsterAttrFilters');
    if(box){
      box.querySelectorAll('[data-monster-attribute]').forEach(b=>{
        const a=b.dataset.monsterAttribute;const dot=b.querySelector('.attr-dot');
        if(dot&&a&&a!=='all'){dot.style.background=a==='wind'?'#ffffff':(monsterAttributeColors[a]||'');if(a==='wind')dot.style.border='1px solid #9E9E9E';}
      });
      box.hidden=false;
    }
    if(monsterView==='chain')renderChains();else renderMonsterCards();
  }catch(e){/* 属性が読めないときは色なし・属性しぼり込みなしで従来どおり */}
}
initMonsterAttributes();
function renderMonsterCards(filter=monsterFilter,group=monsterGroup){
  const sets=filter==='all'?fantasyMonsterSets:fantasyMonsterSets.filter(set=>set.id===filter);
  const cards=sets.flatMap(set=>set.names.map(name=>({set,name,label:monsterLabel(name),group:monsterGroupAssignments[name]||1,attr:monsterAttrOfName(name)}))).filter(item=>group==='all'||item.group===Number(group)).filter(item=>monsterAttribute==='all'||item.attr===monsterAttribute).filter(item=>!monsterQuery||item.label.includes(monsterQuery));
  monsterCount.textContent=cards.length+'体';
  monsterGrid.innerHTML=cards.map(item=>{
    const webPath='assets/web/fantasy/'+item.set.path+'/'+item.name+'.webp';
    const originalPath='assets/fantasy/'+item.set.path+'/'+item.name+'.png';
    const label=item.set.label+'｜'+item.label;
    return '<button class="monster-item"'+monsterAttrStyle(item.attr)+' data-attr="'+item.attr+'" data-path="'+webPath+'" data-original="'+originalPath+'" data-label="'+label+'"><img src="'+webPath+'" alt="'+label+'"><span>'+item.label+'</span><small>'+item.set.label+'／グループ'+item.group+'</small>'+monsterAttrBadge(item.attr)+'</button>';
  }).join('');
  document.querySelectorAll('[data-monster-filter]').forEach(button=>{
    const active=button.dataset.monsterFilter===filter;
    button.classList.toggle('active',active);
    button.setAttribute('aria-selected',String(active));
  });
  document.querySelectorAll('[data-monster-group]').forEach(button=>{
    const active=button.dataset.monsterGroup===String(group);
    button.classList.toggle('active',active);
    button.setAttribute('aria-selected',String(active));
  });
  document.querySelectorAll('[data-monster-attribute]').forEach(button=>{
    const active=button.dataset.monsterAttribute===monsterAttribute;
    button.classList.toggle('active',active);
    button.setAttribute('aria-selected',String(active));
  });
}
function selectCharacter(id){const list=mode==='fantasy'?fantasyCharacters:characters;selected=list.find(c=>c.id===id);if(!selected)return;renderCards();library.hidden=false;title.textContent=mode==='fantasy'?`${selected.label}｜${selected.job}のファンタジー素材`:`${selected.label}の素材`;tab=mode==='fantasy'?'standing':'fullbody';renderAssets();library.scrollIntoView({behavior:'smooth',block:'start'});}
function setDownload(link,path){link.href=path;link.download=path.split('/').pop();}
function selectAsset(path,label,originalPath){usage.hidden=false;usageImage.src=path;usageImage.alt=label;usageTitle.textContent=label;usageCode.textContent=`<img src="${new URL(path,document.baseURI).href}" class="navi-character" alt="${label}">`;setDownload(webDownload,path);setDownload(originalDownload,originalPath);copyStatus.textContent='';document.body.style.overflow='hidden';}
grid.addEventListener('click',e=>{const card=e.target.closest('[data-id]');if(card)selectCharacter(card.dataset.id);});
tabs.addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b)return;tab=b.dataset.tab;document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===b));renderAssets();});
modeTabs.addEventListener('click',e=>{
  const b=e.target.closest('[data-mode]');
  if(!b)return;
  mode=b.dataset.mode;
  selected=null;
  const isFantasy=mode==='fantasy';
  const isMonsters=mode==='monsters';
  const isBackgrounds=mode==='backgrounds';
  const isItems=mode==='items';
  const isWords=mode==='words';
  const isToys=mode==='toys';
  const isHistory=mode==='history';
  const isScience=mode==='science';
  const isMedals=mode==='medals';
  document.querySelectorAll('.mode-tab').forEach(x=>x.classList.toggle('active',x===b));
  previewStage.hidden=!isFantasy;
  grid.hidden=isMonsters||isBackgrounds||isItems||isWords||isToys||isHistory||isScience||isMedals;
  library.hidden=true;
  usage.hidden=true;
  groupLibrary.hidden=mode!=='standard';
  monsterLibrary.hidden=!isMonsters;
  backgroundLibrary.hidden=!isBackgrounds;
  itemsLibrary.hidden=!isItems;
  wordsLibrary.hidden=!isWords;
  document.querySelector('#toysLibrary').hidden=!isToys;
  document.querySelector('#historyLibrary').hidden=!isHistory;
  document.querySelector('#scienceLibrary').hidden=!isScience;
  document.querySelector('#medalsLibrary').hidden=!isMedals;
  fantasyGroupLibrary.hidden=!isFantasy;
  if(isMonsters){
    monsterFilter='all';
    monsterGroup='all';
    monsterAttribute='all';
    renderMonsterCards();
  }
  if(isFantasy)setupFantasyPreview();
  if(isFantasy)renderFantasyGroups();
  if(isBackgrounds)renderBackgrounds();
  if(isItems)renderItems();
  if(isWords)renderWords();
  if(isToys)renderToys();
  if(isHistory)renderHistory();
  if(isScience)renderScience();
  if(isMedals)renderMedals();
  const introHeading=document.querySelector('.intro-card h2');
  const introText=document.querySelector('.intro-card p:not(.section-label)');
  if(isMonsters){
    introHeading.textContent='ナビアンだけを見られる図鑑です。';
    introText.textContent='ナビアン・エボナビ・ラスエボ・ボスナビを分類ごとに確認できます。名前検索と「進化で見る」も使えます。画像を選ぶと、教材に貼り付けるコードをコピーできます。';
  }else if(isFantasy){
    introHeading.textContent='ファンタジーキャラとバトル素材を確認できます。';
    introText.textContent='ファンタジーキャラクターの立ち絵・動作・集合絵と、背景・ナビアンを組み合わせるプレビューを確認できます。';
  }else if(isItems){
    introHeading.textContent='学用品の単体イラストです。';
    introText.textContent='ランドセルや文房具など、学校で使う道具の単体イラストを確認できます。画像を選ぶと、教材に貼り付けるコードをコピーできます。';
  }else if(isToys){
    introHeading.textContent='ナンバーファクトリーのおもちゃです。';
    introText.textContent='ぬいぐるみ・のりもの・ロボットなど8シリーズ160点と、案内役ギアまるを確認できます。画像を選ぶと、教材に貼り付けるコードをコピーできます。';
  }else if(isBackgrounds){
    introHeading.textContent='ナビキャラを重ねて使える背景です。';
    introText.textContent='教室・体育館・カフェ・街・部屋などの日常背景と、森・洞窟・火山・浮島などのファンタジー背景を確認できます。画像を選ぶとWeb用コードをコピーできます。';
  }else{
    introHeading.textContent='基本画像だけでなく、全ポーズ・全表情を見られます。';
    introText.innerHTML='キャラクターを選び、全身ポーズ・表情アップ・集合画像を一覧から確認できます。画像を選ぶと、教材に貼り付けるコードをコピーできます。AIで使うときは、まず<a href="#" data-guide="AI-GUIDE.md">AI向けガイド</a>を確認してください。';
  }
  renderCards();
  window.scrollTo({top:0,behavior:'smooth'});
});
monsterGroups.addEventListener('click',e=>{
  const b=e.target.closest('[data-monster-group]');
  if(!b)return;
  monsterGroup=b.dataset.monsterGroup;
  renderMonsterCards();
});
monsterFilters.addEventListener('click',e=>{
  const b=e.target.closest('[data-monster-filter]');
  if(!b)return;
  monsterFilter=b.dataset.monsterFilter;
  monsterGroup='all';
  renderMonsterCards();
});
monsterAttrFilters.addEventListener('click',e=>{
  const b=e.target.closest('[data-monster-attribute]');
  if(!b)return;
  monsterAttribute=b.dataset.monsterAttribute;
  if(monsterView==='chain')renderChains();else renderMonsterCards();
});
assetGrid.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});
monsterGrid.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});
const sceneState={cat:'all',char:'all',subject:'all',q:''};
let sceneItems=[];
const sceneCharIds=['riku','sora','kai','saku','tsuki','nami'];
const sceneCharsOf=stem=>sceneCharIds.filter(id=>stem.split('-').includes(id));
function catalogSceneItems(cat){
  const g=cat.groups;const items=[];
  const add=(section,category,target=items)=>{
    (section.files||[]).forEach(f=>{
      const stem=f.replace(/\.[^.]+$/,'');
      const noWebpFiles=['group-daily-gymnasium.jpeg','group-daily-recess-play.jpeg','group-daily-outdoor-pe.png'];const labelOverrides={'group-daily-gymnasium':'体育館での体育','group-daily-recess-play':'休み時間・外遊び','group-daily-outdoor-pe':'校庭での体育'};target.push({web:noWebpFiles.includes(f)?`${section.basePath}/${f}`:`${section.webBasePath||'assets/web/groups'}/${stem}.webp`,original:`${section.basePath}/${f}`,label:(section.usage&&(section.usage[stem]||section.usage[stem.replace(/^group-/,'')]))||labelOverrides[stem]||stem,category,chars:(category==='集合'||(category!=='学習'&&stem.startsWith('group-')))?sceneCharIds.slice():sceneCharsOf(stem),subject:(section.subjects&&section.subjects[stem])||''});
    });
  };
  add({files:g.files,usage:g.usage,basePath:g.basePath,webBasePath:g.webBasePath},'集合');
  add(g.daily,'日常');
  add(g.learning,'学習');
  if(cat.fantasy&&cat.fantasy.groups)add(cat.fantasy.groups,'ファンタジー',fantasySceneItems);
  return items;
}
function fallbackSceneItems(){
  return groups.map(g=>({web:'assets/web/groups/'+g.path+'.webp',original:'assets/groups/'+g.path+'.'+(g.originalExt||'png'),label:g.label,category:g.category,chars:g.category==='集合'?sceneCharIds.slice():sceneCharsOf(g.path)}));
}
function renderScenes(){
  if(!groupGrid)return;
  const q=sceneState.q.trim();
  const list=sceneItems.filter(it=>(sceneState.cat==='all'||it.category===sceneState.cat)&&(sceneState.char==='all'||it.chars.includes(sceneState.char))&&(sceneState.subject==='all'||it.subject===sceneState.subject)&&(!q||it.label.includes(q)));
  const countEl=document.querySelector('#groupCount');if(countEl)countEl.textContent=sceneItems.length+' files';
  const status=document.querySelector('#sceneStatus');if(status)status.textContent=list.length+'件の場面を表示中';
  groupGrid.innerHTML=list.length?list.map(it=>`<button class="group-item scene-item" data-path="${it.web}" data-original="${it.original}" data-label="${esc(it.label)}"><img src="${it.web}" alt="${esc(it.label)}" loading="lazy"><span>${esc(it.label)}<small>${it.category}${it.subject?'・'+it.subject:''}シーン</small></span></button>`).join(''):'<p class="scene-empty">見つかりませんでした。検索のことばを変えてみてください。</p>';
}
async function initScenes(){
  try{const res=await fetch('catalog.json');if(!res.ok)throw new Error('catalog');sceneItems=catalogSceneItems(await res.json());}catch(e){sceneItems=fallbackSceneItems();}
  renderScenes();
  renderFantasyGroups();
}
document.querySelectorAll('[data-scene-cat]').forEach(b=>b.addEventListener('click',()=>{sceneState.cat=b.dataset.sceneCat;document.querySelectorAll('[data-scene-cat]').forEach(x=>x.classList.toggle('active',x===b));renderScenes();}));
document.querySelectorAll('[data-scene-char]').forEach(b=>b.addEventListener('click',()=>{sceneState.char=b.dataset.sceneChar;document.querySelectorAll('[data-scene-char]').forEach(x=>x.classList.toggle('active',x===b));renderScenes();}));
document.querySelectorAll('[data-scene-subject]').forEach(b=>b.addEventListener('click',()=>{sceneState.subject=b.dataset.sceneSubject;document.querySelectorAll('[data-scene-subject]').forEach(x=>x.classList.toggle('active',x===b));renderScenes();}));
document.querySelector('#sceneSearch')?.addEventListener('input',e=>{sceneState.q=e.target.value;renderScenes();});
initScenes();
groupGrid.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});
backgroundGrid?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});document.querySelector('#fantasyBackgroundGrid')?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});
itemsGrid?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});wordsGrid?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});document.querySelector('#toysGrid')?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});document.querySelector('#historyGrid')?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});document.querySelector('#scienceGrid')?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});document.querySelector('#medalsGrid')?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});document.querySelector('#factoryBackgroundGrid')?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});fantasyGroupGrid?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.dataset.path,b.dataset.label,b.dataset.original);});
const closeUsage=()=>{usage.hidden=true;document.body.style.overflow='';};document.querySelector('#usageClose')?.addEventListener('click',closeUsage);document.querySelector('#usageBackdrop')?.addEventListener('click',closeUsage);document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!usage.hidden)closeUsage();});
copyButton.addEventListener('click',async()=>{if(!usageCode.textContent)return;try{await navigator.clipboard.writeText(usageCode.textContent);copyStatus.textContent='コードをコピーしました。';}catch{copyStatus.textContent='コピーできませんでした。コードを選択してください。';}});
renderCards();

/* ===== 2026-11-21 redesign additions ===== */
var monsterQuery='',itemCat='all',wordRow='all',toyCat='all',historyCat='all',scienceCat='all',monsterView='grid';
function kanaRowOf(label){let c=label.charAt(0);const code=c.charCodeAt(0);if(code>=0x30A1&&code<=0x30F6)c=String.fromCharCode(code-0x60);const rows={'あ行':'あいうえお','か行':'かきくけこがぎぐげご','さ行':'さしすせそざじずぜぞ','た行':'たちつてとだぢづでど','な行':'なにぬねの','は行':'はひふへほばびぶべぼぱぴぷぺぽ','ま行':'まみむめも','や行':'やゆよ','ら行':'らりるれろ','わ行':'わをん'};for(const r in rows){if(rows[r].indexOf(c)>=0)return r;}return 'わ行';}
function fillCounts(){document.querySelectorAll('[data-tab-count]').forEach(el=>{const k=el.getAttribute('data-tab-count');const map={standard:characters.length+'人',backgrounds:String(dailyBackgrounds.length+fantasyBackgrounds.length+factoryBackgrounds.length),items:String(schoolItems.length),words:String(wordItems.length),toys:String(toyItems.length),history:String(historyItems.length),science:String(scienceItems.length),medals:String(medalItems.length),fantasy:fantasyCharacters.length+'人',monsters:String(fantasyMonsterSets.reduce((a,set)=>a+set.names.length,0))};if(map[k]!==undefined)el.textContent=map[k];});const set=function(k,v){const el=document.querySelector('[data-count="'+k+'"]');if(el)el.textContent=v;};set('characters',characters.length);set('monsters',fantasyMonsterSets.reduce((a,set)=>a+set.names.length,0));set('itemsWords',schoolItems.length+wordItems.length);set('backgrounds',dailyBackgrounds.length+fantasyBackgrounds.length+factoryBackgrounds.length);set('toys',toyItems.length-4);set('history',historyItems.length);set('science',scienceItems.length);set('medals',medalItems.length);if(typeof sceneItems!=='undefined'&&sceneItems.length)set('scenes',sceneItems.length+((typeof fantasySceneItems!=='undefined')?fantasySceneItems.length:0));}
fillCounts();
var cntTimer=setInterval(()=>{fillCounts();if(typeof sceneItems!=='undefined'&&sceneItems.length)clearInterval(cntTimer);},600);
setTimeout(()=>clearInterval(cntTimer),9000);
function syncQuickCats(){const qc=document.querySelector('#quickCats');if(!qc)return;const gs=document.querySelector('#globalSearch');const q=gs?gs.value.trim():'';qc.hidden=!(mode==='standard'&&!q);}
document.querySelector('.mode-tabs').addEventListener('click',()=>{const gs=document.querySelector('#globalSearch');if(gs)gs.value='';const sr=document.querySelector('#searchResults');if(sr)sr.hidden=true;syncQuickCats();});
document.querySelectorAll('[data-goto-mode]').forEach(b=>{b.addEventListener('click',()=>{const t=document.querySelector('.mode-tab[data-mode="'+b.getAttribute('data-goto-mode')+'"]');if(t)t.click();});});
syncQuickCats();
/* item / word filter chips */
document.querySelector('#itemCats')?.addEventListener('click',e=>{const b=e.target.closest('[data-item-cat]');if(!b)return;itemCat=b.getAttribute('data-item-cat');renderItems();});
document.querySelector('#wordRows')?.addEventListener('click',e=>{const b=e.target.closest('[data-word-row]');if(!b)return;wordRow=b.getAttribute('data-word-row');renderWords();});
document.querySelector('#toyCats')?.addEventListener('click',e=>{const b=e.target.closest('[data-toy-cat]');if(!b)return;toyCat=b.getAttribute('data-toy-cat');renderToys();});
document.querySelector('#historyCats')?.addEventListener('click',e=>{const b=e.target.closest('[data-history-cat]');if(!b)return;historyCat=b.getAttribute('data-history-cat');renderHistory();});document.querySelector('#scienceCats')?.addEventListener('click',e=>{const b=e.target.closest('[data-science-cat]');if(!b)return;scienceCat=b.getAttribute('data-science-cat');renderScience();});
/* monster search + chain view */
function renderChains(){const box=document.querySelector('#monsterChains');if(!box)return;const zakoSet=fantasyMonsterSets.find(x=>x.id==='zako');const evoSet=fantasyMonsterSets.find(x=>x.id==='zakoEvolved');const lastSet=fantasyMonsterSets.find(x=>x.id==='zakoLastevo');const stage=function(set,name,tag){if(!set||set.names.indexOf(name)<0)return '<div class="monster-item chain-empty"></div>';const web='assets/web/fantasy/'+set.path+'/'+name+'.webp';const orig='assets/fantasy/'+set.path+'/'+name+'.png';const label=set.label+'｜'+monsterLabel(name);const attr=monsterAttrOfName(name);return '<button class="monster-item"'+monsterAttrStyle(attr)+' data-attr="'+attr+'" data-path="'+web+'" data-original="'+orig+'" data-label="'+label+'"><img src="'+web+'" alt="'+label+'" loading="lazy"><span>'+monsterLabel(name)+'</span><small>'+tag+'／グループ'+(monsterGroupAssignments[name.replace(/-evolved$/,'').replace(/-lastevo$/,'')]||1)+'</small>'+monsterAttrBadge(attr)+'</button>';};
const rows=zakoSet.names.map(base=>({base:base,group:monsterGroupAssignments[base]||1})).filter(r=>monsterGroup==='all'||r.group===Number(monsterGroup)).filter(r=>monsterAttribute==='all'||monsterAttrOfName(r.base)===monsterAttribute).filter(r=>!monsterQuery||monsterLabel(r.base).indexOf(monsterQuery)>=0||monsterLabel(r.base+'-evolved').indexOf(monsterQuery)>=0||monsterLabel(r.base+'-lastevo').indexOf(monsterQuery)>=0);
box.innerHTML=rows.length?rows.map(r=>'<div><p class="chain-group">'+esc(monsterLabel(r.base))+'の進化（グループ'+r.group+'）</p><div class="chain-row">'+stage(zakoSet,r.base,'ナビアン')+'<span class="chain-arrow">→</span>'+stage(evoSet,r.base+'-evolved','エボナビ')+'<span class="chain-arrow">→</span>'+stage(lastSet,r.base+'-lastevo','ラスエボ')+'</div></div>').join(''):'<p class="scene-empty">見つかりませんでした。検索のことばを変えてみてください。</p>';
monsterCount.textContent=rows.length+'組の進化';}
function setMonsterView(v){monsterView=v;const g=document.querySelector('#monsterGrid');const c=document.querySelector('#monsterChains');const bg=document.querySelector('#monsterViewGrid');const bc=document.querySelector('#monsterViewChain');if(bg)bg.classList.toggle('active',v==='grid');if(bc)bc.classList.toggle('active',v==='chain');if(g)g.hidden=v!=='grid';if(c)c.hidden=v!=='chain';if(v==='chain')renderChains();else renderMonsterCards();}
document.querySelector('#monsterViewGrid')?.addEventListener('click',()=>setMonsterView('grid'));
document.querySelector('#monsterViewChain')?.addEventListener('click',()=>setMonsterView('chain'));
document.querySelector('#monsterSearch')?.addEventListener('input',e=>{monsterQuery=e.target.value.trim();renderMonsterCards();if(monsterView==='chain')renderChains();});
document.querySelector('#monsterFilters')?.addEventListener('click',()=>{if(monsterView==='chain')renderChains();});
document.querySelector('#monsterGroups')?.addEventListener('click',()=>{if(monsterView==='chain')renderChains();});
document.querySelector('#monsterChains')?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.getAttribute('data-path'),b.getAttribute('data-label'),b.getAttribute('data-original'));});
/* usage modal: evolution chain strip */
const __origSelectAsset=selectAsset;
selectAsset=function(path,label,originalPath){__origSelectAsset(path,label,originalPath);renderUsageChain(path);};
function renderUsageChain(path){const box=document.querySelector('#usageChain');if(!box)return;const m=/monsters\/(zako|zako-evolved|zako-lastevo|boss)\/([^\/]+)\.webp$/.exec(path||'');if(!m||m[1]==='boss'){box.hidden=true;box.innerHTML='';return;}const base=m[2].replace(/-evolved$/,'').replace(/-lastevo$/,'');const stages=[['zako',base,'ナビアン'],['zakoEvolved',base+'-evolved','エボナビ'],['zakoLastevo',base+'-lastevo','ラスエボ']];const items=stages.map(st=>{const set=fantasyMonsterSets.find(x=>x.id===st[0]);if(!set||set.names.indexOf(st[1])<0)return '';const web='assets/web/fantasy/'+set.path+'/'+st[1]+'.webp';const orig='assets/fantasy/'+set.path+'/'+st[1]+'.png';const cur=path===web?' current':'';return '<button class="usage-chain-item'+cur+'" data-path="'+web+'" data-original="'+orig+'" data-label="'+set.label+'｜'+monsterLabel(st[1])+'" type="button"><img src="'+web+'" alt=""><span>'+monsterLabel(st[1])+'<br>'+st[2]+'</span></button>';}).filter(Boolean);if(items.length<2){box.hidden=true;box.innerHTML='';return;}box.innerHTML='<p class="usage-chain-title">進化の流れ</p><div class="usage-chain-row">'+items.join('<span class="usage-chain-arrow">→</span>')+'</div>';box.hidden=false;}
document.querySelector('#usageChain')?.addEventListener('click',e=>{const b=e.target.closest('[data-path]');if(b)selectAsset(b.getAttribute('data-path'),b.getAttribute('data-label'),b.getAttribute('data-original'));});
/* global search */
var searchHits=[];
function buildSearchIndex(){const idx=[];
characters.forEach(c=>{let web='';try{web=webAssetPath(c.id,'fullbody',c.fullbody.includes('waving')?'waving':c.fullbody[0]);}catch(err){web='';}idx.push({kind:'キャラクター',label:c.label,sub:'ナビキャラ',web:web,original:'',charId:c.id,charMode:'standard',id:c.id});});
fantasyCharacters.forEach(c=>{idx.push({kind:'キャラクター',label:c.label,sub:'ファンタジー／'+c.job,web:'assets/web/fantasy/'+c.standing+'.webp',original:'',charId:c.id,charMode:'fantasy',id:c.id});});
((typeof sceneItems!=='undefined'?sceneItems:[])).concat((typeof fantasySceneItems!=='undefined'?fantasySceneItems:[])).forEach(it=>{idx.push({kind:'場面',label:it.label,sub:it.category+(it.subject?'・'+it.subject:'')+'シーン',web:it.web,original:it.original,wide:true,id:''});});
fantasyMonsterSets.forEach(set=>{set.names.forEach(name=>{idx.push({kind:'モンスター',label:monsterLabel(name),sub:set.label+'／グループ'+(monsterGroupAssignments[name.replace(/-evolved$/,'').replace(/-lastevo$/,'')]||1),web:'assets/web/fantasy/'+set.path+'/'+name+'.webp',original:'assets/fantasy/'+set.path+'/'+name+'.png',id:name});});});
schoolItems.forEach(it=>{idx.push({kind:'道具・学用品',label:it.label,sub:it.cat||'学用品',web:'assets/web/items/'+it.id+'.webp',original:'assets/items/'+it.id+'.png',id:it.id});});
wordItems.forEach(it=>{idx.push({kind:'ことば',label:it.label,sub:'ことば',web:'assets/web/words/'+it.id+'.webp',original:'assets/words/'+it.id+'.png',id:it.id});});
toyItems.forEach(it=>{idx.push({kind:'おもちゃ',label:it.label,sub:it.cat,web:'assets/web/toys/'+it.id+'.webp',original:'assets/toys/'+it.id+'.png',id:it.id});});
medalItems.forEach(it=>{idx.push({kind:'メダル',label:it.label,sub:'メダル',web:'assets/web/medals/'+it.id+'.webp',original:'assets/medals/'+it.id+'.png',id:it.id});});
scienceItems.forEach(it=>{idx.push({kind:'理科',label:it.label,sub:it.cat,web:'assets/web/science/'+it.id+'.webp',original:'assets/science/'+it.id+'.png',id:it.id});});historyItems.forEach(it=>{idx.push({kind:'歴史札',label:it.label,sub:it.cat,web:'assets/web/history/'+it.id+'.webp',original:'assets/history/'+it.id+'.png',id:it.id});});
dailyBackgrounds.forEach(it=>{idx.push({kind:'背景',label:it.label,sub:'日常背景',web:'assets/web/backgrounds/daily/'+it.id+'.webp',original:'assets/backgrounds/daily/'+it.id+'.png',wide:true,id:it.id});});
fantasyBackgrounds.forEach(pair=>{idx.push({kind:'背景',label:pair[1],sub:'ファンタジー背景',web:'assets/web/fantasy/backgrounds/'+pair[0]+'.webp',original:'assets/fantasy/backgrounds/'+pair[0]+'.png',wide:true,id:pair[0]});});
factoryBackgrounds.forEach(pair=>{idx.push({kind:'背景',label:pair[1],sub:'工場背景',web:'assets/web/backgrounds/factory/'+pair[0]+'.webp',original:'assets/backgrounds/factory/'+pair[0]+'.png',wide:true,id:pair[0]});});
return idx;}
function renderGlobalSearch(q){const sr=document.querySelector('#searchResults');const box=document.querySelector('#searchGroups');const sum=document.querySelector('#searchSummary');if(!sr||!box)return;if(!q){sr.hidden=true;box.innerHTML='';syncQuickCats();return;}const ql=q.toLowerCase();const qf=foldKana(q);const hits=buildSearchIndex().filter(e=>e.label.indexOf(q)>=0||foldKana(e.label).indexOf(qf)>=0||(e.reading&&foldKana(e.reading).indexOf(qf)>=0)||(e.id&&e.id.toLowerCase().indexOf(ql)>=0));searchHits=hits;sr.hidden=false;const qc=document.querySelector('#quickCats');if(qc)qc.hidden=true;sum.textContent=hits.length+'件';if(!hits.length){box.innerHTML='<p class="search-empty">見つかりませんでした。別のことばで試してみてください。</p>';return;}const order=['キャラクター','場面','モンスター','道具・学用品','ことば','おもちゃ','メダル','背景'];box.innerHTML=order.map(kind=>{const group=hits.map((e,i)=>({e:e,i:i})).filter(x=>x.e.kind===kind);if(!group.length)return '';const shown=group.slice(0,18);return '<h3 class="search-group-title">'+kind+'（'+group.length+'件）</h3><div class="search-grid">'+shown.map(x=>'<button class="search-item'+(x.e.wide?' wide':'')+'" data-hit="'+x.i+'" type="button"><img src="'+x.e.web+'" alt="" loading="lazy"><span>'+esc(x.e.label)+'</span><small>'+esc(x.e.sub)+'</small></button>').join('')+'</div>'+(group.length>18?'<p class="search-empty">ほか'+(group.length-18)+'件あります。ことばを足すと絞り込めます。</p>':'');}).join('');}
document.querySelector('#globalSearch')?.addEventListener('input',e=>{renderGlobalSearch(e.target.value.trim());});
document.querySelector('#searchGroups')?.addEventListener('click',e=>{const b=e.target.closest('[data-hit]');if(!b)return;const hit=searchHits[Number(b.getAttribute('data-hit'))];if(!hit)return;if(hit.charId){const t=document.querySelector('.mode-tab[data-mode="'+hit.charMode+'"]');if(t)t.click();selectCharacter(hit.charId);}else{selectAsset(hit.web,hit.label,hit.original);}});

/* ===== prototype rebuild additions (2026-11-21) ===== */
function foldKana(s){return String(s||'').replace(/[ァ-ヶ]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0x60);});}

/* quick-cat counts, computed from catalog.json (shape unchanged) */
(function(){
  var spans=document.querySelectorAll('[data-cat-count]');
  if(!spans.length)return;
  fetch('catalog.json').then(function(r){return r.json();}).then(function(c){
    var chars=0;Object.keys(c.characters||{}).forEach(function(k){var ch=c.characters[k];chars+=(ch.fullbody||[]).length+(ch.expressions||[]).length;});
    var g=c.groups||{};var scenes=((g.files)||[]).length+((g.daily&&g.daily.files)||[]).length+((g.learning&&g.learning.files)||[]).length;
    var bgd=(c.backgrounds&&c.backgrounds.daily&&c.backgrounds.daily.files)||[];var bgn=bgd.length+(typeof fantasyBackgrounds!=='undefined'?fantasyBackgrounds.length:0)+(((c.backgrounds&&c.backgrounds.factory&&c.backgrounds.factory.files)||[]).length);
    var fg=(c.fantasy&&c.fantasy.groups&&c.fantasy.groups.files)||[];
    var mons=(typeof fantasyMonsterSets!=='undefined')?fantasyMonsterSets.reduce(function(a,set){return a+set.names.length;},0):402;
    var fch=(typeof fantasyCharacters!=='undefined')?fantasyCharacters.length:0;
    var vals={characters:chars+'点',scenes:scenes+'点',items:((c.items&&c.items.files)||[]).length+'点',words:((c.words&&c.words.files)||[]).length+'点',toys:((c.toys&&c.toys.files)||[]).length+'点',history:(((c.history&&c.history.figures)||[]).length+((c.history&&c.history.related)||[]).length)+'点',backgrounds:bgn+'点',monsters:mons+'体',fantasy:(fg.length+fch)+'点'};
    spans.forEach(function(sp){var v=vals[sp.getAttribute('data-cat-count')];if(v)sp.textContent=v;});
  }).catch(function(){});
})();

/* quick-cat anchor scrolling (scene section / sticker LAB) */
document.querySelectorAll('.quick-cat[data-goto-anchor]').forEach(function(btn){
  btn.addEventListener('click',function(){
    var id=btn.getAttribute('data-goto-anchor');
    setTimeout(function(){var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});},120);
  });
});

/* in-site guide viewer: renders the existing .md files without leaving the site */
(function(){
  var modal=document.getElementById('guideModal'),body=document.getElementById('guideBody'),title=document.getElementById('guideTitle'),closeBtn=document.getElementById('guideClose');
  if(!modal)return;
  var titles={'AI-GUIDE.md':'AI向けガイド','NAVI-USAGE.md':'運用ガイド','README.md':'README'};
  var cache={};
  function escHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function inline(s){
    s=escHtml(s);
    s=s.replace(/`([^`]+)`/g,'<code>$1</code>');
    s=s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
    s=s.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
    return s;
  }
  function render(md){
    var lines=md.split('\n'),out=[],inCode=false,inList=false,inTable=false;
    function closeBlocks(){if(inList){out.push('</ul>');inList=false;}if(inTable){out.push('</tbody></table>');inTable=false;}}
    lines.forEach(function(ln){
      if(ln.trim().indexOf('```')===0){if(inCode){out.push('</code></pre>');inCode=false;}else{closeBlocks();out.push('<pre><code>');inCode=true;}return;}
      if(inCode){out.push(escHtml(ln));return;}
      var m;
      if((m=ln.match(/^(#{1,4})\s+(.*)$/))){closeBlocks();var lv=Math.min(m[1].length+2,6);out.push('<h'+lv+'>'+inline(m[2])+'</h'+lv+'>');return;}
      if(/^\s*(-{3,}|\*{3,})\s*$/.test(ln)){closeBlocks();out.push('<hr>');return;}
      if((m=ln.match(/^\s*[-*]\s+(.*)$/))){if(!inList){out.push('<ul>');inList=true;}out.push('<li>'+inline(m[1])+'</li>');return;}
      if((m=ln.match(/^\s*\d+[.)]\s+(.*)$/))){if(!inList){out.push('<ul>');inList=true;}out.push('<li>'+inline(m[1])+'</li>');return;}
      if(ln.trim().indexOf('|')===0&&ln.trim().slice(-1)==='|'){
        var cells=ln.trim().slice(1,-1).split('|').map(function(x){return x.trim();});
        if(cells.every(function(x){return /^:?-{2,}:?$/.test(x);}))return;
        if(!inTable){out.push('<table><tbody>');inTable=true;}
        out.push('<tr>'+cells.map(function(x){return '<td>'+inline(x)+'</td>';}).join('')+'</tr>');return;
      }
      if(ln.trim().indexOf('>')===0){closeBlocks();out.push('<blockquote>'+inline(ln.replace(/^\s*>\s?/,''))+'</blockquote>');return;}
      if(!ln.trim()){closeBlocks();return;}
      closeBlocks();out.push('<p>'+inline(ln)+'</p>');
    });
    if(inCode)out.push('</code></pre>');closeBlocks();
    return out.join('\n');
  }
  function openGuide(file){
    title.textContent=titles[file]||'ガイド';
    modal.hidden=false;document.body.style.overflow='hidden';
    if(cache[file]){body.innerHTML=cache[file];return;}
    body.innerHTML='<p>読み込み中…</p>';
    fetch(file).then(function(r){return r.text();}).then(function(md){cache[file]=render(md);body.innerHTML=cache[file];body.scrollTop=0;})
    .catch(function(){body.innerHTML='<p>読み込めませんでした。</p>';});
  }
  function closeGuide(){modal.hidden=true;document.body.style.overflow='';}
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-guide]');
    if(a){e.preventDefault();openGuide(a.getAttribute('data-guide'));}
  });
  closeBtn.addEventListener('click',closeGuide);
  modal.addEventListener('click',function(e){if(e.target===modal)closeGuide();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden)closeGuide();});
})();

/* item readings for hiragana search */
var ITEM_READINGS={randoseru:'らんどせる',uwabaki:'うわばき','kouhaku-boshi':'こうはくぼうし',enpitsu:'えんぴつ',keshigomu:'けしごむ',jougi:'じょうぎ',hasami:'はさみ',nori:'のり',note:'のーと',kyoukasho:'きょうかしょ',tablet:'たぶれっと',fudebako:'ふでばこ','kokuban-keshi':'こくばんけし',chalk:'ちょーく',tokei:'とけい',chikyugi:'ちきゅうぎ',mushimegane:'むしめがね',suitou:'すいとう',kasa:'かさ','bousai-zukin':'ぼうさいずきん','gyunyu-bin':'ぎゅうにゅうびん',recorder:'りこーだー',nawatobi:'なわとび',houki:'ほうき','oudan-ki':'おうだんき','kyukyu-bako':'きゅうきゅうばこ',helmet:'へるめっと',mask:'ますく',taionkei:'たいおんけい',haburashi:'はぶらし','hand-soap':'はんどそーぷ',whistle:'ほいっする',megaphone:'めがほん',bucket:'ばけつ',chiritori:'ちりとり',mop:'もっぷ',koinobori:'こいのぼり','kagami-mochi':'かがみもち',kadomatsu:'かどまつ',tanabata:'たなばたのささかざり',furin:'ふうりん',suika:'すいか',asagao:'あさがお',sakura:'さくら',momiji:'もみじ',pumpkin:'はろうぃんかぼちゃ','christmas-tree':'くりすますつりー',yukidaruma:'ゆきだるま',shikenkan:'しけんかん',beaker:'びーかー','alcohol-lamp':'あるこーるらんぷ',tenbin:'うわざらてんびん',soroban:'そろばん',bundoki:'ぶんどき',compass:'こんぱす','sankaku-jougi':'さんかくじょうぎ',pianica:'ぴあにか',tambourine:'たんばりん',mokkin:'もっきん',enogu:'えのぐ',tobibako:'とびばこ',shoukaki:'しょうかき','soccer-ball':'さっかーぼーる',basketball:'ばすけっとぼーる',beatban:'びーとばん',postbox:'ぽすと',ukiwa:'うきわ',triangle:'とらいあんぐる',castanet:'かすたねっと',dodgeball:'どっじぼーる',mat:'まっと',bat:'ばっと',harmonica:'はーもにか',volleyball:'ばれーぼーる',crayon:'くれよん','iro-enpitsu':'いろえんぴつ',fude:'ふで',suzuri:'すずり',shitajiki:'したじき','kokugo-jiten':'こくごじてん',candy:'きゃんでぃ',chocolate:'ちょこれーと',firetruck:'しょうぼうしゃ',ambulance:'きゅうきゅうしゃ',policecar:'ぱとかー',tetsubo:'てつぼう',buranko:'ぶらんこ',suberidai:'すべりだい','hula-hoop':'ふらふーぷ','badminton-racket':'ばどみんとんらけっと','takkyu-racket':'たっきゅうらけっと','baseball-glove':'やきゅうぐろーぶ',kendama:'けんだま',taiko:'たいこ',maracas:'まらかす',handbell:'はんどべる',kenbikyo:'けんびきょう',jogo:'じょうご',jishaku:'じしゃく',sougankyo:'そうがんきょう','bento-bako':'べんとうばこ',zokin:'ぞうきん',apron:'えぷろん','hina-ningyo':'ひなにんぎょう',tako:'たこ'};
var _origBuildSearchIndex=buildSearchIndex;
buildSearchIndex=function(){var idx=_origBuildSearchIndex();idx.forEach(function(e){if(e.kind==='道具・学用品'&&ITEM_READINGS[e.id])e.reading=ITEM_READINGS[e.id];});return idx;};
