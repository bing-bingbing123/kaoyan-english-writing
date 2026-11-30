/* ============================================================
   考研英语一 · 作文骨架库
   数据分四块：SKEL（骨架）/ THEMES（主题包）/ PAST（真题）/ BANK（句子库）
   ============================================================ */

/* ---------------- 主题包 ----------------
   字段约定（骨架句按名取用）：
   topic      主题词（放进 "the importance of ___"）
   scene      单图描述从句
   left/right 双图左右描述从句
   cause1/2   原因从句（For one thing, ___ .）
   example    that 从句（A case in point is that ___ .）
   negative   we may ___ 的结果短语
   suggestion we ___ 的动作短语
   result     we can ___ 的结果短语
----------------------------------------- */
window.THEMES = [
  {
    id: "persist", tag: "坚持", tone: "品质",
    topic: "persistence",
    scene: "a young man keeps climbing the mountain, sweating heavily but never stopping",
    left: "a man sits on the steps and complains that he can go no further",
    right: "another man hands him a bottle of water and encourages him to continue",
    cause1: "persistence is what separates those who succeed from those who give up halfway",
    cause2: "in a society that worships quick results, few people are willing to wait patiently for real progress",
    example: "many students who give up halfway in their preparation end up failing the exam they once dreamed of passing",
    negative: "lose the chance to find out how far we could really go",
    suggestion: "set a clear goal and keep moving towards it, however slow we may be",
    result: "turn our daily efforts into real achievements"
  },
  {
    id: "coop", tag: "合作", tone: "品质",
    topic: "cooperation",
    scene: "a group of young people are rowing a dragon boat together, each of them pulling the oar to the same rhythm",
    left: "several people push a heavy box in different directions and make no progress at all",
    right: "they agree on one direction and move the box with ease",
    cause1: "no one can achieve anything great alone, because personal strength is always limited",
    cause2: "modern work has become so complex that it calls for people with different skills to join hands",
    example: "a team whose members trust each other usually finishes a project faster than a group of talented loners",
    negative: "waste our energy on quarrels and end up going nowhere",
    suggestion: "learn to listen, to share and to trust the people around us",
    result: "achieve far more than we ever could on our own"
  },
  {
    id: "culture", tag: "传统文化", tone: "文化",
    topic: "the inheritance of traditional culture",
    scene: "a child in a traditional opera costume is talking with his father, with the stage lights shining warmly on them",
    left: "a teenager spends his whole afternoon on short videos",
    right: "the same teenager learns Peking opera from his grandfather with shining eyes",
    cause1: "traditional culture tells us who we are and where we come from",
    cause2: "as foreign cultures flood in through the Internet, young people are easily drawn to whatever is new",
    example: "an increasing number of young people now fall in love with hanfu, calligraphy and traditional operas",
    negative: "lose the roots that hold a nation together",
    suggestion: "learn one traditional art well and pass it on to the people around us",
    result: "keep our culture alive in a fast-changing world"
  },
  {
    id: "read", tag: "读书", tone: "学习",
    topic: "the habit of reading",
    scene: "a young man sits in front of a bookshelf crowded with books, reading one of them with a pen in his hand",
    left: "a room is filled with books, yet nobody has ever opened one of them",
    right: "a boy reads quietly at his desk, taking notes from time to time",
    cause1: "reading widens our horizons and gives us the words to understand the world",
    cause2: "in an age of fragmented information, people would rather watch short videos than read a long text",
    example: "those who read regularly usually express themselves far more clearly than those who do not",
    negative: "live on other people's opinions instead of thinking for ourselves",
    suggestion: "spend twenty minutes a day on a serious book",
    result: "build a richer inner world for ourselves"
  },
  {
    id: "habit", tag: "习惯", tone: "品质",
    topic: "the power of good habits",
    scene: "two students are doing their homework at the same desk, one checking his phone from time to time while the other works steadily",
    left: "a student puts off his homework again and again, telling himself that tomorrow will be fine",
    right: "another student finishes his task on time and plans carefully for the next day",
    cause1: "good habits free us from relying on willpower, which is always limited",
    cause2: "endless entertainment on our phones makes it painfully easy to delay what really matters",
    example: "students who study at a fixed hour every day seldom need to stay up late before exams",
    negative: "be pushed around by deadlines and end up exhausted and disappointed",
    suggestion: "start with one small habit and keep it for thirty days",
    result: "make steady progress without feeling the pressure"
  },
  {
    id: "parent", tag: "榜样", tone: "教育",
    topic: "the influence of a parent's example",
    scene: "a father is sitting beside his son, reading a book while the boy does his homework",
    left: "a father watches TV and shouts at his son to study harder",
    right: "the same father sits quietly beside his son and reads a book",
    cause1: "children learn far more from what their parents do than from what their parents say",
    cause2: "many parents are so busy with work that they have little time to spend with their children",
    example: "children who often see their parents reading usually pick up a book themselves",
    negative: "teach children that words are cheap and that rules are only for others",
    suggestion: "put down the phone and become the person we want our children to be",
    result: "raise children who trust us and follow us willingly"
  },
  {
    id: "tech", tag: "手机与科技", tone: "科技",
    topic: "the proper use of technology",
    scene: "a family sits around the dinner table, each of them staring at a phone instead of talking to one another",
    left: "a young man spends the whole evening scrolling through his phone",
    right: "the same young man puts it away and has a long talk with his parents",
    cause1: "technology is designed to hold our attention, and few of us can resist it",
    cause2: "the fast pace of modern life leaves people little time to sit down and talk face to face",
    example: "many students admit that they can hardly finish a meal without checking their phones",
    negative: "lose the warmth of real communication and feel lonely in a crowd",
    suggestion: "set a fixed time every day to put our phones away",
    result: "let technology serve us instead of controlling us"
  },
  {
    id: "health", tag: "健身", tone: "社会",
    topic: "the importance of physical exercise",
    scene: "two citizens are jogging along a path in a newly built park, smiling and chatting with each other",
    cause1: "regular exercise keeps both our body and our mind in good shape",
    cause2: "with more parks and sports facilities around, it has become much easier for ordinary people to keep fit",
    example: "office workers who run twice a week often report better sleep and less stress",
    negative: "pay for our laziness with illness later in life",
    suggestion: "spend at least half an hour a day on some form of exercise",
    result: "enjoy a healthier and happier life"
  },
  {
    id: "innov", tag: "创新", tone: "品质",
    topic: "the spirit of innovation",
    scene: "a young man is working on a new machine, with tools and failed models scattered all around him",
    cause1: "innovation is what keeps a country and an individual moving forward",
    cause2: "in a world of fierce competition, only new ideas can create new chances",
    example: "many Chinese companies have won the world market by developing their own technology",
    negative: "be left behind in a world that never stops changing",
    suggestion: "stay curious, question what seems settled and dare to try",
    result: "open a door to a future that no one has imagined"
  },
  {
    id: "optim", tag: "乐观", tone: "心态",
    topic: "an optimistic attitude towards life",
    scene: "a girl stands in the rain with an umbrella, smiling at the rainbow over the city",
    cause1: "the same difficulty looks completely different to a person who can still see hope in it",
    cause2: "young people today face heavy pressure from study, work and constant comparison with others",
    example: "students who treat failure as feedback usually do better in the next exam",
    negative: "be defeated by problems that could actually be solved",
    result: "walk through hard times with our heads held high"
  },
  {
    id: "purpose", tag: "学习的意义", tone: "学习",
    topic: "the true purpose of learning",
    scene: "a student is choosing courses, staring at a list in which the easiest ones are marked in red",
    cause1: "learning is meant to satisfy our curiosity and to prepare us for a complex world",
    cause2: "when grades decide almost everything, students naturally drift towards courses that are easy to pass",
    example: "many students who only pick easy courses find themselves at a loss when they start work",
    negative: "trade real ability for a few extra points on paper",
    suggestion: "choose what we truly want to learn, even if it costs us more effort",
    result: "grow into people who can think instead of people who can only pass exams"
  },
  {
    id: "openmind", tag: "开放学习", tone: "学习",
    topic: "an open mind towards knowledge",
    scene: "two students are standing in front of a poster for a campus lecture, and one of them is trying to persuade the other to attend",
    cause1: "knowledge from other fields often gives us the very idea we need",
    cause2: "we live in a world where few problems can be solved by a single subject",
    example: "a student who attends lectures outside his major may find a new direction for his career",
    negative: "lock ourselves in a narrow field and lose sight of the whole picture",
    suggestion: "keep our minds open and learn something beyond our own major",
    result: "see connections that others simply miss"
  },
  {
    id: "eldertech", tag: "科技养老", tone: "科技",
    topic: "the application of technology in elderly care",
    scene: "an old man is learning to use a care robot in his living room, with his daughter standing nearby",
    cause1: "an aging population has created a huge demand for care that human hands alone cannot meet",
    cause2: "as artificial intelligence matures, machines can now perform many daily tasks for the elderly",
    example: "care robots can remind old people to take medicine and call for help when they fall",
    negative: "leave the elderly alone with machines and forget their need for company",
    suggestion: "use technology to support care while keeping human warmth at the centre",
    result: "give the elderly both safety and dignity"
  }
];

