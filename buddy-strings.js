/**
 * @param {string} s
 * @param {string} goal
 * @return {boolean}
 */
var buddyStrings = function(s, goal) {
    let c1="";
    let c2;
    let c3;
    let c4;
    let c=0;

    if(s.length!==goal.length)
    return false;
  for(let i=0;i<s.length;i++)
  {
    if(s[i]!==goal[i])
{
    c++;
    if (c1==="")
   { c1=s[i];
   c3=goal[i];}
    else {c2=s[i];
    c4=goal[i];
}

  }}

if(s===goal)
{
let a =new Set(s.split(""))
if(a.size<s.length)
return true;
}
  if(c===2)
  {
  if(c1===c4&&c2===c3)
  return true }

  return false;
};
