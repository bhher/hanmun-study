// ============================================================
// 역할: 한자 학습 데이터 (중1 한문 5~12과 시험 범위)
//
// 각 한자가 가진 정보
//   - hanja    : 한자                      (예: '問')
//   - sound    : 음 (소리)                 (예: '문')
//   - meaning  : 뜻 (훈)                   (예: '물을')   → 화면에는 "물을 문" 처럼 뜻 + 음으로 보여 줍니다.
//   - strokes  : 획수
//   - radical  : 부수
//   - level    : 난이도 ('기초' | '보통' | '심화')
//   - examples : 예시 단어
//   - desc     : 간단한 설명
//
// ※ id 는 아래 RAW_HANJA 순서대로 자동으로 붙습니다. (h001, h002 ...)
// ※ 5~12과에 나오는 글자만 모았습니다. 같은 글자가 여러 과에 나와도 한 번만 넣습니다.
// ============================================================

export const HANJA_LEVELS = ['기초', '보통', '심화'];

const RAW_HANJA = [
  // ----- 5과. 일상 어휘 -----
  { hanja: '問', sound: '문', meaning: '물을', strokes: 11, radical: '口(입 구)', level: '보통', examples: ['問安(문안)'], desc: '묻는다는 뜻이에요. 問安은 안부를 묻는 말입니다.' },
  { hanja: '安', sound: '안', meaning: '편안', strokes: 6, radical: '宀(갓머리)', level: '기초', examples: ['問安(문안)'], desc: '편안하다는 뜻이에요. 問安의 安이에요.' },
  { hanja: '無', sound: '무', meaning: '없을', strokes: 12, radical: '火(불 화)', level: '심화', examples: ['無難(무난)', '無事(무사)'], desc: '없다는 뜻이에요. 有의 반대말이에요.' },
  { hanja: '難', sound: '난', meaning: '어려울', strokes: 19, radical: '隹(새 추)', level: '심화', examples: ['無難(무난)', '難易(난이)'], desc: '어렵다는 뜻이에요. 無難은 어려움이 없음, 難讀은 읽기 어려움이에요.' },
  { hanja: '今', sound: '금', meaning: '이제', strokes: 4, radical: '人(사람 인)', level: '기초', examples: ['今日(금일)'], desc: '지금, 오늘을 뜻해요. 今日는 금일이고 금요일이 아니에요.' },
  { hanja: '日', sound: '일', meaning: '날', strokes: 4, radical: '日(날 일)', level: '기초', examples: ['今日(금일)', '作心三日(작심삼일)'], desc: '해, 하루를 뜻해요.' },
  { hanja: '休', sound: '휴', meaning: '쉴', strokes: 6, radical: '人(사람 인)', level: '기초', examples: ['休業(휴업)'], desc: '쉰다는 뜻이에요. 休業은 일을 쉼이에요.' },
  { hanja: '業', sound: '업', meaning: '업', strokes: 13, radical: '木(나무 목)', level: '심화', examples: ['休業(휴업)'], desc: '일, 직업을 뜻해요. 休業의 業이에요.' },
  { hanja: '植', sound: '식', meaning: '심을', strokes: 12, radical: '木(나무 목)', level: '심화', examples: ['植樹(식수)'], desc: '심는다는 뜻이에요. 植樹(나무를 심음)와 食水(먹는 물)는 소리가 같아요.' },
  { hanja: '樹', sound: '수', meaning: '나무', strokes: 16, radical: '木(나무 목)', level: '심화', examples: ['植樹(식수)'], desc: '나무를 뜻해요. 水(물 수), 手(손 수)와 소리가 같아요.' },
  { hanja: '食', sound: '식', meaning: '먹을', strokes: 9, radical: '食(밥 식)', level: '보통', examples: ['食水(식수)', '朝食(조식)'], desc: '먹다, 밥을 뜻해요. 植(심을 식)과 소리가 같아요.' },
  { hanja: '水', sound: '수', meaning: '물', strokes: 4, radical: '水(물 수)', level: '기초', examples: ['食水(식수)', '背水陣(배수진)'], desc: '물을 뜻해요.' },
  { hanja: '義', sound: '의', meaning: '옳을', strokes: 13, radical: '羊(양 양)', level: '심화', examples: ['義士(의사)'], desc: '옳고 의롭다는 뜻이에요. 意(뜻 의)와 소리가 같아요.' },
  { hanja: '士', sound: '사', meaning: '선비', strokes: 3, radical: '士(선비 사)', level: '기초', examples: ['義士(의사)'], desc: '선비, 사람을 뜻해요. 義士는 의로운 사람이에요.' },
  { hanja: '意', sound: '의', meaning: '뜻', strokes: 13, radical: '心(마음 심)', level: '심화', examples: ['意思(의사)'], desc: '마음속 뜻을 말해요. 意思는 뜻과 생각이고, 義士는 의로운 사람이에요.' },
  { hanja: '心', sound: '심', meaning: '마음', strokes: 4, radical: '心(마음 심)', level: '기초', examples: ['心血(심혈)', '眞心(진심)'], desc: '마음이에요. 甚(심할 심), 深(깊을 심)과 소리가 같아요.' },
  { hanja: '血', sound: '혈', meaning: '피', strokes: 6, radical: '血(피 혈)', level: '기초', examples: ['心血(심혈)'], desc: '피예요. 心血은 마음과 피, 곧 마음과 힘을 뜻해요.' },
  { hanja: '甚', sound: '심', meaning: '심할', strokes: 9, radical: '甘(달 감)', level: '보통', examples: ['甚深(심심)'], desc: '매우, 심하다는 뜻이에요. 甚深은 매우 깊음이고, 지루한 심심과는 달라요.' },
  { hanja: '深', sound: '심', meaning: '깊을', strokes: 11, radical: '水(물 수)', level: '보통', examples: ['甚深(심심)'], desc: '깊다는 뜻이에요. 心(마음 심), 甚(심할 심)과 구분하세요.' },
  { hanja: '眞', sound: '진', meaning: '참', strokes: 10, radical: '目(눈 목)', level: '보통', examples: ['眞心(진심)'], desc: '참되다는 뜻이에요. 眞心은 참된 마음이에요.' },

  // ----- 6과. 교과서 어휘 -----
  { hanja: '民', sound: '민', meaning: '백성', strokes: 5, radical: '氏(성씨 씨)', level: '기초', examples: ['民主(민주)'], desc: '백성, 국민을 뜻해요. 民主는 국민이 주인임이에요.' },
  { hanja: '主', sound: '주', meaning: '주인', strokes: 5, radical: '丶(점 주)', level: '기초', examples: ['民主(민주)'], desc: '주인을 뜻해요.' },
  { hanja: '投', sound: '투', meaning: '던질', strokes: 7, radical: '手(손 수)', level: '보통', examples: ['投票(투표)'], desc: '던진다는 뜻이에요. 投票는 표를 던짐이에요.' },
  { hanja: '票', sound: '표', meaning: '표', strokes: 11, radical: '示(보일 시)', level: '보통', examples: ['投票(투표)'], desc: '쪽지, 표를 뜻해요.' },
  { hanja: '話', sound: '화', meaning: '말씀', strokes: 13, radical: '言(말씀 언)', level: '심화', examples: ['話者(화자)'], desc: '말을 뜻해요. 話者는 말하는 사람이에요.' },
  { hanja: '者', sound: '자', meaning: '놈', strokes: 8, radical: '老(늙을 로)', level: '보통', examples: ['話者(화자)', '聽者(청자)'], desc: '사람을 가리켜요. 話者·聽者·打者·有志者에 써요.' },
  { hanja: '聽', sound: '청', meaning: '들을', strokes: 22, radical: '耳(귀 이)', level: '심화', examples: ['聽者(청자)'], desc: '듣는다는 뜻이에요. 획수가 많아 쓰기 어려운 글자예요.' },
  { hanja: '共', sound: '공', meaning: '함께', strokes: 6, radical: '八(여덟 팔)', level: '기초', examples: ['共感(공감)'], desc: '함께라는 뜻이에요. 共感은 함께 느낌이에요.' },
  { hanja: '感', sound: '감', meaning: '느낄', strokes: 13, radical: '心(마음 심)', level: '심화', examples: ['共感(공감)'], desc: '느낀다는 뜻이에요.' },
  { hanja: '寒', sound: '한', meaning: '찰', strokes: 12, radical: '宀(갓머리)', level: '심화', examples: ['寒冷(한랭)'], desc: '춥다는 뜻이에요. 冷(찰 랭)과 뜻이 가깝고 소리가 달라요.' },
  { hanja: '冷', sound: '랭', meaning: '찰', strokes: 7, radical: '冫(이수변)', level: '보통', examples: ['寒冷(한랭)'], desc: '차갑다는 뜻이에요. 寒冷은 춥고 차가움, 반대는 溫暖이에요.' },
  { hanja: '溫', sound: '온', meaning: '따뜻할', strokes: 13, radical: '水(물 수)', level: '심화', examples: ['溫暖(온난)'], desc: '따뜻하다는 뜻이에요.' },
  { hanja: '暖', sound: '난', meaning: '따뜻할', strokes: 13, radical: '日(날 일)', level: '심화', examples: ['溫暖(온난)'], desc: '따뜻하다는 뜻이에요. 溫과 함께 溫暖을 이뤄요.' },
  { hanja: '多', sound: '다', meaning: '많을', strokes: 6, radical: '夕(저녁 석)', level: '기초', examples: ['多濕(다습)', '多多益善(다다익선)'], desc: '많다는 뜻이에요.' },
  { hanja: '濕', sound: '습', meaning: '젖을', strokes: 17, radical: '水(물 수)', level: '심화', examples: ['多濕(다습)'], desc: '습기가 있다, 젖는다는 뜻이에요. 多濕은 습기가 많음이에요.' },
  { hanja: '密', sound: '밀', meaning: '빽빽할', strokes: 11, radical: '宀(갓머리)', level: '보통', examples: ['密林(밀림)'], desc: '촘촘하고 빽빽하다는 뜻이에요.' },
  { hanja: '林', sound: '림', meaning: '수풀', strokes: 8, radical: '木(나무 목)', level: '보통', examples: ['密林(밀림)'], desc: '숲을 뜻해요. 密林은 밀림이에요. 단어 첫머리에서는 "임"으로 읽어요.' },
  { hanja: '帝', sound: '제', meaning: '임금', strokes: 9, radical: '巾(수건 건)', level: '보통', examples: ['帝政(제정)'], desc: '임금, 황제를 뜻해요. 帝政은 임금이 다스리는 정치예요.' },
  { hanja: '政', sound: '정', meaning: '정사', strokes: 9, radical: '攴(칠 복)', level: '보통', examples: ['帝政(제정)', '祭政一致(제정일치)'], desc: '정치, 나랏일을 뜻해요. 帝政과 祭政一致는 소리가 같아요.' },
  { hanja: '祭', sound: '제', meaning: '제사', strokes: 11, radical: '示(보일 시)', level: '보통', examples: ['祭政一致(제정일치)'], desc: '제사를 뜻해요. 帝(임금 제)와 소리가 같아요.' },
  { hanja: '致', sound: '치', meaning: '이를', strokes: 10, radical: '至(이를 지)', level: '보통', examples: ['祭政一致(제정일치)'], desc: '이르게 한다는 뜻이에요. 一致는 하나로 모아 이름이에요.' },
  { hanja: '打', sound: '타', meaning: '칠', strokes: 5, radical: '手(손 수)', level: '기초', examples: ['打者(타자)'], desc: '친다는 뜻이에요. 打者는 공을 치는 사람이에요.' },
  { hanja: '有', sound: '유', meaning: '있을', strokes: 6, radical: '月(달 월)', level: '기초', examples: ['有無(유무)', '鷄卵有骨(계란유골)'], desc: '있다는 뜻이에요. 無의 반대말이에요.' },
  { hanja: '年', sound: '년', meaning: '해', strokes: 6, radical: '干(방패 간)', level: '기초', examples: ['年少(연소)'], desc: '해를 뜻해요. 단어 첫머리에서는 "연"으로 읽어요. 年少는 연소예요.' },
  { hanja: '少', sound: '소', meaning: '적을', strokes: 4, radical: '小(작을 소)', level: '기초', examples: ['年少(연소)'], desc: '적다, 젊다는 뜻이에요. 年少는 나이가 젊음이에요.' },
  { hanja: '讀', sound: '독', meaning: '읽을', strokes: 22, radical: '言(말씀 언)', level: '심화', examples: ['讀書(독서)', '難讀(난독)'], desc: '읽는다는 뜻이에요. 牛耳讀經에도 써요.' },
  { hanja: '書', sound: '서', meaning: '글', strokes: 10, radical: '曰(가로 왈)', level: '보통', examples: ['讀書(독서)'], desc: '글, 책을 뜻해요. 讀書는 책을 읽음이에요.' },

  // ----- 7과. 언어생활 속 성어 ① -----
  { hanja: '十', sound: '십', meaning: '열', strokes: 2, radical: '十(열 십)', level: '기초', examples: ['十中八九(십중팔구)'], desc: '숫자 10이에요.' },
  { hanja: '中', sound: '중', meaning: '가운데', strokes: 4, radical: '丨(뚫을 곤)', level: '기초', examples: ['十中八九(십중팔구)', '中天(중천)'], desc: '가운데를 뜻해요. 中上은 중간보다 조금 위예요.' },
  { hanja: '八', sound: '팔', meaning: '여덟', strokes: 2, radical: '八(여덟 팔)', level: '기초', examples: ['十中八九(십중팔구)'], desc: '숫자 8이에요.' },
  { hanja: '九', sound: '구', meaning: '아홉', strokes: 2, radical: '乙(새 을)', level: '기초', examples: ['十中八九(십중팔구)'], desc: '숫자 9예요.' },
  { hanja: '馬', sound: '마', meaning: '말', strokes: 10, radical: '馬(말 마)', level: '보통', examples: ['馬耳東風(마이동풍)', '指鹿爲馬(지록위마)'], desc: '말을 뜻해요.' },
  { hanja: '耳', sound: '이', meaning: '귀', strokes: 6, radical: '耳(귀 이)', level: '기초', examples: ['馬耳東風(마이동풍)', '牛耳讀經(우이독경)'], desc: '귀를 뜻해요.' },
  { hanja: '東', sound: '동', meaning: '동녘', strokes: 8, radical: '木(나무 목)', level: '보통', examples: ['馬耳東風(마이동풍)'], desc: '동쪽을 뜻해요. 東風은 봄바람을 가리키기도 해요.' },
  { hanja: '風', sound: '풍', meaning: '바람', strokes: 9, radical: '風(바람 풍)', level: '보통', examples: ['馬耳東風(마이동풍)', '風前燈火(풍전등화)'], desc: '바람을 뜻해요.' },
  { hanja: '莫', sound: '막', meaning: '없을', strokes: 10, radical: '艸(풀 초)', level: '보통', examples: ['莫上莫下(막상막하)'], desc: '없다는 뜻이에요. 莫上莫下는 위도 아래도 없음이에요.' },
  { hanja: '上', sound: '상', meaning: '윗', strokes: 3, radical: '一(한 일)', level: '기초', examples: ['莫上莫下(막상막하)', '雪上加霜(설상가상)'], desc: '위를 뜻해요. 中上, 天上天下에도 써요.' },
  { hanja: '下', sound: '하', meaning: '아래', strokes: 3, radical: '一(한 일)', level: '기초', examples: ['莫上莫下(막상막하)', '天下無無一能之人'], desc: '아래를 뜻해요. 天下는 하늘 아래, 곧 세상이에요.' },
  { hanja: '坐', sound: '좌', meaning: '앉을', strokes: 7, radical: '土(흙 토)', level: '보통', examples: ['坐井觀天(좌정관천)'], desc: '앉는다는 뜻이에요.' },
  { hanja: '井', sound: '정', meaning: '우물', strokes: 4, radical: '二(두 이)', level: '기초', examples: ['坐井觀天(좌정관천)'], desc: '우물을 뜻해요. 政(정사 정)과 소리가 같아요.' },
  { hanja: '觀', sound: '관', meaning: '볼', strokes: 25, radical: '見(볼 견)', level: '심화', examples: ['坐井觀天(좌정관천)'], desc: '본다는 뜻이에요. 획수가 매우 많은 글자예요.' },
  { hanja: '天', sound: '천', meaning: '하늘', strokes: 4, radical: '大(큰 대)', level: '기초', examples: ['天地(천지)', '坐井觀天(좌정관천)'], desc: '하늘이에요. 千(일천 천)과 소리가 같아요.' },
  { hanja: '一', sound: '일', meaning: '한', strokes: 1, radical: '一(한 일)', level: '기초', examples: ['一石二鳥(일석이조)', '祭政一致(제정일치)'], desc: '숫자 1이에요. 日(날 일)과 소리가 같아요.' },
  { hanja: '石', sound: '석', meaning: '돌', strokes: 5, radical: '石(돌 석)', level: '기초', examples: ['一石二鳥(일석이조)'], desc: '돌이에요. 夕(저녁 석)과 소리가 같아요.' },
  { hanja: '二', sound: '이', meaning: '두', strokes: 2, radical: '二(두 이)', level: '기초', examples: ['一石二鳥(일석이조)'], desc: '숫자 2예요. 耳(귀 이), 移(옮길 이)와 소리가 같아요.' },
  { hanja: '鳥', sound: '조', meaning: '새', strokes: 11, radical: '鳥(새 조)', level: '보통', examples: ['一石二鳥(일석이조)'], desc: '새예요. 朝(아침 조)와 소리가 같아요.' },

  // ----- 8과. 언어생활 속 성어 ② -----
  { hanja: '龍', sound: '용', meaning: '용', strokes: 16, radical: '龍(용 용)', level: '심화', examples: ['龍頭蛇尾(용두사미)'], desc: '용을 뜻해요. 龍頭는 용의 머리, 곧 거창한 시작이에요.' },
  { hanja: '頭', sound: '두', meaning: '머리', strokes: 16, radical: '頁(머리 혈)', level: '심화', examples: ['龍頭蛇尾(용두사미)'], desc: '머리를 뜻해요.' },
  { hanja: '蛇', sound: '사', meaning: '뱀', strokes: 11, radical: '虫(벌레 충)', level: '보통', examples: ['龍頭蛇尾(용두사미)', '蛇足(사족)'], desc: '뱀을 뜻해요. 蛇足은 뱀의 발, 곧 쓸데없는 군짓이에요.' },
  { hanja: '尾', sound: '미', meaning: '꼬리', strokes: 7, radical: '尸(주검 시)', level: '보통', examples: ['龍頭蛇尾(용두사미)'], desc: '꼬리를 뜻해요. 美(아름다울 미)와 소리가 같아요.' },
  { hanja: '易', sound: '역', meaning: '바꿀', strokes: 8, radical: '日(날 일)', level: '보통', examples: ['易地思之(역지사지)', '難易(난이)'], desc: '바꾼다는 뜻으로 "역"이에요. 難易에서는 쉬울 "이"로 읽어 난이예요.' },
  { hanja: '地', sound: '지', meaning: '땅', strokes: 6, radical: '土(흙 토)', level: '기초', examples: ['天地(천지)', '易地思之(역지사지)'], desc: '땅, 처지를 뜻해요.' },
  { hanja: '思', sound: '사', meaning: '생각', strokes: 9, radical: '心(마음 심)', level: '보통', examples: ['意思(의사)', '易地思之(역지사지)'], desc: '생각한다는 뜻이에요.' },
  { hanja: '之', sound: '지', meaning: '갈', strokes: 3, radical: '丿(삐침 별)', level: '기초', examples: ['易地思之(역지사지)', '漁父之利(어부지리)'], desc: '간다는 훈이 있지만, 문장에서는 어조사로 많이 써요. 읽기는 "지"예요.' },
  { hanja: '苦', sound: '고', meaning: '쓸', strokes: 8, radical: '艸(풀 초)', level: '보통', examples: ['苦盡甘來(고진감래)'], desc: '쓰다, 고생이라는 뜻이에요. 故(옛 고)와 소리가 같아요.' },
  { hanja: '盡', sound: '진', meaning: '다할', strokes: 14, radical: '皿(그릇 명)', level: '심화', examples: ['苦盡甘來(고진감래)'], desc: '다한다는 뜻이에요. 眞(참 진), 陣(진칠 진)과 소리가 같아요.' },
  { hanja: '甘', sound: '감', meaning: '달', strokes: 5, radical: '甘(달 감)', level: '기초', examples: ['苦盡甘來(고진감래)'], desc: '달다는 뜻이에요. 感(느낄 감)과 소리가 같아요.' },
  { hanja: '來', sound: '래', meaning: '올', strokes: 8, radical: '人(사람 인)', level: '보통', examples: ['苦盡甘來(고진감래)', '去來(거래)'], desc: '온다는 뜻이에요. 단어 첫머리에서는 "내"로 읽어요. 來言美는 내언미예요.' },
  { hanja: '雪', sound: '설', meaning: '눈', strokes: 11, radical: '雨(비 우)', level: '보통', examples: ['雪上加霜(설상가상)', '螢雪之功(형설지공)'], desc: '눈을 뜻해요. 說(말씀 설)과 소리가 같아요.' },
  { hanja: '加', sound: '가', meaning: '더할', strokes: 5, radical: '力(힘 력)', level: '기초', examples: ['雪上加霜(설상가상)'], desc: '더한다는 뜻이에요.' },
  { hanja: '霜', sound: '상', meaning: '서리', strokes: 17, radical: '雨(비 우)', level: '심화', examples: ['雪上加霜(설상가상)'], desc: '서리예요. 上(윗 상), 相(서로 상)과 소리가 같아요.' },
  { hanja: '前', sound: '전', meaning: '앞', strokes: 9, radical: '刀(칼 도)', level: '보통', examples: ['風前燈火(풍전등화)'], desc: '앞을 뜻해요.' },
  { hanja: '燈', sound: '등', meaning: '등잔', strokes: 16, radical: '火(불 화)', level: '심화', examples: ['風前燈火(풍전등화)'], desc: '등불, 등잔을 뜻해요.' },
  { hanja: '火', sound: '화', meaning: '불', strokes: 4, radical: '火(불 화)', level: '기초', examples: ['風前燈火(풍전등화)'], desc: '불이에요. 話(말씀 화)와 소리가 같아요.' },
  { hanja: '牛', sound: '우', meaning: '소', strokes: 4, radical: '牛(소 우)', level: '기초', examples: ['牛耳讀經(우이독경)'], desc: '소예요. 愚(어리석을 우)와 소리가 같아요.' },
  { hanja: '經', sound: '경', meaning: '지날', strokes: 13, radical: '糸(실 사)', level: '심화', examples: ['牛耳讀經(우이독경)', '不經一事(불경일사)'], desc: '겪어 지나간다는 뜻이에요. 牛耳讀經의 經은 경서(글)를 뜻해요.' },
  { hanja: '作', sound: '작', meaning: '지을', strokes: 7, radical: '人(사람 인)', level: '보통', examples: ['作心三日(작심삼일)'], desc: '만든다는 뜻이에요. 作心은 마음을 먹음이에요.' },

  // ----- 9과. 이야기 성어 ① -----
  { hanja: '足', sound: '족', meaning: '발', strokes: 7, radical: '足(발 족)', level: '보통', examples: ['蛇足(사족)', '手足(수족)'], desc: '발이에요. 滿足에서는 "족하다", 蛇足에서는 쓸데없이 더한 발이에요.' },
  { hanja: '指', sound: '지', meaning: '가리킬', strokes: 9, radical: '手(손 수)', level: '보통', examples: ['指鹿爲馬(지록위마)', '指示(지시)'], desc: '손가락으로 가리킨다는 뜻이에요.' },
  { hanja: '鹿', sound: '록', meaning: '사슴', strokes: 11, radical: '鹿(사슴 록)', level: '보통', examples: ['指鹿爲馬(지록위마)'], desc: '사슴이에요.' },
  { hanja: '爲', sound: '위', meaning: '할', strokes: 12, radical: '爪(손톱 조)', level: '심화', examples: ['指鹿爲馬(지록위마)'], desc: '하다, ~로 삼는다는 뜻이에요. 指鹿爲馬는 사슴을 말이라 함이에요.' },
  { hanja: '漁', sound: '어', meaning: '고기잡을', strokes: 14, radical: '水(물 수)', level: '심화', examples: ['漁父之利(어부지리)'], desc: '고기를 잡는다는 뜻이에요. 語(말씀 어), 於(어조사 어)와 소리가 같아요.' },
  { hanja: '父', sound: '부', meaning: '아버지', strokes: 4, radical: '父(아비 부)', level: '기초', examples: ['漁父之利(어부지리)'], desc: '아버지, 남자를 뜻해요. 漁父는 고기를 잡는 사람, 어부예요.' },
  { hanja: '利', sound: '리', meaning: '이로울', strokes: 7, radical: '刀(칼 도)', level: '보통', examples: ['利益(이익)', '漁父之利(어부지리)'], desc: '이롭다는 뜻이에요. 단어 첫머리에서는 "이"로 읽어요. 利益은 이익, 不利는 불리예요.' },
  { hanja: '朝', sound: '조', meaning: '아침', strokes: 12, radical: '月(달 월)', level: '심화', examples: ['朝三暮四(조삼모사)', '朝食(조식)'], desc: '아침을 뜻해요. 鳥(새 조)와 소리가 같아요.' },
  { hanja: '三', sound: '삼', meaning: '석', strokes: 3, radical: '一(한 일)', level: '기초', examples: ['朝三暮四(조삼모사)', '三人成虎(삼인성호)'], desc: '숫자 3이에요.' },
  { hanja: '暮', sound: '모', meaning: '저물', strokes: 14, radical: '日(날 일)', level: '심화', examples: ['朝三暮四(조삼모사)'], desc: '저물다, 저녁을 뜻해요.' },
  { hanja: '四', sound: '사', meaning: '넉', strokes: 5, radical: '囗(에운담)', level: '기초', examples: ['朝三暮四(조삼모사)'], desc: '숫자 4예요.' },
  { hanja: '故', sound: '고', meaning: '옛', strokes: 9, radical: '攴(칠 복)', level: '보통', examples: ['故事成語(고사성어)'], desc: '옛것, 일을 뜻해요. 故事는 옛이야기예요.' },
  { hanja: '事', sound: '사', meaning: '일', strokes: 8, radical: '亅(갈고리 궐)', level: '보통', examples: ['故事成語(고사성어)', '無事(무사)'], desc: '일을 뜻해요. 不經一事는 한 가지 일을 겪는다는 말이에요.' },
  { hanja: '成', sound: '성', meaning: '이룰', strokes: 6, radical: '戈(창 과)', level: '기초', examples: ['故事成語(고사성어)', '成長(성장)'], desc: '이룬다는 뜻이에요. 三人成虎, 大器晩成, 事竟成에도 써요.' },
  { hanja: '語', sound: '어', meaning: '말씀', strokes: 14, radical: '言(말씀 언)', level: '심화', examples: ['故事成語(고사성어)'], desc: '말, 이야기를 뜻해요. 成語는 이루어져 굳은 말이에요.' },
  { hanja: '五', sound: '오', meaning: '다섯', strokes: 4, radical: '二(두 이)', level: '기초', examples: ['五十步百步(오십보백보)'], desc: '숫자 5예요.' },
  { hanja: '步', sound: '보', meaning: '걸음', strokes: 7, radical: '止(그칠 지)', level: '보통', examples: ['五十步百步(오십보백보)'], desc: '걸음을 뜻해요. 報(갚을 보)와 소리가 같아요.' },
  { hanja: '百', sound: '백', meaning: '일백', strokes: 6, radical: '白(흰 백)', level: '기초', examples: ['五十步百步(오십보백보)', '己百之'], desc: '숫자 100이에요.' },
  { hanja: '夕', sound: '석', meaning: '저녁', strokes: 3, radical: '夕(저녁 석)', level: '기초', examples: ['朝夕(조석)'], desc: '저녁을 뜻해요. 朝夕은 아침과 저녁이에요.' },
  { hanja: '示', sound: '시', meaning: '보일', strokes: 5, radical: '示(보일 시)', level: '기초', examples: ['指示(지시)'], desc: '보인다는 뜻이에요. 施(베풀 시)와 소리가 같아요.' },
  { hanja: '目', sound: '목', meaning: '눈', strokes: 5, radical: '目(눈 목)', level: '기초', examples: ['指目(지목)', '刮目相對(괄목상대)'], desc: '눈을 뜻해요.' },
  { hanja: '滿', sound: '만', meaning: '찰', strokes: 14, radical: '水(물 수)', level: '심화', examples: ['滿足(만족)'], desc: '가득 찬다는 뜻이에요. 晩(늦을 만)과 소리가 같아요.' },
  { hanja: '手', sound: '수', meaning: '손', strokes: 4, radical: '手(손 수)', level: '기초', examples: ['手足(수족)'], desc: '손이에요. 水(물 수), 樹(나무 수)와 소리가 같아요.' },
  { hanja: '不', sound: '불', meaning: '아닐', strokes: 4, radical: '一(한 일)', level: '기초', examples: ['不利(불리)', '不實(부실)'], desc: '아니다는 부정어예요. 뒤에 ㄷ·ㅈ이 오면 "부"로 읽어요. 不知는 부지, 不長은 부장, 不實은 부실이에요.' },

  // ----- 10과. 이야기 성어 ② -----
  { hanja: '背', sound: '배', meaning: '등', strokes: 9, radical: '肉(고기 육)', level: '보통', examples: ['背水陣(배수진)'], desc: '등을 뜻해요. 물을 등지고 진을 쳤다는 말이에요.' },
  { hanja: '陣', sound: '진', meaning: '진칠', strokes: 10, radical: '阜(언덕 부)', level: '보통', examples: ['背水陣(배수진)'], desc: '진을 친다는 뜻이에요. 군사들이 벌여 선 모양이에요.' },
  { hanja: '益', sound: '익', meaning: '더할', strokes: 10, radical: '皿(그릇 명)', level: '보통', examples: ['多多益善(다다익선)', '利益(이익)'], desc: '더하다, 이롭다는 뜻이에요.' },
  { hanja: '善', sound: '선', meaning: '착할', strokes: 12, radical: '口(입 구)', level: '심화', examples: ['多多益善(다다익선)'], desc: '착하다, 좋다는 뜻이에요. 多多益善은 많을수록 더욱 좋음이에요.' },
  { hanja: '人', sound: '인', meaning: '사람', strokes: 2, radical: '人(사람 인)', level: '기초', examples: ['三人成虎(삼인성호)', '愛人者'], desc: '사람을 뜻해요.' },
  { hanja: '虎', sound: '호', meaning: '범', strokes: 8, radical: '虍(범호엄)', level: '보통', examples: ['三人成虎(삼인성호)'], desc: '호랑이를 뜻해요.' },
  { hanja: '結', sound: '결', meaning: '맺을', strokes: 12, radical: '糸(실 사)', level: '심화', examples: ['結草報恩(결초보은)'], desc: '맺는다는 뜻이에요. 結草는 풀을 엮음이에요.' },
  { hanja: '草', sound: '초', meaning: '풀', strokes: 9, radical: '艸(풀 초)', level: '보통', examples: ['結草報恩(결초보은)'], desc: '풀을 뜻해요.' },
  { hanja: '報', sound: '보', meaning: '갚을', strokes: 12, radical: '土(흙 토)', level: '심화', examples: ['結草報恩(결초보은)'], desc: '갚는다는 뜻이에요. 步(걸음 보)와 소리가 같아요.' },
  { hanja: '恩', sound: '은', meaning: '은혜', strokes: 10, radical: '心(마음 심)', level: '보통', examples: ['結草報恩(결초보은)'], desc: '은혜를 뜻해요.' },
  { hanja: '大', sound: '대', meaning: '큰', strokes: 3, radical: '大(큰 대)', level: '기초', examples: ['大器晩成(대기만성)'], desc: '크다는 뜻이에요. 對(대할 대)와 소리가 같아요.' },
  { hanja: '器', sound: '기', meaning: '그릇', strokes: 16, radical: '口(입 구)', level: '심화', examples: ['大器晩成(대기만성)'], desc: '그릇, 사람의 됨됨이를 뜻해요. 己(몸 기)와 소리가 같아요.' },
  { hanja: '晩', sound: '만', meaning: '늦을', strokes: 11, radical: '日(날 일)', level: '보통', examples: ['大器晩成(대기만성)'], desc: '늦다는 뜻이에요. 滿(찰 만)과 소리가 같아요.' },
  { hanja: '太', sound: '태', meaning: '클', strokes: 4, radical: '大(큰 대)', level: '기초', examples: ['無事太平(무사태평)'], desc: '크다, 매우라는 뜻이에요. 太平은 태평해요.' },
  { hanja: '平', sound: '평', meaning: '평평할', strokes: 5, radical: '干(방패 간)', level: '기초', examples: ['無事太平(무사태평)'], desc: '평평하다, 편안하다는 뜻이에요.' },
  { hanja: '螢', sound: '형', meaning: '반딧불', strokes: 16, radical: '虫(벌레 충)', level: '심화', examples: ['螢雪之功(형설지공)'], desc: '반딧불이에요. 눈빛과 함께 공부했다는 고사에 나와요.' },
  { hanja: '功', sound: '공', meaning: '공', strokes: 5, radical: '力(힘 력)', level: '기초', examples: ['螢雪之功(형설지공)'], desc: '공로, 이룬 결과를 뜻해요. 共(함께 공), 公(공평할 공)과 소리가 같아요.' },
  { hanja: '刮', sound: '괄', meaning: '긁을', strokes: 8, radical: '刀(칼 도)', level: '보통', examples: ['刮目相對(괄목상대)'], desc: '긁는다는 뜻이에요. 눈을 비빈다는 말로 써요.' },
  { hanja: '相', sound: '상', meaning: '서로', strokes: 9, radical: '目(눈 목)', level: '보통', examples: ['刮目相對(괄목상대)'], desc: '서로라는 뜻이에요.' },
  { hanja: '對', sound: '대', meaning: '대할', strokes: 14, radical: '寸(마디 촌)', level: '심화', examples: ['刮目相對(괄목상대)'], desc: '마주 대한다는 뜻이에요.' },
  { hanja: '愚', sound: '우', meaning: '어리석을', strokes: 13, radical: '心(마음 심)', level: '심화', examples: ['愚公移山(우공이산)'], desc: '어리석다는 뜻이에요. 우공은 어리석어 보이지만 끝까지 해낸 사람이에요.' },
  { hanja: '公', sound: '공', meaning: '공평할', strokes: 4, radical: '八(여덟 팔)', level: '기초', examples: ['愚公移山(우공이산)'], desc: '공평하다는 뜻이 기본이에요. 愚公의 公은 늙은이를 높여 부르는 말이에요.' },
  { hanja: '移', sound: '이', meaning: '옮길', strokes: 11, radical: '禾(벼 화)', level: '보통', examples: ['愚公移山(우공이산)'], desc: '옮긴다는 뜻이에요.' },
  { hanja: '山', sound: '산', meaning: '메', strokes: 3, radical: '山(메 산)', level: '기초', examples: ['愚公移山(우공이산)'], desc: '산이에요. "메"는 산을 뜻하는 옛말이에요.' },
  { hanja: '咸', sound: '함', meaning: '다', strokes: 9, radical: '口(입 구)', level: '보통', examples: ['咸興差使(함흥차사)'], desc: '모두, 다라는 뜻이에요. 함흥(咸興)이라는 고장 이름에 써요.' },
  { hanja: '興', sound: '흥', meaning: '일어날', strokes: 16, radical: '臼(절구 구)', level: '심화', examples: ['咸興差使(함흥차사)'], desc: '일어난다는 뜻이에요. 함흥의 興이에요.' },
  { hanja: '差', sound: '차', meaning: '어긋날', strokes: 10, radical: '工(장인 공)', level: '보통', examples: ['咸興差使(함흥차사)'], desc: '차이, 어긋남을 뜻해요. 差使는 심부름 가는 사람이에요.' },
  { hanja: '使', sound: '사', meaning: '부릴', strokes: 8, radical: '人(사람 인)', level: '보통', examples: ['咸興差使(함흥차사)'], desc: '부리다, 심부름시킨다는 뜻이에요.' },
  { hanja: '鷄', sound: '계', meaning: '닭', strokes: 21, radical: '鳥(새 조)', level: '심화', examples: ['鷄卵有骨(계란유골)'], desc: '닭이에요. 鷄卵은 달걀이에요.' },
  { hanja: '卵', sound: '란', meaning: '알', strokes: 7, radical: '卩(병부 절)', level: '보통', examples: ['鷄卵有骨(계란유골)'], desc: '알을 뜻해요.' },
  { hanja: '骨', sound: '골', meaning: '뼈', strokes: 10, radical: '骨(뼈 골)', level: '보통', examples: ['鷄卵有骨(계란유골)'], desc: '뼈예요. 달걀에 뼈가 있다는 말은 트집을 잡는다는 뜻이에요.' },

  // ----- 11과. 너와 나, 우리 -----
  { hanja: '去', sound: '거', meaning: '갈', strokes: 5, radical: '厶(사모 사)', level: '기초', examples: ['去來(거래)', '去言美'], desc: '간다는 뜻이에요. 去言美는 가는 말이 고와야 한다는 말이에요.' },
  { hanja: '言', sound: '언', meaning: '말씀', strokes: 7, radical: '言(말씀 언)', level: '보통', examples: ['去言美', '來言美'], desc: '말, 말하다를 뜻해요.' },
  { hanja: '美', sound: '미', meaning: '아름다울', strokes: 9, radical: '羊(양 양)', level: '보통', examples: ['去言美', '來言美'], desc: '아름답고 곱다는 뜻이에요. 가는 말과 오는 말이 고와야 한다는 문장에 써요.' },
  { hanja: '己', sound: '기', meaning: '몸', strokes: 3, radical: '己(몸 기)', level: '기초', examples: ['己所不欲', '無說己之長'], desc: '자기 자신을 가리켜요.' },
  { hanja: '所', sound: '소', meaning: '바', strokes: 8, radical: '戶(집 호)', level: '보통', examples: ['己所不欲'], desc: '~하는 바를 뜻해요. 己所不欲는 내가 원하지 않는 바예요.' },
  { hanja: '欲', sound: '욕', meaning: '하고자할', strokes: 11, radical: '欠(하품 흠)', level: '보통', examples: ['己所不欲'], desc: '바라다, 하고 싶어 한다는 뜻이에요.' },
  { hanja: '勿', sound: '물', meaning: '말', strokes: 4, radical: '勹(쌀 포)', level: '기초', examples: ['勿施於人'], desc: '하지 말라는 뜻이에요.' },
  { hanja: '施', sound: '시', meaning: '베풀', strokes: 9, radical: '方(모 방)', level: '보통', examples: ['勿施於人'], desc: '베푼다는 뜻이에요. 示(보일 시)와 소리가 같아요.' },
  { hanja: '於', sound: '어', meaning: '어조사', strokes: 8, radical: '方(모 방)', level: '보통', examples: ['勿施於人'], desc: '"~에, ~에게"의 뜻을 나타내요. 勿施於人은 남에게 베풀지 말라는 말이에요.' },
  { hanja: '道', sound: '도', meaning: '길', strokes: 12, radical: '辵(쉬엄쉬엄갈 착)', level: '심화', examples: ['無道人之短'], desc: '길이 기본 뜻이에요. 無道人之短에서는 "말하다"로, 남의 단점을 말하지 말라는 뜻이에요.' },
  { hanja: '短', sound: '단', meaning: '짧을', strokes: 12, radical: '矢(화살 시)', level: '심화', examples: ['長短(장단)', '無道人之短'], desc: '짧다는 뜻이에요. 長短에서는 짧은 것, 無道人之短에서는 단점이에요.' },
  { hanja: '說', sound: '설', meaning: '말씀', strokes: 14, radical: '言(말씀 언)', level: '심화', examples: ['無說己之長'], desc: '말한다는 뜻이에요. 無說己之長은 내 장점을 말하지 말라는 말이에요.' },
  { hanja: '長', sound: '장', meaning: '길', strokes: 8, radical: '長(길 장)', level: '보통', examples: ['長短(장단)', '成長(성장)'], desc: '길다는 뜻이 기본이에요. 成長과 不長一智에서는 "자라다"로 써요.' },
  { hanja: '愛', sound: '애', meaning: '사랑', strokes: 13, radical: '心(마음 심)', level: '심화', examples: ['愛人者'], desc: '사랑한다는 뜻이에요. 愛人者 人恒愛之에 써요.' },
  { hanja: '恒', sound: '항', meaning: '항상', strokes: 9, radical: '心(마음 심)', level: '보통', examples: ['人恒愛之', '人恒敬之'], desc: '언제나, 항상이에요. 남도 항상 나를 사랑하고 공경한다는 문장에 써요.' },
  { hanja: '敬', sound: '경', meaning: '공경', strokes: 13, radical: '攴(칠 복)', level: '심화', examples: ['敬人者'], desc: '공경한다는 뜻이에요. 經(지날 경), 竟(마침내 경)과 소리가 같아요.' },

  // ----- 12과. 나에게 힘이 되는 글 -----
  { hanja: '志', sound: '지', meaning: '뜻', strokes: 7, radical: '心(마음 심)', level: '보통', examples: ['有志者'], desc: '뜻을 말해요. 有志者는 뜻이 있는 사람이에요. 意(뜻 의)와 훈이 같고 음이 달라요.' },
  { hanja: '竟', sound: '경', meaning: '마침내', strokes: 11, radical: '立(설 립)', level: '보통', examples: ['事竟成也'], desc: '마침내, 끝까지를 뜻해요. 事竟成은 일이 마침내 이루어짐이에요.' },
  { hanja: '也', sound: '야', meaning: '어조사', strokes: 3, radical: '乙(새 을)', level: '기초', examples: ['事竟成也'], desc: '문장 끝에 붙어 풀이를 마치는 글자예요.' },
  { hanja: '能', sound: '능', meaning: '능할', strokes: 10, radical: '肉(고기 육)', level: '보통', examples: ['人一能之', '天下無無一能之人'], desc: '할 수 있다는 뜻이에요. 한 가지 재능도 없는 사람은 없다는 문장에 써요.' },
  { hanja: '智', sound: '지', meaning: '슬기', strokes: 12, radical: '日(날 일)', level: '심화', examples: ['不長一智'], desc: '지혜예요. 不長一智는 한 가지 지혜가 자라지 않음이에요.' },
  { hanja: '知', sound: '지', meaning: '알', strokes: 8, radical: '矢(화살 시)', level: '보통', examples: ['不知不識(부지불식)'], desc: '안다는 뜻이에요. 不知는 "부지"로 읽어요.' },
  { hanja: '識', sound: '식', meaning: '알', strokes: 19, radical: '言(말씀 언)', level: '심화', examples: ['不知不識(부지불식)'], desc: '깨달아 안다는 뜻이에요. 不識은 "불식"이에요. 知(알 지)와 훈이 같고 음이 달라요.' },
  { hanja: '實', sound: '실', meaning: '열매', strokes: 14, radical: '宀(갓머리)', level: '심화', examples: ['不實(부실)'], desc: '열매, 알맹이를 뜻해요. 不實은 "부실"로 읽고, 실속이 없다는 뜻이에요.' },
  { hanja: '千', sound: '천', meaning: '일천', strokes: 3, radical: '十(열 십)', level: '기초', examples: ['己千之'], desc: '숫자 1000이에요. 天(하늘 천)과 소리가 같아요.' },
];

