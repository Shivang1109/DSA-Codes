#include<stdio.h>

void prntadd(int *n);

void prntadd(int *n)
{
    printf("%u\n",n);
}


int main() {
    int n=4;
    printf("%u\n",&n);
    prntadd(&n);
    
    return 0;
}