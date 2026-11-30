/* ============================================================
   新框架 v3 · 四种题型 × 12 句位 × 每个句位 2 个写法
   句子骨架取自石雷鹏《大作文必背功能句》（第 102 页起），
   空位标注语法形态，如 {sb. + doing sth.}
   ============================================================ */
(function () {
  var A = function (t, slots, ex) { return { t: t, slots: slots || [], ex: ex || "" }; };
  var P = function (p, func, o0, o1, opt) { return { p: p, func: func, opt: !!opt, opts: [o0, o1] }; };

  /* ---------- 第二、三段：四种题型共用 ---------- */
  var P2 = [
    P(2, "联系现实", 
      A("Such a scene, apparently, can be associated with {}.", ["n. 现实中的同类现象"], "the way young people handle pressure today"),
      A("Actually, {} around us often {} in exactly the same way.", ["sb. 人群", "do 动词短语"], "college students / put off what matters")),
    P(2, "设问引出原因",
      A("Then, what resulted in this phenomenon? To my understanding, at least two reasons can account for it."),
      A("Why is it so common? Two factors deserve attention.")),
    P(2, "原因一（外部）",
      A("For one thing, {} is characterized by {}, which has left many young people {}.", ["n. 处境", "n. 特征", "adj. 结果状态"], "the fast pace of modern life / endless deadlines / impatient"),
      A("For one thing, {} has enabled {} to {}, but at the cost of {}.", ["n. 技术/条件", "sb.", "do", "n. 代价"], "smartphones / us / get answers in seconds / real thinking")),
    P(2, "原因二（对比/内因）",
      A("For another, it is {} that drives {} to {}.", ["n. 内因", "sb.", "do"], "the worship of quick results / them / give up at the first setback"),
      A("For another, compared with {}, {} is far more {}.", ["n. A", "n. B", "adj."], "trying once / trying for years / rewarding")),
    P(2, "后果（可选）",
      A("As a matter of fact, this has constituted an obstacle that hinders {} from {}.", ["sb.", "doing"], "them / reaching their potential"),
      A("If this continues, {} will end up {}.", ["sb.", "doing"]), true),
    P(3, "亮明观点",
      A("As a young man, I cling to the idea that {} matters more than {}.", ["n.", "n."], "one honest attempt / ten clever excuses"),
      A("To my understanding, {} can be linked to {}.", ["n.", "n."], "persistence / the key to real progress")),
    P(3, "提出建议",
      A("Therefore, it is of great necessity for us to {}.", ["do 动词短语"], "break a long task into pieces we can finish today"),
      A("Thus, it is advisable for {} to {}.", ["sb.", "do"], "every student / set one goal a week and keep it")),
    P(3, "收尾升华",
      A("Only by doing so can {} {}.", ["sb.", "do"], "we / turn ordinary effort into real progress"),
      A("It is {} that will finally {}.", ["n.", "do"], "the habit of finishing / carry us further than talent"))
  ];

  /* ---------- 各题型第一段 ---------- */
  var HEAD = {
    pic: [
      P(1, "概述图画",
        A("This is a simple but enlightening cartoon, in which {}.", ["sb. + doing sth."], "a young man, climbing a steep mountain alone"),
        A("The picture above presents {}, a scene that is anything but rare.", ["sb. + doing sth."], "a family, sitting at one table and staring at five screens")),
      P(1, "图画细节",
        A("{}, {}, with {}.", ["方位状语", "sb. + doing sth.", "伴随特征（with + 名词 + 介词短语）"], "In the center of the picture / he is moving upward step by step / with sweat running down his face"),
        A("{}, there {}, {}, with {}.", ["方位状语", "be (is/are)", "sb. + doing sth.", "伴随特征"], "In front of the school gate / are / two students, arguing about whether to attend / with a poster in hand")),
      P(1, "文字说明（图上有字才写）",
        A("Finally, a caption below the picture reads \"{}\", which echoes the scene above.", ["这句话的英文意译"], "the power of action"),
        A("Below the drawing, several Chinese characters can be noticed, which read \"{}\".", ["同上"], "the power of action"), true),
      P(1, "点出主题",
        A("Evidently, the drawer intends to remind us of {}, which {}.", ["n. 主题词", "从句：对主题的一句判断"], "the value of persistence / is easier talked about than practised"),
        A("It is {} that the picture is trying to highlight.", ["n. 主题词"], "the importance of staying with one thing")),
      P(1, "联系现实",
        A("Such a scene, apparently, can be associated with {}.", ["n. 现实中的同类现象"], "the way young people handle pressure today"),
        A("Actually, {} around us often {} in exactly the same way.", ["sb. 人群", "do 动词短语"]))
    ],
    two: [
      P(1, "概述两图",
        A("These are two simple but satirical drawings, and the contrast between them is impossible to miss."),
        A("Two pictures are placed side by side, showing two people handling the same situation in opposite ways.")),
      P(1, "左图",
        A("In the left one, {}, with {}.", ["sb. + doing sth.", "伴随特征"], "a father is watching TV and shouting at his son / a remote control in his hand"),
        A("The left picture shows {}, who {}.", ["sb. + doing sth.", "从句谓语部分"], "a father who keeps telling his son to work harder / never opens a book himself")),
      P(1, "右图",
        A("By contrast, in the right one, {}.", ["sb. + doing sth."], "the same father sits quietly beside his son, reading"),
        A("The right one, however, shows {}.", ["sb. + doing sth."], "the two of them working at the same desk")),
      P(1, "对比并点题",
        A("Although {}, {} does not {}.", ["左图处境（从句）", "sb.", "do"], "the son has already sat down to study / the father / put down his phone"),
        A("Obviously, the contrast is meant to remind us of {}.", ["n. 主题词"], "the influence of a parent's example")),
      P(1, "联系现实",
        A("Such a contrast, apparently, can be associated with {}.", ["n."], "what many children see at home every evening"),
        A("Actually, {} around us often {} in exactly the same way.", ["sb. 人群", "do 动词短语"]))
    ],
    chart: [
      P(1, "概述图表",
        A("This is a {}, clearly illustrating {} in {}.", ["图表类型", "n. 统计对象", "时间/场合"], "bar chart / how people react to care robots for the elderly / a recent survey"),
        A("The chart above presents {}, and the figures are worth a close look.", ["n. 统计对象"], "a survey of how students spend their weekends")),
      P(1, "主要数据",
        A("To be specific, {} accounts for {}, the largest share among those surveyed.", ["n. 类别", "比例"], "those who refuse to accept them / 46.3%"),
        A("Among those surveyed, {} takes up {}, ranking first.", ["n.", "比例"])),
      P(1, "其余数据",
        A("The remaining answers are divided: {} makes up {}, while {} takes {}.", ["n.", "比例", "n.", "比例"], "partial acceptance / 24.9% / full acceptance / 27.9%"),
        A("By contrast, {} accounts for only {}.", ["n.", "比例"])),
      P(1, "值得注意的一点",
        A("It is particularly noteworthy that {}.", ["从句：交叉点 / 极值 / 反转"], "new-energy cars outsold gasoline ones for the first time in May"),
        A("What stands out in the chart is that {}.", ["从句"])),
      P(1, "关联主旨",
        A("Such statistics, apparently, can be associated with {}.", ["n. 现实中的趋势"], "the growing public interest in low-carbon travel"),
        A("These figures, evidently, reflect {}.", ["n."]))
    ],
    picChart: [
      P(1, "左图描述",
        A("In the left picture, {}, with {}.", ["sb. + doing sth.", "伴随特征"], "two citizens are jogging along a path / smiles on their faces"),
        A("The picture on the left shows {}.", ["sb. + doing sth."])),
      P(1, "右图数据",
        A("Meanwhile, the chart on the right shows {}, which rose from {} to {}.", ["n. 统计对象", "起始值", "终止值"], "the number of parks in one city / 406 / 607"),
        A("Meanwhile, the chart on the right presents {}, increasing from {} to {}.", ["n.", "起始值", "终止值"])),
      P(1, "补充数据",
        A("To be specific, the figure climbed by {} in only {}.", ["比例/数值", "时间"], "nearly fifty percent / two years"),
        A("In other words, the number has {} within {}.", ["过去分词（nearly doubled 等）", "时间"])),
      P(1, "共同指向",
        A("Obviously, both the picture and the chart point to the same trend: {}.", ["n./从句：共同趋势"], "keeping fit has become part of ordinary life"),
        A("Clearly, what the picture shows and what the chart records are two sides of {}." , ["n."], "the same change")),
      P(1, "联系现实",
        A("Such scenes, apparently, can be associated with {}.", ["n."], "the wider public interest in health"),
        A("Actually, {} around us often {} nowadays.", ["sb. 人群", "do 动词短语"]))
    ]
  };

  var TP = {};
  ["pic", "two", "chart", "picChart"].forEach(function (k) {
    TP[k] = { name: { pic: "单图图画", two: "双图对比", chart: "图表", picChart: "图画＋图表" }[k],
      hint: { pic: "英语一最常见", two: "2017 / 2020 / 2025", chart: "2026 已考", picChart: "2024 已考" }[k],
      positions: HEAD[k].concat(P2) };
  });
  TP.letter = null;
  window.TP = TP;

  /* ---------- 由 TP 生成 FRAME（范文按每句位 ① 套写） ---------- */
  var FRAME = {};
  ["pic", "two", "chart", "picChart"].forEach(function (k) {
    FRAME[k] = TP[k].positions.map(function (pos, i) {
      return { p: pos.p, t: pos.opts[0].t, opt: !!pos.opt };
    });
  });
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

  /* ---------- 思路菜单：不知道写什么时直接挑 ---------- */
  window.MENU = [
    { title: "原因 · 外部环境", items: [
      ["the fast pace of modern life", "生活节奏快"],
      ["endless comparison on social media", "社交媒体上的攀比"],
      ["the worship of quick results", "崇拜速成"],
      ["the convenience brought by smartphones", "手机的便利"],
      ["the absence of guidance from parents and schools", "家庭与学校引导缺失"],
      ["fiercer competition for good schools and jobs", "升学与就业竞争"]
    ] },
    { title: "原因 · 个人内在", items: [
      ["a lack of patience", "缺乏耐心"],
      ["the habit of waiting for a perfect moment", "等一个完美时机"],
      ["the fear of being laughed at", "怕被嘲笑"],
      ["an unclear goal", "目标不清"],
      ["the desire to be liked by others", "想被人人喜欢"],
      ["a weak sense of self-discipline", "自律不足"]
    ] },
    { title: "细节 · 图上能看到的动作", items: [
      ["bending over to pick up a bottle", "弯腰捡瓶子"],
      ["staring at a phone screen", "盯着手机屏幕"],
      ["climbing a steep mountain, step by step", "一步步爬陡山"],
      ["sitting alone at the back of the room", "独自坐在教室后排"],
      ["holding an umbrella over an old man", "给老人撑伞"],
      ["rowing with the others to the same rhythm", "与他人同节奏划桨"]
    ] },
    { title: "建议 · 具体动作（不要写“重视”）", items: [
      ["break a long task into pieces we can finish today", "把长任务拆成今天能做完的小块"],
      ["put the phone in another room for one hour a day", "每天把手机放另一个房间一小时"],
      ["set one goal a week and keep it", "每周定一个目标并守住"],
      ["ask for help before the deadline, not after it", "在截止前而不是截止后求助"],
      ["read twenty pages a day and write one line about them", "每天读二十页并写一行笔记"],
      ["practise the first thirty seconds of a speech aloud", "把演讲前三句大声练熟"]
    ] },
    { title: "升华 · 落点", items: [
      ["turn ordinary effort into real progress", "把日常努力变成真实进步"],
      ["carry us further than talent alone", "比单靠天赋走得更远"],
      ["keep the people we love close to us", "让爱的人留在身边"],
      ["leave a cleaner city to the next generation", "给下一代留下一座更干净的城市"],
      ["build a mind that can think on its own", "建立能独立思考的头脑"],
      ["give the elderly both safety and dignity", "让老人既有安全又有尊严"]
    ] }
  ];
})();
