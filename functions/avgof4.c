#include<stdio.h>
float average(float a, float b, float c, float d);

 
 
int main()
{
float a,b,c,d;
printf("Enter four numbers : ");
scanf("%f%f%f%f",&a,&b,&c,&d);
printf("Average of four numbers is %.2f", average(a,b,c,d) );
return 0;

}


 float average(float a, float b, float c, float d)
 {
     float avg = (a+b+c+d)/4;
     return avg;
 }