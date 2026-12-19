/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let d="";
   for(let i=0;i<words.length;i++)
   {
d+=words[i];
if(d===s)
return true;
else if(d.length>s.length)
return false;
   } 
   return false;
};
