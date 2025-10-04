#include<stdio.h>

void prntalph(char *alph);

int main()
{
    char alph[26];
    for(int i=0; i<26; i++)
    {
        alph[i]='A'+i;
    }

prntalph(alph);

    return 0;
}

void prntalph(char *alph)
{
    for(int i=0; i<26; i++)
    {
        printf("%c\t",*(alph+i));
    }
}