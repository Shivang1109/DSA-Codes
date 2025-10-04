#include<stdio.h>

int maxof3(int a, int b, int c );

int main()
{
    int a,b,c;
    printf("Enter three numbers: ");
    scanf("%d%d%d",&a,&b,&c);
    printf("The maximum of the three numbers is: %d",maxof3(a,b,c));

    return 0;
}

int maxof3(int a, int b, int c)
{
if (a>b && a>c)
{
   return a;
}
else if(b>a && b>c)
{
   return b;
}
else
{
    return c;
}
return 0;
}