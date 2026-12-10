export default [
  {
    "id": 1,
    "sourceTitle": "Hello World",
    "code": "#include <stdio.h>\n\n int main() {\n     printf(\"Hello World!\\n\");\n     return 0;\n }"
  },
  {
    "id": 2,
    "sourceTitle": "Addition, Subtraction, Multiplication, Division and Modulus",
    "code": "#include <stdio.h>\n\n int main() {\n     int a, b;\n\n     printf(\"Enter two numbers: \");\n     scanf(\"%d %d\", &a, &b);\n\n     printf(\"Addition = %d\\n\", a + b);\n     printf(\"Subtraction = %d\\n\", a - b);\n     printf(\"Multiplication = %d\\n\", a * b);\n     printf(\"Division = %d\\n\", a / b);\n     printf(\"Modulus = %d\\n\", a % b);\n\n     return 0;\n }"
  },
  {
    "id": 3,
    "sourceTitle": "Swap Without Third Variable",
    "code": "#include <stdio.h>\n\n int main() {\n     int a, b;\n\n     printf(\"Enter two numbers: \");\n     scanf(\"%d %d\", &a, &b);\n\n     a = a + b;\n     b = a - b;\n     a = a - b;\n\n\n\n\n     printf(\"After swapping:\\n\");\n     printf(\"a = %d\\n\", a);\n     printf(\"b = %d\\n\", b);\n\n     return 0;\n }"
  },
  {
    "id": 4,
    "sourceTitle": "Celsius to Fahrenheit",
    "code": "#include <stdio.h>\n\n int main() {\n     float c, f;\n\n     printf(\"Enter temperature in Celsius: \");\n     scanf(\"%f\", &c);\n\n     f = (c * 9 / 5) + 32;\n\n     printf(\"Temperature in Fahrenheit = %.2f\\n\", f);\n\n     return 0;\n }"
  },
  {
    "id": 5,
    "sourceTitle": "Fahrenheit to Celsius",
    "code": "#include <stdio.h>\n\n int main() {\n     float f, c;\n\n     printf(\"Enter temperature in Fahrenheit: \");\n     scanf(\"%f\", &f);\n\n     c = (f - 32) * 5 / 9;\n\n     printf(\"Temperature in Celsius = %.2f\\n\", c);\n\n     return 0;\n }"
  },
  {
    "id": 6,
    "sourceTitle": "Area of Rectangle",
    "code": "#include <stdio.h>\n\n\n\n int main() {\n     float length, width, area;\n\n     printf(\"Enter length: \");\n     scanf(\"%f\", &length);\n\n     printf(\"Enter width: \");\n     scanf(\"%f\", &width);\n\n     area = length * width;\n\n     printf(\"Area of rectangle = %.2f\\n\", area);\n\n     return 0;\n }"
  },
  {
    "id": 7,
    "sourceTitle": "Calculate Interest",
    "code": "#include <stdio.h>\n\n int main() {\n     float amount, rate, time, interest;\n\n     printf(\"Enter amount: \");\n     scanf(\"%f\", &amount);\n\n     printf(\"Enter rate of interest: \");\n     scanf(\"%f\", &rate);\n\n     printf(\"Enter time: \");\n     scanf(\"%f\", &time);\n\n     interest = (amount * rate * time) / 100;\n\n     printf(\"Interest = %.2f\\n\", interest);\n\n     return 0;\n }"
  },
  {
    "id": 8,
    "sourceTitle": "Even or Odd",
    "code": "#include <stdio.h>\n\n int main() {\n     int n;\n\n     printf(\"Enter a number: \");\n     scanf(\"%d\", &n);\n\n     if (n % 2 == 0)\n\n\n\n            printf(\"Number is Even\\n\");\n     else\n            printf(\"Number is Odd\\n\");\n\n     return 0;\n }"
  },
  {
    "id": 9,
    "sourceTitle": "Positive or Negative",
    "code": "#include <stdio.h>\n\n int main() {\n     int n;\n\n     printf(\"Enter a number: \");\n     scanf(\"%d\", &n);\n\n     if (n > 0)\n          printf(\"Number is Positive\\n\");\n     else if (n < 0)\n          printf(\"Number is Negative\\n\");\n     else\n          printf(\"Number is Zero\\n\");\n\n     return 0;\n }"
  },
  {
    "id": 10,
    "sourceTitle": "Largest of Three Numbers Using Nested If-Else",
    "code": "#include <stdio.h>\n\n int main() {\n     int a, b, c, largest;\n\n     printf(\"Enter three numbers: \");\n     scanf(\"%d %d %d\", &a, &b, &c);\n\n     if (a > b) {\n         if (a > c)\n              largest = a;\n         else\n              largest = c;\n     }\n     else {\n         if (b > c)\n              largest = b;\n         else\n              largest = c;\n     }\n\n     printf(\"Largest number = %d\\n\", largest);\n\n     return 0;\n\n\n\n }"
  },
  {
    "id": 11,
    "sourceTitle": "Grade Using If-Else Ladder",
    "code": "#include <stdio.h>\n\n int main() {\n     int marks;\n\n     printf(\"Enter marks: \");\n     scanf(\"%d\", &marks);\n\n     if (marks >= 80)\n          printf(\"Grade = A\\n\");\n     else if (marks >= 60)\n          printf(\"Grade = B\\n\");\n     else if (marks >= 50)\n          printf(\"Grade = C\\n\");\n     else if (marks >= 40)\n          printf(\"Grade = D\\n\");\n     else\n          printf(\"Grade = F\\n\");\n\n     return 0;\n }"
  },
  {
    "id": 12,
    "sourceTitle": "BMI Calculator",
    "code": "#include <stdio.h>\n\n int main() {\n     float weight, height, bmi;\n\n     printf(\"Enter weight in kg: \");\n     scanf(\"%f\", &weight);\n\n     printf(\"Enter height in meters: \");\n     scanf(\"%f\", &height);\n\n     bmi = weight / (height * height);\n\n     printf(\"BMI = %.2f\\n\", bmi);\n\n     if (bmi < 18.5)\n          printf(\"Underweight\\n\");\n     else if (bmi < 25)\n          printf(\"Normal\\n\");\n     else if (bmi < 30)\n          printf(\"Overweight\\n\");\n     else\n          printf(\"Obese\\n\");\n\n     return 0;\n\n\n\n }"
  },
  {
    "id": 13,
    "sourceTitle": "Number, Square and Cube",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, i;\n\n     printf(\"Enter N: \");\n     scanf(\"%d\", &n);\n\n     printf(\"Number\\tSquare\\tCube\\n\");\n\n     for (i = 1; i <= n; i++) {\n         printf(\"%d\\t%d\\t%d\\n\", i, i * i, i * i * i);\n     }\n\n     return 0;\n }"
  },
  {
    "id": 14,
    "sourceTitle": "Odd Numbers from 1 to N",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, i;\n\n     printf(\"Enter N: \");\n     scanf(\"%d\", &n);\n\n     printf(\"Odd numbers are:\\n\");\n\n     for (i = 1; i <= n; i++) {\n         if (i % 2 != 0)\n             printf(\"%d \", i);\n     }\n\n     return 0;\n }"
  },
  {
    "id": 15,
    "sourceTitle": "Multiplication Table",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, i;\n\n     printf(\"Enter a number: \");\n     scanf(\"%d\", &n);\n\n     for (i = 1; i <= 10; i++) {\n         printf(\"%d x %d = %d\\n\", n, i, n * i);\n     }\n\n     return 0;\n }"
  },
  {
    "id": 16,
    "sourceTitle": "Extract Digits Right to Left",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, digit;\n\n     printf(\"Enter a number: \");\n     scanf(\"%d\", &n);\n\n     printf(\"Digits from right to left:\\n\");\n\n     while (n > 0) {\n         digit = n % 10;\n         printf(\"%d \", digit);\n         n = n / 10;\n     }\n\n     return 0;\n }"
  },
  {
    "id": 17,
    "sourceTitle": "Sum of Digits",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, digit, sum = 0;\n\n     printf(\"Enter a number: \");\n     scanf(\"%d\", &n);\n\n     while (n > 0) {\n         digit = n % 10;\n         sum = sum + digit;\n         n = n / 10;\n     }\n\n     printf(\"Sum of digits = %d\\n\", sum);\n\n     return 0;\n }"
  },
  {
    "id": 18,
    "sourceTitle": "Palindrome Number",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, original, reverse = 0, digit;\n\n     printf(\"Enter a number: \");\n     scanf(\"%d\", &n);\n\n     original = n;\n\n     while (n > 0) {\n         digit = n % 10;\n         reverse = reverse * 10 + digit;\n         n = n / 10;\n     }\n\n     if (original == reverse)\n          printf(\"Number is Palindrome\\n\");\n     else\n          printf(\"Number is not Palindrome\\n\");\n\n     return 0;\n }"
  },
  {
    "id": 19,
    "sourceTitle": "Armstrong Number",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, original, digit, sum = 0;\n\n     printf(\"Enter a number: \");\n\n\n\n     scanf(\"%d\", &n);\n\n     original = n;\n\n     while (n > 0) {\n         digit = n % 10;\n         sum = sum + digit * digit * digit;\n         n = n / 10;\n     }\n\n     if (sum == original)\n          printf(\"Number is Armstrong\\n\");\n     else\n          printf(\"Number is not Armstrong\\n\");\n\n     return 0;\n }"
  },
  {
    "id": 20,
    "sourceTitle": "Perfect Number",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, i, sum = 0;\n\n     printf(\"Enter a number: \");\n     scanf(\"%d\", &n);\n\n     for (i = 1; i < n; i++) {\n         if (n % i == 0)\n             sum = sum + i;\n     }\n\n     if (sum == n)\n          printf(\"Number is Perfect\\n\");\n     else\n          printf(\"Number is not Perfect\\n\");\n\n     return 0;\n }"
  },
  {
    "id": 21,
    "sourceTitle": "Maximum, Minimum, Sum and Average",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, max, min, sum = 0, count = 0;\n     float average;\n\n     printf(\"Enter numbers (-1 to stop):\\n\");\n\n     while (1) {\n         scanf(\"%d\", &n);\n\n\n\n         if (n == -1)\n             break;\n\n         if (count == 0) {\n             max = n;\n             min = n;\n         }\n\n         if (n > max)\n             max = n;\n\n         if (n < min)\n             min = n;\n\n         sum = sum + n;\n         count++;\n     }\n\n     average = (float)sum / count;\n\n     printf(\"Maximum = %d\\n\", max);\n     printf(\"Minimum = %d\\n\", min);\n     printf(\"Sum = %d\\n\", sum);\n     printf(\"Average = %.2f\\n\", average);\n\n     return 0;\n }"
  },
  {
    "id": 22,
    "sourceTitle": "Extract Digits Left to Right",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, divisor = 1, digit;\n\n     printf(\"Enter a number: \");\n     scanf(\"%d\", &n);\n\n     while (n / divisor >= 10)\n         divisor = divisor * 10;\n\n     printf(\"Digits from left to right:\\n\");\n\n     while (divisor > 0) {\n         digit = n / divisor;\n         printf(\"%d \", digit);\n         n = n % divisor;\n         divisor = divisor / 10;\n     }\n\n     return 0;\n }"
  },
  {
    "id": 23,
    "sourceTitle": "Number in Text Form",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, digit, divisor = 1;\n\n     printf(\"Enter a number: \");\n     scanf(\"%d\", &n);\n\n     while (n / divisor >= 10)\n         divisor = divisor * 10;\n\n     while (divisor > 0) {\n         digit = n / divisor;\n\n         switch (digit) {\n             case 0: printf(\"ZERO \"); break;\n             case 1: printf(\"ONE \"); break;\n             case 2: printf(\"TWO \"); break;\n             case 3: printf(\"THREE \"); break;\n             case 4: printf(\"FOUR \"); break;\n             case 5: printf(\"FIVE \"); break;\n             case 6: printf(\"SIX \"); break;\n             case 7: printf(\"SEVEN \"); break;\n             case 8: printf(\"EIGHT \"); break;\n             case 9: printf(\"NINE \"); break;\n         }\n\n         n = n % divisor;\n         divisor = divisor / 10;\n     }\n\n     return 0;\n }"
  },
  {
    "id": 24,
    "sourceTitle": "Form Number Using Sentinel -1",
    "code": "#include <stdio.h>\n\n int main() {\n     int digit, number = 0;\n\n     printf(\"Enter digits (-1 to stop):\\n\");\n\n     while (1) {\n         scanf(\"%d\", &digit);\n\n         if (digit == -1)\n             break;\n\n         number = number * 10 + digit;\n\n\n\n     }\n\n     printf(\"Number = %d\\n\", number);\n\n     return 0;\n }"
  },
  {
    "id": 25,
    "sourceTitle": "Decimal to Binary",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, binary = 0, place = 1, remainder;\n\n     printf(\"Enter a decimal number: \");\n     scanf(\"%d\", &n);\n\n     while (n > 0) {\n         remainder = n % 2;\n         binary = binary + remainder * place;\n         place = place * 10;\n         n = n / 2;\n     }\n\n     printf(\"Binary = %d\\n\", binary);\n\n     return 0;\n }"
  },
  {
    "id": 26,
    "sourceTitle": "Binary to Decimal",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, digit, decimal = 0, power = 1;\n\n     printf(\"Enter a binary number: \");\n     scanf(\"%d\", &n);\n\n     while (n > 0) {\n         digit = n % 10;\n         decimal = decimal + digit * power;\n         power = power * 2;\n         n = n / 10;\n     }\n\n     printf(\"Decimal = %d\\n\", decimal);\n\n\n\n     return 0;\n }"
  },
  {
    "id": 27,
    "sourceTitle": "Octal to Decimal",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, digit, decimal = 0, power = 1;\n\n     printf(\"Enter an octal number: \");\n     scanf(\"%d\", &n);\n\n     while (n > 0) {\n         digit = n % 10;\n         decimal = decimal + digit * power;\n         power = power * 8;\n         n = n / 10;\n     }\n\n     printf(\"Decimal = %d\\n\", decimal);\n\n     return 0;\n }"
  },
  {
    "id": 28,
    "sourceTitle": "Decimal to Octal",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, octal = 0, place = 1, remainder;\n\n     printf(\"Enter a decimal number: \");\n     scanf(\"%d\", &n);\n\n     while (n > 0) {\n         remainder = n % 8;\n         octal = octal + remainder * place;\n         place = place * 10;\n         n = n / 8;\n     }\n\n     printf(\"Octal = %d\\n\", octal);\n\n     return 0;\n }"
  },
  {
    "id": 29,
    "sourceTitle": "Binary to Octal",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, digit, decimal = 0, power = 1;\n     int octal = 0, place = 1, remainder;\n\n     printf(\"Enter a binary number: \");\n     scanf(\"%d\", &n);\n\n     while (n > 0) {\n         digit = n % 10;\n         decimal = decimal + digit * power;\n         power = power * 2;\n         n = n / 10;\n     }\n\n     while (decimal > 0) {\n         remainder = decimal % 8;\n         octal = octal + remainder * place;\n         place = place * 10;\n         decimal = decimal / 8;\n     }\n\n     printf(\"Octal = %d\\n\", octal);\n\n     return 0;\n }"
  },
  {
    "id": 30,
    "sourceTitle": "Octal to Binary",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, digit, decimal = 0, power = 1;\n     int binary = 0, place = 1, remainder;\n\n     printf(\"Enter an octal number: \");\n     scanf(\"%d\", &n);\n\n     while (n > 0) {\n         digit = n % 10;\n         decimal = decimal + digit * power;\n         power = power * 8;\n         n = n / 10;\n     }\n\n     while (decimal > 0) {\n         remainder = decimal % 2;\n         binary = binary + remainder * place;\n         place = place * 10;\n         decimal = decimal / 2;\n     }\n\n     printf(\"Binary = %d\\n\", binary);\n\n     return 0;\n\n\n\n\n }"
  },
  {
    "id": 31,
    "sourceTitle": "Prime Number",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, i, flag = 0;\n\n     printf(\"Enter a number: \");\n     scanf(\"%d\", &n);\n\n     for (i = 2; i < n; i++) {\n         if (n % i == 0) {\n             flag = 1;\n             break;\n         }\n     }\n\n     if (n > 1 && flag == 0)\n          printf(\"Number is Prime\\n\");\n     else\n          printf(\"Number is not Prime\\n\");\n\n     return 0;\n }"
  },
  {
    "id": 32,
    "sourceTitle": "Fibonacci Series",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, i, a = 0, b = 1, c;\n\n     printf(\"Enter number of terms: \");\n     scanf(\"%d\", &n);\n\n     printf(\"Fibonacci Series:\\n\");\n\n     for (i = 1; i <= n; i++) {\n         printf(\"%d \", a);\n         c = a + b;\n         a = b;\n         b = c;\n     }\n\n     return 0;\n }"
  },
  {
    "id": 33,
    "sourceTitle": "Tribonacci Series",
    "code": "#include <stdio.h>\n\n int main() {\n     int n, i, a = 0, b = 1, c = 1, d;\n\n     printf(\"Enter number of terms: \");\n     scanf(\"%d\", &n);\n\n     printf(\"Tribonacci Series:\\n\");\n\n     for (i = 1; i <= n; i++) {\n         printf(\"%d \", a);\n\n         d = a + b + c;\n         a = b;\n         b = c;\n         c = d;\n     }\n\n     return 0;\n }"
  },
  {
    "id": 34,
    "sourceTitle": "Arithmetic Progression",
    "code": "#include <stdio.h>\n\n int main() {\n     int a, d, n, i, term;\n\n     printf(\"Enter first term: \");\n     scanf(\"%d\", &a);\n\n     printf(\"Enter difference: \");\n     scanf(\"%d\", &d);\n\n     printf(\"Enter number of terms: \");\n     scanf(\"%d\", &n);\n\n     printf(\"Arithmetic Progression:\\n\");\n\n     for (i = 0; i < n; i++) {\n         term = a + i * d;\n         printf(\"%d \", term);\n     }\n\n     return 0;\n }"
  },
  {
    "id": 35,
    "sourceTitle": "Geometric Progression",
    "code": "#include <stdio.h>\n\n int main() {\n     int a, r, n, i, term;\n\n     printf(\"Enter first term: \");\n     scanf(\"%d\", &a);\n\n     printf(\"Enter common ratio: \");\n     scanf(\"%d\", &r);\n\n     printf(\"Enter number of terms: \");\n     scanf(\"%d\", &n);\n\n     printf(\"Geometric Progression:\\n\");\n\n     term = a;\n\n     for (i = 1; i <= n; i++) {\n         printf(\"%d \", term);\n         term = term * r;\n     }\n\n     return 0;\n }"
  }
];
