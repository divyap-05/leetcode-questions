import java.util.*;
class Solution {
    public int[] twoSum(int[] nums, int target) {
int n=nums.length;
       for(int i=0;i<n;i++)
       {for(int j=i+1;j<n;j++)
       {if(nums[i]+nums[j]==target)
       {int []ind;
      ind=new int[2];
       ind[0]=i;
       ind[1]=j;
return ind;       }

}    }return new int[]{-1,-1};}
  
     public static void main()

    { Scanner sc = new Scanner(System.in);
        int n =sc.nextInt();
    int i;
    int[]nums=new int[n];

    for(i=0;i<n;i++)
    {nums[i]=sc.nextInt();
    }
    int target=sc.nextInt();
Solution s = new Solution();
System.out.println(s.twoSum(nums,target));
    }
}
