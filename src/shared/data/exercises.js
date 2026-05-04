/**
 * @typedef {Object} ExerciseTagsV12
 * @property {string[]} budget
 * @property {string[]} style
 * @property {string[]} place
 * @property {string[]} withWho
 * @property {string[]} goal
 * @property {string[]} time
 */

/**
 * V1.2 원본 매핑 데이터는 컬럼별로 단일 값/배열 값이 혼재할 수 있어서
 * 런타임에서 항상 배열 형태로 정규화해 안전하게 사용합니다.
 *
 * @typedef {Object} ExerciseRawV12
 * @property {string} id
 * @property {string} name
 * @property {string} [image]
 * @property {string} [emoji]
 * @property {Partial<Record<keyof ExerciseTagsV12, string | string[]>>} tags
 * @property {string[]} [effects]
 */

/**
 * @typedef {Object} ExerciseV12
 * @property {string} id
 * @property {string} name
 * @property {string} image
 * @property {string} emoji
 * @property {ExerciseTagsV12} tags
 * @property {string[]} effects
 */

const TAG_KEYS = ["budget", "style", "place", "withWho", "goal", "time"];

const toArray = (value) => {
  if (Array.isArray(value)) {
    return [...new Set(value.filter(Boolean))];
  }
  if (typeof value === "string" && value.trim()) {
    return [value.trim()];
  }
  return [];
};

/**
 * @param {ExerciseRawV12} raw
 * @returns {ExerciseV12}
 */
const normalizeExerciseV12 = (raw) => {
  const normalizedTags = TAG_KEYS.reduce((acc, key) => {
    acc[key] = toArray(raw.tags?.[key]);
    return acc;
  }, {});

  return {
    id: raw.id,
    name: raw.name,
    image: raw.image || "",
    emoji: raw.emoji || "🏅",
    tags: normalizedTags,
    effects: toArray(raw.effects)
  };
};

