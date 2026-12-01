// JavaScript 학습을 위한 콘솔 출력 예제
console.log("Hello, JavaScript!");
console.log("Yunseul JavaScript 학습 중.");

// 변수(값을 저장하는 이름을 가진 공간) 선언 예제
let username = "Yunseul";
let age = 25;
let city = "Seoul";
console.log(username, age, city);

username = "Sofansil"; //재할당
age = 30;
city = "CheonAn";
console.log(username, age, city);

// const vs let
// 자바스크립트에서는 camelCase를 변수 이름으로 사용하는 것이 일반적이다.

// 데이터타입

// 1. 숫자(Number)
const num = 10;
console.log("🚀 ~ num:", num)

// 2. 문자열(String)
const str = "Hello, JavaScript!";
console.log("🚀 ~ str:", str)

// 3. 불리언(Boolean)
const isDarkMode = true;
const hasStudent = true;
console.log("🚀 ~ isDarkMode:", isDarkMode)
console.log("🚀 ~ hasStudent:", hasStudent)

const text = "true";
console.log("🚀 ~ text:", text)

// null vs undefined
// null은 개발자가 의도를 가지고 값을 비운 상태, undefined는 의도하지 않았지만 값이 비워져있는 상태(정의되지 않은 상태).
const emptyValue = null;
console.log("🚀 ~ emptyValue:", emptyValue)
const notAssigned = undefined;
console.log("🚀 ~ notAssigned:", notAssigned)

// 데이터 타입 확인 방법
console.log("🚀 ~ typeof num:", typeof num)
console.log("🚀 ~ typeof str:", typeof str)
console.log("🚀 ~ typeof isDarkMode:", typeof isDarkMode)
console.log("🚀 ~ typeof text:", typeof text)
console.log("🚀 ~ typeof emptyValue:", typeof emptyValue)
console.log("🚀 ~ typeof notAssigned:", typeof notAssigned)