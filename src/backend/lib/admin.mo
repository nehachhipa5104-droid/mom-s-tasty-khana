import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

module {
  public func isAdmin(adminPrincipal : { var value : ?Principal }, caller : Principal) : Bool {
    switch (adminPrincipal.value) {
      case (?p) { Principal.equal(p, caller) };
      case null { false };
    };
  };

  public func setAdmin(adminPrincipal : { var value : ?Principal }, caller : Principal) : Bool {
    switch (adminPrincipal.value) {
      case (?_) { false };
      case null {
        adminPrincipal.value := ?caller;
        true;
      };
    };
  };

  public func requireAdmin(adminPrincipal : { var value : ?Principal }, caller : Principal) {
    if (not isAdmin(adminPrincipal, caller)) {
      Runtime.trap("Unauthorized: admin access required");
    };
  };
};
