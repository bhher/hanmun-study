// ============================================================
// 역할: 한자 단어 학습 데이터 (중1 한문 5~12과, 두 글자 어휘)
//
// 각 단어가 가진 정보
//   - word     : 한자어
//   - reading  : 한글 독음
//   - meaning  : 전체 단어의 의미
//   - easy     : 쉬운 설명
//   - example  : 예문
//   - level    : 난이도 ('기초' | '보통' | '심화')
//   - category : 카테고리
//   - parts    : 한자별 음과 뜻 → hanjaData.js 로 자동으로 만들어 줍니다.
//
// ※ 단어에 쓰인 한자는 모두 hanjaData.js 에 들어 있어야 합니다.
// ※ 네 글자 성어와 짧은 글은 idiomData.js 에 있습니다.
// ============================================================
import { makeParts } from './hanjaData.js';

export const WORD_CATEGORIES = [
  '5과 일상 어휘',
  '6과 교과서 어휘',
  '성어 속 두 글자',
  '11·12과 짧은 글',
];

const C1 = WORD_CATEGORIES[0];
const C2 = WORD_CATEGORIES[1];
const C3 = WORD_CATEGORIES[2];
const C4 = WORD_CATEGORIES[3];

const RAW_WORDS = [
  // ===== 5과. 일상 어휘 =====
  { word: '問安', reading: '문안', meaning: '안부를 물음', easy: '물을 문 + 편안 안. 편안한지 안부를 묻는 말이에요.', example: '명절에 할머니께 문안(問安) 인사를 드렸다.', level: '기초', category: C1 },
  { word: '無難', reading: '무난', meaning: '어려움이 없음', easy: '없을 무 + 어려울 난. 큰 어려움 없이 괜찮다는 뜻이에요.', example: '처음 해본 발표였지만 무난(無難)하게 마쳤다.', level: '기초', category: C1 },
  { word: '今日', reading: '금일', meaning: '오늘', easy: '이제 금 + 날 일. 오늘이에요. 금요일도 아니고, 지금 바로를 뜻하는 우리말 "금세"와도 달라요.', example: '금일(今日) 한문 시간은 성어를 배웁니다.', level: '기초', category: C1 },
  { word: '休業', reading: '휴업', meaning: '일을 쉼', easy: '쉴 휴 + 업 업. 하던 일을 잠시 쉰다는 뜻이에요.', example: '태풍 때문에 시장 가게들이 휴업(休業)했다.', level: '기초', category: C1 },
  { word: '植樹', reading: '식수', meaning: '나무를 심음', easy: '심을 식 + 나무 수. 食水(먹는 물)와 소리가 같은 동음이의어예요.', example: '식목일에 학교 뒤뜰에서 식수(植樹)를 했다.', level: '심화', category: C1 },
  { word: '食水', reading: '식수', meaning: '먹는 물', easy: '먹을 식 + 물 수. 植樹(나무를 심음)와 소리가 같아요. 한자를 봐야 구분할 수 있어요.', example: '등산 전에 식수(食水)를 충분히 챙겼다.', level: '심화', category: C1 },
  { word: '義士', reading: '의사', meaning: '의로운 사람', easy: '옳을 의 + 선비 사. 意思(뜻과 생각)와 소리가 같은 동음이의어예요.', example: '나라를 위해 싸운 의사(義士)의 이야기를 읽었다.', level: '심화', category: C1 },
  { word: '意思', reading: '의사', meaning: '뜻과 생각', easy: '뜻 의 + 생각 사. 義士(의로운 사람)와 소리가 같아요.', example: '나는 내 의사(意思)를 친구에게 분명히 말했다.', level: '심화', category: C1 },
  { word: '心血', reading: '심혈', meaning: '마음과 힘', easy: '마음 심 + 피 혈. 마음과 피를 쏟을 만큼 힘을 다한다는 뜻이에요.', example: '그 그림에는 작가의 심혈(心血)이 담겨 있다.', level: '보통', category: C1 },
  { word: '甚深', reading: '심심', meaning: '매우 깊음', easy: '심할 심 + 깊을 심. 매우 깊다는 뜻이에요. 지루하다는 우리말 "심심하다"와는 달라요.', example: '그 우물의 甚深함을 보고 모두 놀랐다.', level: '심화', category: C1 },
  { word: '眞心', reading: '진심', meaning: '참된 마음', easy: '참 진 + 마음 심. 거짓 없는 참된 마음이에요.', example: '사과는 진심(眞心)이 담겨야 한다.', level: '기초', category: C1 },

  // ===== 6과. 교과서 어휘 =====
  { word: '民主', reading: '민주', meaning: '국민이 주인임', easy: '백성 민 + 주인 주. 나라의 주인이 국민이라는 뜻이에요.', example: '민주(民主) 사회에서는 투표로 의견을 모은다.', level: '기초', category: C2 },
  { word: '投票', reading: '투표', meaning: '표를 던짐', easy: '던질 투 + 표 표. 표를 던져 뜻을 나타내는 일이에요.', example: '학급 반장 투표(投票)에 참여했다.', level: '보통', category: C2 },
  { word: '話者', reading: '화자', meaning: '말하는 사람', easy: '말씀 화 + 놈 자. 말을 하는 쪽을 가리켜요. 짝말은 聽者예요.', example: '대화에서는 화자(話者)와 청자가 역할을 바꿔 가며 말한다.', level: '보통', category: C2 },
  { word: '聽者', reading: '청자', meaning: '듣는 사람', easy: '들을 청 + 놈 자. 말을 듣는 쪽이에요.', example: '청자(聽者)가 고개만 끄덕여도 이야기가 잘 이어진다.', level: '심화', category: C2 },
  { word: '共感', reading: '공감', meaning: '함께 느낌', easy: '함께 공 + 느낄 감. 같은 느낌을 나눈다는 뜻이에요.', example: '친구의 이야기에 깊이 공감(共感)했다.', level: '보통', category: C2 },
  { word: '寒冷', reading: '한랭', meaning: '춥고 차가움', easy: '찰 한 + 찰 랭. 춥고 차갑다는 뜻이에요. 반대말은 溫暖이에요.', example: '시베리아의 기후는 寒冷하기로 유명하다.', level: '심화', category: C2 },
  { word: '溫暖', reading: '온난', meaning: '따뜻함', easy: '따뜻할 온 + 따뜻할 난. 포근하고 따뜻하다는 뜻이에요.', example: '온난(溫暖)한 봄바람이 창으로 들어왔다.', level: '심화', category: C2 },
  { word: '多濕', reading: '다습', meaning: '습기가 많음', easy: '많을 다 + 젖을 습. 공기 중에 습기가 많다는 뜻이에요.', example: '장마철은 기온이 높고 多濕하다.', level: '보통', category: C2 },
  { word: '密林', reading: '밀림', meaning: '빽빽한 숲', easy: '빽빽할 밀 + 수풀 림. 나무가 촘촘한 숲이에요.', example: '밀림(密林) 속은 낮에도 어두웠다.', level: '보통', category: C2 },
  { word: '帝政', reading: '제정', meaning: '임금이 다스리는 정치', easy: '임금 제 + 정사 정. 황제나 임금이 나라를 다스리는 정치예요. 祭政一致(제정일치)와 소리가 같아요.', example: '帝政 시대에는 임금의 말이 곧 법이었습니다.', level: '심화', category: C2 },
  { word: '打者', reading: '타자', meaning: '공을 치는 사람', easy: '칠 타 + 놈 자. 야구처럼 공을 치는 사람을 말해요.', example: '타자(打者)가 배트를 힘껏 휘둘렀다.', level: '보통', category: C2 },
  { word: '有無', reading: '유무', meaning: '있음과 없음', easy: '있을 유 + 없을 무. 있는지 없는지를 아울러 이르는 말이에요.', example: '준비물 유무(有無)를 먼저 확인하세요.', level: '기초', category: C2 },
  { word: '年少', reading: '연소', meaning: '나이가 젊음', easy: '해 년 + 적을 소. 年이 단어 첫머리라 "연"으로 읽고, 少는 여기서 젊다는 뜻이에요.', example: '年少할 때부터 책을 가까이했다.', level: '보통', category: C2 },
  { word: '讀書', reading: '독서', meaning: '책을 읽음', easy: '읽을 독 + 글 서. 글을 읽는 일이에요.', example: '주말 아침에는 독서(讀書)를 한다.', level: '심화', category: C2 },
  { word: '難讀', reading: '난독', meaning: '읽기 어려움', easy: '어려울 난 + 읽을 독. 글이 어려워 읽기 힘들다는 뜻이에요.', example: '한자 원문은 처음에는 難讀하게 느껴진다.', level: '심화', category: C2 },

  // ===== 7~9과 성어 옆에 나오는 두 글자 =====
  { word: '中天', reading: '중천', meaning: '하늘 한가운데', easy: '가운데 중 + 하늘 천. 해가 높이 뜬 하늘 가운데를 말해요.', example: '해가 중천(中天)에 뜨자 그림자가 짧아졌다.', level: '기초', category: C3 },
  { word: '中上', reading: '중상', meaning: '가운데보다 조금 위', easy: '가운데 중 + 윗 상. 중간보다 한 단계 위예요.', example: '이번 실력 평가는 중상(中上) 정도였다.', level: '기초', category: C3 },
  { word: '難易', reading: '난이', meaning: '어려움과 쉬움', easy: '어려울 난 + 쉬울 이. 易는 易地思之에서는 "바꿀 역"이지만, 여기서는 "쉬울 이"라 난이예요.', example: '문제의 難易에 따라 시간을 나누어 풀었다.', level: '심화', category: C3 },
  { word: '天地', reading: '천지', meaning: '하늘과 땅', easy: '하늘 천 + 땅 지. 온 세상을 가리키기도 해요.', example: '천지(天地)가 하얗게 눈으로 덮였다.', level: '기초', category: C3 },
  { word: '朝夕', reading: '조석', meaning: '아침과 저녁', easy: '아침 조 + 저녁 석. 아침저녁, 또는 아주 가까운 시간을 말해요.', example: '조석(朝夕)으로 화분에 물을 준다.', level: '보통', category: C3 },
  { word: '朝食', reading: '조식', meaning: '아침밥', easy: '아침 조 + 먹을 식. 아침에 먹는 밥이에요. 朝三暮四의 朝와 같은 글자예요.', example: '여행 첫날 조식(朝食)으로 죽을 먹었다.', level: '보통', category: C3 },
  { word: '指示', reading: '지시', meaning: '가리켜 보임', easy: '가리킬 지 + 보일 시. 방향을 가리키거나, 어떻게 하라고 알리는 말이에요.', example: '선생님의 지시(指示)에 따라 자리를 옮겼다.', level: '보통', category: C3 },
  { word: '指目', reading: '지목', meaning: '가리켜 주목함', easy: '가리킬 지 + 눈 목. 손가락으로 가리켜 눈을 고정한다는 뜻이에요.', example: '모두가 그 선수를 우승 후보로 지목(指目)했다.', level: '보통', category: C3 },
  { word: '滿足', reading: '만족', meaning: '마음에 가득 차 흐뭇함', easy: '찰 만 + 발 족. 여기서 足은 "족하다"예요. 바라는 만큼 차서 흐뭇한 상태예요.', example: '결과보다 과정에 만족(滿足)하기로 했다.', level: '심화', category: C3 },
  { word: '手足', reading: '수족', meaning: '손과 발', easy: '손 수 + 발 족. 손과 발을 아울러 이르는 말이에요.', example: '너무 떨려서 手足을 어찌할 바를 몰랐다.', level: '기초', category: C3 },
  { word: '利益', reading: '이익', meaning: '이로운 점', easy: '이로울 리 + 더할 익. 利가 단어 첫머리라 "이"로 읽어 이익이에요. "리익"이 아니에요.', example: '둘 다 도움이 되니 서로에게 이익(利益)이다.', level: '보통', category: C3 },
  { word: '不利', reading: '불리', meaning: '이롭지 않음', easy: '아닐 불 + 이로울 리. 利益의 반대말이에요. 불리로 읽어요.', example: '비 오는 날은 야외 경기에 不利하다.', level: '기초', category: C3 },

  // ===== 11·12과. 짧은 글에 딸린 두 글자 =====
  { word: '長短', reading: '장단', meaning: '긴 것과 짧은 것', easy: '길 장 + 짧을 단. 길이의 길고 짧음, 또는 장점과 단점을 말해요.', example: '사람마다 長短이 있으니 서로의 좋은 점을 보자.', level: '기초', category: C4 },
  { word: '去來', reading: '거래', meaning: '가고 옴', easy: '갈 거 + 올 래. 가고 오는 것이에요. 來言美의 來는 첫머리라 "내"로 읽어요.', example: '말의 去來에도 예의가 필요하다.', level: '기초', category: C4 },
  { word: '不實', reading: '부실', meaning: '실속이 없음', easy: '아닐 불 + 열매 실. "불실"이 아니라 "부실"로 읽어요. 알맹이가 없다는 뜻이에요.', example: '대충 한 숙제는 내용이 不實했다.', level: '심화', category: C4 },
  { word: '無事', reading: '무사', meaning: '일이 없음', easy: '없을 무 + 일 사. 탈이 없고 평온하다는 뜻이에요. 無事太平의 앞 두 글자예요.', example: '소풍을 無事히 마치고 돌아왔다.', level: '기초', category: C4 },
  { word: '成長', reading: '성장', meaning: '자라서 이루어짐', easy: '이룰 성 + 길 장. 여기서 長은 "자라다"예요. 不長一智의 長과 같은 뜻이에요.', example: '일 년 사이 키가 크게 성장(成長)했다.', level: '보통', category: C4 },
];

// id 와 한자별 음·뜻(parts) 붙이기
export const WORD_LIST = RAW_WORDS.map((item, index) => ({
  id: `w${String(index + 1).padStart(3, '0')}`,
  ...item,
  parts: makeParts(item.word),
}));
