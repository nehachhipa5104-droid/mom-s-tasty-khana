import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  HandHeart,
  Loader2,
  Mail,
  MapPin,
  Navigation,
  Phone,
  ShoppingBag,
  Tent,
  Truck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useMenuItems, useMutations } from "../hooks/useBackend";
import type { OrderInput } from "../types";

/* ─── helpers ─────────────────────────────────────────────── */
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

/* ─── Event service cards data ────────────────────────────── */
const EVENTS = [
  {
    icon: Users,
    title: "Bulk Orders",
    desc: "Delicious homemade meals for 50+ guests — weddings, corporate gatherings, family functions.",
  },
  {
    icon: Tent,
    title: "Picnic Catering",
    desc: "Freshly packed outdoor meals for school trips, family picnics, and group outings.",
  },
  {
    icon: HandHeart,
    title: "Needy Distribution",
    desc: "Affordable bulk food to feed those who need it most — temples, NGOs, community drives.",
  },
  {
    icon: Truck,
    title: "Jaipur Delivery",
    desc: "Prompt doorstep delivery across Jaipur for all bulk and event catering orders.",
  },
];

/* ─── Contact items data ───────────────────────────────────── */
const CONTACTS = [
  {
    icon: Phone,
    label: "Call Us",
    value: "8890385104, 6377833971",
    href: "tel:8890385104",
  },
  {
    icon: Mail,
    label: "Email",
    value: "nehachhipa5104@gmail.com",
    href: "mailto:nehachhipa5104@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Jaipur, Rajasthan",
    href: "https://maps.google.com/?q=Jaipur,Rajasthan",
  },
];

/* ─── Menu skeleton ────────────────────────────────────────── */
function MenuSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"].map((k) => (
        <div
          key={k}
          className="rounded-2xl overflow-hidden bg-card shadow-warm"
        >
          <Skeleton className="h-48 w-full" />
          <div className="p-4 space-y-2">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-6 w-1/4" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Menu card ────────────────────────────────────────────── */
interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  index: number;
}

function MenuCard({
  name,
  description,
  price,
  imageUrl,
  index,
}: MenuCardProps) {
  return (
    <div
      data-ocid={`menu.item.${index + 1}`}
      className="group bg-card rounded-2xl overflow-hidden shadow-warm hover:shadow-warm-lg transition-smooth hover:-translate-y-1 cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>
      <div className="p-4">
        <h3 className="font-display font-semibold text-foreground text-base mb-1 truncate">
          {name}
        </h3>
        <p className="text-muted-foreground text-sm font-body line-clamp-2 mb-3 min-h-[2.5rem]">
          {description}
        </p>
        <Badge className="bg-emerald-100 text-emerald-800 font-display font-semibold text-sm border-0 hover:bg-emerald-100">
          {price}
        </Badge>
      </div>
    </div>
  );
}

/* ─── Geolocation panel ────────────────────────────────────── */
interface LocationState {
  status: "idle" | "loading" | "success" | "error";
  text: string;
}

