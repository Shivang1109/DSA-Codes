#include<stdio.h>
int main()
{
    int n;
    printf("Enter a number to check: ");
    scanf("%d", &n);
    if (n>9 && n<100)
    {
        printf("TRUE");
    }
    else 
    {
        printf("FALSE");
    }
    return 0;
}