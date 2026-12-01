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

