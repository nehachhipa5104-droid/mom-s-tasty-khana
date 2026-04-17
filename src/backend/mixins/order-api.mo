import List "mo:core/List";
import OrderTypes "../types/order";
import OrderLib "../lib/order";
import AdminLib "../lib/admin";

mixin (
  orders : List.List<OrderTypes.Order>,
  orderIdCounter : { var value : Nat },
  adminPrincipal : { var value : ?Principal }
) {
  public shared func submitOrder(input : OrderTypes.OrderInput) : async OrderTypes.Order {
    let order = OrderLib.submitOrder(orders, orderIdCounter.value, input);
    orderIdCounter.value += 1;
    order;
  };

  public shared ({ caller }) func getOrders() : async [OrderTypes.Order] {
    AdminLib.requireAdmin(adminPrincipal, caller);
    OrderLib.getOrders(orders);
  };
};
