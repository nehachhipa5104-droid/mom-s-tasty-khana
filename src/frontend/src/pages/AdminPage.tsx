import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import {
  useIsAdmin,
  useMenuItems,
  useMutations,
  useOrders,
} from "../hooks/useBackend";
import type { MenuItem, MenuItemInput } from "../types";

// ─── Auth Views ────────────────────────────────────────────────────────────────

function LoginScreen() {
  const { login } = useInternetIdentity();
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-sm shadow-warm-lg border-border">
        <CardHeader className="text-center pb-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <svg
              aria-hidden="true"
              className="w-8 h-8 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          <CardTitle className="font-display text-2xl text-foreground">
            Admin Access
          </CardTitle>
          <p className="text-muted-foreground text-sm mt-1">
            Sign in with Internet Identity to manage Mom's Tasty Khana
          </p>
        </CardHeader>
        <CardContent>
          <Button
            data-ocid="admin.login_button"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold rounded-full h-12 text-base transition-smooth"
            onClick={() => login()}
          >
            Login with Internet Identity
          </Button>
          <div className="mt-4 text-center">
            <Link
              to="/"
              className="text-sm text-primary hover:underline font-display"
            >
              ← Back to Site
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function BecomeAdminScreen() {
  const { identity } = useInternetIdentity();
  const { setAdmin } = useMutations();
  const { refetch } = useIsAdmin();

  const handleBecomeAdmin = async () => {
    if (!identity) return;
    const principal = identity.getPrincipal().toText();
    try {
      await setAdmin.mutateAsync(principal);
      await refetch();
      toast.success("You are now the admin!");
    } catch {
      toast.error("Failed to set admin. An admin may already be configured.");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-warm-lg border-border">
        <CardHeader className="text-center pb-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <svg
              aria-hidden="true"
              className="w-8 h-8 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <CardTitle className="font-display text-2xl text-foreground">
            First-Time Setup
          </CardTitle>
          <p className="text-muted-foreground text-sm mt-2">
            No admin has been configured yet. Click below to claim admin access
            for this account. This is a one-time setup — only the first person
            to do this becomes admin.
          </p>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            data-ocid="admin.become_admin_button"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold rounded-full h-12 text-base transition-smooth"
            onClick={handleBecomeAdmin}
            disabled={setAdmin.isPending}
          >
            {setAdmin.isPending ? "Setting up..." : "Become Admin"}
          </Button>
          <div className="text-center">
            <Link
              to="/"
              className="text-sm text-primary hover:underline font-display"
            >
              ← Back to Site
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Menu Item Form ─────────────────────────────────────────────────────────────

const emptyForm: MenuItemInput = {
  name: "",
  price: "",
  description: "",
  imageUrl: "",
  isAvailable: true,
};

function MenuItemForm({
  initial,
  onSubmit,
  onCancel,
  submitLabel,
  isPending,
}: {
  initial: MenuItemInput;
  onSubmit: (data: MenuItemInput) => void;
  onCancel?: () => void;
  submitLabel: string;
  isPending: boolean;
}) {
  const [form, setForm] = useState<MenuItemInput>(initial);

  const set = (key: keyof MenuItemInput, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="font-display text-sm font-semibold">
            Item Name *
          </Label>
          <Input
            data-ocid="menu.name_input"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="e.g. Dal Makhani"
            required
            className="border-input focus:border-primary"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="font-display text-sm font-semibold">Price *</Label>
          <Input
            data-ocid="menu.price_input"
            value={form.price}
            onChange={(e) => set("price", e.target.value)}
            placeholder="e.g. ₹120/plate"
            required
            className="border-input focus:border-primary"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label className="font-display text-sm font-semibold">
          Description
        </Label>
        <Textarea
          data-ocid="menu.description_input"
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Short description of the dish"
          rows={2}
          className="border-input focus:border-primary resize-none"
        />
      </div>
      <div className="space-y-1.5">
        <Label className="font-display text-sm font-semibold">Image URL</Label>
        <Input
          data-ocid="menu.image_url_input"
          value={form.imageUrl}
          onChange={(e) => set("imageUrl", e.target.value)}
          placeholder="https://..."
          className="border-input focus:border-primary"
        />
      </div>
      <div className="flex items-center gap-3">
        <Switch
          data-ocid="menu.available_toggle"
          checked={form.isAvailable}
          onCheckedChange={(v) => set("isAvailable", v)}
          className="data-[state=checked]:bg-primary"
        />
        <Label className="font-display text-sm font-semibold cursor-pointer">
          Available for ordering
        </Label>
      </div>
      <div className="flex gap-3 pt-1">
        <Button
          data-ocid="menu.submit_button"
          type="submit"
          disabled={isPending}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold rounded-full transition-smooth"
        >
          {isPending ? "Saving..." : submitLabel}
        </Button>
        {onCancel && (
          <Button
            data-ocid="menu.cancel_button"
            type="button"
            variant="outline"
            onClick={onCancel}
            className="font-display rounded-full border-border"
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

// ─── Menu Management Tab ────────────────────────────────────────────────────────

function MenuManagementTab() {
  const { data: items = [], isLoading } = useMenuItems();
  const { addMenuItem, updateMenuItem, deleteMenuItem } = useMutations();
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<bigint | null>(null);

  const handleAdd = async (data: MenuItemInput) => {
    try {
      await addMenuItem.mutateAsync(data);
      toast.success("Menu item added!");
    } catch {
      toast.error("Failed to add item.");
    }
  };

  const handleUpdate = async (item: MenuItem, data: MenuItemInput) => {
    try {
      await updateMenuItem.mutateAsync({ id: item.id, input: data });
      setEditingId(null);
      toast.success("Item updated!");
    } catch {
      toast.error("Failed to update item.");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteMenuItem.mutateAsync(id);
      setConfirmDeleteId(null);
      toast.success("Item deleted.");
    } catch {
      toast.error("Failed to delete item.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Add new item */}
      <Card className="border-border shadow-warm">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-lg text-primary">
            Add New Menu Item
          </CardTitle>
        </CardHeader>
        <CardContent>
          <MenuItemForm
            initial={emptyForm}
            onSubmit={handleAdd}
            submitLabel="Add Menu Item"
            isPending={addMenuItem.isPending}
          />
        </CardContent>
      </Card>

      {/* Existing items */}
      <Card className="border-border shadow-warm">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-lg text-foreground">
            Existing Items
            <Badge className="ml-2 bg-primary/10 text-primary border-primary/20 font-display text-xs">
              {items.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div data-ocid="menu.loading_state" className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 rounded-lg" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div
              data-ocid="menu.empty_state"
              className="text-center py-10 text-muted-foreground font-body"
            >
              No menu items yet. Add your first item above.
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item, idx) => (
                <div
                  key={String(item.id)}
                  data-ocid={`menu.item.${idx + 1}`}
                  className="border border-border rounded-xl overflow-hidden"
                >
                  {editingId === item.id ? (
                    <div className="p-4">
                      <MenuItemForm
                        initial={{
                          name: item.name,
                          price: item.price,
                          description: item.description,
                          imageUrl: item.imageUrl,
                          isAvailable: item.isAvailable,
                        }}
                        onSubmit={(data) => handleUpdate(item, data)}
                        onCancel={() => setEditingId(null)}
                        submitLabel="Save Changes"
                        isPending={updateMenuItem.isPending}
                      />
                    </div>
                  ) : confirmDeleteId === item.id ? (
                    <div className="p-4 bg-destructive/5 flex flex-col sm:flex-row sm:items-center gap-3">
                      <p className="text-sm font-body text-foreground flex-1">
                        Delete <strong>{item.name}</strong>? This cannot be
                        undone.
                      </p>
                      <div className="flex gap-2">
                        <Button
                          data-ocid={`menu.confirm_button.${idx + 1}`}
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(item.id)}
                          disabled={deleteMenuItem.isPending}
                          className="rounded-full font-display"
                        >
                          {deleteMenuItem.isPending ? "Deleting..." : "Delete"}
                        </Button>
                        <Button
                          data-ocid={`menu.cancel_button.${idx + 1}`}
                          size="sm"
                          variant="outline"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-full font-display border-border"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 flex items-center gap-3">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/assets/images/placeholder.svg";
                          }}
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                          <span className="text-lg">🍽️</span>
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-display font-semibold text-foreground truncate">
                            {item.name}
                          </span>
                          <span className="font-body text-sm text-primary font-semibold">
                            {item.price}
                          </span>
                          <Badge
                            variant={item.isAvailable ? "default" : "secondary"}
                            className={`text-xs font-display ${item.isAvailable ? "bg-green-100 text-green-700 border-green-200" : "bg-muted text-muted-foreground"}`}
                          >
                            {item.isAvailable ? "Available" : "Unavailable"}
                          </Badge>
                        </div>
                        {item.description && (
                          <p className="text-xs text-muted-foreground font-body truncate mt-0.5">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <Button
                          data-ocid={`menu.edit_button.${idx + 1}`}
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingId(item.id)}
                          className="rounded-full font-display border-border h-8 px-3 text-xs"
                        >
                          Edit
                        </Button>
                        <Button
                          data-ocid={`menu.delete_button.${idx + 1}`}
                          size="sm"
                          variant="outline"
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="rounded-full font-display border-destructive/30 text-destructive hover:bg-destructive/5 h-8 px-3 text-xs"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Orders Tab ─────────────────────────────────────────────────────────────────

function OrdersTab() {
  const { data: orders = [], isLoading } = useOrders();

  const sorted = [...orders].sort((a, b) => Number(b.createdAt - a.createdAt));

  const formatDate = (ts: bigint) => {
    const ms = Number(ts / BigInt(1_000_000));
    return new Date(ms).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="space-y-4">
      <h3 className="font-display font-bold text-lg text-foreground">
        Orders Received
      </h3>
      {isLoading ? (
        <div data-ocid="orders.loading_state" className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <Card
          data-ocid="orders.empty_state"
          className="border-border shadow-warm"
        >
          <CardContent className="py-16 text-center">
            <div className="text-4xl mb-3">📋</div>
            <p className="font-display font-semibold text-foreground text-lg">
              No orders yet
            </p>
            <p className="text-muted-foreground font-body text-sm mt-1">
              Orders placed from the main site will appear here.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {sorted.map((order, idx) => (
            <Card
              key={String(order.id)}
              data-ocid={`orders.item.${idx + 1}`}
              className="border-border shadow-warm"
            >
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <span className="font-display font-bold text-foreground text-base">
                      {order.customerName}
                    </span>
                    <span className="ml-2 font-body text-sm text-muted-foreground">
                      {order.customerPhone}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge className="bg-primary/10 text-primary border-primary/20 font-display text-xs capitalize">
                      {order.eventType}
                    </Badge>
                    <Badge className="bg-muted text-muted-foreground font-display text-xs">
                      {String(order.peopleCount)} people
                    </Badge>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-body">
                  <div>
                    <span className="font-semibold text-foreground">
                      Menu:{" "}
                    </span>
                    <span className="text-muted-foreground line-clamp-2">
                      {order.menuSelection}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">
                      Address:{" "}
                    </span>
                    <span className="text-muted-foreground">
                      {order.deliveryAddress}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">
                      Event Date:{" "}
                    </span>
                    <span className="text-muted-foreground">
                      {order.orderDateTime}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">
                      Submitted:{" "}
                    </span>
                    <span className="text-muted-foreground">
                      {formatDate(order.createdAt)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Admin Dashboard ────────────────────────────────────────────────────────────

function AdminDashboard() {
  const { clear } = useInternetIdentity();
  const [activeTab, setActiveTab] = useState<"menu" | "orders">("menu");

  const handleLogout = () => {
    clear();
    toast.success("Logged out successfully.");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="bg-card border-b border-border shadow-warm sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/"
              data-ocid="admin.back_link"
              className="text-primary hover:text-primary/80 font-display text-sm font-semibold transition-fast flex items-center gap-1"
            >
              <svg
                aria-hidden="true"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              <span className="hidden sm:inline">Back to Site</span>
            </Link>
            <span className="text-border">|</span>
            <h1 className="font-display font-bold text-xl text-foreground truncate">
              <span className="text-primary">Admin</span> Panel
            </h1>
          </div>
          <Button
            data-ocid="admin.logout_button"
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="font-display rounded-full border-border flex-shrink-0"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4 mr-1.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Logout
          </Button>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b border-border bg-card">
        <div className="max-w-5xl mx-auto px-4 flex gap-1">
          <button
            type="button"
            data-ocid="admin.menu_tab"
            onClick={() => setActiveTab("menu")}
            className={`px-5 py-3.5 font-display font-semibold text-sm transition-fast border-b-2 ${
              activeTab === "menu"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            🍽️ Menu Management
          </button>
          <button
            type="button"
            data-ocid="admin.orders_tab"
            onClick={() => setActiveTab("orders")}
            className={`px-5 py-3.5 font-display font-semibold text-sm transition-fast border-b-2 ${
              activeTab === "orders"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            📋 Orders
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-6">
        {activeTab === "menu" ? <MenuManagementTab /> : <OrdersTab />}
      </div>
    </div>
  );
}

// ─── Main Export ────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const { isAuthenticated } = useInternetIdentity();
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  if (isAdminLoading) {
    return (
      <div
        data-ocid="admin.loading_state"
        className="min-h-screen bg-background flex items-center justify-center"
      >
        <div className="space-y-3 w-64">
          <Skeleton className="h-6 w-40 mx-auto" />
          <Skeleton className="h-4 w-56 mx-auto" />
          <Skeleton className="h-10 w-full rounded-full" />
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return <BecomeAdminScreen />;
  }

  return <AdminDashboard />;
}
