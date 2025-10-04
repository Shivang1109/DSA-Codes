#include<stdio.h>

int countlen(char arr[]);

int countlen(char arr[])
{
    int count=0;
    for(int i=0;arr[i]!='\0';i++)
    {
        count++;
    }
    return count-1;
}



int main()
{
    char name[30];
    printf("Enter your name: ");
    fgets(name,30,stdin);
    printf("The length of the string is %d",countlen(name));







    return 0;
}

