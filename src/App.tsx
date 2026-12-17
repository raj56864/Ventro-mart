import React from "react";
import { House as Home, User, Search, Heart, Star, Phone, ChevronLeft, Plus, Minus, ShoppingCart, Zap, Globe, Package, Layers, Pencil as Edit, Trash, Bike, Shirt } from "lucide-react";
import { toast } from "./toast";

var _zdbPfx = "zdb_" + ((typeof window !== "undefined" && window.__APPIO_APP_ID__) ? window.__APPIO_APP_ID__ + "_" : "");
var ZapplyDB = (window.ZapplyDB && typeof window.ZapplyDB.load === "function") ? window.ZapplyDB : {
  save: function(k,d) { try { localStorage.setItem(_zdbPfx+k, JSON.stringify(d)); } catch(e) {} return d; },
  load: function(k,f) { try { var r = localStorage.getItem(_zdbPfx+k); if(r===null||r==="undefined") return f!==undefined?f:null; return JSON.parse(r); } catch(e) { return f!==undefined?f:null; } },
  remove: function(k) { localStorage.removeItem(_zdbPfx+k); },
  addItem: function(k,item) { var l=ZapplyDB.load(k,[]); if(!Array.isArray(l))l=[]; var n={}; for(var p in item){if(item.hasOwnProperty(p))n[p]=item[p];} if(!n.id)n.id=Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,7); l.push(n); ZapplyDB.save(k,l); return l; },
  removeItem: function(k,id) { var l=ZapplyDB.load(k,[]); if(!Array.isArray(l))return[]; var f=l.filter(function(x){return x.id!==id}); ZapplyDB.save(k,f); return f; },
  updateItem: function(k,id,u) { var l=ZapplyDB.load(k,[]); if(!Array.isArray(l))return[]; var m=l.map(function(x){if(x.id!==id)return x; var o={}; for(var p in x){if(x.hasOwnProperty(p))o[p]=x[p];} for(var p2 in u){if(u.hasOwnProperty(p2))o[p2]=u[p2];} return o;}); ZapplyDB.save(k,m); return m; }
};
var _zdbBase = function(){ try { var ao = window.__APPIO_ORIGINS__; if (ao && ao.length > 0 && /^https?:/.test(ao[0])) return ao[0]; } catch(e) {} try { var ref = document.referrer; if (ref) { var u = new URL(ref); if (/^https?:/.test(u.protocol)) return u.origin; } } catch(e) {} return "https://appio.in"; };
var _zdbAppId2 = function(){ try { return window.__APPIO_APP_ID__ || null; } catch(e){ return null; } };
window.__zdbTimers = window.__zdbTimers || {};
var _zdbSyncPut = function(key, data) { var appId = _zdbAppId2(); if (!appId || /^device:/.test(key)) return; var timers = window.__zdbTimers; if (timers[key]) clearTimeout(timers[key]); timers[key] = setTimeout(function(){ delete timers[key]; try { fetch(_zdbBase() + "/api/app-backend/" + encodeURIComponent(appId) + "/kv/" + encodeURIComponent(key), { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({data:data}) }).catch(function(){}); } catch(e) {} }, 600); };
if (typeof window !== "undefined" && !window.__zdbPagehideBound) { window.__zdbPagehideBound = true; window.addEventListener("pagehide", function(){ var appId = _zdbAppId2(); if (!appId) return; var timers = window.__zdbTimers; for (var k in timers) { if (!timers.hasOwnProperty(k)) continue; clearTimeout(timers[k]); var raw = null; try { raw = localStorage.getItem(_zdbPfx + k); } catch(e2) {} if (raw === null) continue; try { var blob = new Blob([JSON.stringify({data: JSON.parse(raw)})], {type:"application/json"}); navigator.sendBeacon(_zdbBase() + "/api/app-backend/" + encodeURIComponent(appId) + "/kv/" + encodeURIComponent(k), blob); } catch(e3) {} } window.__zdbTimers = {}; }); }
var useZapplyDB = (window.useZapplyDB && typeof window.useZapplyDB === "function") ? window.useZapplyDB : function(key, initialValue) {
  var stored = ZapplyDB.load(key, initialValue);
  var s = React.useState(stored); var val = s[0]; var setRaw = s[1];
  React.useEffect(function(){ var appId = _zdbAppId2(); if (!appId || /^device:/.test(key)) return; var cancelled = false; fetch(_zdbBase() + "/api/app-backend/" + encodeURIComponent(appId) + "/kv/" + encodeURIComponent(key)).then(function(r){ return r.ok ? r.json() : null; }).then(function(res){ if (cancelled || !res || !res.found) return; var raw = JSON.stringify(res.data); if (raw === localStorage.getItem(_zdbPfx+key)) return; try { localStorage.setItem(_zdbPfx+key, raw); } catch(e2) {} setRaw(res.data); }).catch(function(){}); return function(){ cancelled = true; }; }, []);
  var setVal = function(nv) { if(typeof nv==="function"){setRaw(function(p){var r=nv(p);ZapplyDB.save(key,r);_zdbSyncPut(key,r);return r;});}else{ZapplyDB.save(key,nv);setRaw(nv);_zdbSyncPut(key,nv);} };
  return [val, setVal];
};
var generateImageUrl = window.generateImageUrl || function(p, w, h) {
  var seed = 0; for (var i = 0; i < p.length; i++) seed = (seed * 31 + p.charCodeAt(i)) % 100000;
  return "https://picsum.photos/seed/" + Math.abs(seed) + "/" + (w || 400) + "/" + (h || 300);
};
var generateAvatarUrl = window.generateAvatarUrl || function(d) {
  var s = d || "avatar"; var seed = 0; for (var i = 0; i < s.length; i++) seed = (seed * 31 + s.charCodeAt(i)) % 100000;
  return "https://api.dicebear.com/7.x/avataaars/svg?seed=" + Math.abs(seed);
};
var generateHeroUrl = window.generateHeroUrl || function(d, w) {
  return generateImageUrl(d || "abstract background", w || 800, 400);
};

