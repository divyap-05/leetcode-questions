class Solution {
    public int sumOfSquares(int[] nums) {
       int sum=0;
       if(nums.length<=0 || nums.length>50)
       return 0;
       for(int i=0;i<nums.length;i++) 
       {if(nums[i]<=0||nums[i]>50)
       return 0;
        if(nums.length%(i+1)==0)
        {
            sum=sum +nums[i]*nums[i];
        }
       }
       return sum;
}}
