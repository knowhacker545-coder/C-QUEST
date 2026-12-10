import React, { useMemo, useState } from 'react';
import { programs, categories } from './data';
import { pstUnits } from './pstData';
import Duo from './Duo';
import './styles.css';

const details = {
1:{input:'',output:'Hello World!',idea:'printf() displays text on the screen. The \\n escape sequence moves the cursor to a new line.',q:'Which C function displays text on the screen?',opts:['scanf()','printf()','main()','return'],a:1,why:'printf() sends formatted text to standard output.'},
2:{input:'10 3',output:'Addition = 13\nSubtraction = 7\nMultiplication = 30\nDivision = 3\nModulus = 1',idea:'The arithmetic operators are +, -, *, / and %. Integer division drops the fractional part.',q:'What is the result of 10 % 3 in C?',opts:['3','1','0','10'],a:1,why:'The modulus operator % returns the remainder. 10 divided by 3 leaves remainder 1.'},
3:{input:'10 20',output:'After swapping:\na = 20\nb = 10',idea:'The values are swapped using addition and subtraction, without a third variable.',q:'After a = a + b; b = a - b; a = a - b;, what is the new value of a if a=10 and b=20?',opts:['10','20','30','0'],a:1,why:'After the three statements, a receives the original value of b and b receives the original value of a.'},
4:{input:'25',output:'Temperature in Fahrenheit = 77.00',idea:'Convert Celsius to Fahrenheit with F = (C × 9 / 5) + 32.',q:'What is the Fahrenheit value of 0°C?',opts:['0','32','100','212'],a:1,why:'F = (0 × 9 / 5) + 32 = 32°F.'},
5:{input:'77',output:'Temperature in Celsius = 25.00',idea:'Convert Fahrenheit to Celsius with C = (F − 32) × 5 / 9.',q:'Which formula converts Fahrenheit to Celsius?',opts:['(F + 32) × 5 / 9','(F − 32) × 5 / 9','F × 9 / 5 + 32','F − 273'],a:1,why:'Subtract 32 from Fahrenheit, then multiply by 5/9.'},
6:{input:'10 5',output:'Area of rectangle = 50.00',idea:'The area of a rectangle is length multiplied by width.',q:'What is the area when length is 10 and width is 5?',opts:['15','30','50','100'],a:2,why:'Area = length × width = 10 × 5 = 50.'},
7:{input:'5000 5 2',output:'Interest = 500.00',idea:'Simple interest = (principal × rate × time) / 100.',q:'Find simple interest for amount 5000, rate 5% and time 2 years.',opts:['250','500','1000','5000'],a:1,why:'(5000 × 5 × 2) / 100 = 500.'},
8:{input:'12',output:'Number is Even',idea:'A number is even when dividing it by 2 leaves remainder zero. The % operator checks the remainder.',q:'Which condition correctly checks whether n is even?',opts:['n / 2 == 0','n % 2 == 0','n % 2 == 1','n * 2 == 0'],a:1,why:'Even integers have remainder 0 when divided by 2.'},
9:{input:'-5',output:'Number is Negative',idea:'if, else if and else choose one result based on whether the number is above, below or equal to zero.',q:'Which condition identifies a negative number?',opts:['n == 0','n > 0','n < 0','n >= 0'],a:2,why:'A negative number is strictly less than zero.'},
10:{input:'15 25 10',output:'Largest number = 25',idea:'Nested if-else compares the three values in stages and stores the greatest in largest.',q:'For inputs 15, 25 and 10, which value is largest?',opts:['15','25','10','50'],a:1,why:'25 is greater than both 15 and 10.'},
11:{input:'85',output:'Grade = A',idea:'An if-else ladder checks mark ranges from highest to lowest and prints the matching grade.',q:'According to this program, what grade is assigned to 65 marks?',opts:['A','B','C','D'],a:1,why:'Marks from 60 up to 79 receive grade B.'},
12:{input:'60 1.7',output:'BMI = 20.76\nNormal',idea:'BMI is calculated as weight in kilograms divided by height in metres squared. The program then checks the BMI range.',q:'Which expression calculates BMI?',opts:['weight * height','weight / (height * height)','height / weight','weight + height'],a:1,why:'BMI = weight / (height × height).'},
13:{input:'5',output:'Number  Square  Cube\n1       1       1\n2       4       8\n3       9       27\n4       16      64\n5       25      125',idea:'A for loop visits each integer from 1 to N. The square is i*i and the cube is i*i*i.',q:'What is the cube of 4?',opts:['8','12','16','64'],a:3,why:'4 × 4 × 4 = 64.'},
14:{input:'10',output:'Odd numbers are:\n1 3 5 7 9',idea:'The loop checks every value from 1 through N. A value is odd when i % 2 is not zero.',q:'How many odd numbers are there from 1 through 10?',opts:['4','5','6','10'],a:1,why:'The odd values are 1, 3, 5, 7 and 9: five values.'},
15:{input:'5',output:'5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50',idea:'A for loop runs from 1 to 10 and multiplies the chosen number by each loop counter.',q:'How many lines does the multiplication table print?',opts:['5','9','10','11'],a:2,why:'The loop counter runs from 1 through 10, so it prints ten lines.'},
16:{input:'5432',output:'Digits from right to left:\n2 3 4 5',idea:'n % 10 extracts the last digit. n / 10 removes that last digit in integer arithmetic.',q:'What digit is extracted first from 5432 using n % 10?',opts:['5','4','3','2'],a:3,why:'5432 % 10 equals 2, the rightmost digit.'},
17:{input:'1234',output:'Sum of digits = 10',idea:'Repeatedly add n % 10 to sum, then remove the last digit using n / 10.',q:'What is the sum of the digits of 1234?',opts:['9','10','12','24'],a:1,why:'1 + 2 + 3 + 4 = 10.'},
18:{input:'121',output:'Number is Palindrome',idea:'The program reverses the number digit by digit, then compares the reversed value with the original.',q:'Which number below is a palindrome?',opts:['123','121','124','120'],a:1,why:'121 reads the same from left to right and right to left.'},
19:{input:'153',output:'Number is Armstrong',idea:'For this three-digit version, each digit is cubed and the cubes are added. The sum is compared with the original number.',q:'Which calculation verifies that 153 is an Armstrong number?',opts:['1+5+3','1²+5²+3²','1³+5³+3³','153 × 3'],a:2,why:'1³ + 5³ + 3³ = 1 + 125 + 27 = 153.'},
20:{input:'28',output:'Number is Perfect',idea:'A perfect number equals the sum of its positive proper divisors, excluding itself.',q:'Which set contains all proper divisors of 28?',opts:['1, 2, 4, 7, 14','1, 2, 7, 28','2, 4, 14','1, 4, 7'],a:0,why:'1 + 2 + 4 + 7 + 14 = 28.'},
21:{input:'10\n20\n30\n-1',output:'Maximum = 30\nMinimum = 10\nSum = 60\nAverage = 20.00',idea:'The sentinel value -1 ends input. The program tracks count, sum, minimum and maximum for values entered before it.',q:'What does -1 represent in this program?',opts:['A value included in the average','The largest value','A sentinel that stops input','The minimum value'],a:2,why:'-1 is the sentinel value, so it stops the input loop and is not included in the calculations.'},
22:{input:'5432',output:'Digits from left to right:\n5 4 3 2',idea:'First find the highest decimal place (divisor). Then extract each leftmost digit and reduce the remaining number.',q:'For input 5432, what is the first divisor used to extract digits left to right?',opts:['1','10','100','1000'],a:3,why:'1000 is the largest power of 10 not greater than 5432.'},
23:{input:'5432',output:'FIVE FOUR THREE TWO',idea:'A switch statement maps each extracted digit to its English word. Digits are processed from left to right.',q:'Which word is printed for digit 7?',opts:['SIX','SEVEN','EIGHT','NINE'],a:1,why:'The switch case for 7 prints SEVEN.'},
24:{input:'2\n7\n3\n2\n9\n-1',output:'Number = 27329',idea:'Each new digit is appended with number = number * 10 + digit. The sentinel -1 ends entry.',q:'If number is 27 and the next digit is 3, what does number become?',opts:['30','273','2730','27'],a:1,why:'27 × 10 + 3 = 273.'},
25:{input:'10',output:'Binary = 1010',idea:'Repeated division by 2 produces binary remainders. The remainders are collected in reverse order to form the binary number.',q:'What is decimal 10 in binary?',opts:['1001','1010','1100','1110'],a:1,why:'10 = 8 + 2, so its binary representation is 1010.'},
26:{input:'1010',output:'Decimal = 10',idea:'Each binary digit is multiplied by its corresponding power of 2, starting with 2⁰ at the right.',q:'What is the decimal value of binary 1010?',opts:['8','9','10','12'],a:2,why:'1×8 + 0×4 + 1×2 + 0×1 = 10.'},
27:{input:'12',output:'Decimal = 10',idea:'Octal uses base 8. Each digit is multiplied by a power of 8 according to its position.',q:'What is octal 12 in decimal?',opts:['8','9','10','12'],a:2,why:'1×8 + 2×1 = 10.'},
28:{input:'10',output:'Octal = 12',idea:'Repeated division by 8 gives the octal digits through the remainders.',q:'What is decimal 10 in octal?',opts:['10','11','12','20'],a:2,why:'10 divided by 8 gives quotient 1 and remainder 2, so octal is 12.'},
29:{input:'1010',output:'Octal = 12',idea:'The program first converts binary to decimal, then converts that decimal value to octal.',q:'What is the octal equivalent of binary 1010?',opts:['10','11','12','14'],a:2,why:'Binary 1010 is decimal 10, which is octal 12.'},
30:{input:'12',output:'Binary = 1010',idea:'The program converts octal to decimal first, then converts the decimal value to binary.',q:'What is octal 12 in binary?',opts:['1000','1001','1010','1100'],a:2,why:'Octal 12 equals decimal 10, and decimal 10 is binary 1010.'},
31:{input:'17',output:'Number is Prime',idea:'A prime number is greater than 1 and has exactly two positive factors: 1 and itself. The loop checks possible divisors.',q:'Why is 1 not considered a prime number?',opts:['It is even','It has only one positive factor','It is negative','It is divisible by 2'],a:1,why:'A prime number must have exactly two distinct positive factors. 1 has only one.'},
32:{input:'7',output:'Fibonacci Series:\n0 1 1 2 3 5 8',idea:'Each Fibonacci term after the first two is the sum of the two previous terms.',q:'What is the next Fibonacci term after 0, 1, 1, 2, 3, 5?',opts:['6','7','8','10'],a:2,why:'The next term is 3 + 5 = 8.'},
33:{input:'7',output:'Tribonacci Series:\n0 1 1 2 4 7 13',idea:'Each Tribonacci term is the sum of the previous three terms. This program starts with 0, 1 and 1.',q:'How is each new Tribonacci term calculated?',opts:['Sum of previous two terms','Product of previous three terms','Sum of previous three terms','Previous term plus 1'],a:2,why:'The program calculates d = a + b + c, the sum of the previous three terms.'},
34:{input:'2\n3\n5',output:'Arithmetic Progression:\n2 5 8 11 14',idea:'An arithmetic progression adds the same common difference to each term. Term i is a + i*d, starting with i=0.',q:'What is the common difference in 2, 5, 8, 11, 14?',opts:['2','3','5','8'],a:1,why:'Each term increases by 3.'},
35:{input:'2\n3\n5',output:'Geometric Progression:\n2 6 18 54 162',idea:'A geometric progression multiplies each term by the same common ratio to get the next term.',q:'What is the common ratio in 2, 6, 18, 54?',opts:['2','3','6','9'],a:1,why:'Each term is multiplied by 3 to get the next term.'},
  36:{input:"5\n10 20 30 40 50",output:"10 20 30 40 50",idea:"A one-dimensional array stores multiple values of the same data type in consecutive indexed positions. The first element is a[0], and the last of n elements is a[n-1].",q:"What is the index of the first element in a C array?",opts:["0", "1", "-1", "n"],a:0,why:"C array indexing starts at 0, so the first element is a[0]."},
  37:{input:"5\n4 8 2 10 6",output:"Sum = 30\nMinimum = 2\nMaximum = 10\nAverage = 6.00",idea:"A loop visits each array element once. Maintain a running sum and compare each value to the current minimum and maximum. Cast sum to float to calculate a fractional average.",q:"Why is (float)sum/n used for average?",opts:["To force integer division", "To allow a fractional result", "To sort the array", "To find the maximum"],a:1,why:"Casting sum to float makes the division floating-point, so values such as 2.5 are not truncated."},
  38:{input:"5\n1 3 3 5 7",output:"Median = 3.00\nMode = 3",idea:"The median is the middle value after sorting. For an even number of elements, it is the average of the two middle values. The mode is the value occurring most often.",q:"What must be done before finding the median using the middle index?",opts:["Sort the array", "Reverse the array", "Delete duplicates", "Find the sum"],a:0,why:"Sorting places values in order, making the middle position represent the median."},
  39:{input:"5\n4 8 2 9 6\n9",output:"Found at index 3",idea:"Linear search compares the key with each element from the beginning. It works on sorted and unsorted arrays. Its worst-case time grows linearly with the number of elements.",q:"Does linear search require a sorted array?",opts:["Yes, always", "No", "Only for odd sizes", "Only for strings"],a:1,why:"Linear search simply checks every element, so the input array does not need to be sorted."},
  40:{input:"5\n2 4 6 8 10\n8",output:"Found at index 3",idea:"Binary search compares the middle element with the key and discards half of the remaining range. The array must be sorted before the search begins.",q:"What is the essential requirement for binary search?",opts:["Array must be sorted", "Array must have even length", "All values must be unique", "Array must contain zero"],a:0,why:"Binary search relies on sorted order to decide which half can contain the key."},
  41:{input:"5\n5 1 4 2 8",output:"1 2 4 5 8",idea:"Bubble sort compares adjacent elements and swaps them if they are in the wrong order. After each pass, the largest remaining value moves to the end.",q:"Which elements does bubble sort compare in each inner-loop step?",opts:["Adjacent elements", "Only first and last", "Random elements", "Only middle elements"],a:0,why:"Bubble sort compares a[j] and a[j+1], which are adjacent positions."},
  42:{input:"2 3\n1 2 3 4 5 6",output:"1 2 3\n4 5 6",idea:"A two-dimensional array stores values in rows and columns. Use two indices: a[row][column]. The outer loop commonly controls rows and the inner loop controls columns.",q:"How many indices are used to access a 2D array element?",opts:["One", "Two", "Three", "None"],a:1,why:"A 2D array element is identified by its row index and column index."},
  43:{input:"2 2\n1 2 3 4\n5 6 7 8",output:"6 8\n10 12",idea:"Matrix addition adds elements at matching row and column positions. Both matrices must have identical dimensions.",q:"Can matrices of different dimensions be added directly?",opts:["Yes", "No", "Only if square", "Only if values are positive"],a:1,why:"For each position (i,j), both matrices need an element to add, so their dimensions must match."},
  44:{input:"2 2\n1 2 3 4\n2 2\n5 6 7 8",output:"19 22\n43 50",idea:"For A (r1\u00d7c1) multiplied by B (r2\u00d7c2), the inner dimensions must match: c1 must equal r2. Each result cell is a row-column dot product.",q:"For A\u00d7B, which dimensions must be equal?",opts:["Rows of A and rows of B", "Columns of A and rows of B", "Columns of A and columns of B", "No dimensions"],a:1,why:"The number of columns in the first matrix must equal the number of rows in the second matrix."},
  45:{input:"2 3\n1 2 3 4 5 6",output:"1 4\n2 5\n3 6",idea:"The transpose of a matrix is formed by swapping row and column positions: element a[i][j] becomes element at position [j][i].",q:"What happens to rows and columns in a transpose?",opts:["They are interchanged", "They are added", "They are sorted", "They are deleted"],a:0,why:"Transpose converts rows into columns and columns into rows."},
  46:{input:"12",output:"2 2 3",idea:"A prime factor is a prime number that divides the original number. Repeatedly divide by the smallest available divisor and print it each time.",q:"What are the prime factors of 12, including repetition?",opts:["2, 2, 3", "2, 6", "3, 4", "1, 12"],a:0,why:"12 = 2 \u00d7 2 \u00d7 3, and all three factors are prime."},
  47:{input:"220 284",output:"Amicable numbers",idea:"Two distinct positive numbers are amicable if the sum of proper divisors of each equals the other number. For example, 220 and 284 form an amicable pair.",q:"What is the sum of proper divisors of 220?",opts:["284", "220", "110", "504"],a:0,why:"The proper divisors of 220 add up to 284; the proper divisors of 284 add up to 220."},
  48:{input:"5",output:"120",idea:"Factorial is the product of all positive integers up to n. By definition, 0! is 1. The result grows quickly, so integer types have finite limits.",q:"What is 0! equal to?",opts:["0", "1", "Undefined", "-1"],a:1,why:"0! is defined as 1, which also makes factorial formulas consistent."},
  49:{input:"8 + 2",output:"10.00",idea:"switch evaluates an expression and transfers control to the matching case label. break prevents execution from falling through into the next case.",q:"What does break do in a switch case?",opts:["Stops the switch case sequence", "Repeats the case", "Declares a variable", "Reads input"],a:0,why:"break exits the switch statement after the selected operation."},
  50:{input:"1 2 3 4 5 6 7 8 9 10",output:"1 2 3 5 6 7",idea:"continue skips the remaining statements in the current iteration and moves to the next iteration. break terminates the nearest loop or switch.",q:"Which statement exits the loop immediately?",opts:["continue", "break", "return type", "case"],a:1,why:"break terminates the loop; continue only skips the current iteration."},
  51:{input:"1.0 5",output:"0.841471",idea:"The sine series is x \u2212 x\u00b3/3! + x\u2075/5! \u2212 ... . This recurrence computes each next term from the previous one. Input x is in radians.",q:"In the sine Taylor series, what is the sign pattern of terms?",opts:["All positive", "Alternating positive and negative", "All negative", "No pattern"],a:1,why:"The sine series alternates signs: positive, negative, positive, negative, and so on."},
  52:{input:"1.0 6",output:"0.540302",idea:"The cosine series is 1 \u2212 x\u00b2/2! + x\u2074/4! \u2212 ... . More terms generally improve the approximation near x=0.",q:"What is the first term in the cosine Taylor series?",opts:["x", "1", "x\u00b2", "0"],a:1,why:"The cosine Taylor series begins with 1, followed by -x\u00b2/2! and later terms."},
  53:{input:"100000",output:"3.141583",idea:"The Gregory-Leibniz series is \u03c0/4 = 1 \u2212 1/3 + 1/5 \u2212 1/7 + ... . It converges slowly, so many terms are needed for a close approximation.",q:"What is multiplied by the series sum to approximate pi?",opts:["2", "3", "4", "10"],a:2,why:"The series represents \u03c0/4, so multiply its sum by 4."},
  54:{input:"5",output:"120",idea:"Recursion occurs when a function calls itself. The base case stops further calls; each recursive call must move toward that base case.",q:"What prevents infinite recursion in factorial?",opts:["A base case", "A printf statement", "An array", "A switch"],a:0,why:"The base case for factorial is n <= 1, which returns 1 without another recursive call."},
  55:{input:"coding",output:"Length = 6\nCopy = coding",idea:"A C string is a character array ending with the null character '\\0'. strlen counts characters before '\\0'; strcpy copies the string including its terminator.",q:"Which header declares strlen and strcpy?",opts:["stdio.h", "string.h", "math.h", "stdlib.h"],a:1,why:"strlen and strcpy are declared in the standard header string.h."},
  56:{input:"hello",output:"olleh",idea:"To reverse a string in place, swap the first and last characters, then move inward until the middle is reached.",q:"How many swaps are needed for a string of length 6?",opts:["3", "6", "5", "2"],a:0,why:"Each swap handles two characters, so floor(6/2) = 3 swaps are needed."},
  57:{input:"48 18",output:"GCD = 6",idea:"A function prototype tells the compiler the function name, return type and parameter types before the call. The Euclidean algorithm repeatedly replaces (a,b) with (b,a%b) until b becomes zero.",q:"What does a function return statement do?",opts:["Sends a value back to the caller","Starts a loop","Declares an array","Reads keyboard input"],a:0,why:"return ends the function and sends its result to the calling code."},
  58:{input:"cat dog",output:"Joined = catdog\nCompare = 1",idea:"strcat appends one string to another destination string, while strcmp compares two strings lexicographically. The destination must have enough capacity for the combined text and null terminator.",q:"Which function appends one string to another?",opts:["strlen","strcpy","strcat","strcmp"],a:2,why:"strcat appends the source string at the end of the destination string."},
  59:{input:"5",output:"*\n* *\n* * *\n* * * *\n* * * * *",idea:"A nested loop prints j stars on row i; the outer loop controls rows.",q:"Which statement best describes this program?",opts:["A nested loop prints j stars on row i; the outer loop controls rows.", "It sorts strings alphabetically.", "It reads a file from disk.", "It creates a network connection."],a:0,why:"A nested loop prints j stars on row i; the outer loop controls rows."},
  60:{input:"4",output:"* * * *\n* * *\n* *\n*",idea:"The outer loop decreases the number of rows; the inner loop prints the stars in each row.",q:"Which statement best describes this program?",opts:["The outer loop decreases the number of rows; the inner loop prints the stars in each row.", "It sorts strings alphabetically.", "It reads a file from disk.", "It creates a network connection."],a:0,why:"The outer loop decreases the number of rows; the inner loop prints the stars in each row."},
  61:{input:"4",output:"1\n1 2\n1 2 3\n1 2 3 4",idea:"The row number controls how many values are printed, and j prints values from 1 through i.",q:"Which statement best describes this program?",opts:["The row number controls how many values are printed, and j prints values from 1 through i.", "It sorts strings alphabetically.", "It reads a file from disk.", "It creates a network connection."],a:0,why:"The row number controls how many values are printed, and j prints values from 1 through i."},
  62:{input:"3",output:"1   2   3\n2   4   6\n3   6   9",idea:"The outer loop selects a row and the inner loop calculates each column value.",q:"Which statement best describes this program?",opts:["The outer loop selects a row and the inner loop calculates each column value.", "It sorts strings alphabetically.", "It reads a file from disk.", "It creates a network connection."],a:0,why:"The outer loop selects a row and the inner loop calculates each column value."},
  63:{input:"",output:"Post-increment = 5\nAfter post-increment = 6\nPre-increment = 6\nPost-decrement = 6\nAfter post-decrement = 5\nPre-decrement = 5",idea:"Postfix uses the old value before changing it; prefix changes the value before it is used.",q:"Which statement best describes this program?",opts:["Postfix uses the old value before changing it; prefix changes the value before it is used.", "It sorts strings alphabetically.", "It reads a file from disk.", "It creates a network connection."],a:0,why:"Postfix uses the old value before changing it; prefix changes the value before it is used."},
  64:{input:"5",output:"Sum = 15",idea:"A for loop is suitable when the number of repetitions is known; i is the loop counter.",q:"Which statement best describes this program?",opts:["A for loop is suitable when the number of repetitions is known; i is the loop counter.", "It sorts strings alphabetically.", "It reads a file from disk.", "It creates a network connection."],a:0,why:"A for loop is suitable when the number of repetitions is known; i is the loop counter."},
  65:{input:"5",output:"1 2 3 4 5",idea:"while checks its condition before the loop body, so it may execute zero times.",q:"Which statement best describes this program?",opts:["while checks its condition before the loop body, so it may execute zero times.", "It sorts strings alphabetically.", "It reads a file from disk.", "It creates a network connection."],a:0,why:"while checks its condition before the loop body, so it may execute zero times."},
  66:{input:"3",output:"1 2 3",idea:"do-while checks its condition after the body, so the body executes at least once.",q:"Which statement best describes this program?",opts:["do-while checks its condition after the body, so the body executes at least once.", "It sorts strings alphabetically.", "It reads a file from disk.", "It creates a network connection."],a:0,why:"do-while checks its condition after the body, so the body executes at least once."},
  67:{input:"10 20 5 -1",output:"Count = 3\nSum = 35\nMin = 5\nMax = 20\nAverage = 11.67",idea:"The sentinel -1 ends input and is not included in the statistics. The first value initializes min and max.",q:"Which statement best describes this program?",opts:["The sentinel -1 ends input and is not included in the statistics. The first value initializes min and max.", "It sorts strings alphabetically.", "It reads a file from disk.", "It creates a network connection."],a:0,why:"The sentinel -1 ends input and is not included in the statistics. The first value initializes min and max."},
  68:{input:"255",output:"FF",idea:"Repeatedly divide by 16, store each remainder as a hexadecimal digit, then print the digits in reverse order.",q:"Which statement best describes this program?",opts:["Repeatedly divide by 16, store each remainder as a hexadecimal digit, then print the digits in reverse order.", "It sorts strings alphabetically.", "It reads a file from disk.", "It creates a network connection."],a:0,why:"Repeatedly divide by 16, store each remainder as a hexadecimal digit, then print the digits in reverse order."},
  69:{input:"1A",output:"26",idea:"Process digits from left to right. Each step shifts the accumulated value by base 16 and adds the next digit.",q:"Which statement best describes this program?",opts:["Process digits from left to right. Each step shifts the accumulated value by base 16 and adds the next digit.", "It sorts strings alphabetically.", "It reads a file from disk.", "It creates a network connection."],a:0,why:"Process digits from left to right. Each step shifts the accumulated value by base 16 and adds the next digit."},
  70:{input:"4",output:"* * * *\n*     *\n*     *\n* * * *",idea:"Print stars on the first and last rows or first and last columns; print spaces inside.",q:"Which statement best describes this program?",opts:["Print stars on the first and last rows or first and last columns; print spaces inside.", "It sorts strings alphabetically.", "It reads a file from disk.", "It creates a network connection."],a:0,why:"Print stars on the first and last rows or first and last columns; print spaces inside."}
};

 
const blankTargets = {
  1:'printf("Hello World!\\n");', 2:'printf("Addition = %d\\n", a + b);', 3:'a = a + b;',
  4:'f = (c * 9 / 5) + 32;', 5:'c = (f - 32) * 5 / 9;', 6:'area = length * width;',
  7:'interest = (amount * rate * time) / 100;', 8:'printf("Number is Even\\n");',
  9:'printf("Number is Positive\\n");', 10:'largest = a;', 11:'printf("Grade = A\\n");',
  12:'bmi = weight / (height * height);', 13:'printf("%d\\t%d\\t%d\\n", i, i * i, i * i * i);',
  14:'printf("%d ", i);', 15:'printf("%d x %d = %d\\n", n, i, n * i);',
  16:'digit = n % 10;', 17:'sum = sum + digit;', 18:'reverse = reverse * 10 + digit;',
  19:'sum = sum + digit * digit * digit;', 20:'sum = sum + i;', 21:'sum = sum + n;',
  22:'digit = n / divisor;', 23:'case 7: printf("SEVEN "); break;', 24:'number = number * 10 + digit;',
  25:'remainder = n % 2;', 26:'decimal = decimal + digit * power;', 27:'decimal = decimal + digit * power;',
  28:'remainder = n % 8;', 29:'remainder = decimal % 8;', 30:'remainder = decimal % 2;',
  31:'flag = 1;', 32:'c = a + b;', 33:'d = a + b + c;', 34:'term = a + i * d;', 35:'term = term * r;',
  36:"for (i = 0; i < n; i++) printf(\"%d \", a[i]);",
  37:"sum += a[i];",
  38:"if (a[j] > a[j+1]) { t=a[j]; a[j]=a[j+1]; a[j+1]=t; }",
  39:"for (i = 0; i < n; i++) if (a[i] == key) { pos = i; break; }",
  40:"mid = low + (high-low)/2;",
  41:"if (a[j] > a[j+1]) { t=a[j]; a[j]=a[j+1]; a[j+1]=t; }",
  42:"for (j = 0; j < c; j++) scanf(\"%d\", &a[i][j]);",
  43:"for (j=0;j<c;j++) printf(\"%d \",a[i][j]+b[i][j]);",
  44:"for(k=0;k<c1;k++) c[i][j]+=a[i][k]*b[k][j];",
  45:"printf(\"%d \",a[i][j]);",
  46:"n /= i;",
  47:"puts(\"Amicable numbers\");",
  48:"for (i = 1; i <= n; i++) fact *= i;",
  49:"printf(\"%.2f\\n\", a+b);",
  50:"if (i == 4) continue;",
  51:"term *= -x*x / ((2*i)*(2*i+1));",
  52:"term *= -x*x / ((2*i-1)*(2*i));",
  53:"sum += 1.0/(2*i+1);",
  54:"return n * fact(n-1);",
  55:"strcpy(copy, s);",
  56:"t=s[i]; s[i]=s[len-1-i]; s[len-1-i]=t;",
  57:"return a;",
  58:"strcat(a, b);",
  59:"printf(\"* \");",
  60:"printf(\"* \");",
  61:"printf(\"%d \", j);",
  62:"printf(\"%4d\", i * j);",
  63:"printf(\"Post-increment = %d\\n\", a++);",
  64:"sum += i;",
  65:"i++;",
  66:"} while (i <= n);",
  67:"sum += x;",
  68:"hex[i++] = digits[n % 16];",
  69:"value = value * 16 + digit;",
  70:"if (i == 1 || i == n || j == 1 || j == n) printf(\"* \");"
};
const blankReplacements = {
  8:'printf(\"TODO: print the even result\");',
  9:'printf(\"TODO: print the positive result\");',
  10:'largest = /* TODO: choose the correct variable */ 0;',
  11:'printf(\"TODO: print the correct grade\");',
  14:'printf(\"TODO: print the odd number\");',
  20:'sum += /* TODO: add the divisor */ 0;',
  47:'puts("TODO: check the amicable pair");',
  53:'sum += 0.0; /* TODO: add the positive term */',
  36:"/* TODO: complete this array/algorithm statement */",
  37:"/* TODO: complete this array/algorithm statement */",
  38:"/* TODO: complete this array/algorithm statement */",
  39:"/* TODO: complete this array/algorithm statement */",
  40:"/* TODO: complete this array/algorithm statement */",
  41:"/* TODO: complete this array/algorithm statement */",
  42:"/* TODO: complete this array/algorithm statement */",
  43:"/* TODO: complete this array/algorithm statement */",
  44:"/* TODO: complete this array/algorithm statement */",
  45:"/* TODO: complete this array/algorithm statement */",
  46:"/* TODO: complete this array/algorithm statement */",
  48:"/* TODO: complete this array/algorithm statement */",
  49:"/* TODO: complete this array/algorithm statement */",
  50:"/* TODO: complete this array/algorithm statement */",
  51:"/* TODO: complete this array/algorithm statement */",
  52:"/* TODO: complete this array/algorithm statement */",
  54:"/* TODO: complete this array/algorithm statement */",
  55:"/* TODO: complete this array/algorithm statement */",
  56:"/* TODO: complete this array/algorithm statement */",
  57:"return 0; /* TODO: return the GCD */",
  58:"/* TODO: concatenate the strings */",
  59:'printf("/* TODO: print a star */");',
  60:'printf("/* TODO: print a star */");',
  61:'printf("/* TODO: print the current number */");',
  62:'printf("/* TODO: print the product */");',
  63:'printf("TODO: demonstrate increment/decrement");',
  64:'sum += /* TODO: add the counter */ 0;',
  65:'printf("%d ", /* TODO: print the counter */ i);',
  66:'} while (/* TODO: complete the condition */ 0);',
  67:'sum += /* TODO: add the current value */ 0;',
  68:'hex[i++] = digits[/* TODO: calculate remainder */ 0];',
  69:'value = value * 16 + /* TODO: convert the digit */ 0;',
  70:'if (/* TODO: write the border condition */ 0) printf("* "); else printf("  ");',
};
function makeStarter(program){
  const target=blankTargets[program.id];
  const code=program.code;
  if(!target || !code.includes(target)) return code.replace('return 0;', '/* TODO: complete the main logic above */\n    return 0;');
  return code.replace(target, blankReplacements[program.id] || `/* TODO ${program.id}: complete this statement */`);
}
function firstOutput(value){return (value||'').split('\n').map(x=>x.trim()).find(Boolean)||'No visible output';}
function buildQuiz(program, detail){
  const others=programs.filter(p=>p.id!==program.id);
  const pick=arr=>arr.slice(0,3);
  const input=detail.input.split(/\s+/).filter(Boolean)[0] || 'No input';
  const output=firstOutput(detail.output);
  const code=program.code;
  const construct=code.includes('switch')?'switch statement':code.includes('while')?'while loop':code.includes('for')?'for loop':code.includes('if')?'if-else condition':code.includes('scanf')?'scanf() input':'printf() output';
  const coreLine=code.split('\n').map(x=>x.trim()).find(x=>x===blankTargets[program.id]) || blankTargets[program.id];
  const make=(question,correct,wrong,explanation)=>{
    const opts=[correct,...wrong].slice(0,4);
    const answerIndex=(program.id+question.length)%4;
    const rotated=[...opts.slice(answerIndex),...opts.slice(0,answerIndex)];
    return {question,options:rotated,answer:rotated.indexOf(correct),explanation};
  };
  const distractDescriptions=pick(others.map(x=>x.description));
  const distractOutputs=pick(others.map(x=>firstOutput(details[x.id]?.output)).filter(x=>x!==output));
  const concept=detail.idea;
  const token=code.includes('%')?'% (remainder operator)':code.includes('switch')?'switch-case':code.includes('for')?'for loop':code.includes('while')?'while loop':code.includes('if')?'if condition':'printf()';
  const q=[
    {question:detail.q,options:detail.opts,answer:detail.a,explanation:detail.why},
    make(`What is the main purpose of the “${program.title}” program?`,program.description,distractDescriptions,`This program is designed to ${program.description.toLowerCase()} The title and its input/output behaviour tell us the exact task.`),
    make(`In the sample run for “${program.title}”, what is the first input value?`,input,['0','10','25'].filter(x=>x!==input),`The sample input begins with ${input}. This is the value the program reads first using its input statement.`),
    make(`Which output line appears first in the sample run of “${program.title}”?`,output,distractOutputs,`For the sample input, the first displayed output is “${output}”. Compare the input with the expected output to understand the program's result.`),
    make(`Which idea best explains how “${program.title}” works?`,concept,[`It sorts a list of names alphabetically.`,`It draws a graphic using pixels.`,`It connects to a remote database.`],`The central logic is: ${concept} Read this idea first, then match each line of code to that job.`),
    make(`Which C concept is used most directly in this program?`,construct,['array sorting','file handling','recursion'].filter(x=>x!==construct),`The source code uses a ${construct}. This construct controls how the program reads input, makes decisions, repeats work, or displays results.`),
    make(`Which statement is the key step in the “${program.title}” logic?`,coreLine,[`printf("Wrong result\\n");`,`n = n + 1;`,`return 1;`],`The key statement is “${coreLine}”. It performs an important part of the calculation or output. Understand what each variable means before changing it.`),
    make(`What should you check first if your output does not match the sample for “${program.title}”?`,'Check the input values and the main logic statement.',['Change every variable name.','Delete the #include line.','Add random printf statements.'],`Start by checking the input format, then trace the important statement: ${coreLine}. A small input mistake can change the entire output.`),
    make(`Which change would most likely break the expected result of “${program.title}”?`,'Removing or changing the main logic statement.', ['Changing indentation only.','Adding a comment.','Changing spaces between statements.'],`The main calculation/decision statement is essential. For this program, pay special attention to: ${coreLine}`),
    make(`What is the best way to practise “${program.title}” after reading the explanation?`,'Complete the TODO line, run the sample input, then test another input.',['Memorise the output without reading the code.','Remove the input statement.','Skip testing the program.'],`Programming becomes clear when you write the missing logic yourself. Complete the TODO, run the given sample, compare the output, and then try a different valid input.`)
  ];
  return q;
}