var SEED_PRODUCTS = [
  {id:"p1",name:"Wireless Bluetooth Earbuds",category:"Mobile Accessories",priceINR:1299,image:generateImageUrl("white wireless bluetooth earbuds in charging case",400,300),description:"Premium sound quality with noise cancellation. 24hr battery life.",stock:45,rating:4.5},
  {id:"p2",name:"Fast Charging Power Bank 20000mAh",category:"Mobile Accessories",priceINR:1999,image:generateImageUrl("slim black power bank with digital display",400,300),description:"Dual USB output, fast charge compatible with all phones.",stock:32,rating:4.3},
  {id:"p3",name:"Mobile Stand & Holder",category:"Mobile Accessories",priceINR:299,image:generateImageUrl("adjustable mobile stand holder desk",400,300),description:"Adjustable angle, sturdy aluminum build.",stock:78,rating:4.1},
  {id:"p4",name:"Tempered Glass Screen Protector",category:"Mobile Accessories",priceINR:149,image:generateImageUrl("tempered glass screen protector on phone",400,300),description:"9H hardness, anti-scratch, oleophobic coating.",stock:120,rating:4.6},
  {id:"p5",name:"USB-C Fast Charging Cable 2M",category:"Mobile Accessories",priceINR:199,image:generateImageUrl("braided USB-C cable on white surface",400,300),description:"Braided nylon, fast charging & data sync.",stock:200,rating:4.4},
  {id:"p6",name:"Bike Helmet Full Face",category:"Bike Accessories",priceINR:2499,image:generateImageUrl("full face bike helmet matte black",400,300),description:"ISI certified, ventilated, comfortable padding.",stock:18,rating:4.7},
  {id:"p7",name:"Bike Mobile Phone Mount",category:"Bike Accessories",priceINR:599,image:generateImageUrl("bike handlebar mobile phone mount",400,300),description:"Universal fit, vibration dampening, 360° rotation.",stock:42,rating:4.2},
  {id:"p8",name:"Riding Gloves",category:"Bike Accessories",priceINR:899,image:generateImageUrl("leather bike riding gloves with knuckle protection",400,300),description:"Leather palm, knuckle guard, touchscreen compatible.",stock:27,rating:4.5},
  {id:"p9",name:"Bike Chain Lubricant Spray",category:"Bike Accessories",priceINR:249,image:generateImageUrl("bike chain lubricant spray bottle",400,300),description:"Water resistant, reduces friction, long lasting.",stock:55,rating:4.0},
  {id:"p10",name:"Non-Stick Cookware Set 5-Piece",category:"Home & Kitchen",priceINR:3999,image:generateImageUrl("non-stick cookware set including pans and lids",400,300),description:"Granite coating, induction compatible, dishwasher safe.",stock:12,rating:4.6},
  {id:"p11",name:"Electric Kettle 1.5L",category:"Home & Kitchen",priceINR:799,image:generateImageUrl("stainless steel electric kettle 1.5L",400,300),description:"Auto shut-off, boil dry protection, BPA free.",stock:34,rating:4.3},
  {id:"p12",name:"Cotton Bedsheet Set Double",category:"Home & Kitchen",priceINR:999,image:generateImageUrl("printed cotton bedsheet set double bed",400,300),description:"100% cotton, 180 thread count, includes 2 pillow covers.",stock:28,rating:4.1},
  {id:"p13",name:"Men's Casual Shirt",category:"Fashion",priceINR:699,image:generateImageUrl("men's casual cotton shirt on hanger",400,300),description:"Pure cotton, regular fit, available in 5 colors.",stock:65,rating:4.2},
  {id:"p14",name:"Women's Kurta Set",category:"Fashion",priceINR:899,image:generateImageUrl("women's cotton kurta set with dupatta",400,300),description:"Cotton blend, embroidered neckline, comfortable fit.",stock:48,rating:4.4},
  {id:"p15",name:"Running Shoes",category:"Fashion",priceINR:1499,image:generateImageUrl("men's running shoes white and green",400,300),description:"Lightweight mesh upper, cushioned sole, arch support.",stock:22,rating:4.3},
  {id:"p16",name:"Smart Watch Pro",category:"Electronics",priceINR:3499,image:generateImageUrl("smart watch with fitness tracking features",400,300),description:"Heart rate, SpO2, sleep tracking. 7 days battery.",stock:15,rating:4.5},
  {id:"p17",name:"Bluetooth Speaker Portable",category:"Electronics",priceINR:1499,image:generateImageUrl("portable bluetooth speaker cylindrical shape",400,300),description:"20W output, IPX7 waterproof, 12hr playback.",stock:31,rating:4.4},
  {id:"p18",name:"Wireless Mouse",category:"Electronics",priceINR:499,image:generateImageUrl("ergonomic wireless mouse on desk",400,300),description:"2.4GHz, silent clicks, USB receiver included.",stock:87,rating:4.0},
  {id:"p19",name:"HDMI Cable 3M",category:"Electronics",priceINR:349,image:generateImageUrl("HDMI cable with gold plated connectors",400,300),description:"4K support, gold plated, high speed.",stock:110,rating:4.2},
  {id:"p20",name:"Laptop Backpack 40L",category:"Fashion",priceINR:1199,image:generateImageUrl("laptop backpack with multiple compartments",400,300),description:"Water resistant, padded laptop compartment, USB port.",stock:39,rating:4.6}
];

var CATEGORIES = ["All","Mobile Accessories","Bike Accessories","Home & Kitchen","Fashion","Electronics"];

