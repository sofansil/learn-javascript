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


/**
 * 함수: 특정 기능을 수행하도록 만든 코드 조각
 */

// 함수정의
function greeting() {
  // 실행할 로직
  console.log("사용자님, 반갑습니다.")
}

// 화살표 함수 변환
// const greeting =() => {}
const greetingArrow = () => {
  // 실행할 로직
  console.log("사용자님, 반갑습니다.")
}

// 함수 실행, 호출
greeting();
greetingArrow();

// 미션: calualator 함수 만들기(1201 + 1127이 콘솔에 출력된 함수)
const calculator = () => {
  console.log(1201 + 1127)
}

// 함수 실행 예시
calculator();

// parameter (매개변수): 함수를 정의하는 부분에서 받는 변수
const userGreeting = (username, MBTI) => {
  // 실행할 로직
  console.log(`${username}님, 반갑습니다. 당신의 성격 유형은 ${MBTI}입니다.`);
}

// 함수 실행 예시
userGreeting("Yunseul", "INFP");
userGreeting("Sofansil", "ENFP");

// console.log("username", username);

// 미션: add 함수에서 숫자 2개를 parameter로 받아서 콘솔에 출력하는 함수
const add = (num1, num2) => {
  console.log("결과:", num1 + num2)
}

// 함수 실행 예시
add(3, 5);
add(10, 20);

// function multiply: 두 숫자를 곱한 결과를 반환하는 함수
const multiply = (num1, num2) => {
  return num1 * num2;
}

const double = (num) => {
  return multiply(num, 2);
}

// 함수 실행 예시
const result = multiply(3, 5);
console.log("result:", result);
console.log("double:", double(result));

// 미션: 더치페이 계산기 함수 만들기

const dutchPay = (totalAmount, numberOfPeople) => {
  const amountPerPerson = totalAmount / numberOfPeople;
  
  return amountPerPerson;

}

// 함수 실행 예시
console.log("🚀 ~ ",dutchPay(210000, 3));
console.log("🚀 ~ ", dutchPay(150000, 4));
console.log("🚀 ~ ", dutchPay(480000, 4));
