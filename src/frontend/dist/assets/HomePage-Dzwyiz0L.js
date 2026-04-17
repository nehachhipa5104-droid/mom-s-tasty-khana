import { c as createLucideIcon, u as useMenuItems, j as jsxRuntimeExports, M as MapPin, B as Button, P as Phone, a as Mail, S as Skeleton, r as reactExports, b as useMutations, d as cn } from "./index-C62ckiKV.js";
import { C as Card, a as CardContent, B as Badge, L as Label, I as Input, T as Textarea, u as ue } from "./index-U0zcpz4h.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["path", { d: "M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16", key: "1ifwr1" }],
  [
    "path",
    {
      d: "m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9",
      key: "17abbs"
    }
  ],
  ["path", { d: "m2 15 6 6", key: "10dquu" }],
  [
    "path",
    {
      d: "M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z",
      key: "1h3036"
    }
  ]
];
const HandHeart = createLucideIcon("hand-heart", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["polygon", { points: "3 11 22 2 13 21 11 13 3 11", key: "1ltx0t" }]
];
const Navigation = createLucideIcon("navigation", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }]
];
const ShoppingBag = createLucideIcon("shopping-bag", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3.5 21 14 3", key: "1szst5" }],
  ["path", { d: "M20.5 21 10 3", key: "1310c3" }],
  ["path", { d: "M15.5 21 12 15l-3.5 6", key: "1ddtfw" }],
  ["path", { d: "M2 21h20", key: "1nyx9w" }]
];
const Tent = createLucideIcon("tent", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
function scrollTo(id) {
  var _a;
  (_a = document.getElementById(id)) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
}
const EVENTS = [
  {
    icon: Users,
    title: "Bulk Orders",
    desc: "Delicious homemade meals for 50+ guests — weddings, corporate gatherings, family functions."
  },
  {
    icon: Tent,
    title: "Picnic Catering",
    desc: "Freshly packed outdoor meals for school trips, family picnics, and group outings."
  },
  {
    icon: HandHeart,
    title: "Needy Distribution",
    desc: "Affordable bulk food to feed those who need it most — temples, NGOs, community drives."
  },
  {
    icon: Truck,
    title: "Jaipur Delivery",
    desc: "Prompt doorstep delivery across Jaipur for all bulk and event catering orders."
  }
];
const CONTACTS = [
  {
    icon: Phone,
    label: "Call Us",
    value: "8890385104, 6377833971",
    href: "tel:8890385104"
  },
  {
    icon: Mail,
    label: "Email",
    value: "nehachhipa5104@gmail.com",
    href: "mailto:nehachhipa5104@gmail.com"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Jaipur, Rajasthan",
    href: "https://maps.google.com/?q=Jaipur,Rajasthan"
  }
];
function MenuSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-2xl overflow-hidden bg-card shadow-warm",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-2/3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-1/4" })
        ] })
      ]
    },
    k
  )) });
}
function MenuCard({
  name,
  description,
  price,
  imageUrl,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `menu.item.${index + 1}`,
      className: "group bg-card rounded-2xl overflow-hidden shadow-warm hover:shadow-warm-lg transition-smooth hover:-translate-y-1 cursor-pointer",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-48 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: imageUrl,
              alt: name,
              className: "w-full h-full object-cover group-hover:scale-105 transition-smooth",
              onError: (e) => {
                e.target.src = "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80";
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base mb-1 truncate", children: name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body line-clamp-2 mb-3 min-h-[2.5rem]", children: description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-emerald-100 text-emerald-800 font-display font-semibold text-sm border-0 hover:bg-emerald-100", children: price })
        ] })
      ]
    }
  );
}
function LocationPanel({ onLocation }) {
  const [loc, setLoc] = reactExports.useState({ status: "idle", text: "" });
  function detect() {
    if (!navigator.geolocation) {
      setLoc({
        status: "error",
        text: "Geolocation not supported in this browser."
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
          text: "Unable to detect location. Please enter address manually."
        });
      },
      { timeout: 1e4 }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl shadow-warm p-6 h-full flex flex-col gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground text-lg flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-5 h-5 text-primary" }),
        "Your Location"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body", children: "Detect your location to help us plan delivery more accurately." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "button",
        "data-ocid": "order.detect_location.button",
        onClick: detect,
        disabled: loc.status === "loading",
        className: "bg-primary text-primary-foreground hover:bg-primary/90 font-display transition-smooth w-full",
        children: loc.status === "loading" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
          "Detecting…"
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-4 h-4 mr-2" }),
          "Detect My Location"
        ] })
      }
    ),
    loc.status === "success" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "order.location.success_state",
        className: "flex items-start gap-2 text-sm font-body text-emerald-700 bg-emerald-50 rounded-xl p-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 mt-0.5 flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: loc.text })
        ]
      }
    ),
    loc.status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "order.location.error_state",
        className: "flex items-start gap-2 text-sm font-body text-destructive bg-destructive/10 rounded-xl p-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 mt-0.5 flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: loc.text })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto rounded-xl overflow-hidden border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: "https://maps.googleapis.com/maps/api/staticmap?center=Jaipur,Rajasthan&zoom=12&size=400x200&maptype=roadmap&markers=color:orange|Jaipur,Rajasthan&key=DEMO",
        alt: "Jaipur Map",
        className: "w-full h-44 object-cover bg-muted",
        onError: (e) => {
          const el = e.target;
          el.style.display = "none";
          const parent = el.parentElement;
          if (parent) {
            parent.innerHTML = `<div class="w-full h-44 bg-muted flex items-center justify-center gap-2"><svg xmlns='http://www.w3.org/2000/svg' class='w-6 h-6 text-muted-foreground' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'/><path stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'/></svg><span class='text-sm text-muted-foreground font-body'>Jaipur, Rajasthan</span></div>`;
          }
        }
      }
    ) })
  ] });
}
const EVENT_TYPES = [
  { value: "bulk", label: "Bulk Order (50+)" },
  { value: "picnic", label: "Picnic" },
  { value: "distribution", label: "Needy Distribution" },
  { value: "other", label: "Other Events" }
];
const EMPTY_FORM = {
  name: "",
  phone: "",
  eventType: "",
  peopleCount: "",
  menuSelection: "",
  deliveryAddress: "",
  orderDateTime: ""
};
function OrderForm() {
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [locationInfo, setLocationInfo] = reactExports.useState("");
  const { submitOrder } = useMutations();
  function set(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const input = {
      customerName: form.name,
      customerPhone: form.phone,
      eventType: form.eventType,
      peopleCount: BigInt(form.peopleCount || 0),
      menuSelection: form.menuSelection,
      deliveryAddress: form.deliveryAddress,
      orderDateTime: form.orderDateTime,
      locationInfo
    };
    try {
      await submitOrder.mutateAsync(input);
      ue.success("Order submitted! We'll contact you within 24 hours.", {
        duration: 5e3
      });
      setForm(EMPTY_FORM);
      setLocationInfo("");
    } catch {
      ue.error(
        "Failed to submit order. Please try again or call us directly."
      );
    }
  }
  const inputClass = "font-body border-input bg-card focus-visible:ring-primary focus-visible:border-primary transition-fast";
  const labelClass = "font-display font-medium text-foreground text-sm";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(LocationPanel, { onLocation: setLocationInfo }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleSubmit,
        "data-ocid": "order.form",
        className: "bg-card rounded-2xl shadow-warm p-6 space-y-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "name", className: labelClass, children: "Name *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "name",
                  "data-ocid": "order.name.input",
                  value: form.name,
                  onChange: set("name"),
                  required: true,
                  placeholder: "Your full name",
                  className: inputClass
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "phone", className: labelClass, children: "Phone *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "phone",
                  type: "tel",
                  "data-ocid": "order.phone.input",
                  value: form.phone,
                  onChange: set("phone"),
                  required: true,
                  placeholder: "10-digit mobile number",
                  className: inputClass
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "eventType", className: labelClass, children: "Event Type *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  id: "eventType",
                  "data-ocid": "order.event_type.select",
                  value: form.eventType,
                  onChange: set("eventType"),
                  required: true,
                  className: cn(
                    "w-full h-10 rounded-md border border-input px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary",
                    inputClass,
                    !form.eventType && "text-muted-foreground"
                  ),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", disabled: true, children: "Select event type" }),
                    EVENT_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: t.value, children: t.label }, t.value))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "people", className: labelClass, children: "Number of People *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "people",
                  type: "number",
                  min: 10,
                  "data-ocid": "order.people_count.input",
                  value: form.peopleCount,
                  onChange: set("peopleCount"),
                  required: true,
                  placeholder: "Min. 10",
                  className: inputClass
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "menuSelection", className: labelClass, children: "Menu Selection *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "menuSelection",
                "data-ocid": "order.menu_selection.textarea",
                value: form.menuSelection,
                onChange: set("menuSelection"),
                required: true,
                placeholder: "List your menu choices — e.g. Dal Makhani, Paneer Tikka, Naan, Rice…",
                className: cn(inputClass, "min-h-[90px] resize-none")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "address", className: labelClass, children: "Delivery Address *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "address",
                "data-ocid": "order.delivery_address.input",
                value: form.deliveryAddress,
                onChange: set("deliveryAddress"),
                required: true,
                placeholder: "Full delivery address, Jaipur",
                className: inputClass
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "datetime", className: labelClass, children: "Order Date & Time *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "datetime",
                type: "datetime-local",
                "data-ocid": "order.datetime.input",
                value: form.orderDateTime,
                onChange: set("orderDateTime"),
                required: true,
                className: inputClass
              }
            )
          ] }),
          submitOrder.isSuccess && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "order.success_state",
              className: "text-sm font-body text-emerald-700 bg-emerald-50 rounded-xl p-3 flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4 flex-shrink-0" }),
                "Order received! We'll reach out shortly."
              ]
            }
          ),
          submitOrder.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "order.error_state",
              className: "text-sm font-body text-destructive bg-destructive/10 rounded-xl p-3",
              children: "Submission failed. Please try again or call us directly."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              "data-ocid": "order.submit_button",
              disabled: submitOrder.isPending,
              className: "w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold text-base py-3 h-auto rounded-xl transition-smooth shadow-warm",
              children: submitOrder.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
                "Sending…"
              ] }) : "Send Order"
            }
          )
        ]
      }
    )
  ] });
}
function HomePage() {
  const { data: menuItems, isLoading: menuLoading } = useMenuItems();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "scroll-smooth", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        id: "home",
        className: "relative flex items-center justify-center min-h-[calc(100vh-4rem)] text-center overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
              style: {
                backgroundImage: "url('https://images.unsplash.com/photo-1596797038530-2c107aa3b7c6?w=1600&q=80')"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/55", "aria-hidden": "true" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-primary/80 text-primary-foreground text-xs font-display font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm shadow-warm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5" }),
              "Serving Jaipur, Rajasthan"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-4 drop-shadow-lg", children: "Homemade Tasty Khana" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/90 font-body text-lg sm:text-xl mb-8 drop-shadow", children: "Bulk Orders  |  Events  |  Distribution  |  Picnic  |  Jaipur Delivery" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  "data-ocid": "hero.order_now.primary_button",
                  onClick: () => scrollTo("order"),
                  className: "bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold text-base px-8 py-3 h-auto rounded-full shadow-warm-md transition-smooth",
                  children: "Order Now"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  "data-ocid": "hero.view_menu.secondary_button",
                  onClick: () => scrollTo("menu"),
                  variant: "outline",
                  className: "border-2 border-white text-white bg-transparent hover:bg-white hover:text-foreground font-display font-semibold text-base px-8 py-3 h-auto rounded-full transition-smooth",
                  children: "View Menu"
                }
              )
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "menu", className: "py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl sm:text-4xl text-primary mb-3", children: "Today's Menu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-base max-w-xl mx-auto", children: "Fresh, wholesome homemade dishes — prepared with love and served in bulk for your events." })
      ] }),
      menuLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(MenuSkeleton, {}) : !menuItems || menuItems.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "menu.empty_state",
          className: "text-center py-16 bg-card rounded-2xl shadow-warm",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-12 h-12 text-muted-foreground mx-auto mb-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-xl mb-2", children: "Menu coming soon" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm mb-6", children: "Our admin is adding today's dishes. Check back shortly or call us directly." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "menu.call_button",
                onClick: () => scrollTo("contact"),
                className: "bg-primary text-primary-foreground hover:bg-primary/90 font-display transition-smooth",
                children: "Contact Us"
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: menuItems.filter((item) => item.isAvailable).map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        MenuCard,
        {
          index: i,
          name: item.name,
          description: item.description,
          price: item.price,
          imageUrl: item.imageUrl
        },
        String(item.id)
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "events", className: "py-20 bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-3", children: "Events & Services" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-base max-w-xl mx-auto", children: "Catering solutions for every occasion — from intimate gatherings to large-scale events across Jaipur." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: EVENTS.map((ev, i) => {
        const Icon = ev.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            "data-ocid": `events.item.${i + 1}`,
            className: "bg-card border-0 shadow-warm hover:shadow-warm-lg transition-smooth hover:-translate-y-1 text-center",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex flex-col items-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-7 h-7 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base mb-1.5", children: ev.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm leading-relaxed", children: ev.desc })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  "data-ocid": `events.order_now.button.${i + 1}`,
                  onClick: () => scrollTo("order"),
                  size: "sm",
                  variant: "outline",
                  className: "border-primary text-primary hover:bg-primary hover:text-primary-foreground font-display transition-smooth mt-auto",
                  children: "Book Now"
                }
              )
            ] })
          },
          ev.title
        );
      }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "order", className: "py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-3", children: "Place Your Order" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-base max-w-xl mx-auto", children: "Fill in the details below and we'll get back to you with a personalised quote within 24 hours." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(OrderForm, {})
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "contact", className: "py-20 bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-3", children: "Contact Us" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-base max-w-xl mx-auto", children: "Have questions or need a quick quote? Reach us directly — we'd love to help you plan the perfect meal." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto", children: CONTACTS.map((c, i) => {
        const Icon = c.icon;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: c.href,
            "data-ocid": `contact.item.${i + 1}`,
            target: c.href.startsWith("https") ? "_blank" : void 0,
            rel: c.href.startsWith("https") ? "noopener noreferrer" : void 0,
            className: "block group",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "bg-card border-0 shadow-warm hover:shadow-warm-lg transition-smooth hover:-translate-y-1 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex flex-col items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-fast", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm mb-1", children: c.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm break-words", children: c.value })
              ] })
            ] }) })
          },
          c.label
        );
      }) })
    ] }) })
  ] });
}
export {
  HomePage as default
};
