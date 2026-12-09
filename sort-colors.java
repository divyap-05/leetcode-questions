class Solution {
    public void sortColors(int[] nums) {
      int i;
      int c=0;
      int d=0;
    
     

  
        for(i=0;i<nums.length;i++)
        {if(nums[i]==0)
       {
       c++;}
       else if(nums[i]==1)
      {
      d++;}
      else
      { 
      }}
      
       for(i=0;i<c;i++)
       {nums[i]=0;
       }
       
       for(i=c;i<c+d;i++)
       {nums[i]=1;
    }
       for(i=c+d;i<nums.length;i++)
       {nums[i]=2;}
    }
}
