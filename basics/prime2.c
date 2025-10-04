#include<stdio.h>

int main()
{
    int n,i,prime=1;
    printf("Enter a number : ");
    scanf("%d",&n);
    for(i=2;i==(n/2);i++)
    {
        if(n%i==0)
        {
            prime=0;
        }
        else{
            prime=1;
        }
    }
    if(prime==0)
    {
        printf("%d is not a prime number.",n);
    }
    else if(prime==1)
    {
         printf("%d is a prime number.",n);

    }
}