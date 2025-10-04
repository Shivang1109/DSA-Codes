#include<stdio.h>

int fact(int n );

int main()
{
  int n=6;
  printf("Factorial of %d is %d",n, fact(n));
  return 0;

}

int fact(int n)
{
    if (n==0)
    return 1;
    int factn_1 = fact(n-1);
    int factn= factn_1 * n;
    return factn;
}