var LANGUAGES = ["English","हिन्दी","मराठी"];
var TRANSLATIONS = {
  English: {
    appName:"Ventro Mart",tagline:"Everything You Need, All in One Place.",
    search:"Search products...",addToCart:"Add to Cart",viewDetails:"View Details",
    cart:"Cart",orders:"Orders",admin:"Admin",support:"Support",
    placeOrder:"Place Order",orderNow:"Order Now",sendWhatsApp:"Send on WhatsApp",
    orderReceived:"Order received! We will contact you to confirm.",
    cancelOrder:"Cancel Order",orderStatus:"Order Status",total:"Total",
    name:"Full Name",phone:"Phone Number",address:"Delivery Address",
    contactSupport:"Contact Support",faq:"Frequently Asked Questions",
    manageProducts:"Manage Products",manageOrders:"Manage Orders",
    addProduct:"Add Product",editProduct:"Edit Product",deleteProduct:"Delete",
    stock:"Stock",price:"Price",category:"Category",description:"Description",
    noProducts:"No products found",yourCart:"Your Cart",emptyCart:"Your cart is empty",
    continueShopping:"Continue Shopping",checkout:"Checkout",subtotal:"Subtotal",
    adminDashboard:"Admin Dashboard",allOrders:"All Orders",statusNew:"New",
    statusConfirmed:"Confirmed",statusCompleted:"Completed",statusCancelled:"Cancelled",
    home:"Home",catalog:"Catalog",profile:"Profile",
    featuredProducts:"Featured Products",topCategories:"Top Categories",
    specialOffer:"Special Offer",limitedTime:"Limited Time Offer",
    shopNow:"Shop Now",viewAll:"View All",productDetails:"Product Details",
    similarProducts:"Similar Products",quantity:"Quantity",
    orderHistory:"Order History",noOrders:"No orders yet",
    customerInfo:"Customer Information",items:"Items",
    updateStatus:"Update Status",saveProduct:"Save Product",
    cancel:"Cancel",confirmDelete:"Are you sure you want to delete this product?",
    whatsappNumber:"WhatsApp Number",saveNumber:"Save Number",
    settings:"Settings",language:"Language",about:"About Ventro Mart",
    version:"Version 1.0.0",contactUs:"Contact Us",
    email:"support@ventromart.in",phone:"1800-123-4567",
    faq1:"How do I place an order?","faq1a":"Browse products, add to cart, fill your details and place order.",
    faq2:"What payment methods are accepted?","faq2a":"Currently we accept Cash on Delivery and WhatsApp orders.",
    faq3:"How long does delivery take?","faq3a":"Delivery usually takes 3-7 business days.",
    faq4:"Can I cancel my order?","faq4a":"Yes, you can cancel within 24 hours of placing the order.",
    faq5:"Is there a return policy?","faq5a":"Yes, 7-day return policy for defective products.",
    addToFav:"Add to Favorites",removeFav:"Remove from Favorites",
    outOfStock:"Out of Stock",inStock:"In Stock",
    myOrders:"My Orders",orderDate:"Order Date",
    noFavorites:"No favorites yet",favorites:"Favorites",
    hindi:"हिन्दी",marathi:"मराठी",english:"English",
    myAccount:"My Account",
    namePlaceholder:"Enter your name",phonePlaceholder:"Enter phone number",
    addressPlaceholder:"Enter delivery address"
  }
};

function t(key, lang) {
  var trans = TRANSLATIONS[lang] || TRANSLATIONS.English;
  return trans[key] || key;
}

function CountUp(props) {
  var cs = React.useState(0);
  var count = cs[0];
  var setCount = cs[1];
  React.useEffect(function() {
    var target = props.to || 0;
    var start = Date.now();
    var dur = 900;
    var id = setInterval(function() {
      var elapsed = Date.now() - start;
      if (elapsed >= dur) { setCount(target); clearInterval(id); return; }
      setCount(Math.round(target * (elapsed/dur)));
    }, 16);
    return function() { clearInterval(id); };
  }, [props.to]);
  return <span className={props.className}>{props.prefix||""}{count.toLocaleString()}{props.suffix||""}</span>;
}

function SplashScreen(props) {
  var onFinish = props.onFinish;
  React.useEffect(function() { setTimeout(onFinish, 2000); }, []);
  return (<>
    <div className="min-h-screen bg-gradient-to-br from-emerald-600 to-green-500 flex items-center justify-center">
      <div className="text-center px-6">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-4xl font-black text-white tracking-tight">Ventro Mart</h1>
        <p className="text-emerald-100 text-sm mt-2 font-medium">Everything You Need, All in One Place.</p>
        <div className="mt-8 flex justify-center">
          <div className="w-8 h-8 border-3 border-white border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    </div>
  </>);
}

function LanguageSelector(props) {
  var lang = props.lang;
  var setLang = props.setLang;
  var os = React.useState(false);
  var open = os[0];
  var setOpen = os[1];
  return (<>
    <div className="relative">
      <button onClick={function() { setOpen(!open); }} className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1.5 rounded-full">
        <Globe size={14} />
        {lang === "English" ? "EN" : lang === "हिन्दी" ? "HI" : "MR"}
      </button>
      {open && (
        <div className="absolute right-0 top-10 w-36 bg-white dark:bg-[#1e353d] rounded-2xl shadow-lg border border-emerald-100 dark:border-gray-700 z-50 overflow-hidden">
          {LANGUAGES.map(function(l) {
            return (
              <button key={l} onClick={function() { setLang(l); setOpen(false); }} className={"w-full text-left px-4 py-3 text-sm font-medium transition-colors " + (lang === l ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400" : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50")}>
                {l}
              </button>
            );
          })}
        </div>
      )}
    </div>
  </>);
}

