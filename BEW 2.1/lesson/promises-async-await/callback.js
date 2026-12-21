function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

// The function passed as the second argument is the callback
greet("John", function () {
  console.log("This is a callback function");
});

function task1(callback) {
  setTimeout(function () {
    console.log("Task 1 completed");
    callback();
  }, 2000);
}

function task2(callback) {
  setTimeout(function () {
    console.log("Task 2 completed");
    callback();
  }, 1000);
}

// This leads to a "pyramid of doom" or "callback hell"
task1(function () {
  task2(function () {
    console.log("All tasks completed");
  });
});
