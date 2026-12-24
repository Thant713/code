// Student: Tommy Thant Naing Aung Shein | Class: CSC 211

#include "Recursion.h"

void fillFibonacci(unsigned long long numbers[], int count, int index) {
  if (index == count) {
    return;
  }
  if (index == 0) {
    numbers[index] = 0;
  } else if (index == 1) {
    numbers[index] = 1;
  } else {
    numbers[index] = numbers[index - 1] + numbers[index - 2];
  }
  fillFibonacci(numbers, count, index + 1);
}

bool isPrime(int number, int divisor) {
  if (number < 2) {
    return false;
  }
  if (divisor > number / divisor) {
    return true;
  }
  if (number % divisor == 0) {
    return false;
  }
  return isPrime(number, divisor + 1);
}

int findGCD(int first, int second) {
  if (second == 0) {
    return first;
  }
  return findGCD(second, first % second);
}

unsigned long long factorial(int number) {
  if (number <= 1) {
    return 1;
  }
  return static_cast<unsigned long long>(number) * factorial(number - 1);
}
