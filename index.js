let a=20,b=7,c=2,d=9,e=6,m=4,n=8,p=1,q=6,r=10,x=15,y=21;

// 1. r = a + b - c * d
let t1 = c * d;
let t2 = a + b;
let t3 = t2 - t1;
r = t3;
console.log(r);

// 2. x = (m * n) / (p + q) - r
t1 = m * n;
t2 = p + q;
t3 = t1 / t2;
t4 = t3 - r;
x = t4;
console.log(x);

// 3. total = (a + b + c) * (d - e)
t1 = a + b;
t2 = t1 + c;
t3 = d - e;
t4 = t2 * t3;
let total = t4;
console.log(total);

// 4. val = a * (b + c / d) - e
t1 = c / d;
t2 = b + t1;
t3 = a * t2;
t4 = t3 - e;
let val = t4;
console.log(val);

// 5. z = (x + y) * (a - b) / (c + d)
t1 = x + y;
t2 = a - b;
t3 = t1 * t2;
t4 = c + d;
t5 = t3 / t4;
let z = t5;
console.log(z);