// id 붙이기: h001, h002 ...
export const HANJA_LIST = RAW_HANJA.map((item, index) => ({
  id: `h${String(index + 1).padStart(3, '0')}`,
  ...item,
}));

// 한자 글자로 빠르게 찾기 위한 사전 { '問': {...}, '安': {...} }
export const HANJA_MAP = Object.fromEntries(HANJA_LIST.map((item) => [item.hanja, item]));

/** 한자 한 글자의 정보 꺼내기 (없으면 undefined) */
export function getHanjaByChar(char) {
  return HANJA_MAP[char];
}

/** "뜻 + 음" 글자 만들기 → '배울 학' */
export function getHanjaLabel(item) {
  return `${item.meaning} ${item.sound}`;
}

/**
 * 한자어(여러 글자)를 글자별 음과 뜻 목록으로 바꾸기
 *   makeParts('問安') → [{ char:'問', sound:'문', meaning:'물을' }, { char:'安', sound:'안', meaning:'편안' }]
 * ※ 한자 학습 데이터에 없는 글자는 건너뛰지 않고 음·뜻을 빈 글자로 둡니다. (checkData 로 검사)
 */
export function makeParts(text) {
  return [...text].map((char) => {
    const info = HANJA_MAP[char];
    return { char, sound: info ? info.sound : '', meaning: info ? info.meaning : '' };
  });
}
