#include<stdio.h>
#include<math.h>
// function to find the square root of a number

double findsqrt(double n);


int main()
{
    int n;
    printf("Enter a number : ");
    scanf("%d",&n);
    printf("Square root of %d is %f",n,findsqrt(n));
    
    
    return 0;
}

double findsqrt(double n)
{
   return sqrt(n);
}