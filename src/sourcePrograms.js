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
,
  {
    "id": 36,
    "sourceTitle": "One-Dimensional Array Input and Display",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, i;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": 37,
    "sourceTitle": "One-Dimensional Array Statistics",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, i, sum = 0, min, max;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        scanf(\"%d\", &a[i]);\n        sum += a[i];\n    }\n    min = max = a[0];\n    for (i = 1; i < n; i++) {\n        if (a[i] < min) min = a[i];\n        if (a[i] > max) max = a[i];\n    }\n    printf(\"Sum = %d\\nMinimum = %d\\nMaximum = %d\\nAverage = %.2f\\n\", sum, min, max, (float)sum/n);\n    return 0;\n}"
  },
  {
    "id": 38,
    "sourceTitle": "Array Median and Mode",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, i, j, t, best = 0, mode, count, bestCount = 0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n-1; i++)\n        for (j = 0; j < n-1-i; j++)\n            if (a[j] > a[j+1]) { t=a[j]; a[j]=a[j+1]; a[j+1]=t; }\n    if (n % 2) printf(\"Median = %.2f\\n\", (float)a[n/2]);\n    else printf(\"Median = %.2f\\n\", (a[n/2-1]+a[n/2])/2.0);\n    for (i = 0; i < n; i++) {\n        count = 0;\n        for (j = 0; j < n; j++) if (a[j] == a[i]) count++;\n        if (count > bestCount) { bestCount=count; mode=a[i]; }\n    }\n    printf(\"Mode = %d\\n\", mode);\n    return 0;\n}"
  },
  {
    "id": 39,
    "sourceTitle": "Sequential (Linear) Search",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, key, i, pos = -1;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    scanf(\"%d\", &key);\n    for (i = 0; i < n; i++) if (a[i] == key) { pos = i; break; }\n    if (pos == -1) puts(\"Not found\");\n    else printf(\"Found at index %d\\n\", pos);\n    return 0;\n}"
  },
  {
    "id": 40,
    "sourceTitle": "Binary Search",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, key, i, low=0, high, mid, pos=-1;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    scanf(\"%d\", &key);\n    high = n - 1;\n    while (low <= high) {\n        mid = low + (high-low)/2;\n        if (a[mid] == key) { pos=mid; break; }\n        else if (a[mid] < key) low=mid+1;\n        else high=mid-1;\n    }\n    if (pos == -1) puts(\"Not found\");\n    else printf(\"Found at index %d\\n\", pos);\n    return 0;\n}"
  },
  {
    "id": 41,
    "sourceTitle": "Bubble Sort",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, i, j, t;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n-1; i++)\n        for (j = 0; j < n-1-i; j++)\n            if (a[j] > a[j+1]) { t=a[j]; a[j]=a[j+1]; a[j+1]=t; }\n    for (i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": 42,
    "sourceTitle": "Two-Dimensional Array Input and Display",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[10][10], r, c, i, j;\n    scanf(\"%d %d\", &r, &c);\n    for (i = 0; i < r; i++)\n        for (j = 0; j < c; j++) scanf(\"%d\", &a[i][j]);\n    for (i = 0; i < r; i++) {\n        for (j = 0; j < c; j++) printf(\"%d \", a[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": 43,
    "sourceTitle": "Matrix Addition",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[10][10], b[10][10], r, c, i, j;\n    scanf(\"%d %d\", &r, &c);\n    for (i=0;i<r;i++) for (j=0;j<c;j++) scanf(\"%d\",&a[i][j]);\n    for (i=0;i<r;i++) for (j=0;j<c;j++) scanf(\"%d\",&b[i][j]);\n    for (i=0;i<r;i++) {\n        for (j=0;j<c;j++) printf(\"%d \",a[i][j]+b[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": 44,
    "sourceTitle": "Matrix Multiplication",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[10][10], b[10][10], c[10][10]={0}, r1,c1,r2,c2,i,j,k;\n    scanf(\"%d %d\", &r1, &c1);\n    for(i=0;i<r1;i++) for(j=0;j<c1;j++) scanf(\"%d\",&a[i][j]);\n    scanf(\"%d %d\", &r2, &c2);\n    for(i=0;i<r2;i++) for(j=0;j<c2;j++) scanf(\"%d\",&b[i][j]);\n    if(c1!=r2) { puts(\"Invalid dimensions\"); return 0; }\n    for(i=0;i<r1;i++) for(j=0;j<c2;j++)\n        for(k=0;k<c1;k++) c[i][j]+=a[i][k]*b[k][j];\n    for(i=0;i<r1;i++) { for(j=0;j<c2;j++) printf(\"%d \",c[i][j]); printf(\"\\n\"); }\n    return 0;\n}"
  },
  {
    "id": 45,
    "sourceTitle": "Matrix Transpose",
    "code": "#include <stdio.h>\nint main(void) {\n    int a[10][10], r, c, i, j;\n    scanf(\"%d %d\", &r, &c);\n    for(i=0;i<r;i++) for(j=0;j<c;j++) scanf(\"%d\",&a[i][j]);\n    for(j=0;j<c;j++) {\n        for(i=0;i<r;i++) printf(\"%d \",a[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": 46,
    "sourceTitle": "Prime Factors of a Number",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i;\n    scanf(\"%d\", &n);\n    if (n < 2) { puts(\"No prime factors\"); return 0; }\n    for (i = 2; i <= n; i++) {\n        while (n % i == 0) {\n            printf(\"%d \", i);\n            n /= i;\n        }\n    }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": 47,
    "sourceTitle": "Amicable Numbers",
    "code": "#include <stdio.h>\nint sumProper(int n) {\n    int i, sum = 0;\n    for (i = 1; i <= n/2; i++) if (n % i == 0) sum += i;\n    return sum;\n}\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    if (a != b && sumProper(a) == b && sumProper(b) == a)\n        puts(\"Amicable numbers\");\n    else puts(\"Not amicable numbers\");\n    return 0;\n}"
  },
  {
    "id": 48,
    "sourceTitle": "Factorial Using Loop",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i;\n    unsigned long long fact = 1;\n    scanf(\"%d\", &n);\n    if (n < 0) { puts(\"Undefined\"); return 0; }\n    for (i = 1; i <= n; i++) fact *= i;\n    printf(\"%llu\\n\", fact);\n    return 0;\n}"
  },
  {
    "id": 49,
    "sourceTitle": "Menu-Driven Calculator Using switch",
    "code": "#include <stdio.h>\nint main(void) {\n    double a, b;\n    char op;\n    scanf(\"%lf %c %lf\", &a, &op, &b);\n    switch (op) {\n        case '+': printf(\"%.2f\\n\", a+b); break;\n        case '-': printf(\"%.2f\\n\", a-b); break;\n        case '*': printf(\"%.2f\\n\", a*b); break;\n        case '/': if (b != 0) printf(\"%.2f\\n\", a/b); else puts(\"Division by zero\"); break;\n        default: puts(\"Invalid operator\");\n    }\n    return 0;\n}"
  },
  {
    "id": 50,
    "sourceTitle": "Demonstrate break and continue",
    "code": "#include <stdio.h>\nint main(void) {\n    int i;\n    for (i = 1; i <= 10; i++) {\n        if (i == 4) continue;\n        if (i == 8) break;\n        printf(\"%d \", i);\n    }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": 51,
    "sourceTitle": "Sine Approximation Using Taylor Series",
    "code": "#include <stdio.h>\nint main(void) {\n    double x, term, sum;\n    int n, i;\n    scanf(\"%lf %d\", &x, &n);\n    term = x;\n    sum = term;\n    for (i = 1; i < n; i++) {\n        term *= -x*x / ((2*i)*(2*i+1));\n        sum += term;\n    }\n    printf(\"%.6f\\n\", sum);\n    return 0;\n}"
  },
  {
    "id": 52,
    "sourceTitle": "Cosine Approximation Using Taylor Series",
    "code": "#include <stdio.h>\nint main(void) {\n    double x, term = 1.0, sum = 1.0;\n    int n, i;\n    scanf(\"%lf %d\", &x, &n);\n    for (i = 1; i < n; i++) {\n        term *= -x*x / ((2*i-1)*(2*i));\n        sum += term;\n    }\n    printf(\"%.6f\\n\", sum);\n    return 0;\n}"
  },
  {
    "id": 53,
    "sourceTitle": "Approximate Pi Using a Series",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i;\n    double sum = 0.0;\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) {\n        if (i % 2 == 0) sum += 1.0/(2*i+1);\n        else sum -= 1.0/(2*i+1);\n    }\n    printf(\"%.6f\\n\", 4.0*sum);\n    return 0;\n}"
  },
  {
    "id": 54,
    "sourceTitle": "Factorial Using Recursion",
    "code": "#include <stdio.h>\nunsigned long long fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n-1);\n}\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    if (n < 0) puts(\"Undefined\");\n    else printf(\"%llu\\n\", fact(n));\n    return 0;\n}"
  },
  {
    "id": 55,
    "sourceTitle": "String Length and Copy",
    "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[100], copy[100];\n    scanf(\"%99s\", s);\n    strcpy(copy, s);\n    printf(\"Length = %zu\\nCopy = %s\\n\", strlen(s), copy);\n    return 0;\n}"
  },
  {
    "id": 56,
    "sourceTitle": "Reverse a String",
    "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char s[100], t;\n    int i, len;\n    scanf(\"%99s\", s);\n    len = (int)strlen(s);\n    for (i = 0; i < len/2; i++) {\n        t=s[i]; s[i]=s[len-1-i]; s[len-1-i]=t;\n    }\n    printf(\"%s\\n\", s);\n    return 0;\n}"
  }
,
  {
    "id": 57,
    "sourceTitle": "Function Prototype and Return Value (GCD)",
    "code": "#include <stdio.h>\nint gcd(int, int);\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    printf(\"GCD = %d\\n\", gcd(a, b));\n    return 0;\n}\nint gcd(int a, int b) {\n    while (b != 0) { int t = b; b = a % b; a = t; }\n    return a;\n}"
  },
  {
    "id": 58,
    "sourceTitle": "String Concatenation and Comparison",
    "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char a[100], b[50];\n    scanf(\"%49s %49s\", a, b);\n    strcat(a, b);\n    printf(\"Joined = %s\\n\", a);\n    printf(\"Compare = %d\\n\", strcmp(b, a));\n    return 0;\n}"
  },
  {
    "id": 59,
    "sourceTitle": "Star Triangle Pattern",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= i; j++) printf(\"* \");\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": 60,
    "sourceTitle": "Inverted Star Triangle",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = n; i >= 1; i--) {\n        for (j = 1; j <= i; j++) printf(\"* \");\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": 61,
    "sourceTitle": "Number Triangle Pattern",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= i; j++) printf(\"%d \", j);\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": 62,
    "sourceTitle": "Nested Loop Multiplication Grid",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= n; j++) printf(\"%4d\", i * j);\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  },
  {
    "id": 63,
    "sourceTitle": "Increment and Decrement Operators",
    "code": "#include <stdio.h>\nint main(void) {\n    int a = 5, b = 5;\n    printf(\"Post-increment = %d\\n\", a++);\n    printf(\"After post-increment = %d\\n\", a);\n    printf(\"Pre-increment = %d\\n\", ++b);\n    printf(\"Post-decrement = %d\\n\", b--);\n    printf(\"After post-decrement = %d\\n\", b);\n    printf(\"Pre-decrement = %d\\n\", --a);\n    return 0;\n}"
  },
  {
    "id": 64,
    "sourceTitle": "Counter-Controlled for Loop",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i, sum = 0;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) sum += i;\n    printf(\"Sum = %d\\n\", sum);\n    return 0;\n}"
  },
  {
    "id": 65,
    "sourceTitle": "Entry-Controlled while Loop",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i = 1;\n    scanf(\"%d\", &n);\n    while (i <= n) {\n        printf(\"%d \", i);\n        i++;\n    }\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": 66,
    "sourceTitle": "Exit-Controlled do-while Loop",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i = 1;\n    scanf(\"%d\", &n);\n    do {\n        printf(\"%d \", i);\n        i++;\n    } while (i <= n);\n    printf(\"\\n\");\n    return 0;\n}"
  },
  {
    "id": 67,
    "sourceTitle": "Sentinel-Controlled Statistics",
    "code": "#include <stdio.h>\nint main(void) {\n    int x, count = 0, sum = 0, min, max;\n    while (scanf(\"%d\", &x) == 1 && x != -1) {\n        if (count == 0) min = max = x;\n        if (x < min) min = x;\n        if (x > max) max = x;\n        sum += x;\n        count++;\n    }\n    if (count == 0) puts(\"No values\");\n    else printf(\"Count = %d\\nSum = %d\\nMin = %d\\nMax = %d\\nAverage = %.2f\\n\", count, sum, min, max, (double)sum/count);\n    return 0;\n}"
  },
  {
    "id": 68,
    "sourceTitle": "Decimal to Hexadecimal",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i = 0, j;\n    char hex[20], digits[] = \"0123456789ABCDEF\";\n    scanf(\"%d\", &n);\n    if (n == 0) { puts(\"0\"); return 0; }\n    while (n > 0) { hex[i++] = digits[n % 16]; n /= 16; }\n    for (j = i - 1; j >= 0; j--) putchar(hex[j]);\n    putchar('\\n');\n    return 0;\n}"
  },
  {
    "id": 69,
    "sourceTitle": "Hexadecimal to Decimal",
    "code": "#include <stdio.h>\nint main(void) {\n    char s[30];\n    int i = 0, value = 0, digit;\n    scanf(\"%29s\", s);\n    while (s[i] != '\\0') {\n        char c = s[i++];\n        if (c >= '0' && c <= '9') digit = c - '0';\n        else if (c >= 'A' && c <= 'F') digit = c - 'A' + 10;\n        else if (c >= 'a' && c <= 'f') digit = c - 'a' + 10;\n        else { puts(\"Invalid hexadecimal\"); return 0; }\n        value = value * 16 + digit;\n    }\n    printf(\"%d\\n\", value);\n    return 0;\n}"
  },
  {
    "id": 70,
    "sourceTitle": "Hollow Square Pattern",
    "code": "#include <stdio.h>\nint main(void) {\n    int n, i, j;\n    scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= n; j++) {\n            if (i == 1 || i == n || j == 1 || j == n) printf(\"* \");\n            else printf(\"  \");\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}"
  }
];
