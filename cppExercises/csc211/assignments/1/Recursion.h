// Student: Tommy Thant Naing Aung Shein | Class: CSC 211

#ifndef RECURSION_H
#define RECURSION_H

// fills an array with the requested Fibonacci numbers
void fillFibonacci(unsigned long long numbers[], int count, int index);

// checks possible divisors recursively
bool isPrime(int number, int divisor);

// finds the greatest common divisor
int findGCD(int first, int second);

// calculates the factorial of a nonnegative number
unsigned long long factorial(int number);

#endif
