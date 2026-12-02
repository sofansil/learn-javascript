const add = (a, b) => {
  return   a + b;
}

console.log(add(2, 3));


console.log("---------------- Quiz 완료 (1)");

const minus = (a, b) => {
  return a - b;
}
console.log(minus(5, 3));

console.log("---------------- Quiz 완료 (2)");

const introduce = (name, age) => {
  return `안녕하세요, 제 이름은 ${name}이고 나이는 ${age}살입니다.`;
}

console.log(introduce("Yunseul", 25));

console.log("---------------- Quiz 완료 (3)");

const orderSandwich = (type) => {
  let filling;
  if (type === 'vegan') {
    filling = '🥖 + 🥬 + 🍅 + 🥑 + 🥒';
  } else if (type === 'basic') {
    filling = '🥖 + 🥬 + 🍅 + 🧀 + 🥓';
  } else {
    filling = '🥖 + 🥬 + 🍅 + 🧀 + 🥓';
  }
  return filling;
}

console.log("기본 샌드위치 주문: " + orderSandwich());
console.log("기본 샌드위치 주문: " + orderSandwich('basic'));
console.log("비건 샌드위치 주문: " + orderSandwich('vegan'));

console.log("---------------- Quiz 완료 (4)");

for (let i = 5; i >= 1; i--) {
  console.log("예상 출력 : " + i)
}

console.log("---------------- Quiz 완료 (5)");