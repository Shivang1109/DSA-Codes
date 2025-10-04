#include <stdio.h>

int main() {
    int i, n;
    int first = 0, second = 1, next;

    printf("Enter the number of terms to print: ");
    scanf("%d", &n);

    if (n <= 0) {
        printf("Fibonacci sequence: (none)\n");
        return 0;
    }

    printf("Fibonacci sequence: ");

    for (i = 1; i <= n; i++) {
        printf("%d ", first);
        next = first + second;
        first = second;
        second = next;
    }

    printf("\n");
    return 0;
}