/* ---------------- 骨架 ----------------
   p: 段落序号  opt:true 表示默认不启用（字数不够时再开）
   en 里 {字段} 由主题包填充；{cap} 为图画文字，{chartIntro}{data1}{data2} 为图表输入
-------------------------------------- */
window.SKEL = {
  pic: {
    name: "单图图画", hint: "英语一最常见 · 2003 年以来主流",
    need: ["scene", "topic", "cause1", "cause2", "example", "negative", "suggestion", "result"],
    lines: [
      { p: 1, k: "s1", en: "As is vividly shown in the drawing, {scene}.", zh: "如图画生动所示，{scene}。" },
      { p: 1, k: "cap", opt: true, en: "Below the picture, a caption reads \"{cap}\", which further confirms this idea.", zh: "图画下方有一句说明文字：“{cap}”，这句话进一步印证了这一点。" },
      { p: 1, k: "s2", en: "Obviously, what the drawer intends to convey is the importance of {topic}.", zh: "显然，画者想传达的是 {topic} 的重要性。" },
      { p: 2, k: "s3", en: "This is by no means a rare scene in our daily life.", zh: "这在日常生活中绝非罕见。" },
      { p: 2, k: "s4", en: "For one thing, {cause1}.", zh: "一方面，{cause1}。" },
      { p: 2, k: "s5", en: "For another, {cause2}.", zh: "另一方面，{cause2}。" },
      { p: 2, k: "s6", en: "A case in point is that {example}.", zh: "一个恰当的例子是，{example}。" },
      { p: 2, k: "s7", en: "If we fail to realize this, we may {negative}.", zh: "如果我们意识不到这一点，我们可能会 {negative}。" },
      { p: 3, k: "s8", en: "In my view, {topic} is something we can no longer afford to ignore.", zh: "在我看来，{topic} 已是我们不能再忽视的事。" },
      { p: 3, k: "s9", en: "Therefore, it is advisable for us to {suggestion}.", zh: "因此，建议我们 {suggestion}。" },
      { p: 3, k: "s10", en: "Only in this way can we {result}.", zh: "只有这样，我们才能 {result}。" }
    ]
  },

  two: {
    name: "双图对比", hint: "2017 / 2020 / 2025 都是这种",
    need: ["left", "right", "topic", "cause1", "cause2", "example", "negative", "suggestion", "result"],
    lines: [
      { p: 1, k: "s1", en: "As is vividly shown in the two pictures, the two scenes form a sharp contrast.", zh: "如两幅图生动所示，两个场景形成了鲜明对比。" },
      { p: 1, k: "s2", en: "In the left one, {left}.", zh: "左图中，{left}。" },
      { p: 1, k: "s3", en: "By contrast, in the right one, {right}.", zh: "相比之下，右图中，{right}。" },
      { p: 1, k: "s4", en: "Obviously, the contrast is meant to remind us of the importance of {topic}.", zh: "显然，这一对比意在提醒我们 {topic} 的重要性。" },
      { p: 2, k: "s5", en: "This is by no means a rare scene in our daily life.", zh: "这在日常生活中绝非罕见。" },
      { p: 2, k: "s6", en: "For one thing, {cause1}.", zh: "一方面，{cause1}。" },
      { p: 2, k: "s7", en: "For another, {cause2}.", zh: "另一方面，{cause2}。" },
      { p: 2, k: "s8", en: "A case in point is that {example}.", zh: "一个恰当的例子是，{example}。" },
      { p: 2, k: "s9", opt: true, en: "If we fail to realize this, we may {negative}.", zh: "如果我们意识不到这一点，我们可能会 {negative}。" },
      { p: 3, k: "s10", en: "In my view, {topic} is something we can no longer afford to ignore.", zh: "在我看来，{topic} 已是我们不能再忽视的事。" },
      { p: 3, k: "s11", en: "Therefore, it is advisable for us to {suggestion}.", zh: "因此，建议我们 {suggestion}。" },
      { p: 3, k: "s12", en: "Only in this way can we {result}.", zh: "只有这样，我们才能 {result}。" }
    ]
  },

  chart: {
    name: "图表", hint: "2026 英语一直接考了 · 英语二主场",
    need: ["chartIntro", "data1", "data2", "topic", "cause1", "cause2", "example", "negative", "suggestion", "result"],
    lines: [
      { p: 1, k: "s1", en: "The chart above clearly presents {chartIntro}.", zh: "上图清楚呈现了 {chartIntro}。" },
      { p: 1, k: "s2", en: "As can be seen, {data1}.", zh: "可以看出，{data1}。" },
      { p: 1, k: "s3", en: "What deserves our attention is that {data2}.", zh: "值得关注的是，{data2}。" },
      { p: 1, k: "s4", en: "Obviously, the figures reveal something worth thinking about: {topic} is drawing more and more attention.", zh: "显然，这些数据揭示了值得思考的事：{topic} 正受到越来越多的关注。" },
      { p: 2, k: "s5", en: "Several factors may explain this phenomenon.", zh: "有几个因素可以解释这一现象。" },
      { p: 2, k: "s6", en: "For one thing, {cause1}.", zh: "一方面，{cause1}。" },
      { p: 2, k: "s7", en: "For another, {cause2}.", zh: "另一方面，{cause2}。" },
      { p: 2, k: "s8", en: "A case in point is that {example}.", zh: "一个恰当的例子是，{example}。" },
      { p: 2, k: "s9", opt: true, en: "If we fail to realize this, we may {negative}.", zh: "如果我们意识不到这一点，我们可能会 {negative}。" },
      { p: 3, k: "s10", en: "In my view, {topic} is something we can no longer afford to ignore.", zh: "在我看来，{topic} 已是我们不能再忽视的事。" },
      { p: 3, k: "s11", en: "Therefore, it is advisable for us to {suggestion}.", zh: "因此，建议我们 {suggestion}。" },
      { p: 3, k: "s12", en: "Only in this way can we {result}.", zh: "只有这样，我们才能 {result}。" }
    ]
  },

  picChart: {
    name: "图画＋图表", hint: "2024 英语一（公园数量）",
    need: ["scene", "chartIntro", "data1", "data2", "topic", "cause1", "cause2", "example", "negative", "suggestion", "result"],
    lines: [
      { p: 1, k: "s1", en: "The picture on the left shows {scene}.", zh: "左图显示，{scene}。" },
      { p: 1, k: "s2", en: "Meanwhile, the chart on the right presents {chartIntro}.", zh: "与此同时，右图呈现了 {chartIntro}。" },
      { p: 1, k: "s3", en: "As can be seen, {data1}.", zh: "可以看出，{data1}。" },
      { p: 1, k: "s4", en: "Obviously, both the picture and the chart point to the same trend: {topic} is winning wider attention.", zh: "显然，图画与图表指向同一趋势：{topic} 正受到更广泛的关注。" },
      { p: 2, k: "s5", en: "Several factors may explain this phenomenon.", zh: "有几个因素可以解释这一现象。" },
      { p: 2, k: "s6", en: "For one thing, {cause1}.", zh: "一方面，{cause1}。" },
      { p: 2, k: "s7", en: "For another, {cause2}.", zh: "另一方面，{cause2}。" },
      { p: 2, k: "s8", en: "A case in point is that {example}.", zh: "一个恰当的例子是，{example}。" },
      { p: 2, k: "s9", opt: true, en: "If we fail to realize this, we may {negative}.", zh: "如果我们意识不到这一点，我们可能会 {negative}。" },
      { p: 3, k: "s10", en: "In my view, {topic} is something we can no longer afford to ignore.", zh: "在我看来，{topic} 已是我们不能再忽视的事。" },
      { p: 3, k: "s11", en: "Therefore, it is advisable for us to {suggestion}.", zh: "因此，建议我们 {suggestion}。" },
      { p: 3, k: "s12", en: "Only in this way can we {result}.", zh: "只有这样，我们才能 {result}。" }
    ]
  },

  letter: {
    name: "书信", hint: "英语一近三年都是「回复朋友邮件」",
    need: [],
    lines: [
      { p: 1, k: "g", en: "Dear {name},", zh: "亲爱的 {name}：" },
      { p: 1, k: "s1", en: "I am more than glad to receive your email, and I would like to tell you something about {topic}.", zh: "收到你的邮件我非常高兴，我想和你说说 {topic} 的事。" },
      { p: 2, k: "s2", en: "To begin with, {point1}.", zh: "首先，{point1}。" },
      { p: 2, k: "s3", en: "In addition, {point2}.", zh: "此外，{point2}。" },
      { p: 2, k: "s4", en: "Besides, {point3}.", zh: "另外，{point3}。" },
      { p: 3, k: "s5", en: "I hope the above information is helpful to you. If you have any further questions, please feel free to ask.", zh: "希望以上信息对你有用。如果还有别的问题，请随时问我。" },
      { p: 3, k: "s6", en: "Looking forward to your reply.", zh: "期待你的回复。" },
      { p: 3, k: "s7", en: "Yours sincerely,", zh: "此致，" },
      { p: 3, k: "s8", en: "Li Ming", zh: "李明" }
    ]
  },

  notice: {
    name: "通知", hint: "备用格式 · 英语一近年没考，英语二考过",
    need: [],
    lines: [
      { p: 1, k: "t", en: "NOTICE", zh: "通知" },
      { p: 1, k: "s1", en: "In order to {purpose}, the Student Union is going to hold {activity}.", zh: "为了 {purpose}，学生会将举办 {activity}。" },
      { p: 2, k: "s2", en: "The details are as follows. The activity will take place at {place} on {time}. All the students who are interested are welcome to take part in it.", zh: "详情如下：活动将于 {time} 在 {place} 举行，欢迎有兴趣的同学参加。" },
      { p: 2, k: "s3", en: "Please sign up at {contact} before {deadline} if you would like to join us.", zh: "如果你想参加，请在 {deadline} 之前到 {contact} 报名。" },
      { p: 3, k: "s4", en: "We are looking forward to your participation.", zh: "期待你的参与。" },
      { p: 3, k: "s5", en: "The Student Union", zh: "学生会" }
    ]
  }
};

