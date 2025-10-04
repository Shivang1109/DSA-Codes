#include<stdio.h>
int main()
{
 char ch;
 printf("Enter an character: ");
 scanf("%c",&ch);
 if(ch>=65 && ch<=90)
 {
    printf("%c is a UPPERCASE letter. \n",ch);
 }
 else{
    {
    printf("%c is not a UPPERCASE letter. \n",ch);
 }
 }
return 0;
}