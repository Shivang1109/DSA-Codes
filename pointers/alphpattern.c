#include <stdio.h>

int main() {
    char last, ch;
    int i, j;

    printf("Enter the last alphabet (A-Z): ");
    scanf(" %c", &last);

    if(last < 'A' || last > 'Z') {
        printf("Please enter a valid uppercase letter (A-Z).\n");
        return 0;
    }

    for (i = 'A'; i <= last; i++) {
        ch = 'A';
        for (j = 'A'; j <= i; j++) {
            printf("%c ", ch);
            ch++;
        }
        printf("\n");
    }

    return 0;
}