/* ---------------- 填空版裸模板 ----------------
   只有功能句 + 空。每个空建议 2–8 个词，超过 10 个词字数必超。
   渲染时 "______" 会被替换成下划线空位。
------------------------------------------------- */
window.BLANK = {
  big: {
    title: "大作文 · 图画（单图）",
    sub: "12 句 · 填满约 165–185 词",
    note: "固定部分 110 词，13 个空。每空填 4–6 个词 → 162–188 词，正好卡在 160–200 里；每空只填 2–3 个词会掉到 150 以下，字数就不够了。",
    lines: [
      { no: 1, p: 1, func: "引入", en: "As is vividly shown in the drawing, ______.", zh: "如图画生动所示，______。", must: true },
      { no: 2, p: 1, func: "细节", en: "To be concrete, ______.", zh: "具体来说，______。", must: true },
      { no: 3, p: 1, func: "文字", en: "Below the picture, a caption reads \"______\", which further confirms this idea.", zh: "图画下方有一句说明文字“______”，进一步印证了这一点。", must: false },
      { no: 4, p: 1, func: "点题", en: "Obviously, what the drawer intends to convey is the importance of ______.", zh: "显然，画者想传达的是______的重要性。", must: true },
      { no: 5, p: 2, func: "承接", en: "Such scenes are far from rare in real life: ______.", zh: "这样的场景在现实里并不少见：______。", must: true, fill: "一句话，写你在生活里见过的一次（谁、在哪、在做什么）", warn: "别写“大家都知道”“人人都这样”。要具体到一个场景，让老师脑子里有画面。" },
      { no: 6, p: 2, func: "原因一", en: "For one thing, ______ plays a decisive role in ______.", zh: "一方面，______ 在 ______ 中起决定作用。", must: true },
      { no: 7, p: 2, func: "原因二", en: "For another, ______ makes it increasingly difficult for people to ______.", zh: "另一方面，______ 使人们越来越难以 ______。", must: true },
      { no: 8, p: 2, func: "举例", en: "A case in point is that ______.", zh: "一个恰当的例子是，______。", must: true },
      { no: 9, p: 2, func: "反面", en: "If we fail to realize this, we may ______.", zh: "如果我们意识不到这一点，我们可能会 ______。", must: false },
      { no: 10, p: 3, func: "观点", en: "In my view, ______ is something we can no longer afford to ignore.", zh: "在我看来，______ 已是我们不能再忽视的事。", must: true },
      { no: 11, p: 3, func: "建议", en: "Therefore, it is advisable for us to ______.", zh: "因此，建议我们 ______。", must: true },
      { no: 12, p: 3, func: "升华", en: "Only in this way can we ______.", zh: "只有这样，我们才能 ______。", must: true }
    ]
  },
  big3: {
    title: "大作文 · 图画（稳妥版 · 推荐）",
    sub: "12 句 · 8 种结构 · 只换 3 句",
    note: "对比基础版，真正换掉的只有三句：第 1 句开头、第 6 句原因一、第 8 句举例，另外第 5 句补了半句。其余八句一字不动。结构从 4 种变 8 种。固定部分 100 词，所以每个空要填到 6 个词左右——下面两篇范文 168 和 173 词，照着那个密度填。",
    lines: [
      {
        no: 1, p: 1, func: "引入", s: "过去分词作状语", must: true,
        en: "Drawn in a simple but revealing way, the picture shows ______.",
        zh: "这幅画以简单却意味深长的方式画成，呈现的是 ______。",
        fill: "一句话：谁在做什么",
        warn: "开头是 Drawn，不是 Drawing。Drawing 会变成“画自己在画”，必错。"
      },
      {
        no: 2, p: 1, func: "细节", must: true,
        en: "To be concrete, ______.",
        zh: "具体来说，______。",
        fill: "一句话：表情、动作、手里的东西",
        warn: "这里必须出现图上特有的东西，写“很认真”“很努力”等于没写。"
      },
      {
        no: 3, p: 1, func: "文字", must: false,
        en: "Below the picture, a caption reads \"______\", which further confirms this idea.",
        zh: "图画下方有一行说明文字“______”，进一步印证了这一点。",
        fill: "那句话的英文意译，不要加引号",
        warn: "图上有文字才写；没有这句就整句删掉。"
      },
      {
        no: 4, p: 1, func: "点题", s: "what 主语从句", must: true,
        en: "Obviously, what the drawer intends to convey is the importance of ______.",
        zh: "显然，画者想传达的是 ______ 的重要性。",
        fill: "名词短语：主题词",
        warn: "what 从句里不要再塞 that；convey 后面直接 is，别加 it。"
      },
      {
        no: 5, p: 2, func: "承接", must: true,
        en: "Such scenes are far from rare in real life: ______.",
        zh: "这样的场景在现实里并不少见：______。",
        fill: "一句话，写你在生活里见过的一次（谁、在哪、在做什么）",
        warn: "别写“大家都知道”“人人都这样”。要具体到一个场景，让老师脑子里有画面。"
      },
      {
        no: 6, p: 2, func: "原因一", s: "表语从句＋whether 从句", must: true,
        en: "For one thing, ______ is what ultimately decides whether we can ______.",
        zh: "一方面，______ 才是最终决定我们能否 ______ 的东西。",
        fill: "空1 名词短语；空2 动词原形短语",
        warn: "空 2 只能写动词短语，写成完整句子就错。"
      },
      {
        no: 7, p: 2, func: "原因二", s: "形式宾语 it", must: true,
        en: "For another, ______ makes it increasingly difficult for people to ______.",
        zh: "另一方面，______ 使人们越来越难以 ______。",
        fill: "空1 名词短语（外部原因）；空2 动词原形短语",
        warn: "it 不能省。积极类主题改成 makes it much easier for people to，去掉 increasingly。"
      },
      {
        no: 8, p: 2, func: "举例", s: "强调句 It is…that", must: true,
        en: "It is ______ that best illustrates this point.",
        zh: "最能说明这一点的正是 ______。",
        fill: "带修饰的名词短语：谁的＋多久的＋什么样的",
        warn: "只写 my roommate 等于没举例：4 个词、零信息，老师一眼看出是套的。至少要写成 my roommate's three-year running plan 这种带细节的名词短语。"
      },
      {
        no: 9, p: 2, func: "反面", must: false,
        en: "If we fail to realize this, we may ______.",
        zh: "如果我们意识不到这一点，我们可能会 ______。",
        fill: "动词原形短语",
        warn: "字数不够时再开，开了大约多 15 词。"
      },
      {
        no: 10, p: 3, func: "观点", must: true,
        en: "In my view, ______ is something we can no longer afford to ignore.",
        zh: "在我看来，______ 已是我们不能再忽视的事。",
        fill: "名词短语：主题词",
        warn: "afford to ignore 一起背，别拆开。"
      },
      {
        no: 11, p: 3, func: "建议", s: "形式主语 it", must: true,
        en: "Therefore, it is advisable for us to ______.",
        zh: "因此，建议我们 ______。",
        fill: "动词原形短语：一个具体动作",
        warn: "写“重视”“加强”这类空话不加分，要写能立刻做出来的动作。"
      },
      {
        no: 12, p: 3, func: "升华", s: "Only 倒装", must: true,
        en: "Only in this way can we ______.",
        zh: "只有这样，我们才能 ______。",
        fill: "动词原形短语",
        warn: "can 后面是原形，别写 can we achieved。"
      }
    ],
    samples: [
      {
        tag: "正面题材 · 坚持", seg: "s-pos",
        en: "Drawn in a simple but revealing way, the picture shows a young man climbing a steep mountain alone. To be concrete, he is moving upward step by step, and sweat is running down his face. Obviously, what the drawer intends to convey is the importance of persistence.\n\nThis is by no means a rare scene in our daily life, and it deserves a second thought. For one thing, persistence is what ultimately decides whether we can reach the goal we have set for ourselves. For another, the fast pace of modern life makes it increasingly difficult for people to stay with one thing long enough to see any result. It is my roommate's three-year running plan that best illustrates this point.\n\nIn my view, persistence is something we can no longer afford to ignore. Therefore, it is advisable for us to set a clear goal and keep moving towards it, however slow we may be. Only in this way can we turn our daily efforts into real achievements."
      },
      {
        tag: "负面题材 · 手机", seg: "s-neg",
        en: "Drawn in a simple but revealing way, the picture shows a family sitting around a dinner table and looking at their phones. To be concrete, nobody looks up or says a word to the others. Obviously, what the drawer intends to convey is the importance of the proper use of technology.\n\nThis is by no means a rare scene in our daily life, and it deserves a second thought. For one thing, self-control is what ultimately decides whether we can keep the people we love close to us. For another, endless entertainment on our phones makes it increasingly difficult for people to put them down at the dinner table. It is what happens at my own dinner table every night that best illustrates this point.\n\nIn my view, the proper use of technology is something we can no longer afford to ignore. Therefore, it is advisable for us to set a fixed time every day to put our phones away. Only in this way can we let technology serve us instead of controlling us."
      }
    ]
  },
  big2: {
    title: "大作文 · 图画（进阶版）",
    sub: "12 句 · 13 种结构 · 固定部分 110 词左右",
    note: "和基础版句数、位置完全一样：第几句说什么没变，变的只是每句的句法。但句法一密字数就涨，所以进阶版建议只写 10 句——第 3、9 句（标「可选」的）跳过，否则容易顶到 200 词上限。",
    lines: [
      {
        no: 1, p: 1, func: "引入", s: "过去分词作状语",
        en: "Drawn in a simple but revealing way, the picture shows ______.",
        zh: "这幅画以简单却意味深长的方式画成，呈现的是 ______。", must: true
      },
      {
        no: 2, p: 1, func: "细节", s: "独立主格 with",
        en: "To be concrete, ______ , with ______.",
        zh: "具体来说，______，______ 伴随其间。", must: true
      },
      {
        no: 3, p: 1, func: "文字", s: "完全倒装＋定语从句",
        en: "Below the picture runs a caption which reads \"______\", a line that further confirms this idea.",
        zh: "图画下方有一行说明文字“______”，这句话进一步印证了这一点。", must: false
      },
      {
        no: 4, p: 1, func: "点题", s: "what 主语从句",
        en: "Obviously, what the drawer intends to convey is nothing other than the importance of ______.",
        zh: "显然，画者想传达的正是 ______ 的重要性。", must: true
      },
      {
        no: 5, p: 2, func: "承接", s: "让步插入语",
        en: "Such a scene, though familiar to us all, is by no means rare in our daily life.",
        zh: "这样的场景虽然我们都熟悉，在日常生活中却绝非罕见。", must: true
      },
      {
        no: 6, p: 2, func: "原因一", s: "表语从句＋whether 从句",
        en: "For one thing, ______ is what ultimately decides whether we can ______.",
        zh: "一方面，______ 才是最终决定我们能否 ______ 的东西。", must: true
      },
      {
        no: 7, p: 2, func: "原因二", s: "as 原因状语＋it 形式主语",
        en: "For another, as ______ , it has become increasingly difficult for us to ______.",
        zh: "另一方面，随着 ______，我们要 ______ 已变得越来越难。", must: true
      },
      {
        no: 8, p: 2, func: "举例", s: "强调句 It is…that",
        en: "It is ______ that best illustrates this point.",
        zh: "最能说明这一点的正是 ______。", must: true
      },
      {
        no: 9, p: 2, func: "反面", s: "条件状语＋时间状语",
        en: "If we fail to realize this, we may sooner or later ______.",
        zh: "如果我们意识不到这一点，早晚可能会 ______。", must: false
      },
      {
        no: 10, p: 3, func: "观点", s: "介词＋关系代词",
        en: "In my view, ______ , without which ______ , is something we can no longer afford to ignore.",
        zh: "在我看来，______——没有它，______——已是我们不能再忽视的事。", must: true
      },
      {
        no: 11, p: 3, func: "建议", s: "虚拟语气 It is high time",
        en: "Therefore, it is high time that we ______.",
        zh: "因此，我们早该 ______ 了。（that 从句用过去式，或 should + 动词原形）", must: true
      },
      {
        no: 12, p: 3, func: "升华", s: "Only 倒装",
        en: "Only in this way can we ______.",
        zh: "只有这样，我们才能 ______。", must: true
      }
    ]
  },
  chart: {
    title: "大作文 · 图表（换掉前四句即可）",
    sub: "第 4 句之后与上面完全一样",
    note: "图表题只改第一段。第二、三段一字不动，这就是同一套模板能吃两种题的原因。",
    lines: [
      { no: 1, p: 1, func: "引入", en: "The chart above clearly presents ______.", zh: "上图清楚呈现了 ______。", must: true },
      { no: 2, p: 1, func: "数据一", en: "As can be seen, ______ accounts for ______%, while ______ makes up ______%.", zh: "可以看出，______ 占 ______%，而 ______ 占 ______%。", must: true },
      { no: 3, p: 1, func: "数据二", en: "What deserves our attention is that ______ ranks first at ______%, followed by ______ at ______%.", zh: "值得关注的是，______ 以 ______% 居首，其次是 ______ 的 ______%。", must: true },
      { no: 4, p: 1, func: "点题", en: "Obviously, the figures reveal something worth thinking about: ______ is drawing more and more attention.", zh: "显然，这些数据揭示了值得思考的事：______ 正受到越来越多的关注。", must: true }
    ]
  },
  letter: {
    title: "小作文 · 书信（回复型 · 推荐）",
    sub: "约 100 词 · 5 个空 · 三个要点各一句",
    secNames: { 1: "开篇", 2: "正文 · 三个要点", 3: "结尾", 4: "落款" },
    note: "英语一近几年都是「朋友来信，你回复」：2024 建议、2025 说明并回应帮忙、2026 介绍并告知展出。题目给几个要点你就写几句，一句一个要点，不要合并，也不要多写。",
    lines: [
      {
        no: 1, p: 0, func: "称呼", must: true,
        en: "Dear ______,",
        zh: "亲爱的 ______：",
        fill: "对方的名字（题目里给的那个，如 Paul）",
        warn: "只写名不写姓，后面必须是逗号。别写 Dear Mr. Paul。"
      },
      {
        no: 2, p: 1, func: "开篇", must: true,
        en: "I am glad to receive your email, and I would like to ______.",
        zh: "收到你的邮件我很高兴，我想 ______。",
        fill: "动词短语：这封信要做什么（tell you more about… / share a few suggestions…）",
        warn: "这句只负责接住对方，不要在信里复述题目原句。"
      },
      {
        no: 3, p: 2, func: "要点一", must: true,
        en: "To begin with, ______.",
        zh: "首先，______。",
        fill: "一句完整的话，10–14 词",
        warn: "必须是完整句，只甩一个名词短语会扣分。"
      },
      {
        no: 4, p: 2, func: "要点二", must: true,
        en: "In addition, ______.",
        zh: "此外，______。",
        fill: "一句完整的话，10–14 词"
      },
      {
        no: 5, p: 2, func: "要点三", must: true,
        en: "Besides, ______.",
        zh: "另外，______。",
        fill: "一句完整的话；对方提的问题或帮的忙，在这一条回应",
        warn: "题目问了你什么必须明确回答。只顾讲自己不回应对方，是丢要点分的主因。"
      },
      {
        no: 6, p: 3, func: "收尾", must: true,
        en: "I hope the above information is helpful to you.",
        zh: "希望以上信息对你有用。",
        fill: "不用填",
        warn: "背死。删掉整封信会显得生硬。"
      },
      {
        no: 7, p: 3, func: "期待", must: true,
        en: "Looking forward to your reply.",
        zh: "期待你的回复。",
        fill: "不用填"
      },
      {
        no: 8, p: 4, func: "落款", must: true,
        en: "Yours sincerely,\nLi Ming",
        zh: "此致，\n李明",
        fill: "不用填",
        warn: "署名一律 Li Ming，写自己真名会被判异常卷。不写日期、不写地址。"
      }
    ],
    samples: [
      {
        tag: "2026 真题 · 手写信件", seg: "l2026",
        en: "Dear Paul,\n\nI am glad to receive your email, and I would like to tell you more about the hand-written letters of Chinese families.\n\nTo begin with, most of them were written between parents and children who lived far apart, so every line carries worry, advice and love. In addition, they show how people expressed feelings when a letter might take weeks to arrive. Besides, some of them are now on display in the city library until the end of this month.\n\nI hope the above information is helpful to you.\n\nLooking forward to your reply.\n\nYours sincerely,\nLi Ming"
      },
      {
        tag: "2024 真题 · 给建议", seg: "l2024",
        en: "Dear Paul,\n\nI am glad to receive your email, and I would like to share a few suggestions on your oral report.\n\nTo begin with, choose an ancient scientist you are really curious about, because interest makes a report far more attractive. In addition, read both his life story and his major achievements, and focus on two or three of them. Besides, prepare a simple outline and practise it aloud twice before the class.\n\nI hope the above information is helpful to you.\n\nLooking forward to your reply.\n\nYours sincerely,\nLi Ming"
      }
    ]
  },
  notice: {
    title: "小作文 · 通知（备用格式）",
    sub: "英语一近年没考 · 但格式必须会",
    secNames: { 1: "标题与缘由", 2: "具体安排", 3: "报名与落款" },
    note: "通知的分几乎全在格式上：标题 NOTICE 大写居中、正文不写称呼、落款写单位。这三条错一条，直接掉到 5 分以下。",
    lines: [
      {
        no: 1, p: 1, func: "标题", must: true,
        en: "NOTICE",
        zh: "通知",
        fill: "不用填",
        warn: "必须大写、居中。写成 Notice 或中文“通知”都不行。"
      },
      {
        no: 2, p: 1, func: "缘由", must: true,
        en: "In order to ______, the Student Union is going to hold ______.",
        zh: "为了 ______，学生会将举办 ______。",
        fill: "空1 目的（动词短语）；空2 活动（名词短语）",
        warn: "通知正文不写 Dear anyone，直接进入内容。"
      },
      {
        no: 3, p: 2, func: "详情", must: true,
        en: "The details are as follows. The activity will take place at ______ on ______.",
        zh: "详情如下：活动将于 ______ 在 ______ 举行。",
        fill: "空1 地点；空2 时间",
        warn: "介词别弄反：at + 地点，on + 具体日子。"
      },
      {
        no: 4, p: 2, func: "对象", must: true,
        en: "All the students who are interested are welcome to take part in it.",
        zh: "欢迎有兴趣的同学参加。",
        fill: "不用填"
      },
      {
        no: 5, p: 3, func: "报名", must: true,
        en: "Please sign up at ______ before ______ if you would like to join us.",
        zh: "想参加的同学请在 ______ 之前到 ______ 报名。",
        fill: "空1 报名处；空2 截止日期"
      },
      {
        no: 6, p: 3, func: "落款", must: true,
        en: "The Student Union",
        zh: "学生会",
        fill: "不用填",
        warn: "落款写单位，不写个人名字。"
      }
    ],
    samples: [
      {
        tag: "通知示例",
        en: "NOTICE\n\nIn order to help students understand traditional Chinese culture, the Student Union is going to hold a lecture on Peking opera.\n\nThe details are as follows. The activity will take place at Lecture Hall 3 at 7 p.m. on December 15. All the students who are interested are welcome to take part in it. A teacher from the Art Department will explain the costumes, the music and the stories behind the stage.\n\nPlease sign up at the office of the Student Union before December 10 if you would like to join us. Seats are limited, so early sign-up is recommended.\n\nThe Student Union"
      }
    ]
  }
};

