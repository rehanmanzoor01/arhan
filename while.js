{
  let i = 1;
  while (i <= 5) {
    console.log(i);
    i++;
  }
}

{
  let i = 1, sum = 0;
  while (i <= 10) {
    sum += i;
    i++;
  }
  console.log(sum);
}

{
  let i = 1;
  while (i <= 15) {
    console.log(i);
    i += 2;
  }
}

{
  let i = 5;
  while (i > 0) {
    console.log(i);
    i--;
  }
}

{
  let i = 1;
  while (i <= 10) {
    console.log(4 * i);
    i++;
  }
}

{
  let n = 1234, rev = 0;
  while (n > 0) {
    rev = rev*10 + (n % 10);
    n = Math.floor(n/10);
  }
  console.log(rev);
}


{
  let base = 2, exp = 3, result = 1;
  while (exp > 0) {
    result *= base;
    exp--;
  }
  console.log(result);
}