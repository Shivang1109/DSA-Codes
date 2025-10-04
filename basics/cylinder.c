#include<stdio.h>

int main()
{
    int r,h;
    float pi=(22.0/7.0),area,volume;
    printf("Enter the radius of circle (in cm): ");
    scanf("%d",&r);
    printf("Enter the height of cylinder (in cm): ");
    scanf("%d",&h);
    area= pi * r * r;
    volume= pi * r * r * h;
    printf("Area of base circle is: %.4f square cm. \n",area);
    printf("Volume of cylinder is: %.4f square cm. \n",volume);



    return 0;
}