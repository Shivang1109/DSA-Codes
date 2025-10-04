#include<stdio.h>

// WAP to tell whether temp is HOT or COLD using functions

int hotcold(int temp);

int main()
{
    int temp;
    printf("Enter the Temperature ( in degree Celsius ) : ");
    scanf("%d",&temp);
    hotcold(temp);



    return 0;
}

int hotcold(int temp)
{
if(temp<=20)
{
    printf("Temperature is COLD\n");
}
else if(temp>20 && temp<=30)
{
    printf("Temperature is MODERATE\n");
}
else if(temp>30)
{
    printf("Temperature is HOT\n");
}
return 0;
}