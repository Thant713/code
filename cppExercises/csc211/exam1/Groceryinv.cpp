#include "Groceryinv.h"

// Student: Thant Naing Aung | Class: CSC 211

#include <cmath>
#include <fstream>
#include <iomanip>
#include <iostream>
using namespace std;

const int MAX_ORDER_ITEMS = 5;
const double NYC_TAX_RATE = 0.08875;

Groceryinv::Groceryinv() {
  // loads starting stock from the inventory file
  orderPrinted = false;
  readInventory("inventory.txt");
}

// reads stock items from the file
bool Groceryinv::readInventory(const string& filename) {
  ifstream input(filename.c_str());
  if (!input) {
    return false;
  }

  string header;
  getline(input, header);
  inventory.clear();
  clearOrder();

  GroceryItem item;
  while (input >> item.itemID >> item.name >> item.qtyOnHand
  >> item.priceEach) {
    inventory.push_back(item);
  }
  if (!input.eof() || inventory.size() == 0) {
    return false;
  }
  return true;
}

// reads order items into an array and connects them to stock
bool Groceryinv::readOrder(const string& filename) {
  ifstream input(filename.c_str());
  if (!input) {
    return false;
  }

  string header;
  getline(input, header);
  OrderItem orderItems[MAX_ORDER_ITEMS];
  int count = 0;
  int itemID;
  int quantity;
  string itemName;

  while (input >> itemID >> itemName >> quantity) {
    if (count == MAX_ORDER_ITEMS) {
      return false;
    }
    GroceryItem* item = findItem(itemID);
    if (item == NULL || item->name != itemName || quantity <= 0
    || quantity > item->qtyOnHand) {
      return false;
    }
    orderItems[count].item = item;
    orderItems[count].quantity = quantity;
    orderItems[count].total = 0.0;
    count++;
  }
  if (!input.eof() || count == 0) {
    return false;
  }

  clearOrder();
  for (int i = 0; i < count; i++) {
    order.push_back(orderItems[i]);
  }
  return true;
}

// checks stock before adding an item to the order
bool Groceryinv::addOrderItem(int itemID, int quantity) {
  if (orderPrinted || quantity <= 0) {
    return false;
  }

  GroceryItem* item = findItem(itemID);
  if (item == NULL) {
    return false;
  }
  for (int i = 0; i < order.size(); i++) {
    if (order[i].item == item) {
      if (order[i].quantity + quantity > item->qtyOnHand) {
        return false;
      }
      order[i].quantity += quantity;
      return true;
    }
  }
  if (quantity > item->qtyOnHand || order.size() == MAX_ORDER_ITEMS) {
    return false;
  }

  OrderItem orderItem;
  orderItem.item = item;
  orderItem.quantity = quantity;
  orderItem.total = 0.0;
  order.push_back(orderItem);
  return true;
}

void Groceryinv::clearOrder() {
  order.clear();
  orderPrinted = false;
}

bool Groceryinv::hasOrder() const {
  return order.size() > 0;
}

// calculates each item total, tax, and grand total
void Groceryinv::calculateOrder(double& subtotal, double& tax,
  double& grandTotal) {
  subtotal = 0.0;
  for (int i = 0; i < order.size(); i++) {
    order[i].total = order[i].item->priceEach * order[i].quantity;
    subtotal += order[i].total;
  }
  subtotal = round(subtotal * 100.0) / 100.0;
  tax = round(subtotal * NYC_TAX_RATE * 100.0) / 100.0;
  grandTotal = round((subtotal + tax) * 100.0) / 100.0;
}

// writes the sorted receipt to the screen and output file
bool Groceryinv::printReceipt(const string& filename, const string& studentName,
  const string& classID) {
  if (!hasOrder()) {
    return false;
  }

  double subtotal;
  double tax;
  double grandTotal;
  calculateOrder(subtotal, tax, grandTotal);

  ofstream output(filename.c_str(), ios::app);
  if (!output) {
    return false;
  }
  writeReceipt(output, studentName, classID);
  if (!output) {
    return false;
  }
  writeReceipt(cout, studentName, classID);

  if (!orderPrinted) {
    for (int i = 0; i < order.size(); i++) {
      order[i].item->qtyOnHand -= order[i].quantity;
    }
    orderPrinted = true;
  }
  return true;
}

// writes current stock to the screen and output file
bool Groceryinv::viewInventory(const string& filename,
  const string& studentName,
  const string& classID) const {
  ofstream output(filename.c_str(), ios::app);
  if (!output) {
    return false;
  }
  writeInventory(output, studentName, classID);
  if (!output) {
    return false;
  }
  writeInventory(cout, studentName, classID);
  return true;
}

GroceryItem* Groceryinv::findItem(int itemID) {
  for (int i = 0; i < inventory.size(); i++) {
    if (inventory[i].itemID == itemID) {
      return &inventory[i];
    }
  }
  return NULL;
}

// sorts items by ID before printing the receipt
void Groceryinv::writeReceipt(ostream& output, const string& studentName,
  const string& classID) const {
  vector<OrderItem> sortedOrder = order;
  for (int i = 0; i < sortedOrder.size(); i++) {
    for (int j = i + 1; j < sortedOrder.size(); j++) {
      if (sortedOrder[j].item->itemID < sortedOrder[i].item->itemID) {
        OrderItem temp = sortedOrder[i];
        sortedOrder[i] = sortedOrder[j];
        sortedOrder[j] = temp;
      }
    }
  }

  output << "\nGreen Basket Grocery\n"
  << "Student: " << studentName << "\n"
  << "Class: " << classID << "\n"
  << "Receipt\n"
  << left << setw(9) << "ItemID" << setw(14) << "Name" << right
  << setw(6) << "Qty" << setw(11) << "Price" << setw(12) << "Total"
  << "\n"
  << fixed << setprecision(2);

  double subtotal = 0.0;
  for (int i = 0; i < sortedOrder.size(); i++) {
    OrderItem item = sortedOrder[i];
    subtotal += item.total;
    output << left << setw(9) << item.item->itemID << setw(14)
    << item.item->name << right << setw(6) << item.quantity << "  $"
    << setw(8) << item.item->priceEach << "  $" << setw(8) << item.total
    << "\n";
  }

  subtotal = round(subtotal * 100.0) / 100.0;
  double tax = round(subtotal * NYC_TAX_RATE * 100.0) / 100.0;
  double grandTotal = round((subtotal + tax) * 100.0) / 100.0;
  output << "Subtotal:                 $" << setw(10) << subtotal << "\n"
  << "NYC Tax (8.875%):          $" << setw(10) << tax << "\n"
  << "Grand Total:               $" << setw(10) << grandTotal << "\n";
}

// prints the current stock list
void Groceryinv::writeInventory(ostream& output, const string& studentName,
  const string& classID) const {
  output << "\nGreen Basket Grocery\n"
  << "Student: " << studentName << "\n"
  << "Class: " << classID << "\n"
  << "Current Inventory\n"
  << left << setw(9) << "ItemID" << setw(14) << "Name" << right
  << setw(11) << "QtyOnHand" << setw(12) << "PriceEach"
  << "\n"
  << fixed << setprecision(2);

  for (int i = 0; i < inventory.size(); i++) {
    output << left << setw(9) << inventory[i].itemID << setw(14)
    << inventory[i].name << right << setw(11) << inventory[i].qtyOnHand
    << "  $" << setw(8) << inventory[i].priceEach << "\n";
  }
}
