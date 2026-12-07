function maybeFail(shouldFail) {
  return new Promise((resolve, reject) => {
    if (shouldFail) {
      reject(new Error("failed"));
    } else {
      resolve("ok");
    }
  });
}

maybeFail(true).catch((err) => {
  console.error(err.message);
});
