#include "Groceryinv.h"

// Student: Thant Naing Aung | Class: CSC 211

#include <iomanip>
#include <iostream>
using namespace std;

const string studentName = "Thant Naing Aung";
const string classID = "CSC 211";
const string outputFile = "outdata.txt";

void showMenu() {
  cout << "\nGreen Basket Grocery\n"
  << "Student: " << studentName << "\n"
  << "Class: " << classID << "\n"
  << "Main Menu\n"
  << "A. Read initial inventory from file\n"
  << "B. Calculate order totals\n"
  << "C. Print receipt to screen and outdata.txt\n"
  << "D. Create a new order\n"
  << "E. View current inventory\n"
  << "F. Exit\n"
  << "Choice: ";
}

void showOrderTotals(Groceryinv& store) {
  if (!store.hasOrder()) {
    cout << "No current order. Create a new order.\n";
    return;
  }

  double subtotal;
  double tax;
  double grandTotal;
  store.calculateOrder(subtotal, tax, grandTotal);
  cout << fixed << setprecision(2) << "Subtotal:    $" << subtotal << "\n"
  << "NYC Tax:     $" << tax << "\n"
  << "Grand Total: $" << grandTotal << "\n";
}

void createNewOrder(Groceryinv& store) {
  // reads up to five items for a new order
  store.clearOrder();
  cout << "Enter up to 5 item IDs and quantities. Enter 0 to finish.\n";

  for (int i = 0; i < 5; i++) {
    int itemID;
    cout << "Item ID: ";
    cin >> itemID;
    if (itemID == 0) {
      break;
    }

    int quantity;
    cout << "Quantity: ";
    cin >> quantity;
    if (!store.addOrderItem(itemID, quantity)) {
      cout << "Invalid item or quantity, or not enough stock.\n";
    }
  }
  if (!store.hasOrder()) {
    cout << "No order items entered.\n";
  }
}

int main() {
  Groceryinv store;
  // loads Order 1 after the constructor reads starting stock
  if (!store.readOrder("order1.txt")) {
    cout << "Order 1 could not be read.\n";
  }

  char choice = ' ';
  while (choice != 'F') {
    showMenu();
    cin >> choice;

    if (choice == 'A') {
      if (!store.readInventory("inventory.txt")) {
        cout << "Inventory could not be read.\n";
      } else if (!store.readOrder("order1.txt")) {
        cout << "Order 1 could not be read.\n";
      } else {
        cout << "Initial inventory and Order 1 loaded.\n";
      }
    } else if (choice == 'B') {
      showOrderTotals(store);
    } else if (choice == 'C') {
      if (!store.printReceipt(outputFile, studentName, classID)) {
        cout << "Receipt could not be written.\n";
      }
    } else if (choice == 'D') {
      createNewOrder(store);
    } else if (choice == 'E') {
      if (!store.viewInventory(outputFile, studentName, classID)) {
        cout << "Inventory could not be written.\n";
      }
    } else if (choice != 'F') {
      cout << "Choose A, B, C, D, E, or F.\n";
    }
  }
  return 0;
}
