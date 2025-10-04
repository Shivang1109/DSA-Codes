#include<stdio.h>
#include<math.h>

double ownpow(double n, double e);

int main()
{
double n, e;
printf("Enter a number: ");
scanf("%lf",&n);
printf("Enter an exponent: ");
scanf("%lf",&e);
printf("The result is: %lf\n",ownpow(n,e));
return 0;
}



double ownpow(double n, double e)
{
return pow(n,e);
}