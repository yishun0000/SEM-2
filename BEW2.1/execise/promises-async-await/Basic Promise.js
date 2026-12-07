function delay(ms = 2000) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("done");
    }, ms);
  });
}

delay(2000).then((res) => {
  console.log(res);
});
