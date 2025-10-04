// Online C compiler to run C program online
#include <stdio.h>


int main() 
{
   int number=35;
   int count=0;
   int guessed=0;
   printf("Maximum no. of guesses is 10.\n");
   while(count<10)
   {
       int yournum;
       printf("Enter your number: ");
       scanf("%d",&yournum);
       count++;
       if(yournum>number)
       {
           printf("Lower\n");
       }
       else if(yournum<number)
       {
           printf("Higher\n");
       }
       else if(yournum==number)
       {
           guessed=1;
           break;
       }
       
   }
   if(guessed==1)
   {
       printf("You guessed it right and took %d guesses.",count);
   }
   else
   {
       printf("Sorry! Your attempts are over.");
   }
    
    

    return 0;
}