#include<stdio.h>

void swap(int *a, int *b);

int main()
{
 int x=10, y=20;
    printf("Before swap: x=%d\t y=%d\n",x,y);
    swap(&x,&y);
    printf("After swap: x=%d\t y=%d\n",x,y);
    



    return 0;
}

void swap(int *a, int *b)
{
    int temp;
    temp=*a;
    *a=*b;
    *b=temp;
    printf("Under function: x=%d\t y=%d\n",*a,*b);

}
