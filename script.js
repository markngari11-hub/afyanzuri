const catalog = [
  ["Medical Equipment","Digital Blood Pressure Machine",6500,"warm","bottle","Popular"],["Medical Equipment","Aneroid Sphygmomanometer",3200,"warm","bottle",""],["Medical Equipment","Stethoscope",2800,"blue","bottle","Essential"],["Medical Equipment","Adult Weighing Scale",9500,"warm","box",""],["Medical Equipment","Paediatric Weighing Scale",7500,"pink","jar",""],["Medical Equipment","Digital Thermometer",900,"pink","bottle",""],["Medical Equipment","Infrared Thermometer",4200,"pink","bottle","New"],["Medical Equipment","Pulse Oximeter",3500,"blue","bottle","Popular"],["Medical Equipment","Glucometer",2200,"blue","box",""],["Medical Equipment","Glucometer Test Strips",1800,"blue","box",""],["Medical Equipment","Glucometer Lancets",550,"pink","box",""],["Medical Equipment","Nebulizer Machine",6800,"blue","box",""],["Medical Equipment","Suction Machine",18500,"blue","bottle",""],["Medical Equipment","Oxygen Concentrator",48000,"warm","box","Level 3"],["Medical Equipment","Portable Patient Monitor",85000,"blue","box",""],["Medical Equipment","ECG Machine",115000,"blue","box","Level 3"],["Medical Equipment","Fetal Doppler",14500,"pink","bottle",""],["Medical Equipment","Ultrasound Machine",350000,"blue","box","Hospital"],
  ["Medical Consumables","Latex Examination Gloves",2200,"","box","Box"],["Medical Consumables","Nitrile Examination Gloves",2800,"blue","box","Box"],["Medical Consumables","Sterile Surgical Gloves",1400,"","box",""],["Medical Consumables","Disposable Face Masks",1600,"blue","box",""],["Medical Consumables","N95 Respirator",180,"blue","bottle",""],["Medical Consumables","Disposable Apron",90,"","bottle",""],["Medical Consumables","Surgical Gown",650,"warm","box",""],["Medical Consumables","Cotton Wool Roll",480,"warm","jar",""],["Medical Consumables","Gauze Swabs",350,"warm","box",""],["Medical Consumables","Crepe Bandage",220,"pink","bottle",""],["Medical Consumables","Adhesive Plaster Roll",420,"pink","bottle",""],["Medical Consumables","Micropore Tape",280,"pink","bottle",""],["Medical Consumables","Sterile Dressing Pack",850,"warm","box","Sterile"],["Medical Consumables","Wound Dressing Pads",650,"warm","box",""],["Medical Consumables","Disposable Underpads",900,"blue","box",""],["Medical Consumables","Urine Specimen Container",40,"","jar",""],["Medical Consumables","Disposable Syringe 5 ml",35,"","bottle",""],["Medical Consumables","Disposable Syringe 10 ml",45,"","bottle",""],["Medical Consumables","Hypodermic Needle",25,"blue","bottle",""],["Medical Consumables","IV Cannula",180,"blue","bottle",""],["Medical Consumables","IV Giving Set",150,"blue","box",""],["Medical Consumables","Urinary Catheter",420,"pink","bottle",""],["Medical Consumables","Foley Catheter",650,"pink","bottle",""],["Medical Consumables","Urine Drainage Bag",380,"blue","box",""],["Medical Consumables","Nasogastric Tube",280,"pink","bottle",""],["Medical Consumables","Oxygen Nasal Cannula",220,"blue","bottle",""],["Medical Consumables","Oxygen Mask",350,"blue","bottle",""],["Medical Consumables","Nebulizer Mask",480,"blue","bottle",""],["Medical Consumables","Lubricating Jelly",280,"warm","jar","Non-medicated"],
  ["Minor Procedure","Dressing Trolley",28000,"blue","box",""],["Minor Procedure","Instrument Trolley",24500,"blue","box",""],["Minor Procedure","Autoclave",95000,"blue","box","Sterilization"],["Minor Procedure","Minor Surgery Instrument Set",18500,"warm","box",""],["Minor Procedure","Needle Holder",2200,"warm","bottle",""],["Minor Procedure","Artery Forceps",950,"warm","bottle",""],["Minor Procedure","Surgical Scissors",1250,"warm","bottle",""],["Minor Procedure","Mayo Scissors",1450,"warm","bottle",""],["Minor Procedure","Surgical Blade Handle",780,"warm","bottle",""],["Minor Procedure","Surgical Retractor",2800,"warm","bottle",""],["Minor Procedure","Stitch Removal Set",650,"warm","box",""],["Minor Procedure","Examination Couch",32000,"blue","box",""],
  ["Lab & Diagnostics","Microscope",58000,"blue","box","Laboratory"],["Lab & Diagnostics","Centrifuge Machine",48000,"blue","box",""],["Lab & Diagnostics","Haemoglobinometer",8500,"pink","bottle",""],["Lab & Diagnostics","Laboratory Refrigerator",68000,"blue","box",""],["Lab & Diagnostics","Laboratory Weighing Balance",22000,"warm","box",""],["Lab & Diagnostics","Micropipette",8500,"blue","bottle",""],["Lab & Diagnostics","Pipette Tips",1500,"blue","box",""],["Lab & Diagnostics","Glass Slides",650,"blue","box",""],["Lab & Diagnostics","EDTA Blood Collection Tube",120,"pink","bottle",""],["Lab & Diagnostics","Plain Blood Collection Tube",100,"pink","bottle",""],["Lab & Diagnostics","Urinalysis Strips",2400,"blue","box",""],["Lab & Diagnostics","Pregnancy Test Kit",950,"pink","box",""],["Lab & Diagnostics","Malaria Rapid Diagnostic Kit",1100,"warm","box",""],["Lab & Diagnostics","HIV Rapid Test Kit",1250,"pink","box",""],["Lab & Diagnostics","Sharps Container",650,"warm","jar","Safety"],["Lab & Diagnostics","Biohazard Waste Bags",1800,"warm","box",""],
  ["Orthopaedic","Plaster of Paris Bandage",850,"warm","bottle",""],["Orthopaedic","Fibreglass Casting Roll",2800,"blue","bottle",""],["Orthopaedic","Arm Sling",650,"pink","box",""],["Orthopaedic","Soft Cervical Collar",950,"pink","jar",""],["Orthopaedic","Hard Cervical Collar",1800,"pink","jar",""],["Orthopaedic","Knee Brace",2200,"blue","box",""],["Orthopaedic","Ankle Brace",1800,"blue","box",""],["Orthopaedic","Walking Stick",1800,"warm","bottle",""],["Orthopaedic","Axillary Crutches",3500,"warm","bottle",""],["Orthopaedic","Elbow Crutches",4200,"warm","bottle",""],["Orthopaedic","Walking Frame",6800,"warm","box",""],["Orthopaedic","Wheelchair",24000,"blue","box","Mobility"],["Orthopaedic","Commode Chair",8500,"blue","box",""],["Orthopaedic","Thomas Splint",9500,"warm","bottle",""],["Orthopaedic","Fracture Board",14500,"warm","box",""],
  ["Hospital Furniture","Manual Hospital Bed",42000,"blue","box","Hospital"],["Hospital Furniture","Adjustable Hospital Bed",78000,"blue","box",""],["Hospital Furniture","Paediatric Hospital Bed",48000,"pink","box",""],["Hospital Furniture","Labour Bed",95000,"pink","box","Maternity"],["Hospital Furniture","Delivery Bed",120000,"pink","box","Maternity"],["Hospital Furniture","Examination Couch",32000,"blue","box",""],["Hospital Furniture","Gynaecological Examination Couch",58000,"pink","box",""],["Hospital Furniture","Operating Table",240000,"blue","box","Theatre"],["Hospital Furniture","Bedside Locker",12500,"warm","box",""],["Hospital Furniture","Overbed Table",8500,"warm","box",""],["Hospital Furniture","IV Stand",4200,"blue","bottle",""],["Hospital Furniture","Bedside Screen",9500,"warm","box","Privacy"],["Hospital Furniture","Waiting Room Chair",6500,"warm","box",""],["Hospital Furniture","Office Desk",18000,"warm","box",""],["Hospital Furniture","Lockable Records Cabinet",22000,"warm","box",""],
  ["Maternity & Paediatric","Baby Resuscitation Bag",9500,"pink","box","Neonatal"],["Maternity & Paediatric","Neonatal Resuscitation Mask",850,"pink","jar",""],["Maternity & Paediatric","Radiant Warmer",180000,"pink","box","Neonatal"],["Maternity & Paediatric","Infant Incubator",280000,"pink","box","Neonatal"],["Maternity & Paediatric","Infant Weighing Scale",6500,"pink","box",""],["Maternity & Paediatric","Infant Length Board",4800,"pink","box",""],["Maternity & Paediatric","Paediatric Nebulizer Mask",550,"pink","bottle",""],["Maternity & Paediatric","Breast Pump",4200,"pink","bottle",""],["Maternity & Paediatric","Vaginal Speculum",950,"pink","bottle",""],["Maternity & Paediatric","Umbilical Cord Clamp",120,"pink","bottle",""],["Maternity & Paediatric","Baby Bassinet",18000,"pink","box",""],["Maternity & Paediatric","Paediatric Wheelchair",28000,"pink","box",""],
  ["Emergency & Theatre","Ambu Bag Adult",5500,"blue","bottle","Resuscitation"],["Emergency & Theatre","Ambu Bag Paediatric",4800,"pink","bottle","Resuscitation"],["Emergency & Theatre","Defibrillator",220000,"blue","box","Emergency"],["Emergency & Theatre","Anaesthesia Machine",950000,"blue","box","Theatre"],["Emergency & Theatre","Laryngoscope Set",38000,"blue","box",""],["Emergency & Theatre","Endotracheal Tube",650,"blue","bottle",""],["Emergency & Theatre","Yankauer Suction Tip",850,"blue","bottle",""],["Emergency & Theatre","Emergency Crash Cart",85000,"blue","box","Emergency"],["Emergency & Theatre","Operating Theatre Light",180000,"blue","box","Theatre"],["Emergency & Theatre","Electrosurgical Unit",280000,"blue","box","Theatre"],["Emergency & Theatre","Surgical Drape",450,"blue","box",""],["Emergency & Theatre","Patient Warming Blanket",8500,"warm","bottle",""],
  ["IPC & Cleaning","Foot-operated Waste Bin",4800,"blue","box","IPC"],["IPC & Cleaning","Sharps Safety Box",650,"warm","jar","Safety"],["IPC & Cleaning","Biohazard Waste Bag",1800,"warm","box",""],["IPC & Cleaning","Handwashing Station",9500,"blue","box",""],["IPC & Cleaning","Elbow-operated Tap",3500,"blue","bottle",""],["IPC & Cleaning","Soap Dispenser",850,"blue","bottle",""],["IPC & Cleaning","Heavy-duty Cleaning Gloves",1200,"warm","box",""],["IPC & Cleaning","Cleaning Bucket",1800,"blue","bottle",""],["IPC & Cleaning","Mop",950,"blue","bottle",""],["IPC & Cleaning","Cleaning Trolley",22000,"blue","box",""],["IPC & Cleaning","Spill Management Kit",6500,"warm","box",""],["IPC & Cleaning","Sterile Storage Cabinet",38000,"blue","box",""],
  ["Dental","Dental Examination Chair",280000,"blue","box","Dental"],["Dental","Dental Operating Light",85000,"blue","box",""],["Dental","Dental Suction Machine",120000,"blue","box",""],["Dental","Dental Handpiece",18500,"warm","bottle",""],["Dental","Dental Mirror",650,"warm","bottle",""],["Dental","Dental Probe",650,"warm","bottle",""],["Dental","Dental Extraction Forceps",2800,"warm","bottle",""],["Dental","Dental Elevator",2200,"warm","bottle",""],["Dental","Dental Tray",1800,"blue","box",""],["Dental","Cotton Rolls",450,"warm","box",""],["Dental","Disposable Saliva Ejector",1400,"blue","box",""],
  ["ENT & Eye","Otoscope",6500,"warm","bottle","ENT"],["ENT & Eye","Ophthalmoscope",8500,"warm","bottle","Eye"],["ENT & Eye","Snellen Chart",1800,"warm","box","Eye"],["ENT & Eye","Ishihara Colour Vision Chart",3200,"warm","box","Eye"],["ENT & Eye","Tuning Fork",950,"warm","bottle","ENT"],["ENT & Eye","Nasal Speculum",850,"warm","bottle","ENT"],["ENT & Eye","Tongue Depressor",350,"warm","bottle","ENT"],["ENT & Eye","Laryngeal Mirror",650,"warm","bottle","ENT"],["ENT & Eye","Trial Lens Set",9500,"warm","box","Eye"],["ENT & Eye","Eye Occluder",450,"pink","bottle","Eye"],
  ["Office & Records","Desktop Computer",65000,"blue","box","ICT"],["Office & Records","Laptop Computer",85000,"blue","box","ICT"],["Office & Records","Printer",28000,"blue","box","ICT"],["Office & Records","Barcode Scanner",18000,"blue","bottle","ICT"],["Office & Records","UPS Unit",22000,"blue","box","ICT"],["Office & Records","Filing Cabinet",14500,"warm","box",""],["Office & Records","Lockable Records Cabinet",22000,"warm","box",""],["Office & Records","Patient Register",750,"warm","box",""],["Office & Records","Patient Card",25,"warm","box",""],["Office & Records","Notice Board",6500,"warm","box",""],
  ["Support Equipment","Hospital Generator",350000,"blue","box","Power"],["Support Equipment","Solar Backup System",280000,"warm","box","Power"],["Support Equipment","Water Storage Tank",45000,"blue","box","Water"],["Support Equipment","Water Filtration System",68000,"blue","box","Water"],["Support Equipment","Medical Refrigerator",95000,"blue","box","Cold chain"],["Support Equipment","Fire Extinguisher",6500,"warm","bottle","Safety"],["Support Equipment","Fire Blanket",3200,"warm","box","Safety"],["Support Equipment","Emergency Torch",2200,"blue","bottle","Safety"],["Support Equipment","CCTV System",85000,"blue","box","Security"],["Support Equipment","Wheelchair Ramp",55000,"warm","box","Access"],["Support Equipment","Patient Hoist",65000,"blue","box","Mobility"],["Support Equipment","Patient Transfer Board",8500,"warm","box","Mobility"]
];

