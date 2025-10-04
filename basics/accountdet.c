// Online C compiler to run C program online
#include <stdio.h>
#include<string.h>

struct data{
    int accNo;
    char name[30];
    float balance;
};

void lowbal(int n, char [], float bal);

void lowbal(int n, char name[], float bal)
{
    if(bal<1000.0)
    {
        printf("Account no. is %d, Name is %s\n",n,name);
    }
    else
    {
        printf("Account balance is more than ₹1000.0\n");
    }
}


int main() {
    struct data customers[3];
    for(int i=0;i<3;i++)
    {
        printf("Enter details of customer %d\n",i+1);
        printf("Account no.= ");
        scanf("%d",&customers[i].accNo);
        printf("Name= ");
        scanf("%s",customers[i].name);
        printf("Enter balance: ");
        scanf("%f",&customers[i].balance);
    }
    for(int i=0;i<3;i++){
    lowbal(customers[i].accNo, customers[i].name, customers[i].balance);
    }
    

    return 0;
}