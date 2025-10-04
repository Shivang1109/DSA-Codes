// C program to reverse a string using pointers
#include <stdio.h>
#include<string.h>

char *revstr(char str[]);

char *revstr(char str[])
{
    int length=strlen(str);
    for(int i=0; i<(length/2);i++)
    {
        char temp= str[i];
        str[i]=str[length-i-1];
        str[length-i-1]=temp;
    }
    return str;
}

int main() {
    char word[30];
    printf("Enter a word to reverse (lowercase only) : ");
    scanf("%s",word);
    char *revword= revstr(word);
    printf("Reversed word is %s\n",revword);
    

    return 0;
}