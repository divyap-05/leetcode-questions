/**
 * @param {number} n
 * @return {string}
 */
var countAndSay = function(n) {
    let a=0;

  
    let d='';
let b='1';
   
for(let i=1;i<n;i++)
{d='';
    for(let j=0;j<b.length;j++)
    {a++;
    if(j+1===b.length||b[j]!==b[j+1])
    {d=d+a+b[j];
    a=0;}}

   b=d;}
   return b;};
