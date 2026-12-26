/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    let a=new Array(101).fill('off');
    let ans =[];
for(let i=0;i<bulbs.length;i++)
{
    if (a[bulbs[i]]==='off')
    a[bulbs[i]]='on';
    else 
    a[bulbs[i]]='off';
}
for(let i=1;i<101;i++)
{
    if( a[i]==='on')
    ans.push(i);
}
return ans;
};
