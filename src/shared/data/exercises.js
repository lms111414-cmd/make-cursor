export const EXERCISES = [
  {
    id: "running",
    name: "러닝",
    image: "/assets/exercises/running-placeholder.png",
    emoji: "🏃",
    tags: {
      budget: ["무료"],
      style: ["루틴형"],
      place: ["실외"],
      withWho: ["혼자", "같이", "상관없음"],
      goal: ["다이어트", "사교", "건강"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["다이어트", "사교", "건강"]
  },
  {
    id: "home-training",
    name: "홈트",
    image: "/assets/exercises/home-training-placeholder.png",
    emoji: "🏠",
    tags: {
      budget: ["무료"],
      style: ["루틴형"],
      place: ["실내"],
      withWho: ["혼자"],
      goal: ["다이어트", "건강"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["다이어트", "건강"]
  },
  {
    id: "hiking",
    name: "등산",
    image: "/assets/exercises/hiking-placeholder.png",
    emoji: "🥾",
    tags: {
      budget: ["무료"],
      style: ["자유형"],
      place: ["실외"],
      withWho: ["혼자", "같이", "상관없음"],
      goal: ["건강", "사교"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["건강", "사교"]
  },
  {
    id: "marathon",
    name: "마라톤",
    image: "/assets/exercises/marathon-placeholder.png",
    emoji: "🏅",
    tags: {
      budget: ["~10만"],
      style: ["루틴형"],
      place: ["실외"],
      withWho: ["혼자", "같이", "상관없음"],
      goal: ["건강", "대회"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["건강", "대회"]
  },
  {
    id: "swimming",
    name: "수영",
    image: "/assets/exercises/swimming-placeholder.png",
    emoji: "🏊",
    tags: {
      budget: ["~10만"],
      style: ["루틴형"],
      place: ["실내"],
      withWho: ["혼자"],
      goal: ["다이어트", "건강"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["다이어트", "건강"]
  },
  {
    id: "gym",
    name: "헬스",
    image: "/assets/exercises/gym-placeholder.png",
    emoji: "🏋️",
    tags: {
      budget: ["~10만"],
      style: ["루틴형"],
      place: ["실내"],
      withWho: ["혼자"],
      goal: ["다이어트", "SNS용"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["다이어트", "SNS용"]
  },
  {
    id: "dance",
    name: "취미댄스",
    image: "/assets/exercises/dance-placeholder.png",
    emoji: "💃",
    tags: {
      budget: ["~10만"],
      style: ["자유형"],
      place: ["실내"],
      withWho: ["같이"],
      goal: ["SNS용", "사교", "새 취미"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["SNS용", "사교", "새 취미"]
  },
  {
    id: "yoga",
    name: "요가",
    image: "/assets/exercises/yoga-placeholder.png",
    emoji: "🧘",
    tags: {
      budget: ["~20만"],
      style: ["루틴형"],
      place: ["실내"],
      withWho: ["혼자"],
      goal: ["스트레스", "건강"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["스트레스", "건강"]
  },
  {
    id: "ballet",
    name: "발레",
    image: "/assets/exercises/ballet-placeholder.png",
    emoji: "🩰",
    tags: {
      budget: ["~20만"],
      style: ["루틴형"],
      place: ["실내"],
      withWho: ["혼자"],
      goal: ["체형 교정", "새 취미"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["체형 교정", "새 취미"]
  },
  {
    id: "climbing",
    name: "클라이밍",
    image: "/assets/exercises/climbing-placeholder.png",
    emoji: "🧗",
    tags: {
      budget: ["~20만"],
      style: ["게임형"],
      place: ["실내"],
      withWho: ["혼자", "같이", "상관없음"],
      goal: ["스트레스", "사교"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["스트레스", "사교"]
  },
  {
    id: "flying-yoga",
    name: "플라잉요가",
    image: "/assets/exercises/flying-yoga-placeholder.png",
    emoji: "🪂",
    tags: {
      budget: ["~20만"],
      style: ["자유형"],
      place: ["실내"],
      withWho: ["혼자"],
      goal: ["체형 교정", "새 취미", "스트레스"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["체형 교정", "새 취미", "스트레스"]
  },
  {
    id: "judo",
    name: "유도",
    image: "/assets/exercises/judo-placeholder.png",
    emoji: "🥋",
    tags: {
      budget: ["~20만"],
      style: ["게임형"],
      place: ["실내"],
      withWho: ["같이"],
      goal: ["건강", "대회"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["건강", "대회"]
  },
  {
    id: "kendo",
    name: "검도",
    image: "/assets/exercises/kendo-placeholder.png",
    emoji: "⚔️",
    tags: {
      budget: ["~20만"],
      style: ["게임형"],
      place: ["실내"],
      withWho: ["같이"],
      goal: ["스트레스", "건강"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["스트레스", "건강"]
  },
  {
    id: "jiu-jitsu",
    name: "주짓수",
    image: "/assets/exercises/jiu-jitsu-placeholder.png",
    emoji: "🤼",
    tags: {
      budget: ["~20만"],
      style: ["게임형"],
      place: ["실내"],
      withWho: ["같이"],
      goal: ["스트레스", "새 취미"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["스트레스", "새 취미"]
  },
  {
    id: "figure-skating",
    name: "피겨스케이팅",
    image: "/assets/exercises/figure-skating-placeholder.png",
    emoji: "⛸️",
    tags: {
      budget: ["~20만"],
      style: ["루틴형"],
      place: ["실내"],
      withWho: ["혼자"],
      goal: ["SNS용", "새 취미", "대회"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["SNS용", "새 취미", "대회"]
  },
  {
    id: "badminton",
    name: "배드민턴",
    image: "/assets/exercises/badminton-placeholder.png",
    emoji: "🏸",
    tags: {
      budget: ["~30만"],
      style: ["게임형"],
      place: ["실내"],
      withWho: ["같이"],
      goal: ["건강", "대회"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["건강", "대회"]
  },
  {
    id: "cycling",
    name: "사이클",
    image: "/assets/exercises/cycling-placeholder.png",
    emoji: "🚴",
    tags: {
      budget: ["~30만"],
      style: ["루틴형"],
      place: ["실외"],
      withWho: ["혼자", "같이", "상관없음"],
      goal: ["건강", "사교"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["건강", "사교"]
  },
  {
    id: "pilates",
    name: "필라테스",
    image: "/assets/exercises/pilates-placeholder.png",
    emoji: "🧎",
    tags: {
      budget: ["~30만"],
      style: ["루틴형"],
      place: ["실내"],
      withWho: ["혼자"],
      goal: ["체형 교정", "SNS용"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["체형 교정", "SNS용"]
  },
  {
    id: "tennis",
    name: "테니스",
    image: "/assets/exercises/tennis-placeholder.png",
    emoji: "🎾",
    tags: {
      budget: ["~30만"],
      style: ["게임형"],
      place: ["실내", "실외", "상관없음"],
      withWho: ["같이"],
      goal: ["사교", "대회"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["사교", "대회"]
  },
  {
    id: "crossfit",
    name: "크로스핏",
    image: "/assets/exercises/crossfit-placeholder.png",
    emoji: "🏋️‍♀️",
    tags: {
      budget: ["~30만"],
      style: ["게임형"],
      place: ["실내"],
      withWho: ["같이"],
      goal: ["다이어트", "SNS용"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["다이어트", "SNS용"]
  },
  {
    id: "golf",
    name: "골프",
    image: "/assets/exercises/golf-placeholder.png",
    emoji: "⛳",
    tags: {
      budget: ["30만 이상"],
      style: ["자유형"],
      place: ["실외"],
      withWho: ["같이"],
      goal: ["SNS용"],
      time: ["아침", "점심", "저녁", "주말 중심"]
    },
    effects: ["SNS용"]
  }
];
