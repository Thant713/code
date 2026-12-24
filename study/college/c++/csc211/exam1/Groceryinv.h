#ifndef GROCERYINV_H
#define GROCERYINV_H

// Student: Thant Naing Aung | Class: CSC 211

#include <iostream>
#include <string>
#include <vector>

// one item in the stock file
struct GroceryItem {
  int itemID;
  std::string name;
  int qtyOnHand;
  double priceEach;
};

// points to a stock item and keeps its order quantity
struct OrderItem {
  GroceryItem *item;
  int quantity;
  double total;
};

// stores inventory and handles orders
class Groceryinv {
private:
  std::vector<GroceryItem> inventory;
  std::vector<OrderItem> order;
  bool orderPrinted;

  GroceryItem *findItem(int itemID);
  void writeReceipt(std::ostream &output,
  const std::string &studentName, const std::string &classID) const;
  void writeInventory(std::ostream &output,
  const std::string &studentName, const std::string &classID) const;

public:
  Groceryinv();

  bool readInventory(const std::string &filename);
  bool readOrder(const std::string &filename);
  bool addOrderItem(int itemID, int quantity);
  void clearOrder();
  bool hasOrder() const;
  void calculateOrder(double &subtotal, double &tax, double &grandTotal);
  bool printReceipt(const std::string &filename,
  const std::string &studentName, const std::string &classID);
  bool viewInventory(const std::string &filename,
  const std::string &studentName,
  const std::string &classID) const;
};

#endif
