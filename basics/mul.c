#include<stdio.h>

int main()
{
    int n,i=1,table,sum=0;
    printf("Enter a number : ");
    scanf("%d",&n);
    while(i<=10)
    {
        table = n*i;
        printf("%d * %d = %d\n",n,i,table);
        i++;
        sum = sum+ table;
    }
    printf("Total Sum is : %d",sum);



    return 0;
}