#include<stdio.h>
#include<string.h>

struct data{
    char name[30];
    int phone;
    char city[30]; 
};
struct fulldata{
    char location[30];
    struct data d1;
};
int main()
    {
        struct fulldata f1={"BBD Campus","Shivang",7096,"Lucknow"};
        printf("Name: %s\nPhone: %d\nCity: %s\nLocation: %s\n",f1.d1.name,f1.d1.phone,f1.d1.city,f1.location);

        
        return 0;
    }
