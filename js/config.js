/**
 * MACSTAY 아이맥 렌탈 설정 및 카탈로그 데이터
 * ------------------------------------------------------------------
 * 상호명, 전화번호, 이메일, 지역, 보유 재고, 요금을 수정할 때는
 * 이 파일의 값만 변경하면 화면 전체에 반영됩니다.
 */

const SITE_CONFIG = {
  brandName: "MACSTAY",
  brandTagline: "아이맥 전문 단기·월간 렌탈",
  phoneDisplay: "010-3046-6310",
  phoneRaw: "01030466310",
  email: "kwonjungryun@gmail.com",
  pickupArea: "서울 관악구",
  pickupDetail: "서울 관악구 (사전 전화 예약 후 상세 위치 안내)",
  businessHours: "매일 09:00 ~ 21:00",
  depositPerUnit: 100000,
  minRentalNote: "최소 대여 3일 기준 (1~2일도 3일 요금 적용) · 반환형 보증금 1대당 100,000원 별도",
  vatNotice: "1대 대여 기준 요금이며, 퀵·택배비 및 세금계산서 발행 시 부가세는 별도입니다.",

  // 수령 및 배송 안내 (요금·배송 섹션 우측 리스트)
  deliveryNotes: [
    {
      title: "서울 관악구 방문 수령·반납",
      meta: "무료 · 사전 예약",
      detail: "예약 시간에 맞춰 기기 상태를 함께 확인한 뒤 바로 수령하실 수 있습니다.",
    },
    {
      title: "서울·수도권 당일 차량 퀵",
      meta: "왕복 실비 별도",
      detail: "액정 파손 위험이 있는 오토바이 퀵은 이용하지 않으며, 다마스 차량 퀵으로 안전하게 배송합니다.",
    },
    {
      title: "타 지역 안전 택배",
      meta: "별도 협의",
      detail: "아이맥 전용 박스와 완충재로 포장해 출고합니다. 일정 여유를 두고 전화로 문의해 주세요.",
    },
    {
      title: "기본 구성 및 기기 상태",
      meta: "작동 검수 완료",
      detail: "본체와 전원선만 제공됩니다. 키보드·마우스는 제공 및 별도 대여가 불가능합니다. 실속형 중고 기기로 외관에 생활 스크래치가 있을 수 있어 근접 촬영 용도는 사전 안내해 드립니다.",
    },
    {
      title: "반환형 보증금",
      meta: "1대당 100,000원",
      detail: "정상 반납 및 검수 후 24시간 이내 전액 반환됩니다. 고객 귀책 파손·분실·반납 지연 시 실제 발생 비용을 정산합니다. 기업·학교·기관 및 다량 대여는 별도 협의 가능합니다.",
    },
    {
      title: "본인 확인 및 대여계약서",
      meta: "대여 시 필수",
      detail: "신분증 실물로 본인을 확인하고 대여계약서를 작성합니다. 신분증 사본과 주민등록번호는 수집하지 않습니다. 비대면 배송 시 확인 방법은 별도 안내합니다.",
    },
  ],

  // 모달 내 수령 방식 선택지
  deliverySelectOptions: [
    "서울 관악구 방문 수령 (무료)",
    "서울·수도권 다마스 차량 퀵 (왕복 실비 별도)",
    "타 지역 안전 택배 (별도 협의)",
  ],
};

// 대여 기간 옵션
const RENTAL_PLANS = [
  { id: "3d", label: "3일 (기본)", shortLabel: "3일", days: 3 },
  { id: "7d", label: "7일 (1주)", shortLabel: "7일", days: 7 },
  { id: "15d", label: "15일 (2주)", shortLabel: "15일", days: 15 },
  { id: "30d", label: "1개월 (30일)", shortLabel: "1개월", days: 30 },
];

/**
 * 전체 아이맥 라인업 (총 9종)
 * - available: true 인 1종(총 5대)이 실제 보유 및 즉시 대여 가능 모델입니다.
 */
