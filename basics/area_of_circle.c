#include<stdio.h>
int main() 
{
    float pi=3.14,area;
    int r;
    printf("Enter the radius: ");
    scanf("%d",&r);
    area= pi*r*r;
    printf("The area of the circle is: %f",area);
    return 0;
    
}