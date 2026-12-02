// 반복문
/**
 * for 문
 * - 세 가지 구성요소: 초기화, 반복 조건식, 증감식
 */
let i;
for(i=0; i < 10; i++) {
  console.log( `${i}번째 실행 중`)
}

console.log( `마지막 i 값은 두둥! ${i}`);

const animals = ["dog", "cat", "rabbit", "hamster"];

for (let i=0; i < animals.length; i++) {
  console.log( `${i}번째 동물: ${animals[i]}`);
}

for (const animal of animals) {
  console.log(`동물: ${animal}`);
}

animals.forEach((animal, index) => {
  console.log(`${index}번째 동물: ${animal}`);
});

// forEach 문
const hot = ["강타", "문희준", "이재원", "토니안", "장우혁"];
hot.forEach((member, index) => {
  console.log(`🎉 ${index + 1} 번째 멤버: ${member} ❤️`);
});

console.log("---------------- 반복문 테스트 완료 (3)");

const resceneMembers = ["wony", "liv", "minami", "may", "zema"];

// 자주 사용되는 배열함수
// map: 기존 배열을 조작하여 새로운 배열을 리턴
const emojiMember = resceneMembers.map((member) => `😊 ${member} 😎`);
console.log(emojiMember);
console.log(resceneMembers);

console.log("---------------- 반복문 테스트 완료 (4)");

// filter: 배열안의 요소들 중에서 특정 조건을 만족하는 요소를 묶어서 새로운 배열로 리턴
const filterMembers = resceneMembers.filter((member) => member.length >= 2);
console.log(filterMembers);

console.log("---------------- 반복문 테스트 완료 (5)");

// find: 배열안의 요소들 중에서 특정 조건을 만족하는 첫 번째 요소를 리턴. 조건을 만족하는 요소가 없으면 undefined를 리턴
const findMember = resceneMembers.find((member) => member.length >= 10);

console.log(findMember);


const users = [
  { name: "wony", age: 25 },
  { name: "liv", age: 22 },
  { name: "minami", age: 30 },
  { name: "may", age: 28 },
  { name: "zema", age: 35 }
];

console.log(users.find(user => user.name = "minami"));

console.log("---------------- 반복문 테스트 완료 (6)");


// some/every - 배열안의 요소들 중에서 특정 조건을 만족하는 요소가 있는 여부 리턴
// some: 배열의 요소 중 하나라도 조건을 만족하면 true, 아니면 false 리턴
// every: 배열의 모든 요소가 조건을 만족하면 true, 아니면 false 리턴
const someMember = resceneMembers.some((member) => member.length >= 4);
console.log(someMember); // 예상 true

const everyMember = resceneMembers.every((member) => member.length >= 4);
console.log(everyMember); // 예상 false
console.log("---------------- 반복문 테스트 완료 (7)");

// spred syntax - 배열이나 객체를 펼쳐서 개별 요소로 분해하거나 결합할때 사용

// 배열 복사
const copyResceneMembers = ["Yunseul",...resceneMembers];
console.log("original resceneMembers", resceneMembers);
console.log("spread copyResceneMembers", copyResceneMembers);

// 배열 결합
const allArr = [...animals, ...resceneMembers];
const bundleArr = [animals, resceneMembers];
console.log("🚀 ~ allArr:", allArr)
console.log("🚀 ~ bundleArr:", bundleArr)