function buildPstQuiz(topic, allTopics) {
  const distractors = allTopics.filter(t => t.id !== topic.id).map(t => t.key);
  const prompts = [
    `Which statement best explains "${topic.title}"?`,
    `What is the central idea of "${topic.title}"?`,
    `Which point should you remember about "${topic.title}"?`,
    `Which statement is most closely related to "${topic.title}"?`,
    `What is the key rule for "${topic.title}"?`,
    `Which explanation matches "${topic.title}"?`,
    `What should a student apply when solving "${topic.title}"?`,
    `Which concept is being tested in "${topic.title}"?`,
    `Choose the most accurate note about "${topic.title}".`,
    `Which statement summarizes "${topic.title}"?`
  ];
  return prompts.map((question, i) => {
    const wrong = [];
    for (let j = 0; j < 3; j++) wrong.push(distractors[(i * 3 + j) % distractors.length] || "Not applicable to this topic.");
    const options = [topic.key, ...wrong];
    const shift = i % 4;
    const shuffled = options.slice(shift).concat(options.slice(0, shift));
    return { question, options: shuffled, answer: shuffled.indexOf(topic.key), explanation: `${topic.description} ${topic.example}` };
  });
}

function App(){
  const [page,setPage]=useState('home');
  const [pstUnit,setPstUnit]=useState(0);
  const [pstTopic,setPstTopic]=useState(0);
  const [pstQuizIndex,setPstQuizIndex]=useState(0);
  const [pstAnswer,setPstAnswer]=useState('');
  const [pstChecked,setPstChecked]=useState(false);
  const [pstShowCode,setPstShowCode]=useState(false);
  const [selected,setSelected]=useState(programs[0]);
  const [search,setSearch]=useState('');
  const [filter,setFilter]=useState('All');
  const [code,setCode]=useState(makeStarter(programs[0]));
  const [stdin,setStdin]=useState(details[1].input);
  const [output,setOutput]=useState('Complete the TODO line, then run your code.');
  const [running,setRunning]=useState(false);
  const [quizIndex,setQuizIndex]=useState(0);
  const [answer,setAnswer]=useState('');
  const [quizResult,setQuizResult]=useState(null);
  const [showSolution,setShowSolution]=useState(false);
  const [showGuide,setShowGuide]=useState(()=>localStorage.getItem('cq-guide-seen')!=='yes');
  const [done,setDone]=useState(()=>JSON.parse(localStorage.getItem('cq-done')||'[]'));
  const [xp,setXp]=useState(()=>Number(localStorage.getItem('cq-xp')||0));
  const [student,setStudent]=useState(()=>localStorage.getItem('cq-student')||'');
  const [nameDraft,setNameDraft]=useState('');
  const [quizDone,setQuizDone]=useState(()=>JSON.parse(localStorage.getItem('cq-quiz-done')||'{}'));
  const filtered=useMemo(()=>programs.filter(p=>(filter==='All'||p.category===filter)&&`${p.title} ${p.description}`.toLowerCase().includes(search.toLowerCase())),[filter,search]);
  const quiz=useMemo(()=>buildQuiz(selected,details[selected.id]),[selected]);
  const currentQuestion=quiz[quizIndex];
  const activePstUnit=pstUnits[pstUnit];
  const activePstTopic=activePstUnit.topics[pstTopic];
  const allPstTopics=pstUnits.flatMap(u=>u.topics);
  const pstQuiz=buildPstQuiz(activePstTopic,allPstTopics);
  const activePstQuestion=pstQuiz[pstQuizIndex];
  function selectPstTopic(ui,ti){setPstUnit(ui);setPstTopic(ti);setPstQuizIndex(0);setPstAnswer('');setPstChecked(false);setPstShowCode(false);}
  function openProgram(p){setSelected(p);setCode(makeStarter(p));setStdin(details[p.id].input);setOutput('Complete the TODO line, then run your code.');setQuizIndex(0);setAnswer('');setQuizResult(null);setShowSolution(false);setPage('program');window.scrollTo(0,0);}
  function finishGuide(){localStorage.setItem('cq-guide-seen','yes');setShowGuide(false);}
  function complete(id){if(done.includes(id))return;const next=[...done,id];setDone(next);localStorage.setItem('cq-done',JSON.stringify(next));setXp(v=>{localStorage.setItem('cq-xp',String(v+25));return v+25;});}
  async function run(){
    setRunning(true);
    setOutput('Connecting to C compiler…');
    try{
      if(!code.trim()) throw new Error('Editor is empty. Please enter your C program first.');
      const listRes=await fetch('https://wandbox.org/api/list.json',{headers:{'Accept':'application/json'}});
      if(!listRes.ok) throw new Error(`Compiler list request failed (${listRes.status}). Please try again.`);
      const compilers=await listRes.json();
      const cCompilers=compilers.filter(item=>String(item.language||'').toLowerCase()==='c' && /^gcc/i.test(item.name||''));
      if(!cCompilers.length) throw new Error('No GCC C compiler is currently available. Please try again later.');
      const compiler=cCompilers.find(item=>!/(head|snapshot|trunk)/i.test(item.name))||cCompilers[0];
      setOutput(`Compiling with ${compiler.name}…`);
      const res=await fetch('https://wandbox.org/api/compile.json',{
        method:'POST',
        headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify({compiler:compiler.name,code,stdin,save:false})
      });
      if(!res.ok) throw new Error(`Compiler service returned ${res.status}. Please retry in a moment.`);
      const data=await res.json();
      const parts=[];
      if(data.compiler_error) parts.push(`COMPILE ERROR\n${data.compiler_error}`);
      else if(data.compiler_output) parts.push(data.compiler_output);
      if(data.program_output) parts.push(data.program_output);
      if(data.program_error) parts.push(`RUNTIME ERROR\n${data.program_error}`);
      if(data.compiler_message) parts.push(data.compiler_message);
      if(data.program_message) parts.push(data.program_message);
      if(String(data.status)==='0') setOutput(parts.join('\n').trim()||'Program executed successfully with no output.');
      else setOutput(parts.join('\n').trim()||`Program finished with status ${data.status??'unknown'}.`);
    }catch(e){
      setOutput(`Compiler connection failed: ${e.message}\nYour code is still saved in the editor.`);
    }finally{setRunning(false);}
  }
  function submitQuiz(){if(answer==='')return;const ok=Number(answer)===currentQuestion.answer;setQuizResult(ok?'correct':'incorrect');if(ok){const key=`${selected.id}-${quizIndex}`;if(!quizDone[key]){const next={...quizDone,[key]:true};setQuizDone(next);localStorage.setItem('cq-quiz-done',JSON.stringify(next));setXp(v=>{localStorage.setItem('cq-xp',String(v+5));return v+5;});}}}
  function nextQuestion(){setQuizIndex(i=>(i+1)%10);setAnswer('');setQuizResult(null);}
  function saveName(e){e.preventDefault();const n=nameDraft.trim();if(n){setStudent(n);localStorage.setItem('cq-student',n);}}
  return <div className="app">
    <header className="topbar"><button className="logo" onClick={()=>setPage('home')}><span className="logo-icon">C</span><span>C QUEST<small>LEARN C STEP BY STEP</small></span></button><nav><button className={page==='home'?'nav active':'nav'} onClick={()=>setPage('home')}>Home</button><button className={page==='library'||page==='program'?'nav active':'nav'} onClick={()=>setPage('library')}>Programs <span className="nav-count">{programs.length}</span></button><button className={page==='pst'?'nav active':'nav'} onClick={()=>setPage('pst')}>PST Syllabus <span className="nav-count">60</span></button><button className={page==='progress'?'nav active':'nav'} onClick={()=>setPage('progress')}>My progress</button><button className={page==='duo'?'nav active duo-nav':'nav duo-nav'} onClick={()=>setPage('duo')}>⚡ DUO</button></nav><div className="top-right"><button className="help-button" onClick={()=>setShowGuide(true)}>? Help</button><span className="xp">✦ {xp} XP</span><span className="student">{student||'Guest student'}</span></div></header>
    {page==='duo'&&<Duo student={student} done={done} totalPrograms={programs.length} programs={programs} details={details} onBack={()=>setPage('home')}/> }
    {page==='home'&&<main className="wrap"><section className="welcome"><div className="welcome-copy"><span className="eyebrow">C PROGRAMMING · BEGINNER FRIENDLY</span><h1>Learn C programming<br/><em>one program at a time.</em></h1><p>Complete PST syllabus in 4 units, plus a growing C lab program library. Learn concepts, study code and practise topic-wise questions.</p><div className="actions"><button className="primary" onClick={()=>setPage('library')}>Browse all {programs.length} programs <span>→</span></button><button className="secondary" onClick={()=>openProgram(programs[0])}>Start learning</button><button className="secondary" onClick={()=>setPage('pst')}>Open PST syllabus →</button></div><div className="creator">A STUDENT LEARNING SPACE · CREATED BY <b>PRIYANSHU RATHI</b></div></div><div className="welcome-art"><div className="code-tile"><span>01</span><b>#include</b> <i>&lt;stdio.h&gt;</i><br/><b>int main</b>() {'{'}<br/>&nbsp;&nbsp;printf(<i>"Hello World!"</i>);<br/>&nbsp;&nbsp;<b>return</b> 0;<br/>{'}'}<div className="tile-bottom"><span className="green-dot"/> C PROGRAM · READY</div></div></div></section>
      <section className="quick-stats"><div><strong>{programs.length}</strong><span>LAB PROGRAMS</span></div><div><strong>{done.length}/{programs.length}</strong><span>COMPLETED</span></div><div><strong>{xp}</strong><span>XP EARNED</span></div></section>
      <section className="section-title"><div><span className="eyebrow">YOUR FIRST STEPS</span><h2>How to use C QUEST</h2></div><button className="plain-link" onClick={()=>setShowGuide(true)}>Open guide →</button></section>
      <div className="home-cards"><button onClick={()=>setPage('library')}><span className="home-card-icon">1</span><b>Choose a program</b><p>Open any topic from the complete program library.</p><span className="card-link">Browse programs →</span></button><button onClick={()=>openProgram(programs[0])}><span className="home-card-icon">2</span><b>Learn and complete code</b><p>Read the lesson, fill the TODO line and run your C code.</p><span className="card-link">Try a program →</span></button><button onClick={()=>setPage('progress')}><span className="home-card-icon">3</span><b>Practise and track</b><p>Answer 10 questions per topic and see your progress.</p><span className="card-link">View progress →</span></button></div>
      <footer>{programs.length} C PROGRAMS · PST SYLLABUS PRACTICE <span>·</span> MADE BY PRIYANSHU RATHI</footer></main>}
    {page==='library'&&<main className="wrap"><div className="page-head"><span className="eyebrow">STEP 1 · CHOOSE A TOPIC</span><h1>Program library</h1><p>Open a topic. Every program includes a lesson, incomplete code and 10 practice questions.</p></div><div className="toolbar"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search programs…"/><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option>{categories.map(c=><option key={c}>{c}</option>)}</select><span className="result-count">{filtered.length} of {programs.length} programs</span></div><div className="program-list">{filtered.map(p=><button className="program-row" key={p.id} onClick={()=>openProgram(p)}><span className="row-number">{String(p.id).padStart(2,'0')}</span><span className="row-main"><b>{p.title}</b><small>{p.description}</small></span><span className="row-category">{p.category}</span><span className={done.includes(p.id)?'row-done':'row-arrow'}>{done.includes(p.id)?'✓ Done':'Open →'}</span></button>)}</div>{!filtered.length&&<div className="empty">No programs match that search. Try another word.</div>}<footer>MADE BY PRIYANSHU RATHI</footer></main>}
    {page==='program'&&<main className="wrap program-wrap"><button className="back" onClick={()=>setPage('library')}>← Back to programs</button><div className="program-heading"><div><span className="eyebrow">PROGRAM {String(selected.id).padStart(2,'0')} OF {programs.length} · {selected.category.toUpperCase()}</span><h1>{selected.title}</h1><p>{selected.description}</p></div><span className={done.includes(selected.id)?'complete-pill':'number-pill'}>{done.includes(selected.id)?'✓ Completed':'25 XP'}</span></div>
      <section className="howto-strip"><b>Follow these 4 steps:</b><span>1. Read the lesson</span><span>2. Fill the TODO</span><span>3. Run and compare</span><span>4. Answer 10 questions</span></section>
      <section className="lesson-card full-lesson"><div className="card-heading"><span className="step">1</span><div><b>Understand the topic</b><small>Meaning, how it works, example and important code lines.</small></div></div><div className="lesson-content">{selected.id===31?<><h3>What is a Prime Number?</h3><p>A <b>prime number</b> is a whole number greater than 1 that has exactly two positive factors: <b>1 and itself</b>. For example, 2, 3, 5, 7, 11 and 13 are prime. Numbers such as 4, 6, 8, 9 and 12 are not prime because they have additional factors.</p><h4>How does the program check it?</h4><ol><li>Read the number <code>n</code>.</li><li>Start checking possible divisors from <code>2</code>.</li><li>For each <code>i</code>, check <code>n % i == 0</code>. The remainder operator <code>%</code> tells whether <code>i</code> divides <code>n</code> exactly.</li><li>If the remainder is zero, a divisor other than 1 and the number itself exists, so it is not prime.</li><li>If no divisor is found and <code>n &gt; 1</code>, the number is prime.</li></ol><h4>Dry run: n = 7</h4><div className="dryrun"><span>i = 2 → 7 % 2 = 1</span><span>i = 3 → 7 % 3 = 1</span><span>Loop ends without a divisor</span><b>Result: 7 is Prime</b></div><h4>Important points</h4><ul><li><code>0</code> and <code>1</code> are not prime.</li><li><code>2</code> is the smallest and only even prime number.</li><li>If a number is divisible by any value from 2 up to its square root, it is not prime.</li><li>Example: 9 is not prime because <code>9 % 3 == 0</code>.</li></ul></>:<><h3>{selected.title}: concept and logic</h3><p>{details[selected.id].idea}</p><h4>What the program does</h4><p>{selected.description} The program reads the sample input, processes it using the C statements below, and displays the result.</p><h4>Step-by-step approach</h4><ol><li><b>Input:</b> Read the required value(s) using <code>scanf()</code>. Sample input: <code>{details[selected.id].input||'No input required'}</code>.</li><li><b>Process:</b> {details[selected.id].idea}</li><li><b>Output:</b> Display the calculated or checked result using <code>printf()</code>.</li><li><b>Verify:</b> Compare your run with the sample output shown beside the code.</li></ol><h4>Sample output</h4><pre className="lesson-output">{details[selected.id].output}</pre><h4>Remember</h4><p>Understand what each variable stores, what each condition checks, and how the loop or calculation changes the value. Try a second input after the sample works.</p></>}</div></section>
      <div className="learning-grid practice-grid"><section className="lesson-card"><div className="card-heading"><span className="step">2</span><div><b>Complete the missing code</b><small>A key statement has been removed. Write it yourself.</small></div></div><div className="editor-title"><span><i/> main.c · STARTER CODE</span><span>FILL THE TODO</span></div><textarea className="editor" spellCheck="false" value={code} onChange={e=>setCode(e.target.value)}/><div className="runbar"><span>Replace the TODO comment with the missing C statement.</span><button className="secondary small-action" onClick={()=>setCode(makeStarter(selected))}>Reset starter</button><button className="primary run" onClick={run} disabled={running}>{running?'Running…':'▶ Run code'}</button></div><div className="solution-toggle"><button className="plain-link" onClick={()=>setShowSolution(v=>!v)}>{showSolution?'Hide full solution':'Need help? Show full solution'}</button>{showSolution&&<pre className="solution-code">{selected.code}</pre>}</div><div className="input-output"><div><label>YOUR INPUT</label><textarea value={stdin} onChange={e=>setStdin(e.target.value)} placeholder="Type input here"/></div><div><label>PROGRAM OUTPUT</label><pre>{output}</pre></div></div></section>
      <aside className="side-lesson"><section className="info-card"><div className="card-heading"><span className="step">3</span><div><b>Sample run</b><small>Use this to check your program</small></div></div><label className="sample-label">SAMPLE INPUT</label><pre>{details[selected.id].input||'(No input needed)'}</pre><label className="sample-label">EXPECTED OUTPUT</label><pre className="sample-output">{details[selected.id].output}</pre></section><section className="info-card explain"><div className="card-heading"><span className="step">4</span><div><b>Key idea</b><small>Remember this while coding</small></div></div><p>{details[selected.id].idea}</p></section><button className="complete-button" onClick={()=>complete(selected.id)} disabled={done.includes(selected.id)}>{done.includes(selected.id)?'✓ Program completed':'Mark lesson complete · +25 XP'}</button></aside></div>
      <section className="quiz-card"><div className="card-heading"><span className="step">5</span><div><b>Practice quiz · 10 questions</b><small>Each answer includes its own explanation. Earn 5 XP for each correct answer.</small></div><span className="unique-tag">{quizIndex+1} / 10</span></div><div className="quiz-progress"><div style={{width:`${(quizIndex+1)*10}%`}}/></div><h3>{currentQuestion.question}</h3><div className="quiz-options">{currentQuestion.options.map((opt,i)=><button key={`${quizIndex}-${i}`} onClick={()=>{setAnswer(String(i));setQuizResult(null);}} className={answer===String(i)?'quiz-option chosen':'quiz-option'}><span>{String.fromCharCode(65+i)}</span>{opt}</button>)}</div><div className="quiz-actions"><button className="primary" onClick={submitQuiz} disabled={answer===''||quizResult==='correct'}>Check answer</button>{quizResult&&<div className={`answer-explanation ${quizResult}`}><b>{quizResult==='correct'?'Correct! +5 XP':'Not quite — try again.'}</b><p>{currentQuestion.explanation}</p></div>}{quizResult==='correct'&&<button className="secondary" onClick={nextQuestion}>{quizIndex===9?'Restart quiz':'Next question →'}</button>}</div></section>
      <div className="program-nav"><button className="secondary" disabled={selected.id===1} onClick={()=>openProgram(programs[selected.id-2])}>← Previous program</button><span>{selected.id} / {programs.length} · {Object.keys(quizDone).filter(k=>k.startsWith(`${selected.id}-`)).length}/10 quiz answers correct</span><button className="primary" disabled={selected.id===programs.length} onClick={()=>openProgram(programs[selected.id])}>Next program →</button></div><footer>MADE BY PRIYANSHU RATHI</footer></main>}
    {page==='pst'&&<main className="wrap pst-page">
      <div className="page-head"><span className="eyebrow">BCA-1004T · PROBLEM SOLVING TECHNIQUES</span><h1>Complete PST syllabus</h1><p>All 4 units · 60 syllabus topics · explanations, examples, C code and 10 concept checks per topic.</p></div>
      <div className="pst-layout">
        <aside className="pst-sidebar">
          {pstUnits.map((unit,ui)=><section className="pst-unit-nav" key={unit.id}>
            <button className={pstUnit===ui?'pst-unit active':'pst-unit'} onClick={()=>{setPstUnit(ui);setPstTopic(0);setPstQuizIndex(0);setPstAnswer('');setPstChecked(false);}}>
              <span>{unit.label}</span><b>{unit.title}</b><small>{unit.topics.length} topics</small>
            </button>
            {pstUnit===ui&&unit.topics.map((topic,ti)=><button key={topic.id} className={pstTopic===ti?'pst-topic active':'pst-topic'} onClick={()=>selectPstTopic(ui,ti)}>{String(ti+1).padStart(2,'0')} · {topic.title}</button>)}
          </section>)}
        </aside>
        <section className="pst-content">
          <div className="pst-topic-head"><span className="eyebrow">{activePstUnit.label} · TOPIC {pstTopic+1}/{activePstUnit.topics.length}</span><h2>{activePstTopic.title}</h2></div>
          <article className="pst-lesson"><h3>Concept explained</h3><p>{activePstTopic.description}</p><div className="pst-example"><b>Example / working idea</b><p>{activePstTopic.example}</p></div><div className="pst-key"><b>Remember</b><p>{activePstTopic.key}</p></div></article>
          {activePstTopic.code&&<article className="pst-code-card"><div className="card-heading"><div><b>C code example</b><small>{activePstTopic.task||'Study the logic and try changing the input.'}</small></div><button className="secondary small-action" onClick={()=>setPstShowCode(v=>!v)}>{pstShowCode?'Hide code':'Show code'}</button></div>{pstShowCode&&<pre className="pst-code">{activePstTopic.code}</pre>}<p className="pst-code-note">Practice: run the example in your C compiler, then modify it for at least two different test cases.</p></article>}
          <article className="pst-quiz-card"><div className="card-heading"><div><b>Topic practice · 10 questions</b><small>Choose an answer, then check it to read the explanation.</small></div><span className="unique-tag">{pstQuizIndex+1} / 10</span></div><div className="quiz-progress"><div style={{width:`${(pstQuizIndex+1)*10}%`}}/></div><h3>{activePstQuestion.question}</h3><div className="quiz-options">{activePstQuestion.options.map((opt,i)=><button key={i} className={pstAnswer===String(i)?'quiz-option chosen':'quiz-option'} onClick={()=>{setPstAnswer(String(i));setPstChecked(false);}}><span>{String.fromCharCode(65+i)}</span>{opt}</button>)}</div><div className="quiz-actions"><button className="primary" disabled={pstAnswer===''||pstChecked} onClick={()=>setPstChecked(true)}>Check answer</button>{pstChecked&&<div className={`answer-explanation ${Number(pstAnswer)===activePstQuestion.answer?'correct':'incorrect'}`}><b>{Number(pstAnswer)===activePstQuestion.answer?'Correct!':'Review this concept'}</b><p>{activePstQuestion.explanation}</p></div>}{pstChecked&&<button className="secondary" onClick={()=>{setPstQuizIndex((pstQuizIndex+1)%10);setPstAnswer('');setPstChecked(false);}}>{pstQuizIndex===9?'Restart questions':'Next question →'}</button>}</div></article>
          <div className="program-nav"><button className="secondary" disabled={pstTopic===0} onClick={()=>selectPstTopic(pstUnit,pstTopic-1)}>← Previous topic</button><span>{activePstUnit.label} · {pstTopic+1} / {activePstUnit.topics.length}</span><button className="primary" disabled={pstTopic===activePstUnit.topics.length-1} onClick={()=>selectPstTopic(pstUnit,pstTopic+1)}>Next topic →</button></div>
        </section>
      </div><footer>MADE BY PRIYANSHU RATHI</footer></main>}
    {page==='progress'&&<main className="wrap"><div className="page-head"><span className="eyebrow">YOUR LEARNING JOURNEY</span><h1>My progress</h1><p>Every completed program moves you forward.</p></div><section className="progress-summary"><div><strong>{done.length} <small>/ {programs.length}</small></strong><span>PROGRAMS COMPLETED</span></div><div><strong>{xp}</strong><span>TOTAL XP</span></div><div className="progress-track"><div style={{width:`${done.length/programs.length*100}%`}}/></div><p>{Math.round(done.length/programs.length*100)}% of the lab programs completed</p></section><section className="name-card"><form onSubmit={saveName}><label>DISPLAY NAME</label><input value={nameDraft} onChange={e=>setNameDraft(e.target.value)} placeholder={student||'Enter your name'}/><button className="secondary">Save name</button></form></section><div className="section-title"><div><span className="eyebrow">COMPLETED WORK</span><h2>Your finished programs</h2></div></div><div className="program-list">{programs.filter(p=>done.includes(p.id)).map(p=><button className="program-row" key={p.id} onClick={()=>openProgram(p)}><span className="row-number">{String(p.id).padStart(2,'0')}</span><span className="row-main"><b>{p.title}</b><small>{p.description}</small></span><span className="row-done">✓ Done</span></button>)}</div>{!done.length&&<div className="empty">No completed programs yet. Open the program library and start with any topic.</div>}<footer>MADE BY PRIYANSHU RATHI</footer></main>}
    {showGuide&&<div className="guide-backdrop"><section className="guide-modal"><span className="eyebrow">WELCOME TO C QUEST</span><h2>Your simple learning guide</h2><p className="guide-intro">Har program ko isi order mein complete karo. Koi step skip karne ki zaroorat nahi.</p><div className="guide-step"><b>1</b><div><strong>Choose a program</strong><p>Programs tab kholo aur jis topic ko seekhna hai, us par click karo.</p></div></div><div className="guide-step"><b>2</b><div><strong>Read the lesson</strong><p>Definition, working steps, example aur important points samjho.</p></div></div><div className="guide-step"><b>3</b><div><strong>Complete the code</strong><p>Editor mein TODO comment dhoondo, missing statement likho aur Run Code dabao.</p></div></div><div className="guide-step"><b>4</b><div><strong>Practise 10 questions</strong><p>Har answer check karo. Neeche uska explanation milega. Phir Next Question dabao.</p></div></div><div className="guide-actions"><button className="secondary" onClick={finishGuide}>I'll explore first</button><button className="primary" onClick={()=>{finishGuide();setPage('library');}}>Got it · Show programs →</button></div></section></div>}
  </div>;
}
export default App;