function LocationPanel({ onLocation }: { onLocation: (info: string) => void }) {
  const [loc, setLoc] = useState<LocationState>({ status: "idle", text: "" });

  function detect() {
    if (!navigator.geolocation) {
      setLoc({
        status: "error",
        text: "Geolocation not supported in this browser.",
      });
      return;
    }
    setLoc({ status: "loading", text: "" });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const text = `Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)}`;
        setLoc({ status: "success", text });
        onLocation(text);
      },
      () => {
        setLoc({
          status: "error",
          text: "Unable to detect location. Please enter address manually.",
        });
      },
      { timeout: 10000 },
    );
  }

  return (
    <div className="bg-card rounded-2xl shadow-warm p-6 h-full flex flex-col gap-5">
      <div>
        <h3 className="font-display font-semibold text-foreground text-lg flex items-center gap-2 mb-1">
          <Navigation className="w-5 h-5 text-primary" />
          Your Location
        </h3>
        <p className="text-muted-foreground text-sm font-body">
          Detect your location to help us plan delivery more accurately.
        </p>
      </div>

      <Button
        type="button"
        data-ocid="order.detect_location.button"
        onClick={detect}
        disabled={loc.status === "loading"}
        className="bg-primary text-primary-foreground hover:bg-primary/90 font-display transition-smooth w-full"
      >
        {loc.status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Detecting…
          </>
        ) : (
          <>
            <Navigation className="w-4 h-4 mr-2" />
            Detect My Location
          </>
        )}
      </Button>

      {loc.status === "success" && (
        <div
          data-ocid="order.location.success_state"
          className="flex items-start gap-2 text-sm font-body text-emerald-700 bg-emerald-50 rounded-xl p-3"
        >
          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>{loc.text}</span>
        </div>
      )}
      {loc.status === "error" && (
        <div
          data-ocid="order.location.error_state"
          className="flex items-start gap-2 text-sm font-body text-destructive bg-destructive/10 rounded-xl p-3"
        >
          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>{loc.text}</span>
        </div>
      )}

      <div className="mt-auto rounded-xl overflow-hidden border border-border">
        <img
          src="https://maps.googleapis.com/maps/api/staticmap?center=Jaipur,Rajasthan&zoom=12&size=400x200&maptype=roadmap&markers=color:orange|Jaipur,Rajasthan&key=DEMO"
          alt="Jaipur Map"
          className="w-full h-44 object-cover bg-muted"
          onError={(e) => {
            const el = e.target as HTMLImageElement;
            el.style.display = "none";
            const parent = el.parentElement;
            if (parent) {
              parent.innerHTML = `<div class="w-full h-44 bg-muted flex items-center justify-center gap-2"><svg xmlns='http://www.w3.org/2000/svg' class='w-6 h-6 text-muted-foreground' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'/><path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'/></svg><span class='text-sm text-muted-foreground font-body'>Jaipur, Rajasthan</span></div>`;
            }
          }}
        />
      </div>
    </div>
  );
}

/* ─── Order form ───────────────────────────────────────────── */
const EVENT_TYPES = [
  { value: "bulk", label: "Bulk Order (50+)" },
  { value: "picnic", label: "Picnic" },
  { value: "distribution", label: "Needy Distribution" },
  { value: "other", label: "Other Events" },
];

interface FormState {
  name: string;
  phone: string;
  eventType: string;
  peopleCount: string;
  menuSelection: string;
  deliveryAddress: string;
  orderDateTime: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  phone: "",
  eventType: "",
  peopleCount: "",
  menuSelection: "",
  deliveryAddress: "",
  orderDateTime: "",
};

