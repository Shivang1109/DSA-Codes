#include<stdio.h>
int main()
{
int i,j,n,prime=1;
printf("Enter a number to check(1-500) : ");
scanf("%d",&n);
if(n>1 && n<=500)
{
    for(j=2;j<=n/2;j++)
    {
        if(n%j==0){
            prime=0;
            break;
        }
    }
    if(prime==1)
{
printf("%d is a prime number",n);
}
else{
    printf("%d is not a prime number",n);
}
}
else{
    printf("Please enter a number between 1 and 500.");
}

return 0;
}
