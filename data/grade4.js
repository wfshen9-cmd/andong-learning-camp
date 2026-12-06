// 梓琳 · 小学四年级上册（人教版四上）全科题库与生成器
window.XQS_DATA = window.XQS_DATA || {};

(function (G) {
  function rnd(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
  function pick(arr) { return arr[rnd(0, arr.length - 1)]; }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = rnd(0, i);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function makeChoice(q, correct, pool, exclude, extra) {
    exclude = exclude || [];
    var opts = [String(correct)], tries = 0;
    while (opts.length < 4 && tries < 120) {
      var w = String(pick(pool)); tries++;
      if (w === String(correct) || opts.indexOf(w) >= 0 || exclude.indexOf(w) >= 0) continue;
      opts.push(w);
    }
    var item = { q: q, a: String(correct), opts: shuffle(opts) };
    if (extra) {
      for (var k in extra) item[k] = extra[k];
    }
    return item;
  }

  // ===== 知识点定义（严格对齐人教版四年级上册）=====
  var KP_NAMES = {
    // 数学（四年级上册 1~8 单元 + 计算基本功）
    daniu: '大数的认识',
    area_units: '公顷平方千米与单位换算',
    angle: '角的度量',
    mul3x2: '三位数乘两位数',
    word4: '价格与行程应用题',
    shape4: '平行四边形和梯形',
    div2: '除数是两位数的除法',
    opt4: '优化与统计（数学广角）',
    calc_base: '口算与乘除基本功',
    // 英语（PEP 人教版四年级上册）
    en2cn: '四上单词（英译中）',
    cn2en: '四上单词（中译英）',
    en_cat4: '选出不同类单词',
    en_gram4: '四上语法与句型',
    en_dialog4: '四上情景对话',
    // 语文（统编版四年级上册）
    poem4: '四上必背古诗与日积月累',
    idiom4: '四上重点成语积累',
    poly4: '四上多音字辨析',
    syn: '近义词辨析',
    ant: '反义词辨析',
    rhetoric4: '修辞手法与关联词'
  };

  var MATH_KEYS = ['daniu', 'area_units', 'angle', 'mul3x2', 'word4', 'shape4', 'div2', 'opt4', 'calc_base'];
  var EN_KEYS = ['en2cn', 'cn2en', 'en_cat4', 'en_gram4', 'en_dialog4'];
  var YW_KEYS = ['poem4', 'idiom4', 'poly4', 'syn', 'ant', 'rhetoric4'];

  var SUBJ_DEFS = [
    { name: '数学（四年级上）', cls: 'sm', mixed: 'mixed', keys: MATH_KEYS },
    { name: '英语（PEP 四上）', cls: 'en', mixed: 'mix:' + EN_KEYS.join(','), keys: EN_KEYS },
    { name: '语文（统编四上）', cls: 'ch', mixed: 'mix:' + YW_KEYS.join(','), keys: YW_KEYS }
  ];

  // ===== PEP 四年级上册英语核心词库（分类存储，支持英译中、中译英、选不同类）=====
  var EN_CATEGORIES = {
    classroom: [
      ['classroom', '教室'], ['window', '窗户'], ['blackboard', '黑板'], ['light', '电灯'],
      ['picture', '图画'], ['door', '门'], ['teacher\'s desk', '讲台'], ['computer', '电脑'],
      ['fan', '风扇'], ['wall', '墙壁'], ['floor', '地板'], ['clean', '打扫']
    ],
    schoolbag: [
      ['schoolbag', '书包'], ['maths book', '数学书'], ['English book', '英语书'], ['Chinese book', '语文书'],
      ['storybook', '故事书'], ['candy', '糖果'], ['notebook', '笔记本'], ['toy', '玩具'],
      ['key', '钥匙'], ['pencil box', '铅笔盒'], ['ruler', '尺子'], ['eraser', '橡皮'],
      ['crayon', '蜡笔'], ['dictionary', '词典']
    ],
    friends: [
      ['strong', '强壮的'], ['friendly', '友好的'], ['quiet', '安静的'], ['tall', '高的'],
      ['short', '矮的/短的'], ['thin', '瘦的'], ['cute', '可爱的'], ['clever', '聪明的'],
      ['helpful', '乐于助人的'], ['funny', '有趣的'], ['polite', '有礼貌的'], ['hard-working', '勤奋的'],
      ['glasses', '眼镜'], ['shoe', '鞋子'], ['hat', '帽子']
    ],
    home: [
      ['bedroom', '卧室'], ['living room', '客厅'], ['study', '书房'], ['kitchen', '厨房'],
      ['bathroom', '浴室'], ['bed', '床'], ['phone', '电话'], ['table', '桌子'],
      ['sofa', '沙发'], ['fridge', '冰箱'], ['chair', '椅子'], ['desk', '书桌'],
      ['clock', '时钟'], ['lamp', '台灯']
    ],
    food: [
      ['beef', '牛肉'], ['chicken', '鸡肉'], ['noodles', '面条'], ['soup', '汤'],
      ['vegetable', '蔬菜'], ['chopsticks', '筷子'], ['bowl', '碗'], ['fork', '餐叉'],
      ['knife', '餐刀'], ['spoon', '勺子'], ['rice', '米饭'], ['fish', '鱼肉'],
      ['bread', '面包'], ['milk', '牛奶'], ['juice', '果汁'], ['salad', '沙拉'],
      ['dumplings', '饺子'], ['sandwich', '三明治']
    ],
    family_job: [
      ['parents', '父母'], ['cousin', '堂/表兄弟姐妹'], ['uncle', '叔叔/舅舅'], ['aunt', '阿姨/姑姑'],
      ['baby brother', '婴儿小弟弟'], ['doctor', '医生'], ['cook', '厨师'], ['driver', '司机'],
      ['farmer', '农民'], ['nurse', '护士'], ['teacher', '老师'], ['football player', '足球运动员'],
      ['basketball player', '篮球运动员'], ['pilot', '飞行员'], ['scientist', '科学家'], ['worker', '工人']
    ],
    nature_weather: [
      ['sunny', '晴朗的'], ['rainy', '下雨的'], ['windy', '刮风的'], ['cloudy', '多云的'],
      ['snowy', '下雪的'], ['warm', '温暖的'], ['cool', '凉爽的'], ['spring', '春天'],
      ['summer', '夏天'], ['autumn', '秋天'], ['winter', '冬天'], ['river', '河流'],
      ['mountain', '高山'], ['forest', '森林'], ['lake', '湖泊'], ['flower', '花朵']
    ],
    actions: [
      ['read a book', '读书'], ['play football', '踢足球'], ['draw pictures', '画画'], ['listen to music', '听音乐'],
      ['do homework', '做作业'], ['watch TV', '看电视'], ['wash clothes', '洗衣服'], ['clean the room', '打扫房间'],
      ['go swimming', '去游泳'], ['ride a bike', '骑自行车'], ['fly a kite', '放风筝'], ['play ping-pong', '打乒乓球']
    ]
  };

  var EN_WORDS = [];
  (function () {
    for (var cat in EN_CATEGORIES) {
      EN_CATEGORIES[cat].forEach(function (pair) {
        EN_WORDS.push([pair[0], pair[1], cat]);
      });
    }
  })();

  // PEP 四上核心语法与句型题（60 题）
  var EN_GRAM4 = [
    ['— ______ is my schoolbag? — It\'s on the desk.', 'Where', ['What', 'Who', 'How'], '询问地点位置用 Where。'],
    ['Let ______ clean the blackboard.', 'me', ['I', 'my', 'mine'], 'Let 后面接人称代词宾格 me。'],
    ['We ______ a new classroom.', 'have', ['has', 'is', 'are'], '主语是 We（复数），动词用 have。'],
    ['He ______ short hair and big eyes.', 'has', ['have', 'is', 'are'], '主语 He 是第三人称单数，表示“有”用 has。'],
    ['My friend ______ tall and strong.', 'is', ['am', 'are', 'has'], '形容外貌 tall and strong 前面用 be 动词，单数用 is。'],
    ['— What\'s in your schoolbag? — ______ English book and two notebooks.', 'An', ['A', 'The', 'Two'], 'English 以元音音素 /ɪ/ 开头，前面用冠词 An。'],
    ['— Is she in the study? — Yes, ______.', 'she is', ['she isn\'t', 'he is', 'it is'], 'Is she...? 的肯定回答是 Yes, she is.'],
    ['— Are they on the table? — No, ______.', 'they aren\'t', ['they are', 'it isn\'t', 'they isn\'t'], 'Are they...? 的否定回答是 No, they aren\'t.'],
    ['— What would you like ______ dinner? — I\'d like some beef.', 'for', ['to', 'in', 'on'], '三餐前面常用介词 for，如 for dinner。'],
    ['I\'d like some ______ and soup.', 'noodles', ['noodle', 'a noodle', 'noodleses'], 'noodles 通常用复数形式，some 后接复数或不可数名词。'],
    ['— How many ______ are there in your family? — Four.', 'people', ['peoples', 'person', 'a people'], 'people 本身就是复数概念，不加 s。'],
    ['— ______ is your father\'s job? — He is a doctor.', 'What', ['Who', 'Where', 'How'], '询问职业用 What is ...\'s job?'],
    ['This is my uncle. ______ is a football player.', 'He', ['She', 'His', 'Him'], 'uncle 是男性，作主语用主格 He。'],
    ['That is my aunt. ______ hair is long.', 'Her', ['She', 'His', 'He'], '修饰名词 hair 表示“她的”，用形容词性物主代词 Her。'],
    ['Pass ______ the chopsticks, please.', 'me', ['I', 'my', 'we'], '动词 pass 后接宾格 me。'],
    ['Can I have ______ knife and fork?', 'a', ['an', 'some', 'many'], 'a knife and fork 是固定搭配，表示一副刀叉。'],
    ['Look! The keys ______ in the door.', 'are', ['is', 'am', 'be'], '主语 keys 是复数，be 动词用 are。'],
    ['Open the door, ______.', 'please', ['thanks', 'sorry', 'ok'], '礼貌请求句尾用 please。'],
    ['— What colour is your pencil box? — ______ blue and white.', 'It\'s', ['They\'re', 'He\'s', 'She\'s'], '单数名词 pencil box 用 It\'s 回答。'],
    ['There ______ a sofa and two chairs in the living room.', 'is', ['are', 'am', 'have'], 'There be 句型遵循“就近原则”，离得近的是单数 a sofa，用 is。'],
    ['There ______ three bedrooms in my home.', 'are', ['is', 'am', 'has'], 'three bedrooms 是复数，用 There are。'],
    ['My sister ______ quiet and friendly.', 'is', ['are', 'am', 'have'], 'My sister 是第三人称单数，用 is。'],
    ['— Who is that boy? — ______ name is Zhang Peng.', 'His', ['He', 'Her', 'She'], '修饰名词 name 表示“他的”，用 His。'],
    ['I have ______ orange eraser.', 'an', ['a', 'two', 'some'], 'orange 以元音音素开头，用 an。'],
    ['— Would you like some chicken? — ______.', 'Yes, please', ['Yes, I am', 'No, I don\'t', 'Yes, I can'], 'Would you like...? 的肯定回答常用 Yes, please.'],
    ['Go to the ______. Read a book.', 'study', ['kitchen', 'bathroom', 'fridge'], '读书应该去书房 study。'],
    ['Go to the ______. Have a snack.', 'kitchen', ['study', 'bedroom', 'bathroom'], '吃点心应该去厨房 kitchen。'],
    ['Go to the ______. Watch TV.', 'living room', ['bathroom', 'kitchen', 'study'], '看电视一般在客厅 living room。'],
    ['Go to the ______. Have a nap.', 'bedroom', ['kitchen', 'bathroom', 'living room'], '小睡一会儿应该去卧室 bedroom。'],
    ['Go to the ______. Take a shower.', 'bathroom', ['study', 'kitchen', 'bedroom'], '淋浴洗澡在浴室 bathroom。'],
    ['Turn ______ the light, please. It\'s dark.', 'on', ['in', 'at', 'under'], '开灯是 turn on the light。'],
    ['Put ______ the picture on the wall.', 'up', ['in', 'on', 'down'], '张贴图画是 put up the picture。'],
    ['He ______ glasses and his shoes are blue.', 'has', ['have', 'is', 'are'], '戴眼镜/有眼镜且主语为 He，用 has。'],
    ['Let\'s ______ and see our new classroom!', 'go', ['goes', 'going', 'to go'], 'Let\'s 后面接动词原形 go。'],
    ['— Is this your uncle? — Yes, ______ is.', 'it', ['he\'s', 'she', 'they'], '回答 Is this...? 时英语习惯用 Yes, it is.'],
    ['My family ______ six people.', 'has', ['have', 'is', 'are'], 'My family 作为整体视为单数，表示“有”用 has。'],
    ['How many ______ do you have?', 'storybooks', ['storybook', 'a storybook', 'some storybook'], 'How many 后必须接可数名词复数 storybooks。'],
    ['I\'d like some ______ for breakfast.', 'bread', ['breads', 'a bread', 'two bread'], 'bread 是不可数名词，不能加 s。'],
    ['She ______ long black hair.', 'has', ['have', 'is', 'are'], 'She 是第三人称单数，表示“长着/有”用 has。'],
    ['— ______ is in the classroom? — One blackboard, many desks and chairs.', 'What', ['Where', 'Who', 'When'], '询问里面有什么东西用 What。'],
    ['The picture is ______ the wall.', 'on', ['in', 'under', 'near'], '挂在墙表面上用 on the wall。'],
    ['Put your maths book ______ your schoolbag.', 'in', ['on', 'at', 'for'], '放进书包里用 in。'],
    ['— Can I use your ruler? — Sure, ______.', 'here you are', ['thank you', 'excuse me', 'goodbye'], '递东西给别人说 Here you are（给你）。'],
    ['My mother is a ______. She works in a hospital.', 'nurse', ['farmer', 'cook', 'driver'], '在医院工作的是护士 nurse 或医生 doctor。'],
    ['My grandpa is a ______. He grows rice and vegetables.', 'farmer', ['doctor', 'teacher', 'pilot'], '种水稻和蔬菜的是农民 farmer。'],
    ['Use the ______ to drink soup.', 'spoon', ['knife', 'fork', 'chopsticks'], '喝汤用勺子 spoon。'],
    ['Use the ______ to eat noodles.', 'chopsticks', ['knife', 'spoon', 'bowl'], '吃面条通常用筷子 chopsticks。'],
    ['— What\'s ______ name? — Her name is Sarah.', 'her', ['his', 'she', 'my'], '答句是 Her name，问句对应问“她的名字”用 her。'],
    ['She is very ______. She often helps her classmates.', 'helpful', ['quiet', 'thin', 'short'], '经常帮助同学说明很乐于助人 helpful。'],
    ['It\'s cold today. Please ______ the window.', 'close', ['open', 'clean', 'look'], '天冷请关窗户 close the window。']
  ];

  // PEP 四上情景对话题（36 题）
  var EN_DIALOG4 = [
    ['同学说 “Let me help you!”，你应该礼貌回答：', 'Thank you!', ['You\'re welcome.', 'Excuse me.', 'No, I\'m not.'], '别人主动帮忙，礼貌回答 Thank you!'],
    ['你想知道对方书包里有什么，应该问：', 'What\'s in your schoolbag?', ['Where is your schoolbag?', 'What colour is it?', 'Is it your schoolbag?'], '询问里面有什么用 What\'s in...?'],
    ['你想提议大家一起打扫教室，应该说：', 'Let\'s clean the classroom!', ['Let me clean the desk.', 'Clean the window!', 'I have a classroom.'], '提议“让我们一起……”用 Let\'s...'],
    ['当你把东西不小心弄丢了去失物招领处，你可以说：', 'Excuse me. I lost my schoolbag.', ['Here it is!', 'Thank you so much!', 'Nice to meet you.'], '失物招领先说打扰一下 Excuse me，再说 I lost...'],
    ['妈妈问 “What would you like for dinner?”，你可以回答：', 'I\'d like some fish and rice, please.', ['I like red.', 'It\'s on the table.', 'Yes, it is.'], '用 I\'d like... 回答晚餐想吃什么。'],
    ['客人来家里吃饭，你想说“请随便吃”，用英语怎么说？', 'Help yourself!', ['Here you are!', 'Dinner\'s ready!', 'Wait a minute!'], 'Help yourself! 是招待用餐时“请自便/随便吃”。'],
    ['晚饭做好了，妈妈会喊：', 'Dinner\'s ready!', ['Good morning!', 'Let\'s go to school!', 'See you tomorrow!'], 'Dinner\'s ready! 表示晚饭准备好了。'],
    ['你想问好朋友家里有几口人，应该问：', 'How many people are there in your family?', ['Who are they?', 'What\'s your father\'s job?', 'Where is your family?'], '询问家庭人数用 How many people are there in your family?'],
    ['你想知道照片里那个男生是谁，应该问：', 'Who is he?', ['What is he?', 'Where is he?', 'How old is he?'], '问“他是谁”用 Who is he?'],
    ['你想知道对方爸爸的职业，应该问：', 'What\'s your father\'s job?', ['Who is your father?', 'Where is your father?', 'Is this your father?'], '询问职业用 What\'s ...\'s job?'],
    ['别人问你 “Is your cat in the kitchen?”，猫其实在沙发上，你回答：', 'No, it isn\'t. It\'s on the sofa.', ['Yes, it is.', 'No, they aren\'t.', 'Yes, she is.'], '单数动物 cat 用 it 指代，否定用 No, it isn\'t.'],
    ['你想知道眼镜在哪里，应该问：', 'Where are my glasses?', ['Where is my glasses?', 'What are my glasses?', 'Are they glasses?'], 'glasses 是复数，be 动词要用 are。'],
    ['你想向别人介绍你有一位新朋友，可以说：', 'I have a new friend.', ['He is a teacher.', 'This is my classroom.', 'Where is my friend?'], '介绍“我有一位新朋友”说 I have a new friend.'],
    ['别人对你说 “Thank you so much!”，你应该回答：', 'You\'re welcome.', ['Excuse me.', 'I\'m sorry.', 'Here you are.'], '回应感谢用 You\'re welcome（不客气）。'],
    ['你想问同学他的新铅笔盒是什么颜色，应该问：', 'What colour is your new pencil box?', ['What\'s in your pencil box?', 'Where is it?', 'How many pencil boxes?'], '询问颜色用 What colour is...?'],
    ['看到教室很干净，你可以夸赞：', 'It\'s so clean and nice!', ['It\'s too heavy.', 'I\'m hungry.', 'Good night!'], 'clean and nice 表示又干净又漂亮。'],
    ['你想请同学递给你一把勺子，应该礼貌地说：', 'Pass me the spoon, please.', ['Give me knife.', 'Where is soup?', 'I have a bowl.'], 'Pass me ..., please. 表示请把……递给我。'],
    ['你想问对方要不要喝点汤，应该问：', 'Would you like some soup?', ['Do you have a kitchen?', 'What\'s your job?', 'Is she in the study?'], '礼貌询问对方是否想要某食物/饮料用 Would you like some...?'],
    ['你想知道对方是不是学生，应该问：', 'Are you a student?', ['Is he a student?', 'What\'s your name?', 'Where are you?'], '询问对方“你是……吗”用 Are you...?'],
    ['找到丢失的钥匙时，你可以高兴地说：', 'Look! They are in the door!', ['I lost my keys.', 'Excuse me.', 'Good bye!'], 'keys 为复数，说它们在门上用 They are in the door!'],
    ['你想夸赞朋友又高又壮，可以说：', 'He is tall and strong.', ['He is in the bedroom.', 'He has a fridge.', 'He is a nurse.'], 'tall and strong 表示又高又强壮。'],
    ['你背着装满书的书包，想说“我的书包太重了”，可以说：', 'My schoolbag is so heavy!', ['My schoolbag is quiet.', 'My schoolbag is delicious.', 'My schoolbag is sunny.'], 'heavy 表示“重的”。'],
    ['你想邀请朋友看看你的新书房，可以说：', 'Come and look at my new study!', ['Go to the kitchen!', 'Turn off the fan!', 'Clean the floor!'], 'Come and look at... 邀请别人来看。'],
    ['你想说“我可以吃些蔬菜吗？”，应该说：', 'Can I have some vegetables, please?', ['I am a vegetable.', 'Where is the vegetable?', 'Cut the vegetables.'], '请求吃/喝点东西用 Can I have some..., please?']
  ];

  // ===== 语文（统编版四年级上册）=====
  // 1. 四上必背古诗 & 语文园地日积月累（上下句 + 作者 + 释义，覆盖全册 8 单元）
  var POEM4_LINES = [
    ['空山不见人', '但闻人语响', '王维《鹿柴》（四上）'],
    ['返景入深林', '复照青苔上', '王维《鹿柴》（四上）'],
    ['一道残阳铺水中', '半江瑟瑟半江红', '白居易《暮江吟》（四上）'],
    ['可怜九月初三夜', '露似真珠月似弓', '白居易《暮江吟》（四上）'],
    ['横看成岭侧成峰', '远近高低各不同', '苏轼《题西林壁》（四上）'],
    ['不识庐山真面目', '只缘身在此山中', '苏轼《题西林壁》（四上）'],
    ['梅雪争春未肯降', '骚人阁笔费评章', '卢钺《雪梅》（四上）'],
    ['梅须逊雪三分白', '雪却输梅一段香', '卢钺《雪梅》（四上）'],
    ['云母屏风烛影深', '长河渐落晓星沉', '李商隐《嫦娥》（四上）'],
    ['嫦娥应悔偷灵药', '碧海青天夜夜心', '李商隐《嫦娥》（四上）'],
    ['秦时明月汉时关', '万里长征人未还', '王昌龄《出塞》（四上）'],
    ['但使龙城飞将在', '不教胡马度阴山', '王昌龄《出塞》（四上）'],
    ['葡萄美酒夜光杯', '欲饮琵琶马上催', '王翰《凉州词》（四上）'],
    ['醉卧沙场君莫笑', '古来征战几人回', '王翰《凉州词》（四上）'],
    ['生当作人杰', '死亦为鬼雄', '李清照《夏日绝句》（四上）'],
    ['至今思项羽', '不肯过江东', '李清照《夏日绝句》（四上）'],
    ['千里黄云白日曛', '北风吹雁雪纷纷', '高适《别董大》（四上）'],
    ['莫愁前路无知己', '天下谁人不识君', '高适《别董大》（四上）'],
    ['好问则裕', '自用则小', '《尚书》（四上园地二）'],
    ['博学之，审问之，慎思之', '明辨之，笃行之', '《礼记》（四上园地二）'],
    ['智能之士', '不学不成，不问不知', '王充（四上园地二）'],
    ['人非生而知之者', '孰能无惑', '韩愈（四上园地二）'],
    ['立了秋', '把扇丢', '气象谚语（四上园地三）'],
    ['二八月', '乱穿衣', '气象谚语（四上园地三）'],
    ['夏雨少', '秋霜早', '气象谚语（四上园地三）'],
    ['八月里来雁门开', '雁儿脚上带霜来', '气象谚语（四上园地三）'],
    ['一场秋雨一场寒', '十场秋雨要穿棉', '气象谚语（四上园地三）'],
    ['八月暖，九月温', '十月还有小阳春', '气象谚语（四上园地三）'],
    ['尺有所短', '寸有所长', '八字成语（四上园地六）'],
    ['机不可失', '时不再来', '八字成语（四上园地六）'],
    ['差之毫厘', '谬以千里', '八字成语（四上园地六）'],
    ['病从口入', '祸从口出', '八字成语（四上园地六）'],
    ['一言既出', '驷马难追', '八字成语（四上园地六）'],
    ['比上不足', '比下有余', '八字成语（四上园地六）']
  ];

  var POEM4_KNOW = [
    ['《暮江吟》中“半江瑟瑟半江红”的“瑟瑟”指的是？', '青绿色', ['发抖的样子', '红色的夕阳', '寒冷的江风'], '“瑟瑟”在这里指碧绿色、青绿色。'],
    ['《题西林壁》告诉我们看待问题要全面，不能局限于局部，它的作者是？', '苏轼', ['白居易', '王维', '王昌龄'], '《题西林壁》是宋代苏轼游庐山时所作。'],
    ['《雪梅》中“梅须逊雪三分白”的“逊”字意思是？', '不及、比不上', ['超过', '谦虚', '融化'], '“逊”意为不及、比不上。'],
    ['《出塞》中“但使龙城飞将在”的“飞将”一般指汉代名将？', '李广', ['项羽', '岳飞', '诸葛亮'], '“飞将”指汉朝名将李广，匈奴称他为“飞将军”。'],
    ['《夏日绝句》“至今思项羽，不肯过江东”的作者是宋代女词人？', '李清照', ['苏轼', '陆游', '辛弃疾'], '《夏日绝句》是宋代李清照的作品。'],
    ['《别董大》是一首送别诗，诗中安慰鼓励朋友的千古名句是？', '莫愁前路无知己，天下谁人不识君', ['桃花潭水深千尺，不及汪伦送我情', '劝君更尽一杯酒，西出阳关无故人', '海内存知己，天涯若比邻'], '高适在《别董大》中用乐观豪迈的语气安慰董大。'],
    ['《鹿柴》中“但闻人语响”的“闻”字意思是？', '听见', ['用鼻子嗅', '看见', '新闻'], '古诗中“闻”常表示“听见”。'],
    ['《题西林壁》中“只缘身在此山中”的“缘”字意思是？', '因为', ['边缘', '缘分', '沿着'], '“只缘”即“只因为”。'],
    ['“差之毫厘，谬以千里”这句话提醒我们？', '做事要严谨细心，不能有丝毫差错', ['要学会取长补短', '说话要算数', '机会难得要抓住'], '开始相差一点点，结果会谬误很大。'],
    ['“一言既出，驷马难追”的意思是？', '说出去的话一定要算数，不能反悔', ['马车跑得很快', '说话要大声', '不要随便插话'], '比喻承诺一旦说出，就无法收回。'],
    ['“尺有所短，寸有所长”告诉我们？', '每个人都有优点和不足，要互相学习', ['尺子比寸短', '要珍惜时间', '做事不能半途而废'], '比喻人和事物各有长处和短处。'],
    ['“可怜九月初三夜”中的“可怜”在古诗里是什么意思？', '可爱', ['值得同情', '可悲', '很少'], '在《暮江吟》中，“可怜”是“可爱”的意思。']
  ];

  // 2. 四上重点成语（词形、释义）
  var IDIOMS4 = [
    ['人声鼎沸', '形容人群的声音吵吵嚷嚷，像烧开的水一样', '《观潮》'],
    ['山崩地裂', '山岳倒塌，大地裂开，形容响声极大或变化剧烈', '《观潮》'],
    ['风平浪静', '没有风浪，形容水面非常平静', '《观潮》'],
    ['鸦雀无声', '连乌鸦和麻雀的声音都没有，形容非常安静', '四上园地一'],
    ['震耳欲聋', '耳朵都快震聋了，形容声音非常大', '四上园地一'],
    ['响彻云霄', '声音响亮，直冲云霄', '四上园地一'],
    ['悄无声息', '没有一点声音和动静', '四上园地一'],
    ['横七竖八', '形容纵横杂乱的样子', '《夜间飞行的秘密》'],
    ['呼风唤雨', '原指神仙道士的法力，现比喻人类支配自然的强大力量', '《呼风唤雨的世纪》'],
    ['腾云驾雾', '乘着云，驾着雾，形容在空中飞腾或奔跑极快', '四上园地四'],
    ['随遇而安', '无论处于什么环境都能感到满足和安适', '《蟋蟀的住宅》'],
    ['精疲力竭', '精神非常疲劳，力气用尽，形容累到了极点', '《盘古开天地》'],
    ['奔流不息', '水流奔腾永不停止', '《盘古开天地》'],
    ['气急败坏', '上气不接下气，狼狈不堪，形容十分慌张或恼怒', '《普罗米修斯》'],
    ['神机妙算', '惊人的机智，巧妙的谋划，形容预料准确', '四上园地四'],
    ['各显神通', '比喻在各自工作中显露出高明本领', '四上园地四'],
    ['未卜先知', '没有占卜就能预先知道，形容有预见', '四上园地四'],
    ['三头六臂', '比喻神奇的本领或非常能干', '四上园地四'],
    ['刀枪不入', '刀砍不进，枪刺不入，比喻本领极强或固执难劝', '四上园地四'],
    ['无可奈何', '没有办法，无法可想', '《麻雀》'],
    ['手舞足蹈', '双手舞动，双脚跳起，形容高兴到了极点', '《一只窝囊的大老虎》'],
    ['哄堂大笑', '形容全屋子的人同时大笑起来', '《一只窝囊的大老虎》'],
    ['重整旗鼓', '比喻失败之后重新集合力量再干', '《陀螺》'],
    ['得心应手', '心里怎么想，手就能怎么做，形容技艺纯熟', '《陀螺》'],
    ['不动声色', '不说话，不流露感情，形容非常镇静', '《陀螺》'],
    ['志存高远', '立志很高远，追求远大理想', '四上园地七'],
    ['精忠报国', '竭尽忠诚，报效国家', '四上园地七'],
    ['大义凛然', '由于胸怀正义而神态庄严，令人敬畏', '四上园地七'],
    ['英勇无畏', '非常勇敢，一点儿也不害怕', '四上园地七'],
    ['视死如归', '把死看得像回家一样平常，形容不怕牺牲', '四上园地七'],
    ['铁面无私', '形容公正严明，不讲私情', '四上园地七'],
    ['秉公执法', '公正地执行法律，不徇私情', '四上园地七'],
    ['刚正不阿', '刚强正直，不迎合权贵', '四上园地七'],
    ['眉清目秀', '形容人的容貌清秀端正', '四上园地八'],
    ['亭亭玉立', '形容女子身材细长或花木等形体挺拔', '四上园地八'],
    ['明眸皓齿', '明亮的眼睛，洁白的牙齿，形容容貌美丽', '四上园地八'],
    ['鹤发童颜', '白头发红润的脸，形容老人气色好、有精神', '四上园地八'],
    ['慈眉善目', '形容人的容貌一副善良慈祥的样子', '四上园地八'],
    ['膀大腰圆', '形容人的身体高大粗壮', '四上园地八'],
    ['容光焕发', '脸上光彩四射，形容身体健康、精神饱满', '四上园地八'],
    ['提心吊胆', '形容十分担心或害怕', '《西门豹治邺》'],
    ['面如土色', '脸色像泥土一样灰暗，形容极度惊恐', '《西门豹治邺》'],
    ['聚精会神', '集中精神，专心致志', '《纪昌学射》'],
    ['百发百中', '每次射击都能命中目标，形容箭法或枪法极准', '《纪昌学射》'],
    ['无能为力', '用不上力量，帮不上忙', '《扁鹊治病》']
  ];

  // 3. 四上重点多音字（语境辨音，44 题）
  var POLY4 = [
    ['“薄雾”中的“薄”读音是？', 'bó', ['báo', 'bò', 'pó'], '“薄雾、单薄”读 bó；“薄片”读 báo；“薄荷”读 bò。'],
    ['“薄荷”中的“薄”读音是？', 'bò', ['bó', 'báo', 'bǎo'], '“薄荷”是植物名，固定读 bò。'],
    ['“薄饼”中的“薄”读音是？', 'báo', ['bó', 'bò', 'páo'], '形容物体厚度小，口语单用多读 báo。'],
    ['“系鞋带”中的“系”读音是？', 'jì', ['xì', 'xī', 'jǐ'], '打结、扣住的意思读 jì；“关系、联系”读 xì。'],
    ['“关系”中的“系”读音是？', 'xì', ['jì', 'xī', 'jī'], '“关系、系列”读 xì；“系鞋带、系红领巾”读 jì。'],
    ['“家雀儿”中的“雀”读音是？', 'qiǎo', ['què', 'qiāo', 'quē'], '口语“家雀儿”读 qiǎo；“麻雀、孔雀”读 què。'],
    ['“麻雀”中的“雀”读音是？', 'què', ['qiǎo', 'qiāo', 'qù'], '“麻雀、鸦雀无声”读 què。'],
    ['“投降”中的“降”读音是？', 'xiáng', ['jiàng', 'jiāng', 'xiǎng'], '屈服、驯服读 xiáng（如投降、降龙伏虎）；下落读 jiàng。'],
    ['“降落”中的“降”读音是？', 'jiàng', ['xiáng', 'jiāng', 'xiǎng'], '落下、减低读 jiàng（如降落、降温）。'],
    ['“弯曲”中的“曲”读音是？', 'qū', ['qǔ', 'qù', 'qú'], '不直读 qū（弯曲、曲折）；歌曲读 qǔ。'],
    ['“歌曲”中的“曲”读音是？', 'qǔ', ['qū', 'qú', 'qù'], '音乐、歌谱读 qǔ（歌曲、乐曲）。'],
    ['“少年”中的“少”读音是？', 'shào', ['shǎo', 'shāo', 'sǎo'], '年纪轻读 shào（少年、少女）；数量不多读 shǎo。'],
    ['“露面”中的“露”读音是？', 'lòu', ['lù', 'lǔ', 'luò'], '口语“露面、露马脚、露脸”读 lòu；“露水、暴露”读 lù。'],
    ['“露珠”中的“露”读音是？', 'lù', ['lòu', 'lǔ', 'lú'], '靠近地面的水蒸气凝结成的水珠读 lù。'],
    ['“角色”中的“角”读音是？', 'jué', ['jiǎo', 'jio', 'jiāo'], '戏剧人物或身份读 jué（角色、主角）；几何或动物角读 jiǎo。'],
    ['“角落”中的“角”读音是？', 'jiǎo', ['jué', 'jiāo', 'juè'], '“角落、直角、牛角”读 jiǎo。'],
    ['“哄堂大笑”中的“哄”读音是？', 'hōng', ['hǒng', 'hòng', 'gōng'], '许多人同时发出声音读 hōng；哄骗读 hǒng；起哄读 hòng。'],
    ['“起哄”中的“哄”读音是？', 'hòng', ['hōng', 'hǒng', 'hóng'], '吵闹、瞎起劲读 hòng。'],
    ['“钉子”中的“钉”读音是？', 'dīng', ['dìng', 'dǐng', 'tīng'], '名词“钉子、铁钉”读 dīng；动词“钉扣子”读 dìng。'],
    ['“钉扣子”中的“钉”读音是？', 'dìng', ['dīng', 'dǐng', 'tìng'], '动词把钉子或扣子固定住读 dìng。'],
    ['“旋转”中的“旋”读音是？', 'xuán', ['xuàn', 'xuǎn', 'xián'], '转动读 xuán（旋转、盘旋）；“旋风”读 xuàn。'],
    ['“旋风”中的“旋”读音是？', 'xuàn', ['xuán', 'xuǎn', 'xiàn'], '打转的风“旋风”读 xuàn。'],
    ['“宁可”中的“宁”读音是？', 'nìng', ['níng', 'nǐng', 'lìng'], '表示情愿选择读 nìng（宁可、宁愿）；安宁读 níng。'],
    ['“安宁”中的“宁”读音是？', 'níng', ['nìng', 'nǐng', 'líng'], '平安、安静读 níng（安宁、宁静）。'],
    ['“要求”中的“要”读音是？', 'yāo', ['yào', 'yáo', 'yǎo'], '“要求、要挟”读 yāo；“重要、需要”读 yào。'],
    ['“将领”中的“将”读音是？', 'jiàng', ['jiāng', 'jiǎng', 'qiāng'], '带兵的官读 jiàng（将领、大将）；“将来”读 jiāng。'],
    ['“照相”中的“相”读音是？', 'xiàng', ['xiāng', 'xiǎng', 'shàng'], '容貌、照片读 xiàng（照相、相片）；互相读 xiāng。'],
    ['“互相”中的“相”读音是？', 'xiāng', ['xiàng', 'xiǎng', 'xīng'], '彼此之间读 xiāng（互相、相信）。'],
    ['“纪昌学射”中的姓氏“纪”读音是？', 'jǐ', ['jì', 'jī', 'jí'], '作姓氏时读 jǐ；“纪律、纪念”读 jì。'],
    ['“纪律”中的“纪”读音是？', 'jì', ['jǐ', 'jī', 'jí'], '“纪律、世纪、纪念”读 jì。'],
    ['“还乡”中的“还”读音是？', 'huán', ['hái', 'hài', 'huàn'], '返回、归还读 huán（还乡、还书）；“还有”读 hái。'],
    ['“闷雷滚动”中的“闷”读音是？', 'mèn', ['mēn', 'mén', 'měn'], '声音不响亮或心情不舒畅读 mèn；空气不流通读 mēn（闷热）。'],
    ['“闷热”中的“闷”读音是？', 'mēn', ['mèn', 'mén', 'měn'], '气压低、不透气读 mēn。'],
    ['“涨潮”中的“涨”读音是？', 'zhǎng', ['zhàng', 'cháng', 'zhāng'], '水位升高或价格提高读 zhǎng；体积变大或发红读 zhàng（涨红）。'],
    ['“头昏脑涨”中的“涨”读音是？', 'zhàng', ['zhǎng', 'zhāng', 'cháng'], '头部发胀的感觉读 zhàng。'],
    ['“心脏”中的“脏”读音是？', 'zàng', ['zāng', 'zǎng', 'cáng'], '内脏器官读 zàng；不干净读 zāng（肮脏）。']
  ];

  // 4. 近义词 / 反义词（四上扩充版，各 65 组）
  var SYN = [
    ['宽阔', '宽广'], ['屹立', '矗立'], ['顿时', '立刻'], ['笼罩', '覆盖'], ['柔和', '温和'],
    ['满意', '称心'], ['纳凉', '乘凉'], ['静寂', '寂静'], ['敏锐', '敏捷'], ['灵巧', '灵活'],
    ['依赖', '依靠'], ['幻想', '梦想'], ['改善', '改进'], ['仔细', '认真'], ['均匀', '匀称'],
    ['慎重', '谨慎'], ['柔弱', '脆弱'], ['隐蔽', '隐藏'], ['搜索', '搜寻'], ['简朴', '朴素'],
    ['疲劳', '疲倦'], ['茂盛', '茂密'], ['滋润', '润泽'], ['悲惨', '凄惨'], ['敬佩', '佩服'],
    ['违抗', '违背'], ['尖利', '锋利'], ['庞大', '巨大'], ['无可奈何', '束手无策'], ['居然', '竟然'],
    ['鼓舞', '鼓励'], ['奋力', '尽力'], ['发颤', '发抖'], ['期待', '期盼'], ['殷切', '热切'],
    ['窝囊', '憋屈'], ['溃败', '惨败'], ['自豪', '骄傲'], ['清晰', '清楚'], ['赞叹', '称赞'],
    ['严肃', '严厉'], ['训斥', '斥责'], ['疑惑', '疑问'], ['拒绝', '谢绝'], ['逼迫', '强迫'],
    ['荒芜', '荒凉'], ['稀少', '希少'], ['提心吊胆', '胆战心惊'], ['拜见', '拜访'], ['高明', '精湛'],
    ['聚精会神', '全神贯注'], ['著名', '闻名'], ['节约', '节省'], ['爱护', '爱惜'], ['温暖', '暖和'],
    ['突然', '忽然'], ['连忙', '急忙'], ['挑选', '选择'], ['商量', '商讨'], ['特别', '特殊'],
    ['准确', '精确'], ['兴奋', '激动'], ['观赏', '欣赏'], ['渐渐', '慢慢'], ['惊讶', '吃惊']
  ];

  var ANT = [
    ['宽阔', '狭窄'], ['平静', '沸腾'], ['清晰', '模糊'], ['柔和', '刺眼'], ['新鲜', '陈旧'],
    ['明亮', '昏暗'], ['密密麻麻', '稀稀疏疏'], ['敏锐', '迟钝'], ['灵巧', '笨拙'], ['依赖', '独立'],
    ['幻想', '现实'], ['紧密', '松散'], ['弯曲', '笔直'], ['慎重', '草率'], ['柔弱', '坚强'],
    ['隐蔽', '公开'], ['干燥', '潮湿'], ['简朴', '奢华'], ['光滑', '粗糙'], ['茂盛', '枯萎'],
    ['巨大', '微小'], ['悲惨', '幸福'], ['违抗', '服从'], ['严厉', '温和'], ['危险', '安全'],
    ['庞大', '渺小'], ['笔陡', '平缓'], ['鼓舞', '打击'], ['紧张', '放松'], ['笨拙', '灵巧'],
    ['撤换', '留用'], ['得意', '失意'], ['溃败', '大胜'], ['自豪', '自卑'], ['热闹', '冷清'],
    ['严肃', '和蔼'], ['果断', '犹豫'], ['拒绝', '接受'], ['荒芜', '繁茂'], ['稀少', '众多'],
    ['高明', '平庸'], ['聚精会神', '心不在焉'], ['高大', '矮小'], ['美丽', '丑陋'], ['勤劳', '懒惰'],
    ['勇敢', '胆小'], ['干净', '肮脏'], ['炎热', '寒冷'], ['简单', '复杂'], ['仔细', '马虎'],
    ['上升', '下降'], ['开始', '结束'], ['成功', '失败'], ['诚实', '虚伪'], ['保护', '破坏'],
    ['节约', '浪费'], ['虚心', '骄傲'], ['熟悉', '陌生'], ['集中', '分散'], ['温暖', '寒冷']
  ];

  // 5. 四上修辞手法与关联词（42 题）
  var RHETORIC4 = [
    ['“浪潮越来越近，犹如千万匹白色战马齐头并进”运用了什么修辞手法？', '比喻', ['拟人', '排比', '反问'], '把浪潮比作千万匹白色战马，是比喻。'],
    ['“当四周很安静的时候，蟋蟀就在这平台上弹琴”运用了什么修辞手法？', '拟人', ['比喻', '夸张', '设问'], '把蟋蟀当作人来写“弹琴”，是拟人。'],
    ['“是谁来呼风唤雨呢？当然是人类。”这句话运用了什么修辞手法？', '设问', ['反问', '比喻', '拟人'], '自问自答的句子是设问句。'],
    ['“为人类造福，有什么错？”这句话运用了什么修辞手法？', '反问', ['设问', '拟人', '排比'], '只问不答、答案就在问句中（没有错），是反问句。'],
    ['“那声音如同山崩地裂，好像大地都被震得颤动起来”运用了什么修辞手法？', '夸张', ['排比', '设问', '拟人'], '把声音的响度故意夸大到“山崩地裂”，是夸张。'],
    ['“花牛在草地里坐，花牛在草地里眠，花牛在草地里走，花牛在草地里做梦”运用了？', '排比', ['夸张', '设问', '反问'], '三个及以上结构相似的句子并列，是排比。'],
    ['“可怜九月初三夜，露似真珠月似弓”运用了什么修辞手法？', '比喻', ['拟人', '反问', '夸张'], '把露水比作珍珠，把月亮比作弯弓。'],
    ['“梅雪争春未肯降”把梅花和雪当作人来争高低，运用了？', '拟人', ['比喻', '设问', '反问'], '赋予梅花和雪“争春、未肯降”的人类行为，是拟人。'],
    ['“靠什么呼风唤雨呢？靠的是现代科学技术。”这是什么句？', '设问句', ['反问句', '感叹句', '祈使句'], '先提问再自己作答，是设问句。'],
    ['“难道钱塘江大潮不是天下奇观吗？”这是什么句？', '反问句', ['设问句', '比喻句', '拟人句'], '用疑问语气表达强烈肯定，是反问句。'],
    ['“茎上长叶柄的地方，反面伸出枝状的六七根细丝，这些细丝很像蜗牛的触角”运用了？', '比喻', ['拟人', '排比', '夸张'], '把爬山虎的细丝比作蜗牛的触角。'],
    ['“飞流直下三千尺，疑是银河落九天”同时运用了夸张和哪种修辞？', '比喻', ['排比', '设问', '反问'], '把瀑布比作银河落九天，是比喻。'],
    ['选关联词：“（　）蟋蟀的工具很柔弱，（　）它建造的住宅却非常了不起。”', '虽然……但是……', ['因为……所以……', '如果……就……', '只要……就……'], '前后意思存在转折关系，用“虽然……但是……”。'],
    ['选关联词：“（　）一根极细的电线，蝙蝠（　）能灵巧地避开。”', '即使……也……', ['因为……所以……', '不仅……而且……', '一边……一边……'], '表示让步假设，用“即使……也……”。'],
    ['选关联词：“（　）天黑了，（　）我们看不清远处的山峰。”', '因为……所以……', ['虽然……但是……', '即使……也……', '不是……而是……'], '前因后果，用“因为……所以……”。'],
    ['选关联词：“爬山虎的脚（　）触着墙，细丝和小圆片（　）变成灰色。”', '要是……就……', ['虽然……但是……', '不仅……而且……', '宁可……也不……'], '表示条件假设关系，用“要是……就……”。'],
    ['选关联词：“普罗米修斯（　）忍受巨大痛苦，（　）向宙斯屈服。”', '宁可……也不……', ['因为……所以……', '既然……就……', '只有……才……'], '表示坚决的取舍关系，用“宁可……也不……”。'],
    ['选关联词：“梅兰芳（　）戏唱得好，（　）很有民族气节。”', '不仅……而且……', ['虽然……但是……', '即使……也……', '或者……或者……'], '前后是递进关系，用“不仅……而且……”。'],
    ['选关联词：“（　）坚持每天练习，（　）能练出过硬的本领。”', '只有……才……', ['虽然……但是……', '无论……都……', '不是……而是……'], '强调必要条件，用“只有……才……”。'],
    ['选关联词：“蝙蝠夜里飞行，靠的（　）眼睛，（　）嘴和耳朵配合起来探路。”', '不是……而是……', ['因为……所以……', '虽然……但是……', '如果……就……'], '否定前者、肯定后者，用“不是……而是……”。'],
    ['选关联词：“（　）刮风下雨，交警叔叔（　）坚守在岗位上。”', '无论……都……', ['因为……所以……', '不但……而且……', '宁可……也不……'], '表示在任何条件下结果不变，用“无论……都……”。'],
    ['把反问句“这难道不是伟大的奇观吗？”改成陈述句，正确的是？', '这是伟大的奇观。', ['这不是伟大的奇观。', '这可能是伟大的奇观。', '这是什么奇观呢？'], '否定词“难道不是”改为肯定“是”，问号改句号。'],
    ['“官绅一个个吓得面如土色，跪下来磕头求饶”这句话主要描写了人物的？', '神态和动作', ['语言和心理', '外貌和环境', '声音和味道'], '“面如土色”是神态，“跪下来磕头”是动作。'],
    ['“小陀螺在冰面上跳起了欢快的圆舞曲”运用了什么修辞手法？', '拟人', ['比喻', '夸张', '反问'], '赋予陀螺人跳舞的动作，是拟人。']
  ];

  // ===== 四年级上册题目生成器 =====
  function genItem(key) {
    var q = '', a = 0, opts = null, exp = '', tts = '', ttsLang = '';
    var x, y, n, m, t, d, qt, r, s, v;

    switch (key) {
      case 'daniu': {
        t = rnd(1, 5);
        if (t === 1) {
          x = rnd(100000, 9999999);
          y = rnd(100000, 9999999);
          if (x === y) y = x + rnd(10, 999);
          q = '比较大数大小：' + x.toLocaleString('en-US') + ' ○ ' + y.toLocaleString('en-US');
          a = x > y ? '>' : '<';
          opts = ['>', '<', '='];
          exp = '先看位数，位数多的大；位数相同时从最高位依次比较。';
        } else if (t === 2) {
          n = rnd(120000, 9899999);
          if (n % 10000 === 0) n += rnd(123, 8765);
          q = '用“四舍五入”法省略万位后面的尾数：' + n + ' ≈（ ）万';
          a = Math.round(n / 10000);
          exp = '看千位上的数字 ' + (Math.floor(n / 1000) % 10) + '，满 5 向万位进 1，不满 5 舍去。';
        } else if (t === 3) {
          var yi = rnd(1, 9), qianw = rnd(0, 9), wan = rnd(1, 9);
          q = '由 ' + yi + ' 个亿、' + qianw + ' 个千万和 ' + wan + ' 个万组成的数是（ ）（填阿拉伯数字）';
          a = yi * 100000000 + qianw * 10000000 + wan * 10000;
          exp = '按数位表从高位往低位写，哪一位没有计数单位就写 0 占位。';
        } else if (t === 4) {
          var w = rnd(25, 980);
          q = '把 ' + (w * 10000) + ' 改写成用“万”作单位的数是（ ）万';
          a = w;
          exp = '整万数改写成“万”作单位，直接去掉末尾 4 个 0。';
        } else {
          var places = [
            ['从右边起，第 5 位是？', '万位', ['千位', '十万位', '百万位']],
            ['从右边起，第 6 位是？', '十万位', ['万位', '百万位', '千万位']],
            ['从右边起，第 7 位是？', '百万位', ['十万位', '千万位', '亿位']],
            ['从右边起，第 8 位是？', '千万位', ['百万位', '亿位', '十亿位']],
            ['从右边起，第 9 位是？', '亿位', ['千万位', '十亿位', '百万位']],
            ['10 个十万是？', '一百万', ['一千万', '一万', '一亿']],
            ['10 个一千万是？', '一亿', ['一百万', '十亿', '一万']],
            ['最小的自然数是？', '0', ['1', '10', '没有最小的']]
          ];
          var pl = pick(places);
          var c = makeChoice(pl[0], pl[1], pl[2]);
          q = c.q; a = c.a; opts = c.opts;
          exp = '熟记数位顺序表：个、十、百、千、万、十万、百万、千万、亿。';
        }
        break;
      }

      case 'area_units': {
        t = rnd(1, 9);
        if (t === 1) { n = rnd(2, 85); q = n + ' 公顷 =（ ）平方米'; a = n * 10000; exp = '1 公顷 = 10000 平方米。'; }
        else if (t === 2) { n = rnd(2, 95); q = (n * 10000) + ' 平方米 =（ ）公顷'; a = n; exp = '10000 平方米 = 1 公顷，去掉 4 个 0。'; }
        else if (t === 3) { n = rnd(2, 60); q = n + ' 平方千米 =（ ）公顷'; a = n * 100; exp = '1 平方千米 = 100 公顷。'; }
        else if (t === 4) { n = rnd(2, 90); q = (n * 100) + ' 公顷 =（ ）平方千米'; a = n; exp = '100 公顷 = 1 平方千米，去掉 2 个 0。'; }
        else if (t === 5) { n = rnd(2, 20); q = n + ' 平方千米 =（ ）平方米'; a = n * 1000000; exp = '1 平方千米 = 1000000（一百万）平方米。'; }
        else if (t === 6) { n = rnd(2, 60); q = n + ' 千米 =（ ）米'; a = n * 1000; exp = '1 千米 = 1000 米。'; }
        else if (t === 7) { n = rnd(2, 50); q = (n * 1000) + ' 克 =（ ）千克'; a = n; exp = '1 千克 = 1000 克。'; }
        else if (t === 8) { n = rnd(2, 40); q = n + ' 吨 =（ ）千克'; a = n * 1000; exp = '1 吨 = 1000 千克。'; }
        else { n = rnd(2, 50); q = (n * 1000) + ' 毫升 =（ ）升'; a = n; exp = '1 升 = 1000 毫升。'; }
        break;
      }

      case 'angle': {
        t = rnd(1, 5);
        if (t === 1) {
          r = pick([90, 180, 360]);
          s = rnd(15, r - 20);
          var label = r === 90 ? '直角' : (r === 180 ? '平角' : '周角');
          q = '已知 ∠1 + ∠2 = 1 个' + label + '，如果 ∠1 = ' + s + '°，那么 ∠2 =（ ）°';
          a = r - s;
          exp = '1 个' + label + ' = ' + r + '°，所以 ∠2 = ' + r + '° − ' + s + '° = ' + a + '°。';
        } else if (t === 2) {
          var hrs = [[1, 30], [2, 60], [3, 90], [4, 120], [5, 150], [6, 180], [8, 120], [9, 90], [10, 60], [11, 30]];
          var h = pick(hrs);
          q = '钟面上 ' + h[0] + ' 时整，时针和分针形成的较小角是（ ）°';
          a = h[1];
          exp = '钟面一圈 360°，分 12 大格，每大格 30°。';
        } else if (t === 3) {
          var deg = pick([25, 38, 45, 72, 89, 90, 91, 105, 135, 165, 180, 360]);
          var kind = deg < 90 ? '锐角' : (deg === 90 ? '直角' : (deg < 180 ? '钝角' : (deg === 180 ? '平角' : '周角')));
          var ca = makeChoice(deg + '° 的角属于什么角？', kind, ['锐角', '直角', '钝角', '平角', '周角']);
          q = ca.q; a = ca.a; opts = ca.opts;
          exp = '锐角<90°，直角=90°，90°<钝角<180°，平角=180°，周角=360°。';
        } else if (t === 4) {
          var rel = pick([
            ['1 个平角 =（ ）个直角', 2, '180° ÷ 90° = 2。'],
            ['1 个周角 =（ ）个平角', 2, '360° ÷ 180° = 2。'],
            ['1 个周角 =（ ）个直角', 4, '360° ÷ 90° = 4。'],
            ['把一个平角分成两个角，其中一个是锐角，另一个一定是？', '钝角', '180° 减去小于 90° 的角，结果大于 90° 且小于 180°，必为钝角。']
          ]);
          if (typeof rel[1] === 'string') {
            var ca2 = makeChoice(rel[0], rel[1], ['锐角', '直角', '钝角', '平角']);
            q = ca2.q; a = ca2.a; opts = ca2.opts; exp = rel[2];
          } else {
            q = rel[0]; a = rel[1]; exp = rel[2];
          }
        } else {
          var k = rnd(12, 78);
          q = '比直角大 ' + k + '° 的角是（ ）°';
          a = 90 + k;
          exp = '直角是 90°，90° + ' + k + '° = ' + a + '°。';
        }
        break;
      }

      case 'mul3x2': {
        t = rnd(1, 3);
        if (t === 1) {
          x = rnd(105, 899); y = rnd(12, 89);
          q = x + ' × ' + y + ' ='; a = x * y;
          exp = '先用两位数个位乘三位数，再用十位乘三位数，注意数位对齐再相加。';
        } else if (t === 2) {
          x = rnd(12, 89) * 10; y = rnd(2, 9) * 10;
          q = x + ' × ' + y + ' ='; a = x * y;
          exp = '因数末尾有 0 时，先把 0 前面的数相乘，再在积的末尾添上所有 0。';
        } else {
          var b1 = rnd(12, 48), b2 = rnd(6, 25), k3 = pick([2, 3, 4, 5, 10]);
          q = '已知 ' + b1 + ' × ' + b2 + ' = ' + (b1 * b2) + '，那么 ' + (b1 * k3) + ' × ' + b2 + ' =（ ）';
          a = b1 * b2 * k3;
          exp = '积的变化规律：一个因数不变，另一个因数乘 ' + k3 + '，积也乘 ' + k3 + '。';
        }
        break;
      }

      case 'word4': {
        t = rnd(1, 5);
        if (t === 1) {
          var spd = rnd(45, 95), hrs2 = rnd(3, 9);
          var veh = pick(['汽车', '货车', '大巴车', '动车']);
          if (veh === '动车') spd = rnd(160, 260);
          q = '一辆' + veh + '的速度是 ' + spd + ' 千米/时，行驶了 ' + hrs2 + ' 小时，一共行驶了（ ）千米';
          a = spd * hrs2;
          exp = '路程 = 速度 × 时间 = ' + spd + ' × ' + hrs2 + ' = ' + a + '。';
        } else if (t === 2) {
          var spd2 = rnd(50, 90), hrs3 = rnd(3, 8);
          q = '小汽车 ' + hrs3 + ' 小时行驶了 ' + (spd2 * hrs3) + ' 千米，它的速度是（ ）千米/时';
          a = spd2;
          exp = '速度 = 路程 ÷ 时间 = ' + (spd2 * hrs3) + ' ÷ ' + hrs3 + ' = ' + spd2 + '。';
        } else if (t === 3) {
          var up = rnd(18, 128), cnt = rnd(4, 25);
          var item = pick(['故事书', '足球', '书包', '台灯', '羽毛球拍']);
          q = '学校买了 ' + cnt + ' 个' + item + '，每个 ' + up + ' 元，一共需要（ ）元';
          a = up * cnt;
          exp = '总价 = 单价 × 数量 = ' + up + ' × ' + cnt + ' = ' + a + '。';
        } else if (t === 4) {
          var up2 = rnd(15, 65), cnt2 = rnd(6, 18);
          var item2 = pick(['笔记本', '文具盒', '钢笔', '跳绳']);
          q = '买 ' + cnt2 + ' 个' + item2 + '一共花了 ' + (up2 * cnt2) + ' 元，每个' + item2 + '（ ）元';
          a = up2;
          exp = '单价 = 总价 ÷ 数量 = ' + (up2 * cnt2) + ' ÷ ' + cnt2 + ' = ' + up2 + '。';
        } else {
          var w1 = rnd(60, 120), l1 = rnd(150, 350);
          var area = w1 * l1;
          // 凑成整公顷
          var h2 = rnd(2, 8);
          var sideL = pick([200, 250, 400, 500]);
          var sideW = (h2 * 10000) / sideL;
          q = '一块长方形稻田长 ' + sideL + ' 米、宽 ' + sideW + ' 米，它的面积是（ ）公顷';
          a = h2;
          exp = '面积 = ' + sideL + ' × ' + sideW + ' = ' + (h2 * 10000) + ' 平方米 = ' + h2 + ' 公顷。';
        }
        break;
      }

      case 'shape4': {
        t = rnd(1, 4);
        if (t === 1) {
          var a1 = rnd(6, 28), b3 = rnd(4, 22);
          q = '一个平行四边形相邻两条边分别是 ' + a1 + ' 厘米和 ' + b3 + ' 厘米，它的周长是（ ）厘米';
          a = 2 * (a1 + b3);
          exp = '平行四边形对边相等，周长 = (' + a1 + ' + ' + b3 + ') × 2 = ' + a + '。';
        } else if (t === 2) {
          var top = rnd(5, 16), bot = rnd(top + 4, top + 18), leg = rnd(6, 18);
          q = '一个等腰梯形上底 ' + top + ' 厘米、下底 ' + bot + ' 厘米、一条腰长 ' + leg + ' 厘米，周长是（ ）厘米';
          a = top + bot + leg * 2;
          exp = '等腰梯形两条腰相等，周长 = 上底 + 下底 + 2 × 腰长。';
        } else if (t === 3) {
          var p4 = rnd(20, 60) * 2, sideA = rnd(5, Math.floor(p4 / 2) - 4);
          q = '一个平行四边形周长是 ' + p4 + ' 厘米，其中一条边长 ' + sideA + ' 厘米，与它相邻的边长（ ）厘米';
          a = p4 / 2 - sideA;
          exp = '相邻两边之和 = 周长 ÷ 2 = ' + (p4 / 2) + '，再减去 ' + sideA + ' 得 ' + a + '。';
        } else {
          var props = [
            ['同一平面内，永不相交的两条直线叫做？', '平行线', ['垂线', '射线', '线段'], '同一平面内永不相交的两条直线互相平行。'],
            ['两条直线相交成直角时，这两条直线互相？', '垂直', ['平行', '相等', '重合'], '相交成 90° 直角叫互相垂直。'],
            ['从直线外一点到这条直线所画的线段中，最短的是？', '垂直线段', ['斜线段', '射线', '平行线'], '点到直线的距离，垂线段最短。'],
            ['平行四边形有多少条高？', '无数条', ['1 条', '2 条', '4 条'], '平行四边形两对边之间可以画无数条高。'],
            ['只有一组对边平行的四边形叫做？', '梯形', ['平行四边形', '长方形', '正方形'], '梯形的定义是只有一组对边平行的四边形。'],
            ['电动伸缩门利用了平行四边形的什么特性？', '容易变形（不稳定性）', ['稳定性', '对称性', '直角性'], '平行四边形具有不稳定性，容易变形。'],
            ['长方形和正方形都是特殊的？', '平行四边形', ['梯形', '三角形', '圆形'], '长方形和正方形两组对边分别平行，是特殊的平行四边形。']
          ];
          var pr = pick(props);
          var cp = makeChoice(pr[0], pr[1], pr[2]);
          q = cp.q; a = cp.a; opts = cp.opts; exp = pr[3];
        }
        break;
      }

      case 'div2': {
        t = rnd(1, 4);
        if (t === 1) {
          d = pick([20, 30, 40, 50, 60, 70, 80, 90]);
          qt = rnd(2, 9);
          q = (d * qt) + ' ÷ ' + d + ' =';
          a = qt;
          exp = '利用商不变规律，被除数和除数同时去掉末尾一个 0 再算。';
        } else if (t === 2) {
          d = pick([12, 13, 14, 15, 16, 18, 21, 22, 24, 25, 28, 32, 35, 36, 42, 45, 48]);
          qt = rnd(4, 28);
          q = (d * qt) + ' ÷ ' + d + ' =';
          a = qt;
          exp = '把除数 ' + d + ' 看作接近的整十数试商，商为 ' + qt + '。';
        } else if (t === 3) {
          var divB = rnd(15, 65), hi = rnd(10, 99), lo = rnd(0, 9);
          var dividend = hi * 10 + lo;
          var digits = hi >= divB ? '两位数' : '一位数';
          var cd = makeChoice(dividend + ' ÷ ' + divB + ' 的商是几位数？', digits, ['一位数', '两位数', '三位数', '四位数']);
          q = cd.q; a = cd.a; opts = cd.opts;
          exp = '看被除数前两位 ' + hi + ' 和除数 ' + divB + ' 比较：' + hi + (hi >= divB ? ' ≥ ' : ' < ') + divB + '，所以商是' + digits + '。';
        } else {
          d = rnd(12, 35); qt = rnd(3, 15); var k4 = pick([2, 3, 4, 5, 10]);
          q = '已知 ' + (d * qt) + ' ÷ ' + d + ' = ' + qt + '，那么 ' + (d * qt * k4) + ' ÷ ' + (d * k4) + ' =（ ）';
          a = qt;
          exp = '商不变规律：被除数和除数同时乘或除以相同的数（0除外），商不变。';
        }
        break;
      }

      case 'opt4': {
        t = rnd(1, 3);
        if (t === 1) {
          var cakes = rnd(3, 12);
          var minsPerSide = pick([2, 3, 4, 5]);
          q = '平底锅每次最多烙 2 张饼，两面都要烙，每面需要 ' + minsPerSide + ' 分钟。烙 ' + cakes + ' 张饼最少需要（ ）分钟';
          a = cakes * minsPerSide;
          exp = '烙饼优化公式（张数≥2）：最少时间 = 饼的张数 × 烙一面所需时间 = ' + cakes + ' × ' + minsPerSide + ' = ' + a + ' 分钟。';
        } else if (t === 2) {
          var wash = rnd(1, 2), boil = rnd(6, 12), tea = rnd(1, 2), cup = rnd(2, 3), leaf = rnd(1, 2);
          q = '沏茶：洗水壶 ' + wash + ' 分钟、烧水 ' + boil + ' 分钟、洗茶杯 ' + cup + ' 分钟、拿茶叶 ' + leaf + ' 分钟、沏茶 ' + tea + ' 分钟。合理安排最少需要（ ）分钟';
          var parallel = Math.max(boil, cup + leaf);
          a = wash + parallel + tea;
          exp = '烧水的同时可以洗茶杯和拿茶叶，最少时间 = 洗水壶(' + wash + ') + 烧水(' + parallel + ') + 沏茶(' + tea + ') = ' + a + ' 分钟。';
        } else {
          var step = pick([2, 5, 10, 20, 50]);
          var grids = rnd(3, 9);
          q = '在条形统计图中，1 格代表 ' + step + ' 人，那么 ' + grids + ' 格代表（ ）人';
          a = step * grids;
          exp = '每格代表数量 × 格数 = ' + step + ' × ' + grids + ' = ' + a + ' 人。';
        }
        break;
      }

      case 'calc_base': {
        t = rnd(1, 4);
        if (t === 1) { x = rnd(3, 9); y = rnd(3, 9); q = x + ' × ' + y + ' ='; a = x * y; }
        else if (t === 2) { x = rnd(105, 899); y = rnd(3, 9); q = x + ' × ' + y + ' ='; a = x * y; }
        else if (t === 3) { x = rnd(12, 89); y = rnd(11, 79); q = x + ' × ' + y + ' ='; a = x * y; }
        else { d = rnd(3, 9); qt = rnd(12, 98); q = (d * qt) + ' ÷ ' + d + ' ='; a = qt; }
        break;
      }

      case 'en2cn': {
        var e1 = pick(EN_WORDS);
        var p1 = EN_WORDS.map(function (z) { return z[1]; }).filter(function (w) { return w !== e1[1]; });
        var c1 = makeChoice('“' + e1[0] + '” 的中文意思是？', e1[1], p1);
        q = c1.q; a = c1.a; opts = c1.opts; tts = e1[0]; ttsLang = 'en-US';
        exp = e1[0] + ' = ' + e1[1];
        break;
      }

      case 'cn2en': {
        var e2 = pick(EN_WORDS);
        var p2 = EN_WORDS.map(function (z) { return z[0]; }).filter(function (w) { return w !== e2[0]; });
        var c2 = makeChoice('“' + e2[1] + '” 的英文是？', e2[0], p2);
        q = c2.q; a = c2.a; opts = c2.opts; tts = e2[0]; ttsLang = 'en-US';
        exp = e2[1] + ' = ' + e2[0];
        break;
      }

      case 'en_cat4': {
        var cats = Object.keys(EN_CATEGORIES);
        var mainCat = pick(cats);
        var oddCat = pick(cats.filter(function (c) { return c !== mainCat; }));
        var three = shuffle(EN_CATEGORIES[mainCat]).slice(0, 3);
        var odd = pick(EN_CATEGORIES[oddCat]);
        var all4 = shuffle(three.concat([odd]));
        var catNames = {
          classroom: '教室物品', schoolbag: '书包文具', friends: '外貌性格/穿戴',
          home: '房间家具', food: '食物餐具', family_job: '家人职业',
          nature_weather: '自然天气', actions: '日常活动'
        };
        q = '选出不同类的一个单词（Odd one out）：';
        a = odd[0];
        opts = all4.map(function (z) { return z[0]; });
        exp = odd[0] + '（' + odd[1] + '）属于「' + catNames[oddCat] + '」，其余三个属于「' + catNames[mainCat] + '」。';
        break;
      }

      case 'en_gram4': {
        var eg = pick(EN_GRAM4);
        var cg = makeChoice(eg[0], eg[1], eg[2]);
        q = cg.q; a = cg.a; opts = cg.opts; exp = eg[3];
        tts = eg[0].replace(/______/g, eg[1]).replace(/—/g, ''); ttsLang = 'en-US';
        break;
      }

      case 'en_dialog4': {
        var ed = pick(EN_DIALOG4);
        var cd2 = makeChoice(ed[0], ed[1], ed[2]);
        q = cd2.q; a = cd2.a; opts = cd2.opts; exp = ed[3];
        tts = ed[1]; ttsLang = 'en-US';
        break;
      }

      case 'poem4': {
        if (Math.random() < 0.7) {
          var pm = pick(POEM4_LINES);
          var dir = Math.random() < 0.75;
          if (dir) {
            var cp1 = makeChoice('「' + pm[0] + '，______」的下一句是？', pm[1], POEM4_LINES.map(function (z) { return z[1]; }));
            q = cp1.q; a = cp1.a; opts = cp1.opts;
          } else {
            var cp2 = makeChoice('「______，' + pm[1] + '」的上一句是？', pm[0], POEM4_LINES.map(function (z) { return z[0]; }));
            q = cp2.q; a = cp2.a; opts = cp2.opts;
          }
          exp = '出自 ' + pm[2] + '：' + pm[0] + '，' + pm[1] + '。';
        } else {
          var pk = pick(POEM4_KNOW);
          var cp3 = makeChoice(pk[0], pk[1], pk[2]);
          q = cp3.q; a = cp3.a; opts = cp3.opts; exp = pk[3];
        }
        break;
      }

      case 'idiom4': {
        var idm = pick(IDIOMS4);
        if (Math.random() < 0.5) {
          var ci1 = makeChoice('成语「' + idm[0] + '」的意思是？', idm[1], IDIOMS4.map(function (z) { return z[1]; }));
          q = ci1.q; a = ci1.a; opts = ci1.opts;
        } else {
          var ci2 = makeChoice('“' + idm[1] + '” 对应的四上成语是？', idm[0], IDIOMS4.map(function (z) { return z[0]; }));
          q = ci2.q; a = ci2.a; opts = ci2.opts;
        }
        exp = '出自四年级上册 ' + idm[2] + '：' + idm[0] + '——' + idm[1] + '。';
        break;
      }

      case 'poly4': {
        var py = pick(POLY4);
        var cpy = makeChoice(py[0], py[1], py[2]);
        q = cpy.q; a = cpy.a; opts = cpy.opts; exp = py[3];
        break;
      }

      case 'syn': {
        var s3 = pick(SYN);
        var rel3 = SYN.filter(function (z) { return z[0] === s3[0]; }).map(function (z) { return z[1]; });
        var p3 = SYN.map(function (z) { return z[1]; }).filter(function (w) { return w !== s3[0] && rel3.indexOf(w) < 0; });
        var cs3 = makeChoice('「' + s3[0] + '」的近义词是？', s3[1], p3);
        q = cs3.q; a = cs3.a; opts = cs3.opts; exp = '「' + s3[0] + '」与「' + s3[1] + '」意思相近。';
        break;
      }

      case 'ant': {
        var a4 = pick(ANT);
        var rel4 = ANT.filter(function (z) { return z[0] === a4[0]; }).map(function (z) { return z[1]; });
        var p4 = ANT.map(function (z) { return z[1]; }).filter(function (w) { return w !== a4[0] && rel4.indexOf(w) < 0; });
        var ca4 = makeChoice('「' + a4[0] + '」的反义词是？', a4[1], p4);
        q = ca4.q; a = ca4.a; opts = ca4.opts; exp = '「' + a4[0] + '」与「' + a4[1] + '」意思相反。';
        break;
      }

      case 'rhetoric4': {
        var rh = pick(RHETORIC4);
        var cr = makeChoice(rh[0], rh[1], rh[2]);
        q = cr.q; a = cr.a; opts = cr.opts; exp = rh[3];
        break;
      }
    }
    return { kp: key, q: q, a: a, opts: opts || null, exp: exp, tts: tts, ttsLang: ttsLang };
  }

  // 返回某个有限静态题库的所有候选题目（用于保证在题库未穷尽前 100% 抽到未做过的题！）
  function listStaticPool(key) {
    var out = [];
    if (key === 'en2cn') {
      EN_WORDS.forEach(function (e) {
        var p = EN_WORDS.map(function (z) { return z[1]; }).filter(function (w) { return w !== e[1]; });
        out.push(Object.assign({ kp: key, exp: e[0] + ' = ' + e[1], tts: e[0], ttsLang: 'en-US' }, makeChoice('“' + e[0] + '” 的中文意思是？', e[1], p)));
      });
      return out;
    }
    if (key === 'cn2en') {
      EN_WORDS.forEach(function (e) {
        var p = EN_WORDS.map(function (z) { return z[0]; }).filter(function (w) { return w !== e[0]; });
        out.push(Object.assign({ kp: key, exp: e[1] + ' = ' + e[0], tts: e[0], ttsLang: 'en-US' }, makeChoice('“' + e[1] + '” 的英文是？', e[0], p)));
      });
      return out;
    }
    if (key === 'en_gram4') {
      EN_GRAM4.forEach(function (eg) {
        out.push(Object.assign({ kp: key, exp: eg[3], tts: eg[0].replace(/______/g, eg[1]).replace(/—/g, ''), ttsLang: 'en-US' }, makeChoice(eg[0], eg[1], eg[2])));
      });
      return out;
    }
    if (key === 'en_dialog4') {
      EN_DIALOG4.forEach(function (ed) {
        out.push(Object.assign({ kp: key, exp: ed[3], tts: ed[1], ttsLang: 'en-US' }, makeChoice(ed[0], ed[1], ed[2])));
      });
      return out;
    }
    if (key === 'poem4') {
      var allB = POEM4_LINES.map(function (z) { return z[1]; });
      var allA = POEM4_LINES.map(function (z) { return z[0]; });
      POEM4_LINES.forEach(function (pm) {
        out.push(Object.assign({ kp: key, exp: '出自 ' + pm[2] + '：' + pm[0] + '，' + pm[1] + '。' }, makeChoice('「' + pm[0] + '，______」的下一句是？', pm[1], allB)));
        out.push(Object.assign({ kp: key, exp: '出自 ' + pm[2] + '：' + pm[0] + '，' + pm[1] + '。' }, makeChoice('「______，' + pm[1] + '」的上一句是？', pm[0], allA)));
      });
      POEM4_KNOW.forEach(function (pk) {
        out.push(Object.assign({ kp: key, exp: pk[3] }, makeChoice(pk[0], pk[1], pk[2])));
      });
      return out;
    }
    if (key === 'idiom4') {
      var allMean = IDIOMS4.map(function (z) { return z[1]; });
      var allWord = IDIOMS4.map(function (z) { return z[0]; });
      IDIOMS4.forEach(function (idm) {
        out.push(Object.assign({ kp: key, exp: '出自四年级上册 ' + idm[2] + '：' + idm[0] + '——' + idm[1] + '。' }, makeChoice('成语「' + idm[0] + '」的意思是？', idm[1], allMean)));
        out.push(Object.assign({ kp: key, exp: '出自四年级上册 ' + idm[2] + '：' + idm[0] + '——' + idm[1] + '。' }, makeChoice('“' + idm[1] + '” 对应的四上成语是？', idm[0], allWord)));
      });
      return out;
    }
    if (key === 'poly4') {
      POLY4.forEach(function (py) {
        out.push(Object.assign({ kp: key, exp: py[3] }, makeChoice(py[0], py[1], py[2])));
      });
      return out;
    }
    if (key === 'syn') {
      SYN.forEach(function (s3) {
        var rel = SYN.filter(function (z) { return z[0] === s3[0]; }).map(function (z) { return z[1]; });
        var p = SYN.map(function (z) { return z[1]; }).filter(function (w) { return w !== s3[0] && rel.indexOf(w) < 0; });
        out.push(Object.assign({ kp: key, exp: '「' + s3[0] + '」与「' + s3[1] + '」意思相近。' }, makeChoice('「' + s3[0] + '」的近义词是？', s3[1], p)));
      });
      return out;
    }
    if (key === 'ant') {
      ANT.forEach(function (a4) {
        var rel = ANT.filter(function (z) { return z[0] === a4[0]; }).map(function (z) { return z[1]; });
        var p = ANT.map(function (z) { return z[1]; }).filter(function (w) { return w !== a4[0] && rel.indexOf(w) < 0; });
        out.push(Object.assign({ kp: key, exp: '「' + a4[0] + '」与「' + a4[1] + '」意思相反。' }, makeChoice('「' + a4[0] + '」的反义词是？', a4[1], p)));
      });
      return out;
    }
    if (key === 'rhetoric4') {
      RHETORIC4.forEach(function (rh) {
        out.push(Object.assign({ kp: key, exp: rh[3] }, makeChoice(rh[0], rh[1], rh[2])));
      });
      return out;
    }
    return null; // 程序化无限生成题型返回 null
  }

  G.grade4 = {
    gradeLabel: '小学四年级上册',
    defaultName: '梓琳',
    KP_NAMES: KP_NAMES,
    MATH_KEYS: MATH_KEYS,
    EN_KEYS: EN_KEYS,
    YW_KEYS: YW_KEYS,
    ALL_KEYS: MATH_KEYS.concat(EN_KEYS).concat(YW_KEYS),
    SUBJ_DEFS: SUBJ_DEFS,
    genItem: genItem,
    listStaticPool: listStaticPool
  };
})(window.XQS_DATA);
