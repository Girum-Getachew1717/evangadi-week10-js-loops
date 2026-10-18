// Decision loops

// for loop
// syntax: for (initialization; condition; update)

function greeting() {
  for (let i = 1; i <= 5; i++) {
    console.log(i + " Hello");
  }
}

greeting();

// for loop with arguments
function print(start, end) {
  for (let i = start; i <= end; i++) {
    console.log("printing page number " + i);
  }
}
print(99, 104);

// for loop with array
function listElements(someNumbers) {
  console.log(someNumbers);
  for (let i = 0; i < someNumbers.length; i++) {
    console.log("element " + someNumbers[i]);
  }
}

listElements([1, 2, 3, 56, 78, 67, 54, 12, 34, 45]);

// while loop
function printNumber() {
  let i = 0;
  while (i <= 5) {
    console.log("The value of i is: ", i);
    i++;
  }
}
printNumber();

// while loop - sum example
function addUpp(num) {
  let i = 1;
  let sum = 0;
  while (i <= num) {
    sum = sum + i;
    i++;
  }
  return sum;
}
console.log(addUpp(4));
