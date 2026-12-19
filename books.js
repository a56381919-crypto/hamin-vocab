/* 하민‘s 단어장 — 책(단어장) 데이터
 *
 * 새 책을 추가할 때는 BOOKS 배열에 객체를 하나만 더 넣으면 돼요.
 * 홈 화면 책장 상자와 학습 기록(외움·헷갈림·오답·북마크)이 책마다 따로 관리됩니다.
 *
 * BOOK = {
 *   id:       고유 아이디 (영문·숫자·하이픈, 저장 키에 쓰임),
 *   title:    책 제목,
 *   subtitle: 책장 아래 짧은 소개,
 *   cover:    표지 이미지 경로 (assets/ 안에 넣기),
 *   units:    [{ id, title, words: [{ w, ipa, n, pos, m, ex, ex_ko }] }]
 *             — 단원을 나눌 때 이 배열만 나누면 책 안의 단원 선택 칩(전체 / 1단원 …)이 자동으로 생깁니다.
 * }
 */
const BOOKS = [
  {
    id: "hamin-vocab-1",
    title: "기본 영단어 65",
    subtitle: "시험 대비 필수 어휘 · 65단어",
    cover: "assets/cover-hamin-vocab-1.png",
    units: [
      {
        id: "all-1",
        title: "전체 · 기본 단원",
        words: [
          {"w": "at least", "ipa": "æt ˈlist", "n": 1, "pos": "부사구", "m": "적어도, 최소한", "ex": "You should sleep at least seven hours.", "ex_ko": "적어도 일곱 시간은 자야 해."},
          {"w": "though", "ipa": "ðoʊ", "n": 2, "pos": "접속사 · 부사", "m": "비록 ~일지라도, 그래도", "ex": "Though it was raining, we went out.", "ex_ko": "비가 왔지만 우리는 나갔다."},
          {"w": "after all", "ipa": "ˈæftər ɔl", "n": 3, "pos": "부사구", "m": "결국, 어쨌든", "ex": "She was right after all.", "ex_ko": "결국 그녀가 옳았다."},
          {"w": "not ~ at all", "ipa": "nɑt æt ˈɔl", "n": 4, "pos": "표현", "m": "전혀 ~않다", "ex": "I don't like coffee at all.", "ex_ko": "나는 커피를 전혀 좋아하지 않는다."},
          {"w": "ask for", "ipa": "ˈæsk fər", "n": 5, "pos": "구동사", "m": "~을 요청하다, ~을 달라고 하다", "ex": "He asked for a glass of water.", "ex_ko": "그는 물 한 잔을 달라고 했다."},
          {"w": "against", "ipa": "əˈɡɛnst", "n": 6, "pos": "전치사", "m": "~에 반대하여, ~에 맞서", "ex": "Many people voted against the plan.", "ex_ko": "많은 사람이 그 계획에 반대 투표했다."},
          {"w": "task", "ipa": "tæsk", "n": 7, "pos": "명사", "m": "과업, 작업", "ex": "Cleaning the room was an easy task.", "ex_ko": "방 청소는 쉬운 일이었다."},
          {"w": "apart", "ipa": "əˈpɑrt", "n": 8, "pos": "부사 · 형용사", "m": "떨어져, 떨어진", "ex": "The two houses are far apart.", "ex_ko": "두 집은 멀리 떨어져 있다."},
          {"w": "educate", "ipa": "ˈɛdʒəkeɪt", "n": 9, "pos": "동사", "m": "교육하다, 가르치다", "ex": "Schools educate children to think for themselves.", "ex_ko": "학교는 아이들이 스스로 생각하도록 가르친다."},
          {"w": "doubt", "ipa": "daʊt", "n": 10, "pos": "명사 · 동사", "m": "의심, 의심하다", "ex": "There is no doubt about his skill.", "ex_ko": "그의 실력에 의심의 여지가 없다."},
          {"w": "youth", "ipa": "juθ", "n": 11, "pos": "명사", "m": "젊음, 청소년기", "ex": "She spent her youth in the countryside.", "ex_ko": "그녀는 젊음을 시골에서 보냈다."},
          {"w": "average", "ipa": "ˈævərɪdʒ", "n": 12, "pos": "형용사 · 명사", "m": "평균의, 보통의, 평균", "ex": "The average temperature is 20 degrees.", "ex_ko": "평균 기온은 20도이다."},
          {"w": "improve", "ipa": "ɪmˈpruv", "n": 13, "pos": "동사", "m": "향상시키다, 개선하다", "ex": "Practice will improve your English.", "ex_ko": "연습하면 네 영어가 나아질 것이다."},
          {"w": "separate", "ipa": "ˈsɛpərət · ˈsɛpəreɪt", "n": 14, "pos": "형용사 · 동사", "m": "별개의, 분리하다", "ex": "Put the eggs in a separate bowl.", "ex_ko": "달걀을 별도의 그릇에 담아라."},
          {"w": "stare", "ipa": "stɛr", "n": 15, "pos": "동사", "m": "응시하다, 빤히 쳐다보다", "ex": "Don't stare at people.", "ex_ko": "사람들을 빤히 쳐다보지 마라."},
          {"w": "get used to", "ipa": "ɡɛt ˈjust tə", "n": 16, "pos": "구동사", "m": "~에 익숙해지다", "ex": "I'm getting used to my new school.", "ex_ko": "나는 새 학교에 익숙해지고 있다."},
          {"w": "fame", "ipa": "feɪm", "n": 17, "pos": "명사", "m": "명성, 명예", "ex": "The song brought him sudden fame.", "ex_ko": "그 노래는 그에게 갑작스러운 명성을 가져다주었다."},
          {"w": "tend", "ipa": "tɛnd", "n": 18, "pos": "동사", "m": "~하는 경향이 있다, 돌보다", "ex": "People tend to sleep more in winter.", "ex_ko": "사람들은 겨울에 더 많이 자는 경향이 있다."},
          {"w": "discuss", "ipa": "dɪˈskʌs", "n": 19, "pos": "동사", "m": "논의하다, 상의하다", "ex": "We discussed the problem for an hour.", "ex_ko": "우리는 그 문제를 한 시간 동안 논의했다."},
          {"w": "value", "ipa": "ˈvælju", "n": 20, "pos": "명사 · 동사", "m": "가치, 소중히 여기다", "ex": "I value your advice.", "ex_ko": "나는 너의 조언을 소중히 여긴다."},
          {"w": "pardon", "ipa": "ˈpɑrdən", "n": 21, "pos": "명사 · 동사", "m": "용서(하다), 봐주다", "ex": "Please pardon his mistake.", "ex_ko": "그의 실수를 용서해 주세요."},
          {"w": "experience", "ipa": "ɪkˈspɪriəns", "n": 22, "pos": "명사 · 동사", "m": "경험, 경험하다", "ex": "Traveling alone was a great experience.", "ex_ko": "혼자 여행한 것은 좋은 경험이었다."},
          {"w": "unlike", "ipa": "ʌnˈlaɪk", "n": 23, "pos": "전치사 · 형용사", "m": "~와 달리, ~와 다른", "ex": "Unlike his brother, he likes books.", "ex_ko": "형과 달리 그는 책을 좋아한다."},
          {"w": "purpose", "ipa": "ˈpɜrpəs", "n": 24, "pos": "명사", "m": "목적, 의도", "ex": "The purpose of this meeting is to share ideas.", "ex_ko": "이 회의의 목적은 의견을 나누는 것이다."},
          {"w": "inform", "ipa": "ɪnˈfɔrm", "n": 25, "pos": "동사", "m": "알리다, 통지하다", "ex": "Please inform me of the change.", "ex_ko": "변경 사항을 알려 주세요."},
          {"w": "various", "ipa": "ˈvɛriəs", "n": 26, "pos": "형용사", "m": "다양한, 여러 가지의", "ex": "The shop sells various kinds of bread.", "ex_ko": "그 가게는 여러 가지 빵을 판다."},
          {"w": "canal", "ipa": "kəˈnæl", "n": 27, "pos": "명사", "m": "운하, 수로", "ex": "Boats travel along the canal.", "ex_ko": "배들이 운하를 따라 다닌다."},
          {"w": "sign up for", "ipa": "ˈsaɪn ʌp fər", "n": 28, "pos": "구동사", "m": "~에 등록하다, ~을 신청하다", "ex": "I signed up for a cooking class.", "ex_ko": "나는 요리 수업에 등록했다."},
          {"w": "concern", "ipa": "kənˈsɜrn", "n": 29, "pos": "명사 · 동사", "m": "걱정, 우려, 관심사", "ex": "Pollution is a growing concern.", "ex_ko": "오염은 커져 가는 우려다."},
          {"w": "original", "ipa": "əˈrɪdʒənəl", "n": 30, "pos": "형용사 · 명사", "m": "원래의, 독창적인, 원본", "ex": "She has an original idea.", "ex_ko": "그녀는 독창적인 생각을 가지고 있다."},
          {"w": "counsel", "ipa": "ˈkaʊnsəl", "n": 31, "pos": "명사 · 동사", "m": "조언, 상담하다", "ex": "My teacher gave me wise counsel.", "ex_ko": "선생님은 현명한 조언을 해 주셨다."},
          {"w": "spoil", "ipa": "spɔɪl", "n": 32, "pos": "동사", "m": "망치다, 응석을 받아 주다", "ex": "The rain spoiled our picnic.", "ex_ko": "비가 우리 소풍을 망쳤다."},
          {"w": "relate", "ipa": "rɪˈleɪt", "n": 33, "pos": "동사", "m": "관련하다, 관련짓다", "ex": "The story relates to our daily life.", "ex_ko": "그 이야기는 우리 일상과 관련이 있다."},
          {"w": "such as", "ipa": "ˈsʌtʃ æz", "n": 34, "pos": "표현", "m": "~와 같은, 예를 들어", "ex": "He likes fruit such as apples and grapes.", "ex_ko": "그는 사과나 포도 같은 과일을 좋아한다."},
          {"w": "positive", "ipa": "ˈpɑzətɪv", "n": 35, "pos": "형용사", "m": "긍정적인, 확실한", "ex": "Try to have a positive attitude.", "ex_ko": "긍정적인 태도를 가지려고 노력해라."},
          {"w": "option", "ipa": "ˈɑpʃən", "n": 36, "pos": "명사", "m": "선택, 선택지", "ex": "You have two options: walk or take the bus.", "ex_ko": "두 가지 선택지가 있다. 걷거나 버스를 타거나."},
          {"w": "personality", "ipa": "ˌpɜrsəˈnæləti", "n": 37, "pos": "명사", "m": "성격, 개성", "ex": "She has a bright and kind personality.", "ex_ko": "그녀는 밝고 친절한 성격이다."},
          {"w": "suppose", "ipa": "səˈpoʊz", "n": 38, "pos": "동사", "m": "추측하다, 가정하다", "ex": "I suppose he is at home now.", "ex_ko": "지금쯤 그는 집에 있을 것이라고 생각한다."},
          {"w": "on one's own", "ipa": "ɑn wʌnz ˈoʊn", "n": 39, "pos": "표현", "m": "혼자서, 스스로", "ex": "She finished the project on her own.", "ex_ko": "그녀는 혼자서 그 프로젝트를 끝냈다."},
          {"w": "necessary", "ipa": "ˈnɛsəˌsɛri", "n": 40, "pos": "형용사", "m": "필요한, 필수적인", "ex": "Water is necessary for life.", "ex_ko": "물은 생명에 필수적이다."},
          {"w": "method", "ipa": "ˈmɛθəd", "n": 41, "pos": "명사", "m": "방법, 방식", "ex": "This is a simple method for learning words.", "ex_ko": "이것은 단어를 배우는 간단한 방법이다."},
          {"w": "require", "ipa": "rɪˈkwaɪr", "n": 42, "pos": "동사", "m": "요구하다, 필요로 하다", "ex": "This job requires a lot of patience.", "ex_ko": "이 일은 많은 인내를 요구한다."},
          {"w": "edit", "ipa": "ˈɛdɪt", "n": 43, "pos": "동사 · 명사", "m": "편집하다, 고치다", "ex": "Please edit your essay before handing it in.", "ex_ko": "제출하기 전에 에세이를 고쳐라."},
          {"w": "receipt", "ipa": "rɪˈsit", "n": 44, "pos": "명사", "m": "영수증, 수령", "ex": "Keep the receipt for returns.", "ex_ko": "반품을 위해 영수증을 보관해라."},
          {"w": "available", "ipa": "əˈveɪləbəl", "n": 45, "pos": "형용사", "m": "이용할 수 있는, 구할 수 있는", "ex": "Tickets are available at the front desk.", "ex_ko": "표는 안내 데스크에서 구할 수 있다."},
          {"w": "consult", "ipa": "kənˈsʌlt", "n": 46, "pos": "동사", "m": "상담하다, 상의하다", "ex": "You should consult a doctor.", "ex_ko": "의사와 상담해야 한다."},
          {"w": "tell ~ from", "ipa": "tɛl frʌm", "n": 47, "pos": "표현", "m": "~와 ~을 구별하다", "ex": "You can't tell one twin from the other.", "ex_ko": "쌍둥이 중 누가 누군지 구별할 수 없다."},
          {"w": "organization", "ipa": "ˌɔrɡənəˈzeɪʃən", "n": 48, "pos": "명사", "m": "조직, 단체, 기관", "ex": "She works for a large organization.", "ex_ko": "그녀는 큰 단체에서 일한다."},
          {"w": "except", "ipa": "ɪkˈsɛpt", "n": 49, "pos": "전치사", "m": "~을 제외하고", "ex": "Everyone came except Tom.", "ex_ko": "톰을 제외하고 모두 왔다."},
          {"w": "encourage", "ipa": "ɪnˈkɜrɪdʒ", "n": 50, "pos": "동사", "m": "격려하다, 장려하다", "ex": "My parents encourage me to try new things.", "ex_ko": "부모님은 내가 새로운 것에 도전하도록 격려하신다."},
          {"w": "behavior", "ipa": "bɪˈheɪvjər", "n": 51, "pos": "명사", "m": "행동, 태도", "ex": "His behavior at the party surprised everyone.", "ex_ko": "파티에서 그의 행동은 모두를 놀라게 했다."},
          {"w": "consider", "ipa": "kənˈsɪdər", "n": 52, "pos": "동사", "m": "고려하다, 생각하다", "ex": "Please consider my suggestion.", "ex_ko": "제 제안을 고려해 주세요."},
          {"w": "embarrass", "ipa": "ɪmˈbærəs", "n": 53, "pos": "동사", "m": "창피하게 하다, 당황하게 하다", "ex": "Don't embarrass me in front of my friends.", "ex_ko": "친구들 앞에서 나를 창피하게 하지 마."},
          {"w": "observe", "ipa": "əbˈzɜrv", "n": 54, "pos": "동사", "m": "관찰하다, 준수하다", "ex": "Scientists observe the stars every night.", "ex_ko": "과학자들은 매일 밤 별을 관찰한다."},
          {"w": "description", "ipa": "dɪˈskrɪpʃən", "n": 55, "pos": "명사", "m": "설명, 묘사", "ex": "Write a short description of your room.", "ex_ko": "네 방에 대한 짧은 설명을 써라."},
          {"w": "persuade", "ipa": "pərˈsweɪd", "n": 56, "pos": "동사", "m": "설득하다", "ex": "I persuaded my friend to come with me.", "ex_ko": "나는 친구가 같이 가도록 설득했다."},
          {"w": "operator", "ipa": "ˈɑpəreɪtər", "n": 57, "pos": "명사", "m": "조종사, 교환원, 운영자", "ex": "She works as a telephone operator.", "ex_ko": "그녀는 전화 교환원으로 일한다."},
          {"w": "artificial", "ipa": "ˌɑrtəˈfɪʃəl", "n": 58, "pos": "형용사", "m": "인공의, 인위적인", "ex": "This flower is artificial, not real.", "ex_ko": "이 꽃은 진짜가 아니라 인공적인 것이다."},
          {"w": "interpret", "ipa": "ɪnˈtɜrprət", "n": 59, "pos": "동사", "m": "해석하다, 통역하다", "ex": "Please interpret this sentence for me.", "ex_ko": "이 문장을 나를 위해 해석해 주세요."},
          {"w": "survey", "ipa": "ˈsɜrveɪ · sərˈveɪ", "n": 60, "pos": "명사 · 동사", "m": "설문 조사, 조사하다", "ex": "We did a survey about school lunch.", "ex_ko": "우리는 학교 급식에 대해 설문 조사를 했다."},
          {"w": "respond", "ipa": "rɪˈspɑnd", "n": 61, "pos": "동사", "m": "응답하다, 답하다", "ex": "Please respond to my message soon.", "ex_ko": "내 메시지에 곧 답해 주세요."},
          {"w": "strip", "ipa": "strɪp", "n": 62, "pos": "명사 · 동사", "m": "조각, 띠, 벗기다", "ex": "He cut the paper into long strips.", "ex_ko": "그는 종이를 긴 조각으로 잘랐다."},
          {"w": "vary", "ipa": "ˈvɛri", "n": 63, "pos": "동사", "m": "다르다, 달라지다, 바꾸다", "ex": "Prices vary from shop to shop.", "ex_ko": "가격은 가게마다 다르다."},
          {"w": "achieve", "ipa": "əˈtʃiv", "n": 64, "pos": "동사", "m": "성취하다, 이루다", "ex": "She worked hard to achieve her dream.", "ex_ko": "그녀는 꿈을 이루기 위해 열심히 노력했다."},
          {"w": "reduce", "ipa": "rɪˈdus", "n": 65, "pos": "동사", "m": "줄이다, 감소시키다", "ex": "We should reduce the use of plastic bags.", "ex_ko": "우리는 비닐봉지 사용을 줄여야 한다."}
        ]
      }
    ]
  }
];

