/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    let alpha="abcdefghijklmnopqrstuvwxyz";
    let dig="0123456789"
    let c=s.toLowerCase();
    let d="";
    for(let i=0;i<c.length;i++)
    {
if(alpha.includes(c[i])||dig.includes(c[i]))
{
    d+=c[i];

}

    }
    let i=0;
   let j=d.length-1;
  while (j>i)
  {
    if(d[i]!==d[j])
    return false;
    else {i++;
    j--;}
  }
  if(j<=i||d.length===0)return true ;
  else return false;

};
