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
