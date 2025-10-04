#include<stdio.h>


int main()
{
    int age=22;
    int *ptr=&age;
    int **ptr2=&ptr;
    int ***ptr3=&ptr2;
    printf("%d\n",***ptr3);
    printf("%d\n",**ptr2);
    printf("%d\n",*ptr);
    printf("%d\n",age);
    printf("%p\n",&age);
    printf("%p\n",*ptr);    
    printf("%p\n",**ptr2);
    printf("%p\n",***ptr3);


    return 0;
}