/* ============================================================
   分句数据：每篇成文 = 骨架（红） + 填入内容（黑）
   FRAME 里的 {} 就是学生的填写位，按出现顺序对应 fills
   ============================================================ */

(function () {
  var TAIL = [
    { p: 2, t: "Such scenes are far from rare in real life: {}." },
    { p: 2, t: "For one thing, {} is what ultimately decides whether we can {}." },
    { p: 2, t: "For another, {} makes it increasingly difficult for people to {}." },
    { p: 2, t: "It is {} that best illustrates this point." },
    { p: 2, t: "If we fail to realize this, we may sooner or later {}.", opt: true },
    { p: 3, t: "In my view, {} is something we can no longer afford to ignore." },
    { p: 3, t: "Therefore, it is advisable for us to {}." },
    { p: 3, t: "Only in this way can we {}." }
  ];

  var HEADS = {
    pic: [
      { p: 1, t: "Drawn in a simple but revealing way, the picture shows {}." },
      { p: 1, t: "To be concrete, {}." },
      { p: 1, t: "Below the picture, a caption reads \"{}\", which further confirms this idea.", opt: true },
      { p: 1, t: "Obviously, what the drawer intends to convey is the importance of {}." }
    ],
    two: [
      { p: 1, t: "Drawn in a simple but revealing way, the two pictures form a sharp contrast." },
      { p: 1, t: "In the left one, {}." },
      { p: 1, t: "By contrast, in the right one, {}." },
      { p: 1, t: "Obviously, the contrast is meant to remind us of the importance of {}." }
    ],
    chart: [
      { p: 1, t: "The chart above clearly presents {}." },
      { p: 1, t: "As can be seen, {}." },
      { p: 1, t: "What deserves our attention is that {}." },
      { p: 1, t: "Obviously, the figures reveal something worth thinking about: {}." }
    ],
    picChart: [
      { p: 1, t: "Drawn in a simple but revealing way, the picture on the left shows {}." },
      { p: 1, t: "Meanwhile, the chart on the right presents {}." },
      { p: 1, t: "As can be seen, {}." },
      { p: 1, t: "Obviously, both the picture and the chart point to the same trend: {}." }
    ]
  };

  var FRAME = {};
  Object.keys(HEADS).forEach(function (k) { FRAME[k] = HEADS[k].concat(TAIL); });

  FRAME.letter = [
    { p: 0, t: "Dear {},", cls: "greet" },
    { p: 1, t: "I am glad to receive your email, and I would like to {}." },
    { p: 2, t: "To begin with, {}." },
    { p: 2, t: "In addition, {}." },
    { p: 2, t: "Besides, {}." },
    { p: 3, t: "I hope the above information is helpful to you." },
    { p: 3, t: "Looking forward to your reply." },
    { p: 4, t: "Yours sincerely,\nLi Ming", cls: "sign" }
  ];

  window.FRAME = FRAME;

  /* 大作文：2022–2026（近五年）+ 模板页两篇范例 */
  window.SEG = [
    {
      id: "s-pos", year: "范例", type: "pic", theme: "正面 · 坚持", score: "15–16",
      brief: "模板页范例：正面题材。第 1、2 句和第 8 句是三处真正决定分差的填写位。",
      map: [],
      fills: [
        "a young man climbing a steep mountain alone",
        "he is moving upward step by step, and sweat is running down his face",
        null,
        "persistence",
        "a classmate of mine trained for the marathon for a whole year without missing a morning",
        "persistence",
        "reach the goal we have set for ourselves",
        "the fast pace of modern life",
        "stay with one thing long enough to see any result",
        "my roommate's three-year running plan",
        null,
        "persistence",
        "set a clear goal and keep moving towards it, however slow we may be",
        "turn our daily efforts into real achievements"
      ]
    },
    {
      id: "s-neg", year: "范例", type: "pic", theme: "负面 · 手机", score: "15",
      brief: "模板页范例：负面题材。同一套骨架，只换了原因和例子。",
      map: [],
      fills: [
        "a family sitting around a dinner table and looking at their phones",
        "nobody looks up or says a word to the others",
        null,
        "the proper use of technology",
        "at almost every dinner table I know, three people are looking at three screens",
        "self-control",
        "keep the people we love close to us",
        "endless entertainment on our phones",
        "put them down at the dinner table",
        "what happens at my own dinner table every night",
        null,
        "the proper use of technology",
        "set a fixed time every day to put our phones away",
        "let technology serve us instead of controlling us"
      ]
    },
    {
      id: "y2026", year: 2026, type: "chart", theme: "图表 · 科技养老", score: "15",
      brief: "养老机器人消费者接受度调查：不接受 46.3%，部分接受 24.9%，完全接受 27.9%；首要关注点：便利 39.3%、安全 32.8%、价格 10.7%。",
      map: [
        ["第 1 段", "图表四句", "谁接受 / 关注点排序 / 点题：科技进入养老"],
        ["第 2 段", "原因一", "老龄化带来照护需求，人手不够"],
        ["第 2 段", "原因二", "AI 成熟，机器能承担日常照护"],
        ["第 3 段", "建议＋升华", "用技术支撑照护，但以人的温度为中"]
      ],
      fills: [
        "a survey on people's attitudes towards care robots for the elderly",
        "those who refuse to accept them account for 46.3%, while 27.9% fully welcome them",
        "convenience ranks first at 39.3%, followed by safety at 32.8% and price at 10.7%",
        "technology in elderly care is drawing more and more attention",
        "every family I know has bought some device for an elderly parent",
        "an ageing population",
        "meet the growing need for care",
        "the rapid advance of artificial intelligence",
        "tell which machine deserves an old man's trust",
        "my grandmother's first care robot",
        null,
        "the application of technology in elderly care",
        "test every device with the people who use it",
        "give the elderly both safety and dignity"
      ]
    },
    {
      id: "y2025", year: 2025, type: "two", theme: "双图 · 家庭教育", score: "16",
      brief: "左图：父亲自己看电视，却训儿子要用功；右图：父亲坐在儿子身旁一起读书。提示语意为“身教胜于言传”。",
      map: [
        ["第 1 段", "双图三句", "左：说一套；右：做一套"],
        ["第 2 段", "原因一", "孩子学的是父母做的，不是说的"],
        ["第 2 段", "原因二", "父母太忙，挤不出时间陪"],
        ["第 3 段", "建议＋升华", "放下手机，先成为你希望孩子成为的人"]
      ],
      fills: [
        "a father watches TV while shouting at his son to study harder",
        "the same father sits quietly beside his son, reading",
        "the influence of a parent's example",
        "in many families the father's words and his evenings point in opposite directions",
        "what parents actually do",
        "a child grows up believing that effort pays off",
        "the long hours parents spend at work",
        "find time to sit down with their children",
        "my uncle's evening reading habit",
        null,
        "the influence of a parent's example",
        "put down the phone and become the person we want them to be",
        "raise children who trust us and follow willingly"
      ]
    },
    {
      id: "y2024", year: 2024, type: "picChart", theme: "图文 · 全民健身", score: "15",
      brief: "左图：两位市民在新修的公园里慢跑；右图柱状图：某市公园数量从 2020 年 406 座增至 2022 年 607 座。",
      map: [
        ["第 1 段", "先图后表", "图：慢跑；表：406→607，涨近五成"],
        ["第 2 段", "原因一", "运动让身心都保持良好状态"],
        ["第 2 段", "原因二", "工作压力大，挤不出半小时"],
        ["第 3 段", "建议＋升华", "每天一次短走，别断"]
      ],
      fills: [
        "two citizens jogging along a path in a newly built park",
        "the number of parks in one city, which rose from 406 in 2020 to 607 in 2022",
        "the figure climbed by nearly fifty percent in only two years",
        "keeping fit is becoming part of daily life",
        "on weekday evenings the new park is full of people who never exercised before",
        "regular exercise",
        "keep both body and mind in shape",
        "daily work pressure",
        "find half an hour for themselves",
        "my neighbour's evening run",
        null,
        "keeping fit",
        "turn one short walk a day into a habit",
        "enjoy a healthier and happier life"
      ]
    },
    {
      id: "y2023", year: 2023, type: "pic", theme: "单图 · 传统文化", score: "15",
      brief: "一群人在河上划龙舟，穿节日服装，奋力向前。",
      map: [
        ["第 1 段", "单图两句", "众人划桨，节奏一致"],
        ["第 2 段", "原因一", "人与人之间的信任决定能否合力"],
        ["第 2 段", "原因二", "单打独斗的习惯让人开不了口求助"],
        ["第 3 段", "建议＋升华", "说清自己擅长什么、需要什么"]
      ],
      fills: [
        "a group of young people rowing a dragon boat together, each of them pulling the oar to the same rhythm",
        "every face is turned forward, and nobody looks at the shore",
        null,
        "cooperation",
        "the rowing team of my university wins every year, and nobody remembers a single star",
        "trust between people",
        "finish something bigger than any of us could manage alone",
        "the habit of working alone",
        "ask for help before the deadline rather than after it",
        "our class's four-day robot project",
        null,
        "cooperation",
        "say clearly what we are good at and what we need from others",
        "achieve far more than we ever could on our own"
      ]
    },
    {
      id: "y2022", year: 2022, type: "pic", theme: "单图 · 开放学习", score: "15",
      brief: "两个学生站在校园讲座海报前：一个说“不是我们专业的，听了也没多大用”，另一个说“听听总会有好处”。",
      map: [
        ["第 1 段", "单图两句", "一人摇头，一人已拿起传单"],
        ["第 2 段", "原因一", "好奇心决定你能否遇见改变方向的那个想法"],
        ["第 2 段", "原因二", "被要求专精一门，就不敢进别的教室"],
        ["第 3 段", "建议＋升华", "每月听一场本专业以外的讲座"]
      ],
      fills: [
        "two students standing in front of a poster for a campus lecture, one of them already holding the door open",
        "the one on the left shakes his head, while the other has already picked up a leaflet",
        null,
        "an open mind towards knowledge",
        "the lecture that changed my direction was one I almost skipped",
        "curiosity",
        "meet the idea that later changes our direction",
        "the pressure to master one narrow skill",
        "step into a lecture hall that has nothing to do with their major",
        "a talk on astronomy I nearly skipped last term",
        null,
        "an open mind towards knowledge",
        "attend one lecture outside our own field every month",
        "see connections that others simply miss"
      ]
    }
  ];

  /* 小作文：2024–2026（有可靠出处的三年） */
  window.SEGL = [
    {
      id: "l2026", year: 2026, type: "letter", theme: "回复邮件 · 手写信件", score: "7–8",
      brief: "Paul 说你分享的中国家庭手写信件很打动人，想了解更多，并问这些信是否公开展出。",
      fills: [
        "Paul",
        "tell you more about the hand-written letters of Chinese families",
        "most of them were written between parents and children who lived far apart, so every line carries worry, advice and love",
        "they show how people expressed feelings when a letter might take weeks to arrive",
        "some of them are now on display in the city library until the end of this month"
      ]
    },
    {
      id: "l2025", year: 2025, type: "letter", theme: "回复邮件 · 说明并回应", score: "7–8",
      brief: "Paul 得知你要邀请青年工匠来校展示创新手作，想了解会展示什么，并表示愿意帮忙筹备。",
      fills: [
        "Paul",
        "tell you what the young craftsmen will show on campus",
        "they will bring traditional skills such as paper cutting, pottery and embroidery, and explain how each piece is made",
        "they will also present new works that combine these skills with 3D printing and recycled materials",
        "I am grateful that you would like to help, and I hope you can take charge of the exhibition boards on that day"
      ]
    },
    {
      id: "l2024", year: 2024, type: "letter", theme: "回复邮件 · 给建议", score: "7–8",
      brief: "国际学生 Paul 有一项课堂作业：做一场关于古代科学家的口头报告，不知如何准备，向你征求建议。",
      fills: [
        "Paul",
        "share a few suggestions on your oral report about an ancient scientist",
        "choose a scientist you are really curious about, because genuine interest makes a report far more attractive",
        "read both his life story and his major achievements, and pick two or three of them as the focus",
        "prepare a simple outline and practise it aloud twice, and you will feel much more confident on stage"
      ]
    }
  ];
})();