/* 填空版每个空填什么词性——填错词性，句法再高级也变成扣分 */
window.FILL_HINT = {
  big2: {
    1: "一句话：谁在做什么",
    2: "空1 一句话；空2「名词 + doing/done」",
    3: "图上那句中文的英文意译（不要引号）",
    4: "名词短语：主题词",
    6: "空1 名词短语；空2 动词原形短语",
    7: "空1 完整从句（有主语有谓语）；空2 动词原形短语",
    8: "名词短语：一个人或一件事",
    9: "动词原形短语",
    10: "空1 名词短语；空2 完整从句",
    11: "过去式动词短语（或 should + 原形）",
    12: "动词原形短语"
  },
  big: {
    1: "一句话：谁在做什么",
    2: "一句话：细节动作",
    4: "名词短语：主题词",
    6: "空1 名词短语；空2 名词短语",
    7: "空1 名词短语；空2 动词原形短语",
    8: "完整从句",
    11: "动词原形短语"
  }
};

/* ---------------- 图表数据默认值（2026 英语一真题） ---------------- */
window.CHART_DEFAULT = {
  chartIntro: "a survey on people's attitudes towards care robots for the elderly",
  data1: "those who refuse to accept them account for 46.3%, while 27.9% fully welcome them",
  data2: "convenience ranks first at 39.3%, followed by safety at 32.8% and price at 10.7%"
};

