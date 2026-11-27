// ============================================================
// 역할: 학교 시험 대비 모의고사 데이터 (중1 한문 5~12과, 20문제, 100점 만점)
//
// 구성
//   - 객관식 15문제 (4지선다 12문제 + 5지선다 3문제)  → 12문제 × 4점 + 3문제 × 5점 = 63점
//   - 주관식  5문제 (7점 3문제 + 8점 2문제)           → 37점
//   - 합계 100점
//
// 문제가 가진 정보 (공통)
//   - id          : 문제 번호표 (오답노트가 이 번호로 문제를 찾으므로 한 번 정하면 바꾸지 마세요)
//   - type        : 'choice'(객관식) | 'short'(주관식)
//   - category    : 문제 유형 (예: '한자의 음과 뜻')
//   - points      : 배점
//   - question    : 문제 문장
//   - passage     : (선택) 크게 보여 줄 한자나 지문
//   - explanation : 해설
//
// 객관식 문제만
//   - options : 보기 목록 (4개 또는 5개)
//   - answer  : 정답 보기의 번호 (0부터 시작: 0=①, 1=②, 2=③ ...)
//
// 주관식 문제만
//   - answerKind : 'text'(한글로 쓰기) | 'hanja'(한자로 쓰기)
//   - answers    : 정답으로 인정하는 답 목록
//   - keywords   : (선택) 문장형 답을 채점할 때 쓰는 핵심 낱말 묶음
//   - answerText : 결과 화면에 보여 줄 대표 정답
//
// ※ 5~12과에 나오는 한자·어휘·성어만 사용합니다.
// ============================================================

export const EXAM_INFO = {
  title: '중1 한문 5~12과 시험 대비 모의고사',
  round: '1회',
  totalPoints: 100,
  timeOptions: [20, 30, 40],
  defaultMinutes: 30,
};

