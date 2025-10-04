#include<stdio.h>

void maxnum(int *a, int *b, int *max);





int main()
{
int a=22, b=33, max;
maxnum(&a,&b,&max);
printf("Maximum number is: %d\n",max);



    return 0;
}

void maxnum(int *a, int *b, int *max)
{
    if(*a>*b)
    {
        *max=*a;
    }
    else
    {
        *max=*b;
    }
}