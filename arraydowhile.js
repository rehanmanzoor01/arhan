{
  let arr = [10, 20, 30, 40];
  let i = 0;

  do {
    console.log(arr[i]);
    i++;
  } while (i < arr.length);
}
{
  let arr = [1, 2, 3, 4, 5];
  let i = 0, sum = 0;

  do {
    sum += arr[i];
    i++;
  } while (i < arr.length);

  console.log("Sum =", sum);
}

{
  let arr = [2, 5, 8, 11, 14];
  let i = 0, count = 0;

  do {
    if (arr[i] % 2 === 0) count++;
    i++;
  } while (i < arr.length);

  console.log("Even count =", count);
}

{
  let arr = [7, 3, 15, 9];
  let i = 0;
  let max = arr[0];

  do {
    if (arr[i] > max) max = arr[i];
    i++;
  } while (i < arr.length);

  console.log("Max =", max);
}

{
  let arr = [4, 8, 12, 16];
  let target = 12;
  let i = 0, found = false;

  do {
    if (arr[i] === target) {
      found = true;
      break;
    }
    i++;
  } while (i < arr.length);

  console.log(found ? "Found" : "Not Found");
}