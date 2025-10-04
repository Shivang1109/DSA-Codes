#include<stdio.h>

float marks( float m, float s, float sn);

int main()
{
    int s,m,sn;
     printf("Enter Science Marks :" );
     scanf("%d",&s);
     printf("Enter Maths Marks :" );
     scanf("%d",&m);
     printf("Enter Sanskrit Marks :" );
     scanf("%d",&sn);
    float Percentage= marks(m,s,sn);
    printf("Percentage of stuident is = %.2f",Percentage);
    return 0;
}

float marks( float m, float s, float sn)
{
    float Percentage;
    Percentage = (s+m+sn)/300.0 * 100;
    return Percentage;
}