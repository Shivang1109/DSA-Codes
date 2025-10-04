#include<stdio.h>

void revarr(int arr[], int n);

void revarr(int arr[], int n)
{
    for(int i=0;i<(n/2);i++)
    {
        int temp=arr[i];
        arr[i]=arr[n-i-1];
        arr[n-i-1]=temp;
    }
    printf("Reversed array: ");
    for(int i=0;i<n;i++)
    {
        printf("%d ",arr[i]);

}
printf("\n");
}
int main()
{
    int n;
    printf("Enter size of array: ");
    scanf("%d",&n);
    int arr[n];
    printf("Enter elements of array: ");
    for(int i=0;i<n;i++)
    {
        scanf("%d",&arr[i]);
    }
    revarr(arr,n);

    


    return 0;
 }