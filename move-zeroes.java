class Solution {
    public void moveZeroes(int[] nums) {
        int i,j;
        j=0;
        int k=0;
        for(i=0;i<nums.length;i++)
        {
            if(nums[i]==0)
            {
                j++;
            }
            else 
          {  nums[k]=nums[i];
          k++;
          }
        }
          for(i=0;i<j;i++)
          {
            nums[k]=0;
            k++;
          }
        }
    }
