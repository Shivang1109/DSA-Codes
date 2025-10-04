#include<stdio.h>
int main()
{
    int aadhar[5];
    int *ptr=&aadhar[0];
    for(int i=0; i<5; i++)
    {
        printf("Enter aadhar number %d: ",i);
        scanf("%d",&aadhar[i]);  
    }
    for(int i=0; i<5; i++)
    {
        printf("Aadhar number %d is: %d\n",i,aadhar[i]);
    }
}