import List "mo:core/List";
import Types "../types/menu";
import Common "../types/common";

module {
  public func getMenuItems(
    items : List.List<Types.MenuItem>
  ) : [Types.MenuItem] {
    items.toArray();
  };

  public func addMenuItem(
    items : List.List<Types.MenuItem>,
    nextId : Nat,
    input : Types.MenuItemInput
  ) : Types.MenuItem {
    let item : Types.MenuItem = {
      id = nextId;
      name = input.name;
      price = input.price;
      description = input.description;
      imageUrl = input.imageUrl;
      isAvailable = input.isAvailable;
    };
    items.add(item);
    item;
  };

  public func updateMenuItem(
    items : List.List<Types.MenuItem>,
    id : Common.MenuItemId,
    input : Types.MenuItemInput
  ) : Bool {
    var found = false;
    items.mapInPlace(func(item) {
      if (item.id == id) {
        found := true;
        { id = item.id; name = input.name; price = input.price; description = input.description; imageUrl = input.imageUrl; isAvailable = input.isAvailable };
      } else {
        item;
      }
    });
    found;
  };

  public func deleteMenuItem(
    items : List.List<Types.MenuItem>,
    id : Common.MenuItemId
  ) : Bool {
    let sizeBefore = items.size();
    let filtered = items.filter(func(item) { item.id != id });
    items.clear();
    items.append(filtered);
    items.size() < sizeBefore;
  };

  public func seedDefaultItems(items : List.List<Types.MenuItem>, nextId : Nat) : Nat {
    if (items.size() > 0) { return nextId };
    let defaults : [(Text, Text, Text, Text)] = [
      ("Dal Makhani", "120/plate", "Creamy black lentils", "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400"),
      ("Paneer Tikka Masala", "180/plate", "Grilled paneer in rich gravy", "https://images.unsplash.com/photo-1615484478152-5ea434f1a3e1?w=400"),
      ("Butter Chicken", "220/plate", "Classic butter chicken curry", "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400"),
      ("Jeera Rice", "80/plate", "Cumin flavored basmati rice", "https://images.unsplash.com/photo-1582551015898-3198b6d3ab94?w=400"),
      ("Naan Basket", "100/4pcs", "Butter naan + garlic naan", "https://images.unsplash.com/photo-1574651351432-983a43a6d3ee?w=400"),
      ("Raita", "40/bowl", "Fresh curd with spices", "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400"),
    ];
    var id = nextId;
    for ((name, price, description, imageUrl) in defaults.values()) {
      items.add({
        id = id;
        name;
        price;
        description;
        imageUrl;
        isAvailable = true;
      });
      id += 1;
    };
    id;
  };
};
