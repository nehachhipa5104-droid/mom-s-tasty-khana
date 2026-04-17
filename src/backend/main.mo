import List "mo:core/List";
import MenuTypes "types/menu";
import OrderTypes "types/order";
import MenuLib "lib/menu";
import MenuApi "mixins/menu-api";
import OrderApi "mixins/order-api";
import AdminApi "mixins/admin-api";

actor {
  let menuItems = List.empty<MenuTypes.MenuItem>();
  let menuIdCounter = { var value : Nat = 0 };

  let orders = List.empty<OrderTypes.Order>();
  let orderIdCounter = { var value : Nat = 0 };

  let adminPrincipal = { var value : ?Principal = null };

  // Seed default menu items on first deployment
  menuIdCounter.value := MenuLib.seedDefaultItems(menuItems, menuIdCounter.value);

  include MenuApi(menuItems, menuIdCounter, adminPrincipal);
  include OrderApi(orders, orderIdCounter, adminPrincipal);
  include AdminApi(adminPrincipal);
};
