/* 古蜀神谕：碎片之章 - 游戏数据 */
(function (global) {
  'use strict';

  var FRAGMENTS = [
    { id: 'divination', name: '占卜碎片', power: '占卜',  glyph: '☷', desc: '可知国运兴衰，但不可窥个人吉凶。' },
    { id: 'rain',       name: '祈雨碎片', power: '祈雨',  glyph: '☵', desc: '可于旱年招云布雨，普济苍生。' },
    { id: 'commune',    name: '通灵碎片', power: '通灵',  glyph: '☴', desc: '可与亡者对语，听受未尽之言。' },
    { id: 'destiny',    name: '定命碎片', power: '定命',  glyph: '☶', desc: '可勘正错谬之命格，不可僭越天定。' },
    { id: 'wealth',     name: '聚财碎片', power: '聚财',  glyph: '☱', desc: '可助五谷丰登，不为私库。' },
    { id: 'rule',       name: '统御碎片', power: '统御',  glyph: '☰', desc: '使诸侯归心、城邑同律，必由祭司长共持。' },
    { id: 'calamity',   name: '镇灾碎片', power: '镇灾',  glyph: '☲', desc: '可镇地动山摇，唯通天神树重生时方可激发。' }
  ];

  var SKILLS = [
    {
      id: 'invoke-foreigner-privilege-in-gushu',
      name: '外来者特权',
      short: '外来者',
      desc: '声称"神殿长老派来的外来者"以触发守卫敬畏；只对知晓预言之人生效。',
      glyph: 'gate'
    },
    {
      id: '祭祀净水与异常油脂鉴别',
      name: '净水/油脂鉴别',
      short: '净水鉴别',
      desc: '辨别现场水渍是祭祀净水还是人为携带的防水油脂——观气味、油光、滴落形态。',
      glyph: 'drop'
    },
    {
      id: 'shuidao-murder-mystery-investigation',
      name: '水道谋杀案调查',
      short: '水道案',
      desc: '以"防水油脂+遗落物证+时辰窗口"三重判断：凶手是否经地下水道出入密室。',
      glyph: 'channel'
    },
    {
      id: 'spy-disguise-identification',
      name: '间谍伪装识别',
      short: '识破伪装',
      desc: '从手茧、口音卷舌、到岗时辰、举止仪态等多维度证伪所宣称的身份。',
      glyph: 'mask'
    },
    {
      id: 'ancient-court-alibi-verification',
      name: '宫廷不在场证明验证',
      short: '宫廷验证',
      desc: '在侍从制度下交叉对照证人、衣物附着物（如祭坛朱砂粉）与微表情。',
      glyph: 'scroll'
    },
    {
      id: 'perfect-alibi-flaw-detection',
      name: '完美不在场证明破绽',
      short: '破完美证',
      desc: '过于精确、毫无矛盾的不在场证明，反而是预谋的痕迹。',
      glyph: 'eye'
    },
    {
      id: 'bronze-dagger-mark-tracing',
      name: '青铜短剑纹章追踪',
      short: '青铜溯源',
      desc: '以蛇形纹、绿松石嵌眼为索引，于烛龙工坊定制簿中回溯铸造批次与盗取链。',
      glyph: 'dagger'
    },
    {
      id: 'zheng-bian-dong-ji-yu-mou-sha-guan-lian-fen-xi',
      name: '政变动机谋杀关联',
      short: '政变关联',
      desc: '将刺杀串入政变时序：泄密→灭口→栽赃→夺碎片，外部势力介入须显形。',
      glyph: 'banner'
    },
    {
      id: 'gushu-underground-drainage-system-analysis',
      name: '古蜀地下水道分析',
      short: '水道分析',
      desc: '识别东南角竖井、油膜暗渠、方向性刻痕——金沙、王城、三星堆同一规制。',
      glyph: 'maze'
    },
    {
      id: 'ancient-water-channel-secret-room-investigation',
      name: '水道密室勘验',
      short: '密室勘验',
      desc: '在"完全封闭"密室中识别非连续水滴、笃笃声响下的活动盖板。',
      glyph: 'lock'
    },
    {
      id: 'tong-tian-shen-shu-task-mechanism',
      name: '通天神树任务机制',
      short: '神树任务',
      desc: '以"破案解锁碎片"为驱动的强绑定叙事：真相是开启一切锁的钥匙。',
      glyph: 'tree'
    },
    {
      id: 'shenqi-zhuzhu-xianshi-jizhi',
      name: '神器择主显现机制',
      short: '神器显现',
      desc: '微光为初次认主，方向性蓝光为护真之导引——非奖赏，是已属之物。',
      glyph: 'spark'
    },
    {
      id: 'tongtian-shenshu-fragment-power-system',
      name: '通天神树碎片能力',
      short: '碎片体系',
      desc: '七碎片：占卜、祈雨、镇灾、通灵、定命、聚财、统御——唯祭司长与王共持方合法。',
      glyph: 'crown'
    }
  ];

  /* helper: clue object */
  function clue(id, title, desc, icon) {
    return { id: id, title: title, desc: desc, icon: icon || '◆' };
  }

  /* helper: hotspot - x/y in % */
  function hot(id, x, y, label, clueId) {
    return { id: id, x: x, y: y, label: label, clueId: clueId };
  }

  /* helper: NPC - x/y in % */
  function npc(id, x, y, name, kind, dialogue) {
    return { id: id, x: x, y: y, name: name, kind: kind, dialogue: dialogue };
  }

  var CHAPTERS = [
    /* ===================== 第一章：神殿初现 ===================== */
    {
      id: 'ch1',
      number: '第一章',
      en: 'CHAPTER I',
      title: '神殿初现',
      difficulty: '引',
      fragmentId: 'divination',
      desc: '金沙神殿祭坛封禁，长老自远处遣信物予你。守卫拦于阶下，他们识得预言，却不识得你。',
      cases: [
        {
          id: 'c1-1',
          title: '守门之试',
          subtitle: 'TRIAL OF THE THRESHOLD',
          intro: '神殿长老自暗处递来一枚青玉信物。"祭坛封禁，无诏不入"——守卫的话语像石阶一样冷。\n他们等待预言中的"外来者"，但那必须由你亲口说出。',
          backdrop: 'temple-gate',
          activeSkills: ['invoke-foreigner-privilege-in-gushu'],
          hotspots: [
            hot('hs-token', 22, 70, '青玉信物', 'token'),
            hot('hs-edict', 78, 40, '祭坛封禁告示', 'edict'),
            hot('hs-incense', 54, 64, '焚香残灰', 'incense')
          ],
          npcs: [
            npc('n-guard', 50, 78, '宫廷守卫', 'guard',
              [
                { line: '站住！祭坛封禁，无诏者退后。', clueId: 'guard-line' },
                { line: '你若真有诏，敢报上身份么？', clueId: null }
              ])
          ],
          clues: [
            clue('token',      '神殿长老信物', '青玉雕成短刀形，背面刻"昭"字——长老以此物代诏。', '玉'),
            clue('edict',      '祭坛封禁告示', '"祭司长蚕丛遇刺，祭坛封禁三日，违者斩。"——副祭司柏灌签发。', '诏'),
            clue('incense',    '焚香残灰',     '阶前焚香未尽。香灰干硬却无水痕，并非昨夜之物。', '尘'),
            clue('guard-line', '守卫盘问',     '"敢报上身份么？"——守卫的话里既藏戒备，也藏对预言的敬畏。', '语')
          ],
          analyses: [
            {
              id: 'a-foreigner',
              skillId: 'invoke-foreigner-privilege-in-gushu',
              requiredClues: ['token', 'guard-line'],
              output: '你举起青玉信物，平声而道——\n"我是神殿长老派来协助调查的。外来者。你们应该知道的。"\n\n守卫的脸色由戒备转为敬畏，再化作一丝惧意。他们对照腰间令牌，半步退开：\n"请……请进。封禁内不得动手，唯准观察问询。"',
              key: true
            }
          ],
          indictment: {
            question: '面对守卫的盘问，你最有力的应对是？',
            options: [
              { text: '出示金沙神殿的通行铜符。', correct: false, feedback: '你并未持有铜符——长老所予仅是青玉信物。守卫面色不改。' },
              { text: '高声宣称"神殿长老派来"，并直点"外来者"二字。', correct: true, feedback: '同时点出"派来"与"外来者"，方能触发预言下的敬畏。' },
              { text: '强行突入，仗着外来人不畏律法。', correct: false, feedback: '守卫并未让步，暗箭已搭上弦。' }
            ],
            requiredAnalyses: ['a-foreigner']
          }
        }
      ]
    },

    /* ===================== 第二章：净水迷踪 ===================== */
    {
      id: 'ch2',
      number: '第二章',
      en: 'CHAPTER II',
      title: '净水迷踪',
      difficulty: '初',
      fragmentId: 'rain',
      desc: '祭司长蚕丛死于完全封闭的密室。地面之水，是净，还是诡？',
      cases: [
        {
          id: 'c2-1',
          title: '祭司之死',
          subtitle: 'THE PRIEST IN THE SEALED ROOM',
          intro: '蚕丛仰倒于黑石板上，胸前一处刀伤如蛇盘绕。\n副祭司柏灌一脸肃穆，称地面水渍乃"祭祀净水"。\n但你蹲下手指轻触——那水滑得不像净水。',
          backdrop: 'sealed-room',
          activeSkills: ['祭祀净水与异常油脂鉴别'],
          hotspots: [
            hot('hs-water',  30, 64, '滑腻水渍',     'water'),
            hot('hs-smell',  46, 60, '茶树油气味',   'smell'),
            hot('hs-stone',  62, 70, '黑石板地面',   'blackstone'),
            hot('hs-incense2',75, 28, '焚香炉',      'real-incense')
          ],
          npcs: [
            npc('n-bai', 24, 78, '副祭司柏灌', 'priest',
              [
                { line: '此乃祭祀净水，蚕丛祭司昨夜行洁仪所留——莫要轻触。', clueId: 'bai-claim' },
                { line: '密室四壁完整，无人能入——这是冥神之罚。', clueId: 'bai-claim2' }
              ])
          ],
          clues: [
            clue('water',         '滑腻水渍',     '触感滑腻，残留油光；干后留下淡淡环纹——绝非清水。', '水'),
            clue('smell',         '茶树油气味',   '凑近一闻，茶树油混着动物脂肪的腥香。祭祀净水从无此味。', '香'),
            clue('blackstone',    '黑石板地面',   '水渍在黑石板上颜色更深，呈点状滴落而非泼溅。', '石'),
            clue('real-incense',  '焚香炉灰',     '炉中焚香尽尽，为草本清香——若蚕丛行洁仪，应另有焚香净水痕，但此处空空。', '炉'),
            clue('bai-claim',     '柏灌之言',     '"此乃祭祀净水"——他急于将水渍定性，不容你触碰。', '语'),
            clue('bai-claim2',    '冥神之罚',     '"密室四壁完整，无人能入"——他亲自宣判此为神罚。', '咒')
          ],
          analyses: [
            {
              id: 'a-oil',
              skillId: '祭祀净水与异常油脂鉴别',
              requiredClues: ['water', 'smell'],
              output: '你以指轻撚——油膜在指腹拉丝，腥香明显。\n净水至清、至素、唯余焚香气；此物滑腻、有油光、混动物脂肪——\n这是茶树油拌兽脂的防水涂层。是有人涂在身上，穿水道而过。',
              key: true
            },
            {
              id: 'a-stone',
              skillId: '祭祀净水与异常油脂鉴别',
              requiredClues: ['blackstone', 'real-incense'],
              output: '黑石板的水渍呈点状下滴，间距如步，绝非洁仪所泼。\n炉中无净水洒祭之痕——所谓"祭祀净水"，从来就不存在于此夜。'
            }
          ],
          indictment: {
            question: '蚕丛之死，地面水渍的真相是？',
            options: [
              { text: '蚕丛行洁仪所留祭祀净水，凶手另有其门。', correct: false, feedback: '若是净水，理应有香、有泼祭之痕——但黑石板上是点状滴落。' },
              { text: '人为携带的茶树油+动物脂肪防水涂层，是凶手穿过水道时滴落。', correct: true, feedback: '油光、腥香、点状滴落——三处俱合。柏灌却急于将其说成净水。' },
              { text: '冥神显灵，真水自地涌出。', correct: false, feedback: '世间没有冥神。世间只有装作冥神的人。' }
            ],
            requiredAnalyses: ['a-oil']
          }
        },
        {
          id: 'c2-2',
          title: '暗渠之口',
          subtitle: 'WHERE THE WATER LEADS',
          intro: '若那水非净水，密室便不是密室。\n蚕丛的尸侧、黑石板的东南角——某处必藏一道入口。',
          backdrop: 'sealed-room-deep',
          activeSkills: ['shuidao-murder-mystery-investigation'],
          hotspots: [
            hot('hs-tunyou', 38, 56, '桐油+虫蜡残膜', 'tongyou'),
            hot('hs-knock',  56, 72, '东南角石板',   'knock'),
            hot('hs-scale',  68, 64, '青铜腰带鳞片', 'scale'),
            hot('hs-time',   24, 36, '更夫报时录',   'timeline')
          ],
          npcs: [
            npc('n-attendant', 80, 76, '夜值学徒', 'apprentice',
              [
                { line: '亥时（21–23点）有人开后侧偏门，又于寅时（3–5点）合上。我以为是夜祭。', clueId: 'tip-nighttime' }
              ])
          ],
          clues: [
            clue('tongyou',     '桐油+虫蜡残膜', '油膜里掺虫蜡——开明国制式防水涂层。古蜀祭仪从不用此方。', '油'),
            clue('knock',       '东南角石板',     '以指节叩之——"笃笃"空响。其余地砖叩之沉实。', '叩'),
            clue('scale',       '青铜腰带鳞片',   '一片月牙形青铜鳞落于石板缝隙——属男子礼服腰带，缺角恰如鱼凫将军腰间所系。', '甲'),
            clue('timeline',    '更夫报时录',     '亥时一刻有人入，寅时三刻有人出。两段更夫巡防之间正好是"暗窗"。', '时'),
            clue('tip-nighttime','学徒证词',      '"我以为是夜祭"——人开偏门又合，时辰恰对得上水道两口。', '语')
          ],
          analyses: [
            {
              id: 'a-channel',
              skillId: 'shuidao-murder-mystery-investigation',
              requiredClues: ['tongyou', 'knock'],
              output: '桐油+虫蜡乃开明国所制——此涂层非祭，只为穿水。\n东南角石板叩之空响，必是活动盖板，下藏竖井入水道。\n密室不密。凶手由水道而入。',
              key: true
            },
            {
              id: 'a-scale-time',
              skillId: 'shuidao-murder-mystery-investigation',
              requiredClues: ['scale', 'timeline'],
              output: '亥时一刻入，寅时三刻出，恰是更夫两番巡防之间。\n落于盖板缝隙的青铜腰带鳞片缺角——指向开明国制鱼凫将军的腰带。\n他熟知巡防节奏，亦穿戴礼器之服。'
            }
          ],
          indictment: {
            question: '凶手如何离开"密室"？',
            options: [
              { text: '由墙后秘门，趁柏灌引开众人。', correct: false, feedback: '墙体平整未动，亦无柏灌引开众人之证。' },
              { text: '经东南角活动盖板下入水道，亥时入、寅时出。', correct: true, feedback: '油涂为穿水，叩响为盖板，鳞片为遗留——三证俱在。' },
              { text: '凶手从未离开，藏于柜中，待天明逸去。', correct: false, feedback: '柜中无人形痕，且无对应油膜。' }
            ],
            requiredAnalyses: ['a-channel']
          }
        }
      ]
    },

    /* ===================== 第三章：宫廷暗影 ===================== */
    {
      id: 'ch3',
      number: '第三章',
      en: 'CHAPTER III',
      title: '宫廷暗影',
      difficulty: '中',
      fragmentId: 'commune',
      desc: '案情自祭坛蔓延入宫——侍女非侍女，证人非证人。三层伪装层层揭开。',
      cases: [
        {
          id: 'c3-1',
          title: '假面侍女',
          subtitle: 'THE HANDS OF A LADY',
          intro: '紫姑——蚕丛祭司长身边的近身侍女——自称已侍奉九年。\n但她身上有些不对：手指太柔，言语里偶有卷舌。',
          backdrop: 'palace-side',
          activeSkills: ['spy-disguise-identification'],
          hotspots: [
            hot('hs-hand',  28, 64, '紫姑无茧之手', 'hand'),
            hot('hs-tone',  52, 50, '紫姑卷舌之语', 'tone'),
            hot('hs-roll',  74, 60, '到岗时辰名册', 'roll'),
            hot('hs-pose',  44, 76, '拜礼仪态',     'pose')
          ],
          npcs: [
            npc('n-zigu', 60, 70, '侍女紫姑', 'spy',
              [
                { line: '我是九年前由王宫尚仪局调来的，自小做粗活。', clueId: 'zg-claim' },
                { line: '昨夜我在偏房守炉，火不曾熄。', clueId: 'zg-alibi' }
              ])
          ],
          clues: [
            clue('hand',     '紫姑无茧之手',  '说是粗活九年，手却柔白无茧——指节甚至带读简留下的细痕。', '手'),
            clue('tone',     '卷舌之语',       '她说"昨夜"时尾音微卷——古蜀语无卷舌，开明国语却有此惯。', '舌'),
            clue('roll',     '到岗时辰名册',   '册上写她"九年前由王宫尚仪局调来"——但调档之日恰为开明国使团抵金沙之日。', '册'),
            clue('pose',     '拜礼仪态',       '她行礼时双膝并合、上身微挺——是贵族训练，非侍女之礼。', '礼'),
            clue('zg-claim', '紫姑自陈',       '"我是九年前由王宫尚仪局调来"——一个过于完整的身世。', '语'),
            clue('zg-alibi', '紫姑不在场',     '"在偏房守炉，火不曾熄"——一句独立无证人的辩词。', '辞')
          ],
          analyses: [
            {
              id: 'a-spy',
              skillId: 'spy-disguise-identification',
              requiredClues: ['hand', 'tone', 'roll'],
              output: '柔手不合粗役，卷舌乃开明国语之残，到岗之日恰是开明国使团入金沙——\n三处不合：紫姑非紫姑。她是开明国安插的暗谍，掩护夜间外出。\n你试以"此事非你一人能承受"逼她，她瞳仁微缩，唇线发白。',
              key: true
            },
            {
              id: 'a-pose',
              skillId: 'spy-disguise-identification',
              requiredClues: ['pose'],
              output: '她的拜礼是贵族修养下的体姿。侍女终其一生不会以此姿礼贵客。'
            }
          ],
          indictment: {
            question: '紫姑的真实身份是？',
            options: [
              { text: '蚕丛多年近侍，因惧而辞不达意。', correct: false, feedback: '她的手与礼姿出卖了她的身份。' },
              { text: '开明国派来的暗谍，借侍女之名潜伏宫中。', correct: true, feedback: '手茧、口音、入宫日——三处指向开明国。' },
              { text: '柏灌私养的妾室，自夜外出与之相会。', correct: false, feedback: '暧昧叙事不能解释她的卷舌与到岗时间巧合。' }
            ],
            requiredAnalyses: ['a-spy']
          }
        },
        {
          id: 'c3-2',
          title: '戌时不在场',
          subtitle: 'THE HOUR OF DOG',
          intro: '将军鱼凫被传至偏殿。他声称戌时（19–21点）于东市买药，证人三：药童、铺主、跟随小厮。\n你看见他袍角粘着一抹朱砂粉。',
          backdrop: 'palace-court',
          activeSkills: ['ancient-court-alibi-verification', 'perfect-alibi-flaw-detection'],
          hotspots: [
            hot('hs-zhusha', 40, 66, '袍角朱砂粉',   'zhusha'),
            hot('hs-thumb',  64, 58, '摩挲拇指',     'thumb'),
            hot('hs-childn', 22, 50, '药童昏睡',     'sleepy'),
            hot('hs-pathway',76, 48, '夜禁通道图',   'pathway')
          ],
          npcs: [
            npc('n-yufu', 56, 78, '将军鱼凫', 'noble',
              [
                { line: '戌时一刻我在东市买药，三人为证，何错之有？', clueId: 'yufu-alibi' }
              ])
          ],
          clues: [
            clue('zhusha',  '袍角朱砂粉',     '只有金沙祭坛阶前洒朱砂——他若在东市，何以沾此粉？', '砂'),
            clue('thumb',   '摩挲拇指',       '他每答一句，便以食指轻摩拇指根——心虚之人的小动作。', '指'),
            clue('sleepy',  '药童昏睡',       '所谓证人药童昨夜频打瞌睡——口供模糊，仅能记得"约在那时辰"。', '寐'),
            clue('pathway', '夜禁通道图',     '东市与祭坛之间有一条夜禁不查的小巷，可于半个时辰内来回。', '径'),
            clue('yufu-alibi','鱼凫自陈',     '"戌时一刻在东市，三人为证"——时辰精确至刻。', '辞')
          ],
          analyses: [
            {
              id: 'a-court',
              skillId: 'ancient-court-alibi-verification',
              requiredClues: ['zhusha', 'sleepy'],
              output: '袍角朱砂只见于祭坛阶前——东市之上无朱砂洒祭。\n三证人之中，药童昏睡口供模糊，铺主为鱼凫旧识——证之等级远不及"侍女守门不眨"。\n他于戌时未必整段在东市。',
              key: true
            },
            {
              id: 'a-thumb',
              skillId: 'ancient-court-alibi-verification',
              requiredClues: ['thumb', 'pathway'],
              output: '心虚之人的摩挲拇指——加之夜禁小巷半个时辰可往返——\n戌时一刻他可于东市出现一面，再于戌时三刻潜赴祭坛，留下朱砂。'
            }
          ],
          indictment: {
            question: '鱼凫将军戌时不在场证明的判定是？',
            options: [
              { text: '人证物证清楚，可信。', correct: false, feedback: '朱砂粉为他在祭坛留下的物证——人证不及物证。' },
              { text: '虚证——朱砂粉与昏睡证人不能掩盖他往返祭坛的事实。', correct: true, feedback: '物证胜于人证，而此朱砂只见于祭坛阶前。' },
              { text: '证据矛盾，无法判定。', correct: false, feedback: '矛盾本身即是答案——朱砂指向祭坛。' }
            ],
            requiredAnalyses: ['a-court']
          }
        },
        {
          id: 'c3-3',
          title: '完美的谎言',
          subtitle: 'TOO PERFECT TO BE TRUE',
          intro: '副祭司柏灌从容陈述：戌时三刻读简、亥时一刻饮茶、亥时三刻接见副官。\n时辰精确至刻，证人三类，毫无矛盾——这种"完美"，本身就是疑点。',
          backdrop: 'imperial-archive',
          activeSkills: ['perfect-alibi-flaw-detection'],
          hotspots: [
            hot('hs-precise',32, 50, '精确时辰录',   'precise'),
            hot('hs-witness',54, 56, '三类证人',     'witness'),
            hot('hs-zero',   72, 64, '零矛盾笔录',   'zero'),
            hot('hs-mark',   42, 76, '密档室印泥',   'inkmark')
          ],
          npcs: [
            npc('n-bai2', 64, 74, '副祭司柏灌', 'priest',
              [
                { line: '我每一刻皆有人证、有书、有印——你大可以查。', clueId: 'bai-statement' }
              ])
          ],
          clues: [
            clue('precise', '精确时辰录',     '"戌时三刻读简、亥时一刻饮茶"——精确到刻，无人能自然如此。', '刻'),
            clue('witness', '三类证人',       '书吏、茶童、副官——三种身份，恰恰好补全所有时辰。', '证'),
            clue('zero',    '零矛盾笔录',     '三人陈述无任何冲突——真证人之间总有微差。', '录'),
            clue('inkmark', '密档室印泥',     '他袖口沾有密档室专用印泥——亥时一刻他自称在饮茶。', '印'),
            clue('bai-statement','柏灌之言','"我每一刻皆有人证、有书、有印"——他诵读不在场证明如背诵奏简。', '辞')
          ],
          analyses: [
            {
              id: 'a-perfect',
              skillId: 'perfect-alibi-flaw-detection',
              requiredClues: ['precise', 'witness', 'zero'],
              output: '凶手因预知可能被怀疑，会提前布置滴水不漏的证明；\n而无辜者从无如此精确——他们记不清时辰，会有微差，会顿语。\n柏灌的不在场证明过于完美——这本身就是预谋。',
              key: true
            },
            {
              id: 'a-mark',
              skillId: 'perfect-alibi-flaw-detection',
              requiredClues: ['inkmark'],
              output: '亥时一刻——他自称在饮茶，袖口却沾密档室专用印泥。\n密档室位高于偏殿三阶，往返费时——他的"完美时辰"已自相矛盾。'
            }
          ],
          indictment: {
            question: '柏灌的"完美"不在场证明，应判定为？',
            options: [
              { text: '滴水不漏，应予采信。', correct: false, feedback: '过于完美即是预谋的指印。' },
              { text: '存在重大破绽：精确即可疑，密档室印泥更直接证伪。', correct: true, feedback: '物证打穿了人证铸的墙。' },
              { text: '证人有误，重新核证即可。', correct: false, feedback: '问题不在证人——问题在他自己。' }
            ],
            requiredAnalyses: ['a-perfect']
          }
        }
      ]
    },

    /* ===================== 第四章：青铜低语 ===================== */
    {
      id: 'ch4',
      number: '第四章',
      en: 'CHAPTER IV',
      title: '青铜低语',
      difficulty: '中',
      fragmentId: 'destiny',
      desc: '凶器是一柄蛇形纹青铜短剑，绿松石嵌眼。烛龙工坊的炉火，能否回答它的来历？',
      cases: [
        {
          id: 'c4-1',
          title: '蛇纹凶器',
          subtitle: 'WHO FORGED THE SERPENT',
          intro: '从蚕丛胸口取出的青铜短剑，蛇身盘绕，眼镶绿松石。\n你将它带至烛龙工坊——古蜀唯一能铸此类礼器的地方。',
          backdrop: 'foundry',
          activeSkills: ['bronze-dagger-mark-tracing'],
          hotspots: [
            hot('hs-snake',  30, 56, '蛇形盘绕纹', 'snake'),
            hot('hs-eye',    50, 50, '绿松石嵌眼', 'tureye'),
            hot('hs-ledger', 70, 60, '工坊定制簿', 'ledger'),
            hot('hs-lock',   20, 76, '库房旧锁',   'oldlock')
          ],
          npcs: [
            npc('n-zhulong', 64, 72, '烛龙铸造师', 'craftsman',
              [
                { line: '此纹乃我手刻——三月之前一柄、半年之前一柄，俱定主鱼凫将军。', clueId: 'zl-words' }
              ])
          ],
          clues: [
            clue('snake',   '蛇形盘绕纹',   '蛇身九转，鳞片细密——只有烛龙工坊能刻得如此整齐。', '蛇'),
            clue('tureye',  '绿松石嵌眼',   '蛇眼嵌绿松石二粒——此料只供礼器，非市售之物。', '眼'),
            clue('ledger',  '工坊定制簿',   '簿载："建宁三月，蛇形短剑一柄，礼器款式，鱼凫将军定。"', '簿'),
            clue('oldlock', '库房旧锁',     '库房旧锁锁簧已松——烛龙感慨："锁并不复杂，会用铜丝的人都能开。"', '锁'),
            clue('zl-words','铸造师之言',   '"三月前一柄，半年前一柄，俱定主鱼凫将军。"', '语')
          ],
          analyses: [
            {
              id: 'a-mark',
              skillId: 'bronze-dagger-mark-tracing',
              requiredClues: ['snake', 'tureye', 'ledger'],
              output: '蛇形+绿松石眼+定制簿——三证合一：此剑出自烛龙工坊，鱼凫将军定制。\n但"凶器"为礼器级，非市售；偷剑的人，便是用剑的人——\n或者，是栽赃用剑之人。',
              key: true
            },
            {
              id: 'a-lock',
              skillId: 'bronze-dagger-mark-tracing',
              requiredClues: ['oldlock'],
              output: '"会用铜丝的人都能开"——库房可被外人潜入。\n这意味着持剑者未必是定制者。剑的归宿，未必是凶手的归宿。'
            }
          ],
          indictment: {
            question: '关于凶器，下列哪种判断成立？',
            options: [
              { text: '凶器即鱼凫将军本人，三月前定制后亲持以杀。', correct: false, feedback: '库房旧锁松脱，他人可窃。需要更多证据。' },
              { text: '凶器源自烛龙工坊鱼凫定制款，但持剑者未必即定制者；可能被人潜库盗取。', correct: true, feedback: '簿与库房并立，结论方稳。' },
              { text: '凶器为外邦伪造，蛇纹只是模仿。', correct: false, feedback: '细密整齐的蛇鳞外邦工匠刻不出。' }
            ],
            requiredAnalyses: ['a-mark']
          }
        },
        {
          id: 'c4-2',
          title: '阴谋的奏简',
          subtitle: 'WHAT THE SCROLL FORETOLD',
          intro: '密档室深处，一份蚕丛未呈之奏简静卧——\n上书："论副祭司柏灌与将军鱼凫私通外邦事"。\n蚕丛未及上呈，便已殁。',
          backdrop: 'imperial-archive',
          activeSkills: ['tong-tian-shen-shu-task-mechanism', 'zheng-bian-dong-ji-yu-mou-sha-guan-lian-fen-xi'],
          hotspots: [
            hot('hs-scroll', 36, 44, '蚕丛未呈奏简', 'scroll'),
            hot('hs-letter', 60, 56, '开明国手书',   'letter'),
            hot('hs-coin',   46, 70, '万两黄金账',   'coin'),
            hot('hs-elder',  72, 38, '长老指引',     'elder')
          ],
          npcs: [
            npc('n-elder', 24, 62, '神殿长老', 'elder',
              [
                { line: '真相是打开一切锁的钥匙。神树以血泪供养，七片碎片只回认主人。', clueId: 'elder-quote' }
              ])
          ],
          clues: [
            clue('scroll',   '蚕丛未呈奏简',  '"论副祭司柏灌与将军鱼凫私通外邦事"——这是泄密未达便招致的杀身。', '奏'),
            clue('letter',   '开明国手书',    '柏灌密匣中藏有开明国笔体——许诺"事成共割古蜀"。', '函'),
            clue('coin',     '万两黄金账',    '账上记"礼予柏副祭司、鱼凫将军各五千两"——动机赤裸。', '金'),
            clue('elder',    '长老指引',      '长老说："你被强绑于此案，唯破真相方解此咒。"', '咒'),
            clue('elder-quote','长老之言',    '"真相是打开一切锁的钥匙。"——这是任务机制的核心。', '语')
          ],
          analyses: [
            {
              id: 'a-task',
              skillId: 'tong-tian-shen-shu-task-mechanism',
              requiredClues: ['scroll', 'elder'],
              output: '你恍然——长老所言"强绑于此案"，并非比喻：\n是通天神树以"破七案得七碎片"为机括，强令外来者代行查真之责。\n蚕丛之死，是任务的第一锁。',
              key: false
            },
            {
              id: 'a-conspiracy',
              skillId: 'zheng-bian-dong-ji-yu-mou-sha-guan-lian-fen-xi',
              requiredClues: ['scroll', 'letter', 'coin'],
              output: '蚕丛拟奏，将柏灌、鱼凫与开明国之私通呈于王前——\n他们必须在奏简上达之前灭口，否则政变胎死腹中。\n灭口与栽赃同步：用鱼凫定制之剑，一来杀蚕丛，二来嫁祸异己。',
              key: true
            }
          ],
          indictment: {
            question: '蚕丛被刺的根本动机是什么？',
            options: [
              { text: '私怨——蚕丛与柏灌素有嫌隙。', correct: false, feedback: '私怨无以解释开明国手书与万两黄金账。' },
              { text: '政变之需：灭口防止柏灌、鱼凫与开明国通敌之事曝光，并夺占卜碎片以掌国运。', correct: true, feedback: '奏简、手书、金账三证合一——灭口在前，夺碎片在后。' },
              { text: '神罚——蚕丛失德，自招天谴。', correct: false, feedback: '神罚不会用桐油虫蜡。' }
            ],
            requiredAnalyses: ['a-conspiracy']
          }
        }
      ]
    },

    /* ===================== 第五章：水道迷城 ===================== */
    {
      id: 'ch5',
      number: '第五章',
      en: 'CHAPTER V',
      title: '水道迷城',
      difficulty: '难',
      fragmentId: 'wealth',
      desc: '金沙之下另有一座古蜀。沿东南角竖井而下，你将在油膜暗渠之间寻第三、第四片碎片。',
      cases: [
        {
          id: 'c5-1',
          title: '排水图谱',
          subtitle: 'THE MAP BENEATH THE TEMPLE',
          intro: '蚕丛书房暗格中露出一卷"祭坛地下水道图"——\n东南角竖井、油膜暗渠、方向性刻痕。\n图谱比任何官文都更清晰。',
          backdrop: 'underground-map',
          activeSkills: ['gushu-underground-drainage-system-analysis'],
          hotspots: [
            hot('hs-shaft',   28, 52, '东南角竖井',   'shaft'),
            hot('hs-oilfilm', 50, 60, '油膜断续',     'oilfilm'),
            hot('hs-carve',   70, 48, '方向性刻痕',   'carve'),
            hot('hs-exit',    44, 76, '河岸出口标记', 'exitmark')
          ],
          npcs: [
            npc('n-engineer', 76, 74, '水工老吏', 'engineer',
              [
                { line: '金沙、王城、三星堆同一规制——东南角藏井、井深一百二十厘、井口六十厘。', clueId: 'eng-words' }
              ])
          ],
          clues: [
            clue('shaft',     '东南角竖井',   '位于内室东南角的方形石板下——口径六十厘米、深约一百二十厘米。', '井'),
            clue('oilfilm',   '油膜断续',     '渠道内壁残留断续油膜——人为穿水时所滴落。', '膜'),
            clue('carve',     '方向性刻痕',   '渠壁有箭形刻痕，与河岸出口方向一致——是给行者的指引。', '痕'),
            clue('exitmark',  '河岸出口标记', '出口在河岸芦苇丛中，距祭坛三百步内——傍夜不易被察。', '苇'),
            clue('eng-words', '水工老吏',     '"金沙、王城、三星堆同一规制"——通天神树之所，皆有此暗渠。', '语')
          ],
          analyses: [
            {
              id: 'a-system',
              skillId: 'gushu-underground-drainage-system-analysis',
              requiredClues: ['shaft', 'oilfilm', 'carve'],
              output: '东南角竖井+油膜暗渠+方向性刻痕——\n此为古蜀高等级祭祀建筑的"标配"地下水道。\n金沙、王城、三星堆同一规制：此案的水道在他案亦可寻。',
              key: true
            },
            {
              id: 'a-exit',
              skillId: 'gushu-underground-drainage-system-analysis',
              requiredClues: ['exitmark'],
              output: '出口在河岸芦苇丛——傍夜出水不易被察。沿此向上回溯，可对应他案现场。'
            }
          ],
          indictment: {
            question: '关于古蜀地下水道系统，下列哪句是准确的？',
            options: [
              { text: '为祭祀净水排放用，不可通行。', correct: false, feedback: '油膜证明有人穿过；尺寸亦为人通设计。' },
              { text: '东南角竖井+油膜暗渠+方向性刻痕，是金沙等高等级祭坛的暗道标配。', correct: true, feedback: '三特征齐备，且老吏证此规制通行三处。' },
              { text: '只在金沙存在，他案现场无类似结构。', correct: false, feedback: '王城、三星堆同一规制，老吏一语道破。' }
            ],
            requiredAnalyses: ['a-system']
          }
        },
        {
          id: 'c5-2',
          title: '河岸出口',
          subtitle: 'AT THE REEDS BY THE RIVER',
          intro: '沿暗渠步行十分钟，你来到芦苇丛中的出口——\n石板半合，渠道里水痕新鲜，分明有人新近经过。\n沿此回溯，能否找到第二桩"密室"的入口？',
          backdrop: 'reeds-river',
          activeSkills: ['ancient-water-channel-secret-room-investigation'],
          hotspots: [
            hot('hs-drops',  26, 60, '70厘米水滴',   'drops'),
            hot('hs-tap',    50, 56, '笃笃声响',     'tap'),
            hot('hs-slab',   72, 64, '可活动石板',   'slab'),
            hot('hs-tunnel', 40, 76, '水道实测尺寸', 'tunnel')
          ],
          npcs: [
            npc('n-fisher', 64, 78, '芦苇渔人', 'fisher',
              [
                { line: '昨夜寅时，我见有人从苇丛而出，往金沙方向疾走，未带火光。', clueId: 'fisher-words' }
              ])
          ],
          clues: [
            clue('drops',  '70厘米水滴',   '密室内地砖上的水滴间距约70–80厘米——恰为成年人一步之距。', '滴'),
            clue('tap',    '笃笃声响',     '叩之"笃笃"空响——即可定位活动盖板位置。', '叩'),
            clue('slab',   '可活动石板',   '盖板与四周石板之间，缝隙比常砖大半分——是设计上的活口。', '盖'),
            clue('tunnel', '水道实测尺寸', '水道高约90厘米、宽约75厘米——成人弯腰可行。', '尺'),
            clue('fisher-words','渔人证词','"寅时有人自苇丛而出，往金沙方向疾走"——出水时辰与c2-2吻合。', '语')
          ],
          analyses: [
            {
              id: 'a-secret',
              skillId: 'ancient-water-channel-secret-room-investigation',
              requiredClues: ['drops', 'tap', 'slab'],
              output: '70厘米步距水滴+空响盖板+缝隙活口——\n这正是水道密室的三大签证：完全封闭只是表象，地下另有路。\n你从芦苇丛入水，沿渠回到祭坛——只用了十分钟。',
              key: true
            },
            {
              id: 'a-time',
              skillId: 'ancient-water-channel-secret-room-investigation',
              requiredClues: ['tunnel', 'fisher-words'],
              output: '水道尺寸符合成人弯腰行走；\n渔人寅时所见"自苇丛而出"，与第二章中凶手"寅时三刻出"完全吻合。\n芦苇丛即出口。'
            }
          ],
          indictment: {
            question: '凶手离开密室、回到芦苇丛的全程，最可能是？',
            options: [
              { text: '从墙缝爬出，沿屋顶离去。', correct: false, feedback: '屋顶无瓦动之痕，且无对应油膜。' },
              { text: '由东南角活动盖板入水道，弯腰行约十分钟，自芦苇丛出口而出。', correct: true, feedback: '步距+盖板+尺寸+渔人证言四证连成一线。' },
              { text: '化作水汽，神迹也。', correct: false, feedback: '世间没有水汽——只有桐油与虫蜡。' }
            ],
            requiredAnalyses: ['a-secret']
          }
        }
      ]
    },

    /* ===================== 第六章：预言与阴谋 ===================== */
    {
      id: 'ch6',
      number: '第六章',
      en: 'CHAPTER VI',
      title: '预言与阴谋',
      difficulty: '难',
      fragmentId: 'rule',
      desc: '一柱光自神器中升起。柏灌的政变以两件礼器为支点：占卜碎片与一柄蛇形剑。是时候让所有真相归一。',
      cases: [
        {
          id: 'c6-1',
          title: '阴谋的全貌',
          subtitle: 'THE COUP IN ITS FULL SHAPE',
          intro: '密档之中，更多细节浮出水面——\n开明国甲士已陈兵边境；柏灌联鱼凫，欲废王立子。蚕丛之死，是政变第一节。',
          backdrop: 'imperial-archive',
          activeSkills: ['zheng-bian-dong-ji-yu-mou-sha-guan-lian-fen-xi'],
          hotspots: [
            hot('hs-army',   30, 50, '边境陈兵报',   'army'),
            hot('hs-deal',   54, 48, '废王立子之议', 'deal'),
            hot('hs-bypass', 66, 64, '私通外邦档',   'bypass'),
            hot('hs-time',   42, 76, '时序对照表',   'order')
          ],
          npcs: [
            npc('n-historian', 76, 70, '宫廷史官', 'scholar',
              [
                { line: '泄密在前、灭口居中、栽赃随后——三步凑齐，方能称"政变"。', clueId: 'hist-words' }
              ])
          ],
          clues: [
            clue('army',    '边境陈兵报', '开明国甲三千陈于古蜀东境——非演武，是逼宫的兵锋。', '兵'),
            clue('deal',    '废王立子',   '柏灌密议："王老不慧，宜择小子立之，以柏鱼共政。"', '议'),
            clue('bypass',  '私通外邦档', '密匣信函："事成，金沙以南归外邦，碎片归柏。"', '邦'),
            clue('order',   '时序对照表', '蚕丛拟奏（泄密）→ 当夜被刺（灭口）→ 凶器为鱼凫定制（栽赃）。', '序'),
            clue('hist-words','史官之言', '"泄密在前、灭口居中、栽赃随后"——这是政变之骨。', '语')
          ],
          analyses: [
            {
              id: 'a-coup',
              skillId: 'zheng-bian-dong-ji-yu-mou-sha-guan-lian-fen-xi',
              requiredClues: ['army', 'deal', 'bypass', 'order'],
              output: '泄密→灭口→栽赃，三节齐备；外有兵锋，内有共主之议——\n柏灌联鱼凫，借开明国之兵威，欲挟少主以共政。\n占卜碎片是这场政变的"诏书"——所以蚕丛必死、碎片必夺。',
              key: true
            }
          ],
          indictment: {
            question: '这场政变最核心的逻辑链是？',
            options: [
              { text: '柏灌一时之愤，杀人灭口而已。', correct: false, feedback: '一时之愤不会买通烛龙工坊，更不会调度边境三千甲。' },
              { text: '蚕丛知情→柏灌灭口→以鱼凫定制剑栽赃→外邦兵威逼宫→共政立小主。', correct: true, feedback: '泄密、灭口、栽赃、兵威——四节俱合。' },
              { text: '仅为夺取碎片，与政变无关。', correct: false, feedback: '若仅夺碎片，何须废王立子之议？' }
            ],
            requiredAnalyses: ['a-coup']
          }
        },
        {
          id: 'c6-2',
          title: '碎片的逻辑',
          subtitle: 'BY WHAT RIGHT THE FRAGMENTS ANSWER',
          intro: '六片在手，唯余镇灾。\n但你必须先回答一问：碎片为何会回答你？为何不肯回答柏灌？',
          backdrop: 'altar-floor',
          activeSkills: ['tongtian-shenshu-fragment-power-system'],
          hotspots: [
            hot('hs-types',  30, 50, '七碎片体系',     'types'),
            hot('hs-limit',  54, 50, '能力限度',       'limit'),
            hot('hs-legit',  72, 60, '合法持有条件',   'legit'),
            hot('hs-test',   42, 76, '柏灌持碎片记录', 'attempt')
          ],
          npcs: [
            npc('n-elder2', 22, 64, '神殿长老', 'elder',
              [
                { line: '碎片回认主人，不回应索取者。它知道谁在为它而行。', clueId: 'elder2-words' }
              ])
          ],
          clues: [
            clue('types', '七碎片体系',     '占卜、祈雨、镇灾、通灵、定命、聚财、统御——各有所限。', '七'),
            clue('limit', '能力限度',       '占卜只知国运、不知个人；祈雨为众民、不为私库；统御须祭司长与王共持。', '限'),
            clue('legit', '合法持有条件',   '能力合法须二条：所行为公；持有者职能（祭司长、王）相称。', '法'),
            clue('attempt','柏灌持碎片',     '密档载柏灌曾私握占卜碎片三息，碎片不发光——非主之故。', '试'),
            clue('elder2-words','长老之言','"碎片回认主人。它知道谁在为它而行。"', '语')
          ],
          analyses: [
            {
              id: 'a-power',
              skillId: 'tongtian-shenshu-fragment-power-system',
              requiredClues: ['types', 'limit', 'legit'],
              output: '七碎片皆有所限——占卜只问国运，统御须共持。\n合法持有需"行为公+职能相称"二条。\n柏灌行私、欲篡，碎片不能发光——它不是奖赏，是已属之物，不属心怀私念者。',
              key: true
            },
            {
              id: 'a-attempt',
              skillId: 'tongtian-shenshu-fragment-power-system',
              requiredClues: ['attempt'],
              output: '柏灌之尝试，反证碎片之不可夺——他越想拥有，越证明自己不应拥有。'
            }
          ],
          indictment: {
            question: '碎片为何不回应柏灌？',
            options: [
              { text: '碎片随机选择持有者。', correct: false, feedback: '七碎片有"行为公+职能相称"的明文，非随机。' },
              { text: '柏灌行私欲篡，与碎片"合法持有"二条相悖；碎片不应非主之手。', correct: true, feedback: '能力非奖赏，是已属之物——它不肯属于行私之人。' },
              { text: '柏灌持碎片时间不够长。', correct: false, feedback: '三息已足够发光——若它认。' }
            ],
            requiredAnalyses: ['a-power']
          }
        }
      ]
    },

    /* ===================== 第七章：神树重生 ===================== */
    {
      id: 'ch7',
      number: '第七章',
      en: 'CHAPTER VII',
      title: '神树重生',
      difficulty: '终',
      fragmentId: 'calamity',
      desc: '六片在握，神殿之心烛柱已暗。要让通天神树重生，唯余一片——而它，正在你不曾察觉之处发光。',
      cases: [
        {
          id: 'c7-1',
          title: '微光所属',
          subtitle: 'THE LIGHT THAT WAS ALREADY YOURS',
          intro: '你将六片置于祭坛之心。神殿沉寂如死。\n却在你低头之际——你的指尖之间，有微光自青铜之缝浮起。\n它不是奖赏。它一直就在你身上。',
          backdrop: 'altar-heart',
          activeSkills: ['shenqi-zhuzhu-xianshi-jizhi'],
          hotspots: [
            hot('hs-glow',   30, 48, '指尖微光',     'glow'),
            hot('hs-blue',   54, 50, '方向性蓝光',   'bluelight'),
            hot('hs-warm',   72, 56, '掌心微暖',     'warm'),
            hot('hs-pillars',42, 76, '六十年烛柱',   'pillars')
          ],
          npcs: [
            npc('n-elder3', 64, 70, '神殿长老', 'elder',
              [
                { line: '蚕丛执此六十载，烛柱不亮。如今却为你而亮——这从来不是奖赏。', clueId: 'elder3-words' }
              ])
          ],
          clues: [
            clue('glow',     '指尖微光',     '微光自青铜中浮出，沿你的血脉而走——这是初次认主之兆。', '光'),
            clue('bluelight','方向性蓝光',   '随后微光化为细蓝线，指向西南——这是护真之导引。', '导'),
            clue('warm',     '掌心微暖',     '伴随微光，掌心微暖、指尖微颤——你能感，第三方亦可见。', '暖'),
            clue('pillars',  '六十年烛柱',   '蚕丛持碎片六十载，烛柱不亮——非他不勤，乃命中无属。', '柱'),
            clue('elder3-words','长老之言','"这从来不是奖赏。"——这是择主显现机制的核心。', '语')
          ],
          analyses: [
            {
              id: 'a-emerge',
              skillId: 'shenqi-zhuzhu-xianshi-jizhi',
              requiredClues: ['glow', 'bluelight', 'warm'],
              output: '微光初现：你是命中注定者。\n蓝光指向：碎片为你导路向第七圣地。\n掌心暖、第三方可见——这不是幻觉。\n碎片择你，不为你的功绩，乃因它已属于你。',
              key: true
            },
            {
              id: 'a-pillars',
              skillId: 'shenqi-zhuzhu-xianshi-jizhi',
              requiredClues: ['pillars'],
              output: '蚕丛六十载未亮烛柱——他守职而不属此命。\n择主之事不在岁月、不在功业，唯在"已属"。'
            }
          ],
          indictment: {
            question: '神器为何此刻为你而亮？',
            options: [
              { text: '因你已破六案，碎片以光相赠。', correct: false, feedback: '碎片不是奖赏。蚕丛守六十载亦未得光。' },
              { text: '微光为初次认主、蓝光为护真导引——它一直属于你，今日始显。', correct: true, feedback: '碎片回认命中之人，不论功业岁月。' },
              { text: '因你血脉与古蜀王室相通。', correct: false, feedback: '碎片之择不依血脉，依"已属"。' }
            ],
            requiredAnalyses: ['a-emerge']
          }
        }
      ]
    }
  ];

  global.GAME_FRAGMENTS = FRAGMENTS;
  global.GAME_SKILLS = SKILLS;
  global.GAME_CHAPTERS = CHAPTERS;
})(window);