const EXERCISES_V12_RAW = [
  {
    id: "home-training",
    name: "홈트",
    image: "/assets/exercises/home-training-placeholder.png",
    emoji: "🏠",
    tags: {
      budget: ["무료"],
      style: ["자유형"],
      place: ["실내"],
      withWho: ["혼자"],
      goal: ["다이어트", "체형 교정", "건강"],
      time: ["아침", "점심", "저녁", "주말중심"]
    },
    effects: ["다이어트", "체형 교정", "건강"]
  },
  {
    id: "running",
    name: "러닝",
    image: "/assets/exercises/running-placeholder.png",
    emoji: "🏃",
    tags: {
      budget: ["무료"],
      style: ["자유형"],
      place: ["실외"],
      withWho: ["혼자", "같이"],
      goal: ["다이어트", "건강", "사교"],
      time: ["아침", "저녁", "주말중심"]
    },
    effects: ["다이어트", "건강", "사교"]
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
      withWho: ["혼자", "같이"],
      goal: ["건강", "스트레스"],
      time: ["아침", "주말중심"]
    },
    effects: ["건강", "스트레스"]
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
      withWho: ["혼자", "같이"],
      goal: ["건강", "대회"],
      time: ["아침", "주말중심"]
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
      time: ["아침", "점심", "저녁"]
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
      goal: ["다이어트", "체형 교정", "건강"],
      time: ["아침", "점심", "저녁"]
    },
    effects: ["다이어트", "체형 교정", "건강"]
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
      goal: ["SNS용", "스트레스", "새 취미", "건강"],
      time: ["저녁"]
    },
    effects: ["SNS용", "스트레스", "새 취미", "건강"]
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
      time: ["아침", "점심", "저녁"]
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
      goal: ["체형 교정", "SNS용", "건강"],
      time: ["저녁", "주말중심"]
    },
    effects: ["체형 교정", "SNS용", "건강"]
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
      withWho: ["혼자", "같이"],
      goal: ["스트레스", "SNS용", "사교", "건강"],
      time: ["저녁", "주말중심"]
    },
    effects: ["스트레스", "SNS용", "사교", "건강"]
  },
  {
    id: "flying-yoga",
    name: "플라잉요가",
    image: "/assets/exercises/flying-yoga-placeholder.png",
    emoji: "🪂",
    tags: {
      budget: ["~20만"],
      style: ["루틴형"],
      place: ["실내"],
      withWho: ["혼자"],
      goal: ["체형 교정", "SNS용", "스트레스", "건강"],
      time: ["저녁", "주말중심"]
    },
    effects: ["체형 교정", "SNS용", "스트레스", "건강"]
  },
  {
    id: "judo",
    name: "유도",
    image: "/assets/exercises/judo-placeholder.png",
    emoji: "🥋",
    tags: {
      budget: ["~20만"],
      style: ["게임형", "루틴형"],
      place: ["실내"],
      withWho: ["같이"],
      goal: ["건강", "대회"],
      time: ["저녁"]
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
      style: ["게임형", "루틴형"],
      place: ["실내"],
      withWho: ["같이"],
      goal: ["스트레스", "대회", "건강"],
      time: ["저녁", "주말중심"]
    },
    effects: ["스트레스", "대회", "건강"]
  },
  {
    id: "jiu-jitsu",
    name: "주짓수",
    image: "/assets/exercises/jiu-jitsu-placeholder.png",
    emoji: "🤼",
    tags: {
      budget: ["~20만"],
      style: ["게임형", "루틴형"],
      place: ["실내"],
      withWho: ["같이"],
      goal: ["스트레스", "대회", "건강"],
      time: ["저녁"]
    },
    effects: ["스트레스", "대회", "건강"]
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
      goal: ["SNS용", "체형 교정", "대회", "건강"],
      time: ["주말중심", "저녁"]
    },
    effects: ["SNS용", "체형 교정", "대회", "건강"]
  },
  {
    id: "badminton",
    name: "배드민턴",
    image: "/assets/exercises/badminton-placeholder.png",
    emoji: "🏸",
    tags: {
      budget: ["~30만"],
      style: ["게임형", "자유형"],
      place: ["실내", "실외"],
      withWho: ["같이"],
      goal: ["건강", "스트레스"],
      time: ["저녁", "주말중심", "점심"]
    },
    effects: ["건강", "스트레스"]
  },
  {
    id: "cycling",
    name: "사이클",
    image: "/assets/exercises/cycling-placeholder.png",
    emoji: "🚴",
    tags: {
      budget: ["~30만"],
      style: ["루틴형", "자유형"],
      place: ["실외"],
      withWho: ["혼자", "같이"],
      goal: ["건강", "대회"],
      time: ["아침", "저녁", "주말중심"]
    },
    effects: ["건강", "대회"]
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
      goal: ["체형 교정", "스트레스"],
      time: ["저녁", "주말중심"]
    },
    effects: ["체형 교정", "스트레스"]
  },
  {
    id: "tennis",
    name: "테니스",
    image: "/assets/exercises/tennis-placeholder.png",
    emoji: "🎾",
    tags: {
      budget: ["~30만"],
      style: ["게임형", "자유형"],
      place: ["실내", "실외"],
      withWho: ["같이"],
      goal: ["사교", "SNS용", "건강"],
      time: ["저녁", "주말중심", "점심"]
    },
    effects: ["사교", "SNS용", "건강"]
  },
  {
    id: "crossfit",
    name: "크로스핏",
    image: "/assets/exercises/crossfit-placeholder.png",
    emoji: "🏋️‍♀️",
    tags: {
      budget: ["~30만"],
      style: ["게임형", "루틴형"],
      place: ["실내"],
      withWho: ["같이"],
      goal: ["다이어트", "체형 교정", "대회", "건강"],
      time: ["저녁", "주말중심"]
    },
    effects: ["다이어트", "체형 교정", "대회", "건강"]
  },
  {
    id: "golf",
    name: "골프",
    image: "/assets/exercises/golf-placeholder.png",
    emoji: "⛳",
    tags: {
      budget: ["30만 이상"],
      style: ["게임형", "루틴형"],
      place: ["실외"],
      withWho: ["같이"],
      goal: ["SNS용", "사교", "건강"],
      time: ["주말중심", "아침"]
    },
    effects: ["SNS용", "사교", "건강"]
  }
];

export const EXERCISES = EXERCISES_V12_RAW.map(normalizeExerciseV12);
