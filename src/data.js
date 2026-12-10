import sourcePrograms from './sourcePrograms.js';
export const programs = [
  {
    "id": 1,
    "title": "Hello World",
    "category": "Basics",
    "description": "Print a greeting using printf.",
    "code": "#include <stdio.h>\nint main(void) {\n    printf(\"Hello World!\\n\");\n    return 0;\n}"
  },
  {
    "id": 2,
    "title": "Arithmetic Operations",
    "category": "Basics",
    "description": "Perform addition, subtraction, multiplication, division and modulus.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    printf(\"Addition = %d\\n\", a + b);\n    printf(\"Subtraction = %d\\n\", a - b);\n    printf(\"Multiplication = %d\\n\", a * b);\n    if (b != 0) {\n        printf(\"Division = %d\\n\", a / b);\n        printf(\"Modulus = %d\\n\", a % b);\n    }\n    return 0;\n}"
  },
  {
    "id": 3,
    "title": "Swap Without Third Variable",
    "category": "Basics",
    "description": "Swap two integers without using a temporary variable.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    a = a + b; b = a - b; a = a - b;\n    printf(\"a = %d\\nb = %d\\n\", a, b);\n    return 0;\n}"
  },
  {
    "id": 4,
    "title": "Celsius to Fahrenheit",
    "category": "Basics",
    "description": "Convert Celsius temperature to Fahrenheit.",
    "code": "#include <stdio.h>\nint main(void) {\n    float c;\n    scanf(\"%f\", &c);\n    printf(\"Temperature in Fahrenheit = %.2f\\n\", (c * 9 / 5) + 32);\n    return 0;\n}"
  },
  {
    "id": 5,
    "title": "Fahrenheit to Celsius",
    "category": "Basics",
    "description": "Convert Fahrenheit temperature to Celsius.",
    "code": "#include <stdio.h>\nint main(void) {\n    float f;\n    scanf(\"%f\", &f);\n    printf(\"Temperature in Celsius = %.2f\\n\", (f - 32) * 5 / 9);\n    return 0;\n}"
  },
  {
    "id": 6,
    "title": "Area of Rectangle",
    "category": "Basics",
    "description": "Calculate rectangle area from length and width.",
    "code": "#include <stdio.h>\nint main(void) {\n    float length, width;\n    scanf(\"%f %f\", &length, &width);\n    printf(\"Area of rectangle = %.2f\\n\", length * width);\n    return 0;\n}"
  },
  {
    "id": 7,
    "title": "Simple Interest",
    "category": "Basics",
    "description": "Calculate simple interest using amount, rate and time.",
    "code": "#include <stdio.h>\nint main(void) {\n    float amount, rate, time;\n    scanf(\"%f %f %f\", &amount, &rate, &time);\n    printf(\"Interest = %.2f\\n\", (amount * rate * time) / 100);\n    return 0;\n}"
  },
  {
    "id": 8,
    "title": "Even or Odd",
    "category": "Conditions",
    "description": "Check whether an integer is even or odd.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n; scanf(\"%d\", &n);\n    if (n % 2 == 0) printf(\"Number is Even\\n\");\n    else printf(\"Number is Odd\\n\");\n    return 0;\n}"
  },
  {
    "id": 9,
    "title": "Positive or Negative",
    "category": "Conditions",
    "description": "Classify a number as positive, negative or zero.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n; scanf(\"%d\", &n);\n    if (n > 0) puts(\"Number is Positive\");\n    else if (n < 0) puts(\"Number is Negative\");\n    else puts(\"Number is Zero\");\n    return 0;\n}"
  },
  {
    "id": 10,
    "title": "Largest of Three Numbers",
    "category": "Conditions",
    "description": "Find the largest of three integers using nested if-else.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a,b,c,largest; scanf(\"%d %d %d\",&a,&b,&c);\n    if (a > b) { if (a > c) largest=a; else largest=c; }\n    else { if (b > c) largest=b; else largest=c; }\n    printf(\"Largest number = %d\\n\", largest);\n    return 0;\n}"
  },
  {
    "id": 11,
    "title": "Grade Using If-Else Ladder",
    "category": "Conditions",
    "description": "Assign a grade based on marks.",
    "code": "#include <stdio.h>\nint main(void) {\n    int marks; scanf(\"%d\",&marks);\n    if (marks >= 80) puts(\"Grade = A\");\n    else if (marks >= 60) puts(\"Grade = B\");\n    else if (marks >= 50) puts(\"Grade = C\");\n    else if (marks >= 40) puts(\"Grade = D\");\n    else puts(\"Grade = F\");\n    return 0;\n}"
  },
  {
    "id": 12,
    "title": "BMI Calculator",
    "category": "Conditions",
    "description": "Calculate BMI from weight and height.",
    "code": "#include <stdio.h>\nint main(void) {\n    float weight,height; scanf(\"%f %f\",&weight,&height);\n    if (height <= 0) return 0;\n    float bmi = weight / (height * height);\n    printf(\"BMI = %.2f\\n\",bmi);\n    if (bmi < 18.5) puts(\"Underweight\");\n    else if (bmi < 25) puts(\"Normal\");\n    else if (bmi < 30) puts(\"Overweight\");\n    else puts(\"Obese\");\n    return 0;\n}"
  },
  {
    "id": 13,
    "title": "Number, Square and Cube",
    "category": "Loops",
    "description": "Print each number from 1 to N with its square and cube.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n; scanf(\"%d\",&n);\n    printf(\"Number\\tSquare\\tCube\\n\");\n    for (int i=1;i<=n;i++) printf(\"%d\\t%d\\t%d\\n\",i,i*i,i*i*i);\n    return 0;\n}"
  },
  {
    "id": 14,
    "title": "Odd Numbers from 1 to N",
    "category": "Loops",
    "description": "Display all odd numbers from 1 through N.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n; scanf(\"%d\",&n);\n    for (int i=1;i<=n;i++) if (i%2!=0) printf(\"%d \",i);\n    printf(\"\\n\"); return 0;\n}"
  },
  {
    "id": 15,
    "title": "Multiplication Table",
    "category": "Loops",
    "description": "Print the multiplication table of a number up to 10.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n; scanf(\"%d\",&n);\n    for (int i=1;i<=10;i++) printf(\"%d x %d = %d\\n\",n,i,n*i);\n    return 0;\n}"
  },
  {
    "id": 16,
    "title": "Extract Digits Right to Left",
    "category": "Loops",
    "description": "Print digits from the rightmost digit to the left.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n; scanf(\"%d\",&n);\n    if (n==0) printf(\"0\");\n    while (n>0) { printf(\"%d \",n%10); n/=10; }\n    printf(\"\\n\"); return 0;\n}"
  },
  {
    "id": 17,
    "title": "Sum of Digits",
    "category": "Loops",
    "description": "Find the sum of all digits in an integer.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,sum=0; scanf(\"%d\",&n);\n    if(n<0)n=-n;\n    while(n>0){sum+=n%10;n/=10;}\n    printf(\"Sum of digits = %d\\n\",sum); return 0;\n}"
  },
  {
    "id": 18,
    "title": "Palindrome Number",
    "category": "Loops",
    "description": "Check whether a number reads the same in reverse.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,original,reverse=0; scanf(\"%d\",&n); original=n;\n    while(n>0){reverse=reverse*10+n%10;n/=10;}\n    if(original==reverse) puts(\"Number is Palindrome\");\n    else puts(\"Number is not Palindrome\");\n    return 0;\n}"
  },
  {
    "id": 19,
    "title": "Armstrong Number",
    "category": "Loops",
    "description": "Check a three-digit Armstrong number using the sum of cubes.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,original,sum=0; scanf(\"%d\",&n); original=n;\n    while(n>0){int d=n%10;sum+=d*d*d;n/=10;}\n    if(sum==original) puts(\"Number is Armstrong\");\n    else puts(\"Number is not Armstrong\");\n    return 0;\n}"
  },
  {
    "id": 20,
    "title": "Perfect Number",
    "category": "Loops",
    "description": "Check whether the sum of proper divisors equals the number.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,sum=0; scanf(\"%d\",&n);\n    for(int i=1;i<n;i++) if(n%i==0) sum+=i;\n    if(n>0 && sum==n) puts(\"Number is Perfect\");\n    else puts(\"Number is not Perfect\");\n    return 0;\n}"
  },
  {
    "id": 21,
    "title": "Maximum, Minimum, Sum and Average",
    "category": "Number Logic",
    "description": "Read integers until -1 and calculate summary statistics.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,min=0,max=0,sum=0,count=0;\n    while(scanf(\"%d\",&n)==1 && n!=-1){\n        if(count==0) min=max=n;\n        if(n<min)min=n; if(n>max)max=n;\n        sum+=n; count++;\n    }\n    if(count){printf(\"Maximum = %d\\nMinimum = %d\\nSum = %d\\nAverage = %.2f\\n\",max,min,sum,(float)sum/count);}\n    return 0;\n}"
  },
  {
    "id": 22,
    "title": "Extract Digits Left to Right",
    "category": "Number Logic",
    "description": "Display digits in their original left-to-right order.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,divisor=1; scanf(\"%d\",&n);\n    if(n==0){puts(\"0\");return 0;}\n    while(n/divisor>=10) divisor*=10;\n    while(divisor>0){printf(\"%d \",n/divisor);n%=divisor;divisor/=10;}\n    printf(\"\\n\");return 0;\n}"
  },
  {
    "id": 23,
    "title": "Number in Text Form",
    "category": "Number Logic",
    "description": "Print each digit as an English word.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,d,div=1; const char *words[]={\"ZERO\",\"ONE\",\"TWO\",\"THREE\",\"FOUR\",\"FIVE\",\"SIX\",\"SEVEN\",\"EIGHT\",\"NINE\"};\n    scanf(\"%d\",&n); if(n==0){puts(\"ZERO\");return 0;}\n    while(n/div>=10)div*=10;\n    while(div){d=n/div;printf(\"%s \",words[d]);n%=div;div/=10;}\n    printf(\"\\n\");return 0;\n}"
  },
  {
    "id": 24,
    "title": "Form Number Using Sentinel -1",
    "category": "Number Logic",
    "description": "Build a number by entering digits until -1 is entered.",
    "code": "#include <stdio.h>\nint main(void) {\n    int digit,number=0;\n    while(scanf(\"%d\",&digit)==1 && digit!=-1) number=number*10+digit;\n    printf(\"Number = %d\\n\",number); return 0;\n}"
  },
  {
    "id": 25,
    "title": "Decimal to Binary",
    "category": "Number Systems",
    "description": "Convert a non-negative decimal integer to binary.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,binary[32],i=0; scanf(\"%d\",&n);\n    if(n==0){puts(\"Binary = 0\");return 0;}\n    while(n>0){binary[i++]=n%2;n/=2;}\n    printf(\"Binary = \");\n    while(i>0)printf(\"%d\",binary[--i]);\n    printf(\"\\n\");return 0;\n}"
  },
  {
    "id": 26,
    "title": "Binary to Decimal",
    "category": "Number Systems",
    "description": "Convert a binary number to decimal.",
    "code": "#include <stdio.h>\nint main(void) {\n    long long n; int decimal=0,power=1; scanf(\"%lld\",&n);\n    while(n>0){int digit=n%10;if(digit>1)return 0;decimal+=digit*power;power*=2;n/=10;}\n    printf(\"Decimal = %d\\n\",decimal);return 0;\n}"
  },
  {
    "id": 27,
    "title": "Octal to Decimal",
    "category": "Number Systems",
    "description": "Convert an octal number to decimal.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,decimal=0,power=1; scanf(\"%d\",&n);\n    while(n>0){int d=n%10;if(d>7)return 0;decimal+=d*power;power*=8;n/=10;}\n    printf(\"Decimal = %d\\n\",decimal);return 0;\n}"
  },
  {
    "id": 28,
    "title": "Decimal to Octal",
    "category": "Number Systems",
    "description": "Convert a decimal integer to octal.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,digits[32],i=0; scanf(\"%d\",&n);\n    if(n==0){puts(\"Octal = 0\");return 0;}\n    while(n>0){digits[i++]=n%8;n/=8;}\n    printf(\"Octal = \");while(i)printf(\"%d\",digits[--i]);\n    printf(\"\\n\");return 0;\n}"
  },
  {
    "id": 29,
    "title": "Binary to Octal",
    "category": "Number Systems",
    "description": "Convert a binary number to octal through decimal.",
    "code": "#include <stdio.h>\nint main(void) {\n    long long n; int dec=0,p=1,oct[32],i=0; scanf(\"%lld\",&n);\n    while(n>0){int d=n%10;if(d>1)return 0;dec+=d*p;p*=2;n/=10;}\n    if(dec==0){puts(\"Octal = 0\");return 0;}\n    while(dec){oct[i++]=dec%8;dec/=8;}\n    printf(\"Octal = \");while(i)printf(\"%d\",oct[--i]);\n    printf(\"\\n\");return 0;\n}"
  },
  {
    "id": 30,
    "title": "Octal to Binary",
    "category": "Number Systems",
    "description": "Convert an octal number to binary through decimal.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,dec=0,p=1,bits[32],i=0; scanf(\"%d\",&n);\n    while(n>0){int d=n%10;if(d>7)return 0;dec+=d*p;p*=8;n/=10;}\n    if(dec==0){puts(\"Binary = 0\");return 0;}\n    while(dec){bits[i++]=dec%2;dec/=2;}\n    printf(\"Binary = \");while(i)printf(\"%d\",bits[--i]);\n    printf(\"\\n\");return 0;\n}"
  },
  {
    "id": 31,
    "title": "Prime Number",
    "category": "Advanced Logic",
    "description": "Determine whether a number is prime.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,prime=1; scanf(\"%d\",&n);\n    if(n<=1)prime=0;\n    for(int i=2;i*i<=n;i++)if(n%i==0){prime=0;break;}\n    if(prime)puts(\"Number is Prime\");else puts(\"Number is not Prime\");\n    return 0;\n}"
  },
  {
    "id": 32,
    "title": "Fibonacci Series",
    "category": "Advanced Logic",
    "description": "Print the first N terms of the Fibonacci sequence.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,a=0,b=1; scanf(\"%d\",&n);\n    for(int i=1;i<=n;i++){printf(\"%d \",a);int c=a+b;a=b;b=c;}\n    printf(\"\\n\");return 0;\n}"
  },
  {
    "id": 33,
    "title": "Tribonacci Series",
    "category": "Advanced Logic",
    "description": "Print the first N terms of the Tribonacci sequence.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,a=0,b=1,c=1; scanf(\"%d\",&n);\n    for(int i=1;i<=n;i++){printf(\"%d \",a);int d=a+b+c;a=b;b=c;c=d;}\n    printf(\"\\n\");return 0;\n}"
  },
  {
    "id": 34,
    "title": "Arithmetic Progression",
    "category": "Advanced Logic",
    "description": "Generate an arithmetic progression using first term and common difference.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a,d,n; scanf(\"%d %d %d\",&a,&d,&n);\n    for(int i=0;i<n;i++)printf(\"%d \",a+i*d);\n    printf(\"\\n\");return 0;\n}"
  },
  {
    "id": 35,
    "title": "Geometric Progression",
    "category": "Advanced Logic",
    "description": "Generate a geometric progression using first term and common ratio.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a,r,n,term; scanf(\"%d %d %d\",&a,&r,&n);term=a;\n    for(int i=1;i<=n;i++){printf(\"%d \",term);term*=r;}\n    printf(\"\\n\");return 0;\n}"
  },
  {
    "id": 36,
    "title": "One-Dimensional Array Input and Display",
    "category": "Arrays",
    "description": "Read n integers into a one-dimensional array and display them in the same order.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, i;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": 37,
    "title": "One-Dimensional Array Statistics",
    "category": "Arrays",
    "description": "Calculate the sum, minimum, maximum and average of array elements.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, i, sum = 0, min, max;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &a[i]);\n        sum += a[i];\n    }\n    min = max = a[0];\n    for (i = 1; i < n; i++) {\n        if (a[i] < min) min = a[i];\n        if (a[i] > max) max = a[i];\n    }\n    printf(\"Sum = %d\\nMinimum = %d\\nMaximum = %d\\nAverage = %.2f\\n\", sum, min, max, (float)sum/n);\n    return 0;\n}"
  },
  {
    "id": 38,
    "title": "Array Median and Mode",
    "category": "Arrays",
    "description": "Sort array values to find the median and determine the most frequent value (mode).",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, i, j, t, best = 0, mode, count, bestCount = 0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n-1; i++)\n        for (j = 0; j < n-1-i; j++)\n            if (a[j] > a[j+1]) { t=a[j]; a[j]=a[j+1]; a[j+1]=t; }\n    if (n % 2) printf(\"Median = %.2f\\n\", (float)a[n/2]);\n    else printf(\"Median = %.2f\\n\", (a[n/2-1]+a[n/2])/2.0);\n    for (i = 0; i < n; i++) {\n        count = 0;\n        for (j = 0; j < n; j++) if (a[j] == a[i]) count++;\n        if (count > bestCount) { bestCount=count; mode=a[i]; }\n    }\n    printf(\"Mode = %d\\n\", mode);\n    return 0;\n}"
  },
  {
    "id": 39,
    "title": "Sequential (Linear) Search",
    "category": "Searching",
    "description": "Find a key by checking array elements one by one.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, key, i, pos = -1;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    scanf(\"%d\", &key);\n    for (i = 0; i < n; i++) if (a[i] == key) { pos = i; break; }\n    if (pos == -1) puts(\"Not found\");\n    else printf(\"Found at index %d\\n\", pos);\n    return 0;\n}"
  },
  {
    "id": 40,
    "title": "Binary Search",
    "category": "Searching",
    "description": "Search a key in an already sorted array by repeatedly halving the search range.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, key, i, low=0, high, mid, pos=-1;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    scanf(\"%d\", &key);\n    high = n - 1;\n    while (low <= high) {\n        mid = low + (high-low)/2;\n        if (a[mid] == key) { pos=mid; break; }\n        else if (a[mid] < key) low=mid+1;\n        else high=mid-1;\n    }\n    if (pos == -1) puts(\"Not found\");\n    else printf(\"Found at index %d\\n\", pos);\n    return 0;\n}"
  },
  {
    "id": 41,
    "title": "Bubble Sort",
    "category": "Sorting",
    "description": "Sort array elements in ascending order by swapping adjacent out-of-order values.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, i, j, t;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n-1; i++)\n        for (j = 0; j < n-1-i; j++)\n            if (a[j] > a[j+1]) { t=a[j]; a[j]=a[j+1]; a[j+1]=t; }\n    for (i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": 42,
    "title": "Two-Dimensional Array Input and Display",
    "category": "Arrays",
    "description": "Read a matrix into a two-dimensional array and display its rows and columns.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[10][10], r, c, i, j;\n    scanf(\"%d %d\", &r, &c);\n    for (i = 0; i < r; i++)\n        for (j = 0; j < c; j++) scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < r; i++) {\n        for (j = 0; j < c; j++) printf(\"%d \", a[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": 43,
    "title": "Matrix Addition",
    "category": "Matrices",
    "description": "Add two matrices of the same dimensions element by element.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[10][10], b[10][10], r, c, i, j;\n    scanf(\"%d %d\", &r, &c);\n    for (i=0;i<r;i++) for (j=0;j<c;j++) scanf(\"%d\",&a[i][j]);\n    for (i=0;i<r;i++) for (j=0;j<c;j++) scanf(\"%d\",&b[i][j]);\n    for (i=0;i<r;i++) {\n        for (j=0;j<c;j++) printf(\"%d \",a[i][j]+b[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": 44,
    "title": "Matrix Multiplication",
    "category": "Matrices",
    "description": "Multiply compatible matrices using row-by-column multiplication.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[10][10], b[10][10], c[10][10]={0}, r1,c1,r2,c2,i,j,k;\n    scanf(\"%d %d\", &r1, &c1);\n    for(i=0;i<r1;i++) for(j=0;j<c1;j++) scanf(\"%d\",&a[i][j]);\n    scanf(\"%d %d\", &r2, &c2);\n    for(i=0;i<r2;i++) for(j=0;j<c2;j++) scanf(\"%d\",&b[i][j]);\n    if(c1!=r2) { puts(\"Invalid dimensions\"); return 0; }\n    for(i=0;i<r1;i++) for(j=0;j<c2;j++)\n        for(k=0;k<c1;k++) c[i][j]+=a[i][k]*b[k][j];\n    for(i=0;i<r1;i++) { for(j=0;j<c2;j++) printf(\"%d \",c[i][j]); printf(\"\\n\"); }\n    return 0;\n}"
  },
  {
    "id": 45,
    "title": "Matrix Transpose",
    "category": "Matrices",
    "description": "Find the transpose by interchanging rows and columns.",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[10][10], r, c, i, j;\n    scanf(\"%d %d\", &r, &c);\n    for(i=0;i<r;i++) for(j=0;j<c;j++) scanf(\"%d\",&a[i][j]);\n    for(j=0;j<c;j++) {\n        for(i=0;i<r;i++) printf(\"%d \",a[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": 46,
    "title": "Prime Factors of a Number",
    "category": "Number Problems",
    "description": "Print the prime factors of a positive integer using repeated division.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i;\n    scanf(\"%d\", &n);\n    if (n < 2) { puts(\"No prime factors\"); return 0; }\n    for (i = 2; i <= n; i++) {\n        while (n % i == 0) {\n            printf(\"%d \", i);\n            n /= i;\n        }\n    }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": 47,
    "title": "Amicable Numbers",
    "category": "Number Problems",
    "description": "Check whether two positive integers are amicable using sums of proper divisors.",
    "code": "#include <stdio.h>\nint sumProper(int n) {\n    int i, sum = 0;\n    for (i = 1; i <= n/2; i++) if (n % i == 0) sum += i;\n    return sum;\n}\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    if (a != b && sumProper(a) == b && sumProper(b) == a)\n        puts(\"Amicable numbers\");\n    else puts(\"Not amicable numbers\");\n    return 0;\n}"
  },
  {
    "id": 48,
    "title": "Factorial Using Loop",
    "category": "Number Problems",
    "description": "Calculate n! by multiplying all integers from 1 through n.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i;\n    unsigned long long fact = 1;\n    scanf(\"%d\", &n);\n    if (n < 0) { puts(\"Undefined\"); return 0; }\n    for (i = 1; i <= n; i++) fact *= i;\n    printf(\"%llu\\n\", fact);\n    return 0;\n}"
  },
  {
    "id": 49,
    "title": "Menu-Driven Calculator Using switch",
    "category": "Selection",
    "description": "Use switch-case to perform arithmetic selected by an operator.",
    "code": "#include <stdio.h>\nint main(void) {\n    double a, b;\n    char op;\n    scanf(\"%lf %c %lf\", &a, &op, &b);\n    switch (op) {\n        case '+': printf(\"%.2f\\n\", a+b); break;\n        case '-': printf(\"%.2f\\n\", a-b); break;\n        case '*': printf(\"%.2f\\n\", a*b); break;\n        case '/': if (b != 0) printf(\"%.2f\\n\", a/b); else puts(\"Division by zero\"); break;\n        default: puts(\"Invalid operator\");\n    }\n    return 0;\n}"
  },
  {
    "id": 50,
    "title": "Demonstrate break and continue",
    "category": "Loops",
    "description": "Use break to exit a loop and continue to skip the current iteration.",
    "code": "#include <stdio.h>\nint main(void) {\n    int i;\n    for (i = 1; i <= 10; i++) {\n        if (i == 4) continue;\n        if (i == 8) break;\n        printf(\"%d \", i);\n    }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": 51,
    "title": "Sine Approximation Using Taylor Series",
    "category": "Mathematical Series",
    "description": "Approximate sin(x) using the first n Taylor-series terms, with x measured in radians.",
    "code": "#include <stdio.h>\nint main(void) {\n    double x, term, sum;\n    int n, i;\n    scanf(\"%lf %d\", &x, &n);\n    term = x;\n    sum = term;\n    for (i = 1; i < n; i++) {\n        term *= -x*x / ((2*i)*(2*i+1));\n        sum += term;\n    }\n    printf(\"%.6f\\n\", sum);\n    return 0;\n}"
  },
  {
    "id": 52,
    "title": "Cosine Approximation Using Taylor Series",
    "category": "Mathematical Series",
    "description": "Approximate cos(x) using the first n Taylor-series terms, with x measured in radians.",
    "code": "#include <stdio.h>\nint main(void) {\n    double x, term = 1.0, sum = 1.0;\n    int n, i;\n    scanf(\"%lf %d\", &x, &n);\n    for (i = 1; i < n; i++) {\n        term *= -x*x / ((2*i-1)*(2*i));\n        sum += term;\n    }\n    printf(\"%.6f\\n\", sum);\n    return 0;\n}"
  },
  {
    "id": 53,
    "title": "Approximate Pi Using a Series",
    "category": "Mathematical Series",
    "description": "Approximate pi using the Gregory-Leibniz series.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i;\n    double sum = 0.0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        if (i % 2 == 0) sum += 1.0/(2*i+1);\n        else sum -= 1.0/(2*i+1);\n    }\n    printf(\"%.6f\\n\", 4.0*sum);\n    return 0;\n}"
  },
  {
    "id": 54,
    "title": "Factorial Using Recursion",
    "category": "Functions and Recursion",
    "description": "Calculate factorial by calling a function with a smaller argument until the base case.",
    "code": "#include <stdio.h>\nunsigned long long fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n-1);\n}\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    if (n < 0) puts(\"Undefined\");\n    else printf(\"%llu\\n\", fact(n));\n    return 0;\n}"
  },
  {
    "id": 55,
    "title": "String Length and Copy",
    "category": "Strings",
    "description": "Use standard string functions strlen and strcpy to find length and copy a string.",
    "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[100], copy[100];\n    scanf(\"%99s\", s);\n    strcpy(copy, s);\n    printf(\"Length = %zu\\nCopy = %s\\n\", strlen(s), copy);\n    return 0;\n}"
  },
  {
    "id": 56,
    "title": "Reverse a String",
    "category": "Strings",
    "description": "Reverse a string in place by swapping characters from both ends.",
    "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[100], t;\n    int i, len;\n    scanf(\"%99s\", s);\n    len = (int)strlen(s);\n    for (i = 0; i < len/2; i++) {\n        t=s[i]; s[i]=s[len-1-i]; s[len-1-i]=t;\n    }\n    printf(\"%s\\n\", s);\n    return 0;\n}"
  },
  {
    "id": 57,
    "title": "Function Prototype and Return Value (GCD)",
    "category": "Functions and Recursion",
    "description": "Use a function prototype, function call and return value to calculate the greatest common divisor.",
    "code": "#include <stdio.h>\nint gcd(int, int);\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    printf(\"GCD = %d\\n\", gcd(a, b));\n    return 0;\n}\nint gcd(int a, int b) {\n    while (b != 0) { int t = b; b = a % b; a = t; }\n    return a;\n}"
  },
  {
    "id": 58,
    "title": "String Concatenation and Comparison",
    "category": "Strings",
    "description": "Join two strings with strcat and compare strings with strcmp.",
    "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char a[100], b[50];\n    scanf(\"%49s %49s\", a, b);\n    strcat(a, b);\n    printf(\"Joined = %s\\n\", a);\n    printf(\"Compare = %d\\n\", strcmp(b, a));\n    return 0;\n}"
  }
];
programs.forEach((program, index) => { program.title = sourcePrograms[index].sourceTitle; program.code = sourcePrograms[index].code; });
export const categories = [...new Set(programs.map(p => p.category))];
export const quizzes = {
  "Even or Odd": [
    [
      "Which operator gives the remainder?",
      "%",
      "/",
      "*",
      "-",
      "A"
    ],
    [
      "What is 8 % 2?",
      "0",
      "1",
      "2",
      "4",
      "A"
    ]
  ],
  "Prime Number": [
    [
      "Is 1 a prime number?",
      "Yes",
      "No",
      "Sometimes",
      "Only if odd",
      "B"
    ]
  ],
  "Palindrome Number": [
    [
      "Which value is compared with reverse?",
      "Original number",
      "Last digit",
      "Sum",
      "Divisor",
      "A"
    ]
  ]
};