function ProductCard(props) {
  var p = props.p;
  var setPage = props.setPage;
  var setSelected = props.setSelected;
  var addToCart = props.addToCart;
  var lang = props.lang;
  var fs = props.fs;
  var setFs = props.setFs;
  var favs = fs[0];
  var isFav = (favs||[]).indexOf(p.id) >= 0;
  function toggleFav(e) {
    e.stopPropagation();
    if (isFav) { setFs((favs||[]).filter(function(f) { return f !== p.id; })); toast({title:t("removeFav",lang)}); }
    else { setFs((favs||[]).concat([p.id])); toast({title:t("addToFav",lang)}); }
  }
  return (<>
    <div onClick={function() { setSelected(p); setPage("productdetail"); }} className="bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
      <div className="relative">
        <img src={p.image} alt={p.name} className="w-full h-40 object-cover" />
        <button aria-label="Favorite" onClick={toggleFav} className="absolute top-2 right-2 w-8 h-8 bg-white/80 dark:bg-[#1e353d]/80 rounded-full flex items-center justify-center backdrop-blur-sm before:absolute before:content-[''] before:-inset-y-[6px] before:-inset-x-[6px]">
          <Heart size={15} className={isFav ? "fill-red-500 text-red-500" : "text-gray-500"} />
        </button>
        {p.stock < 10 && p.stock > 0 && <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">Only {p.stock} left</div>}
        {p.stock === 0 && <div className="absolute inset-0 bg-black/40 flex items-center justify-center"><span className="text-white font-bold text-sm bg-red-500 px-3 py-1 rounded-full">{t("outOfStock",lang)}</span></div>}
      </div>
      <div className="p-3">
        <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">{p.category}</p>
        <p className="text-sm font-bold text-gray-900 dark:text-white mt-0.5 truncate">{p.name}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">{p.description}</p>
        <div className="flex items-center justify-between mt-2">
          <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">₹{p.priceINR.toLocaleString()}</p>
          <button onClick={function(e) { e.stopPropagation(); addToCart(p); }} className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-emerald-700 transition-colors">
            {t("addToCart",lang)}
          </button>
        </div>
      </div>
    </div>
  </>);
}

function CategoryGrid(props) {
  var categories = props.categories;
  var active = props.active;
  var setActive = props.setActive;
  var lang = props.lang;
  var iconMap = {
    "All":<Layers size={20} />,
    "Mobile Accessories":<Phone size={20} />,
    "Bike Accessories":<Bike size={20} />,
    "Home & Kitchen":<Home size={20} />,
    "Fashion":<Shirt size={20} />,
    "Electronics":<Zap size={20} />
  };
  return (
    <div className="flex overflow-x-auto gap-2 pb-2 -mx-5 px-5 scrollbar-hide">
      {categories.map(function(c) {
        var on = active === c;
        return (<>
          <button key={c} onClick={function() { setActive(c); }} className={"flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all " + (on ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/20" : "bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] text-gray-700 dark:text-gray-300 hover:border-emerald-300")}>
            <span className={on ? "text-white" : "text-emerald-600 dark:text-emerald-400"}>{iconMap[c] || <Layers size={20} />}</span>
            {c}
          </button>
        </>);
      })}
    </div>
  );
}

function HomePage(props) {
  var setPage = props.setPage;
  var data = props.data;
  var setSelected = props.setSelected;
  var addToCart = props.addToCart;
  var lang = props.lang;
  var cf = React.useState("All");
  var activeFilter = cf[0];
  var setActiveFilter = cf[1];
  var qs = React.useState("");
  var query = qs[0];
  var setQuery = qs[1];
  var featured = (data||[]).slice(0, 6);
  var categories = ["All","Mobile Accessories","Bike Accessories","Home & Kitchen","Fashion","Electronics"];
  return (<>
    <div className="min-h-screen">
      <div className="px-5 pt-6 pb-24">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Ventro Mart</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t("tagline",lang)}</p>
          </div>
          <LanguageSelector lang={lang} setLang={props.setLang} />
        </div>
        <div className="relative mb-5">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input value={query} onChange={function(e) { setQuery(e.target.value); }} placeholder={t("search",lang)} className="w-full pl-10 pr-4 py-3 bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all" />
        </div>
        <div className="bg-gradient-to-r from-emerald-600 to-green-500 rounded-2xl p-5 mb-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <p className="text-white/80 text-[11px] font-bold uppercase tracking-widest">{t("specialOffer",lang)}</p>
          <p className="text-white text-xl font-black mt-1">{t("limitedTime",lang)}</p>
          <p className="text-white/90 text-sm mt-1">Up to 40% off on top brands</p>
          <button className="mt-3 bg-white text-emerald-700 px-5 py-2 rounded-full text-xs font-bold hover:scale-105 transition-all">
            {t("shopNow",lang)}
          </button>
        </div>
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-[0.12em]">{t("topCategories",lang)}</p>
            <button onClick={function() { setActiveFilter("All"); setPage("catalog"); }} className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{t("viewAll",lang)}</button>
          </div>
          <CategoryGrid categories={categories} active={activeFilter} setActive={setActiveFilter} lang={lang} />
        </div>
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-[0.12em]">{t("featuredProducts",lang)}</p>
            <button onClick={function() { setPage("catalog"); }} className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{t("viewAll",lang)}</button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {featured.map(function(p, i) {
              return (<>
                <div key={p.id} style={{animationDelay: (i*80)+"ms"}} className="animate-fade-in-up">
                  <ProductCard p={p} setPage={setPage} setSelected={setSelected} addToCart={addToCart} lang={lang} fs={props.fs} setFs={props.setFs} />
                </div>
              </>);
            })}
          </div>
        </div>
      </div>
    </div>
  </>);
}

function CatalogPage(props) {
  var setPage = props.setPage;
  var data = props.data;
  var setSelected = props.setSelected;
  var addToCart = props.addToCart;
  var lang = props.lang;
  var cf = React.useState("All");
  var activeFilter = cf[0];
  var setActiveFilter = cf[1];
  var qs = React.useState("");
  var query = qs[0];
  var setQuery = qs[1];
  var filtered = (data||[]).filter(function(item) {
    var matchCat = activeFilter === "All" || item.category === activeFilter;
    var matchSearch = item.name.toLowerCase().indexOf(query.toLowerCase()) >= 0 || item.description.toLowerCase().indexOf(query.toLowerCase()) >= 0;
    return matchCat && matchSearch;
  });
  var categories = ["All","Mobile Accessories","Bike Accessories","Home & Kitchen","Fashion","Electronics"];
  return (<>
    <div className="min-h-screen">
      <div className="px-5 pt-6 pb-24">
        <h2 className="text-xl font-black text-gray-900 dark:text-white mb-4">{t("catalog",lang)}</h2>
        <div className="relative mb-4">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input value={query} onChange={function(e) { setQuery(e.target.value); }} placeholder={t("search",lang)} className="w-full pl-10 pr-4 py-3 bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all" />
        </div>
        <CategoryGrid categories={categories} active={activeFilter} setActive={setActiveFilter} lang={lang} />
        <div className="mt-4">
          {(filtered||[]).length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-3">🔍</div>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{t("noProducts",lang)}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Try a different search or category</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {filtered.map(function(p, i) {
                return (<>
                  <div key={p.id} style={{animationDelay: (i*80)+"ms"}} className="animate-fade-in-up">
                    <ProductCard p={p} setPage={setPage} setSelected={setSelected} addToCart={addToCart} lang={lang} fs={props.fs} setFs={props.setFs} />
                  </div>
                </>);
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  </>);
}

function ProductDetailPage(props) {
  var product = props.selected;
  var setPage = props.setPage;
  var addToCart = props.addToCart;
  var lang = props.lang;
  var data = props.data;
  if (!product) return <div className="min-h-screen flex items-center justify-center"><p className="text-gray-500">{t("noProducts",lang)}</p></div>;
  var similar = (data||[]).filter(function(p) { return p.category === product.category && p.id !== product.id; }).slice(0, 4);
  return (<>
    <div className="min-h-screen">
      <div className="px-5 pt-6 pb-24">
        <button onClick={function() { setPage("catalog"); }} className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-4">
          <ChevronLeft size={16} /> Back
        </button>
        <div className="bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] rounded-2xl overflow-hidden mb-4">
          <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
        </div>
        <div className="bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] rounded-2xl p-5 mb-4">
          <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">{product.category}</p>
          <h2 className="text-xl font-black text-gray-900 dark:text-white mt-1">{product.name}</h2>
          <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-2">₹{product.priceINR.toLocaleString()}</p>
          <div className="flex items-center gap-1.5 mt-2">
            <Star size={14} className="text-amber-500 fill-amber-500" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{product.rating}</span>
            <span className="text-xs text-gray-500">|</span>
            <span className={"text-xs font-semibold " + (product.stock > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-500")}>{product.stock > 0 ? t("inStock",lang) : t("outOfStock",lang)} ({product.stock})</span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">{product.description}</p>
          <div className="flex gap-3 mt-5">
            <button onClick={function() { addToCart(product); setPage("cartcheckout"); }} className="flex-1 bg-emerald-600 text-white rounded-xl py-3.5 font-semibold shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all text-sm">
              {t("addToCart",lang)}
            </button>
            <button onClick={function() { addToCart(product); setPage("cartcheckout"); }} className="flex-1 bg-green-600 text-white rounded-xl py-3.5 font-semibold shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all text-sm">
              {t("orderNow",lang)}
            </button>
          </div>
        </div>
        {similar.length > 0 && (
          <div>
            <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-[0.12em] mb-3">{t("similarProducts",lang)}</p>
            <div className="grid grid-cols-2 gap-3">
              {similar.map(function(p, i) {
                return (<>
                  <div key={p.id} style={{animationDelay: (i*80)+"ms"}} className="animate-fade-in-up">
                    <ProductCard p={p} setPage={setPage} setSelected={props.setSelected} addToCart={addToCart} lang={lang} fs={props.fs} setFs={props.setFs} />
                  </div>
                </>);
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  </>);
}

function CartCheckoutPage(props) {
  var cart = props.cart;
  var setCart = props.setCart;
  var lang = props.lang;
  var setPage = props.setPage;
  var ns = React.useState("");
  var name = ns[0];
  var setName = ns[1];
  var ps = React.useState("");
  var phone = ps[0];
  var setPhone = ps[1];
  var as = React.useState("");
  var address = as[0];
  var setAddress = as[1];
  var total = ((cart||[]).reduce(function(sum, item) { return sum + (item.priceINR||0) * (item.qty||1); }, 0));
  function removeItem(id) {
    setCart((cart||[]).filter(function(item) { return item.id !== id; }));
    toast({title:t("cancel",lang), description:"Item removed from cart"});
  }
  function updateQty(id, delta) {
    setCart((cart||[]).map(function(item) {
      if (item.id === id) {
        var newQty = Math.max(0, (item.qty||1) + delta);
        return Object.assign({}, item, {qty: newQty});
      }
      return item;
    }).filter(function(item) { return item.qty > 0; }));
  }
  function placeOrder() {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      toast({title:"Error", description:"Please fill all fields"});
      return;
    }
    var order = {
      id: "ORD-" + Date.now(),
      customerName: name,
      phone: phone,
      address: address,
      items: (cart||[]).map(function(i) { return {name:i.name, qty:i.qty||1, price:i.priceINR}; }),
      totalINR: total,
      status: "New",
      date: new Date().toISOString().slice(0,10)
    };
    var existingOrders = ZapplyDB.load("orders", []);
    existingOrders.push(order);
    ZapplyDB.save("orders", existingOrders);
    setCart([]);
    setName("");
    setPhone("");
    setAddress("");
    var waNumber = ZapplyDB.load("whatsappNumber", "");
    if (waNumber) {
      var orderText = "New Order from " + name + "\n";
      (order.items||[]).forEach(function(i) { orderText += i.qty + "x " + i.name + " = ₹" + (i.qty*i.price) + "\n"; });
      orderText += "Total: ₹" + total + "\nAddress: " + address + "\nPhone: " + phone;
      window.open("https://wa.me/" + waNumber + "?text=" + encodeURIComponent(orderText), "_blank");
    }
    toast({title:t("orderReceived",lang)});
    setPage("orderhistory");
  }
  return (<>
    <div className="min-h-screen">
      <div className="px-5 pt-6 pb-24">
        <div className="flex items-center gap-2 mb-4">
          <button onClick={function() { setPage("catalog"); }} className="flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <ChevronLeft size={16} /> Back
          </button>
          <h2 className="text-xl font-black text-gray-900 dark:text-white">{t("yourCart",lang)}</h2>
        </div>
        {(cart||[]).length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">🛒</div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">{t("emptyCart",lang)}</p>
            <button onClick={function() { setPage("catalog"); }} className="mt-4 bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold text-sm">{t("continueShopping",lang)}</button>
          </div>
        ) : (
          <div>
            <div className="space-y-2 mb-5">
              {(cart||[]).map(function(item, i) {
                return (<>
                  <div key={item.id} style={{animationDelay: (i*80)+"ms"}} className="animate-fade-in-up bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] rounded-2xl p-3 flex items-center gap-3 w-full">
                    <img src={item.image} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{item.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">₹{item.priceINR.toLocaleString()} each</p>
                      <div className="flex items-center gap-2 mt-1">
                        <button aria-label="Decrease" onClick={function() { updateQty(item.id, -1); }} className="w-7 h-7 rounded-full bg-gray-100 dark:bg-[#1e353d] flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300 relative before:absolute before:content-[''] before:-inset-y-[8px] before:-inset-x-[8px]"><Minus size={12} /></button>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">{item.qty||1}</span>
                        <button aria-label="Add" onClick={function() { updateQty(item.id, 1); }} className="w-7 h-7 rounded-full bg-gray-100 dark:bg-[#1e353d] flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300 relative before:absolute before:content-[''] before:-inset-y-[8px] before:-inset-x-[8px]"><Plus size={12} /></button>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">₹{((item.priceINR||0) * (item.qty||1)).toLocaleString()}</p>
                      <button aria-label="Delete" onClick={function() { removeItem(item.id); }} className="text-red-400 text-xs mt-1"><Trash size={14} /></button>
                    </div>
                  </div>
                </>);
              })}
            </div>
            <div className="bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] rounded-2xl p-5 mb-5">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-bold text-gray-900 dark:text-white">{t("subtotal",lang)}</p>
                <p className="text-xl font-black text-emerald-600 dark:text-emerald-400">₹{total.toLocaleString()}</p>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider block mb-1">{t("name",lang)}</label>
                  <input value={name} onChange={function(e) { setName(e.target.value); }} placeholder={t("namePlaceholder",lang)} className="w-full px-4 py-3 bg-gray-50 dark:bg-[#1e353d] border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all" />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider block mb-1">{t("phone",lang)}</label>
                  <input value={phone} onChange={function(e) { setPhone(e.target.value); }} placeholder={t("phonePlaceholder",lang)} type="tel" className="w-full px-4 py-3 bg-gray-50 dark:bg-[#1e353d] border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all" />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider block mb-1">{t("address",lang)}</label>
                  <textarea value={address} onChange={function(e) { setAddress(e.target.value); }} rows={2} placeholder={t("addressPlaceholder",lang)} className="w-full px-4 py-3 bg-gray-50 dark:bg-[#1e353d] border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all resize-none" />
                </div>
              </div>
            </div>
            <button onClick={placeOrder} className="w-full bg-emerald-600 text-white rounded-xl py-4 font-bold text-base shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all">
              {t("placeOrder",lang)} — ₹{total.toLocaleString()}
            </button>
            <button onClick={function() { setPage("catalog"); }} className="w-full mt-3 bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] text-emerald-600 dark:text-emerald-400 rounded-xl py-3.5 font-semibold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all">
              {t("continueShopping",lang)}
            </button>
          </div>
        )}
      </div>
    </div>
  </>);
}

function OrderHistoryPage(props) {
  var lang = props.lang;
  var setPage = props.setPage;
  var os = React.useState([]);
  var orders = os[0];
  var setOrders = os[1];
  React.useEffect(function() {
    setOrders(ZapplyDB.load("orders", []));
  }, []);
  function cancelOrder(id) {
    var updated = (orders||[]).map(function(o) {
      if (o.id === id && o.status === "New") { return Object.assign({}, o, {status: "Cancelled"}); }
      return o;
    });
    ZapplyDB.save("orders", updated);
    setOrders(updated);
    toast({title:t("cancelOrder",lang)});
  }
  return (<>
    <div className="min-h-screen">
      <div className="px-5 pt-6 pb-24">
        <h2 className="text-xl font-black text-gray-900 dark:text-white mb-4">{t("myOrders",lang)}</h2>
        {(orders||[]).length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">📦</div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">{t("noOrders",lang)}</p>
            <button onClick={function() { setPage("catalog"); }} className="mt-4 bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold text-sm">{t("continueShopping",lang)}</button>
          </div>
        ) : (
          <div className="space-y-3">
            {(orders||[]).slice().reverse().map(function(order, i) {
              var statusColors = {New:"bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",Confirmed:"bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",Completed:"bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",Cancelled:"bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"};
              return (<>
                <div key={order.id} style={{animationDelay: (i*80)+"ms"}} className="animate-fade-in-up bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{t("orderDate",lang)}: {order.date}</p>
                    <span className={"text-xs font-bold px-2 py-0.5 rounded-full " + (statusColors[order.status] || "bg-gray-100 text-gray-600")}>{order.status}</span>
                  </div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{order.customerName}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{order.phone}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{order.address}</p>
                  <div className="mt-2">
                    {(order.items||[]).map(function(item, j) {
                      return <p key={j} className="text-xs text-gray-600 dark:text-gray-400">{item.qty}x {item.name} — ₹{(item.qty*item.price).toLocaleString()}</p>;
                    })}
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-emerald-100 dark:border-[#1e353d]">
                    <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{t("total",lang)}: ₹{order.totalINR.toLocaleString()}</p>
                    {order.status === "New" && <button onClick={function() { cancelOrder(order.id); }} className="text-red-500 text-xs font-semibold border border-red-200 dark:border-red-800 px-3 py-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20">{t("cancelOrder",lang)}</button>}
                  </div>
                </div>
              </>);
            })}
          </div>
        )}
      </div>
    </div>
  </>);
}

function BottomNav(props) {
  var page = props.page;
  var setPage = props.setPage;
  var lang = props.lang;
  var tabs = [
    {id: "home", label: t("home", lang), icon: <Home size={20} />},
    {id: "catalog", label: t("categories", lang) || "Categories", icon: <Layers size={20} />},
    {id: "cartcheckout", label: t("cart", lang), icon: <ShoppingCart size={20} />},
    {id: "orderhistory", label: t("orders", lang), icon: <Package size={20} />},
    {id: "admin", label: t("profile", lang) || "Profile", icon: <User size={20} />}
  ];
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-[#11252e] border-t border-emerald-100 dark:border-[#1e353d] py-2 px-4 flex justify-around items-center z-40 shadow-lg">
      {tabs.map(function(tab) {
        var active = page === tab.id;
        return (<>
          <button
            key={tab.id}
            onClick={function() { setPage(tab.id); }}
            className={"flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all " + (active ? "text-emerald-600 dark:text-emerald-400 font-bold" : "text-gray-500 dark:text-gray-400 font-medium hover:text-emerald-600")}
          >
            <span>{tab.icon}</span>
            <span className="text-xs tracking-tight">{tab.label}</span>
          </button>
        </>);
      })}
    </div>
  );
}

function AdminDashboardPage(props) {
  var lang = props.lang;
  var data = props.data;
  var setData = props.setData;
  var os = React.useState([]);
  var orders = os[0];
  var setOrders = os[1];
  var ws = React.useState("");
  var waNum = ws[0];
  var setWaNum = ws[1];
  React.useEffect(function() {
    setOrders(ZapplyDB.load("orders", []));
    setWaNum(ZapplyDB.load("whatsappNumber", ""));
  }, []);
  function saveWa() {
    ZapplyDB.save("whatsappNumber", waNum);
    toast({title:t("saveNumber",lang)});
  }
  function updateOrderStatus(id, newStatus) {
    var updated = (orders||[]).map(function(o) {
      if (o.id === id) { return Object.assign({}, o, {status: newStatus}); }
      return o;
    });
    ZapplyDB.save("orders", updated);
    setOrders(updated);
    toast({title:t("updateStatus",lang)});
  }
  var at = React.useState("products");
  var activeTab = at[0];
  var setActiveTab = at[1];
  var ns = React.useState("");
  var newName = ns[0];
  var setNewName = ns[1];
  var nc = React.useState("Mobile Accessories");
  var newCat = nc[0];
  var setNewCat = nc[1];
  var np = React.useState("");
  var newPrice = np[0];
  var setNewPrice = np[1];
  var nd = React.useState("");
  var newDesc = nd[0];
  var setNewDesc = nd[1];
  var nst = React.useState("");
  var newStock = nst[0];
  var setNewStock = nst[1];
  var es = React.useState(null);
  var editing = es[0];
  var setEditing = es[1];
  function addOrEditProduct() {
    if (!newName.trim() || !newPrice) { toast({title:"Error", description:"Fill all fields"}); return; }
    if (editing) {
      var updated = (data||[]).map(function(p) {
        if (p.id === editing.id) {
          return Object.assign({}, p, {name:newName, category:newCat, priceINR:parseInt(newPrice), description:newDesc, stock:parseInt(newStock||0)});
        }
        return p;
      });
      setData(updated);
      ZapplyDB.save("products", updated);
      toast({title:t("editProduct",lang)});
    } else {
      var newProd = {id:"p"+Date.now(), name:newName, category:newCat, priceINR:parseInt(newPrice), image:generateImageUrl(newName + " product",400,300), description:newDesc, stock:parseInt(newStock||0), rating:4.0};
      var nextData = (data||[]).concat([newProd]);
      setData(nextData);
      ZapplyDB.save("products", nextData);
      toast({title:t("addProduct",lang)});
    }
    setNewName(""); setNewPrice(""); setNewDesc(""); setNewStock(""); setEditing(null);
  }
  function deleteProduct(id) {
    if (!confirm(t("confirmDelete",lang))) return;
    var nextData = (data||[]).filter(function(p) { return p.id !== id; });
    setData(nextData);
    ZapplyDB.save("products", nextData);
    toast({title:t("deleteProduct",lang)});
  }
  function deleteProduct(id) {
    if (!confirm(t("confirmDelete",lang))) return;
    setData((data||[]).filter(function(p) { return p.id !== id; }));
    toast({title:t("deleteProduct",lang)});
  }
  function editProduct(p) {
    setEditing(p);
    setNewName(p.name);
    setNewCat(p.category);
    setNewPrice(String(p.priceINR));
    setNewDesc(p.description);
    setNewStock(String(p.stock));
  }
  var tabs = ["products","orders","settings"];
  return (<>
    <div className="min-h-screen">
      <div className="px-5 pt-6 pb-24">
        <h2 className="text-xl font-black text-gray-900 dark:text-white mb-4">{t("adminDashboard",lang)}</h2>
        <div className="flex gap-2 mb-5">
          {tabs.map(function(tKey) {
            var on = activeTab === tKey;
            return (
              <button key={tKey} onClick={function() { setActiveTab(tKey); }} className={"px-4 py-2 rounded-full text-xs font-semibold transition-all " + (on ? "bg-emerald-600 text-white" : "bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] text-gray-700 dark:text-gray-300")}>
                {tKey === "products" ? t("manageProducts",lang) : tKey === "orders" ? t("manageOrders",lang) : t("settings",lang)}
              </button>
            );
          })}
        </div>
        {activeTab === "products" && (
          <div>
            <div className="bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] rounded-2xl p-4 mb-4">
              <p className="text-sm font-bold text-gray-900 dark:text-white mb-3">{editing ? t("editProduct",lang) : t("addProduct",lang)}</p>
              <div className="space-y-2">
                <input value={newName} onChange={function(e) { setNewName(e.target.value); }} placeholder={t("name",lang)} className="w-full px-3 py-2.5 bg-gray-50 dark:bg-[#1e353d] border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500/30" />
                <select value={newCat} onChange={function(e) { setNewCat(e.target.value); }} className="w-full px-3 py-2.5 bg-gray-50 dark:bg-[#1e353d] border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500/30">
                  {CATEGORIES.filter(function(c) { return c !== "All"; }).map(function(c) { return <option key={c} value={c}>{c}</option>; })}
                </select>
                <div className="flex gap-2">
                  <input value={newPrice} onChange={function(e) { setNewPrice(e.target.value); }} placeholder={t("price",lang)} type="number" className="flex-1 px-3 py-2.5 bg-gray-50 dark:bg-[#1e353d] border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500/30" />
                  <input value={newStock} onChange={function(e) { setNewStock(e.target.value); }} placeholder={t("stock",lang)} type="number" className="flex-1 px-3 py-2.5 bg-gray-50 dark:bg-[#1e353d] border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500/30" />
                </div>
                <textarea value={newDesc} onChange={function(e) { setNewDesc(e.target.value); }} rows={2} placeholder={t("description",lang)} className="w-full px-3 py-2.5 bg-gray-50 dark:bg-[#1e353d] border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500/30 resize-none" />
                <div className="flex gap-2">
                  <button onClick={addOrEditProduct} className="flex-1 bg-emerald-600 text-white py-2.5 rounded-xl text-xs font-semibold">{t("saveProduct",lang)}</button>
                  {editing && <button onClick={function() { setEditing(null); setNewName(""); setNewPrice(""); setNewDesc(""); setNewStock(""); }} className="px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl text-xs font-semibold text-gray-600 dark:text-gray-400">{t("cancel",lang)}</button>}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              {(data||[]).map(function(p) {
                return (<>
                  <div key={p.id} className="bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] rounded-2xl p-3 flex items-center gap-3 w-full">
                    <img src={p.image} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{p.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{t("stock",lang)}: {p.stock} | ₹{p.priceINR}</p>
                    </div>
                    <button aria-label="Edit" onClick={function() { editProduct(p); }} className="text-emerald-600 dark:text-emerald-400 text-xs font-semibold shrink-0"><Edit size={15} /></button>
                    <button aria-label="Delete" onClick={function() { deleteProduct(p.id); }} className="text-red-500 text-xs shrink-0"><Trash size={15} /></button>
                  </div>
                </>);
              })}
            </div>
          </div>
        )}
        {activeTab === "orders" && (
          <div className="space-y-3">
            {(orders||[]).length === 0 ? (
              <div className="text-center py-10"><p className="text-sm text-gray-500">{t("noOrders",lang)}</p></div>
            ) : (
              (orders||[]).slice().reverse().map(function(order) {
                return (<>
                  <div key={order.id} className="bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">{order.date}</p>
                      <span className={"text-xs font-bold px-2 py-0.5 rounded-full " + (order.status === "New" ? "bg-blue-100 text-blue-700" : order.status === "Confirmed" ? "bg-emerald-100 text-emerald-700" : order.status === "Completed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700")}>{order.status}</span>
                    </div>
                    <p className="text-sm font-bold text-gray-900">{order.customerName}</p>
                    <p className="text-xs text-gray-500">{order.phone} | {order.address}</p>
                    <p className="text-xs text-gray-600 mt-1">{(order.items||[]).map(function(i) { return i.qty+"x "+i.name; }).join(", ")}</p>
                    <p className="text-sm font-bold text-emerald-600 mt-1">₹{order.totalINR.toLocaleString()}</p>
                    {order.status !== "Cancelled" && order.status !== "Completed" && (
                      <div className="flex gap-2 mt-2">
                        {order.status === "New" && <button onClick={function() { updateOrderStatus(order.id, "Confirmed"); }} className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold">{t("statusConfirmed",lang)}</button>}
                        {order.status === "Confirmed" && <button onClick={function() { updateOrderStatus(order.id, "Completed"); }} className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold">{t("statusCompleted",lang)}</button>}
                        {order.status !== "Cancelled" && <button onClick={function() { updateOrderStatus(order.id, "Cancelled"); }} className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold">{t("statusCancelled",lang)}</button>}
                      </div>
                    )}
                  </div>
                </>);
              })
            )}
          </div>
        )}
        {activeTab === "settings" && (
          <div className="bg-white dark:bg-[#11252e] border border-emerald-100 dark:border-[#1e353d] rounded-2xl p-5">
            <p className="text-sm font-bold text-gray-900 dark:text-white mb-3">{t("whatsappNumber",lang)}</p>
            <div className="flex gap-2">
              <input value={waNum} onChange={function(e) { setWaNum(e.target.value); }} placeholder="e.g. 9198xxxxxxxx" className="flex-1 px-3 py-2.5 bg-gray-50 dark:bg-[#1e353d] border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500/30" />
              <button onClick={saveWa} className="bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-xs font-semibold">{t("saveNumber",lang)}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  </>);
}
function App(){
  var ss = React.useState(true);
  var splash = ss[0];
  var setSplash = ss[1];
  var ps = React.useState("home");
  var page = ps[0];
  var setPage = ps[1];
  var ls = React.useState("English");
  var lang = ls[0];
  var setLang = ls[1];
  var ds = useZapplyDB("products", SEED_PRODUCTS);
  var products = ds[0];
  var setProducts = ds[1];
  var cs = React.useState([]);
  var cart = cs[0];
  var setCart = cs[1];
  var ss2 = React.useState(null);
  var selected = ss2[0];
  var setSelected = ss2[1];
  var fs = React.useState([]);
  var favs = fs[0];
  var setFavs = fs[1];
  function addToCart(p) {
    setCart(function(prev) {
      var existing = prev.find(function(item) { return item.id === p.id; });
      if (existing) {
        return prev.map(function(item) {
          if (item.id === p.id) { return Object.assign({}, item, {qty: (item.qty||1) + 1}); }
          return item;
        });
      }
      return prev.concat([Object.assign({}, p, {qty: 1})]);
    });
    toast({title: t("addToCart", lang), description: p.name});
  }
  if (splash) {
    return React.createElement(SplashScreen, {onFinish: function() { setSplash(false); }});
  }
  var pageProps = {data: products, setData: setProducts, cart: cart, setCart: setCart, setPage: setPage, setSelected: setSelected, selected: selected, addToCart: addToCart, lang: lang, setLang: setLang, fs: [favs, setFavs]};
  var pageComponent;
  if (page === "home") pageComponent = React.createElement(HomePage, pageProps);
  else if (page === "catalog") pageComponent = React.createElement(CatalogPage, pageProps);
  else if (page === "productdetail") pageComponent = React.createElement(ProductDetailPage, pageProps);
  else if (page === "cartcheckout") pageComponent = React.createElement(CartCheckoutPage, pageProps);
  else if (page === "orderhistory") pageComponent = React.createElement(OrderHistoryPage, pageProps);
  else if (page === "admin") pageComponent = React.createElement(AdminDashboardPage, pageProps);
  else pageComponent = React.createElement(HomePage, pageProps);
  return React.createElement("div", {className: "min-h-screen bg-gray-50 dark:bg-[#0a1a20] text-gray-900 dark:text-white font-sans antialiased"},
    pageComponent,
    React.createElement(BottomNav, {page: page, setPage: setPage, lang: lang})
  );
}

export default App;
