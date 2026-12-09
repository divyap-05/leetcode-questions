class Solution {
    public int[] sortArray(int[] nums) {
        int low=0;
         int[] temp = new int[nums.length];

        int high=nums.length-1;
       
        merge_sort(nums,temp,low,high);
        return nums;
    
    }
        public void merge_sort(int []nums,int []temp,int low,int high)
        { int mid;
        

            if(low<high&& nums.length<=50000 &&nums.length>=1)
            {
            mid=low +(high-low)/2;
            merge_sort(nums,temp,low,mid);
            merge_sort(nums,temp,mid+1,high);
          merge(nums,temp,low,mid,high);
            }
        }
    
public void  merge(int []nums,int []temp,int low,int mid,int high)
{
int i=low;
int j=mid+1;
int n1=mid-low+1;
int n2=high-mid;
int k=0;

while(i<=mid&&j<=high)
{
    if (nums[i]<nums[j])
    {temp[k]=nums[i];
    i++;
    k++;}
    else 
   { temp[k]=nums[j];
    j++;
    k++;}

}
while(i<=mid)
{temp[k]=nums[i];
    i++;
    k++;}
    while(j<=high)
{temp[k]=nums[j];
    j++;
    k++;}
    for(i=0;i<high-low+1;i++)
    {
        nums[low +i]=temp[i];
    }
}}
