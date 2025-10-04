#include<stdio.h>

int main()
{
    int n,i=2,prime=1;
    printf("Enter a number : ");
    scanf("%d",&n);
    do{
        if(n%i==0)
        {
            prime=0;
            break;
        }
        i++;
    }while(i<=(n/2));
    if(prime==1)
    {
        printf("%d is a prime number.",n);
    }
    else
    {
         printf("%d is not a prime number.",n);
    }
}