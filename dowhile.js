{
  let i = 1;
  do {
    console.log(i);
    i++;
  } while (i <= 5);
}

{
  let i = 1, sum = 0;
  do {
    sum += i;
    i++;
  } while (i <= 5);
  console.log(sum);
}

{
  let i = 2;
  do {
    console.log(i);
    i += 2;
  } while (i <= 20);
}

{
  let i = 1;
  do {
    console.log("Run once minimum");
    i++;
  } while (i <= 1);
}

{
  let i = 1;
  do {
    console.log(6 * i);
    i++;
  } while (i <= 10);
}

{
  let n = 7890, c = 0;
  do {
    c++;
    n = Math.floor(n/10);
  } while (n > 0);
  console.log(c);
}

{
  let i = 1, sum = 0;
  do {
    sum += i;
    i++;
  } while (i <= 3);
  console.log(sum);
}