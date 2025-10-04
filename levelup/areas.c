#include<stdio.h>
#include<math.h>

void circle();
void rectangle();
void square();

int main()
{
    circle();
    rectangle();
    square();
    return 0;
}

void circle()
{
    float r;
    printf("Enter the radius of the circle: ");
    scanf("%f",&r);
    printf("The area of the circle is: %f\n",3.14*r*r);
    printf("The perimeter of the circle is: %f\n",2*3.14*r);

}

void rectangle()
{
    float l,b;
    printf("Enter the length of the rectangle: ");
    scanf("%f",&l);
    printf("Enter the breadth of the rectangle: ");
    scanf("%f",&b);
    printf("The area of the rectangle is: %f\n",l*b);
    printf("The perimeter of the rectangle is: %f\n",2*(l+b));

}

void square()
{
    float s;
    printf("Enter the side of the square: ");
    scanf("%f",&s);
    printf("The area of the square is: %f\n",s*s);
    printf("The perimeter of the square is: %f\n",4*s);

}