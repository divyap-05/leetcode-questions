/**
 * @param {string} word
 * @return {boolean}
 */
var detectCapitalUse = function(word) {
    let alpha="abcdefghijklmnopqrstuvwxyz";
    let beta=alpha.toUpperCase();
    if(alpha.includes(word[0]))
    {
        for(let i=1;i<word.length;i++)
        {
            if(!alpha.includes(word[i]))
            return false;
        }
        return true;

    }
  let allUpper=true;
  let allLower=true;
    for(let i=1;i<word.length;i++)
    {
        if(!beta.includes(word[i]))
      allUpper=false;
    }
   
 for(let i=1;i<word.length;i++)
    {
        if(!alpha.includes(word[i]))
      allLower=false;
    }
   return allUpper||allLower;
};
