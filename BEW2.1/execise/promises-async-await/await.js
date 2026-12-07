async function run() {
  try {
    const a = await step1();
    const b = await step2(a);
    const c = await step3(b);
    return c;
  } catch (err) {
    console.error(err.message);
    throw err;
  }
}

run().then((res) => {
  if (res !== undefined) {
    console.log(res);
  }
});