export const EXAM_QUESTIONS = [
  {
    id: 'e01',
    type: 'choice',
    category: '한자의 음과 뜻 고르기',
    points: 4,
    question: '다음 한자의 음과 뜻이 바르게 연결된 것은?',
    options: ['問 - 물을 문', '安 - 없을 무', '義 - 뜻 의', '食 - 심을 식'],
    answer: 0,
    explanation: '問은 "물을 문"입니다. 安은 "편안 안", 義는 "옳을 의"(뜻 의는 意), 食은 "먹을 식"(심을 식은 植)입니다.',
  },
  {
    id: 'e02',
    type: 'choice',
    category: '한자의 음과 뜻 고르기',
    points: 4,
    question: '다음 중 한자와 음·뜻이 바르게 짝지어진 것은?',
    options: ['深 - 마음 심', '甚 - 깊을 심', '心 - 심할 심', '意 - 뜻 의', '植 - 먹을 식'],
    answer: 3,
    explanation: '意는 "뜻 의"입니다. 深은 "깊을 심", 甚은 "심할 심", 心은 "마음 심", 植은 "심을 식"입니다.',
  },
  {
    id: 'e03',
    type: 'choice',
    category: '한자어의 의미 고르기',
    points: 4,
    question: "다음 한자어 '問安'의 의미로 알맞은 것은?",
    passage: '問安',
    options: ['어려움이 없음', '안부를 물음', '일을 쉼', '오늘'],
    answer: 1,
    explanation: '問安(문안)은 물을 문 + 편안 안으로, 안부를 물음을 뜻합니다.',
  },
  {
    id: 'e04',
    type: 'choice',
    category: '한자어의 의미 고르기',
    points: 4,
    question: "다음 한자어 '食水'의 의미로 가장 알맞은 것은?",
    passage: '食水',
    options: ['나무를 심음', '먹는 물', '의로운 사람', '뜻과 생각', '마음과 힘'],
    answer: 1,
    explanation: '食水(식수)는 먹을 식 + 물 수로, 먹는 물입니다. 나무를 심음은 植樹이고, 둘 다 "식수"로 읽습니다.',
  },
  {
    id: 'e05',
    type: 'choice',
    category: '문장에서 한자어의 의미 찾기',
    points: 4,
    question: "다음 문장에 쓰인 한자어 '意思'의 의미로 알맞은 것은?",
    passage: '민수는 친구에게 자신의 意思를 분명히 말했다.',
    options: ['의로운 사람', '뜻과 생각', '안부를 물음', '참된 마음'],
    answer: 1,
    explanation: '意思(의사)는 뜻 의 + 생각 사로, 뜻과 생각입니다. 의로운 사람은 義士입니다.',
  },
  {
    id: 'e06',
    type: 'choice',
    category: '문장에서 한자어의 의미 찾기',
    points: 5,
    question: "다음 문장에 쓰인 '今日'의 독음과 의미로 알맞은 것은?",
    passage: '今日의 한문 수업은 여기까지입니다.',
    options: ['금요일 - 요일 이름', '금세 - 지금 바로', '금일 - 오늘', '작일 - 어제', '내일 - 다음 날'],
    answer: 2,
    explanation: '今日는 "금일"로 읽고 오늘을 뜻합니다. 금요일도 아니고, 지금 바로를 뜻하는 금세도 아닙니다.',
  },
  {
    id: 'e07',
    type: 'choice',
    category: '비슷한 의미의 한자어 찾기',
    points: 4,
    question: '다음 한자어와 뜻이 가장 가까운 것은?',
    passage: '無事',
    options: ['無難(무난)', '難讀(난독)', '不實(부실)', '不利(불리)'],
    answer: 0,
    explanation: '無事는 탈이 없음, 無難은 어려움이 없음으로 서로 가깝습니다.',
  },
  {
    id: 'e08',
    type: 'choice',
    category: '한자어의 의미 고르기',
    points: 4,
    question: "다음 한자어 '帝政'의 의미로 알맞은 것은?",
    passage: '帝政',
    options: ['제사와 정치가 하나가 됨', '임금이 다스리는 정치', '국민이 주인임', '표를 던짐'],
    answer: 1,
    explanation: '帝政(제정)은 임금 제 + 정사 정입니다. 제사와 정치가 하나 됨은 소리가 같은 祭政一致(제정일치)입니다.',
  },
  {
    id: 'e09',
    type: 'choice',
    category: '반대 의미의 한자어 찾기',
    points: 4,
    question: "'利益'과 뜻이 반대인 것은?",
    passage: '利益',
    options: ['不利(불리)', '有無(유무)', '滿足(만족)', '指示(지시)'],
    answer: 0,
    explanation: '利益(이익)은 이로운 점이고, 반대말은 이롭지 않음을 뜻하는 不利(불리)입니다.',
  },
  {
    id: 'e10',
    type: 'choice',
    category: '반대 의미의 한자어 찾기',
    points: 5,
    question: '다음 한자어와 뜻이 반대인 것은?',
    passage: '寒冷',
    options: ['多濕(다습)', '密林(밀림)', '溫暖(온난)', '共感(공감)', '難易(난이)'],
    answer: 2,
    explanation: '寒冷(한랭)은 춥고 차가움이고, 반대말은 따뜻함을 뜻하는 溫暖(온난)입니다.',
  },
  {
    id: 'e11',
    type: 'choice',
    category: '사자성어의 의미 찾기',
    points: 4,
    question: "'苦盡甘來'의 의미로 알맞은 것은?",
    passage: '苦盡甘來',
    options: ['난처한 일이 잇따라 생긴다.', '고생 끝에 즐거움이 온다.', '시작은 거창하나 끝이 흐지부지하다.', '마음먹은 것이 사흘을 가지 못한다.'],
    answer: 1,
    explanation: '苦盡甘來(고진감래)는 쓴 것이 다하면 단 것이 온다는 뜻으로, 고생 끝에 즐거움이 온다는 의미입니다.',
  },
  {
    id: 'e12',
    type: 'choice',
    category: '사자성어의 의미 찾기',
    points: 4,
    question: "'馬耳東風'의 의미로 알맞은 것은?",
    passage: '馬耳東風',
    options: [
      '시작은 거창하나 끝이 흐지부지하다.',
      '식견이 좁다.',
      '실력 차이가 거의 없다.',
      '남의 말을 흘려듣는다.',
      '한 가지 일로 두 가지 이익을 얻는다.',
    ],
    answer: 3,
    explanation: '馬耳東風(마이동풍)은 말 귀에 봄바람처럼 남의 말을 흘려듣는다는 뜻입니다. ①은 龍頭蛇尾, ②는 坐井觀天, ③은 莫上莫下, ⑤는 一石二鳥입니다.',
  },
  {
    id: 'e13',
    type: 'choice',
    category: '사자성어의 독음 고르기',
    points: 4,
    question: '다음 사자성어의 독음으로 알맞은 것은?',
    passage: '坐井觀天',
    options: ['좌천관정', '정좌관천', '좌정관천', '좌정천관'],
    answer: 2,
    explanation: '坐井觀天은 앉을 좌 + 우물 정 + 볼 관 + 하늘 천이므로 "좌정관천"으로 읽습니다.',
  },
  {
    id: 'e14',
    type: 'choice',
    category: '사자성어의 의미 찾기',
    points: 5,
    question: '다음 상황과 가장 어울리는 성어는?',
    passage: '두 친구가 말다툼하는 동안, 옆에서 지켜보던 제3자가 좋은 자리를 차지했다.',
    options: ['指鹿爲馬', '朝三暮四', '漁父之利', '結草報恩', '三人成虎'],
    answer: 2,
    explanation: '둘이 싸우는 사이 제3자가 이익을 얻었으므로 漁父之利(어부지리)입니다.',
  },
  {
    id: 'e15',
    type: 'choice',
    category: '한자어의 독음 고르기',
    points: 4,
    question: '다음 중 한자어의 독음이 바르지 않은 것은?',
    options: ['年少 - 연소', '利益 - 리익', '不實 - 부실', '去來 - 거래'],
    answer: 1,
    explanation: '利益은 "리익"이 아니라 "이익"입니다. 利가 단어 첫머리에서는 "이"로 읽습니다. 年少는 연소, 不實은 부실, 去來는 거래가 맞습니다.',
  },

  {
    id: 'e16',
    type: 'short',
    answerKind: 'text',
    category: '한자의 음 쓰기',
    points: 7,
    question: '다음 한자의 음(소리)을 한글로 쓰시오.',
    passage: '聽',
    answers: ['청'],
    answerText: '청',
    explanation: '聽은 "들을 청"으로, 음(소리)은 "청"입니다.',
  },
  {
    id: 'e17',
    type: 'short',
    answerKind: 'text',
    category: '한자의 뜻 쓰기',
    points: 7,
    question: '다음 한자의 뜻(훈)을 한글로 쓰시오.',
    passage: '義',
    answers: ['옳을', '옳을 의', '의로울', '옳다'],
    answerText: '옳을',
    explanation: '義는 "옳을 의"로, 뜻(훈)은 "옳을"입니다. "뜻"은 意의 훈입니다.',
  },
  {
    id: 'e18',
    type: 'short',
    answerKind: 'text',
    category: '한자어의 뜻 쓰기',
    points: 7,
    question: "다음 한자어 '問安'의 뜻을 쓰시오.",
    passage: '問安',
    answers: ['안부를 물음', '안부를 묻다', '안부를 묻는 것', '안부 인사'],
    keywords: [['안부'], ['묻', '물', '인사']],
    answerText: '안부를 물음',
    explanation: '問安(문안)은 물을 문 + 편안 안으로, 안부를 물음을 뜻합니다.',
  },
  {
    id: 'e19',
    type: 'short',
    answerKind: 'text',
    category: '사자성어의 의미 쓰기',
    points: 8,
    question: "다음 성어 '易地思之'의 의미를 쓰시오.",
    passage: '易地思之',
    answers: ['처지를 바꾸어 생각함', '입장을 바꾸어 생각함', '처지를 바꿔 생각하다'],
    keywords: [['처지', '입장'], ['바꾸'], ['생각']],
    answerText: '처지를 바꾸어 생각함',
    explanation: '易地思之(역지사지)는 처지를 바꾸어 생각한다는 뜻입니다.',
  },
  {
    id: 'e20',
    type: 'short',
    answerKind: 'hanja',
    category: '제시된 뜻에 맞는 한자 쓰기',
    points: 8,
    question: "'마이동풍'에 해당하는 한자를 쓰시오.",
    passage: '말 귀에 봄바람. 남의 말을 흘려들음',
    answers: ['馬耳東風'],
    answerText: '馬耳東風',
    explanation: '마이동풍은 馬(말 마) 耳(귀 이) 東(동녘 동) 風(바람 풍)으로 씁니다.',
  },
];

export const EXAM_QUESTION_MAP = Object.fromEntries(EXAM_QUESTIONS.map((q) => [q.id, q]));
