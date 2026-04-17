import List "mo:core/List";
import MenuTypes "../types/menu";
import Common "../types/common";
import MenuLib "../lib/menu";
import AdminLib "../lib/admin";

mixin (
  menuItems : List.List<MenuTypes.MenuItem>,
  menuIdCounter : { var value : Nat },
  adminPrincipal : { var value : ?Principal }
) {
  public query func getMenuItems() : async [MenuTypes.MenuItem] {
    MenuLib.getMenuItems(menuItems);
  };

  public shared ({ caller }) func addMenuItem(input : MenuTypes.MenuItemInput) : async MenuTypes.MenuItem {
    AdminLib.requireAdmin(adminPrincipal, caller);
    let item = MenuLib.addMenuItem(menuItems, menuIdCounter.value, input);
    menuIdCounter.value += 1;
    item;
  };

  public shared ({ caller }) func updateMenuItem(id : Common.MenuItemId, input : MenuTypes.MenuItemInput) : async Bool {
    AdminLib.requireAdmin(adminPrincipal, caller);
    MenuLib.updateMenuItem(menuItems, id, input);
  };

  public shared ({ caller }) func deleteMenuItem(id : Common.MenuItemId) : async Bool {
    AdminLib.requireAdmin(adminPrincipal, caller);
    MenuLib.deleteMenuItem(menuItems, id);
  };
};