function OrderForm() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [locationInfo, setLocationInfo] = useState("");
  const { submitOrder } = useMutations();

  function set(field: keyof FormState) {
    return (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const input: OrderInput = {
      customerName: form.name,
      customerPhone: form.phone,
      eventType: form.eventType,
      peopleCount: BigInt(form.peopleCount || 0),
      menuSelection: form.menuSelection,
      deliveryAddress: form.deliveryAddress,
      orderDateTime: form.orderDateTime,
      locationInfo,
    };
    try {
      await submitOrder.mutateAsync(input);
      toast.success("Order submitted! We'll contact you within 24 hours.", {
        duration: 5000,
      });
      setForm(EMPTY_FORM);
      setLocationInfo("");
    } catch {
      toast.error(
        "Failed to submit order. Please try again or call us directly.",
      );
    }
  }

  const inputClass =
    "font-body border-input bg-card focus-visible:ring-primary focus-visible:border-primary transition-fast";
  const labelClass = "font-display font-medium text-foreground text-sm";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
      {/* Left: location panel */}
      <LocationPanel onLocation={setLocationInfo} />

      {/* Right: form */}
      <form
        onSubmit={handleSubmit}
        data-ocid="order.form"
        className="bg-card rounded-2xl shadow-warm p-6 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="name" className={labelClass}>
              Name *
            </Label>
            <Input
              id="name"
              data-ocid="order.name.input"
              value={form.name}
              onChange={set("name")}
              required
              placeholder="Your full name"
              className={inputClass}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone" className={labelClass}>
              Phone *
            </Label>
            <Input
              id="phone"
              type="tel"
              data-ocid="order.phone.input"
              value={form.phone}
              onChange={set("phone")}
              required
              placeholder="10-digit mobile number"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="eventType" className={labelClass}>
              Event Type *
            </Label>
            <select
              id="eventType"
              data-ocid="order.event_type.select"
              value={form.eventType}
              onChange={set("eventType")}
              required
              className={cn(
                "w-full h-10 rounded-md border border-input px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
                inputClass,
                !form.eventType && "text-muted-foreground",
              )}
            >
              <option value="" disabled>
                Select event type
              </option>
              {EVENT_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="people" className={labelClass}>
              Number of People *
            </Label>
            <Input
              id="people"
              type="number"
              min={10}
              data-ocid="order.people_count.input"
              value={form.peopleCount}
              onChange={set("peopleCount")}
              required
              placeholder="Min. 10"
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="menuSelection" className={labelClass}>
            Menu Selection *
          </Label>
          <Textarea
            id="menuSelection"
            data-ocid="order.menu_selection.textarea"
            value={form.menuSelection}
            onChange={set("menuSelection")}
            required
            placeholder="List your menu choices — e.g. Dal Makhani, Paneer Tikka, Naan, Rice…"
            className={cn(inputClass, "min-h-[90px] resize-none")}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="address" className={labelClass}>
            Delivery Address *
          </Label>
          <Input
            id="address"
            data-ocid="order.delivery_address.input"
            value={form.deliveryAddress}
            onChange={set("deliveryAddress")}
            required
            placeholder="Full delivery address, Jaipur"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="datetime" className={labelClass}>
            Order Date & Time *
          </Label>
          <Input
            id="datetime"
            type="datetime-local"
            data-ocid="order.datetime.input"
            value={form.orderDateTime}
            onChange={set("orderDateTime")}
            required
            className={inputClass}
          />
        </div>

        {submitOrder.isSuccess && (
          <div
            data-ocid="order.success_state"
            className="text-sm font-body text-emerald-700 bg-emerald-50 rounded-xl p-3 flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4 flex-shrink-0" />
            Order received! We'll reach out shortly.
          </div>
        )}
        {submitOrder.isError && (
          <div
            data-ocid="order.error_state"
            className="text-sm font-body text-destructive bg-destructive/10 rounded-xl p-3"
          >
            Submission failed. Please try again or call us directly.
          </div>
        )}

        <Button
          type="submit"
          data-ocid="order.submit_button"
          disabled={submitOrder.isPending}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold text-base py-3 h-auto rounded-xl transition-smooth shadow-warm"
        >
          {submitOrder.isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Sending…
            </>
          ) : (
            "Send Order"
          )}
        </Button>
      </form>
    </div>
  );
}

