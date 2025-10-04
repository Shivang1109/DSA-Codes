#include<stdio.h>
int main()
{
    int m;
    printf("Enter the marks of the student: ");
    scanf("%d",&m);
    if(m<30 && m>0)
    {
        printf("Grade is C");
    }
    else if(m<70 && m>=30)
    {
        printf("Grade is B");
    }
    else if(m<90 && m>=70)
    {
        printf("Grade is A");
    }
    else if(m<100 && m>=90)
    {
        printf("Grade is A+");
    }
    else {
        printf("Invalid marks");
    }
 return 0;
}