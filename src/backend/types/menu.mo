import Common "common";

module {
  public type MenuItem = {
    id : Common.MenuItemId;
    name : Text;
    price : Text;
    description : Text;
    imageUrl : Text;
    isAvailable : Bool;
  };

  public type MenuItemInput = {
    name : Text;
    price : Text;
    description : Text;
    imageUrl : Text;
    isAvailable : Bool;
  };
};
