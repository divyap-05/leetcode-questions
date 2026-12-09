class Solution {
    public int[] resultArray(int[] nums) {
      int i;
      int []num1=new int[nums.length];
      int [] num2=new int [nums.length];
        

num1[0]=nums[0];
num2[0]=nums[1];
int j=1;
int k=1;
for(i=2;i<nums.length;i++)
{
if( num1[j-1]>num2[k-1])
{
    num1[j]=nums[i];
    j++;}
    else
   { num2[k]=nums[i];
    k++;}
}




for(i=0;i<k;i++)
{
   num1[j]=num2[i];
    j++;
    
}
return num1;

}
    }
