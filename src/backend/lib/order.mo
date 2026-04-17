import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/order";

module {
  public func submitOrder(
    orders : List.List<Types.Order>,
    nextId : Nat,
    input : Types.OrderInput
  ) : Types.Order {
    let order : Types.Order = {
      id = nextId;
      customerName = input.customerName;
      customerPhone = input.customerPhone;
      eventType = input.eventType;
      peopleCount = input.peopleCount;
      menuSelection = input.menuSelection;
      deliveryAddress = input.deliveryAddress;
      orderDateTime = input.orderDateTime;
      locationInfo = input.locationInfo;
      createdAt = Time.now();
    };
    orders.add(order);
    order;
  };

  public func getOrders(
    orders : List.List<Types.Order>
  ) : [Types.Order] {
    orders.reverse().toArray();
  };
};
