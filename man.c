#include <stdio.h>
int main(){
    int a, b,sum,dif;
    char CHR[10];
    printf("Enter value of a:\n");
    scanf("%d",&a);
    printf("enter the value of b:\n");
    scanf("%d",&b);
    printf("enter an opperation:\n");
    scanf("%s",&CHR);
    if (CHR == "+")
    {
        /*ADDITION*/
        sum = a + b;
    }
    else if (CHR == "-"){
        /*SUBSTRACCTION*/
        dif = a - b;
    }
    else{
        printf ("invalid function");
    }
    /*outputs*/
    printf("the sum of %d and %d is %d\n",a ,b ,sum);
    printf("the sum of %d and %d is %d \n",a ,b ,dif);
    return 0;
}