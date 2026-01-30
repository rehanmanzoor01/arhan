let i = 82;
if (i >= 90) console.log("A");
else if (i >= 75) console.log("B");
else if (i >= 50) console.log("C");
else console.log("Fail");

let n = 0;
if (n > 0) console.log("Positive");
else if (n < 0) console.log("Negative");
else console.log("Zero");

let a=5,b=9,c=7;
if (a>b && a>c) console.log(a);
else if (b>c) console.log(b);
else console.log(c);

let yrs = 6;
if (yrs > 10) console.log("20%");
else if (yrs > 5) console.log("10%");
else console.log("5%");

let light="yellow";
if (light==="red") console.log("Stop");
else if (light==="yellow") console.log("Wait");
else if (light==="green") console.log("Go");

let m=2;
if (m===2) console.log("28/29 days");
else if ([4,6,9,11].includes(m)) console.log("30 days");
else console.log("31 days");

let amt=700;
if (amt>1000) console.log("20%");
else if (amt>500) console.log("10%");
else console.log("No discount");