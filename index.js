function delayedPromise(value, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const promises1 = [
  delayedPromise("Promise 1", 1000),
  delayedPromise("Promise 2", 2000),
  delayedPromise("Promise 3", 1500),
  delayedPromise("Promise 4", 3000),
  delayedPromise("Promise 5", 500),
];

Promise.all(promises1)
  .then((results) => {
    console.log("Результати всіх промісів (Завдання 1):", results);
  })
  .catch((error) => {
    console.error("Помилка:", error);
  });

function randomDelay(value) {
  const delay = Math.floor(Math.random() * (5000 - 1000 + 1)) + 1000; // Від 1000 до 5000 ms
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
}

const promises2 = [
  randomDelay("Promise A"),
  randomDelay("Promise B"),
  randomDelay("Promise C"),
  randomDelay("Promise D"),
  randomDelay("Promise E"),
];

Promise.race(promises2)
  .then((result) => {
    console.log("Результат найшвидшого проміса (Завдання 2):", result);
  })
  .catch((error) => {
    console.error("Помилка:", error);
  });
