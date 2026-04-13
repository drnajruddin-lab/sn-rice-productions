import Types "../types/orders";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

module {
  public type Order = Types.Order;

  public func submit(
    orders : List.List<Order>,
    nextId : Nat,
    name : Text,
    mobile : Text,
    orderDetails : Text,
    timestamp : Int,
  ) : Nat {
    Runtime.trap("not implemented");
  };

  public func getAll(orders : List.List<Order>) : [Order] {
    Runtime.trap("not implemented");
  };
};
