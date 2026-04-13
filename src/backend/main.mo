import Types "types/orders";
import OrdersMixin "mixins/orders-api";
import List "mo:core/List";

actor {
  let orders = List.empty<Types.Order>();
  let nextOrderId : [var Nat] = [var 0];

  include OrdersMixin(orders, nextOrderId);
};
