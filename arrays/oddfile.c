// Online C compiler to run C program online
#include <stdio.h>
#include<string.h>
int main() 
{
    FILE *fptr;
    fptr=fopen("ODD.txt","w");
    int n;
    printf("Enter the value of n:");
    scanf("%d",&n);
    
    for(int i=1;i<=n;i++)
    {
        if(i%2!=0)
        {
        fprintf(fptr,"%d\n",i);
        }
    }
    fclose(fptr);
    

    return 0;
}