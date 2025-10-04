#include <stdio.h>

float Productprice; 

void price();

int main()
{
    printf("Enter product price: ");
    scanf("%f", &Productprice);

    price();
    printf("Product price is %f \n ", Productprice);
    return 0;
}

void price()
{
    float finalPrice = Productprice + (0.18 * Productprice);
    printf("The final price with 18%% GST is %.2f\n", finalPrice); 
}