/* ─── HomePage ─────────────────────────────────────────────── */
export default function HomePage() {
  const { data: menuItems, isLoading: menuLoading } = useMenuItems();

  return (
    <div className="scroll-smooth">
      {/* ── HERO ── */}
      <section
        id="home"
        className="relative flex items-center justify-center min-h-[calc(100vh-4rem)] text-center overflow-hidden"
      >
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1596797038530-2c107aa3b7c6?w=1600&q=80')",
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />

        {/* Content */}
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-20">
          <div className="inline-flex items-center gap-2 bg-primary/80 text-primary-foreground text-xs font-display font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm shadow-warm">
            <MapPin className="w-3.5 h-3.5" />
            Serving Jaipur, Rajasthan
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-4 drop-shadow-lg">
            Homemade Tasty Khana
          </h1>
          <p className="text-white/90 font-body text-lg sm:text-xl mb-8 drop-shadow">
            Bulk Orders &nbsp;|&nbsp; Events &nbsp;|&nbsp; Distribution
            &nbsp;|&nbsp; Picnic &nbsp;|&nbsp; Jaipur Delivery
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              type="button"
              data-ocid="hero.order_now.primary_button"
              onClick={() => scrollTo("order")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold text-base px-8 py-3 h-auto rounded-full shadow-warm-md transition-smooth"
            >
              Order Now
            </Button>
            <Button
              type="button"
              data-ocid="hero.view_menu.secondary_button"
              onClick={() => scrollTo("menu")}
              variant="outline"
              className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-foreground font-display font-semibold text-base px-8 py-3 h-auto rounded-full transition-smooth"
            >
              View Menu
            </Button>
          </div>
        </div>
      </section>

      {/* ── MENU ── */}
      <section id="menu" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary mb-3">
              Today's Menu
            </h2>
            <p className="text-muted-foreground font-body text-base max-w-xl mx-auto">
              Fresh, wholesome homemade dishes — prepared with love and served
              in bulk for your events.
            </p>
          </div>

          {menuLoading ? (
            <MenuSkeleton />
          ) : !menuItems || menuItems.length === 0 ? (
            <div
              data-ocid="menu.empty_state"
              className="text-center py-16 bg-card rounded-2xl shadow-warm"
            >
              <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-display font-semibold text-foreground text-xl mb-2">
                Menu coming soon
              </h3>
              <p className="text-muted-foreground font-body text-sm mb-6">
                Our admin is adding today's dishes. Check back shortly or call
                us directly.
              </p>
              <Button
                type="button"
                data-ocid="menu.call_button"
                onClick={() => scrollTo("contact")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-display transition-smooth"
              >
                Contact Us
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems
                .filter((item) => item.isAvailable)
                .map((item, i) => (
                  <MenuCard
                    key={String(item.id)}
                    index={i}
                    name={item.name}
                    description={item.description}
                    price={item.price}
                    imageUrl={item.imageUrl}
                  />
                ))}
            </div>
          )}
        </div>
      </section>

      {/* ── EVENTS & SERVICES ── */}
      <section id="events" className="py-20 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
              Events &amp; Services
            </h2>
            <p className="text-muted-foreground font-body text-base max-w-xl mx-auto">
              Catering solutions for every occasion — from intimate gatherings
              to large-scale events across Jaipur.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EVENTS.map((ev, i) => {
              const Icon = ev.icon;
              return (
                <Card
                  key={ev.title}
                  data-ocid={`events.item.${i + 1}`}
                  className="bg-card border-0 shadow-warm hover:shadow-warm-lg transition-smooth hover:-translate-y-1 text-center"
                >
                  <CardContent className="p-6 flex flex-col items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground text-base mb-1.5">
                        {ev.title}
                      </h3>
                      <p className="text-muted-foreground font-body text-sm leading-relaxed">
                        {ev.desc}
                      </p>
                    </div>
                    <Button
                      type="button"
                      data-ocid={`events.order_now.button.${i + 1}`}
                      onClick={() => scrollTo("order")}
                      size="sm"
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-display transition-smooth mt-auto"
                    >
                      Book Now
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── BULK ORDER FORM ── */}
      <section id="order" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
              Place Your Order
            </h2>
            <p className="text-muted-foreground font-body text-base max-w-xl mx-auto">
              Fill in the details below and we'll get back to you with a
              personalised quote within 24 hours.
            </p>
          </div>
          <OrderForm />
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-20 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
              Contact Us
            </h2>
            <p className="text-muted-foreground font-body text-base max-w-xl mx-auto">
              Have questions or need a quick quote? Reach us directly — we'd
              love to help you plan the perfect meal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {CONTACTS.map((c, i) => {
              const Icon = c.icon;
              return (
                <a
                  key={c.label}
                  href={c.href}
                  data-ocid={`contact.item.${i + 1}`}
                  target={c.href.startsWith("https") ? "_blank" : undefined}
                  rel={
                    c.href.startsWith("https")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="block group"
                >
                  <Card className="bg-card border-0 shadow-warm hover:shadow-warm-lg transition-smooth hover:-translate-y-1 text-center">
                    <CardContent className="p-6 flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-fast">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-display font-semibold text-foreground text-sm mb-1">
                          {c.label}
                        </p>
                        <p className="text-muted-foreground font-body text-sm break-words">
                          {c.value}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
