#include<stdio.h>
int main()
{
    char a;
    printf("Enter a character: ");
    scanf("%c",&a);
    if (a>= 48 && a<=57)
    printf("%c is a digit.",a);
    else{
        printf("%c is not a digit.",a);
    }
    return 0;
}