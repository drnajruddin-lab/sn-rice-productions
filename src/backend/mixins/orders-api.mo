import Types "../types/orders";
import OrdersLib "../lib/orders";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

mixin (orders : List.List<Types.Order>, nextOrderId : [var Nat]) {
  public func submitOrder(name : Text, mobile : Text, orderDetails : Text) : async Bool {
    Runtime.trap("not implemented");
  };

  public query func getOrders() : async [Types.Order] {
    Runtime.trap("not implemented");
  };
};