/* ---------------- 真题 ---------------- */
window.PAST = {
  big: [
    {
      year: 2026, type: "图表", theme: "科技养老 · 老龄化",
      brief: "养老机器人消费者接受度调查：不接受 46.3%，部分接受 24.9%，完全接受 27.9%；首要关注点：便利 39.3%、安全 32.8%、价格 10.7%。",
      map: [
        ["第 1 段", "图表三句", "谁接受 / 关注点排序 / 点题：科技进入养老"],
        ["第 2 段", "原因一", "老龄化带来照护需求，人手不够"],
        ["第 2 段", "原因二", "AI 成熟，机器能承担日常照护"],
        ["第 3 段", "建议＋升华", "用技术支撑照护，但以人的温度为中"]
      ],
      essay: "The chart above clearly presents a survey on people's attitudes towards care robots for the elderly. As can be seen, those who refuse to accept them account for 46.3%, while 27.9% fully welcome them. What deserves our attention is that convenience ranks first among their concerns at 39.3%, followed by safety at 32.8% and price at 10.7%. Obviously, the figures reveal something worth thinking about: the application of technology in elderly care is drawing more and more attention.\n\nSeveral factors may explain this phenomenon. For one thing, an aging population has created a huge demand for care that human hands alone cannot meet. For another, as artificial intelligence matures, machines can now perform many daily tasks for the elderly. A case in point is that care robots can remind old people to take medicine and call for help when they fall.\n\nIn my view, the application of technology in elderly care is something we can no longer afford to ignore. Therefore, it is advisable for us to use technology to support care while keeping human warmth at the centre. Only in this way can we give the elderly both safety and dignity."
    },
    {
      year: 2025, type: "双图对比", theme: "家庭教育 · 言传身教",
      brief: "左图：父亲自己看电视，却训儿子要用功；右图：父亲坐在儿子身旁一起读书。提示语意为“身教胜于言传”。",
      map: [
        ["第 1 段", "双图三句", "左：说一套；右：做一套"],
        ["第 2 段", "原因一", "孩子学父母做的，不是父母说的"],
        ["第 2 段", "原因二", "父母太忙，没时间陪"],
        ["第 3 段", "建议＋升华", "放下手机，先成为你希望孩子成为的人"]
      ],
      essay: "As is vividly shown in the two pictures, the two scenes form a sharp contrast. In the left one, a father watches TV and shouts at his son to study harder. By contrast, in the right one, the same father sits quietly beside his son and reads a book. Obviously, the contrast is meant to remind us of the importance of the influence of a parent's example.\n\nThis is by no means a rare scene in our daily life. For one thing, children learn far more from what their parents do than from what their parents say. For another, many parents are so busy with work that they have little time to spend with their children. A case in point is that children who often see their parents reading usually pick up a book themselves.\n\nIn my view, the influence of a parent's example is something we can no longer afford to ignore. Therefore, it is advisable for us to put down the phone and become the person we want our children to be. Only in this way can we raise children who trust us and follow us willingly."
    },
    {
      year: 2024, type: "图画＋图表", theme: "全民健身 · 公共设施",
      brief: "左图：两位市民在新修的公园里慢跑；右图柱状图：某市公园数量从 2020 年 406 座增至 2022 年 607 座。",
      map: [
        ["第 1 段", "先图后表", "图：慢跑；表：406→607"],
        ["第 2 段", "原因一", "运动让身心都保持良好状态"],
        ["第 2 段", "原因二", "公园和设施变多，健身更容易"],
        ["第 3 段", "建议＋升华", "每天半小时运动"]
      ],
      essay: "The picture on the left shows two citizens jogging along a path in a newly built park, smiling and chatting with each other. Meanwhile, the chart on the right presents the number of parks in a certain city, which rose from 406 in 2020 to 607 in 2022. As can be seen, the figure increased by nearly fifty percent within only two years. Obviously, both the picture and the chart point to the same trend: the importance of physical exercise is winning wider attention.\n\nSeveral factors may explain this phenomenon. For one thing, regular exercise keeps both our body and our mind in good shape. For another, with more parks and sports facilities around, it has become much easier for ordinary people to keep fit. A case in point is that office workers who run twice a week often report better sleep and less stress.\n\nIn my view, the importance of physical exercise is something we can no longer afford to ignore. Therefore, it is advisable for us to spend at least half an hour a day on some form of exercise. Only in this way can we enjoy a healthier and happier life."
    },
    {
      year: 2023, type: "单图图画", theme: "传统文化 · 团队合作",
      brief: "一群人在河上划龙舟，穿着节日服装，奋力向前。",
      map: [
        ["第 1 段", "单图两句", "众人划桨，节奏一致"],
        ["第 2 段", "原因一", "一个人力量有限，成不了大事"],
        ["第 2 段", "原因二", "现代工作复杂，需要不同专长的人合作"],
        ["第 3 段", "建议＋升华", "学会倾听、分享与信任"]
      ],
      essay: "As is vividly shown in the drawing, a group of young people are rowing a dragon boat together, each of them pulling the oar to the same rhythm. Obviously, what the drawer intends to convey is the importance of cooperation.\n\nThis is by no means a rare scene in our daily life. For one thing, no one can achieve anything great alone, because personal strength is always limited. For another, modern work has become so complex that it calls for people with different skills to join hands. A case in point is that a team whose members trust each other usually finishes a project faster than a group of talented loners. If we fail to realize this, we may waste our energy on quarrels and end up going nowhere.\n\nIn my view, cooperation is something we can no longer afford to ignore. Therefore, it is advisable for us to learn to listen, to share and to trust the people around us. Only in this way can we achieve far more than we ever could on our own."
    },
    {
      year: 2022, type: "单图图画", theme: "开放学习 · 校园讲座",
      brief: "两个学生站在校园讲座海报前：一个说“不是我们专业的，听了也没多大用”，另一个说“听听总会有好处”。",
      map: [
        ["第 1 段", "单图两句", "两人对着讲座海报争论值不值得听"],
        ["第 2 段", "原因一", "别的领域的知识常常正是你要的那个点子"],
        ["第 2 段", "原因二", "如今很少有问题是单一学科能解决的"],
        ["第 3 段", "建议＋升华", "保持开放，学一点专业之外的东西"]
      ],
      essay: "As is vividly shown in the drawing, two students are standing in front of a poster for a campus lecture, and one of them is trying to persuade the other to attend. Obviously, what the drawer intends to convey is the importance of an open mind towards knowledge.\n\nThis is by no means a rare scene in our daily life. For one thing, knowledge from other fields often gives us the very idea we need. For another, we live in a world where few problems can be solved by a single subject. A case in point is that a student who attends lectures outside his major may find a new direction for his career.\n\nIn my view, an open mind towards knowledge is something we can no longer afford to ignore. Therefore, it is advisable for us to keep our minds open and learn something beyond our own major. Only in this way can we see connections that others simply miss."
    },
    {
      year: 2021, type: "单图图画", theme: "传统文化 · 兴趣与坚持",
      brief: "穿戏服的孩子对父亲说“同学都说学唱戏没意思”，父亲回答“这是你喜欢的，这就足够了”。",
      map: [
        ["第 1 段", "单图两句", "戏服小孩与父亲对话，舞台灯光"],
        ["第 2 段", "原因一", "传统文化告诉我们自己是谁、从哪来"],
        ["第 2 段", "原因二", "外来文化随网络涌来，年轻人容易被新东西吸引"],
        ["第 3 段", "建议＋升华", "学精一门传统艺术并传下去"]
      ],
      essay: "As is vividly shown in the drawing, a child in a traditional opera costume is talking with his father, with the stage lights shining warmly on them. Obviously, what the drawer intends to convey is the importance of the inheritance of traditional culture.\n\nThis is by no means a rare scene in our daily life. For one thing, traditional culture tells us who we are and where we come from. For another, as foreign cultures flood in through the Internet, young people are easily drawn to whatever is new. A case in point is that an increasing number of young people now fall in love with hanfu, calligraphy and traditional operas.\n\nIn my view, the inheritance of traditional culture is something we can no longer afford to ignore. Therefore, it is advisable for us to learn one traditional art well and pass it on to the people around us. Only in this way can we keep our culture alive in a fast-changing world."
    },
    {
      year: 2020, type: "单图图画", theme: "好习惯 · 自律",
      brief: "两个学生在同一张桌子上写作业：一个时不时看手机，另一个一直埋头做事。",
      map: [
        ["第 1 段", "单图两句", "同桌两人，一个走神一个专注"],
        ["第 2 段", "原因一", "好习惯让人不必依赖有限的意志力"],
        ["第 2 段", "原因二", "手机娱乐让人很容易拖延"],
        ["第 3 段", "建议＋升华", "从一个小习惯开始，坚持三十天"]
      ],
      essay: "As is vividly shown in the drawing, two students are doing their homework at the same desk, one checking his phone from time to time while the other works steadily. Obviously, what the drawer intends to convey is the importance of the power of good habits.\n\nThis is by no means a rare scene in our daily life. For one thing, good habits free us from relying on willpower, which is always limited. For another, endless entertainment on our phones makes it painfully easy to delay what really matters. A case in point is that students who study at a fixed hour every day seldom need to stay up late before exams.\n\nIn my view, the power of good habits is something we can no longer afford to ignore. Therefore, it is advisable for us to start with one small habit and keep it for thirty days. Only in this way can we make steady progress without feeling the pressure."
    },
    {
      year: 2019, type: "单图图画", theme: "坚持 · 途中",
      brief: "登山途中，一个人坐在台阶上说爬不动了，另一个人递水鼓励他继续。",
      map: [
        ["第 1 段", "单图两句", "一路向上，满头汗却不停"],
        ["第 2 段", "原因一", "坚持是成功与否的分界线"],
        ["第 2 段", "原因二", "崇拜速成的社会里，没人愿意等"],
        ["第 3 段", "建议＋升华", "定一个清楚的目标，慢也要走"]
      ],
      essay: "As is vividly shown in the drawing, a young man keeps climbing the mountain, sweating heavily but never stopping. Obviously, what the drawer intends to convey is the importance of persistence.\n\nThis is by no means a rare scene in our daily life. For one thing, persistence is what separates those who succeed from those who give up halfway. For another, in a society that worships quick results, few people are willing to wait patiently for real progress. A case in point is that many students who give up halfway in their preparation end up failing the exam they once dreamed of passing. If we fail to realize this, we may lose the chance to find out how far we could really go.\n\nIn my view, persistence is something we can no longer afford to ignore. Therefore, it is advisable for us to set a clear goal and keep moving towards it, however slow we may be. Only in this way can we turn our daily efforts into real achievements."
    },
    {
      year: 2018, type: "单图图画", theme: "学习的意义 · 选课",
      brief: "一个学生站在选课界面前，容易过、给分高的课被标红，他盯着这些课犹豫。",
      map: [
        ["第 1 段", "单图两句", "选课表上，最省力的课最醒目"],
        ["第 2 段", "原因一", "学习本该满足好奇心、为复杂世界做准备"],
        ["第 2 段", "原因二", "分数决定一切时，学生自然挑好过的课"],
        ["第 3 段", "建议＋升华", "选真正想学的，哪怕更费力"]
      ],
      essay: "As is vividly shown in the drawing, a student is choosing courses, staring at a list in which the easiest ones are marked in red. Obviously, what the drawer intends to convey is the importance of the true purpose of learning.\n\nThis is by no means a rare scene in our daily life. For one thing, learning is meant to satisfy our curiosity and to prepare us for a complex world. For another, when grades decide almost everything, students naturally drift towards courses that are easy to pass. A case in point is that many students who only pick easy courses find themselves at a loss when they start work.\n\nIn my view, the true purpose of learning is something we can no longer afford to ignore. Therefore, it is advisable for us to choose what we truly want to learn, even if it costs us more effort. Only in this way can we grow into people who can think instead of people who can only pass exams."
    },
    {
      year: 2017, type: "双图对比", theme: "读书 · 有书与读书",
      brief: "左图：屋子里堆满书，却没人翻开；右图：一个男孩安静读书，不时做笔记。",
      map: [
        ["第 1 段", "双图三句", "左：藏书不读；右：读得进去"],
        ["第 2 段", "原因一", "读书开阔眼界，给你理解世界的词"],
        ["第 2 段", "原因二", "碎片信息时代，人们宁看短视频不读长文"],
        ["第 3 段", "建议＋升华", "每天二十分钟，读一本正经书"]
      ],
      essay: "As is vividly shown in the two pictures, the two scenes form a sharp contrast. In the left one, a room is filled with books, yet nobody has ever opened one of them. By contrast, in the right one, a boy reads quietly at his desk, taking notes from time to time. Obviously, the contrast is meant to remind us of the importance of the habit of reading.\n\nThis is by no means a rare scene in our daily life. For one thing, reading widens our horizons and gives us the words to understand the world. For another, in an age of fragmented information, people would rather watch short videos than read a long text. A case in point is that those who read regularly usually express themselves far more clearly than those who do not.\n\nIn my view, the habit of reading is something we can no longer afford to ignore. Therefore, it is advisable for us to spend twenty minutes a day on a serious book. Only in this way can we build a richer inner world for ourselves."
    }
  ],

  small: [
    {
      year: 2026, kind: "回复邮件 · 信息介绍",
      brief: "Paul 说你分享的中国家庭手写信件很打动人，想了解更多，并问这些信是否在某处公开展出。",
      essay: "Dear Paul,\n\nI am glad to receive your email, and I would like to tell you more about the hand-written letters of Chinese families.\n\nTo begin with, most of them were written between parents and children who lived far apart, so every line carries worry, advice and love. In addition, they show how people expressed feelings when a letter might take weeks to arrive, which is why they still move us today. Besides, some of them are now on display in the city library until the end of this month.\n\nI hope the above information is helpful to you. If you have any further questions, please feel free to ask.\n\nLooking forward to your reply.\n\nYours sincerely,\nLi Ming"
    },
    {
      year: 2025, kind: "回复邮件 · 说明＋回应",
      brief: "Paul 得知你要邀请青年工匠来校展示创新手作，想了解他们会展示什么，同时表示愿意帮忙筹备。",
      essay: "Dear Paul,\n\nI am glad to receive your email, and I would like to tell you what the young craftsmen will show on campus.\n\nTo begin with, they will bring traditional skills such as paper cutting, pottery and embroidery, and explain how each piece is made. In addition, they will present new works combining these skills with 3D printing and recycled materials. Besides, I am grateful that you would like to help, and I hope you can take charge of the exhibition boards.\n\nI hope the above information is helpful to you. If you have any further questions, please feel free to ask.\n\nLooking forward to your reply.\n\nYours sincerely,\nLi Ming"
    },
    {
      year: 2024, kind: "回复邮件 · 建议",
      brief: "国际学生 Paul 有一项课堂作业：做一场关于古代科学家的口头报告，不知如何准备，向你征求建议。",
      essay: "Dear Paul,\n\nI am glad to receive your email, and I would like to share a few suggestions on your oral report about an ancient scientist.\n\nTo begin with, choose a scientist you are really curious about, for genuine interest makes a report far more attractive. In addition, read both his life story and his major achievements, and focus on two or three of them. Besides, prepare a simple outline and practise it aloud twice, and you will feel confident on stage.\n\nI hope the above information is helpful to you. If you have any further questions, please feel free to ask.\n\nLooking forward to your reply.\n\nYours sincerely,\nLi Ming"
    },
    {
      year: "备用", kind: "通知",
      brief: "英语一近年没考通知，但格式必须会：标题居中、正文三段、落款单位。",
      essay: "NOTICE\n\nIn order to help students understand traditional Chinese culture, the Student Union is going to hold a lecture on Peking opera.\n\nThe details are as follows. The lecture will take place in Lecture Hall 3 at 7 p.m. on December 15. All the students who are interested are welcome to take part in it.\n\nPlease sign up at the office of the Student Union before December 10 if you would like to join us. We are looking forward to your participation.\n\nThe Student Union"
    }
  ]
};