const PRODUCTS = [
  {
    id: "imac-21-a1418-2017",
    name: "아이맥 21.5\" A1418 (2017)",
    shortSpec: "i5 7세대 · 16GB · 256GB SSD",
    category: "21",
    available: true,
    showInPriceTable: true,
    stock: 5,
    statusLabel: "대여가능 · 5대",
    image: "assets/images/imac-21-fhd.png",
    specs: {
      모델번호: "A1418 (2017)",
      디스플레이: "21.5인치",
      프로세서: "Intel Core i5 (7세대)",
      메모리: "16GB",
      저장장치: "256GB SSD",
      상태: "A급 리퍼",
    },
    prices: { "3d": 69000, "7d": 99000, "15d": 139000, "30d": 169000 },
    note: "아이맥 본체 및 전원선만 제공됩니다. 키보드·마우스는 제공 및 별도 대여 불가하므로 직접 준비해 주세요. A급 리퍼 제품으로 출고 전 상태를 확인합니다.",
  },
  {
    id: "imac-24-m1-silver",
    name: "아이맥 24\" M1 (실버)",
    shortSpec: "Apple M1 · 8GB · 256GB SSD",
    category: "24",
    available: false,
    showInPriceTable: true,
    stock: 0,
    statusLabel: "대여중",
    image: "assets/images/imac-24-m.png",
    specs: {
      디스플레이: "24인치 4.5K Retina",
      프로세서: "Apple M1 8코어",
      메모리: "8GB 통합 메모리",
      저장장치: "256GB SSD",
    },
    prices: { "3d": 159000, "7d": 229000, "15d": 309000, "30d": 379000 },
  },
  {
    id: "imac-24-m3-blue",
    name: "아이맥 24\" M3 (블루)",
    shortSpec: "Apple M3 · 16GB · 512GB SSD",
    category: "24",
    available: false,
    showInPriceTable: true,
    stock: 0,
    statusLabel: "대여중",
    image: "assets/images/imac-24-m.png",
    specs: {
      디스플레이: "24인치 4.5K Retina",
      프로세서: "Apple M3 8코어",
      메모리: "16GB 통합 메모리",
      저장장치: "512GB SSD",
    },
    prices: { "3d": 189000, "7d": 269000, "15d": 359000, "30d": 439000 },
  },
  {
    id: "imac-24-m4-silver",
    name: "아이맥 24\" M4 (실버)",
    shortSpec: "Apple M4 · 16GB · 512GB SSD",
    category: "24",
    available: false,
    stock: 0,
    statusLabel: "예약마감",
    image: "assets/images/imac-24-m.png",
    specs: {
      디스플레이: "24인치 4.5K Retina",
      프로세서: "Apple M4 10코어",
      메모리: "16GB 통합 메모리",
      저장장치: "512GB SSD",
    },
    prices: { "3d": 219000, "7d": 309000, "15d": 419000, "30d": 499000 },
  },
  {
    id: "imac-27-5k-2019",
    name: "아이맥 27\" 5K Retina (2019)",
    shortSpec: "i5 6코어 · 16GB · 512GB SSD",
    category: "27",
    available: false,
    showInPriceTable: true,
    stock: 0,
    statusLabel: "대여중",
    image: "assets/images/imac-27-5k.png",
    specs: {
      디스플레이: "27인치 Retina 5K",
      프로세서: "Intel Core i5 6코어",
      메모리: "16GB DDR4",
      저장장치: "512GB SSD",
    },
    prices: { "3d": 169000, "7d": 239000, "15d": 319000, "30d": 389000 },
  },
  {
    id: "imac-27-5k-2020",
    name: "아이맥 27\" 5K Retina (2020)",
    shortSpec: "i7 8코어 · 32GB · 1TB SSD",
    category: "27",
    available: false,
    stock: 0,
    statusLabel: "대여중",
    image: "assets/images/imac-27-5k.png",
    specs: {
      디스플레이: "27인치 Retina 5K",
      프로세서: "Intel Core i7 8코어",
      메모리: "32GB DDR4",
      저장장치: "1TB SSD",
    },
    prices: { "3d": 209000, "7d": 289000, "15d": 389000, "30d": 469000 },
  },
  {
    id: "imac-pro-27",
    name: "아이맥 프로 27\" 5K",
    shortSpec: "스페이스 그레이 · Xeon W · 32GB",
    category: "27",
    available: false,
    showInPriceTable: true,
    stock: 0,
    statusLabel: "예약마감",
    image: "assets/images/imac-pro.png",
    specs: {
      디스플레이: "27인치 Retina 5K",
      프로세서: "Intel Xeon W 8코어",
      메모리: "32GB ECC 메모리",
      저장장치: "1TB SSD",
    },
    prices: { "3d": 249000, "7d": 349000, "15d": 469000, "30d": 569000 },
  },
  {
    id: "imac-21-4k-2019",
    name: "아이맥 21.5\" 4K Retina (2019)",
    shortSpec: "i5 6코어 · 16GB · 512GB SSD",
    category: "21",
    available: false,
    stock: 0,
    statusLabel: "대여중",
    image: "assets/images/imac-21-4k.png",
    specs: {
      디스플레이: "21.5인치 Retina 4K",
      프로세서: "Intel Core i5 6코어",
      메모리: "16GB DDR4",
      저장장치: "512GB SSD",
    },
    prices: { "3d": 129000, "7d": 179000, "15d": 239000, "30d": 299000 },
  },
  {
    id: "imac-24-m1-color",
    name: "아이맥 24\" M1 스튜디오 에디션",
    shortSpec: "Apple M1 · 8GB · 256GB SSD",
    category: "24",
    available: false,
    stock: 0,
    statusLabel: "대여중",
    image: "assets/images/imac-24-m.png",
    specs: {
      디스플레이: "24인치 4.5K Retina",
      프로세서: "Apple M1 8코어",
      메모리: "8GB 통합 메모리",
      저장장치: "256GB SSD",
    },
    prices: { "3d": 169000, "7d": 239000, "15d": 319000, "30d": 389000 },
  },
];

