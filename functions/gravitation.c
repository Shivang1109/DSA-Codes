#include<stdio.h>

float grvt(float G, float m, float M, float r, float F);

int main()
{
    float G,m,M,r,F;
    printf("Enter the mass of body: ");
    scanf("%f",&m);
    G= 1.2;
    M= 1000000;
    r= 6400;
    printf("The force of gravitation exerted by Earth is : %f", grvt(G,m,M,r,F));




    return 0;
}

float grvt(float G, float m, float M, float r, float F)
{
    F= (G*M*m)/(r*r);
    return F;     

}