/* ---------------- 句子库 ---------------- */
window.BANK = [
  {
    title: "图表数据句", sub: "图表题第一段就靠这几句，数字照填空",
    items: [
      ["占比", "A accounts for 46.3% of the total.", "A 占总数的 46.3%。"],
      ["构成", "A makes up nearly half of those surveyed.", "A 占受访者近一半。"],
      ["上升", "The number of A rose from 406 in 2020 to 607 in 2022.", "A 的数量从 2020 年的 406 升到 2022 年的 607。"],
      ["上升幅度", "The figure increased by nearly fifty percent within only two years.", "这一数字在两年内增长了近五成。"],
      ["下降", "The proportion of A dropped from 30% to 15%.", "A 的比例从 30% 降到 15%。"],
      ["排名第一", "A ranks first at 39.3%, followed by B at 32.8%.", "A 以 39.3% 居首，其次是 B 的 32.8%。"],
      ["对比", "By contrast, only 10.7% of them care about price.", "相比之下，只有 10.7% 的人在意价格。"],
      ["概括", "What stands out in the chart is that most people still hesitate.", "图中最突出的一点是，多数人仍在犹豫。"]
    ]
  },
  {
    title: "开头与点题句", sub: "第一段收尾用，别只用 As is vividly depicted",
    items: [
      ["标准", "As is vividly shown in the drawing, ...", "如图画生动所示，……"],
      ["换说法", "The drawing above gives us a vivid picture of ...", "上图为我们生动呈现了……"],
      ["点题", "Obviously, what the drawer intends to convey is the importance of ...", "显然，画者想传达的是……的重要性。"],
      ["点题换说法", "Simple as the picture is, the message behind it is far-reaching: ...", "图画虽简单，其背后的信息却意味深长：……"],
      ["有文字时", "Below the picture, a caption reads \"...\", which further confirms this idea.", "图画下方有文字“……”，进一步印证了这一点。"]
    ]
  },
  {
    title: "衔接与过渡句", sub: "让模板不像模板的关键，换着用",
    items: [
      ["引入普遍性", "This is by no means a rare scene in our daily life.", "这在日常生活中绝非罕见。"],
      ["原因总起", "Several factors may explain this phenomenon.", "有几个因素可以解释这一现象。"],
      ["原因一", "For one thing, ...", "一方面，……"],
      ["原因二", "For another, ...", "另一方面，……"],
      ["举例", "A case in point is that ...", "一个恰当的例子是……"],
      ["反面", "If we fail to realize this, we may ...", "如果我们意识不到，就可能……"],
      ["举例换说法", "Take my own experience as an example: ...", "以我自己的经历为例：……"]
    ]
  },
  {
    title: "结尾与升华句", sub: "第三段固定三句，倒装是加分点",
    items: [
      ["观点", "In my view, ... is something we can no longer afford to ignore.", "在我看来，……是我们不能再忽视的事。"],
      ["建议", "Therefore, it is advisable for us to ...", "因此，建议我们……"],
      ["倒装升华", "Only in this way can we ...", "只有这样，我们才能……"],
      ["倒装换说法", "Only when we ... can we truly ...", "只有当我们……，我们才能真正……"],
      ["条件升华", "As long as we ..., we are bound to ...", "只要我们……，就一定能……"]
    ]
  }
];
