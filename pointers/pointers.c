#include<stdio.h>

int main()
{
    int age=22;
    int *ptr= &age;
    printf("Value of age: %d\n", age);
    printf("Address of age: %p\n", &age);
    printf("Value of ptr (Address of age): %d\n", ptr);
    printf("Address of ptr: %p\n", &ptr);
    printf("Value pointed to by ptr: %d\n", *ptr);      







    return 0;
}
    