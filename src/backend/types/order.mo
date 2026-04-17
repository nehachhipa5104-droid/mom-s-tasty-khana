import Common "common";

module {
  public type Order = {
    id : Common.OrderId;
    customerName : Text;
    customerPhone : Text;
    eventType : Text;
    peopleCount : Nat;
    menuSelection : Text;
    deliveryAddress : Text;
    orderDateTime : Text;
    locationInfo : Text;
    createdAt : Common.Timestamp;
  };

  public type OrderInput = {
    customerName : Text;
    customerPhone : Text;
    eventType : Text;
    peopleCount : Nat;
    menuSelection : Text;
    deliveryAddress : Text;
    orderDateTime : Text;
    locationInfo : Text;
  };
};
