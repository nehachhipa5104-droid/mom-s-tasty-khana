import AdminLib "../lib/admin";

mixin (adminPrincipal : { var value : ?Principal }) {
  public query ({ caller }) func isAdmin() : async Bool {
    AdminLib.isAdmin(adminPrincipal, caller);
  };

  public shared ({ caller }) func setAdmin() : async Bool {
    AdminLib.setAdmin(adminPrincipal, caller);
  };
};
