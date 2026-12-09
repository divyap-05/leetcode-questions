class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) {
        int i=0,j=0,k=0;
        int[]nums3=new int[m+n];
        while(i<m&&j<n)
        {if (nums1[i]<=nums2[j])
        {nums3[k]=nums1[i];
        i++;}
        else 
       { nums3[k]=nums2[j];
        j++;}
        k++;}
        while(i<m)
        {nums3[k]=nums1[i];
        i++;
        k++;}
         while(j<n)
        {nums3[k]=nums2[j];
        j++;
        k++;}
        for( i=0;i<m+n;i++)
        {nums1[i]=nums3[i];}
        String a = Arrays.toString(nums1);
        
    }
    public static void main(String[]args)
    {Scanner sc = new Scanner (System.in);
    Solution b=new Solution();
   int  m=sc.nextInt();
   int  n=sc.nextInt();
   int []nums1= new int[m+n];
    for(int i=0;i<m;i++)
    {nums1[i]=sc.nextInt();
    }
     
    int []nums2=new int[n];
  for(int i=0;i<n;i++)
    {nums2[i]=sc.nextInt();
    }
    b.merge(nums1,m,nums2,n);}
}
