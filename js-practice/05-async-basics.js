/*************************************
********************************
Output : 1: start
         2: keep going
         3: finished waiting
********************************
console.log("1: start");

// do this later and does not stop the below it. That's all "asynchronous" means
setTimeout(() => {
  console.log("3: finished waiting");
}, 2000); // time out for 2sec

console.log("2: keep going");
*************************************/

/* 
   Using awai - you can only use await inside a function marked async. 
   wait(2000) : returns a promise, which is a "ticket" for a result that will arrive later
   await      : pause inside this function until the ticket is ready.
   run        : only run pauses, rest of the program keeps going, which is why "3" prints before "2"
   ***************************************
   Output     : 1: start
                4: This prints right away
                2: after 2 seconds
                3: after 1 second
   ***************************************
*/
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const run = async () => {
  console.log("1: start");
  await wait(2000);
  console.log("2: after 2 seconds");
  await wait(1000);
  console.log("3: after 3 seconds"); // waits for 2seconds, print and then wait for one more second and print
};

run();
console.log("4: This prints right away");
