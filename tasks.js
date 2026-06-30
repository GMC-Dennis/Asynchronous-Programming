function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function iterateWithAsyncAwait(values) {
  for (const value of values) {
    await delay(1000);
    console.log("Task 01 |", value);
  }
}

function fakeAPI() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, username: "jane_doe", email: "jane@example.com" });
    }, 1000);
  });
}

async function awaitCall() {
  console.log("Task 02 | Fetching data...");
  const data = await fakeAPI();
  console.log("Task 02 | Data received:", data);
}

function unreliableAPI(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("503 Service Unavailable"));
      } else {
        resolve({ id: 2, status: "ok", payload: "Hello from the API!" });
      }
    }, 1000);
  });
}

async function awaitCallWithErrorHandling(shouldFail = false) {
  try {
    console.log("Task 03 | Fetching data (will fail:", shouldFail, ")...");
    const data = await unreliableAPI(shouldFail);
    console.log("Task 03 | Success:", data);
  } catch (error) {
    console.error("Task 03 | Oops — could not reach the server. Please try again later.");
    console.error("         (Technical detail:", error.message + ")");
  }
}

async function stepOne() {
  await delay(1000);
  console.log("Task 03 Chain | Step 1 complete: user authenticated");
}

async function stepTwo() {
  await delay(1000);
  console.log("Task 03 Chain | Step 2 complete: profile loaded");
}

async function stepThree() {
  await delay(1000);
  console.log("Task 03 Chain | Step 3 complete: dashboard ready");
}

async function chainedAsyncFunctions() {
  console.log("Task 03 Chain | Starting sequence...");
  await stepOne();
  await stepTwo();
  await stepThree();
  console.log("Task 03 Chain | All steps done!");
}

function apiCallOne() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ source: "API-1", data: "Weather: 24 °C, Sunny" }), 1000);
  });
}

function apiCallTwo() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ source: "API-2", data: "News: Markets close higher" }), 1500);
  });
}

async function concurrentRequests() {
  console.log("Task 04 | Firing both API calls at the same time...");
  const [resultOne, resultTwo] = await Promise.all([apiCallOne(), apiCallTwo()]);
  console.log("Task 04 | Both responses received:");
  console.log("         ", resultOne);
  console.log("         ", resultTwo);
}

async function runAll() {
  const divider = () => console.log("\n" + "─".repeat(52) + "\n");

  console.log("=== TASK 01: Iterate with Async/Await ===");
  await iterateWithAsyncAwait(["apple", "banana", "cherry", "date"]);

  divider();

  console.log("=== TASK 02: Awaiting a Call ===");
  await awaitCall();

  divider();

  console.log("=== TASK 03a: Error Handling (success path) ===");
  await awaitCallWithErrorHandling(false);

  divider();

  console.log("=== TASK 03b: Error Handling (error path) ===");
  await awaitCallWithErrorHandling(true);

  divider();

  console.log("=== TASK 03c: Chained Async Functions ===");
  await chainedAsyncFunctions();

  divider();

  console.log("=== TASK 04: Concurrent Requests ===");
  await concurrentRequests();

  console.log("\nAll tasks complete.");
}

runAll();