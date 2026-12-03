function randomMs(min = 300, max = 1200) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function fetchA() {
  return delay(randomMs()).then(() => "A");
}

function fetchB() {
  return delay(randomMs()).then(() => "B");
}

function fetchC() {
  return delay(randomMs()).then(() => "C");
}

async function runSequential() {
  const a = await fetchA();
  const b = await fetchB();
  const c = await fetchC();
  return `${a}${b}${c}`;
}

async function runParallel() {
  const [a, b, c] = await Promise.all([fetchA(), fetchB(), fetchC()]);
  return `${a}${b}${c}`;
}

async function compare() {
  const startSeq = performance.now();
  const seqRes = await runSequential();
  const seqTime = performance.now() - startSeq;

  const startPar = performance.now();
  const parRes = await runParallel();
  const parTime = performance.now() - startPar;

  console.log(`Sequential: ${seqRes} (${seqTime.toFixed(0)}ms)`);
  console.log(`Parallel: ${parRes} (${parTime.toFixed(0)}ms)`);
}

compare();