// 자주 묻는 질문
const FAQ_ITEMS = [
  {
    question: "보증금은 얼마이고 언제 반환되나요?",
    answer: "1대당 100,000원입니다. 대여료와 별도로 납부하며 정상 반납 및 검수 후 24시간 이내 전액 반환됩니다. 고객 귀책 파손·분실·반납 지연 시 실제 발생 비용을 정산하며 기업·학교·기관 및 다량 대여는 별도 협의 가능합니다.",
  },
  {
    question: "대여 시 무엇을 준비해야 하나요?",
    answer: '신분증 실물을 통한 본인 확인과 대여계약서 작성이 필수입니다. 신분증 사본 및 주민등록번호는 수집하지 않습니다. 비대면 배송은 별도 안내합니다. <a href="contract.html" target="_blank" rel="noopener">대여계약서 양식 보기</a>',
  },
  {
    question: "1~2일만 짧게 사용할 수 있나요?",
    answer:
      "네, 1~2일 일정도 대여 가능합니다. 다만 포장·초기화·검수 과정이 동일하게 소요되어 최소 대여 기준인 3일 요금이 적용됩니다.",
  },
  {
    question: "기기 상태와 기본 구성품은 어떻게 되나요?",
    answer:
      "전 기기 SSD·화면·작동 상태를 출고 전 검수하며, 본체와 전원선만 제공되며 키보드·마우스는 제공 및 별도 대여가 불가능합니다. 실속형 중고 기기 특성상 바디에 생활 스크래치가 있을 수 있으니 근접 촬영 용도라면 전화 시 미리 말씀해 주세요.",
  },
  {
    question: "서울 관악구 방문 수령은 어떻게 진행되나요?",
    answer:
      "전화(010-3046-6310)로 모델과 일정을 먼저 예약하시면 서울 관악구 수령 위치와 가능 시간을 안내해 드립니다. 방문 수령·반납 시 배송비는 무료입니다.",
  },
  {
    question: "여러 대를 한 번에 대여할 수 있나요?",
    answer:
      "네, 전시·팝업·행사 일정에 맞춰 여러 대 동시 대여가 가능합니다. 재고 현황은 실시간으로 변동되니 필요하신 대수와 일정을 전화로 먼저 확인해 주세요. 수도권 퀵 이용 시 다마스 차량 1대로 일괄 배송됩니다.",
  },
];
