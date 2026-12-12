// Student: Tommy Thant Naing Aung Shein | Class: CSC 211

#include "Recursion.h"
#include <fstream>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>
using namespace std;

const string studentName = "Tommy Thant Naing Aung Shein";
const string classID = "CSC 211";
const string outputFile = "outdata.txt";
const int MAX_FIBONACCI = 94;
const int MAX_NUMBER = 1000000;

void showMenu() {
  cout << "\nProject Recursion\n"
       << "Student: " << studentName << "\n"
       << "Class: " << classID << "\n"
       << "Main Menu\n"
       << "1. Calculate Fibonacci numbers\n"
       << "2. Check a prime number\n"
       << "3. Find GCD of two numbers\n"
       << "4. Calculate factorial\n"
       << "5. Save student info and all results to outdata.txt\n"
       << "6. Exit\n"
       << "Choice: ";
}

// reads a whole line so letters and extra numbers do not become menu choices
bool readNumber(const string& prompt, int& number) {
  cout << prompt;
  string line;
  if (!getline(cin, line)) {
    return false;
  }
  istringstream input(line);
  long long value;
  string extra;
  if (!(input >> value) || (input >> extra) || value < -MAX_NUMBER
      || value > MAX_NUMBER) {
    cout << "Enter one whole number between -" << MAX_NUMBER << " and "
         << MAX_NUMBER << ".\n";
    return false;
  }
  number = static_cast<int>(value);
  return true;
}

void showFibonacci(vector<string>& results) {
  int count;
  if (!readNumber("How many Fibonacci numbers (1-94)? ", count)) {
    return;
  }
  if (count < 1 || count > MAX_FIBONACCI) {
    cout << "Choose a count from 1 to 94.\n";
    return;
  }

  unsigned long long numbers[MAX_FIBONACCI];
  fillFibonacci(numbers, count, 0);
  ostringstream output;
  output << "Fibonacci (" << count << " numbers): ";
  for (int i = 0; i < count; i++) {
    if (i > 0) {
      output << ", ";
    }
    output << numbers[i];
  }
  cout << output.str() << "\n";
  results.push_back(output.str());
}

void showPrime(vector<string>& results) {
  int number;
  if (!readNumber("Enter a number to check: ", number)) {
    return;
  }
  ostringstream output;
  output << number << (isPrime(number, 2) ? " is prime." : " is not prime.");
  cout << output.str() << "\n";
  results.push_back(output.str());
}

void showGCD(vector<string>& results) {
  int first;
  int second;
  if (!readNumber("First number: ", first)
      || !readNumber("Second number: ", second)) {
    return;
  }
  if (first == 0 && second == 0) {
    cout << "GCD is undefined for two zeros.\n";
    return;
  }

  int positiveFirst = first < 0 ? -first : first;
  int positiveSecond = second < 0 ? -second : second;
  ostringstream output;
  output << "GCD of " << first << " and " << second << " is "
         << findGCD(positiveFirst, positiveSecond) << ".";
  cout << output.str() << "\n";
  results.push_back(output.str());
}

void showFactorial(vector<string>& results) {
  int number;
  if (!readNumber("Enter a number (0-20): ", number)) {
    return;
  }
  if (number < 0 || number > 20) {
    cout << "Choose a number from 0 to 20.\n";
    return;
  }
  ostringstream output;
  output << "Factorial of " << number << " is " << factorial(number) << ".";
  cout << output.str() << "\n";
  results.push_back(output.str());
}

// writes the session and reads the file back to check and display it
bool saveResults(const vector<string>& results) {
  ofstream output(outputFile.c_str());
  if (!output) {
    return false;
  }
  output << "Project Recursion\n"
         << "Student: " << studentName << "\n"
         << "Class: " << classID << "\n"
         << "Results\n";
  for (size_t i = 0; i < results.size(); i++) {
    output << results[i] << "\n";
  }
  if (results.empty()) {
    output << "No calculations yet.\n";
  }
  output.close();
  if (!output) {
    return false;
  }

  ifstream input(outputFile.c_str());
  if (!input) {
    return false;
  }
  cout << "\nSaved to " << outputFile << ":\n";
  string line;
  while (getline(input, line)) {
    cout << line << "\n";
  }
  return input.eof();
}

int main() {
  vector<string> results;
  string choice;
  while (true) {
    showMenu();
    if (!getline(cin, choice)) {
      break;
    }
    if (choice == "1") {
      showFibonacci(results);
    } else if (choice == "2") {
      showPrime(results);
    } else if (choice == "3") {
      showGCD(results);
    } else if (choice == "4") {
      showFactorial(results);
    } else if (choice == "5") {
      if (!saveResults(results)) {
        cout << "Output file could not be written or read.\n";
      }
    } else if (choice == "6") {
      break;
    } else {
      cout << "Choose 1, 2, 3, 4, 5, or 6.\n";
    }
  }
  return 0;
}
