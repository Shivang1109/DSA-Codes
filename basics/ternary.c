#include<stdio.h>
int main()
{
    int m;
    printf("Enter the marks of the student: ");
    scanf("%d",&m);
    m>30 && m<100 ?printf("Pass"):printf("Fail");
    return 0;
}