const products = catalog.map(([category, name, price, color, art, badge], index) => ({
  id: index + 1, name, category, price, color, art, badge
}));

const cart = new Map();
let activeCategory = "All";

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const drawerCount = document.getElementById("drawerCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");
const whatsappPhone = "254796384362";

function whatsappUrl(message) {
  return `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
}

const formatPrice = (value) =>
  new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES", maximumFractionDigits: 0 }).format(value).replace("Ksh", "KSh");

function productIllustration(product) {
  const name = product.name.toLowerCase();
  let shape;

  if (/trolley|cart/.test(name)) {
    shape = `
      <path d="M75 48h88l-9 13H82zM83 112h78l-8 13H88z" fill="#d2dfd3" stroke="#315f4d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M90 62v49m62-49v49M95 125l-8 43m55-43 9 43M83 168h-7m81 0h8" fill="none" stroke="#315f4d" stroke-width="5" stroke-linecap="round"/>
      <circle cx="82" cy="176" r="8" fill="#315f4d"/><circle cx="159" cy="176" r="8" fill="#315f4d"/>
      <path d="M163 48h17l8 24" fill="none" stroke="#315f4d" stroke-width="5" stroke-linecap="round"/>
    `;
  } else if (/bed|couch|stretcher|cot|table|board/.test(name)) {
    shape = `
      <path d="M49 103h137v33H49z" rx="8" fill="#c7d8cb" stroke="#315f4d" stroke-width="4"/>
      <path d="M59 96h47v12H59zM111 90h65v14h-65z" fill="#fff" stroke="#315f4d" stroke-width="3"/>
      <path d="M60 136v34m114-34v34M50 170h20m94 0h20" fill="none" stroke="#315f4d" stroke-width="5" stroke-linecap="round"/>
      <path d="M48 99V79h11v24m125-25v24" fill="none" stroke="#315f4d" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (/wheelchair|crutch|walking stick|walking frame|rollator|mobility|hoist/.test(name)) {
    shape = `
      <circle cx="94" cy="144" r="42" fill="none" stroke="#315f4d" stroke-width="6"/>
      <circle cx="164" cy="165" r="13" fill="#315f4d"/>
      <path d="M95 99h44l27 66H98l-23-44h58m-22-22 22-20m-54 57-15 33m59-56 26 32" fill="none" stroke="#315f4d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M135 82h27m-9 0v19" stroke="#315f4d" stroke-width="5" stroke-linecap="round"/>
    `;
  } else if (/scale|balance/.test(name)) {
    shape = `
      <path d="M75 75h90l15 94H60z" fill="#d8e4da" stroke="#315f4d" stroke-width="4" stroke-linejoin="round"/>
      <rect x="91" y="91" width="58" height="29" rx="5" fill="#fff" stroke="#315f4d" stroke-width="3"/>
      <path d="M106 105h28m-42 45h56" stroke="#315f4d" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (/chair|stool|cabinet|locker|desk|bench|shelf|stand|stool/.test(name)) {
    shape = `
      <path d="M83 77h75v27H83zM92 104v65m57-65v65m-57-37h57m-44 37h-12m56 0h12" fill="#d5e0d6" stroke="#315f4d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M91 125h-18v-35m78 35h18v-35" fill="none" stroke="#315f4d" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (/monitor|ecg|glucometer|thermometer|oximeter|doppler|machine|microscope|otoscope|scope|defibrillator|computer|printer|nebulizer/.test(name)) {
    shape = `
      <rect x="66" y="65" width="108" height="82" rx="10" fill="#d6e2d9" stroke="#315f4d" stroke-width="4"/>
      <rect x="79" y="78" width="82" height="49" rx="5" fill="#fff" stroke="#315f4d" stroke-width="3"/>
      <path d="M87 106h13l8-13 12 23 10-17 8 7h15M103 148v18m34-18v18m-45 0h57" fill="none" stroke="#315f4d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="91" cy="137" r="3" fill="#315f4d"/><circle cx="105" cy="137" r="3" fill="#315f4d"/>
    `;
  } else if (/glove|mask|gown|bandage|gauze|cotton|syringe|needle|tube|cannula|catheter|dressing|swab|supply|bag|tape|wipes|apron|cap|pad|roll|container|kit|test|strip/.test(name)) {
    shape = `
      <path d="M78 77h84l9 93H69z" fill="#f3f1e7" stroke="#315f4d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M78 77h84v20H78z" fill="#c7d8cb" stroke="#315f4d" stroke-width="4"/>
      <rect x="84" y="112" width="72" height="38" rx="4" fill="#fff" stroke="#315f4d" stroke-width="2"/>
      <path d="M96 124h48m-48 12h33" stroke="#88a78e" stroke-width="4" stroke-linecap="round"/>
    `;
  } else {
    shape = `
      <path d="m75 87 48-26 49 26-49 27z" fill="#e1e9df" stroke="#315f4d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M75 87v69l48 27v-69zm97 0v69l-49 27v-69z" fill="#cbdacd" stroke="#315f4d" stroke-width="4" stroke-linejoin="round"/>
      <path d="M88 103v38m24-26v38m48-50v38" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    `;
  }

  const safeName = product.name.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return `<svg class="product-illustration" viewBox="0 0 240 230" role="img" aria-label="${safeName}">
    <path d="M23 189c29-14 56-8 85-2s63 12 109-1" fill="none" stroke="#d7e1d6" stroke-width="2"/>
    ${shape}
    <text x="120" y="211" text-anchor="middle" fill="#315f4d" font-family="Arial,sans-serif" font-size="10" font-weight="700">${safeName}</text>
  </svg>`;
}

function renderProducts() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const inCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesQuery = !query || `${product.name} ${product.category}`.toLowerCase().includes(query);
    return inCategory && matchesQuery;
  });

  if (!filtered.length) {
    productGrid.innerHTML = '<p class="empty-products">No products found. Try another search or category.</p>';
    return;
  }

  productGrid.innerHTML = filtered.map((product) => `
    <article class="product-card">
      <div class="product-image ${product.color}">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        ${productIllustration(product)}
        <button class="quick-add" type="button" data-add="${product.id}" aria-label="Add ${product.name} to cart">+</button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <div class="product-name-row">
          <h3>${product.name}</h3>
          <strong>${formatPrice(product.price)}</strong>
        </div>
      </div>
    </article>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function addToCart(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  showToast("Added to your cart");
}

function changeQuantity(id, delta) {
  const next = (cart.get(id) || 0) + delta;
  if (next <= 0) cart.delete(id);
  else cart.set(id, next);
  renderCart();
}

function renderCart() {
  const entries = [...cart.entries()];
  const itemCount = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const total = entries.reduce((sum, [id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return sum + product.price * quantity;
  }, 0);

  cartCount.textContent = itemCount;
  drawerCount.textContent = `(${itemCount})`;
  cartTotal.textContent = formatPrice(total);

  if (!entries.length) {
    cartItems.innerHTML = '<div class="cart-empty"><div><strong>Your cart is empty</strong><p>Add an everyday essential to get started.</p></div></div>';
    return;
  }

  cartItems.innerHTML = entries.map(([id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return `
      <article class="cart-item">
        <div class="cart-thumb">${productIllustration(product)}</div>
        <div>
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-price">${formatPrice(product.price)}</div>
          <div class="quantity" aria-label="Quantity">
            <button type="button" data-minus="${id}" aria-label="Decrease quantity">&minus;</button>
            <span>${quantity}</span>
            <button type="button" data-plus="${id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="remove-item" type="button" data-remove="${id}" aria-label="Remove ${product.name}">&times;</button>
      </article>
    `;
  }).join("");
}

function openCart() {
  cartOverlay.hidden = false;
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("cartClose").focus();
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOverlay.hidden = true;
  document.body.style.overflow = "";
  document.getElementById("cartToggle").focus();
}

document.querySelectorAll(".category-card").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-card").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});

cartItems.addEventListener("click", (event) => {
  const minus = event.target.closest("[data-minus]");
  const plus = event.target.closest("[data-plus]");
  const remove = event.target.closest("[data-remove]");
  if (minus) changeQuantity(Number(minus.dataset.minus), -1);
  if (plus) changeQuantity(Number(plus.dataset.plus), 1);
  if (remove) {
    cart.delete(Number(remove.dataset.remove));
    renderCart();
  }
});

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && cartDrawer.classList.contains("open")) closeCart();
});

document.getElementById("searchToggle").addEventListener("click", () => {
  const wrap = document.getElementById("searchWrap");
  wrap.classList.toggle("open");
  if (wrap.classList.contains("open")) document.getElementById("searchInput").focus();
});
document.getElementById("searchInput").addEventListener("input", renderProducts);

document.querySelector(".announcement-close").addEventListener("click", (event) => {
  event.currentTarget.parentElement.remove();
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.size) showToast("Your cart is empty");
  else {
    const lines = [...cart.entries()].map(([id, quantity]) => {
      const product = products.find((item) => item.id === id);
      return `- ${product.name} x${quantity} — ${formatPrice(product.price * quantity)}`;
    });
    const total = [...cart.entries()].reduce((sum, [id, quantity]) => {
      const product = products.find((item) => item.id === id);
      return sum + product.price * quantity;
    }, 0);
    const message = [
      "Hello Afya Nzuri, I'd like to place this order:",
      "",
      ...lines,
      "",
      `Subtotal: ${formatPrice(total)}`,
      "",
      "Please confirm availability and delivery details."
    ].join("\n");
    window.location.href = whatsappUrl(message);
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
