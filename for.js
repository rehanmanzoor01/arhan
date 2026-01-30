{
  for (let i = 1; i <= 10; i++) console.log(i);
}

{
  for (let i = 2; i <= 20; i += 2) console.log(i);
}

{
  let sum = 0;
  for (let i = 1; i <= 5; i++) sum += i;
  console.log(sum);
}

{
  let n = 3;
  for (let i = 1; i <= 10; i++)
    console.log(n * i);
}

{
let f = 1;
  for (let i = 1; i <= 5; i++) f *= i;
  console.log(f);
}

{
  for (let i = 10; i >= 1; i--) console.log(i);
}

{
  let n = 12345, count = 0;
  for (; n > 0; n = Math.floor(n/10)) count++;
  console.log(count);
}