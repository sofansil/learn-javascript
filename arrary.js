// 배열: 순서를 가진 데이터들의 집합
const dayOfWeek = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];
console.log("🚀 ~ dayOfWeek:", dayOfWeek);
console.log("🚀 ~ dayOfWeek:", dayOfWeek[2]);

// const today = dayOfWeek[2]; // 예시로 화요일을 선택
const today = new Date().getDay(); // 예시로 화요일을 선택

console.log("🚀 ~ today:", dayOfWeek[today]);

const agentList = ["claude", "chat gpt", "gemini", "antigravity", "openclaw", "pickle", "bard"];

// 미션: pickle 요소 뽑아 와서 콘솔에 찍기
console.log("🚀 ~ pickle:", agentList[5]);
console.log("🚀 ~ agentList 길이:", agentList.length);
console.log("🚀 ~ agentList 길이:", agentList[agentList.length -1]);

console.log("---------------- 베열 테스트 완료 (1)");

// 객체: key-value로 이루어진 속성들의 묶음
const player = {
  name: "Alice",
  lv: 200,
  primary: "전사",
  secondary: "마법사",
  tier: "챌린저"
}

console.log("🚀 ~ player lv:", player.lv);
console.log("🚀 ~ player primary:", player.primary);
console.log("🚀 ~ player secondary:", player.secondary);
console.log("🚀 ~ player tier:", player.tier);

const playerTier = player["tier"];
console.log("🚀 ~ playerTier:", playerTier);

console.log("---------------- 베열 테스트 완료 (2)");