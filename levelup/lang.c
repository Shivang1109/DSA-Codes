#include<stdio.h>

void namaste();
void bonjour();

int main(){
    char l;
    printf("Enter your language I for Indian, F for French: ");
    scanf("%c", &l);
    if(l=='I'){
        namaste();
    }
    else{
        bonjour();
    }
return 0;
}

void namaste(){
    printf("Namaste\n");
    
}
void bonjour(){
    printf("Bonjour\n");
}    