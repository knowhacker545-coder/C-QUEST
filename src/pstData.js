export const pstUnits = [
  {
    "id": 1,
    "label": "UNIT I",
    "title": "Problem Solving & Algorithm Development",
    "topics": [
      {
        "id": "u1t1",
        "title": "Problems and Problem Instances",
        "description": "A problem is a general task; an instance is one specific input of that task.",
        "example": "Example: sorting is a problem; sorting [8, 2, 5] is one instance.",
        "key": "Identify the required output for a given input before choosing steps."
      },
      {
        "id": "u1t2",
        "title": "Generalization and Special Cases",
        "description": "Generalization solves a whole class of inputs. A special case is a restricted or boundary situation.",
        "example": "A program that finds the maximum of n numbers is general; finding the maximum of exactly three numbers is a special case.",
        "key": "Test normal, smallest, largest, empty or otherwise boundary inputs where relevant."
      },
      {
        "id": "u1t3",
        "title": "Types and Classification of Computational Problems",
        "description": "Computational problems may involve decision, search, optimization, counting, or numerical computation.",
        "example": "Decision: is n prime? Search: where is key? Optimization: find minimum cost.",
        "key": "Classify the output expected: yes/no, an item, best value, count, or computed value."
      },
      {
        "id": "u1t4",
        "title": "Analysis of Problems and Solution Approaches",
        "description": "Problem analysis identifies inputs, outputs, constraints and assumptions before choosing an approach.",
        "example": "For an average, identify count and sum; decide what happens if no values are entered.",
        "key": "Write input/output specifications and constraints first."
      },
      {
        "id": "u1t5",
        "title": "Algorithm Development",
        "description": "An algorithm is a finite, ordered, unambiguous set of steps for solving a problem.",
        "example": "Read a, b; calculate sum=a+b; display sum.",
        "key": "Use clear steps, a stopping condition and a defined result."
      },
      {
        "id": "u1t6",
        "title": "Algorithm Analysis: Efficiency and Correctness",
        "description": "Efficiency concerns time and memory. Correctness means the algorithm produces the required result for valid inputs.",
        "example": "A loop that checks divisors only up to √n is more efficient than checking every value up to n.",
        "key": "Check both the result and the amount of work performed."
      },
      {
        "id": "u1t7",
        "title": "Role of Data Structures in Problem Solving",
        "description": "Data structures organize data so operations such as access, update and search can be performed effectively.",
        "example": "An array stores a sequence of same-type values under one name.",
        "key": "Choose a structure based on how data must be accessed and changed."
      },
      {
        "id": "u1t8",
        "title": "Problem-Solving Steps",
        "description": "The syllabus sequence is Understand the Problem, Plan, Execute and Review.",
        "example": "Understand inputs/outputs; plan an algorithm; code and test; review results.",
        "key": "Do not start coding before understanding the required output."
      },
      {
        "id": "u1t9",
        "title": "Breaking Problems into Subproblems",
        "description": "Decomposition divides a large task into smaller tasks that can be designed and tested separately.",
        "example": "A statistics program can be divided into input, sum, min/max and average tasks.",
        "key": "Give each subproblem a clear responsibility."
      },
      {
        "id": "u1t10",
        "title": "Input/Output Specification and Validation",
        "description": "Input/output specification defines what is read and displayed. Validation checks whether input satisfies requirements.",
        "example": "A marks program may accept an integer in a defined range and reject invalid values.",
        "key": "Validate ranges and special cases before calculations."
      },
      {
        "id": "u1t11",
        "title": "Preconditions and Postconditions",
        "description": "A precondition must be true before an operation; a postcondition describes what is true after it completes.",
        "example": "For division, divisor != 0 is a precondition; quotient contains the division result is a postcondition.",
        "key": "State assumptions before execution and guarantees after execution."
      }
    ]
  },
  {
    "id": 2,
    "label": "UNIT II",
    "title": "Structured Programming, C Basics & Data Representation",
    "topics": [
      {
        "id": "u2t1",
        "title": "Sequence: Input, Output and Assignment",
        "description": "Sequence executes statements in order. scanf reads input, printf displays output and assignment stores a value.",
        "example": "int a,b; scanf(\"%d%d\", &a,&b); printf(\"%d\",a+b);",
        "key": "Order matters: read values before using them.",
        "code": "#include <stdio.h>\nint main(void) {\n    int a, b;\n    scanf(\"%d %d\", &a, &b);\n    printf(\"%d\\n\", a + b);\n    return 0;\n}",
        "task": "Write a C program for: sequence: input, output and assignment. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u2t2",
        "title": "Selection: if and if-else",
        "description": "Selection chooses a path based on a condition that is true or false.",
        "example": "if (n%2==0) printf(\"Even\"); else printf(\"Odd\");",
        "key": "Use == for comparison and braces for multi-statement branches.",
        "code": "#include <stdio.h>\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    if (n % 2 == 0) printf(\"Even\\n\");\n    else printf(\"Odd\\n\");\n    return 0;\n}",
        "task": "Write a C program for: selection: if and if-else. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u2t3",
        "title": "Repetition: for, while and do-while",
        "description": "Loops repeat statements. for is convenient when the count is known; while checks before each iteration; do-while runs at least once.",
        "example": "for(int i=1;i<=5;i++) printf(\"%d \",i);",
        "key": "Update the loop variable and ensure the loop can terminate.",
        "code": "#include <stdio.h>\nint main(void) {\n    int n, i = 1;\n    scanf(\"%d\", &n);\n    while (i <= n) { printf(\"%d \", i); i++; }\n    return 0;\n}",
        "task": "Write a C program for: repetition: for, while and do-while. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u2t4",
        "title": "Control Structure Stacking and Nesting",
        "description": "Stacking places structures one after another; nesting places one control structure inside another.",
        "example": "A loop containing an if statement is a nested structure.",
        "key": "Trace the outer and inner conditions separately."
      },
      {
        "id": "u2t5",
        "title": "Kinds of Repetition",
        "description": "Entry-controlled loops test before the body; exit-controlled loops test after. Counter-controlled, definite, indefinite and sentinel-controlled describe how repetition is managed.",
        "example": "while is entry-controlled; do-while is exit-controlled; a sentinel ends input when a special value appears.",
        "key": "Choose a loop based on whether the number of repetitions is known."
      },
      {
        "id": "u2t6",
        "title": "Pseudocode and Flowcharts",
        "description": "Pseudocode expresses logic in structured plain language. A flowchart represents steps using standard symbols and arrows.",
        "example": "START → INPUT n → IF n%2==0 → PRINT result → STOP.",
        "key": "Keep the flow from start to stop and label decision branches."
      },
      {
        "id": "u2t7",
        "title": "Algorithm Definition, Characteristics and Standard Format",
        "description": "An algorithm is finite, definite, effective and produces output for given input. A standard format states start, input, processing, output and stop.",
        "example": "Algorithm: START; READ a,b; sum←a+b; PRINT sum; STOP.",
        "key": "Steps must be precise, finite and executable."
      },
      {
        "id": "u2t8",
        "title": "Patterns and Shapes Using Iteration and Nesting",
        "description": "Nested loops generate rows and columns of symbols or numbers.",
        "example": "for(i=1;i<=4;i++){ for(j=1;j<=i;j++) printf(\"*\"); printf(\"\\n\"); }",
        "key": "Outer loop controls rows; inner loop controls items per row.",
        "code": "#include <stdio.h>\nint main(void) {\n    int i, j, n; scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) {\n        for (j = 1; j <= i; j++) printf(\"*\");\n        printf(\"\\n\");\n    }\n    return 0;\n}",
        "task": "Write a C program for: patterns and shapes using iteration and nesting. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u2t9",
        "title": "Arithmetic and Geometric Progressions",
        "description": "An AP adds a constant common difference; a GP multiplies by a constant common ratio.",
        "example": "AP term: a+i*d. GP terms: term*=r.",
        "key": "Identify whether the change is addition or multiplication.",
        "code": "#include <stdio.h>\nint main(void) {\n    int a, d, n, i; scanf(\"%d %d %d\", &a, &d, &n);\n    for (i = 0; i < n; i++) printf(\"%d \", a + i * d);\n    return 0;\n}",
        "task": "Write a C program for: arithmetic and geometric progressions. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u2t10",
        "title": "Fibonacci and Other Sequences",
        "description": "Fibonacci starts with 0 and 1; each next term is the sum of the previous two. Other sequences use their own recurrence.",
        "example": "a=0,b=1; c=a+b; then shift a=b; b=c.",
        "key": "Update previous terms in the correct order.",
        "code": "#include <stdio.h>\nint main(void) {\n    int n, i, a = 0, b = 1, c; scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) { printf(\"%d \", a); c = a + b; a = b; b = c; }\n    return 0;\n}",
        "task": "Write a C program for: fibonacci and other sequences. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u2t11",
        "title": "Taylor Series Approximations",
        "description": "Taylor series approximate functions using a sum of terms around a chosen point. π, sin(x), cos(x) can be approximated with suitable series.",
        "example": "For sin(x): x − x³/3! + x⁵/5! − … (x in radians).",
        "key": "More terms generally improve approximation near the expansion point."
      },
      {
        "id": "u2t12",
        "title": "Data Representation in Memory",
        "description": "Real-world values are represented as bit patterns in computer memory; representation depends on the data type.",
        "example": "Integers, floating-point values and characters use different encodings.",
        "key": "Distinguish the value from its binary representation.",
        "code": "#include <stdio.h>\nint main(void) { int n; scanf(\"%d\",&n); printf(\"Value = %d\\n\",n); printf(\"Bytes = %zu\\n\",sizeof n); return 0; }",
        "task": "Code question: Write a C program demonstrating data representation in memory. Use the sample as a reference and test at least two inputs."
      },
      {
        "id": "u2t13",
        "title": "Integer Representation: Signed Magnitude, 1's and 2's Complement",
        "description": "Signed magnitude uses a sign bit and magnitude. 1's complement inverts bits; 2's complement adds one to the inverted representation.",
        "example": "For 8-bit +5: 00000101. Its 2's complement negative form is 11111011.",
        "key": "Know the sign bit and the fixed bit width when converting."
      },
      {
        "id": "u2t14",
        "title": "Real Numbers: IEEE 754",
        "description": "IEEE 754 represents floating-point numbers using sign, exponent and fraction fields.",
        "example": "A floating-point value is stored in sign + biased exponent + significand form.",
        "key": "Floating-point values can have rounding limits."
      },
      {
        "id": "u2t15",
        "title": "Character Representation: ASCII and Unicode",
        "description": "ASCII encodes a basic character set; Unicode provides code points for characters across writing systems.",
        "example": "'A' has ASCII value 65; Unicode assigns code points to characters.",
        "key": "A character is stored using an encoding such as UTF-8, not as a visual glyph.",
        "code": "#include <stdio.h>\nint main(void) { char ch; scanf(\"%c\",&ch); printf(\"Character = %c, code = %d\\n\",ch,(unsigned char)ch); return 0; }",
        "task": "Code question: Write a C program demonstrating character representation: ascii and unicode. Use the sample as a reference and test at least two inputs."
      },
      {
        "id": "u2t16",
        "title": "Programming Languages and Generations",
        "description": "Programming languages range from machine language and assembly to high-level and later-generation languages.",
        "example": "C is a high-level, procedural language commonly compiled to machine code.",
        "key": "Understand the difference between language level and execution method."
      },
      {
        "id": "u2t17",
        "title": "Typed vs Type-less Languages",
        "description": "Typed languages associate values with types; type-less or dynamically flexible descriptions concern how types are handled by a language.",
        "example": "C requires declared types such as int, char and float.",
        "key": "Choose a type that can represent the required value."
      },
      {
        "id": "u2t18",
        "title": "History of C and Empty C Program",
        "description": "C was developed by Dennis Ritchie at Bell Labs in the early 1970s. A basic program uses a main function.",
        "example": "int main(void){ return 0; }",
        "key": "Execution of a hosted C program begins at main."
      },
      {
        "id": "u2t19",
        "title": "C Input/Output, Data Types and Operators",
        "description": "printf displays formatted output; scanf reads formatted input. C has types such as int, char, float and double and operators for arithmetic, comparison and logic.",
        "example": "int n; scanf(\"%d\", &n); printf(\"%d\", n);",
        "key": "Match format specifiers to types and use & with scanf variables."
      },
      {
        "id": "u2t20",
        "title": "Translating Algorithms to C",
        "description": "Convert each algorithm step into declarations, input, processing, conditions/loops and output statements.",
        "example": "READ a,b → scanf; sum←a+b → sum=a+b; PRINT sum → printf.",
        "key": "Preserve the algorithm's order and conditions."
      },
      {
        "id": "u2t21",
        "title": "Incremental Compilation, Testing and Good Coding Practices",
        "description": "Compile and test small changes often. Use meaningful names, indentation, comments and boundary tests.",
        "example": "Compile after adding input, then after calculation, then after output.",
        "key": "Fix the first compiler/runtime/logic error before adding more code."
      }
    ]
  },
  {
    "id": 3,
    "label": "UNIT III",
    "title": "Number Problems & Basic Statistics",
    "topics": [
      {
        "id": "u3t1",
        "title": "Extracting Digits Right to Left",
        "description": "The remainder by 10 gives the last decimal digit; integer division by 10 removes it.",
        "example": "digit=n%10; n=n/10;",
        "key": "For negative inputs, decide how sign handling should work.",
        "code": "#include <stdio.h>\nint main(void) { int n,d; scanf(\"%d\",&n); if(n==0) printf(\"0\"); while(n>0){d=n%10; printf(\"%d \",d); n/=10;} return 0; }",
        "task": "Write a C program for: extracting digits right to left. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u3t2",
        "title": "Extracting Digits Left to Right",
        "description": "Find the largest decimal place divisor, then extract leading digits and reduce the remaining number.",
        "example": "digit=n/divisor; n=n%divisor; divisor/=10;",
        "key": "Handle zero separately and avoid a divisor of zero."
      },
      {
        "id": "u3t3",
        "title": "Palindrome Number",
        "description": "A number is a palindrome if its digit sequence reads the same in reverse.",
        "example": "Reverse digits and compare reverse with original.",
        "key": "Preserve the original number before modifying a working copy.",
        "code": "#include <stdio.h>\nint main(void) {\n    int n, original, rev = 0; scanf(\"%d\", &n); original = n;\n    while (n > 0) { rev = rev * 10 + n % 10; n /= 10; }\n    printf(\"%s\\n\", original == rev ? \"Palindrome\" : \"Not Palindrome\");\n    return 0;\n}",
        "task": "Write a C program for: palindrome number. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u3t4",
        "title": "Prime Number",
        "description": "A prime integer is greater than 1 and has exactly two positive divisors: 1 and itself.",
        "example": "for(i=2;i*i<=n;i++) if(n%i==0) prime=0;",
        "key": "1 is not prime; 2 is prime; test divisors only up to √n.",
        "code": "#include <stdio.h>\nint main(void) {\n    int n, i, prime = 1; scanf(\"%d\", &n);\n    if (n < 2) prime = 0;\n    for (i = 2; i * i <= n; i++) if (n % i == 0) { prime = 0; break; }\n    printf(\"%s\\n\", prime ? \"Prime\" : \"Not Prime\");\n    return 0;\n}",
        "task": "Write a C program for: prime number. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u3t5",
        "title": "Prime Factors",
        "description": "Prime factorization expresses an integer as a product of prime numbers.",
        "example": "Repeatedly divide by a factor while divisible, then test the next factor.",
        "key": "Use a clear rule for inputs 0, 1 and negative values.",
        "code": "#include <stdio.h>\nint main(void) {\n    int n, i; scanf(\"%d\", &n);\n    for (i = 2; i <= n; i++) while (n % i == 0) { printf(\"%d \", i); n /= i; }\n    return 0;\n}",
        "task": "Write a C program for: prime factors. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u3t6",
        "title": "Amicable Numbers",
        "description": "Two positive integers are amicable if each equals the sum of the other's proper positive divisors.",
        "example": "Compute sumProper(a) and sumProper(b); check sumProper(a)==b and sumProper(b)==a.",
        "key": "Do not include the number itself in its proper-divisor sum.",
        "code": "#include <stdio.h>\nint sumProper(int n) { int i, s=0; for(i=1;i<n;i++) if(n%i==0) s+=i; return s; }\nint main(void) { int a,b; scanf(\"%d%d\",&a,&b);\n    if(sumProper(a)==b && sumProper(b)==a) printf(\"Amicable\\n\");\n    else printf(\"Not Amicable\\n\"); return 0; }",
        "task": "Code question: Write a C program demonstrating amicable numbers. Use the sample as a reference and test at least two inputs."
      },
      {
        "id": "u3t7",
        "title": "Perfect Number",
        "description": "A perfect number equals the sum of its positive proper divisors.",
        "example": "For n=28: 1+2+4+7+14=28.",
        "key": "Exclude n itself from the divisor sum.",
        "code": "#include <stdio.h>\nint main(void) {\n    int n, i, sum = 0; scanf(\"%d\", &n);\n    for (i = 1; i < n; i++) if (n % i == 0) sum += i;\n    printf(\"%s\\n\", sum == n && n > 0 ? \"Perfect\" : \"Not Perfect\");\n    return 0;\n}",
        "task": "Write a C program for: perfect number. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u3t8",
        "title": "Armstrong Number",
        "description": "An Armstrong number equals the sum of each digit raised to the number of digits.",
        "example": "For 153: 1³+5³+3³=153.",
        "key": "Count digits first; the power depends on the number of digits.",
        "code": "#include <stdio.h>\nint main(void) {\n    int n, t, d, sum = 0; scanf(\"%d\", &n); t = n;\n    while (t > 0) { d = t % 10; sum += d * d * d; t /= 10; }\n    printf(\"%s\\n\", sum == n ? \"Armstrong\" : \"Not Armstrong\");\n    return 0;\n}",
        "task": "Write a C program for: armstrong number. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u3t9",
        "title": "Factorial",
        "description": "Factorial n! is the product of positive integers from 1 to n; 0! is 1.",
        "example": "fact=1; for(i=1;i<=n;i++) fact*=i;",
        "key": "Use an integer type/range that can hold the result.",
        "code": "#include <stdio.h>\nint main(void) {\n    int n, i; unsigned long long fact = 1; scanf(\"%d\", &n);\n    for (i = 1; i <= n; i++) fact *= i;\n    printf(\"%llu\\n\", fact);\n    return 0;\n}",
        "task": "Write a C program for: factorial. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u3t10",
        "title": "Number Base Conversion",
        "description": "Base conversion changes the representation of a value, commonly between decimal, binary and octal.",
        "example": "Repeated division by target base collects remainders in reverse order.",
        "key": "Validate digits against the source base.",
        "code": "#include <stdio.h>\nint main(void) {\n    int n, base, rem, result = 0, place = 1;\n    scanf(\"%d %d\", &n, &base); /* base: 2 to 9 */\n    while (n > 0) { rem = n % base; result += rem * place; place *= 10; n /= base; }\n    printf(\"%d\\n\", result);\n    return 0;\n}",
        "task": "Code question: Write a C program demonstrating number base conversion. Use the sample as a reference and test at least two inputs."
      },
      {
        "id": "u3t11",
        "title": "Sentinel-Controlled Statistics",
        "description": "A sentinel value ends input. Track count, sum, minimum and maximum to calculate statistics with few variables.",
        "example": "while(scanf(\"%d\",&x)==1 && x!=-1){ sum+=x; count++; }",
        "key": "Do not include the sentinel in statistics; handle count==0.",
        "code": "#include <stdio.h>\nint main(void) { int x, count=0, sum=0; while(scanf(\"%d\",&x)==1 && x!=-1){sum+=x; count++;}\nif(count) printf(\"Sum=%d Average=%.2f\\n\",sum,(float)sum/count); else printf(\"No data\\n\"); return 0; }",
        "task": "Write a C program for: sentinel-controlled statistics. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u3t12",
        "title": "else-if Ladder and switch",
        "description": "else-if checks ordered conditions; switch selects a matching integral case and can use default.",
        "example": "switch(choice){case 1: ...; break; default: ...;}",
        "key": "Use break to avoid unintended fall-through when required.",
        "code": "#include <stdio.h>\nint main(void) { int choice; scanf(\"%d\",&choice);\n    switch(choice){case 1: printf(\"Add\\n\"); break; case 2: printf(\"Subtract\\n\"); break; default: printf(\"Invalid\\n\");}\n    return 0; }",
        "task": "Code question: Write a C program demonstrating else-if ladder and switch. Use the sample as a reference and test at least two inputs."
      },
      {
        "id": "u3t13",
        "title": "Increment/Decrement, break and continue",
        "description": "++ and -- change a value by one. break exits a loop/switch; continue skips to the next loop iteration.",
        "example": "for(i=0;i<5;i++){ if(i==2) continue; printf(\"%d\",i); }",
        "key": "Know the difference between exiting the loop and skipping one iteration."
      }
    ]
  },
  {
    "id": 4,
    "label": "UNIT IV",
    "title": "Modular Programming, Arrays, Functions & Debugging",
    "topics": [
      {
        "id": "u4t1",
        "title": "Modular Programming",
        "description": "Modular programming divides a program into functions or modules with clear responsibilities.",
        "example": "Use separate functions for input, calculation and display.",
        "key": "Keep each function focused and document its inputs and result."
      },
      {
        "id": "u4t2",
        "title": "Top-Down and Bottom-Up Approaches",
        "description": "Top-down starts with the whole problem and decomposes it. Bottom-up builds small tested components and combines them.",
        "example": "Top-down: design a statistics program then split tasks. Bottom-up: build sum/min/max functions then combine.",
        "key": "Both approaches can be used together."
      },
      {
        "id": "u4t3",
        "title": "Reading and Writing Array Elements",
        "description": "An array stores multiple same-type elements. Indexing begins at 0 in C.",
        "example": "int a[5]; for(i=0;i<5;i++) scanf(\"%d\",&a[i]);",
        "key": "Valid indices for an array of size n are 0 through n-1.",
        "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, i; scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n; i++) printf(\"%d \", a[i]);\n    return 0;\n}",
        "task": "Write a C program for: reading and writing array elements. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u4t4",
        "title": "Array Maximum, Minimum, Sum and Average",
        "description": "Traverse the array once while tracking sum, minimum and maximum; average is sum divided by count.",
        "example": "sum=0; min=max=a[0]; then update for each element.",
        "key": "Initialize from the first element; avoid integer division when a decimal average is needed.",
        "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, i, sum = 0, min, max; scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) { scanf(\"%d\", &a[i]); sum += a[i]; }\n    min = max = a[0];\n    for (i = 1; i < n; i++) { if (a[i] < min) min = a[i]; if (a[i] > max) max = a[i]; }\n    printf(\"Sum=%d Min=%d Max=%d Average=%.2f\\n\", sum, min, max, (float)sum/n);\n    return 0;\n}",
        "task": "Write a C program for: array maximum, minimum, sum and average. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u4t5",
        "title": "Array Median and Mode",
        "description": "Median is the middle sorted value (or mean of two middle values); mode is the most frequent value.",
        "example": "Sort values before finding median; count frequencies for mode.",
        "key": "Define tie handling for multiple modes.",
        "code": "#include <stdio.h>\nint main(void) { int a[100],n,i,j,t; scanf(\"%d\",&n);\n    for(i=0;i<n;i++) scanf(\"%d\",&a[i]);\n    for(i=0;i<n-1;i++) for(j=0;j<n-1-i;j++) if(a[j]>a[j+1]){t=a[j];a[j]=a[j+1];a[j+1]=t;}\n    if(n%2) printf(\"Median = %.2f\\n\",(double)a[n/2]);\n    else printf(\"Median = %.2f\\n\",(a[n/2-1]+a[n/2])/2.0);\n    return 0; }",
        "task": "Code question: Write a C program demonstrating array median and mode. Use the sample as a reference and test at least two inputs."
      },
      {
        "id": "u4t6",
        "title": "Sequential and Binary Search",
        "description": "Sequential search checks elements one by one. Binary search repeatedly halves a sorted search range.",
        "example": "Binary search requires sorted data and compares key with middle element.",
        "key": "Check bounds and return a clear not-found result.",
        "code": "#include <stdio.h>\nint main(void) { int a[100],n,key,lo=0,hi,mid,i,found=-1; scanf(\"%d\",&n);\n    for(i=0;i<n;i++) scanf(\"%d\",&a[i]); scanf(\"%d\",&key); hi=n-1;\n    while(lo<=hi){mid=(lo+hi)/2; if(a[mid]==key){found=mid;break;} else if(a[mid]<key) lo=mid+1; else hi=mid-1;}\n    printf(\"%d\\n\",found); return 0; }",
        "task": "Code question: Write a C program demonstrating sequential and binary search. Use the sample as a reference and test at least two inputs."
      },
      {
        "id": "u4t7",
        "title": "Sorting Algorithm",
        "description": "Sorting arranges values in ascending or descending order; common methods include bubble, selection and insertion sort.",
        "example": "Bubble sort compares adjacent values and swaps them when out of order.",
        "key": "Test already sorted, reverse-sorted and duplicate values.",
        "code": "#include <stdio.h>\nint main(void) {\n    int a[100], n, i, j, t; scanf(\"%d\", &n);\n    for (i = 0; i < n; i++) scanf(\"%d\", &a[i]);\n    for (i = 0; i < n-1; i++) for (j = 0; j < n-1-i; j++)\n        if (a[j] > a[j+1]) { t=a[j]; a[j]=a[j+1]; a[j+1]=t; }\n    for (i = 0; i < n; i++) printf(\"%d \", a[i]);\n    return 0;\n}",
        "task": "Write a C program for: sorting algorithm. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u4t8",
        "title": "Matrix Operations",
        "description": "A matrix is a two-dimensional array. Common operations include addition, multiplication, transpose and identity checks.",
        "example": "Addition: c[i][j]=a[i][j]+b[i][j]; dimensions must match.",
        "key": "For multiplication, columns of A must equal rows of B.",
        "code": "#include <stdio.h>\nint main(void) {\n    int a[10][10], b[10][10], r, c, i, j; scanf(\"%d %d\", &r, &c);\n    for(i=0;i<r;i++) for(j=0;j<c;j++) scanf(\"%d\",&a[i][j]);\n    for(i=0;i<r;i++) for(j=0;j<c;j++) scanf(\"%d\",&b[i][j]);\n    for(i=0;i<r;i++){ for(j=0;j<c;j++) printf(\"%d \",a[i][j]+b[i][j]); printf(\"\\n\"); }\n    return 0;\n}",
        "task": "Write a C program for: matrix operations. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u4t9",
        "title": "Function Declaration, Definition and Prototype",
        "description": "A prototype declares a function's name, return type and parameters before use; definition contains its body.",
        "example": "int add(int, int); then define int add(int a,int b){return a+b;}",
        "key": "The prototype and definition must agree.",
        "code": "#include <stdio.h>\nint add(int, int);\nint main(void) { int a,b; scanf(\"%d%d\",&a,&b); printf(\"%d\\n\",add(a,b)); return 0; }\nint add(int x,int y) { return x+y; }",
        "task": "Write a C program for: function declaration, definition and prototype. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u4t10",
        "title": "Return Statement",
        "description": "return ends a function and optionally sends a value back to the caller.",
        "example": "int square(int n){ return n*n; }",
        "key": "Return type must match the returned value."
      },
      {
        "id": "u4t11",
        "title": "Recursion",
        "description": "A recursive function calls itself and needs a base case to stop.",
        "example": "int fact(int n){ if(n<=1)return 1; return n*fact(n-1); }",
        "key": "Every recursive path must progress toward a base case.",
        "code": "#include <stdio.h>\nint fact(int n) { if (n <= 1) return 1; return n * fact(n-1); }\nint main(void) { int n; scanf(\"%d\",&n); printf(\"%d\\n\",fact(n)); return 0; }",
        "task": "Write a C program for: recursion. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u4t12",
        "title": "One-Dimensional and Two-Dimensional Arrays",
        "description": "A 1D array is a sequence; a 2D array is organized in rows and columns.",
        "example": "int m[2][3]; access m[row][column].",
        "key": "Pass the column size when passing a 2D array to a C function.",
        "code": "#include <stdio.h>\nint main(void) { int m[2][3],i,j; for(i=0;i<2;i++) for(j=0;j<3;j++) scanf(\"%d\",&m[i][j]);\nfor(i=0;i<2;i++){ for(j=0;j<3;j++) printf(\"%d \",m[i][j]); printf(\"\\n\"); } return 0; }",
        "task": "Write a C program for: one-dimensional and two-dimensional arrays. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u4t13",
        "title": "String Functions",
        "description": "C strings are character arrays terminated by '\\0'. Common library functions include strlen, strcpy, strcat and strcmp.",
        "example": "char s[20]=\"C\"; printf(\"%zu\",strlen(s));",
        "key": "Include string.h and ensure destination arrays have enough space.",
        "code": "#include <stdio.h>\n#include <string.h>\nint main(void) { char s[100]; scanf(\"%99s\",s); printf(\"Length = %zu\\n\",strlen(s)); return 0; }",
        "task": "Write a C program for: string functions. Use the sample logic as a starting point, then test boundary cases."
      },
      {
        "id": "u4t14",
        "title": "Other Operators, Precedence and Associativity",
        "description": "C includes conditional, bitwise, logical, assignment and other operators. Precedence controls grouping; associativity resolves equal-precedence grouping.",
        "example": "Use parentheses to make expressions clear: (a+b)*c.",
        "key": "Do not rely on memorized precedence when parentheses improve clarity.",
        "code": "#include <stdio.h>\nint main(void) { int a=2,b=3,c=4; printf(\"%d\\n\",(a+b)*c); return 0; }",
        "task": "Code question: Write a C program demonstrating other operators, precedence and associativity. Use the sample as a reference and test at least two inputs."
      },
      {
        "id": "u4t15",
        "title": "Debugging and Debugging Techniques",
        "description": "Debugging identifies and fixes syntax, runtime and logical errors. Techniques include tracing, print statements, breakpoints and testing.",
        "example": "Trace variable values through each loop iteration to locate a wrong result.",
        "key": "Reproduce the error, isolate the cause, fix it and retest.",
        "code": "#include <stdio.h>\nint main(void) { int n,i,sum=0; scanf(\"%d\",&n);\n    for(i=1;i<=n;i++){ sum+=i; /* trace i and sum while debugging */ }\n    printf(\"%d\\n\",sum); return 0; }",
        "task": "Code question: Write a C program demonstrating debugging and debugging techniques. Use the sample as a reference and test at least two inputs."
      }
    ]
  }
];
