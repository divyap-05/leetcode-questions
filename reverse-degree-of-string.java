class Solution {
    public int reverseDegree(String s) {
        int sum=0;
        if (s.length()<=0||s.length()>1000)
        return 0;
    for(int i=0;i<s.length();i++)
    {
    
       sum+=(26-((s.charAt(i)-'a')%26))*(i+1);

    }
    return sum;
    }
}
