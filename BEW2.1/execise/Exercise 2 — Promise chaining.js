function step1() {
  return Promise.resolve(1);
}

function step2(val) {
  return Promise.resolve(val + 2);
}

function step3(val) {
  return Promise.resolve(val * 3);
}

step1()
  .then((res) => step2(res))
  .then((res) => step3(res))
  .then((finalVal) => {
    console.log(finalVal); // 9
  });
