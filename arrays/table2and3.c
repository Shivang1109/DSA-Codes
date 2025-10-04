#include<stdio.h>

int main()
{ int i,j,table[20][20];
    for(i=1;i<16;i++)
    {
        for(j=1;j<11;j++)
        {
            table[i][j]=(i)*(j);
        }
    }
    for(i=1;i<16;i++)
    {
        for(j=1;j<11;j++)
        {
            printf("%d\t",table[i][j]);
        }
        printf("\n");
    }
     return 0;
}