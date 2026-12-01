// 조건문: 특정 조건에 따라 프로그램의 실행 흐름을 제어하는 문법
// 조건식: boolean 타입만 사용. (true 또는 false)
const score = 95; // 예시 점수
  
if (score >= 60) {
  // 60점 이상인 경우
  console.log("🎉🎉🎉🎉합격");
  if (score >= 90) {
    // 90점 이상인 경우
    console.log("🏆🏆🏆🏆수석 합격");
  }
} else {
  // 조건식이 false인 경우
  console.log("😢😢😢😢불합격");
}

if (false) {
  console.log("🎉🎉🎉🎉합격");
} else {
  console.log("😢😢😢😢불합격");
}

score >= 60 ? console.log("🎉합격") : console.log("😢불합격");

const result = score >= 90 ? "🏆수석 합격" :score >= 60 ? "🎉합격" : "😢불합격";

console.log(result);

console.log("---------------- 조건문 테스트 완료 (1)");

// 티어: 아이언 -> 브론즈 -> 실버 -> 골드 -> 플래티넘 -> 에메랄드 -> 다이아몬드 -> 마스터 -> 그랜드 마스터 -> 챌린저
// 최종 티어: 아이언 -> 골드 -> 다이아몬드 -> 챌린저
let tier;

const hp = 95;

if (hp >= 90) {
  tier = "챌린저"
} else if (hp >= 80) {
  tier = "다이아몬드"
} else if (hp >= 70) {
  tier = "골드"
} else {
  tier = "아이언"
}
console.log("🎖️🎖️🎖️🎖️🎖️현재 티어:", tier);

// 미션: 킬수(kills)를 받아서 10킬 이상이면 "킬러", 5킬 이상이면 "중간", 그 외에는 "초보"
const returnGames = (kills) => {
  return kills >= 10 ? "😍😍😍캐리했다." : kills >= 5 ? "😎😎😎중간" : "😢😢😢다음판 화이팅!!!";
}


console.log("🔫🔫🔫 returnGames:", returnGames(10));
console.log("🔫🔫🔫 returnGames:", returnGames(7));
console.log("🔫🔫🔫 returnGames:", returnGames(3));


console.log("---------------- 조건문 테스트 완료 (2)");

// 비교 연산자
console.log(10 == "10") // 값만 비교
console.log(10 === "10") // 데이터 타입까지 비교

console.log(10 != 10) // false
console.log(10 !== "10") // true

/**
 * 자바스크립트에서 false로 간주되는 것들
 * - 0
 * - ""
 * - null
 * - undefined
 * - NaN
 * - false
*/

const userInput = ""; // 예시 사용자 입력값

!userInput ? console.log("사용자 입력이 없습니다.") : console.log("사용자 입력:", userInput);

if (!userInput) {
  console.log("사용자 입력이 없습니다.");
}

console.log("---------------- 조건문 테스트 완료 (3)");











console.log("---------------- 조건문 테스트 완료 (4)");