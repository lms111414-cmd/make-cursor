export const EXERCISES = [
  {
    id: "pilates",
    name: "필라테스",
    tags: {
      budget: ["5~15만원", "15만원 이상"],
      style: ["루틴형"],
      place: ["실내", "상관없음"],
      withWho: ["혼자", "같이", "상관없음"],
      goal: ["체형 교정", "근력 향상"],
      time: ["아침", "저녁", "주말 중심"]
    },
    reasonTemplate: "체형 교정/루틴형 성향과 잘 맞아 추천됩니다."
  },
  {
    id: "running",
    name: "러닝",
    tags: {
      budget: ["5만원 이하"],
      style: ["자유형"],
      place: ["실외", "상관없음"],
      withWho: ["혼자", "같이", "상관없음"],
      goal: ["다이어트", "스트레스 해소"],
      time: ["아침", "저녁", "주말 중심"]
    },
    reasonTemplate: "저예산/실외/다이어트 목적과 잘 맞아 추천됩니다."
  },
  {
    id: "climbing",
    name: "클라이밍",
    tags: {
      budget: ["5~15만원", "15만원 이상"],
      style: ["게임형"],
      place: ["실내", "상관없음"],
      withWho: ["같이", "상관없음"],
      goal: ["근력 향상", "스트레스 해소"],
      time: ["저녁", "주말 중심"]
    },
    reasonTemplate: "게임형 성향 + 근력/몰입 니즈와 맞아 추천됩니다."
  }
];
