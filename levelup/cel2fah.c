#include<stdio.h>

float tempconv();

int main()
{
    float fah= tempconv();
    printf("The temperature in fahrenheit is %f",fah);
    return 0;


}

float tempconv()
{
    float cel;
    printf("Enter temperature in celcius:");
    scanf("%f",&cel);
    float fah= cel * (9.0/5.0) +32;
    return fah;
}