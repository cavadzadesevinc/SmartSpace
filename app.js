'use strict';
/* =====================================================================
   SmartSpace & Flow
   Data structures: Stack (undo/redo), Queue (FIFO), Linked List (history),
   Graph (room adjacency). Algorithms: Linear Search, Bubble Sort, BFS, DFS.
   NOTE: Auth is a client-side demo (localStorage). Do not use for real data.
   ===================================================================== */

/* ---------------------------- Helpers ------------------------------ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d = null) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
};

/* ----------------------- Data structures --------------------------- */
class Stack {
  constructor() { this.a = []; }
  push(x) { this.a.push(x); }
  pop() { return this.a.pop(); }
  peek() { return this.a[this.a.length - 1]; }
  isEmpty() { return this.a.length === 0; }
  size() { return this.a.length; }
  clear() { this.a = []; }
}

class Queue { // FIFO
  constructor() { this.a = []; this.h = 0; }
  enqueue(x) { this.a.push(x); }
  dequeue() {
    if (this.isEmpty()) return null;
    const x = this.a[this.h++];
    if (this.h > 32 && this.h * 2 > this.a.length) { this.a = this.a.slice(this.h); this.h = 0; }
    return x;
  }
  isEmpty() { return this.h >= this.a.length; }
  size() { return this.a.length - this.h; }
  toArray() { return this.a.slice(this.h); }
  clear() { this.a = []; this.h = 0; }
}

class LNode { constructor(value, next = null) { this.value = value; this.next = next; } }
class LinkedList { // newest entry is the head
  constructor(max = 60) { this.head = null; this.size = 0; this.max = max; }
  prepend(v) {
    this.head = new LNode(v, this.head); this.size++;
    if (this.size > this.max) {
      let c = this.head;
      for (let i = 1; i < this.max && c; i++) c = c.next;
      if (c) { c.next = null; this.size = this.max; }
    }
  }
  toArray() { const out = []; for (let c = this.head; c; c = c.next) out.push(c.value); return out; }
}

class Graph { // undirected, adjacency list
  constructor() { this.adj = new Map(); }
  addNode(n) { if (!this.adj.has(n)) this.adj.set(n, []); }
  addEdge(a, b) {
    this.addNode(a); this.addNode(b);
    if (!this.adj.get(a).includes(b)) { this.adj.get(a).push(b); this.adj.get(b).push(a); }
  }
  neighbors(n) { return this.adj.get(n) || []; }
  bfs(start) {
    const seen = new Set([start]), q = new Queue(), order = [];
    q.enqueue(start);
    while (!q.isEmpty()) {
      const n = q.dequeue(); order.push(n);
      for (const m of this.neighbors(n)) if (!seen.has(m)) { seen.add(m); q.enqueue(m); }
    }
    return order;
  }
  dfs(start) {
    const seen = new Set(), order = [];
    const visit = n => { seen.add(n); order.push(n); for (const m of this.neighbors(n)) if (!seen.has(m)) visit(m); };
    visit(start);
    return order;
  }
}

/* --------------------------- Algorithms ---------------------------- */
function linearSearch(arr, query) {
  const q = query.trim().toLowerCase(), res = [];
  for (let i = 0; i < arr.length; i++) if (arr[i].name.toLowerCase().includes(q)) res.push(arr[i]);
  return res;
}
function bubbleSort(arr, cmp) {
  const a = arr.slice();
  for (let i = 0; i < a.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < a.length - 1 - i; j++) {
      if (cmp(a[j], a[j + 1]) > 0) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swapped = true; }
    }
    if (!swapped) break;
  }
  return a;
}

/* ------------------------------ i18n ------------------------------- */
const T = {
  en: {
    tagline: "Plan homes, control costs, optimize space",
    quickAdd: "Add item",
    heroF1: "2D & 3D floor plans", heroF2: "Budget & cost control", heroF3: "Smart AI advice",
    quoteText: "Every great home begins with a smart plan.",
    quoteSub: "Design every room, control every manat, and let the algorithms do the heavy lifting.",
    tabLogin: "Log in", tabRegister: "Register",
    authWelcomeLogin: "Welcome back", authWelcomeRegister: "Create your account",
    name: "Full name", email: "Email", password: "Password", passHint: "Minimum 4 characters",
    loginBtn: "Sign in", registerBtn: "Create account", logout: "Log out", editHouse: "Edit house",
    setupTitle: "House configuration", setupDesc: "Tell us about your house, then choose what each room is used for. You can rename every room.",
    roomsTotal: "Total rooms", roomsByFloor: "Rooms by floor",
    roomsHint: "Pick a room type from the list and, if you like, type your own name. Every floor needs at least one room.",
    autoRooms: "Suggested layout", addRoom: "Add room", roomNamePh: "Room name", floorMeta: "{n} room(s) · ≈ {area} m²",
    setupTotal: "Total: {n} room(s) on {f} floor(s)", rtOther: "Other (custom)",
    editRooms: "Edit rooms", cancel: "Cancel", renameRoom: "Rename or change type",
    errFloorEmpty: "Every floor needs at least one room.", errFloorKeep: "A floor must keep at least one room.", errMaxRooms: "A house can have at most 60 rooms.",
    movedItems: "{n} item(s) were moved to another room because their room was removed.",
    floors: "Floors", rooms: "Rooms", area: "Total area (m²)", budgetLimit: "Budget limit (₼)", optional: "(optional)",
    createHouse: "Save & open dashboard",
    totalBudget: "Total budget", itemsCount: "Line items", remaining: "Remaining budget",
    addTitle: "Add product / furniture", category: "Category", subcategory: "Subcategory", product: "Product (store / brand)",
    floor: "Floor", room: "Room", qty: "Quantity", price: "Price (auto)", addBtn: "Add to room", queueBtn: "Add to queue",
    modeCatalog: "Catalog", modeCustom: "Custom item", modePack: "Ready sets",
    catSearchPh: "Search all products (e.g. sofa, Grohe, tile)…", noResults: "No products found.",
    brand: "Store / brand", allBrands: "All stores", sortBy: "Sort by", sortDefault: "Default order",
    sortAsc: "Price: low to high", sortDesc: "Price: high to low", sortName: "Name A–Z",
    quickPicks: "Quick picks", favAdded: "Added to favorites", favRemoved: "Removed from favorites",
    prodBest: "Lowest price among stores", prodOnly: "Only at {store}", prodOther: "Same product at other stores:",
    scope: "Add to", scopeRoom: "This room only", scopeFloor: "Every room on this floor", scopeHouse: "Every room in the house",
    lblDiscount: "Discount (%)", lblExtra: "Extra per unit (₼)", lblVat: "Add VAT", lblStatus: "Status", lblNote: "Note", notePh: "e.g. white, 2 m long…",
    st_planned: "Planned", st_ordered: "Ordered", st_bought: "Bought",
    customName: "Product name", customPrice: "Unit price (₼)", customBrand: "Store / brand (optional)", customDefaultStore: "Own item", customTag: "custom",
    errCustom: "Enter a product name and a price above 0.", packSelect: "Choose a ready set",
    priceTotal: "Total (auto)", plList: "List price", plDiscount: "Discount", plVat: "VAT", plExtra: "Extra costs", plRooms: "Rooms", plPack: "{n} items in the set",
    addPackBtn: "Add set to room", addManyBtn: "Add to rooms",
    okAddedMany: "Added: {name} × {qty} in {n} rooms", okPack: "Added set “{name}” ({n} items)",
    l_addMany: "Added {name} × {qty} to {n} rooms", l_addPack: "Added set “{name}” ({n} items) to {room}", l_queueMany: "Queued {n} items ({name})",
    u_pack: "add set “{name}”",
    smartTitle: "Smart control & search", searchPh: "Search product by name…", searchBtn: "Search",
    sortBtn: "Sort A→Z", undo: "Undo", redo: "Redo", smartBtn: "Smart control",
    graphTitle: "Room graph traversal", startRoom: "Start", bfs: "BFS", dfs: "DFS",
    queueTitle: "Confirmation queue (FIFO)", confirmNext: "Confirm next", processAll: "Process all", queueEmpty: "Queue is empty",
    tipsTitle: "Useful Tips for Home Renovation", tipsSub: "Click a card to read the full guide.", readMore: "Read more →",
    historyTitle: "Activity history", historyHint: "Linked list: head (newest) → … → null", historyEmpty: "No activity yet",
    floorsTitle: "Floors & rooms", neighbors: "Neighbors", noItems: "empty", sqm: "m²",
    planTitle: "House floor plan", planSub: "The plan is generated from your floors, rooms and total area. Every element you add appears inside its room.",
    view2d: "2D plan", view3d: "3D view", planStairs: "Stairs", planSelected: "Selected: {room}",
    planFloorInfo: "{floor} · footprint ≈ {area} m² · {n} element(s)",
    planHint: "Drag an object to move it (also into another room) · click a room to select it · double-click an object to remove it.",
    planReset: "Auto-arrange", planNothingReset: "Nothing to reset: no object has been moved on this floor.",
    u_move: "move {name}", l_move: "Moved {name} to {room}", l_reset: "Auto-arranged floor {n}",
    tableTitle: "All elements & costs",
    th_no: "#", th_name: "Name", th_cat: "Category", th_store: "Store / brand", th_loc: "Location",
    th_price: "Unit price", th_qty: "Qty", th_total: "Total", tableEmpty: "No elements added yet",
    recTitle: "Useful recommendations", close: "Close", galleryTitle: "Sample images (click to enlarge)",
    errName: "Please enter your name.", errEmail: "Please enter a valid email.", errPass: "Password must be at least 4 characters.",
    errExists: "This email is already registered.", errCreds: "Wrong email or password.", okRegistered: "Account created. Welcome!",
    errHouse: "Please enter valid house values (floors 1–5, rooms, area).", errRoomsFloors: "Rooms must be at least equal to the number of floors.",
    houseSaved: "House configuration saved.",
    errSelect: "Please choose a product and a room.", okAdded: "Added: {name} × {qty}", okQueued: "Queued: {name} × {qty}",
    okProcessed: "Confirmed: {name}", errQueueEmpty: "The queue is empty.", nothingUndo: "Nothing to undo.", nothingRedo: "Nothing to redo.",
    found: "Found {n} result(s) for “{q}”.", notFound: "Nothing found for “{q}”.", searchCleared: "Search cleared.",
    sorted: "Items sorted alphabetically (Bubble Sort).", okRemoved: "Removed: {name}",
    overBudgetAlert: "Warning: budget limit exceeded by {sum}!", needItems: "Add some items first.",
    l_add: "Added {name} × {qty} to {room}", l_remove: "Removed {name} from {room}", l_queue: "Queued {name} × {qty} ({room})",
    l_confirm: "Confirmed from queue: {name}", l_undo: "Undo: {text}", l_redo: "Redo: {text}",
    l_sort: "Sorted items A→Z", l_search: "Searched “{q}” → {n} found", l_bfs: "BFS from {room}: {count} rooms",
    l_dfs: "DFS from {room}: {count} rooms", l_smart: "Smart control analysis run", l_house: "House saved: {floors} floors, {rooms} rooms, {area} m²",
    u_add: "add {name}", u_remove: "remove {name}",
    rep_title: "Smart analysis", rep_total: "Total cost: {v}", rep_perm2: "Cost per m²: {v}", rep_areaRoom: "Average area per room: {v} m²",
    rep_empty: "Empty rooms: {v}", rep_noEmpty: "All rooms have at least one element.", rep_busiest: "Most loaded room: {room} ({n} units)",
    rep_savings: "Cheaper alternatives in the same subcategory could save {v}:", rep_noSavings: "You already use the cheapest option in every subcategory.",
    rep_saveItem: "{name}: switch to {alt} ({store}), save {v}",
    rep_budgetOk: "Budget is within the limit ({v} left).", rep_budgetOver: "Budget exceeded by {v}.", rep_noBudget: "No budget limit set.",
    traceStep: "{i}. {room}",
    consultFab: "Ask AI", consultTitle: "AI Consultant", consultSub: "Free home-planning advice",
    consultWelcome: "Hi! I'm your free home-planning consultant. Ask me anything about lighting, layout, colors, flooring, kitchen, electrical and plumbing, heating or budget, and I'll give you a detailed answer.",
    consultPh: "Type your question…", consultSend: "Send",
    chipLight: "How should I plan lighting?", chipBudget: "How can I save on renovation?",
    chipLayout: "How do I arrange furniture in a small room?", chipColor: "How do I choose paint colors?",
    ctxBudget: "📊 Your project: total {sum} ({perm2} per m²).", ctxLimitOk: " Budget left: {v}.", ctxLimitOver: " Over the limit by {v}.",
    ctxLayout: "📐 Your house: {area} m² across {rooms} rooms ≈ {each} m² per room."
  },
  az: {
    tagline: "Evləri planlaşdırın, xərcləri idarə edin, məkanı optimallaşdırın",
    quickAdd: "Əlavə et",
    heroF1: "2D və 3D mərtəbə planları", heroF2: "Büdcə və xərc nəzarəti", heroF3: "Ağıllı AI məsləhəti",
    quoteText: "Hər gözəl ev ağıllı planla başlayır.",
    quoteSub: "Hər otağı layihələndirin, hər manatı nəzarətdə saxlayın, ağır işi alqoritmlərə tapşırın.",
    tabLogin: "Daxil ol", tabRegister: "Qeydiyyat",
    authWelcomeLogin: "Xoş gəlmisiniz", authWelcomeRegister: "Hesab yaradın",
    name: "Ad, soyad", email: "E-poçt", password: "Parol", passHint: "Minimum 4 simvol",
    loginBtn: "Daxil ol", registerBtn: "Hesab yarat", logout: "Çıxış", editHouse: "Evi dəyiş",
    setupTitle: "Evin konfiqurasiyası", setupDesc: "Evinizin məlumatlarını daxil edin, sonra hər otağın təyinatını seçin. İstənilən otağın adını dəyişə bilərsiniz.",
    roomsTotal: "Ümumi otaq sayı", roomsByFloor: "Mərtəbələr üzrə otaqlar",
    roomsHint: "Siyahıdan otaq növünü seçin və istəsəniz öz adınızı yazın. Hər mərtəbədə ən azı bir otaq olmalıdır.",
    autoRooms: "Təklif olunan plan", addRoom: "Otaq əlavə et", roomNamePh: "Otağın adı", floorMeta: "{n} otaq · ≈ {area} m²",
    setupTotal: "Cəmi: {f} mərtəbədə {n} otaq", rtOther: "Digər (öz adım)",
    editRooms: "Otaqları dəyiş", cancel: "Ləğv et", renameRoom: "Adı və ya növü dəyiş",
    errFloorEmpty: "Hər mərtəbədə ən azı bir otaq olmalıdır.", errFloorKeep: "Mərtəbədə ən azı bir otaq qalmalıdır.", errMaxRooms: "Evdə ən çox 60 otaq ola bilər.",
    movedItems: "{n} element otağı silindiyi üçün başqa otağa köçürüldü.",
    floors: "Mərtəbə sayı", rooms: "Otaq sayı", area: "Ümumi sahə (m²)", budgetLimit: "Büdcə limiti (₼)", optional: "(könüllü)",
    createHouse: "Yadda saxla və panelə keç",
    totalBudget: "Ümumi büdcə", itemsCount: "Mövqe sayı", remaining: "Qalan büdcə",
    addTitle: "Məhsul / mebel əlavə et", category: "Kateqoriya", subcategory: "Alt kateqoriya", product: "Məhsul (mağaza / brend)",
    floor: "Mərtəbə", room: "Otaq", qty: "Miqdar", price: "Qiymət (avtomatik)", addBtn: "Otağa əlavə et", queueBtn: "Növbəyə əlavə et",
    modeCatalog: "Kataloq", modeCustom: "Öz məhsulum", modePack: "Hazır dəstlər",
    catSearchPh: "Bütün məhsullarda axtar (məs. divan, Grohe, kafel)…", noResults: "Məhsul tapılmadı.",
    brand: "Mağaza / brend", allBrands: "Bütün mağazalar", sortBy: "Sırala", sortDefault: "Standart sıra",
    sortAsc: "Qiymət: ucuzdan bahaya", sortDesc: "Qiymət: bahadan ucuza", sortName: "Ad: A–Z",
    quickPicks: "Sürətli seçim", favAdded: "Sevimlilərə əlavə edildi", favRemoved: "Sevimlilərdən silindi",
    prodBest: "Mağazalar arasında ən ucuz", prodOnly: "Yalnız {store} mağazasında", prodOther: "Eyni məhsul digər mağazalarda:",
    scope: "Əlavə et", scopeRoom: "Yalnız bu otağa", scopeFloor: "Bu mərtəbənin bütün otaqlarına", scopeHouse: "Evin bütün otaqlarına",
    lblDiscount: "Endirim (%)", lblExtra: "Əlavə xərc / ədəd (₼)", lblVat: "ƏDV əlavə et", lblStatus: "Status", lblNote: "Qeyd", notePh: "məs. ağ, 2 m uzunluq…",
    st_planned: "Planlaşdırılıb", st_ordered: "Sifariş verilib", st_bought: "Alınıb",
    customName: "Məhsulun adı", customPrice: "Vahid qiyməti (₼)", customBrand: "Mağaza / brend (könüllü)", customDefaultStore: "Şəxsi məhsul", customTag: "şəxsi",
    errCustom: "Məhsulun adını və 0-dan böyük qiyməti daxil edin.", packSelect: "Hazır dəst seçin",
    priceTotal: "Cəmi (avtomatik)", plList: "Siyahı qiyməti", plDiscount: "Endirim", plVat: "ƏDV", plExtra: "Əlavə xərclər", plRooms: "Otaq sayı", plPack: "Dəstdə {n} məhsul",
    addPackBtn: "Dəsti otağa əlavə et", addManyBtn: "Otaqlara əlavə et",
    okAddedMany: "Əlavə edildi: {name} × {qty}, {n} otaqda", okPack: "“{name}” dəsti əlavə edildi ({n} məhsul)",
    l_addMany: "{name} × {qty} {n} otağa əlavə edildi", l_addPack: "“{name}” dəsti ({n} məhsul) {room} otağına əlavə edildi", l_queueMany: "Növbəyə əlavə edildi: {n} məhsul ({name})",
    u_pack: "“{name}” dəstinin əlavəsi",
    smartTitle: "Ağıllı idarəetmə və axtarış", searchPh: "Məhsulu adı ilə axtar…", searchBtn: "Axtar",
    sortBtn: "A→Z sırala", undo: "Geri al", redo: "Təkrar et", smartBtn: "Ağıllı idarəetmə",
    graphTitle: "Otaq qrafı üzrə gəzinti", startRoom: "Başlanğıc", bfs: "BFS", dfs: "DFS",
    queueTitle: "Təsdiq növbəsi (FIFO)", confirmNext: "Növbətini təsdiqlə", processAll: "Hamısını emal et", queueEmpty: "Növbə boşdur",
    tipsTitle: "Ev təmiri üçün faydalı məsləhətlər", tipsSub: "Tam təlimat üçün kartın üzərinə klikləyin.", readMore: "Ətraflı →",
    historyTitle: "Fəaliyyət tarixçəsi", historyHint: "Bağlı siyahı: baş (ən yeni) → … → null", historyEmpty: "Hələ fəaliyyət yoxdur",
    floorsTitle: "Mərtəbələr və otaqlar", neighbors: "Qonşular", noItems: "boşdur", sqm: "m²",
    planTitle: "Evin mərtəbə planı", planSub: "Plan mərtəbə, otaq sayı və ümumi sahəyə görə yaradılır. Əlavə etdiyiniz hər element öz otağında görünür.",
    view2d: "2D plan", view3d: "3D görünüş", planStairs: "Pilləkən", planSelected: "Seçildi: {room}",
    planFloorInfo: "{floor} · sahə ≈ {area} m² · {n} element",
    planHint: "Köçürmək üçün obyekti sürüşdürün (başqa otağa da) · otağı seçmək üçün klikləyin · silmək üçün obyektə iki dəfə klikləyin.",
    planReset: "Avtomatik düz", planNothingReset: "Sıfırlanacaq heç nə yoxdur: bu mərtəbədə obyekt köçürülməyib.",
    u_move: "{name} köçürülməsi", l_move: "{name} {room} otağına köçürüldü", l_reset: "Mərtəbə {n} avtomatik düzüldü",
    tableTitle: "Bütün elementlər və xərclər",
    th_no: "№", th_name: "Ad", th_cat: "Kateqoriya", th_store: "Mağaza / brend", th_loc: "Yerləşmə",
    th_price: "Vahid qiyməti", th_qty: "Say", th_total: "Cəmi", tableEmpty: "Hələ element əlavə edilməyib",
    recTitle: "Faydalı tövsiyələr", close: "Bağla", galleryTitle: "Nümunə şəkillər (böyütmək üçün klikləyin)",
    errName: "Zəhmət olmasa adınızı daxil edin.", errEmail: "Düzgün e-poçt daxil edin.", errPass: "Parol ən azı 4 simvol olmalıdır.",
    errExists: "Bu e-poçt artıq qeydiyyatdan keçib.", errCreds: "E-poçt və ya parol yanlışdır.", okRegistered: "Hesab yaradıldı. Xoş gəlmisiniz!",
    errHouse: "Düzgün dəyərlər daxil edin (mərtəbə 1–5, otaq, sahə).", errRoomsFloors: "Otaq sayı mərtəbə sayından az ola bilməz.",
    houseSaved: "Ev konfiqurasiyası yadda saxlanıldı.",
    errSelect: "Məhsul və otaq seçin.", okAdded: "Əlavə edildi: {name} × {qty}", okQueued: "Növbəyə əlavə edildi: {name} × {qty}",
    okProcessed: "Təsdiqləndi: {name}", errQueueEmpty: "Növbə boşdur.", nothingUndo: "Geri alınacaq əməliyyat yoxdur.", nothingRedo: "Təkrarlanacaq əməliyyat yoxdur.",
    found: "“{q}” üçün {n} nəticə tapıldı.", notFound: "“{q}” üçün nəticə tapılmadı.", searchCleared: "Axtarış təmizləndi.",
    sorted: "Elementlər əlifba sırası ilə düzüldü (Bubble Sort).", okRemoved: "Silindi: {name}",
    overBudgetAlert: "Diqqət: büdcə limiti {sum} qədər aşıldı!", needItems: "Əvvəlcə element əlavə edin.",
    l_add: "{room} otağına {name} × {qty} əlavə edildi", l_remove: "{room} otağından {name} silindi", l_queue: "Növbəyə əlavə edildi: {name} × {qty} ({room})",
    l_confirm: "Növbədən təsdiqləndi: {name}", l_undo: "Geri alındı: {text}", l_redo: "Təkrarlandı: {text}",
    l_sort: "Elementlər A→Z sıralandı", l_search: "“{q}” axtarıldı → {n} nəticə", l_bfs: "BFS ({room} otağından): {count} otaq",
    l_dfs: "DFS ({room} otağından): {count} otaq", l_smart: "Ağıllı idarəetmə təhlili aparıldı", l_house: "Ev saxlanıldı: {floors} mərtəbə, {rooms} otaq, {area} m²",
    u_add: "{name} əlavəsi", u_remove: "{name} silinməsi",
    rep_title: "Ağıllı təhlil", rep_total: "Ümumi xərc: {v}", rep_perm2: "1 m² üzrə xərc: {v}", rep_areaRoom: "Otaq başına orta sahə: {v} m²",
    rep_empty: "Boş otaqlar: {v}", rep_noEmpty: "Bütün otaqlarda ən azı bir element var.", rep_busiest: "Ən çox yüklənmiş otaq: {room} ({n} ədəd)",
    rep_savings: "Eyni alt kateqoriyada daha ucuz alternativlər {v} qənaət edə bilər:", rep_noSavings: "Hər alt kateqoriyada artıq ən ucuz variantdan istifadə edirsiniz.",
    rep_saveItem: "{name}: {alt} ({store}) ilə əvəz edin, {v} qənaət",
    rep_budgetOk: "Büdcə limit daxilindədir ({v} qalıb).", rep_budgetOver: "Büdcə {v} qədər aşılıb.", rep_noBudget: "Büdcə limiti təyin edilməyib.",
    traceStep: "{i}. {room}",
    consultFab: "AI-dan soruş", consultTitle: "AI Məsləhətçi", consultSub: "Pulsuz ev planlaşdırma məsləhəti",
    consultWelcome: "Salam! Mən sizin pulsuz ev planlaşdırma məsləhətçinizəm. İşıqlandırma, yerləşmə, rənglər, döşəmə, mətbəx, elektrik və santexnika, isitmə və ya büdcə barədə istənilən sualı verin, ətraflı cavab verim.",
    consultPh: "Sualınızı yazın…", consultSend: "Göndər",
    chipLight: "İşıqlandırmanı necə planlaşdırım?", chipBudget: "Təmirdə necə qənaət edim?",
    chipLayout: "Kiçik otaqda mebeli necə yerləşdirim?", chipColor: "Boya rənglərini necə seçim?",
    ctxBudget: "📊 Layihəniz: cəmi {sum} (1 m² üçün {perm2}).", ctxLimitOk: " Qalan büdcə: {v}.", ctxLimitOver: " Limit {v} qədər aşılıb.",
    ctxLayout: "📐 Eviniz: {rooms} otaq üzrə {area} m² ≈ otaq başına {each} m²."
  },
  ru: {
    tagline: "Планируйте дом, контролируйте расходы, оптимизируйте пространство",
    quickAdd: "Добавить",
    heroF1: "2D и 3D планы этажей", heroF2: "Контроль бюджета и расходов", heroF3: "Умные советы ИИ",
    quoteText: "Каждый прекрасный дом начинается с умного плана.",
    quoteSub: "Проектируйте каждую комнату, контролируйте каждый манат, а тяжёлую работу доверьте алгоритмам.",
    tabLogin: "Вход", tabRegister: "Регистрация",
    authWelcomeLogin: "С возвращением", authWelcomeRegister: "Создайте аккаунт",
    name: "Имя и фамилия", email: "Эл. почта", password: "Пароль", passHint: "Минимум 4 символа",
    loginBtn: "Войти", registerBtn: "Создать аккаунт", logout: "Выйти", editHouse: "Изменить дом",
    setupTitle: "Настройка дома", setupDesc: "Укажите параметры дома и выберите назначение каждой комнаты. Любую комнату можно переименовать.",
    roomsTotal: "Всего комнат", roomsByFloor: "Комнаты по этажам",
    roomsHint: "Выберите тип комнаты из списка и при желании введите своё название. На каждом этаже должна быть хотя бы одна комната.",
    autoRooms: "Предложенная планировка", addRoom: "Добавить комнату", roomNamePh: "Название комнаты", floorMeta: "Комнат: {n} · ≈ {area} м²",
    setupTotal: "Всего: комнат {n}, этажей {f}", rtOther: "Другое (своё название)",
    editRooms: "Изменить комнаты", cancel: "Отмена", renameRoom: "Переименовать или сменить тип",
    errFloorEmpty: "На каждом этаже должна быть хотя бы одна комната.", errFloorKeep: "На этаже должна остаться хотя бы одна комната.", errMaxRooms: "В доме не может быть больше 60 комнат.",
    movedItems: "Элементов перенесено в другую комнату (комната удалена): {n}.",
    floors: "Этажей", rooms: "Комнат", area: "Общая площадь (м²)", budgetLimit: "Лимит бюджета (₼)", optional: "(необязательно)",
    createHouse: "Сохранить и открыть панель",
    totalBudget: "Общий бюджет", itemsCount: "Позиций", remaining: "Остаток бюджета",
    addTitle: "Добавить товар / мебель", category: "Категория", subcategory: "Подкатегория", product: "Товар (магазин / бренд)",
    floor: "Этаж", room: "Комната", qty: "Количество", price: "Цена (авто)", addBtn: "Добавить в комнату", queueBtn: "В очередь",
    modeCatalog: "Каталог", modeCustom: "Свой товар", modePack: "Готовые наборы",
    catSearchPh: "Поиск по всем товарам (напр. диван, Grohe, плитка)…", noResults: "Товары не найдены.",
    brand: "Магазин / бренд", allBrands: "Все магазины", sortBy: "Сортировка", sortDefault: "По умолчанию",
    sortAsc: "Цена: по возрастанию", sortDesc: "Цена: по убыванию", sortName: "Название А–Я",
    quickPicks: "Быстрый выбор", favAdded: "Добавлено в избранное", favRemoved: "Удалено из избранного",
    prodBest: "Самая низкая цена среди магазинов", prodOnly: "Только в {store}", prodOther: "Тот же товар в других магазинах:",
    scope: "Добавить", scopeRoom: "Только в эту комнату", scopeFloor: "В каждую комнату этажа", scopeHouse: "В каждую комнату дома",
    lblDiscount: "Скидка (%)", lblExtra: "Доп. расходы за ед. (₼)", lblVat: "Добавить НДС", lblStatus: "Статус", lblNote: "Заметка", notePh: "напр. белый, длина 2 м…",
    st_planned: "В планах", st_ordered: "Заказано", st_bought: "Куплено",
    customName: "Название товара", customPrice: "Цена за ед. (₼)", customBrand: "Магазин / бренд (необязательно)", customDefaultStore: "Свой товар", customTag: "свой",
    errCustom: "Введите название товара и цену больше 0.", packSelect: "Выберите готовый набор",
    priceTotal: "Итого (авто)", plList: "Цена по прайсу", plDiscount: "Скидка", plVat: "НДС", plExtra: "Доп. расходы", plRooms: "Комнат", plPack: "Позиций в наборе: {n}",
    addPackBtn: "Добавить набор в комнату", addManyBtn: "Добавить в комнаты",
    okAddedMany: "Добавлено: {name} × {qty} в {n} комн.", okPack: "Набор «{name}» добавлен (позиций: {n})",
    l_addMany: "Добавлено {name} × {qty} в {n} комн.", l_addPack: "Набор «{name}» (позиций: {n}) добавлен в {room}", l_queueMany: "В очередь: {n} поз. ({name})",
    u_pack: "добавление набора «{name}»",
    smartTitle: "Умное управление и поиск", searchPh: "Поиск товара по названию…", searchBtn: "Найти",
    sortBtn: "Сортировать А→Я", undo: "Отменить", redo: "Повторить", smartBtn: "Умное управление",
    graphTitle: "Обход графа комнат", startRoom: "Старт", bfs: "BFS", dfs: "DFS",
    queueTitle: "Очередь подтверждения (FIFO)", confirmNext: "Подтвердить следующий", processAll: "Обработать все", queueEmpty: "Очередь пуста",
    tipsTitle: "Полезные советы по ремонту дома", tipsSub: "Нажмите на карточку, чтобы открыть полное руководство.", readMore: "Подробнее →",
    historyTitle: "История действий", historyHint: "Связный список: голова (новое) → … → null", historyEmpty: "Действий пока нет",
    floorsTitle: "Этажи и комнаты", neighbors: "Соседи", noItems: "пусто", sqm: "м²",
    planTitle: "План этажей дома", planSub: "План строится по количеству этажей, комнат и общей площади. Каждый добавленный элемент отображается в своей комнате.",
    view2d: "2D план", view3d: "3D вид", planStairs: "Лестница", planSelected: "Выбрано: {room}",
    planFloorInfo: "{floor} · площадь ≈ {area} м² · элементов: {n}",
    planHint: "Перетащите объект, чтобы переместить его (в том числе в другую комнату) · нажмите на комнату, чтобы выбрать её · двойной щелчок по объекту удаляет его.",
    planReset: "Авторасстановка", planNothingReset: "Нечего сбрасывать: на этом этаже ничего не перемещали.",
    u_move: "перемещение {name}", l_move: "{name} перемещён в {room}", l_reset: "Этаж {n}: авторасстановка",
    tableTitle: "Все элементы и расходы",
    th_no: "№", th_name: "Название", th_cat: "Категория", th_store: "Магазин / бренд", th_loc: "Расположение",
    th_price: "Цена за ед.", th_qty: "Кол-во", th_total: "Итого", tableEmpty: "Элементы ещё не добавлены",
    recTitle: "Полезные рекомендации", close: "Закрыть", galleryTitle: "Примеры изображений (нажмите, чтобы увеличить)",
    errName: "Введите ваше имя.", errEmail: "Введите корректный email.", errPass: "Пароль должен содержать минимум 4 символа.",
    errExists: "Этот email уже зарегистрирован.", errCreds: "Неверный email или пароль.", okRegistered: "Аккаунт создан. Добро пожаловать!",
    errHouse: "Введите корректные значения (этажи 1–5, комнаты, площадь).", errRoomsFloors: "Комнат должно быть не меньше, чем этажей.",
    houseSaved: "Конфигурация дома сохранена.",
    errSelect: "Выберите товар и комнату.", okAdded: "Добавлено: {name} × {qty}", okQueued: "В очереди: {name} × {qty}",
    okProcessed: "Подтверждено: {name}", errQueueEmpty: "Очередь пуста.", nothingUndo: "Нечего отменять.", nothingRedo: "Нечего повторять.",
    found: "По запросу «{q}» найдено: {n}.", notFound: "По запросу «{q}» ничего не найдено.", searchCleared: "Поиск сброшен.",
    sorted: "Элементы отсортированы по алфавиту (Bubble Sort).", okRemoved: "Удалено: {name}",
    overBudgetAlert: "Внимание: лимит бюджета превышен на {sum}!", needItems: "Сначала добавьте элементы.",
    l_add: "Добавлено {name} × {qty} в {room}", l_remove: "Удалено {name} из {room}", l_queue: "В очередь: {name} × {qty} ({room})",
    l_confirm: "Подтверждено из очереди: {name}", l_undo: "Отмена: {text}", l_redo: "Повтор: {text}",
    l_sort: "Элементы отсортированы А→Я", l_search: "Поиск «{q}» → найдено {n}", l_bfs: "BFS от {room}: комнат {count}",
    l_dfs: "DFS от {room}: комнат {count}", l_smart: "Выполнен умный анализ", l_house: "Дом сохранён: этажей {floors}, комнат {rooms}, {area} м²",
    u_add: "добавление {name}", u_remove: "удаление {name}",
    rep_title: "Умный анализ", rep_total: "Общая стоимость: {v}", rep_perm2: "Стоимость за м²: {v}", rep_areaRoom: "Средняя площадь комнаты: {v} м²",
    rep_empty: "Пустые комнаты: {v}", rep_noEmpty: "Во всех комнатах есть хотя бы один элемент.", rep_busiest: "Самая загруженная комната: {room} ({n} шт.)",
    rep_savings: "Более дешёвые аналоги в той же подкатегории сэкономят {v}:", rep_noSavings: "Вы уже используете самый дешёвый вариант в каждой подкатегории.",
    rep_saveItem: "{name}: замените на {alt} ({store}), экономия {v}",
    rep_budgetOk: "Бюджет в пределах лимита (осталось {v}).", rep_budgetOver: "Бюджет превышен на {v}.", rep_noBudget: "Лимит бюджета не задан.",
    traceStep: "{i}. {room}",
    consultFab: "Спросить ИИ", consultTitle: "ИИ-консультант", consultSub: "Бесплатные советы по планированию дома",
    consultWelcome: "Здравствуйте! Я ваш бесплатный консультант по планированию дома. Спрашивайте об освещении, планировке, цветах, полах, кухне, электрике и сантехнике, отоплении или бюджете, и я дам подробный ответ.",
    consultPh: "Введите ваш вопрос…", consultSend: "Отправить",
    chipLight: "Как спланировать освещение?", chipBudget: "Как сэкономить на ремонте?",
    chipLayout: "Как расставить мебель в маленькой комнате?", chipColor: "Как выбрать цвет краски?",
    ctxBudget: "📊 Ваш проект: итого {sum} ({perm2} за м²).", ctxLimitOk: " Остаток бюджета: {v}.", ctxLimitOver: " Лимит превышен на {v}.",
    ctxLayout: "📐 Ваш дом: {area} м² на {rooms} комнат ≈ {each} м² на комнату."
  }
};

const TIPS = {
  lighting: {
    img: "photo-1513506003901-1e6a229e2d15",
    en: {
      title: "Lighting", short: "Layer natural and artificial light in every room.",
      text: "Good lighting changes how large, warm and comfortable a home feels. Plan light early, before walls are finished, because cable routes and switch positions are expensive to change later. Combine three layers: ambient (general), task (reading, cooking, working) and accent (decor and mood). Maximise daylight with light curtains and mirrors placed opposite windows.",
      list: ["Use 2700–3000K warm white in bedrooms and living rooms, 4000K neutral white in kitchens and workspaces.", "Install dimmers in living areas to adjust mood and save energy.", "Place task lights under kitchen cabinets and next to reading chairs.", "Choose LED fixtures: they use up to 80% less energy and last 15,000+ hours.", "Plan at least one switch by every room entrance and two-way switches in corridors and stairs."]
    },
    az: {
      title: "İşıqlandırma", short: "Hər otaqda təbii və süni işığı birləşdirin.",
      text: "Düzgün işıqlandırma evin nə qədər geniş, isti və rahat görünməsinə təsir edir. İşığı divarlar tamamlanmamış planlaşdırın, çünki kabel xətləri və açarların yeri sonradan dəyişdirildikdə baha başa gəlir. Üç qatı birləşdirin: ümumi, işçi (oxu, yemək hazırlama, iş) və aksent (dekor və əhval). Yüngül pərdələr və pəncərənin qarşısındakı güzgülər gün işığını artırır.",
      list: ["Yataq və qonaq otaqlarında 2700–3000K isti ağ, mətbəx və iş sahəsində 4000K neytral ağ işıq seçin.", "Əhval və enerji qənaəti üçün qonaq otağında dimmer quraşdırın.", "Mətbəx şkaflarının altına və oxu kreslosunun yanına işçi işıq qoyun.", "LED armaturlardan istifadə edin: 80%-ə qədər az enerji sərf edir, 15 000+ saat işləyir.", "Hər otağın girişində açar, dəhliz və pilləkənlərdə isə keçid açarları planlaşdırın."]
    },
    ru: {
      title: "Освещение", short: "Сочетайте естественный и искусственный свет в каждой комнате.",
      text: "Правильное освещение меняет ощущение размера, тепла и уюта дома. Планируйте свет заранее, до отделки стен: перенос кабелей и выключателей потом обходится дорого. Сочетайте три слоя: общий, рабочий (чтение, готовка, работа) и акцентный (декор и настроение). Светлые шторы и зеркала напротив окон добавляют дневной свет.",
      list: ["В спальнях и гостиной используйте тёплый белый 2700–3000K, на кухне и в рабочей зоне — нейтральный 4000K.", "Установите диммеры в гостиной, чтобы менять настроение и экономить энергию.", "Добавьте рабочий свет под кухонные шкафы и рядом с креслом для чтения.", "Выбирайте светодиодные светильники: до 80% экономии и ресурс 15 000+ часов.", "Предусмотрите выключатель у входа в каждую комнату и проходные выключатели в коридорах и на лестницах."]
    }
  },
  movement: {
    img: "photo-1586023492125-27b2c045efd7",
    en: {
      title: "Easy Movement", short: "Keep clear paths and comfortable clearances.",
      text: "A well-planned layout lets people move through the house without detours or obstacles. Think in terms of 'flow': the natural paths between entrance, kitchen, living area and bedrooms should stay open. Furniture should define zones, not block routes. Remember accessibility: wide doors and level thresholds help children, elderly people and anyone carrying groceries.",
      list: ["Keep main walkways at least 90–100 cm wide; 60–70 cm is the minimum between furniture.", "Leave 100–120 cm in front of kitchen counters and 45 cm between a sofa and coffee table.", "Make doors open toward walls, not into the middle of the room.", "Place storage near entrances (shoe racks, wardrobes) to keep floors clear.", "Use the room graph in this app: rooms with many neighbors need the most open space."]
    },
    az: {
      title: "Rahat hərəkət", short: "Keçidləri açıq və məsafələri rahat saxlayın.",
      text: "Yaxşı planlaşdırılmış yerləşmə insanlara maneəsiz hərəkət etməyə imkan verir. “Axın” haqqında düşünün: giriş, mətbəx, qonaq otağı və yataq otaqları arasındakı təbii yollar açıq qalmalıdır. Mebel zonaları ayırmalı, yolları bağlamamalıdır. Əlçatanlığı unutmayın: geniş qapılar və hamar astanalar uşaqlara, yaşlılara və əlində yük olanlara kömək edir.",
      list: ["Əsas keçidlər ən azı 90–100 sm, mebellər arası minimum 60–70 sm olmalıdır.", "Mətbəx tezgahının qarşısında 100–120 sm, divan ilə jurnal masası arasında 45 sm boşluq saxlayın.", "Qapılar otağın ortasına deyil, divara doğru açılmalıdır.", "Girişin yanında saxlama sistemləri (ayaqqabılıq, şkaf) yerləşdirin.", "Bu tətbiqdəki otaq qrafından istifadə edin: çox qonşusu olan otaqlara daha çox açıq yer lazımdır."]
    },
    ru: {
      title: "Удобное перемещение", short: "Оставляйте свободные проходы и комфортные расстояния.",
      text: "Продуманная планировка позволяет свободно перемещаться по дому без обходов и препятствий. Думайте о «потоке»: естественные маршруты между входом, кухней, гостиной и спальнями должны быть открыты. Мебель должна зонировать пространство, а не перекрывать пути. Не забывайте о доступности: широкие двери и ровные пороги удобны детям, пожилым людям и тем, кто несёт покупки.",
      list: ["Основные проходы — не менее 90–100 см; между предметами мебели минимум 60–70 см.", "Оставляйте 100–120 см перед кухонной столешницей и 45 см между диваном и журнальным столиком.", "Двери должны открываться к стене, а не в центр комнаты.", "Размещайте системы хранения у входа (обувница, шкаф), чтобы пол оставался свободным.", "Используйте граф комнат в приложении: комнатам с множеством соседей нужно больше свободного места."]
    }
  },
  color: {
    img: "photo-1562663474-6cbb3eaa4d14",
    en: {
      title: "Color Choice", short: "Build a palette that fits mood, light and size.",
      text: "Color shapes the atmosphere of each space. Start with a neutral base for large surfaces (walls, floors), add a secondary color for furniture and textiles, and finish with one or two accent colors. Always test paint samples on the wall and look at them in morning and evening light, because the same shade can look completely different.",
      list: ["Apply the 60-30-10 rule: 60% dominant color, 30% secondary, 10% accent.", "Light tones (white, beige, light gray) visually enlarge small rooms.", "Cool blues and greens calm bedrooms; warm yellows and terracotta energize kitchens.", "Paint ceilings lighter than walls to increase perceived height.", "Keep flooring and large furniture in a consistent undertone, warm or cool, throughout the home."]
    },
    az: {
      title: "Rəng seçimi", short: "Əhval, işıq və ölçüyə uyğun palitra qurun.",
      text: "Rəng hər məkanın atmosferini formalaşdırır. Böyük səthlər (divar, döşəmə) üçün neytral baza ilə başlayın, mebel və tekstil üçün ikinci rəng, sonda isə bir-iki aksent rəng əlavə edin. Boya nümunələrini mütləq divarda sınayın və səhər və axşam işığında baxın, çünki eyni çalar tamamilə fərqli görünə bilər.",
      list: ["60-30-10 qaydasından istifadə edin: 60% əsas, 30% ikinci, 10% aksent rəng.", "Açıq tonlar (ağ, bej, açıq boz) kiçik otaqları vizual böyüdür.", "Soyuq mavi və yaşıl yataq otağını sakitləşdirir; isti sarı və terrakota mətbəxi canlandırır.", "Tavanı divarlardan açıq rəngdə boyayın, hündürlük hissi artacaq.", "Döşəmə və iri mebelin alt tonunu (isti və ya soyuq) bütün evdə uyğun saxlayın."]
    },
    ru: {
      title: "Выбор цвета", short: "Составьте палитру под настроение, свет и размер комнаты.",
      text: "Цвет формирует атмосферу каждого пространства. Начните с нейтральной основы для больших поверхностей (стены, пол), добавьте второй цвет для мебели и текстиля и завершите одним–двумя акцентами. Обязательно пробуйте образцы краски на стене и смотрите на них утром и вечером: один и тот же оттенок при разном свете выглядит по-разному.",
      list: ["Используйте правило 60-30-10: 60% основной цвет, 30% дополнительный, 10% акцент.", "Светлые тона (белый, бежевый, светло-серый) визуально увеличивают небольшие комнаты.", "Холодные синий и зелёный успокаивают в спальне; тёплые жёлтый и терракота бодрят на кухне.", "Красьте потолок светлее стен, чтобы визуально увеличить высоту.", "Сохраняйте единый подтон (тёплый или холодный) у пола и крупной мебели по всему дому."]
    }
  },
  budget: {
    img: "photo-1554224155-6726b3ff858f",
    en: {
      title: "Budget Plan", short: "Control costs with priorities and a safety reserve.",
      text: "Renovation costs grow quietly, so set a clear budget before buying anything. Split spending by category (construction, engineering, finishes, furniture, lighting) and track every purchase. Spend first on what is hard to change later, such as structure, wiring and plumbing, and save on easily replaceable items like decor and lamps.",
      list: ["Add a 10–15% contingency reserve for unexpected work and price changes.", "Compare at least three stores or brands for every big-ticket item.", "Prioritize: structure and engineering first, finishes second, furniture and decor last.", "Buy materials with a 5–10% surplus for cutting and waste, but not more.", "Use the Smart control button to find cheaper alternatives in the same subcategory."]
    },
    az: {
      title: "Büdcə planı", short: "Prioritetlər və ehtiyat ilə xərcləri idarə edin.",
      text: "Təmir xərcləri hiss olunmadan artır, ona görə heç nə almazdan əvvəl aydın büdcə təyin edin. Xərcləri kateqoriyalara (tikinti, mühəndislik, bəzək materialları, mebel, işıqlandırma) bölün və hər alışı izləyin. Əvvəlcə sonradan dəyişdirilməsi çətin olan işlərə (konstruksiya, elektrik, santexnika) pul ayırın, dekor və lampa kimi asan dəyişən şeylərdə qənaət edin.",
      list: ["Gözlənilməz işlər və qiymət dəyişikliyi üçün 10–15% ehtiyat ayırın.", "Hər bahalı məhsul üçün ən azı üç mağaza və ya brendi müqayisə edin.", "Prioritet: əvvəl konstruksiya və mühəndislik, sonra bəzək materialları, axırda mebel və dekor.", "Kəsim və itki üçün materialı 5–10% ehtiyatla alın, artıq yox.", "Eyni alt kateqoriyada daha ucuz alternativ tapmaq üçün “Ağıllı idarəetmə” düyməsindən istifadə edin."]
    },
    ru: {
      title: "План бюджета", short: "Контролируйте расходы с помощью приоритетов и резерва.",
      text: "Расходы на ремонт растут незаметно, поэтому задайте чёткий бюджет до первых покупок. Разделите траты по категориям (строительство, инженерия, отделка, мебель, освещение) и записывайте каждую покупку. Сначала тратьте на то, что сложно изменить потом — конструкции, проводку, сантехнику, — а экономьте на легко заменяемом: декоре и лампах.",
      list: ["Заложите резерв 10–15% на непредвиденные работы и изменение цен.", "Сравнивайте минимум три магазина или бренда для каждой крупной покупки.", "Приоритеты: сначала конструкции и инженерия, затем отделка, в конце мебель и декор.", "Покупайте материалы с запасом 5–10% на подрезку и отходы, не больше.", "Используйте кнопку «Умное управление», чтобы найти более дешёвые аналоги в той же подкатегории."]
    }
  }
};
const TIP_ORDER = ['lighting', 'movement', 'color', 'budget'];

/* Detailed sections + extra sample images for the tip modal */
const TIP_MORE = {
  lighting: {
    gallery: [
      { id: 'photo-1524758631624-e2822e304c36', en: 'Layered living room lighting', az: 'Qonaq otağında qatlı işıq', ru: 'Многослойный свет в гостиной' },
      { id: 'photo-1556228453-efd6c1ff04f6', en: 'Task light in the kitchen', az: 'Mətbəxdə işçi işıq', ru: 'Рабочий свет на кухне' },
      { id: 'photo-1540518614846-7eded433c457', en: 'Soft bedroom lighting', az: 'Yataq otağında yumşaq işıq', ru: 'Мягкий свет в спальне' }
    ],
    en: [
      { h: 'Plan the three layers', p: 'Start with ambient light for even brightness, then add task light where you work and accent light for atmosphere. A living room usually needs 3–4 separate circuits so each layer can be switched on its own.' },
      { h: 'Key numbers', p: 'Kitchen counters: 300–500 lux. Living room: 100–200 lux. Bedroom: 100–150 lux with bedside lamps. Bathroom: lights on both sides of the mirror to avoid shadows. Choose CRI 80+ (90+ for dressing areas) for natural colors.' },
      { h: 'Common mistakes', p: 'One single ceiling light in the middle of the room, mixing different color temperatures in the same room, and forgetting to plan sockets for floor and table lamps before the walls are finished.' }
    ],
    az: [
      { h: 'Üç qatı planlaşdırın', p: 'Bərabər işıq üçün ümumi işıqdan başlayın, sonra iş yerlərinə işçi, atmosfer üçün aksent işıq əlavə edin. Qonaq otağında adətən 3–4 ayrı xətt lazımdır ki, hər qat ayrıca yandırılsın.' },
      { h: 'Əsas rəqəmlər', p: 'Mətbəx tezgahı: 300–500 lüks. Qonaq otağı: 100–200 lüks. Yataq otağı: 100–150 lüks və çarpayı yanı lampalar. Hamam: kölgə olmaması üçün güzgünün hər iki tərəfində işıq. Təbii rənglər üçün CRI 80+ (geyinmə sahəsində 90+) seçin.' },
      { h: 'Tez-tez edilən səhvlər', p: 'Otağın ortasında yalnız bir tavan işığı, bir otaqda müxtəlif rəng temperaturlarının qarışdırılması və divarlar bitməmişdən əvvəl torşer və masa lampaları üçün rozetkaların planlaşdırılmaması.' }
    ],
    ru: [
      { h: 'Спланируйте три слоя', p: 'Начните с общего света для ровной яркости, затем добавьте рабочий свет там, где вы работаете, и акцентный для атмосферы. В гостиной обычно нужно 3–4 отдельные линии, чтобы каждый слой включался независимо.' },
      { h: 'Ключевые цифры', p: 'Кухонная столешница: 300–500 лк. Гостиная: 100–200 лк. Спальня: 100–150 лк с прикроватными лампами. Ванная: свет по обе стороны зеркала, чтобы не было теней. Для естественных цветов берите CRI 80+ (90+ для гардеробной).' },
      { h: 'Частые ошибки', p: 'Один потолочный светильник в центре комнаты, разная цветовая температура в одной комнате и отсутствие розеток для торшеров и настольных ламп, не продуманных до отделки стен.' }
    ]
  },
  movement: {
    gallery: [
      { id: 'photo-1493809842364-78817add7ffb', en: 'Open walkway in a living area', az: 'Qonaq sahəsində açıq keçid', ru: 'Свободный проход в гостиной' },
      { id: 'photo-1502672260266-1c1ef2d93688', en: 'Furniture that defines zones', az: 'Zonaları ayıran mebel', ru: 'Мебель, зонирующая пространство' },
      { id: 'photo-1505691938895-1758d7feb511', en: 'Clear path to the window', az: 'Pəncərəyə açıq yol', ru: 'Свободный путь к окну' }
    ],
    en: [
      { h: 'Zone, don\'t block', p: 'Use sofas, rugs and shelves to separate areas such as living, dining and work, but always keep one clear route between the entrance, kitchen and bedrooms. Draw the main path on your plan first, then place furniture around it.' },
      { h: 'Key dimensions', p: 'Doors: 80–90 cm wide. Stairs: at least 90 cm wide. Corridors: 100–120 cm. Turning space for a wheelchair: about 150 cm. Chairs at a dining table need 75–90 cm behind them to pull out comfortably.' },
      { h: 'Common mistakes', p: 'Oversized furniture in a small room, doors that hit furniture when opened, placing a sofa directly in the traffic path, and too many small decor items that create visual clutter and block movement.' }
    ],
    az: [
      { h: 'Zonalara bölün, yolu bağlamayın', p: 'Divan, xalça və rəflərlə qonaq, yemək və iş zonalarını ayırın, amma giriş, mətbəx və yataq otaqları arasında həmişə bir açıq yol saxlayın. Əvvəlcə planda əsas yolu çəkin, sonra mebeli onun ətrafında yerləşdirin.' },
      { h: 'Əsas ölçülər', p: 'Qapılar: 80–90 sm. Pilləkən: ən azı 90 sm. Dəhliz: 100–120 sm. Əlillər arabası üçün dönmə sahəsi: təxminən 150 sm. Yemək masasında stulların arxasında rahat çəkilmək üçün 75–90 sm lazımdır.' },
      { h: 'Tez-tez edilən səhvlər', p: 'Kiçik otaqda böyük mebel, açılanda mebelə dəyən qapılar, divanı hərəkət yolunun üstünə qoymaq və vizual qarışıqlıq yaradan çoxlu kiçik dekor əşyaları.' }
    ],
    ru: [
      { h: 'Зонируйте, но не перекрывайте', p: 'Диваны, ковры и стеллажи разделяют зоны гостиной, столовой и рабочего места, но между входом, кухней и спальнями всегда должен оставаться свободный маршрут. Сначала нарисуйте главный путь на плане, затем расставляйте мебель вокруг него.' },
      { h: 'Ключевые размеры', p: 'Двери: 80–90 см. Лестница: не менее 90 см. Коридоры: 100–120 см. Разворот для инвалидной коляски: около 150 см. За стульями у обеденного стола нужно 75–90 см, чтобы удобно отодвигать их.' },
      { h: 'Частые ошибки', p: 'Громоздкая мебель в маленькой комнате, двери, которые упираются в мебель, диван прямо на пути движения и множество мелкого декора, создающего визуальный шум и мешающего проходу.' }
    ]
  },
  color: {
    gallery: [
      { id: 'photo-1618221195710-dd6b41faaea6', en: 'Neutral base with a bold accent', az: 'Neytral baza və parlaq aksent', ru: 'Нейтральная база и яркий акцент' },
      { id: 'photo-1513694203232-719a280e022f', en: 'Warm palette with wood tones', az: 'Ağac tonları ilə isti palitra', ru: 'Тёплая палитра с деревом' },
      { id: 'photo-1522708323590-d24dbb6b0267', en: 'Light colors in a small room', az: 'Kiçik otaqda açıq rənglər', ru: 'Светлые цвета в маленькой комнате' }
    ],
    en: [
      { h: 'Build the palette', p: 'Pick one neutral for walls and floors, one secondary color for furniture and curtains, and one or two accents for cushions, art and decor. Repeat each color at least twice in the room so the palette feels connected.' },
      { h: 'Direction of light', p: 'North-facing rooms get cool, grayish light, so warm tones (cream, sand, soft yellow) balance them. South-facing rooms are warm and bright and handle cool tones (light blue, sage green) well. Always test samples at different times of day.' },
      { h: 'Common mistakes', p: 'Choosing paint from a tiny swatch, using too many strong colors at once, ignoring the color of the floor and large furniture, and painting every room a different color so the home loses a sense of flow.' }
    ],
    az: [
      { h: 'Palitrani qurun', p: 'Divar və döşəmə üçün bir neytral, mebel və pərdələr üçün bir ikinci rəng, yastıq, rəsm və dekor üçün bir-iki aksent seçin. Hər rəngi otaqda ən azı iki dəfə təkrarlayın ki, palitra vahid görünsün.' },
      { h: 'İşığın istiqaməti', p: 'Şimala baxan otaqlarda işıq soyuq və boz olur, ona görə isti tonlar (krem, qum, yumşaq sarı) balans yaradır. Cənuba baxan otaqlar isti və işıqlıdır, soyuq tonlara (açıq mavi, adaçayı yaşılı) yaxşı uyğun gəlir. Nümunələri günün müxtəlif vaxtlarında yoxlayın.' },
      { h: 'Tez-tez edilən səhvlər', p: 'Kiçik nümunədən boya seçmək, eyni anda çoxlu güclü rəng işlətmək, döşəmə və iri mebelin rəngini nəzərə almamaq və hər otağı fərqli rəngə boyayıb evin bütövlüyünü pozmaq.' }
    ],
    ru: [
      { h: 'Составьте палитру', p: 'Выберите один нейтральный цвет для стен и пола, один дополнительный для мебели и штор и один–два акцента для подушек, картин и декора. Повторите каждый цвет в комнате минимум дважды, чтобы палитра ощущалась цельной.' },
      { h: 'Направление света', p: 'В комнатах на север свет холодный и сероватый, поэтому его балансируют тёплые тона (кремовый, песочный, мягкий жёлтый). Южные комнаты тёплые и светлые, им подходят холодные оттенки (голубой, шалфейный зелёный). Проверяйте образцы в разное время суток.' },
      { h: 'Частые ошибки', p: 'Выбор краски по маленькому образцу, слишком много ярких цветов сразу, игнорирование цвета пола и крупной мебели и разные цвета в каждой комнате, из-за чего дом теряет цельность.' }
    ]
  },
  budget: {
    gallery: [
      { id: 'photo-1450101499163-c8848c66ca85', en: 'Compare quotes and contracts', az: 'Təklif və müqavilələri müqayisə edin', ru: 'Сравнивайте предложения и договоры' },
      { id: 'photo-1503387762-592deb58ef4e', en: 'Plan before you build', az: 'Tikməzdən əvvəl planlaşdırın', ru: 'Планируйте до начала работ' },
      { id: 'photo-1560448204-e02f11c3d0e2', en: 'Spend smart on visible finishes', az: 'Görünən bəzəyə ağıllı xərcləyin', ru: 'Разумные траты на видимую отделку' }
    ],
    en: [
      { h: 'Sample budget split', p: 'A common starting point: structure and engineering 35–40%, finishes 25–30%, furniture 20–25%, lighting and decor 5–8%, plus a 10–15% reserve. Adjust the shares to your project, but always write them down before buying.' },
      { h: 'Track every purchase', p: 'Add every item to this app by room, so you see the total cost, cost per m² and the budget left. Use the queue to collect planned purchases and confirm them only when you are ready to buy.' },
      { h: 'Common mistakes', p: 'Starting work without a written estimate, buying finishes before the engineering is done, choosing the cheapest option for hidden work like wiring and waterproofing, and having no reserve for price changes.' }
    ],
    az: [
      { h: 'Nümunə büdcə bölgüsü', p: 'Ümumi başlanğıc: konstruksiya və mühəndislik 35–40%, bəzək materialları 25–30%, mebel 20–25%, işıq və dekor 5–8% və 10–15% ehtiyat. Payları layihənizə uyğunlaşdırın, amma almazdan əvvəl yazılı qeyd edin.' },
      { h: 'Hər alışı izləyin', p: 'Hər məhsulu otaq üzrə bu tətbiqə əlavə edin ki, ümumi xərci, 1 m² xərcini və qalan büdcəni görəsiniz. Planlı alışları növbədə toplayın və yalnız almağa hazır olanda təsdiqləyin.' },
      { h: 'Tez-tez edilən səhvlər', p: 'Yazılı smetasız işə başlamaq, mühəndislik bitməmiş bəzək materialı almaq, elektrik və su izolyasiyası kimi gizli işlərdə ən ucuzunu seçmək və qiymət dəyişikliyi üçün ehtiyatın olmaması.' }
    ],
    ru: [
      { h: 'Пример распределения бюджета', p: 'Типичная отправная точка: конструкции и инженерия 35–40%, отделка 25–30%, мебель 20–25%, свет и декор 5–8% и резерв 10–15%. Подстройте доли под свой проект, но обязательно запишите их до покупок.' },
      { h: 'Записывайте каждую покупку', p: 'Добавляйте каждую позицию в приложение по комнатам, чтобы видеть общую стоимость, цену за м² и остаток бюджета. Используйте очередь для запланированных покупок и подтверждайте их, когда готовы купить.' },
      { h: 'Частые ошибки', p: 'Начало работ без письменной сметы, покупка отделки до завершения инженерных работ, выбор самого дешёвого варианта для скрытых работ (проводка, гидроизоляция) и отсутствие резерва на рост цен.' }
    ]
  }
};

let lang = store.get('ssf_lang', 'en');
if (!T[lang]) lang = 'en';

function t(key, vars) {
  let s = (T[lang] && T[lang][key]) ?? T.en[key] ?? key;
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}
const LOCALES = { az: 'az-AZ', en: 'en-US', ru: 'ru-RU' };
const fmt = n => Number(n).toLocaleString(LOCALES[lang], { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₼';

/* ------------------------- Catalog database ------------------------ */
// Sample prices in AZN (₼) — illustrative only.
const CATALOG = [
  { id: 'construction', names: { az: 'Tikinti', en: 'Construction', ru: 'Строительство' }, subs: [
    { id: 'cement', names: { az: 'Sement və beton', en: 'Cement & Concrete', ru: 'Цемент и бетон' }, items: [
      { n: 'Cement M500 (50 kg)', s: 'Holcim', p: 12 }, { n: 'Cement M400 (50 kg)', s: 'Bazarstore', p: 10.5 }, { n: 'Ready-mix concrete B25 (m³)', s: 'BetonPro', p: 135 }, { n: 'Rebar Ø12 (ton)', s: 'Baku Steel', p: 1450 } ] },
    { id: 'bricks', names: { az: 'Kərpic və bloklar', en: 'Bricks & Blocks', ru: 'Кирпич и блоки' }, items: [
      { n: 'Red brick (1000 pcs)', s: 'Kontakt Home', p: 280 }, { n: 'Aerated block 60×30×20 (m³)', s: 'Ytong', p: 95 }, { n: 'Roof tiles (m²)', s: 'Bramac', p: 24 } ] }
  ] },
  { id: 'engineering', names: { az: 'Mühəndislik', en: 'Engineering', ru: 'Инженерия' }, subs: [
    { id: 'plumbing', names: { az: 'Santexnika', en: 'Plumbing', ru: 'Сантехника' }, items: [
      { n: 'PPR water pipe Ø25 (m)', s: 'Wavin', p: 2.4 }, { n: 'Mixer tap', s: 'Grohe', p: 145 }, { n: 'Mixer tap (economy)', s: 'Bazarstore', p: 62 }, { n: 'Water heater 80 L', s: 'Ariston', p: 420 } ] },
    { id: 'electrical', names: { az: 'Elektrik', en: 'Electrical', ru: 'Электрика' }, items: [
      { n: 'Cable 3×2.5 (100 m)', s: 'Schneider Electric', p: 160 }, { n: 'Switchboard 12 modules', s: 'ABB', p: 75 }, { n: 'Socket & switch set', s: 'Legrand', p: 8.5 } ] },
    { id: 'hvac', names: { az: 'İsitmə və kondisioner', en: 'Heating & Cooling', ru: 'Отопление и климат' }, items: [
      { n: 'Split AC 12000 BTU', s: 'Gree', p: 780 }, { n: 'Split AC 12000 BTU', s: 'Samsung', p: 960 }, { n: 'Panel radiator', s: 'Kermi', p: 210 }, { n: 'Combi boiler 24 kW', s: 'Baxi', p: 1250 } ] }
  ] },
  { id: 'finishes', names: { az: 'Bəzək materialları', en: 'Finishes', ru: 'Отделка' }, subs: [
    { id: 'paint', names: { az: 'Boya', en: 'Paint', ru: 'Краска' }, items: [
      { n: 'Interior paint 10 L', s: 'Dulux', p: 95 }, { n: 'Interior paint 10 L', s: 'Bazarstore', p: 64 }, { n: 'Facade paint 15 L', s: 'Tikkurila', p: 140 }, { n: 'Primer 10 L', s: 'Ceresit', p: 40 } ] },
    { id: 'flooring', names: { az: 'Döşəmə', en: 'Flooring', ru: 'Напольные покрытия' }, items: [
      { n: 'Laminate (m²)', s: 'Quick-Step', p: 28 }, { n: 'Porcelain tile (m²)', s: 'Kale', p: 32 }, { n: 'Oak parquet (m²)', s: 'Barlinek', p: 65 } ] },
    { id: 'doors', names: { az: 'Qapı və pəncərələr', en: 'Doors & Windows', ru: 'Двери и окна' }, items: [
      { n: 'Interior door', s: 'Doorhan', p: 180 }, { n: 'PVC window 120×140', s: 'Rehau', p: 210 }, { n: 'PVC window 120×140', s: 'Veka', p: 190 } ] }
  ] },
  { id: 'furniture', names: { az: 'Mebel', en: 'Furniture', ru: 'Мебель' }, subs: [
    { id: 'living', names: { az: 'Qonaq otağı', en: 'Living room', ru: 'Гостиная' }, items: [
      { n: '3-seater sofa', s: 'IKEA', p: 890 }, { n: '3-seater sofa', s: 'Mobilya Plaza', p: 720 }, { n: 'Coffee table', s: 'IKEA', p: 150 }, { n: 'TV unit', s: 'Mobilya Plaza', p: 320 } ] },
    { id: 'bedroom', names: { az: 'Yataq otağı', en: 'Bedroom', ru: 'Спальня' }, items: [
      { n: 'Bed 160×200', s: 'IKEA', p: 650 }, { n: 'Wardrobe 3-door', s: 'Mobilya Plaza', p: 780 }, { n: 'Orthopedic mattress', s: 'Sleepland', p: 420 } ] },
    { id: 'kitchen', names: { az: 'Mətbəx', en: 'Kitchen', ru: 'Кухня' }, items: [
      { n: 'Kitchen set 3 m', s: 'Mebel Studio', p: 2200 }, { n: 'Dining table', s: 'IKEA', p: 380 }, { n: 'Refrigerator', s: 'Samsung', p: 1100 }, { n: 'Refrigerator', s: 'Beko', p: 840 } ] }
  ] },
  { id: 'lighting', names: { az: 'İşıqlandırma', en: 'Lighting', ru: 'Освещение' }, subs: [
    { id: 'ceiling', names: { az: 'Tavan işıqları', en: 'Ceiling lights', ru: 'Потолочные светильники' }, items: [
      { n: 'LED chandelier', s: 'Philips', p: 230 }, { n: 'LED panel 60×60', s: 'Osram', p: 45 }, { n: 'Spotlight set (6 pcs)', s: 'Yeelight', p: 38 } ] },
    { id: 'lamps', names: { az: 'Lampalar və dekor', en: 'Lamps & decor', ru: 'Лампы и декор' }, items: [
      { n: 'Floor lamp', s: 'IKEA', p: 85 }, { n: 'Table lamp', s: 'Philips', p: 42 }, { n: 'LED strip 5 m', s: 'Govee', p: 28 } ] }
  ] }
];
const findCat = id => CATALOG.find(c => c.id === id);
const findSub = (cid, sid) => findCat(cid).subs.find(s => s.id === sid);

/* ---------- extra catalog, product index and ready sets ---------- */
const addItems = (cid, sid, arr) => findSub(cid, sid).items.push(...arr);
addItems('furniture', 'living', [
  { n: 'Armchair', s: 'IKEA', p: 310 }, { n: 'Armchair', s: 'Mobilya Plaza', p: 260 },
  { n: 'Bookshelf', s: 'IKEA', p: 180 }, { n: 'Bookshelf', s: 'Mobilya Plaza', p: 150 }]);
addItems('engineering', 'hvac', [
  { n: 'Underfloor heating mat (m²)', s: 'Devi', p: 48 }, { n: 'Underfloor heating mat (m²)', s: 'Ensto', p: 38 }]);
findCat('furniture').subs.push({ id: 'office', names: { az: 'Ev ofisi', en: 'Home office', ru: 'Домашний офис' }, items: [
  { n: 'Desk', s: 'IKEA', p: 210 }, { n: 'Desk', s: 'Mobilya Plaza', p: 175 },
  { n: 'Office chair', s: 'IKEA', p: 160 }, { n: 'Office chair', s: 'Sleepland', p: 190 }] });
findCat('finishes').subs.push({ id: 'walls', names: { az: 'Divar örtükləri', en: 'Wall finishes', ru: 'Отделка стен' }, items: [
  { n: 'Decorative plaster 25 kg', s: 'Ceresit', p: 28 }, { n: 'Decorative plaster 25 kg', s: 'Knauf', p: 34 },
  { n: 'Wallpaper roll', s: 'Erismann', p: 22 }, { n: 'Wallpaper roll', s: 'Rasch', p: 35 }] });

CATALOG.push(
  { id: 'bathroom', names: { az: 'Hamam və sanitar', en: 'Bathroom', ru: 'Ванная' }, subs: [
    { id: 'sanitary', names: { az: 'Sanitar avadanlıq', en: 'Sanitary ware', ru: 'Сантехнические изделия' }, items: [
      { n: 'Bathtub 170 cm', s: 'Roca', p: 520 }, { n: 'Bathtub 170 cm', s: 'Cersanit', p: 410 },
      { n: 'Toilet wall-hung', s: 'Roca', p: 290 }, { n: 'Toilet wall-hung', s: 'Cersanit', p: 210 },
      { n: 'Washbasin with cabinet', s: 'IKEA', p: 240 }, { n: 'Washbasin with cabinet', s: 'Roca', p: 330 },
      { n: 'Shower enclosure 90×90', s: 'Radaway', p: 380 }, { n: 'Shower enclosure 90×90', s: 'Ravak', p: 450 }] }] },
  { id: 'decor', names: { az: 'Dekor və tekstil', en: 'Decor & textiles', ru: 'Декор и текстиль' }, subs: [
    { id: 'textiles', names: { az: 'Tekstil', en: 'Textiles', ru: 'Текстиль' }, items: [
      { n: 'Curtains (pair)', s: 'IKEA', p: 65 }, { n: 'Curtains (pair)', s: 'Zara Home', p: 140 },
      { n: 'Area rug 200×300', s: 'IKEA', p: 190 }, { n: 'Area rug 200×300', s: 'Carpet Land', p: 260 }] },
    { id: 'wall', names: { az: 'Divar dekoru', en: 'Wall decor', ru: 'Декор стен' }, items: [
      { n: 'Wall mirror', s: 'IKEA', p: 70 }, { n: 'Wall mirror', s: 'Mobilya Plaza', p: 110 }] }] },
  { id: 'smart', names: { az: 'Ağıllı ev və təhlükəsizlik', en: 'Smart home & security', ru: 'Умный дом и безопасность' }, subs: [
    { id: 'security', names: { az: 'Təhlükəsizlik', en: 'Security', ru: 'Безопасность' }, items: [
      { n: 'Security camera', s: 'Hikvision', p: 85 }, { n: 'Security camera', s: 'Dahua', p: 70 },
      { n: 'Smart lock', s: 'Yale', p: 210 },
      { n: 'Smoke detector', s: 'Xiaomi', p: 25 }, { n: 'Smoke detector', s: 'Bosch', p: 40 }] },
    { id: 'control', names: { az: 'Ağıllı idarəetmə', en: 'Smart control', ru: 'Умное управление' }, items: [
      { n: 'Smart thermostat', s: 'Tuya', p: 55 }, { n: 'Smart thermostat', s: 'Google Nest', p: 190 }] }] },
  { id: 'outdoor', names: { az: 'Həyət və bağ', en: 'Outdoor & garden', ru: 'Двор и сад' }, subs: [
    { id: 'garden', names: { az: 'Bağ', en: 'Garden', ru: 'Сад' }, items: [
      { n: 'Garden bench', s: 'Bazarstore', p: 120 },
      { n: 'Outdoor floodlight', s: 'Philips', p: 65 }, { n: 'Outdoor floodlight', s: 'Osram', p: 48 },
      { n: 'Gas grill', s: 'Weber', p: 520 }, { n: 'Gas grill', s: 'Char-Broil', p: 380 }] }] }
);

// flat list of every product: used by search, quick picks and ready sets
const CAT_INDEX = [];
CATALOG.forEach(c => c.subs.forEach(s => s.items.forEach((p, idx) =>
  CAT_INDEX.push({ catId: c.id, subId: s.id, idx, n: p.n, s: p.s, p: p.p }))));
const findProduct = (n, s) => CAT_INDEX.find(x => x.n === n && x.s === s);

const PACKS = [
  { id: 'bedroom', names: { az: 'Yataq otağı dəsti', en: 'Bedroom set', ru: 'Набор для спальни' },
    items: [['Bed 160×200', 'IKEA', 1], ['Orthopedic mattress', 'Sleepland', 1], ['Wardrobe 3-door', 'Mobilya Plaza', 1], ['Table lamp', 'Philips', 2], ['Split AC 12000 BTU', 'Gree', 1]] },
  { id: 'living', names: { az: 'Qonaq otağı dəsti', en: 'Living room set', ru: 'Набор для гостиной' },
    items: [['3-seater sofa', 'Mobilya Plaza', 1], ['Coffee table', 'IKEA', 1], ['TV unit', 'Mobilya Plaza', 1], ['Floor lamp', 'IKEA', 1], ['LED chandelier', 'Philips', 1], ['Area rug 200×300', 'IKEA', 1]] },
  { id: 'kitchen', names: { az: 'Mətbəx üçün əsas dəst', en: 'Kitchen essentials', ru: 'Кухня: основное' },
    items: [['Kitchen set 3 m', 'Mebel Studio', 1], ['Refrigerator', 'Beko', 1], ['Dining table', 'IKEA', 1], ['Spotlight set (6 pcs)', 'Yeelight', 1], ['Mixer tap (economy)', 'Bazarstore', 1]] },
  { id: 'bath', names: { az: 'Hamam üçün əsas dəst', en: 'Bathroom essentials', ru: 'Ванная: основное' },
    items: [['Bathtub 170 cm', 'Cersanit', 1], ['Toilet wall-hung', 'Cersanit', 1], ['Washbasin with cabinet', 'IKEA', 1], ['Mixer tap', 'Grohe', 1], ['Water heater 80 L', 'Ariston', 1]] },
  { id: 'office', names: { az: 'Ev ofisi dəsti', en: 'Home office set', ru: 'Набор для домашнего офиса' },
    items: [['Desk', 'IKEA', 1], ['Office chair', 'IKEA', 1], ['Bookshelf', 'IKEA', 1], ['Table lamp', 'Philips', 1]] },
  { id: 'electric', names: { az: 'Elektrik əsasları', en: 'Electrical basics', ru: 'Электрика: основное' },
    items: [['Cable 3×2.5 (100 m)', 'Schneider Electric', 2], ['Switchboard 12 modules', 'ABB', 1], ['Socket & switch set', 'Legrand', 10]] },
  { id: 'paint', names: { az: 'Boyama dəsti', en: 'Painting kit', ru: 'Набор для покраски' },
    items: [['Interior paint 10 L', 'Bazarstore', 3], ['Primer 10 L', 'Ceresit', 2]] },
  { id: 'secure', names: { az: 'Təhlükəsizlik dəsti', en: 'Safety & security kit', ru: 'Набор безопасности' },
    items: [['Security camera', 'Dahua', 2], ['Smart lock', 'Yale', 1], ['Smoke detector', 'Bosch', 2], ['Smart thermostat', 'Tuya', 1]] }
];

/* ------------------------------ State ------------------------------ */
const state = {
  user: null,
  house: null,        // {floors, rooms, area, budget, roomList:[{id, floor, type, name}]}
  items: [],          // {uid, catId, subId, name, store, price, qty, roomId, status, note, pos, ...}
  uid: 1,
  rooms: [],          // {id, floor, n, type, name}
  graph: new Graph(),
  queue: new Queue(),
  undo: new Stack(),
  redo: new Stack(),
  history: new LinkedList(60),
  search: null,       // Set of uids or null
  timers: [],
  authMode: 'login',
  openTip: null
};

/* ---------- room types, names and per-floor layout ---------- */
const RTYPES = [
  { id: 'living',   icon: '🛋️', w: 1.7, n: { en: 'Living room',        az: 'Qonaq otağı',        ru: 'Гостиная' } },
  { id: 'kitchen',  icon: '🍳', w: 1.2, n: { en: 'Kitchen',            az: 'Mətbəx',             ru: 'Кухня' } },
  { id: 'dining',   icon: '🍽️', w: 1.2, n: { en: 'Dining room',        az: 'Yemək otağı',        ru: 'Столовая' } },
  { id: 'master',   icon: '🛏️', w: 1.5, n: { en: 'Master bedroom',     az: 'Əsas yataq otağı',   ru: 'Главная спальня' } },
  { id: 'bedroom',  icon: '🛌', w: 1.2, n: { en: 'Bedroom',            az: 'Yataq otağı',        ru: 'Спальня' } },
  { id: 'kids',     icon: '🧸', w: 1.1, n: { en: "Children's bedroom", az: 'Uşaq otağı',         ru: 'Детская' } },
  { id: 'guest',    icon: '🧳', w: 1.1, n: { en: 'Guest room',         az: 'Qonaq yataq otağı',  ru: 'Гостевая' } },
  { id: 'bathroom', icon: '🛁', w: .8,  n: { en: 'Bathroom',           az: 'Hamam otağı',        ru: 'Ванная' } },
  { id: 'toilet',   icon: '🚽', w: .5,  n: { en: 'Toilet (WC)',        az: 'Tualet',             ru: 'Туалет' } },
  { id: 'hallway',  icon: '🚪', w: .8,  n: { en: 'Hallway',            az: 'Dəhliz',             ru: 'Прихожая' } },
  { id: 'office',   icon: '💻', w: 1,   n: { en: 'Home office',        az: 'Ev ofisi',           ru: 'Кабинет' } },
  { id: 'laundry',  icon: '🧺', w: .7,  n: { en: 'Laundry room',       az: 'Camaşırxana',        ru: 'Постирочная' } },
  { id: 'storage',  icon: '📦', w: .6,  n: { en: 'Storage room',       az: 'Anbar',              ru: 'Кладовая' } },
  { id: 'garage',   icon: '🚗', w: 1.7, n: { en: 'Garage',             az: 'Qaraj',              ru: 'Гараж' } },
  { id: 'balcony',  icon: '🌇', w: .8,  n: { en: 'Balcony',            az: 'Balkon',             ru: 'Балкон' } },
  { id: 'other',    icon: '🏠', w: 1,   n: { en: 'Room',               az: 'Otaq',               ru: 'Комната' } }
];
const RT = id => RTYPES.find(x => x.id === id) || RTYPES[RTYPES.length - 1];
const typeLabel = id => (id === 'other' ? t('rtOther') : RT(id).n[lang]);
const roomById = id => state.rooms.find(r => r.id === id);
let NAMES = {}, BASE = {};

// display names for the rooms of ONE floor: custom name, or the type name (numbered if repeated)
function floorNames(list) {
  const cnt = {}, seen = {};
  list.forEach(r => { if (!r.name) cnt[r.type] = (cnt[r.type] || 0) + 1; });
  return list.map(r => {
    if (r.name) return r.name;
    const base = r.type === 'other' ? t('room') : RT(r.type).n[lang];
    if (cnt[r.type] > 1) { seen[r.type] = (seen[r.type] || 0) + 1; return base + ' ' + seen[r.type]; }
    return base;
  });
}
// BASE = name inside its floor, NAMES = house-wide unique name (adds the floor when two floors share a name)
function refreshRoomNames() {
  NAMES = {}; BASE = {};
  const h = state.house; if (!h) return;
  for (let f = 1; f <= h.floors; f++) {
    const fr = state.rooms.filter(r => r.floor === f);
    floorNames(fr).forEach((nm, i) => { BASE[fr[i].id] = nm; });
  }
  const cnt = {}; Object.values(BASE).forEach(n => { cnt[n] = (cnt[n] || 0) + 1; });
  state.rooms.forEach(r => { NAMES[r.id] = cnt[BASE[r.id]] > 1 ? `${BASE[r.id]} (${t('floor')} ${r.floor})` : BASE[r.id]; });
}
const roomName = id => NAMES[id] || t('room');
const roomBase = id => BASE[id] || t('room');
const roomIcon = id => { const r = roomById(id); return r ? RT(r.type).icon : '🏠'; };

// area of every room: the floor area is shared by room type (a living room is bigger than a bathroom)
function roomAreas() {
  const out = {}, h = state.house, fa = h.area / h.floors;
  for (let f = 1; f <= h.floors; f++) {
    const fr = state.rooms.filter(r => r.floor === f), sum = fr.reduce((s, r) => s + RT(r.type).w, 0) || 1;
    fr.forEach(r => { out[r.id] = fa * RT(r.type).w / sum; });
  }
  return out;
}

const total = () => state.items.reduce((s, i) => s + i.price * i.qty, 0);

function log(key, params = {}) { state.history.prepend({ key, params, time: new Date() }); renderHistory(); }

function toast(msg, type = 'ok') {
  const el = document.createElement('div');
  el.className = 'toast ' + type; el.textContent = msg;
  $('#toast').appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

/* --------------------------- Persistence --------------------------- */
const dataKey = () => 'ssf_data_' + state.user.email;
function save() { if (state.user) store.set(dataKey(), { house: state.house, items: state.items, uid: state.uid }); }

/* -------------------------- House & graph -------------------------- */
function buildRooms() {
  const h = state.house, byFloor = Array.from({ length: h.floors }, () => []);
  state.rooms = []; state.graph = new Graph();
  h.roomList.forEach((rm, i) => {
    const r = { id: rm.id, floor: rm.floor, n: i + 1, type: rm.type, name: rm.name || '' };
    state.rooms.push(r); byFloor[r.floor - 1].push(r); state.graph.addNode(r.id);
  });
  // Neighbors: corridor chain on each floor (ring if >= 3 rooms), stairs link floors
  byFloor.forEach((list, idx) => {
    for (let i = 0; i < list.length - 1; i++) state.graph.addEdge(list[i].id, list[i + 1].id);
    if (list.length >= 3) state.graph.addEdge(list[list.length - 1].id, list[0].id);
    if (idx < byFloor.length - 1 && list.length && byFloor[idx + 1].length) state.graph.addEdge(list[0].id, byFloor[idx + 1][0].id);
  });
  // Re-home items whose room no longer exists
  state.items.forEach(it => { if (!state.graph.adj.has(it.roomId)) { it.roomId = state.rooms[0].id; it.pos = null; } });
  refreshRoomNames();
}

/* ------------------------------ Views ------------------------------ */
function showView(name) {
  $('#authView').hidden = name !== 'auth';
  $('#setupView').hidden = name !== 'setup';
  $('#dashView').hidden = name !== 'dash';
  $('#userChip').hidden = name === 'auth';
  $('#btnEditHouse').hidden = name !== 'dash';
  document.body.classList.toggle('is-dash', name === 'dash');
  document.body.classList.toggle('is-auth', name !== 'dash');
  enterView(name);                                   // page transition
  if (name === 'setup') prepareSetup();
  if (name === 'dash') { resetCounters(); replayReveal(); renderAll(); }
}

/* ------------------------------ Auth ------------------------------- */
async function hashPw(p) {
  try {
    if (window.crypto && crypto.subtle) {
      const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(p));
      return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
    }
  } catch (e) { /* fallthrough */ }
  return btoa(unescape(encodeURIComponent(p)));
}

function setAuthMode(mode) {
  state.authMode = mode;
  $('#tabLogin').classList.toggle('active', mode === 'login');
  $('#tabRegister').classList.toggle('active', mode === 'register');
  $('#nameGroup').hidden = mode === 'login';
  $('#authTitle').textContent = t(mode === 'login' ? 'authWelcomeLogin' : 'authWelcomeRegister');
  $('#authSubmit').textContent = t(mode === 'login' ? 'loginBtn' : 'registerBtn');
  $('#authMsg').textContent = '';
}

async function handleAuth(e) {
  e.preventDefault();
  const name = $('#authName').value.trim(), email = $('#authEmail').value.trim().toLowerCase(), pass = $('#authPass').value;
  const msg = $('#authMsg'); msg.className = 'form-msg';
  const users = store.get('ssf_users', {});

  if (state.authMode === 'register' && !name) return (msg.textContent = t('errName'));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return (msg.textContent = t('errEmail'));
  if (pass.length < 4) return (msg.textContent = t('errPass'));
  const h = await hashPw(pass);

  if (state.authMode === 'register') {
    if (users[email]) return (msg.textContent = t('errExists'));
    users[email] = { name, pass: h }; store.set('ssf_users', users);
    toast(t('okRegistered'));
    loginUser(email, name);
  } else {
    if (!users[email] || users[email].pass !== h) return (msg.textContent = t('errCreds'));
    loginUser(email, users[email].name);
  }
}

function loginUser(email, name) {
  state.user = { email, name };
  store.set('ssf_session', email);
  $('#userName').textContent = email;          // show the e-mail address in the top bar
  const d = store.get('ssf_data_' + email);
  state.queue.clear(); state.undo.clear(); state.redo.clear(); state.history = new LinkedList(60); state.search = null;
  if (d && d.house) {
    state.house = d.house; ensureRoomList(state.house);      // old saves get suggested room types
    state.items = d.items || []; state.uid = d.uid || 1;
    buildRooms(); populateAddForm(); showView('dash');
  } else {
    state.house = null; state.items = []; state.uid = 1; showView('setup');
  }
  $('#authForm').reset();
}

function logout() {
  clearTimers();
  state.user = null; store.set('ssf_session', null);
  showView('auth'); setAuthMode('login');
}

/* --------------------------- House setup --------------------------- */
const SETUP = { plan: [], touched: false };       // plan[floorIndex] = [{ id, type, name }]
const DEF_TYPES = {
  single: ['living', 'kitchen', 'master', 'bathroom', 'kids', 'hallway', 'dining', 'office', 'laundry', 'storage'],
  ground: ['living', 'kitchen', 'bathroom', 'dining', 'hallway', 'office', 'guest', 'laundry', 'storage', 'garage'],
  upper:  ['master', 'kids', 'bathroom', 'bedroom', 'office', 'balcony', 'guest', 'storage']
};
function defaultType(fi, floors, i) {
  const list = floors === 1 ? DEF_TYPES.single : fi === 0 ? DEF_TYPES.ground : DEF_TYPES.upper;
  return list[i] || 'other';
}
function evenCounts(floors, total) {
  const base = Math.floor(total / floors), extra = total % floors;
  return Array.from({ length: floors }, (_, i) => base + (i < extra ? 1 : 0));
}
function autoPlan(floors, total) {
  return evenCounts(floors, total).map((c, fi) =>
    Array.from({ length: c }, (_, i) => ({ id: null, type: defaultType(fi, floors, i), name: '' })));
}
function planFromHouse(h) {
  const plan = Array.from({ length: h.floors }, () => []);
  h.roomList.forEach(r => plan[r.floor - 1].push({ id: r.id, type: r.type, name: r.name || '' }));
  return plan;
}
function ensureRoomList(h) {                       // houses saved before room types existed
  if (h.roomList && h.roomList.length) return;
  let n = 0;
  h.roomList = autoPlan(h.floors, h.rooms).flatMap((rooms, fi) =>
    rooms.map(r => ({ id: 'R' + (++n), floor: fi + 1, type: r.type, name: '' })));
}

function prepareSetup() {
  const h = state.house;
  if (h) {
    ensureRoomList(h);
    SETUP.plan = planFromHouse(h); SETUP.touched = true;
    $('#setFloors').value = h.floors; $('#setRooms').value = h.roomList.length;
    $('#setArea').value = h.area; $('#setBudget').value = h.budget || '';
  } else {
    $('#setFloors').value = 2; $('#setRooms').value = 6; $('#setArea').value = 120; $('#setBudget').value = '';
    SETUP.plan = autoPlan(2, 6); SETUP.touched = false;
  }
  $('#btnSetupCancel').hidden = !h;
  $('#setupMsg').textContent = '';
  renderFloorEditors();
}
function openSetup() { showView('setup'); }

const syncTotal = () => { $('#setRooms').value = SETUP.plan.flat().length; };

function onFloorsChange() {
  const f = clampN(parseInt($('#setFloors').value, 10) || 1, 1, 5);
  $('#setFloors').value = f;
  if (f === SETUP.plan.length) return;
  const flat = SETUP.plan.flat(), total = Math.max(flat.length, f);
  if (!SETUP.touched) SETUP.plan = autoPlan(f, total);
  else {                                           // keep every room (type + name), just spread them over the new floors
    while (flat.length < total) flat.push({ id: null, type: 'other', name: '' });
    let k = 0;
    SETUP.plan = evenCounts(f, total).map(c => { const part = flat.slice(k, k + c); k += c; return part; });
  }
  renderFloorEditors();
}
function onRoomsChange() {
  const f = SETUP.plan.length;
  const total = clampN(parseInt($('#setRooms').value, 10) || f, f, 60);
  $('#setRooms').value = total;
  if (total === SETUP.plan.flat().length) return;
  if (!SETUP.touched) SETUP.plan = autoPlan(f, total);
  else {
    while (SETUP.plan.flat().length < total) {     // add to the floor with the fewest rooms
      let fi = 0; SETUP.plan.forEach((r, i) => { if (r.length < SETUP.plan[fi].length) fi = i; });
      SETUP.plan[fi].push({ id: null, type: defaultType(fi, f, SETUP.plan[fi].length), name: '' });
    }
    while (SETUP.plan.flat().length > total) {     // remove from the floor with the most rooms
      let fi = 0; SETUP.plan.forEach((r, i) => { if (r.length >= SETUP.plan[fi].length) fi = i; });
      SETUP.plan[fi].pop();
    }
  }
  renderFloorEditors();
}
function addRoomTo(fi) {
  if (SETUP.plan.flat().length >= 60) return toast(t('errMaxRooms'), 'warn');
  SETUP.plan[fi].push({ id: null, type: defaultType(fi, SETUP.plan.length, SETUP.plan[fi].length), name: '' });
  SETUP.touched = true; renderFloorEditors();
}
function removeRoomFrom(fi, ri) {
  if (SETUP.plan[fi].length <= 1) return toast(t('errFloorKeep'), 'warn');
  SETUP.plan[fi].splice(ri, 1);
  SETUP.touched = true; renderFloorEditors();
}

function fillTypeSelect(sel, value) {
  fillSelect(sel, RTYPES.map(x => ({ v: x.id, l: x.icon + ' ' + typeLabel(x.id) })), false);
  sel.value = value;
}
function updateFloorMeta() {
  const area = parseFloat($('#setArea').value) || 0, f = SETUP.plan.length;
  $$('#floorEditors .fe-meta').forEach(el => {
    const n = SETUP.plan[Number(el.dataset.fi)].length;
    el.textContent = t('floorMeta', { n, area: area && f ? (area / f).toFixed(1) : '—' });
  });
}
function renderSetupSummary() {
  const box = $('#setupSummary'); if (!box) return;
  box.innerHTML = '';
  const all = SETUP.plan.flat(), cnt = new Map();
  all.forEach(r => cnt.set(r.type, (cnt.get(r.type) || 0) + 1));
  const s = document.createElement('strong'); s.textContent = t('setupTotal', { n: all.length, f: SETUP.plan.length });
  const chips = document.createElement('div'); chips.className = 'chips';
  RTYPES.forEach(x => {
    if (!cnt.has(x.id)) return;
    const c = document.createElement('span'); c.className = 'chip static';
    c.textContent = `${x.icon} ${typeLabel(x.id)} × ${cnt.get(x.id)}`; chips.appendChild(c);
  });
  box.append(s, chips);
}
function renderFloorEditors() {
  const box = $('#floorEditors'); if (!box) return;
  box.innerHTML = '';
  SETUP.plan.forEach((rooms, fi) => {
    const names = floorNames(rooms);
    const sec = document.createElement('section'); sec.className = 'fe';

    const head = document.createElement('div'); head.className = 'fe-head';
    const badge = document.createElement('span'); badge.className = 'fe-badge'; badge.textContent = fi + 1;
    const ttl = document.createElement('strong'); ttl.textContent = t('floor') + ' ' + (fi + 1);
    const meta = document.createElement('em'); meta.className = 'fe-meta'; meta.dataset.fi = fi;
    const add = document.createElement('button'); add.type = 'button'; add.className = 'btn mini'; add.textContent = '+ ' + t('addRoom');
    add.addEventListener('click', () => addRoomTo(fi));
    head.append(badge, ttl, meta, add); sec.appendChild(head);

    rooms.forEach((rm, ri) => {
      const row = document.createElement('div'); row.className = 'fe-row';
      const num = document.createElement('span'); num.className = 'fe-n'; num.textContent = ri + 1;
      const sel = document.createElement('select'); sel.className = 'fe-type'; fillTypeSelect(sel, rm.type);
      const inp = document.createElement('input'); inp.type = 'text'; inp.className = 'fe-name'; inp.maxLength = 30;
      inp.value = names[ri]; inp.placeholder = t('roomNamePh'); inp.setAttribute('aria-label', t('roomNamePh'));
      inp.classList.toggle('auto', !rm.name);
      const del = document.createElement('button'); del.type = 'button'; del.className = 'fe-x'; del.textContent = '×'; del.title = '×';

      const autoNow = () => floorNames(rooms.map((x, i) => (i === ri ? { ...x, name: '' } : x)))[ri];
      sel.addEventListener('change', () => { rm.type = sel.value; SETUP.touched = true; renderFloorEditors(); });
      inp.addEventListener('input', () => {
        const v = inp.value.trim();
        rm.name = v && v !== autoNow() ? v : '';   // same as the automatic name = not customised
        inp.classList.toggle('auto', !rm.name); SETUP.touched = true;
      });
      inp.addEventListener('blur', () => { if (!inp.value.trim()) { rm.name = ''; inp.value = autoNow(); inp.classList.add('auto'); } });
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } });
      del.addEventListener('click', () => removeRoomFrom(fi, ri));

      row.append(num, sel, inp, del); sec.appendChild(row);
    });
    box.appendChild(sec);
  });
  syncTotal(); updateFloorMeta(); renderSetupSummary();
}

function handleSetup(e) {
  e.preventDefault();
  onFloorsChange(); onRoomsChange();               // make sure the number fields and the editor agree
  const floors = SETUP.plan.length, total = SETUP.plan.flat().length;
  const area = parseFloat($('#setArea').value), budget = parseFloat($('#setBudget').value) || 0;
  const msg = $('#setupMsg');
  if (!(floors >= 1 && floors <= 5) || !(area > 0) || budget < 0) return (msg.textContent = t('errHouse'));
  if (SETUP.plan.some(f => !f.length)) return (msg.textContent = t('errFloorEmpty'));
  if (total > 60) return (msg.textContent = t('errMaxRooms'));
  msg.textContent = '';

  // stable room ids: rooms that already existed keep theirs, so their items stay attached
  const old = state.house, oldFloorOf = {};
  state.rooms.forEach(r => { oldFloorOf[r.id] = r.floor; });
  let next = 0; const bump = id => { const n = parseInt(String(id).slice(1), 10); if (n > next) next = n; };
  if (old && old.roomList) old.roomList.forEach(r => bump(r.id));
  SETUP.plan.flat().forEach(r => { if (r.id) bump(r.id); });
  const roomList = [];
  SETUP.plan.forEach((rooms, fi) => rooms.forEach(rm => roomList.push({
    id: rm.id || 'R' + (++next), floor: fi + 1, type: rm.type, name: (rm.name || '').trim().slice(0, 30)
  })));

  state.house = { floors, rooms: roomList.length, area, budget, roomList };

  // items of removed rooms move to the first room of the same floor
  const ids = new Set(roomList.map(r => r.id)); let moved = 0;
  const rehome = it => {
    if (ids.has(it.roomId)) return;
    const f = Math.min(oldFloorOf[it.roomId] || 1, floors);
    it.roomId = (roomList.find(r => r.floor === f) || roomList[0]).id; it.pos = null; moved++;
  };
  state.items.forEach(rehome); state.queue.toArray().forEach(rehome);
  state.undo.clear(); state.redo.clear();

  buildRooms(); populateAddForm(); save();
  log('l_house', { floors, rooms: roomList.length, area });
  if (moved) toast(t('movedItems', { n: moved }), 'warn');
  toast(t('houseSaved'));
  showView('dash');
}

function initSetupForm() {
  $('#setFloors').addEventListener('change', onFloorsChange);
  $('#setRooms').addEventListener('change', onRoomsChange);
  $('#setArea').addEventListener('input', updateFloorMeta);
  $('#btnAutoRooms').addEventListener('click', () => {
    SETUP.plan = autoPlan(SETUP.plan.length, SETUP.plan.flat().length); SETUP.touched = false; renderFloorEditors();
  });
  $('#btnSetupCancel').addEventListener('click', () => showView('dash'));
  $('#btnEditRooms').addEventListener('click', openSetup);
}

/* -------------------------- Add-item helpers ----------------------- */
function fillSelect(sel, options, keep) {
  const prev = keep ? sel.value : null;
  sel.innerHTML = options.map(o => `<option value="${esc(o.v)}">${esc(o.l)}</option>`).join('');
  if (prev && options.some(o => o.v === prev)) sel.value = prev;
}
function populateRooms(keep) {
  const f = parseInt($('#selFloor').value, 10);
  fillSelect($('#selRoom'), state.rooms.filter(r => r.floor === f).map(r => ({ v: r.id, l: roomIcon(r.id) + ' ' + roomBase(r.id) })), keep);
}

/* ---------------------------- Actions ------------------------------ */
function commitAdd(item, logKey = 'l_add') {
  item.uid = state.uid++;
  state.items.push(item);
  state.undo.push({ type: 'add', item }); state.redo.clear();
  log(logKey, { name: item.name, qty: item.qty, roomId: item.roomId });
  afterChange();
  if (state.house.budget && total() > state.house.budget) toast(t('overBudgetAlert', { sum: fmt(total() - state.house.budget) }), 'warn');
}
function removeItem(uid) {
  const idx = state.items.findIndex(i => i.uid === uid);
  if (idx < 0) return;
  const [item] = state.items.splice(idx, 1);
  state.undo.push({ type: 'remove', item, index: idx }); state.redo.clear();
  log('l_remove', { name: item.name, roomId: item.roomId });
  toast(t('okRemoved', { name: item.name }));
  afterChange();
}
function afterChange() { state.search = null; $('#searchInfo').textContent = ''; save(); renderAll(); }

function confirmNext() {
  if (state.queue.isEmpty()) return toast(t('errQueueEmpty'), 'warn');
  const it = state.queue.dequeue();              // FIFO
  commitAdd(it, 'l_confirm');
  toast(t('okProcessed', { name: it.name }));
  renderQueue();
}
function processAll() {
  if (state.queue.isEmpty()) return toast(t('errQueueEmpty'), 'warn');
  while (!state.queue.isEmpty()) { const it = state.queue.dequeue(); commitAdd(it, 'l_confirm'); }
  renderQueue();
}

function applySnap(list) {
  list.forEach(s => {
    const it = state.items.find(i => i.uid === s.uid);
    if (it) { it.roomId = s.roomId; it.pos = s.pos ? { ...s.pos } : null; }
  });
}
function undoText(a) {
  if (a.type === 'move' || a.type === 'batch') return a.label || t('u_move', { name: a.name });
  return t(a.type === 'add' ? 'u_add' : 'u_remove', { name: a.item.name });
}
function doUndo() {
  if (state.undo.isEmpty()) return toast(t('nothingUndo'), 'warn');
  const a = state.undo.pop();
  if (a.type === 'add') state.items = state.items.filter(i => i.uid !== a.item.uid);
  else if (a.type === 'batch') { const ids = new Set(a.items.map(i => i.uid)); state.items = state.items.filter(i => !ids.has(i.uid)); }
  else if (a.type === 'move') applySnap(a.before);
  else state.items.splice(Math.min(a.index, state.items.length), 0, a.item);
  state.redo.push(a);
  log('l_undo', { text: undoText(a) });
  afterChange();
}
function doRedo() {
  if (state.redo.isEmpty()) return toast(t('nothingRedo'), 'warn');
  const a = state.redo.pop();
  if (a.type === 'add') state.items.push(a.item);
  else if (a.type === 'batch') a.items.forEach(i => state.items.push(i));
  else if (a.type === 'move') applySnap(a.after);
  else state.items = state.items.filter(i => i.uid !== a.item.uid);
  state.undo.push(a);
  log('l_redo', { text: undoText(a) });
  afterChange();
}

function doSearch() {
  const q = $('#inSearch').value.trim();
  if (!q) { state.search = null; $('#searchInfo').textContent = t('searchCleared'); renderTable(); return; }
  const res = linearSearch(state.items, q);
  state.search = new Set(res.map(r => r.uid));
  $('#searchInfo').textContent = res.length ? t('found', { n: res.length, q }) : t('notFound', { q });
  log('l_search', { q, n: res.length });
  renderTable();
  if (res.length) $('#itemsTable').scrollIntoView({ behavior: 'smooth', block: 'center' });
}
function doSort() {
  if (!state.items.length) return toast(t('needItems'), 'warn');
  state.items = bubbleSort(state.items, (a, b) => a.name.localeCompare(b.name, LOCALES[lang]));
  save(); log('l_sort'); toast(t('sorted')); renderTable();
}

/* --------------------------- Smart control ------------------------- */
function smartAnalysis() {
  if (!state.items.length) return toast(t('needItems'), 'warn');
  const out = $('#smartOut'); const sum = total(), h = state.house;
  const perRoom = new Map(state.rooms.map(r => [r.id, 0]));
  state.items.forEach(i => perRoom.set(i.roomId, (perRoom.get(i.roomId) || 0) + i.qty));
  const empty = state.rooms.filter(r => perRoom.get(r.id) === 0).map(r => roomName(r.id));
  let busiest = null;
  perRoom.forEach((n, id) => { if (!busiest || n > busiest.n) busiest = { id, n }; });

  // Cheapest store for the same product (linear scan), ranked by saving (bubble sort)
  const sugg = [];
  state.items.forEach(it => {
    if (it.custom) return;
    const same = findSub(it.catId, it.subId).items.filter(p => p.n === it.name);   // same product, other stores
    let best = same[0];
    for (let i = 1; i < same.length; i++) if (same[i].p < best.p) best = same[i];
    if (!best) return;
    const sv = ((it.listPrice ?? it.price) - best.p) * it.qty;
    if (sv > 0.009) sugg.push({ it, best, sv });
  });
  const ranked = bubbleSort(sugg, (a, b) => b.sv - a.sv);
  const saveTotal = ranked.reduce((s, x) => s + x.sv, 0);

  let html = `<h4>${t('rep_title')}</h4><ul>`;
  html += `<li>${t('rep_total', { v: fmt(sum) })}</li>`;
  html += `<li>${t('rep_perm2', { v: fmt(sum / h.area) })}</li>`;
  html += `<li>${t('rep_areaRoom', { v: (h.area / h.rooms).toFixed(1) })}</li>`;
  html += empty.length ? `<li class="bad">${t('rep_empty', { v: esc(empty.join(', ')) })}</li>` : `<li class="good">${t('rep_noEmpty')}</li>`;
  if (busiest && busiest.n > 0) html += `<li>${t('rep_busiest', { room: esc(roomName(busiest.id)), n: busiest.n })}</li>`;
  if (h.budget) {
    const diff = h.budget - sum;
    html += diff >= 0 ? `<li class="good">${t('rep_budgetOk', { v: fmt(diff) })}</li>` : `<li class="bad">${t('rep_budgetOver', { v: fmt(-diff) })}</li>`;
  } else html += `<li>${t('rep_noBudget')}</li>`;
  html += ranked.length ? `<li>${t('rep_savings', { v: fmt(saveTotal) })}<ul>` +
    ranked.slice(0, 4).map(x => `<li>${t('rep_saveItem', { name: x.it.name, alt: x.best.n, store: x.best.s, v: fmt(x.sv) })}</li>`).join('') + '</ul></li>'
    : `<li class="good">${t('rep_noSavings')}</li>`;
  html += '</ul>';
  out.innerHTML = html; out.hidden = false;
  log('l_smart');
}

/* --------------------------- Graph traversal ----------------------- */
function clearTimers() { state.timers.forEach(clearTimeout); state.timers = []; }
function runTraversal(kind) {
  clearTimers();
  const start = $('#startRoom').value; if (!start) return;
  const order = kind === 'bfs' ? state.graph.bfs(start) : state.graph.dfs(start);
  $$('.room-card, .plan-room').forEach(c => c.classList.remove('visited', 'current'));
  const out = $('#traceOut'); out.innerHTML = '';
  log(kind === 'bfs' ? 'l_bfs' : 'l_dfs', { roomId: start, count: order.length });
  order.forEach((id, i) => {
    state.timers.push(setTimeout(() => {
      $$('.room-card.current, .plan-room.current').forEach(c => c.classList.remove('current'));
      $$(`[data-room="${id}"]`).forEach(c => c.classList.add('visited', 'current'));
      const card = $(`.room-card[data-room="${id}"]`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      const s = document.createElement('span'); s.textContent = t('traceStep', { i: i + 1, room: roomName(id) });
      out.appendChild(s);
    }, i * 700));
  });
}

/* ----------------------------- Rendering --------------------------- */
function renderStats() {
  const sum = total(), h = state.house;
  const whole = v => String(Math.round(v));
  countTo($('#stTotal'), sum, fmt);
  countTo($('#stItems'), state.items.length, whole);
  countTo($('#stFloors'), h.floors, whole);
  countTo($('#stArea'), h.area, v => (Math.round(v * 10) / 10) + ' ' + t('sqm'));
  const box = $('#stBudgetBox'), rem = $('#stRemain');
  box.classList.remove('over', 'ok');
  if (h.budget) {
    const left = h.budget - sum;
    countTo(rem, left, fmt); box.classList.add(left < 0 ? 'over' : 'ok');
  } else { cancelAnimationFrame(rem._raf); _num.delete(rem); rem.textContent = '—'; }
  $('#tblTotal').textContent = fmt(sum);
}

function renderFloors() {
  const wrap = $('#floorsWrap'); wrap.innerHTML = '';
  const h = state.house, areas = roomAreas();
  for (let f = h.floors; f >= 1; f--) {              // top floor first
    const fr = state.rooms.filter(r => r.floor === f);
    const block = document.createElement('div'); block.className = 'floor-block';
    const title = document.createElement('div'); title.className = 'floor-title'; title.dataset.n = f;
    title.appendChild(document.createTextNode(t('floor') + ' ' + f));
    const meta = document.createElement('small'); meta.className = 'floor-meta';
    meta.textContent = t('floorMeta', { n: fr.length, area: (h.area / h.floors).toFixed(1) });
    title.appendChild(meta);
    const grid = document.createElement('div'); grid.className = 'rooms-grid';
    block.append(title, grid);

    fr.forEach(r => {
      const card = document.createElement('div'); card.className = 'room-card'; card.dataset.room = r.id;
      const hd = document.createElement('header');
      const nm = document.createElement('strong'); nm.textContent = RT(r.type).icon + ' ' + roomBase(r.id);
      const right = document.createElement('span'); right.className = 'rc-right';
      const ar = document.createElement('span'); ar.textContent = '≈ ' + areas[r.id].toFixed(1) + ' ' + t('sqm');
      const eb = document.createElement('button'); eb.type = 'button'; eb.className = 're-btn'; eb.textContent = '✎';
      eb.title = t('renameRoom'); eb.setAttribute('aria-label', t('renameRoom'));
      eb.addEventListener('click', () => editRoom(r.id));
      right.append(ar, eb); hd.append(nm, right);

      const nb = document.createElement('div'); nb.className = 'neigh';
      nb.textContent = t('neighbors') + ': ' + (state.graph.neighbors(r.id).map(roomName).join(', ') || '—');
      const tags = document.createElement('div'); tags.className = 'tags';
      const its = state.items.filter(i => i.roomId === r.id);
      if (!its.length) { const n0 = document.createElement('span'); n0.className = 'none'; n0.textContent = t('noItems'); tags.appendChild(n0); }
      its.forEach(i => {
        const tag = document.createElement('span'); tag.className = 'tag';
        tag.textContent = `${i.name} × ${i.qty}`;
        const b = document.createElement('button'); b.textContent = '×'; b.title = t('okRemoved', { name: i.name });
        b.addEventListener('click', () => removeItem(i.uid));
        tag.appendChild(b); tags.appendChild(tag);
      });
      card.append(hd, nb, tags); grid.appendChild(card);
    });
    wrap.appendChild(block);
  }
}

// rename a room or change its type directly on its card
function editRoom(id) {
  const rm = state.house.roomList.find(x => x.id === id);
  const card = $(`.room-card[data-room="${id}"]`);
  if (!rm || !card || $('.room-edit', card)) return;
  const floorList = state.house.roomList.filter(x => x.floor === rm.floor);
  const autoFor = type => {
    const trial = floorList.map(x => (x.id === id ? { ...x, type, name: '' } : x));
    return floorNames(trial)[trial.findIndex(x => x.id === id)];
  };
  const box = document.createElement('div'); box.className = 'room-edit';
  const sel = document.createElement('select'); fillTypeSelect(sel, rm.type);
  const inp = document.createElement('input'); inp.type = 'text'; inp.maxLength = 30; inp.value = roomBase(id); inp.placeholder = t('roomNamePh');
  let last = autoFor(rm.type);
  sel.addEventListener('change', () => {           // an automatic name follows the type, a custom name stays
    const cur = inp.value.trim(), next = autoFor(sel.value);
    if (!cur || cur === last) inp.value = next;
    last = next;
  });
  const actions = document.createElement('div'); actions.className = 're-actions';
  const ok = document.createElement('button'); ok.type = 'button'; ok.className = 'btn primary mini'; ok.textContent = '✓';
  const no = document.createElement('button'); no.type = 'button'; no.className = 'btn mini'; no.textContent = '✕';
  actions.append(ok, no);
  const finish = apply => {
    if (!apply) return renderFloors();
    const v = inp.value.trim().slice(0, 30), auto = autoFor(sel.value);
    rm.type = sel.value; rm.name = !v || v === auto ? '' : v;
    buildRooms(); save(); populateAddForm(); renderAll();
  };
  ok.addEventListener('click', () => finish(true));
  no.addEventListener('click', () => finish(false));
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') finish(true); if (e.key === 'Escape') finish(false); });
  box.append(sel, inp, actions);
  card.insertBefore(box, $('.neigh', card));
  inp.focus(); inp.select();
}

function renderTable() {
  const body = $('#itemsBody'); body.innerHTML = '';
  if (!state.items.length) { body.innerHTML = `<tr class="empty-row"><td colspan="9">${t('tableEmpty')}</td></tr>`; return; }
  const cell = (txt, cls) => { const td = document.createElement('td'); if (cls) td.className = cls; td.textContent = txt; return td; };
  state.items.forEach((it, idx) => {
    const room = state.rooms.find(r => r.id === it.roomId);
    const tr = document.createElement('tr');
    if (state.search) tr.classList.add(state.search.has(it.uid) ? 'hit' : 'dim');
    const cat = findCat(it.catId), sub = findSub(it.catId, it.subId);

    const tn = document.createElement('td');
    const nm = document.createElement('div'); nm.textContent = it.name;
    if (it.custom) { const bd = document.createElement('span'); bd.className = 'badge custom'; bd.textContent = t('customTag'); nm.appendChild(bd); }
    tn.appendChild(nm);
    if (it.note) { const nt = document.createElement('div'); nt.className = 'note'; nt.textContent = it.note; tn.appendChild(nt); }
    const st = it.status || 'planned', sel = document.createElement('select');
    sel.className = 'st-sel st-' + st;
    STATUSES.forEach(s => { const o = document.createElement('option'); o.value = s; o.textContent = t('st_' + s); sel.appendChild(o); });
    sel.value = st;
    sel.addEventListener('change', () => { it.status = sel.value; save(); renderTable(); });
    tn.appendChild(sel);
    if (it.listPrice != null && (it.discount || it.vat || it.extra)) {
      tn.title = `${t('plList')}: ${fmt(it.listPrice)}` + (it.discount ? ` · −${it.discount}%` : '')
        + (it.vat ? ` · ${t('plVat')} ${Math.round(VAT_RATE * 100)}%` : '') + (it.extra ? ` · ${t('plExtra')} +${fmt(it.extra)}` : '');
    }

    tr.appendChild(cell(idx + 1)); tr.appendChild(tn);
    tr.appendChild(cell(`${cat.names[lang]} / ${sub.names[lang]}`)); tr.appendChild(cell(it.store));
    tr.appendChild(cell(`${t('floor')} ${room ? room.floor : '?'} · ${roomName(it.roomId)}`));
    tr.appendChild(cell(fmt(it.price), 'num')); tr.appendChild(cell(it.qty, 'num')); tr.appendChild(cell(fmt(it.price * it.qty), 'num'));
    const tdDel = document.createElement('td'); const b = document.createElement('button');
    b.className = 'row-del'; b.textContent = '✕'; b.addEventListener('click', () => removeItem(it.uid));
    tdDel.appendChild(b); tr.appendChild(tdDel); body.appendChild(tr);
  });
}

function renderQueue() {
  const ul = $('#queueList'); ul.innerHTML = '';
  const arr = state.queue.toArray();
  if (!arr.length) { ul.innerHTML = `<li class="empty">${t('queueEmpty')}</li>`; return; }
  arr.forEach((q, i) => {
    const li = document.createElement('li'); if (i === 0) li.classList.add('first');
    li.innerHTML = `<span></span><span></span>`;
    li.children[0].textContent = `${i + 1}. ${q.name} × ${q.qty}`;
    li.children[1].textContent = `${roomName(q.roomId)} · ${fmt(q.price * q.qty)}`;
    ul.appendChild(li);
  });
}

function renderHistory() {
  const ul = $('#historyList'); if (!ul) return; ul.innerHTML = '';
  const arr = state.history.toArray();
  if (!arr.length) { ul.innerHTML = `<li class="empty">${t('historyEmpty')}</li>`; return; }
  arr.forEach(e => {
    const p = { ...e.params }; if (p.roomId) p.room = roomName(p.roomId);
    const li = document.createElement('li');
    const time = document.createElement('time'); time.textContent = e.time.toLocaleTimeString(LOCALES[lang]);
    li.appendChild(time); li.appendChild(document.createTextNode(t(e.key, p)));
    ul.appendChild(li);
  });
}

function renderTips() {
  const grid = $('#tipsGrid'); grid.innerHTML = '';
  TIP_ORDER.forEach(id => {
    const d = TIPS[id], c = d[lang];
    const btn = document.createElement('button'); btn.className = 'tip-card'; btn.type = 'button';
    btn.innerHTML = `<img loading="lazy" alt="" src="https://images.unsplash.com/${d.img}?auto=format&fit=crop&w=600&q=70" />
      <div class="tip-body"><strong></strong><span></span><em></em></div>`;
    $('strong', btn).textContent = c.title; $('span', btn).textContent = c.short; $('em', btn).textContent = t('readMore');
    $('img', btn).addEventListener('error', e => e.target.removeAttribute('src'));
    btn.addEventListener('click', () => openTip(id));
    grid.appendChild(btn);
  });
}

function openTip(id) {
  state.openTip = id;
  const d = TIPS[id], c = d[lang], more = TIP_MORE[id];
  const img = $('#modalImg'), cap = $('#modalCaption');
  const url = (pid, w) => `https://images.unsplash.com/${pid}?auto=format&fit=crop&w=${w}&q=80`;

  const setHero = (pid, caption) => {
    img.style.visibility = 'visible';
    img.onerror = () => { img.style.visibility = 'hidden'; };
    img.src = url(pid, 1600); img.alt = caption; cap.textContent = caption;
  };

  $('#modalTitle').textContent = c.title;
  $('#modalText').textContent = c.text;

  // Detailed sections
  const sec = $('#modalSections'); sec.innerHTML = '';
  (more[lang] || []).forEach(s => {
    const box = document.createElement('div'); box.className = 'detail';
    const h = document.createElement('h4'); h.textContent = s.h;
    const p = document.createElement('p'); p.textContent = s.p;
    box.appendChild(h); box.appendChild(p); sec.appendChild(box);
  });

  // Gallery: main image + sample images; clicking a thumbnail changes the hero image
  const gal = $('#modalGallery'); gal.innerHTML = '';
  const pics = [{ id: d.img, cap: c.title }, ...more.gallery.map(g => ({ id: g.id, cap: g[lang] }))];
  pics.forEach((pic, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'thumb' + (i === 0 ? ' active' : '');
    const im = document.createElement('img'); im.loading = 'lazy'; im.alt = pic.cap; im.src = url(pic.id, 500);
    im.addEventListener('error', () => b.remove());          // hide pictures that fail to load
    const sp = document.createElement('span'); sp.textContent = pic.cap;
    b.appendChild(im); b.appendChild(sp);
    b.addEventListener('click', () => {
      $$('.thumb', gal).forEach(x => x.classList.remove('active')); b.classList.add('active');
      setHero(pic.id, pic.cap);
      $('#tipModal').scrollTo({ top: 0, behavior: 'smooth' });
    });
    gal.appendChild(b);
  });
  setHero(d.img, c.title);

  // Recommendations
  const list = $('#modalList'); list.innerHTML = '';
  c.list.forEach(r => { const li = document.createElement('li'); li.textContent = r; list.appendChild(li); });

  $('#tipModal').hidden = false; $('#tipModal').scrollTop = 0; document.body.style.overflow = 'hidden';
}
function closeTip() { state.openTip = null; $('#tipModal').hidden = true; document.body.style.overflow = ''; }

function renderAll() {
  if (!state.house) return;
  renderStats(); renderPlan(); renderFloors(); renderTable(); renderQueue(); renderHistory(); updatePrice(); renderQuick();
  $('#btnUndo').disabled = state.undo.isEmpty(); $('#btnRedo').disabled = state.redo.isEmpty();
  const qU = $('[data-q="undo"]'), qR = $('[data-q="redo"]');
  if (qU) qU.disabled = state.undo.isEmpty(); if (qR) qR.disabled = state.redo.isEmpty();
}

/* =====================================================================
   FLOOR PLAN - realistic isometric (3D) and top-down (2D) renderer
   Real projection: sx = (x - y) * .866, sy = (x + y) * .5 - z
   Objects can be dragged (also into other rooms); positions are saved.
   ===================================================================== */
const PLAN = { S: 60, view: '3d', floor: 1 };       // S = pixels per metre
const CAT_COLORS = { construction: '#a8764f', engineering: '#3b82f6', finishes: '#e08a00', furniture: '#7c5cff', lighting: '#d9a800', bathroom: '#0ea5b7', decor: '#d6336c', smart: '#2f9e44', outdoor: '#5c940d' };

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function shade(hex, f) {                       // f > 0 lighter, f < 0 darker
  const n = parseInt(hex.slice(1), 16), t = f < 0 ? 0 : 255, p = Math.abs(f);
  const ch = v => Math.round((t - v) * p + v);
  return '#' + ((1 << 24) | (ch(n >> 16) << 16) | (ch((n >> 8) & 255) << 8) | ch(n & 255)).toString(16).slice(1);
}

/* ---------- Furniture / material models (sizes in px, 60 px = 1 m) ---------- */
function pile(c, w, d, tones, n, lh) {
  for (let i = 0; i < n; i++) c.box((i % 2) * 1.5, (i % 2), i * lh, w, d, lh, tones[i % tones.length]);
  c.box(w * .42, -.5, 0, 3, d + 1, n * lh + .3, '#2f3a4a');
}
const ACC = ['#3b82f6', '#12a594', '#f5a623', '#e03131', '#7c5cff'];

const OBJ = [
  { re: /sofa/i, w: 120, d: 56, h: 36, rug: '#e7ddcc', draw(c) {
    c.box(0, 0, 0, 120, 56, 8, '#7a5a40'); c.box(0, 0, 8, 120, 56, 8, '#efe7da');
    c.box(0, 0, 8, 120, 15, 26, '#e8decd');
    c.box(0, 15, 8, 15, 41, 15, '#e1d5c1'); c.box(105, 15, 8, 15, 41, 15, '#e1d5c1');
    c.box(16, 16, 16, 44, 38, 5, '#f7f1e7'); c.box(60, 16, 16, 44, 38, 5, '#f7f1e7');
    c.box(20, 17, 21, 22, 9, 12, '#c9a27a');
  } },
  { re: /mattress/i, w: 100, d: 124, h: 22, rug: '#d5dbe6', draw(c) {
    c.box(0, 0, 0, 100, 124, 5, '#6b4f3a'); c.box(0, 0, 5, 100, 124, 13, '#f6f3ed');
    c.box(0, 52, 18, 100, 72, 2.5, '#9fb4d3'); c.box(10, 8, 18, 34, 18, 5, '#ffffff'); c.box(56, 8, 18, 34, 18, 5, '#ffffff');
  } },
  { re: /\bbed\b/i, w: 106, d: 132, h: 36, rug: '#d5dbe6', draw(c) {
    c.box(0, 0, 0, 106, 132, 8, '#8a5e3c'); c.box(0, 0, 8, 106, 6, 28, '#6f4a30');
    c.box(3, 6, 8, 100, 123, 10, '#f6f3ed'); c.box(3, 54, 18, 100, 75, 3, '#8ea7cf'); c.box(3, 54, 21, 100, 9, 1.5, '#abc0e2');
    c.box(11, 10, 18, 38, 20, 6, '#ffffff'); c.box(57, 10, 18, 38, 20, 6, '#ffffff');
  } },
  { re: /wardrobe/i, w: 90, d: 36, h: 64, draw(c) {
    c.box(0, 0, 0, 90, 36, 64, '#5d4334'); c.box(44, 35.6, 2, 2, 1, 60, '#2b1f18');
    c.box(38, 36, 28, 2, 2, 12, '#d1b27a'); c.box(50, 36, 28, 2, 2, 12, '#d1b27a');
  } },
  { re: /tv unit/i, w: 108, d: 27, h: 62, draw(c) {
    c.box(0, 0, 0, 108, 27, 16, '#efe9df'); c.box(53, 27, 3, 1.4, .8, 10, '#c9c1b3');
    c.box(14, 11, 16, 80, 3, 46, '#101318'); c.box(16, 14, 18, 76, .5, 41, '#243447');
  } },
  { re: /refrigerator|fridge/i, w: 42, d: 42, h: 66, draw(c) {
    c.box(0, 0, 0, 42, 42, 66, '#cfd5dc'); c.box(0, 42, 39.5, 42, .6, 1, '#8f979f');
    c.box(35, 42, 44, 2.2, 2, 14, '#6f7780'); c.box(35, 42, 18, 2.2, 2, 14, '#6f7780');
  } },
  { re: /kitchen set/i, w: 180, d: 39, h: 46, draw(c) {
    c.box(0, 0, 0, 180, 39, 26, '#f1eee8');
    for (let i = 1; i < 5; i++) c.box(i * 36 - .4, 39, 2, .8, .8, 22, '#c9c4b9');
    c.box(-1, -1, 26, 182, 41, 3, '#22262c'); c.box(0, 0, 29, 180, 3, 14, '#ebe6dc');
    c.box(100, 8, 29, 36, 24, .8, '#aab2bb');
    [[30, 14], [52, 14], [30, 28], [52, 28]].forEach(p => c.cyl(p[0], p[1], 29, 7, .8, '#0d0f12'));
    c.cyl(118, 5, 29, 1.5, 12, '#c8ced6'); c.box(116.8, 5, 39, 2.4, 7, 1.6, '#c8ced6');
  } },
  { re: /dining/i, w: 108, d: 84, h: 38, draw(c) {
    const chair = (x, y, back) => { c.box(x + 3, y + 3, 0, 10, 10, 12, '#6f5b42'); c.box(x, y, 12, 16, 16, 3, '#d9c3a0'); c.box(x, back ? y + 13 : y, 15, 16, 3, 18, '#d9c3a0'); };
    [8, 46, 84].forEach(x => chair(x, 0, false));
    [[2, 17], [102, 17], [2, 63], [102, 63]].forEach(p => c.box(p[0], p[1], 0, 4, 4, 26, '#2a2c31'));
    c.box(0, 15, 26, 108, 54, 3, '#1b1d22');
    c.box(14, 28, 29, 56, .8, .2, '#c9ced6'); c.box(40, 44, 29, 52, .7, .2, '#8d939d'); c.box(70, 22, 29, 30, .6, .2, '#aeb4bd');
    c.cyl(54, 42, 29, 4, 10, '#e9e4d8', '#f6f1e5'); c.ball(54, 42, 43, 5, '#4f9d57');
    [8, 46, 84].forEach(x => chair(x, 68, true));
  } },
  { re: /coffee table/i, w: 60, d: 36, h: 24, draw(c) {
    [[3, 3], [53, 3], [3, 29], [53, 29]].forEach(p => c.box(p[0], p[1], 0, 4, 4, 12, '#5a3b22'));
    c.box(0, 0, 12, 60, 36, 3, '#a9703f'); c.cyl(18, 18, 15, 4, 8, '#eee8dd', '#fff'); c.box(36, 12, 15, 16, 12, 2.5, '#6b8f71'); c.box(37, 13, 17.5, 14, 10, 1.5, '#d9d2c4');
  } },
  { re: /chandelier/i, w: 44, d: 44, h: 100, draw(c) {
    c.glow(22, 22, 62); c.box(21.4, 21.4, 70, 1.2, 1.2, 30, '#333');
    c.cyl(22, 22, 62, 16, 8, '#f1e2b4', '#fff3c9'); [[8, 22], [36, 22], [22, 8], [22, 36]].forEach(p => c.ball(p[0], p[1], 64, 3, '#fff6d0'));
  } },
  { re: /led panel/i, w: 40, d: 40, h: 96, draw(c) {
    c.glow(20, 20, 56); c.box(2, 2, 72, 1, 1, 24, '#444'); c.box(37, 2, 72, 1, 1, 24, '#444');
    c.box(2, 2, 70, 36, 36, 2.5, '#ffffff');
  } },
  { re: /spotlight/i, w: 90, d: 54, h: 90, draw(c) {
    [[15, 14], [45, 14], [75, 14], [15, 40], [45, 40], [75, 40]].forEach(p => { c.glow(p[0], p[1], 24); c.box(p[0] - .5, p[1] - .5, 76, 1, 1, 14, '#444'); c.cyl(p[0], p[1], 72, 4, 4, '#e9e9e9', '#fffbe8'); });
  } },
  { re: /led strip/i, w: 90, d: 8, h: 4, draw(c) {
    c.glow(45, 4, 56); c.box(0, 2, 0, 90, 4, 2, '#fff6d8');
  } },
  { re: /lamp/i, w: 28, d: 28, h: 62, draw(c, it) {
    if (/table/i.test(it.name)) {
      c.glow(14, 14, 44);
      c.cyl(14, 14, 0, 11, 18, '#7a5a3e', '#8a6a4c'); c.cyl(14, 14, 18, 3, 8, '#e8dfcf', '#f4ede0'); c.cyl(14, 14, 26, 8, 9, '#f6e7bd', '#fff3cf');
    } else {
      c.glow(14, 14, 46);
      c.cyl(14, 14, 0, 7, 2, '#2d2d2d'); c.cyl(14, 14, 2, 1.2, 48, '#3a3a3a'); c.cyl(14, 14, 48, 10, 13, '#f6e7bd', '#fff3cf');
    }
  } },
  { re: /door/i, w: 54, d: 6, h: 62, draw(c) {
    c.box(0, 0, 0, 54, 5, 62, '#8a5a36'); c.box(3, 5, 4, 48, .6, 26, '#7a4c2c'); c.box(3, 5, 34, 48, .6, 24, '#7a4c2c'); c.box(46, 5.4, 30, 3, 1.4, 3, '#d8c28a');
  } },
  { re: /window/i, w: 72, d: 6, h: 58, draw(c) {
    c.box(0, 0, 12, 72, 5, 4, '#f2f2f2'); c.box(0, 0, 54, 72, 5, 4, '#f2f2f2'); c.box(0, 0, 16, 4, 5, 38, '#f2f2f2'); c.box(68, 0, 16, 4, 5, 38, '#f2f2f2');
    c.box(4, 1.5, 16, 64, 2, 38, '#bfe0fb', { op: .55 }); c.box(34, 0, 16, 3, 5, 38, '#f2f2f2');
  } },
  { re: /split ac|air cond/i, w: 46, d: 28, h: 36, draw(c) {
    c.box(0, 0, 0, 46, 28, 34, '#e7eaee'); c.cyl(23, 14, 34, 11, .6, '#b7bec7', '#cfd5dc'); c.cyl(23, 14, 34.6, 3, .6, '#7e8791', '#939ba5');
    [8, 14, 20].forEach(z => c.box(4, 28, z, 38, .6, .8, '#b9c0c8'));
  } },
  { re: /radiator/i, w: 54, d: 8, h: 30, draw(c) {
    c.box(4, 1, 0, 3, 3, 4, '#aaa'); c.box(47, 1, 0, 3, 3, 4, '#aaa'); c.box(0, 0, 4, 54, 8, 26, '#f5f6f7');
    for (let i = 0; i < 9; i++) c.box(2 + i * 5.8, 8, 5, 1, .7, 24, '#d3d8de');
  } },
  { re: /boiler/i, w: 26, d: 22, h: 60, draw(c) {
    [5, 13, 21].forEach(x => c.cyl(x, 11, 0, 1.6, 6, '#c97d2d', '#d8923f'));
    c.box(0, 0, 6, 26, 22, 54, '#f4f5f7'); c.box(4, 22, 34, 18, .8, 12, '#232b36'); c.box(6, 22.8, 37, 8, .4, 4, '#4ee1a0');
  } },
  { re: /water heater/i, w: 30, d: 30, h: 66, draw(c) {
    c.cyl(15, 15, 0, 13, 52, '#f7f8fa', '#ffffff'); c.cyl(15, 15, 52, 13.5, 2, '#c8cdd4', '#d9dde2');
    c.cyl(9, 15, 54, 1.8, 8, '#c9722b'); c.cyl(21, 15, 54, 1.8, 8, '#3b82f6');
  } },
  { re: /mixer|tap/i, w: 48, d: 30, h: 40, draw(c) {
    c.box(0, 0, 0, 48, 30, 24, '#d8cfc0'); c.box(-1, -1, 24, 50, 32, 3, '#f1f1f1'); c.box(10, 6, 27, 28, 20, .6, '#dfe6ee');
    c.cyl(24, 6, 27, 1.3, 12, '#cfd5dc', '#e5e9ee'); c.box(22.8, 6, 37, 2.4, 9, 1.6, '#cfd5dc');
  } },
  { re: /pipe/i, w: 60, d: 14, h: 12, draw(c) {
    for (let i = 0; i < 3; i++) c.box(0, i * 4.6, 0, 60, 4, 4, '#f2f4f5');
    c.box(0, 2.3, 4, 60, 4, 4, '#e9ecee'); c.box(0, 6.9, 4, 60, 4, 4, '#e9ecee'); c.box(0, 4.6, 8, 60, 4, 4, '#f2f4f5');
  } },
  { re: /cable/i, w: 34, d: 34, h: 22, draw(c) {
    c.cyl(17, 17, 0, 15, 3, '#8a5a36', '#9b6a44'); c.cyl(17, 17, 3, 9, 16, '#e07a22', '#f08a32'); c.cyl(17, 17, 19, 15, 3, '#8a5a36', '#9b6a44');
  } },
  { re: /switchboard/i, w: 24, d: 12, h: 42, draw(c) {
    c.box(0, 0, 0, 24, 12, 42, '#9ea8b4'); c.box(2, 12, 3, 20, .8, 36, '#b3bcc7');
    for (let i = 0; i < 3; i++) c.box(5, 12.8, 12 + i * 8, 14, .4, 5, '#2a313a');
    c.box(19, 12.8, 20, 1.5, 1, 6, '#d1d6dc');
  } },
  { re: /socket|switch/i, w: 16, d: 8, h: 14, draw(c) {
    c.box(0, 0, 0, 16, 8, 12, '#f4f4f4'); c.box(2, 8, 3, 5, .6, 5, '#cfcfcf'); c.box(9, 8, 3, 5, .6, 5, '#cfcfcf');
  } },
  { re: /paint|primer/i, w: 38, d: 34, h: 28, draw(c, it) {
    const ac = /facade/i.test(it.name) ? '#f5a623' : /primer/i.test(it.name) ? '#8f9bab' : ACC[it.store.length % ACC.length];
    [[10, 10], [28, 10], [19, 24]].forEach(p => c.cyl(p[0], p[1], 0, 8, 14, '#e9edf1', ac));
    c.cyl(19, 15, 14, 8, 14, '#e9edf1', ac);
  } },
  { re: /roof/i, w: 46, d: 32, h: 20, draw(c) { pile(c, 44, 30, ['#c4572f', '#b84e29', '#cf6038'], 5, 3.6); } },
  { re: /tile|laminate|parquet/i, w: 46, d: 32, h: 20, draw(c, it) {
    const tones = /tile/i.test(it.name) ? ['#eef0f3', '#e3e6ea', '#f3f4f6'] : /laminate/i.test(it.name) ? ['#d3b88f', '#c9ad82'] : ['#9a6a40', '#8a5a33'];
    pile(c, 44, 30, tones, 5, 3.6);
  } },
  { re: /cement/i, w: 46, d: 32, h: 20, draw(c) {
    for (let l = 0; l < 3; l++) for (let i = 0; i < 4; i++) {
      const x = (i % 2) * 22 + (l % 2) * 1.5, y = Math.floor(i / 2) * 15, z = l * 6;
      c.box(x, y, z, 21, 14, 6, '#c9cdd3'); c.box(x + 3, y + 14, z + 1, 14, .4, 4, '#c0392b');
    }
  } },
  { re: /concrete/i, w: 50, d: 34, h: 18, draw(c) {
    c.box(0, 0, 0, 50, 34, 6, '#8e949b'); c.box(6, 5, 6, 38, 24, 6, '#9aa0a7'); c.box(13, 10, 12, 24, 14, 5, '#a7adb4');
  } },
  { re: /rebar/i, w: 70, d: 16, h: 14, draw(c) {
    [0, 5.3, 10.6].forEach(y => c.box(0, y, 0, 70, 4.2, 4.2, '#7d4b33'));
    [2.6, 7.9].forEach(y => c.box(0, y, 4.2, 70, 4.2, 4.2, '#8a5338')); c.box(0, 5.3, 8.4, 70, 4.2, 4.2, '#94583c');
  } },
  { re: /brick/i, w: 46, d: 30, h: 26, draw(c) {
    const tones = ['#b3513a', '#a94a34', '#bb5a42'];
    for (let i = 0; i < 4; i++) {
      c.box(0, 0, i * 6.5, 46, 30, 6.5, tones[i % 3]);
      for (let k = 1; k < 4; k++) c.box(k * 11.5 - .3, 30, i * 6.5 + .3, .6, .4, 5.9, '#d9c3a8');
    }
  } },
  { re: /block/i, w: 44, d: 32, h: 20, draw(c) {
    for (let l = 0; l < 2; l++) for (let i = 0; i < 4; i++) c.box((i % 2) * 22, Math.floor(i / 2) * 16, l * 10, 21, 15, 10, '#eef0f1');
  } }
];
const OBJ_DEFAULT = { w: 34, d: 26, h: 22, draw(c) {
  c.box(0, 0, 0, 34, 26, 20, '#c9a06c'); c.box(14, 0, 20, 5, 26, .3, '#e6d3b1'); c.box(14, 26, 0, 5, .3, 20, '#e6d3b1'); c.box(4, 26, 6, 10, .3, 7, '#ffffff');
} };
const PLANT = { w: 24, d: 24, h: 56, draw(c) {
  c.cyl(12, 12, 0, 9, 13, '#b86a45', '#3b2c20');
  c.ball(12, 12, 28, 9, '#2f7d3a'); c.ball(7, 14, 38, 8, '#3a8f45'); c.ball(17, 10, 40, 8, '#2c7236'); c.ball(12, 12, 50, 7, '#46a152');
} };
const defFor = it => OBJ.find(d => d.re.test(it.name)) || OBJ_DEFAULT;

/* models for the extra catalog products (unshift: they win over older patterns, e.g. "door" in "Outdoor") */
OBJ.unshift(
  { re: /bathtub/i, w: 102, d: 46, h: 24, draw(c) {
    c.box(0, 0, 0, 102, 46, 22, '#f4f6f8'); c.box(6, 6, 22, 90, 34, 1.5, '#cfe6f5');
    c.cyl(94, 23, 22, 2.4, 10, '#c8ced6'); c.box(86, 22, 31, 9, 2.4, 2, '#c8ced6');
  } },
  { re: /toilet/i, w: 26, d: 40, h: 36, draw(c) {
    c.box(2, 0, 0, 22, 12, 34, '#f4f6f8'); c.box(1, 12, 0, 24, 26, 14, '#f4f6f8');
    c.box(3, 14, 14, 20, 22, 2, '#e3e8ec'); c.cyl(13, 25, 16, 7, 1, '#d5dce2'); c.box(10, 1, 34, 6, 3, 2, '#c8ced6');
  } },
  { re: /washbasin/i, w: 52, d: 30, h: 52, draw(c) {
    c.box(0, 0, 0, 52, 30, 30, '#e9e4da'); c.box(25.6, 30, 3, .8, .8, 24, '#b9b2a4');
    c.box(-1, -1, 30, 54, 32, 3, '#f4f6f8'); c.box(10, 5, 33, 32, 20, 1, '#dfe9f2');
    c.cyl(26, 6, 33, 1.3, 12, '#c8ced6'); c.box(24.8, 6, 43, 2.4, 8, 1.6, '#c8ced6');
  } },
  { re: /shower/i, w: 54, d: 54, h: 70, draw(c) {
    c.box(0, 0, 0, 54, 54, 4, '#e9eef2'); c.cyl(6, 6, 4, 1.2, 56, '#c8ced6'); c.cyl(6, 6, 58, 6, 2, '#c8ced6');
    c.box(0, 52.5, 4, 54, 1.5, 60, '#bfe0fb', { op: .35 }); c.box(52.5, 0, 4, 1.5, 54, 60, '#bfe0fb', { op: .35 });
  } },
  { re: /armchair/i, w: 48, d: 46, h: 42, draw(c) {
    c.box(0, 0, 0, 48, 46, 8, '#6b4f3a'); c.box(0, 0, 8, 48, 46, 8, '#d9cfc0'); c.box(0, 0, 8, 48, 12, 26, '#cfc3b0');
    c.box(0, 12, 8, 9, 34, 14, '#c7baa4'); c.box(39, 12, 8, 9, 34, 14, '#c7baa4'); c.box(10, 13, 16, 28, 31, 4, '#efe7da');
  } },
  { re: /bookshelf/i, w: 60, d: 14, h: 80, draw(c) {
    c.box(0, 0, 0, 60, 14, 80, '#8a6a4a');
    [6, 26, 46, 66].forEach((z, i) => {
      c.box(2, 13.6, z, 56, .6, 16, '#4a3826'); c.box(6, 13.9, z, 5, .4, 13, '#c0392b'); c.box(12, 13.9, z, 4, .4, 15, '#2f6db5');
      c.box(18, 13.9, z, 6, .4, 12, '#e0a800'); c.box(26 + (i % 2) * 10, 13.9, z, 5, .4, 14, '#12a594');
    });
  } },
  { re: /\bdesk\b/i, w: 72, d: 36, h: 44, draw(c) {
    [[2, 2], [66, 2], [2, 30], [66, 30]].forEach(p => c.box(p[0], p[1], 0, 4, 4, 26, '#2a2c31'));
    c.box(0, 0, 26, 72, 36, 3, '#c9a27a'); c.box(20, 6, 29, 28, 2, 16, '#12161c'); c.box(32, 6.5, 29, 4, 6, 3, '#2d333b'); c.box(22, 18, 29, 26, 8, 1, '#d5d9de');
  } },
  { re: /office chair/i, w: 28, d: 28, h: 46, draw(c) {
    c.cyl(14, 14, 0, 10, 2, '#2d2d2d'); c.cyl(14, 14, 2, 1.5, 10, '#555'); c.box(3, 3, 12, 22, 22, 4, '#2f3a4a'); c.box(3, 3, 16, 22, 4, 22, '#2f3a4a');
  } },
  { re: /mirror/i, w: 40, d: 5, h: 66, draw(c) {
    c.box(0, 0, 0, 40, 4, 66, '#d8cfc0'); c.box(3, 4, 4, 34, .6, 58, '#cfe3f0'); c.box(6, 4.3, 8, 6, .2, 40, '#ffffff', { op: .5 });
  } },
  { re: /\brug\b/i, w: 120, d: 80, h: 2, draw(c) {
    c.box(0, 0, 0, 120, 80, 1.2, '#9bb0c9'); c.box(6, 6, 1.2, 108, 68, .4, '#dde6f0'); c.box(14, 14, 1.6, 92, 52, .3, '#9bb0c9');
  } },
  { re: /curtain/i, w: 70, d: 8, h: 72, draw(c) {
    c.box(0, 0, 0, 30, 8, 70, '#cdbfae'); c.box(40, 0, 0, 30, 8, 70, '#cdbfae'); c.box(-2, 2, 70, 74, 3, 2, '#555555');
    for (let i = 1; i < 5; i++) { c.box(i * 6 - .3, 8, 2, .6, .4, 64, '#b9ab99'); c.box(40 + i * 6 - .3, 8, 2, .6, .4, 64, '#b9ab99'); }
  } },
  { re: /camera/i, w: 14, d: 14, h: 40, draw(c) {
    c.cyl(7, 7, 0, 5, 2, '#444'); c.cyl(7, 7, 2, 1.3, 22, '#666'); c.box(1, 2, 24, 12, 10, 8, '#e9ecef'); c.cyl(7, 12.5, 28, 2.5, 1, '#111');
  } },
  { re: /thermostat/i, w: 12, d: 6, h: 14, draw(c) { c.box(0, 0, 0, 12, 5, 12, '#f3f4f6'); c.box(2, 5, 3, 8, .4, 6, '#2b6ef0'); } },
  { re: /smoke/i, w: 16, d: 16, h: 8, draw(c) { c.cyl(8, 8, 0, 8, 4, '#f4f4f4', '#ffffff'); c.cyl(8, 8, 4, 2, .6, '#d33'); } },
  { re: /smart lock/i, w: 12, d: 6, h: 22, draw(c) { c.box(0, 0, 0, 12, 6, 22, '#2d2d2d'); c.box(2, 6, 12, 8, .4, 6, '#5ee1a0'); } },
  { re: /bench/i, w: 90, d: 30, h: 38, draw(c) {
    [[4, 3], [82, 3], [4, 23], [82, 23]].forEach(p => c.box(p[0], p[1], 0, 4, 4, 16, '#3b3b3b'));
    [4, 11, 19].forEach(y => c.box(0, y, 16, 90, 6, 3, '#a9703f')); c.box(0, 0, 19, 90, 3, 14, '#a9703f'); c.box(0, 0, 33, 90, 3, 3, '#8d5a30');
  } },
  { re: /floodlight/i, w: 20, d: 14, h: 42, draw(c) {
    c.glow(10, 7, 40); c.cyl(10, 7, 0, 2, 30, '#444'); c.box(2, 2, 30, 16, 10, 8, '#2b2f36'); c.box(3, 12, 31, 14, .4, 6, '#fff6d8');
  } },
  { re: /grill/i, w: 56, d: 34, h: 48, draw(c) {
    [[3, 4], [50, 4], [3, 27], [50, 27]].forEach(p => c.box(p[0], p[1], 0, 3, 3, 14, '#9aa0a6'));
    c.box(0, 2, 14, 56, 30, 14, '#22262c'); c.box(0, 2, 28, 56, 30, 6, '#2f353d'); c.box(4, 32, 18, 48, .5, 6, '#555555'); c.box(-3, 12, 30, 62, 2.5, 2, '#aab2bb');
  } }
);

/* ---------- Layout: same footprint on every floor, rooms split into rows ---------- */
function planLayout(floor) {
  const h = state.house, rooms = state.rooms.filter(r => r.floor === floor), n = rooms.length;
  if (!n) return null;
  const fa = h.area / h.floors, Wm = Math.sqrt(fa * 1.45), Hm = fa / Wm;
  const W = Wm * PLAN.S, H = Hm * PLAN.S;
  const rowsN = Math.max(1, Math.min(n, Math.round(Math.sqrt(n / 1.45))));
  const base = Math.floor(n / rowsN), extra = n % rowsN;
  const rows = []; let k = 0;
  for (let i = 0; i < rowsN; i++) { const c = base + (i < extra ? 1 : 0); rows.push(rooms.slice(k, k + c)); k += c; }
  const rh = rows.map((_, i) => 1 + ((i * 2) % 3) * 0.12), rhSum = rh.reduce((a, b) => a + b, 0);
  const boxes = []; let y = 0;
  rows.forEach((row, ri) => {
    const hRow = H * rh[ri] / rhSum;
    const ws = row.map(r => RT(r.type).w * (1 + ((r.n * 7) % 5) * 0.05)), wSum = ws.reduce((a, b) => a + b, 0);
    let x = 0;
    row.forEach((r, ci) => {
      const w = W * ws[ci] / wSum;
      boxes.push({ room: r, x, y, w, h: hRow, ri, ci, first: ri === 0, last: ri === rows.length - 1, rowLen: row.length });
      x += w;
    });
    y += hRow;
  });
  return { W, H, boxes };
}

/* ---------- Scene builder: returns SVG markup ---------- */
function buildPlanSvg(lay, iso, house) {
  const { W, H, boxes } = lay, T = 7;
  let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
  const pt = (x, y, z = 0) => {
    const sx = iso ? (x - y) * 0.866 : x, sy = iso ? (x + y) * 0.5 - z : y;
    if (sx < minX) minX = sx; if (sx > maxX) maxX = sx; if (sy < minY) minY = sy; if (sy > maxY) maxY = sy;
    return [sx, sy];
  };
  const f1 = n => n.toFixed(1);
  const P = (x, y, z = 0) => { const p = pt(x, y, z); return f1(p[0]) + ',' + f1(p[1]); };
  const L = { ground: [], floors: [], rugs: [], over: [], shadows: [], decals: [], rlabels: [], labels: [] };
  const solids = []; let seq = 0;
  const rectPts = (x, y, w, d) => [[x, y], [x + w, y], [x + w, y + d], [x, y + d]];
  const circPts = (cx, cy, r, n = 20) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n)]);
  const poly = (pts, fill, op = 1, z = .1, extra = '') => `<polygon points="${pts.map(p => P(p[0], p[1], z)).join(' ')}" fill="${fill}" fill-opacity="${op}" ${extra}/>`;
  const add = (key, s) => solids.push({ k: key, n: seq++, s });

  const boxS = (x, y, z, w, d, hh, col, o = {}) => {
    const at = o.attr || '', op = o.op ? ` fill-opacity="${o.op}"` : '';
    if (!iso) {
      return `<polygon points="${P(x, y)} ${P(x + w, y)} ${P(x + w, y + d)} ${P(x, y + d)}" fill="${shade(col, Math.min(.16, (z + hh) / 320))}" stroke="rgba(0,0,0,.28)" stroke-width=".6"${op} ${at}/>`;
    }
    const Lc = shade(col, -.13), Rc = shade(col, -.26), z1 = z + hh;
    const f = (pts, c) => `<polygon points="${pts}" fill="${c}" stroke="${c}" stroke-width=".5" stroke-linejoin="round"${op} ${at}/>`;
    return f(`${P(x, y + d, z)} ${P(x + w, y + d, z)} ${P(x + w, y + d, z1)} ${P(x, y + d, z1)}`, Lc)
      + f(`${P(x + w, y, z)} ${P(x + w, y + d, z)} ${P(x + w, y + d, z1)} ${P(x + w, y, z1)}`, Rc)
      + f(`${P(x, y, z1)} ${P(x + w, y, z1)} ${P(x + w, y + d, z1)} ${P(x, y + d, z1)}`, col);
  };
  const box = (key, ...a) => add(key, boxS(...a));
  const cyl = (key, cx, cy, z, r, hh, col, top, at = '') => {
    const [sx, sy] = pt(cx, cy, z);
    if (!iso) { add(key, `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(r)}" fill="${shade(top || col, .06)}" stroke="rgba(0,0,0,.3)" stroke-width=".6" ${at}/>`); return; }
    const rx = r * 1.2247, ry = r * 0.7071;
    add(key, `<path d="M${f1(sx - rx)} ${f1(sy)} L${f1(sx - rx)} ${f1(sy - hh)} L${f1(sx + rx)} ${f1(sy - hh)} L${f1(sx + rx)} ${f1(sy)} A${f1(rx)} ${f1(ry)} 0 0 1 ${f1(sx - rx)} ${f1(sy)}Z" fill="${shade(col, -.1)}" ${at}/>`
      + `<rect x="${f1(sx - rx * .55)}" y="${f1(sy - hh)}" width="${f1(rx * .3)}" height="${f1(hh)}" fill="#fff" opacity=".16" ${at}/>`
      + `<ellipse cx="${f1(sx)}" cy="${f1(sy - hh)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${top || shade(col, .12)}" ${at}/>`);
  };
  const ball = (key, cx, cy, z, r, col, at = '') => {
    const [sx, sy] = pt(cx, cy, z);
    add(key, `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(r)}" fill="${col}" ${at}/><circle cx="${f1(sx - r * .3)}" cy="${f1(sy - r * .3)}" r="${f1(r * .55)}" fill="${shade(col, .25)}" opacity=".7" ${at}/>`);
  };
  const makeCtx = (x0, y0, s, key, at) => ({
    box(dx, dy, dz, w, d, hh, col, o = {}) {
      box(key, x0 + dx * s, y0 + dy * s, dz * s, w * s, d * s, hh * s, col, { ...o, attr: at });
      if (dz < 1 && hh > 6 && !o.op) L.shadows.push(poly(rectPts(x0 + dx * s + hh * s * .22, y0 + dy * s + hh * s * .22, w * s, d * s), '#000', 1, 0));
    },
    cyl(dx, dy, dz, r, hh, col, top) {
      cyl(key, x0 + dx * s, y0 + dy * s, dz * s, r * s, hh * s, col, top, at);
      if (dz < 1 && hh > 6) L.shadows.push(poly(circPts(x0 + dx * s + hh * s * .2, y0 + dy * s + hh * s * .2, r * s), '#000', 1, 0));
    },
    ball(dx, dy, dz, r, col) { ball(key, x0 + dx * s, y0 + dy * s, dz * s, r * s, col, at); },
    glow(dx, dy, r) { L.decals.push(poly(circPts(x0 + dx * s, y0 + dy * s, r * s), 'url(#glowY)', 1, .15)); }
  });

  /* ---- walls ---- */
  const wallCol = iso ? '#f8f9fb' : '#5b667a';
  const pe = 'pointer-events="none"';
  const wallChunks = (o, fixed, a, b, z0, z1, col, th, op) => {
    const n = Math.max(1, Math.ceil((b - a) / 36)), step = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const s0 = a + i * step;
      const [x, y, w, d] = o === 'h' ? [s0, fixed - th / 2, step, th] : [fixed - th / 2, s0, th, step];
      box(x + w / 2 + y + d / 2, x, y, z0, w, d, z1 - z0, col, { attr: pe, op });
    }
  };
  const addWall = (o, fixed, from, to, height, holes = []) => {
    from -= T / 2; to += T / 2;
    holes.sort((p, q) => p.a - q.a);
    let c = from;
    const seg = (a, b) => { if (b - a > .5) wallChunks(o, fixed, a, b, 0, height, wallCol, T); };
    holes.forEach(hl => {
      seg(c, hl.a);
      if (hl.type === 'win') {
        if (iso) {
          wallChunks(o, fixed, hl.a, hl.b, 0, 22, wallCol, T);
          wallChunks(o, fixed, hl.a, hl.b, 22, 48, '#bfe0fb', T * .35, .5);
          if (height > 48) wallChunks(o, fixed, hl.a, hl.b, 48, height, wallCol, T);
        } else wallChunks(o, fixed, hl.a, hl.b, 0, height, '#a9d3f5', T * .6);
      }
      c = hl.b;
    });
    seg(c, to);
    if (height >= 30) {
      const off = height * .22;
      L.shadows.push(poly(o === 'h' ? rectPts(from + off, fixed - T / 2 + off, to - from, T) : rectPts(fixed - T / 2 + off, from + off, T, to - from), '#000', 1, 0));
    }
  };
  const doorLeaf = (o, fixed, a, b) => {
    const len = b - a, th = 2.5, pts = [];
    const col = iso ? '#ecd9bd' : '#c9a876';
    if (o === 'v') {
      box(fixed + T / 2 + a + len / 2, fixed + T / 2, a, 0, len * .92, th, 30, col, { attr: pe });
      pts.push([fixed, a]); for (let k = 0; k <= 8; k++) { const t2 = k / 8 * Math.PI / 2; pts.push([fixed + len * Math.sin(t2), a + len * Math.cos(t2)]); }
    } else {
      box(a + th / 2 + fixed + T / 2 + len * .46, a, fixed + T / 2, 0, th, len * .92, 30, col, { attr: pe });
      pts.push([a, fixed]); for (let k = 0; k <= 8; k++) { const t2 = k / 8 * Math.PI / 2; pts.push([a + len * Math.cos(t2), fixed + len * Math.sin(t2)]); }
    }
    L.decals.push(poly(pts, '#fff', .3, .2, 'stroke="rgba(0,0,0,.2)" stroke-width=".6"'));
  };

  /* ---- patterns (plan coordinates; skewed in 3D by patternTransform) ---- */
  const tf = iso ? ' patternTransform="matrix(.866 .5 -.866 .5 0 0)"' : '';
  const planks = (id, tones, line) => {
    let s = '';
    [0, 24, 12, 36].forEach((o, r) => { for (let k = -1; k <= 1; k++) s += `<rect x="${o + k * 48}" y="${r * 8}" width="48" height="8" fill="${tones[(r * 2 + (((k % 2) + 2) % 2)) % tones.length]}" stroke="${line}" stroke-opacity=".55" stroke-width=".6"/>`; });
    return `<pattern id="fl-${id}" width="96" height="32" patternUnits="userSpaceOnUse"${tf}>${s}</pattern>`;
  };
  const tilePat = `<pattern id="fl-tile" width="60" height="60" patternUnits="userSpaceOnUse"${tf}>`
    + [['#eef0f3', 0, 0], ['#e6e9ed', 30, 0], ['#e9ecf0', 0, 30], ['#f1f3f6', 30, 30]].map(a => `<rect x="${a[1]}" y="${a[2]}" width="30" height="30" fill="${a[0]}" stroke="#c3c8cf" stroke-width=".8"/>`).join('') + '</pattern>';
  const patterns = planks('wood', ['#e3c692', '#d9b982', '#e8cd9c', '#d6b47c', '#e0c18c', '#dcbd88', '#e6ca98', '#d4b27a'], '#b8935c')
    + planks('oak', ['#a8764b', '#9a6a40', '#b0804f', '#935f38', '#a47248', '#9c6c43', '#ac7a4e', '#8f5c36'], '#6d4527')
    + planks('lam', ['#dcd5ca', '#d2cabd', '#e3ddd3', '#cfc7ba', '#d8d0c3', '#d5cdc0', '#dfd8cd', '#cbc3b6'], '#a79e8f') + tilePat;
  const matOf = items => items.some(i => /tile/i.test(i.name) && !/roof/i.test(i.name)) ? 'tile'
    : items.some(i => /parquet/i.test(i.name)) ? 'oak' : items.some(i => /laminate/i.test(i.name)) ? 'lam' : 'wood';

  /* ---- house slab + ground shadow ---- */
  L.ground.push(`<g filter="url(#blurBig)" opacity=".30" pointer-events="none">${poly(rectPts(16, 20, W + T, H + T), '#1c2433', 1, iso ? -12 : 0)}</g>`);
  L.ground.push(boxS(-T / 2, -T / 2, -10, W + T, H + T, 10, '#eef0f4', { attr: pe }));

  /* ---- rooms ---- */
  PLAN.placed = {}; PLAN.lay = lay;               // remembered for drag & drop
  let nItems = 0; const AREA = roomAreas();
  boxes.forEach(b => {
    const r = b.room, its = state.items.filter(i => i.roomId === r.id);
    nItems += its.length;

    // room label: icon + name (+ area when the room is wide enough)
    {
      const [lx, ly] = pt(b.x + 10, b.y + 12, 0);
      const txt = `${RT(r.type).icon} ${roomBase(r.id)}` + (b.w >= 190 ? ` · ${AREA[r.id].toFixed(1)} ${t('sqm')}` : '');
      const lw = Math.min(260, txt.length * 5.8 + 16);
      L.rlabels.push(`<g class="rlbl" transform="translate(${f1(lx)} ${f1(ly)})"><rect x="-4" y="-11" width="${f1(lw)}" height="16" rx="8"/><text x="3" y="1">${esc(txt)}</text></g>`);
    }

    L.floors.push(`<polygon class="plan-floor" data-room="${r.id}" points="${rectPts(b.x, b.y, b.w, b.h).map(p => P(p[0], p[1])).join(' ')}" fill="url(#fl-${matOf(its)})"/>`);
    L.over.push(`<polygon class="plan-room" data-room="${r.id}" points="${rectPts(b.x, b.y, b.w, b.h).map(p => P(p[0], p[1])).join(' ')}"/>`);

    const m = T / 2 + 7;
    let ix0 = b.x + m, iy0 = b.y + m + 12;      // 12 px strip for the room label
    let ix1 = b.x + b.w - m - (b.ci < b.rowLen - 1 ? 12 : 0), iy1 = b.y + b.h - m - (!b.last ? 12 : 0);

    // stairs (first room of each floor when the house has several floors)
    if (house.floors > 1 && b === boxes[0] && b.w > 150 && b.h > 110) {
      const xr = b.x + b.w - m - 30, y0 = b.y + m;
      for (let i = 0; i < 9; i++) {
        const yy = y0 + (8 - i) * 6;
        box(xr + 15 + yy + 3, xr, yy, 0, 30, 6, (i + 1) * 5, i % 2 ? '#e9e2d6' : '#f1ebe0', { attr: pe });
      }
      ix1 -= 40;
    }

    // objects the user has moved keep their place; the others are packed automatically
    const objs = its.map(it => ({ it, def: defFor(it) }));
    const manual = objs.filter(o => o.it.pos);
    const auto = objs.filter(o => !o.it.pos).sort((p, q) => q.def.d - p.def.d);
    const pack = sc => {
      const rows = []; let cur = { list: [], w: 0, h: 0 };
      auto.forEach(o => {
        const w = o.def.w * sc, d = o.def.d * sc;
        if (cur.list.length && cur.w + w > ix1 - ix0) { rows.push(cur); cur = { list: [], w: 0, h: 0 }; }
        cur.list.push({ o, w, d }); cur.w += w + 8; cur.h = Math.max(cur.h, d);
      });
      if (cur.list.length) rows.push(cur);
      return { rows, hh: rows.reduce((a, q) => a + q.h + 8, -8) };
    };
    const bad = p => p.hh > iy1 - iy0 || p.rows.some(q => q.w - 8 > ix1 - ix0 + .5);
    let sc = 1, pk = pack(1);
    while (bad(pk) && sc > .4) { sc -= .08; pk = pack(sc); }

    let rugDone = false;
    // draws one object, remembers where it stands, adds its hover label and badge
    const place = (o, x, y, w, d, s) => {
      const key = x + y + (w + d) / 2, at = `class="pl-obj" data-uid="${o.it.uid}" data-room="${r.id}"`;
      if (o.def.rug && !rugDone) {
        rugDone = true;
        const rx = Math.max(ix0, x - 14 * s), ry = y + d * .3, rw = Math.min(ix1 - rx, w + 28 * s), rd = Math.min(iy1 - ry, d * .9 + 30);
        if (rw > 20 && rd > 20) {
          L.rugs.push(poly(rectPts(rx, ry, rw, rd), shade(o.def.rug, -.08), 1, .12));
          L.rugs.push(poly(rectPts(rx + 4, ry + 4, rw - 8, rd - 8), o.def.rug, 1, .14, 'stroke="rgba(255,255,255,.7)" stroke-width=".8"'));
        }
      }
      o.def.draw(makeCtx(x, y, s, key, at), o.it);
      PLAN.placed[o.it.uid] = { x, y, w, d, s, roomId: r.id };
      const [ax, ay] = pt(x + w / 2, y + d / 2, o.def.h * s);
      const txt = `${o.it.name} × ${o.it.qty} · ${fmt(o.it.price * o.it.qty)}`, tw = Math.min(280, txt.length * 5.9 + 16);
      L.labels.push(`<g class="plbl" id="lbl-${o.it.uid}" transform="translate(${f1(ax)} ${f1(ay - 6)})">`
        + `<g class="tip"><rect x="${f1(-tw / 2)}" y="-40" width="${f1(tw)}" height="20" rx="10"/><text y="-26" text-anchor="middle">${esc(txt)}</text></g>`
        + (o.it.qty > 1 ? `<g class="bdg"><circle cy="-8" r="9" fill="${CAT_COLORS[o.it.catId] || '#6b7587'}" stroke="#fff" stroke-width="1.5"/><text y="-4.5" text-anchor="middle">${o.it.qty > 99 ? '99+' : o.it.qty}</text></g>` : '') + '</g>');
    };

    let y = iy0 + Math.max(0, (iy1 - iy0 - pk.hh) * .35);
    pk.rows.forEach(row => {
      let x = ix0 + Math.max(0, ((ix1 - ix0) - (row.w - 8)) / 2);
      row.list.forEach(({ o, w, d }) => { place(o, x, y, w, d, sc); x += w + 8; });
      y += row.h + 8;
    });
    manual.forEach(o => {
      const s = o.it.pos.s || 1;
      place(o, b.x + o.it.pos.fx * b.w, b.y + o.it.pos.fy * b.h, o.def.w * s, o.def.d * s, s);
    });

    // decorative plants in free corners (only in rooms where nothing was moved by hand)
    if (b.w > 120 && b.h > 100 && !manual.length) {
      const corners = [[ix1 - 26, iy1 - 26]]; if (b.w > 260) corners.push([ix0, iy1 - 26]);
      corners.forEach(c2 => {
        const bottom = auto.length ? iy0 + Math.max(0, (iy1 - iy0 - pk.hh) * .35) + pk.hh : iy0;
        if (bottom + 4 < c2[1]) PLANT.draw(makeCtx(c2[0], c2[1], 1, c2[0] + c2[1] + 24, 'pointer-events="none"'));
      });
    }
  });

  /* ---- walls, doors, windows ---- */
  boxes.forEach(b => {
    const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    if (b.first) {
      const ww = Math.min(56, b.w * .5);
      addWall('h', b.y, b.x, b.x + b.w, 64, b.w >= 90 ? [{ a: cx - ww / 2, b: cx + ww / 2, type: 'win' }] : []);
    }
    if (b.ci === 0) {
      const ww = Math.min(56, b.h * .5);
      addWall('v', b.x, b.y, b.y + b.h, 64, b.h >= 90 ? [{ a: cy - ww / 2, b: cy + ww / 2, type: 'win' }] : []);
    }
    if (b.ci === b.rowLen - 1) addWall('v', b.x + b.w, b.y, b.y + b.h, 8, []);
    else {
      const dl = Math.min(34, b.h * .6), a = cy - dl / 2;
      addWall('v', b.x + b.w, b.y, b.y + b.h, 28, [{ a, b: a + dl, type: 'door' }]);
      doorLeaf('v', b.x + b.w, a, a + dl);
    }
    if (b.last) {
      const hole = (PLAN.floor === 1 && b === boxes[0]) ? [{ a: cx - 20, b: cx + 20, type: 'door' }] : [];
      addWall('h', b.y + b.h, b.x, b.x + b.w, 8, hole);
      if (hole.length) L.decals.push(poly(rectPts(cx - 18, b.y + b.h - 16, 36, 11), '#7a6652', .85, .2));
    } else {
      const dl = Math.min(34, b.w * .6), a = cx - dl / 2, open = b.ci % 2 === 0 && b.w >= 60;
      addWall('h', b.y + b.h, b.x, b.x + b.w, 28, open ? [{ a, b: a + dl, type: 'door' }] : []);
      if (open) doorLeaf('h', b.y + b.h, a, a + dl);
    }
  });

  solids.sort((p, q) => p.k - q.k || p.n - q.n);

  const pad = 26;
  const vb = `${f1(minX - pad)} ${f1(minY - pad - 14)} ${f1(maxX - minX + pad * 2)} ${f1(maxY - minY + pad * 2 + 14)}`;
  const svg = `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(t('planTitle'))}">`
    + `<defs><filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${iso ? 3 : 2.5}"/></filter>`
    + `<filter id="blurBig" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>`
    + `<radialGradient id="glowY"><stop offset="0" stop-color="#ffe9a6" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a6" stop-opacity="0"/></radialGradient>${patterns}</defs>`
    + L.ground.join('') + L.floors.join('') + L.rugs.join('') + L.over.join('')
    + `<g filter="url(#blur)" opacity=".24" pointer-events="none">${L.shadows.join('')}</g>`
    + `<g pointer-events="none">${L.decals.join('')}</g>`
    + solids.map(s => s.s).join('')
    + `<g pointer-events="none">${L.rlabels.join('')}</g>`
    + `<g pointer-events="none">${L.labels.join('')}</g></svg>`;
  return { svg, n: nItems };
}

function selectRoomInForm(id) {
  const r = state.rooms.find(x => x.id === id); if (!r) return;
  $('#selFloor').value = String(r.floor); populateRooms(false); $('#selRoom').value = id; updatePrice();
  focusRoom(id, { switchFloor: true });
  toast(t('planSelected', { room: roomName(id) }));
}

function bindPlanEvents(stage) {
  if (stage._bound) return; stage._bound = true;
  stage.addEventListener('click', e => {
    if (e.detail > 1 || PLAN.justDragged) return;
    const el = e.target.closest && e.target.closest('[data-room]'); if (el) selectRoomInForm(el.dataset.room);
  });
  stage.addEventListener('dblclick', e => {
    if (PLAN.justDragged) return;
    const el = e.target.closest && e.target.closest('[data-uid]'); if (el) removeItem(Number(el.dataset.uid));
  });
  stage.addEventListener('mouseover', e => {
    const el = e.target.closest && e.target.closest('[data-uid]'); if (!el) return;
    const l = stage.querySelector('#lbl-' + el.dataset.uid); if (l) l.classList.add('show');
  });
  stage.addEventListener('mouseout', () => $$('.plbl.show', stage).forEach(l => l.classList.remove('show')));
}

/* ---------- drag & drop of objects on the floor plan ---------- */
function planPoint(svg, e) {                       // pointer -> ground coordinates of the plan
  const p0 = svg.createSVGPoint(); p0.x = e.clientX; p0.y = e.clientY;
  const p = p0.matrixTransform(svg.getScreenCTM().inverse());
  if (PLAN.view === '3d') return { x: (p.x / 0.866 + 2 * p.y) / 2, y: (2 * p.y - p.x / 0.866) / 2 };
  return { x: p.x, y: p.y };
}
const snapItems = list => list.map(i => ({ uid: i.uid, roomId: i.roomId, pos: i.pos ? { ...i.pos } : null }));

function moveItem(uid, nx, ny) {
  const it = state.items.find(i => i.uid === uid), info = PLAN.placed[uid], boxes = PLAN.lay.boxes;
  if (!it || !info) return renderPlan();
  const cx = nx + info.w / 2, cy = ny + info.d / 2;
  const tb = boxes.find(b => cx >= b.x && cx < b.x + b.w && cy >= b.y && cy < b.y + b.h)
    || boxes.find(b => b.room.id === info.roomId);
  if (tb.room.id === info.roomId && Math.abs(nx - info.x) < 1 && Math.abs(ny - info.y) < 1) return renderPlan();

  const affected = state.items.filter(i => i.roomId === info.roomId || i.roomId === tb.room.id);
  const before = snapItems(affected);
  // freeze the automatically placed neighbours so they stay where they are
  affected.forEach(i => {
    const p = PLAN.placed[i.uid]; if (i.pos || !p) return;
    const b = boxes.find(q => q.room.id === i.roomId);
    i.pos = { fx: (p.x - b.x) / b.w, fy: (p.y - b.y) / b.h, s: p.s };
  });
  // keep the object inside the room it was dropped in
  const mg = 10;
  nx = Math.min(Math.max(nx, tb.x + mg), Math.max(tb.x + mg, tb.x + tb.w - info.w - mg));
  ny = Math.min(Math.max(ny, tb.y + mg), Math.max(tb.y + mg, tb.y + tb.h - info.d - mg));
  it.roomId = tb.room.id;
  it.pos = { fx: (nx - tb.x) / tb.w, fy: (ny - tb.y) / tb.h, s: info.s };

  state.undo.push({ type: 'move', name: it.name, before, after: snapItems(affected) }); state.redo.clear();
  log('l_move', { name: it.name, roomId: it.roomId });
  afterChange();
}

function resetLayout() {
  const ids = new Set(state.rooms.filter(r => r.floor === PLAN.floor).map(r => r.id));
  const affected = state.items.filter(i => ids.has(i.roomId) && i.pos);
  if (!affected.length) return toast(t('planNothingReset'), 'warn');
  const before = snapItems(affected);
  affected.forEach(i => { i.pos = null; });
  state.undo.push({ type: 'move', label: t('planReset'), before, after: snapItems(affected) }); state.redo.clear();
  log('l_reset', { n: PLAN.floor });
  afterChange();
}

function bindPlanDrag(stage) {
  if (stage._drag) return; stage._drag = true;
  let d = null;
  const clamp = (v, a, b) => Math.min(Math.max(v, a), Math.max(a, b));
  const boxAt = (cx, cy) => PLAN.lay.boxes.find(b => cx >= b.x && cx < b.x + b.w && cy >= b.y && cy < b.y + b.h);

  const move = e => {
    if (!d || e.pointerId !== d.id) return;
    const g = planPoint(d.svg, e), i = d.info;
    let dx = g.x - d.start.x, dy = g.y - d.start.y;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 5) return;           // small movement = a click, not a drag
      d.moved = true; stage.classList.add('dragging');
      d.els.forEach(el => el.classList.add('drag-on'));
    }
    const nx = clamp(i.x + dx, 0, PLAN.lay.W - i.w), ny = clamp(i.y + dy, 0, PLAN.lay.H - i.d);
    d.nx = nx; d.ny = ny; dx = nx - i.x; dy = ny - i.y;
    const iso = PLAN.view === '3d';
    const tx = iso ? (dx - dy) * 0.866 : dx, ty = iso ? (dx + dy) * 0.5 : dy;
    d.els.forEach(el => el.setAttribute('transform', `translate(${tx.toFixed(1)} ${ty.toFixed(1)})`));
    $$('.plan-room.drop', d.svg).forEach(r => r.classList.remove('drop'));
    const tb = boxAt(nx + i.w / 2, ny + i.d / 2);
    if (tb) { const r = $(`.plan-room[data-room="${tb.room.id}"]`, d.svg); if (r) r.classList.add('drop'); }
  };
  const up = e => {
    if (!d || e.pointerId !== d.id) return;
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', up);
    const cur = d; d = null;
    stage.classList.remove('dragging');
    if (!cur.moved) return;
    PLAN.justDragged = true; setTimeout(() => { PLAN.justDragged = false; }, 60);
    if (e.type === 'pointercancel') return renderPlan();
    moveItem(cur.uid, cur.nx, cur.ny);
  };

  stage.addEventListener('pointerdown', e => {
    if (e.button !== 0 || d) return;
    const el = e.target.closest && e.target.closest('[data-uid]'); if (!el) return;
    const uid = Number(el.dataset.uid), info = PLAN.placed && PLAN.placed[uid]; if (!info) return;
    const svg = stage.querySelector('svg'); if (!svg) return;
    e.preventDefault();
    d = { uid, svg, info, id: e.pointerId, start: planPoint(svg, e), moved: false, nx: info.x, ny: info.y, els: $$(`[data-uid="${uid}"]`, svg) };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  });
}

function renderPlan() {
  const stage = $('#planStage'); if (!stage || !state.house) return;
  const h = state.house, iso = PLAN.view === '3d';
  if (PLAN.floor > h.floors || PLAN.floor < 1) PLAN.floor = 1;

  const tabs = $('#planFloorTabs'); tabs.innerHTML = '';
  for (let f = 1; f <= h.floors; f++) {
    const b = document.createElement('button'); b.type = 'button';
    b.textContent = t('floor') + ' ' + f; b.classList.toggle('active', f === PLAN.floor);
    b.addEventListener('click', () => { PLAN.floor = f; renderPlan(); });
    tabs.appendChild(b);
  }
  $('#btnPlan2d').classList.toggle('active', !iso);
  $('#btnPlan3d').classList.toggle('active', iso);
  stage.classList.toggle('iso', iso);

  const lay = planLayout(PLAN.floor);
  if (!lay) { stage.innerHTML = ''; return; }
  const out = buildPlanSvg(lay, iso, h);
  stage.innerHTML = out.svg;
  bindPlanEvents(stage);
  bindPlanDrag(stage);
  afterPlanRender(stage);

  const lg = $('#planLegend'); lg.innerHTML = '';
  const info = document.createElement('strong');
  info.textContent = t('planFloorInfo', { floor: t('floor') + ' ' + PLAN.floor, area: (h.area / h.floors).toFixed(1), n: out.n });
  lg.appendChild(info);
  CATALOG.forEach(c => {
    const s = document.createElement('span');
    s.innerHTML = `<i class="dot" style="background:${CAT_COLORS[c.id]}"></i>`;
    s.appendChild(document.createTextNode(c.names[lang]));
    lg.appendChild(s);
  });
  const hint = document.createElement('span'); hint.className = 'hint'; hint.textContent = t('planHint'); lg.appendChild(hint);
}

/* --------------------------- Language ------------------------------ */
function applyLang() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('.lang-switch button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  setAuthMode(state.authMode);
  renderTips();
  if (state.house) { refreshRoomNames(); populateAddForm(); renderAll(); }
  if (!$('#setupView').hidden) renderFloorEditors();      // room editor texts follow the language too
  if (state.openTip) openTip(state.openTip);   // refresh open modal text
  const out = $('#smartOut'); if (!out.hidden && state.items.length) smartAnalysis();
  renderChips(); renderChat(false);
  refreshNavLabels(); renderTicker();
}
function setLang(l) { lang = l; store.set('ssf_lang', l); applyLang(); }

/* =====================================================================
   AI CONSULTANT
   Mode 1 (default): built-in multilingual knowledge base, free, offline.
   Mode 2 (optional): set AI_ENDPOINT to your proxy URL (Cloudflare Worker)
   to get answers from a real LLM. Falls back to Mode 1 on any error.
   ===================================================================== */
const AI_ENDPOINT = '';   // e.g. 'https://ssf-ai.YOURNAME.workers.dev'

const KB = [
  { id: 'app',
    keys: ['how to use', 'how do i use', 'how does this work', 'tutorial', 'undo', 'redo', 'queue', 'bfs', 'dfs', 'algorithm', 'graph', 'website',
      'necə işlə', 'necə istifadə', 'növbə', 'geri al', 'təkrar et', 'alqoritm', 'qraf',
      'как пользоваться', 'как работает', 'очеред', 'отменить', 'повторить', 'алгоритм', 'граф', 'приложени'],
    en: `How to use SmartSpace & Flow:
• Add: choose category → subcategory → product, then floor, room and quantity; the price goes into the budget automatically. You can also add your own item or a ready set.
• Queue (FIFO): "Add to queue" collects items, then you confirm them one by one in order.
• Undo/Redo: reverses add, remove and move actions (stack).
• Search (linear) and Sort A→Z (bubble sort) help you find products in the table.
• BFS/DFS: choose a start room and watch the traversal order across neighboring rooms.
• Floor plan: every added element appears inside its room; switch between 2D and 3D views and drag objects to move them.
• Smart control: cost per m², empty rooms and cheaper alternatives.`,
    az: `SmartSpace & Flow necə işləyir:
• Əlavə: kateqoriya → alt kateqoriya → məhsul, sonra mərtəbə, otaq və miqdar; qiymət büdcəyə avtomatik əlavə olunur. Öz məhsulunuzu və ya hazır dəsti də əlavə edə bilərsiniz.
• Növbə (FIFO): “Növbəyə əlavə et” elementləri toplayır, sonra sırayla təsdiqləyirsiniz.
• Geri al/Təkrar et: əlavə, silmə və köçürmə əməliyyatlarını geri qaytarır (stek).
• Axtarış (xətti) və A→Z sıralama (bubble sort) cədvəldə məhsulu tapmağa kömək edir.
• BFS/DFS: başlanğıc otaq seçib qonşu otaqlar üzrə gəzinti ardıcıllığına baxın.
• Mərtəbə planı: əlavə edilən hər element öz otağında görünür; 2D və 3D görünüş arasında keçid edin, obyektləri sürüşdürərək köçürün.
• Ağıllı idarəetmə: 1 m² xərci, boş otaqlar və daha ucuz alternativlər.`,
    ru: `Как пользоваться SmartSpace & Flow:
• Добавление: категория → подкатегория → товар, затем этаж, комната и количество; цена автоматически идёт в бюджет. Можно добавить и свой товар или готовый набор.
• Очередь (FIFO): «В очередь» накапливает позиции, затем подтверждайте их по порядку.
• Отменить/Повторить: откатывает добавление, удаление и перемещение (стек).
• Поиск (линейный) и сортировка А→Я (пузырьком) помогают найти товар в таблице.
• BFS/DFS: выберите стартовую комнату и смотрите порядок обхода соседних комнат.
• План этажей: каждый добавленный элемент отображается в своей комнате; переключайтесь между 2D и 3D и перетаскивайте объекты.
• Умное управление: стоимость за м², пустые комнаты и более дешёвые аналоги.` },

  { id: 'color',
    keys: ['color', 'colour', 'palette', 'paint', 'shade', 'rəng', 'boya', 'palitr', 'цвет', 'краск', 'палитр', 'покрас', 'оттен'],
    en: `Choosing colors and paint:
• Use the 60-30-10 rule: 60% main neutral, 30% secondary, 10% accent.
• Light tones enlarge small rooms; dark tones suit large, bright rooms or a single feature wall.
• Cool blues and greens calm bedrooms; warm yellow and terracotta energize kitchens.
• Paint the ceiling lighter than the walls to add perceived height.
• Test a sample on the wall and check it in morning and evening light.
Paint quantity: about 7–10 m² per liter per coat, so 10 L covers roughly 70–100 m² for one coat.`,
    az: `Rəng və boya seçimi:
• 60-30-10 qaydası: 60% əsas neytral, 30% ikinci, 10% aksent rəng.
• Açıq tonlar kiçik otağı böyüdür; tünd tonlar iri və işıqlı otaqlara və ya bir aksent divara uyğundur.
• Mavi və yaşıl yataq otağını sakitləşdirir; sarı və terrakota mətbəxi canlandırır.
• Tavanı divarlardan açıq boyayın, hündürlük hissi artır.
• Nümunəni divarda sınayın, səhər və axşam işığında baxın.
Boya sərfi: bir qat üçün təxminən 7–10 m²/litr, yəni 10 litr bir qatda təxminən 70–100 m² örtür.`,
    ru: `Выбор цвета и краски:
• Правило 60-30-10: 60% основной нейтральный, 30% дополнительный, 10% акцент.
• Светлые тона увеличивают небольшие комнаты; тёмные подходят для больших светлых комнат или одной акцентной стены.
• Синий и зелёный успокаивают в спальне; жёлтый и терракота бодрят на кухне.
• Красьте потолок светлее стен, чтобы визуально добавить высоту.
• Пробуйте образец на стене и смотрите при утреннем и вечернем свете.
Расход краски: примерно 7–10 м² на литр за слой, то есть 10 л покрывают около 70–100 м² в один слой.` },

  { id: 'lighting',
    keys: ['light', ' led ', 'lamp', 'bulb', 'chandelier', 'işıq', 'lampa', 'lüstr', 'освещ', 'ламп', 'люстр', 'светильн', 'светодиод', 'торшер', ' свет '],
    en: `Lighting plan (3 layers):
• Ambient: ceiling LED panels or a chandelier; about 100–200 lumens per m² in living rooms and 300+ in kitchens.
• Task: under-cabinet strips in the kitchen, a reading lamp by the sofa or bed, a desk lamp at the workspace.
• Accent: LED strips, wall lights and floor lamps for mood.
Use 2700–3000K warm white in bedrooms and living rooms and 4000K in kitchens and offices. Add dimmers in the living room, and decide switch and cable positions before the walls are finished.`,
    az: `İşıqlandırma planı (3 qat):
• Ümumi işıq: tavan LED panelləri və ya lüstr; qonaq otağında təxminən 100–200 lümen/m², mətbəxdə 300+.
• İşçi işıq: mətbəxdə şkaf altı lent, divan və ya çarpayı yanında oxu lampası, iş masasında masa lampası.
• Aksent: əhval üçün LED lent, divar çıraqları, torşer.
Yataq və qonaq otaqlarında 2700–3000K isti ağ, mətbəx və iş sahəsində 4000K seçin. Qonaq otağına dimmer əlavə edin, açarların və kabellərin yerini divarlar bitməmişdən əvvəl müəyyən edin.`,
    ru: `План освещения (3 слоя):
• Общий свет: потолочные LED-панели или люстра; около 100–200 лм/м² в гостиной и 300+ на кухне.
• Рабочий свет: лента под кухонными шкафами, лампа для чтения у дивана или кровати, настольная лампа на рабочем месте.
• Акцентный: LED-лента, бра, торшеры для настроения.
В спальне и гостиной берите тёплый белый 2700–3000K, на кухне и в кабинете — 4000K. Добавьте диммер в гостиной и определите места выключателей и кабелей до отделки стен.` },

  { id: 'layout',
    keys: ['layout', 'arrange', 'furniture', 'space', 'walkway', 'movement', 'small room', 'yerləş', 'mebel', 'məkan', 'keçid', 'планиров', 'мебел', 'пространств', 'расстав', 'проход', 'перемещ'],
    en: `Space and flow:
• Keep main walkways 90–100 cm wide; 60–70 cm is the minimum between furniture.
• Leave 100–120 cm in front of kitchen counters and about 45 cm between a sofa and coffee table.
• Doors should open toward a wall, not into the middle of the room.
• In small rooms use light colors, wall-mounted shelves and multi-functional furniture (storage beds, folding tables).
• Place the biggest piece first (bed or sofa), then arrange the rest around it.
Tip: use the floor plan (drag objects to try layouts) and the BFS/DFS buttons to see how rooms connect; rooms with many neighbors need the most open space.`,
    az: `Məkan və hərəkət:
• Əsas keçidlər 90–100 sm, mebellər arası minimum 60–70 sm olmalıdır.
• Mətbəx tezgahının qarşısında 100–120 sm, divan ilə jurnal masası arasında təxminən 45 sm boşluq saxlayın.
• Qapılar otağın ortasına deyil, divara doğru açılmalıdır.
• Kiçik otaqlarda açıq rənglər, asma rəflər və çoxfunksiyalı mebel (qutulu çarpayı, açılan stol) seçin.
• Əvvəlcə ən böyük əşyanı (çarpayı və ya divan) yerləşdirin, qalanını onun ətrafında düzün.
Məsləhət: mərtəbə planından (yerləşməni sınamaq üçün obyektləri sürüşdürün) və BFS/DFS düymələrindən istifadə edib otaqların əlaqəsinə baxın; çox qonşusu olan otaqlara daha çox açıq yer lazımdır.`,
    ru: `Пространство и перемещение:
• Основные проходы — 90–100 см, между мебелью минимум 60–70 см.
• Перед кухонной столешницей оставьте 100–120 см, между диваном и журнальным столиком около 45 см.
• Двери должны открываться к стене, а не в центр комнаты.
• В маленьких комнатах выбирайте светлые цвета, навесные полки и многофункциональную мебель (кровать с ящиками, раскладной стол).
• Сначала поставьте самый крупный предмет (кровать или диван), остальное расставьте вокруг него.
Совет: используйте план этажей (перетаскивайте объекты, чтобы примерить расстановку) и кнопки BFS/DFS, чтобы увидеть связи между комнатами; комнатам с множеством соседей нужно больше свободного места.` },

  { id: 'budget',
    keys: ['budget', 'cost', 'price', 'cheap', 'save', 'saving', 'expens', 'how much', 'büdcə', 'qiymət', 'xərc', 'ucuz', 'qənaət', 'nə qədər', 'бюджет', 'стоимост', 'цена', 'цену', 'цены', 'дешев', 'эконом', 'сколько'],
    en: `Budget control:
• Prioritize: structure and engineering first, finishes second, furniture and lighting last.
• Add a 10–15% reserve for surprises and a 5–10% material surplus for cutting.
• Compare at least 3 stores or brands for big items (sofa, fridge, AC).
• Save on easily replaceable things (decor, lamps), but never on wiring, plumbing and waterproofing.
• Press "Smart control" to find cheaper stores for the same products.`,
    az: `Büdcəyə nəzarət:
• Prioritet: əvvəl konstruksiya və mühəndislik, sonra bəzək materialları, axırda mebel və işıqlandırma.
• Gözlənilməz xərclər üçün 10–15% ehtiyat, kəsim üçün 5–10% material ehtiyatı ayırın.
• Bahalı məhsullar (divan, soyuducu, kondisioner) üçün ən azı 3 mağaza/brendi müqayisə edin.
• Dekor və lampa kimi asan dəyişən şeylərdə qənaət edin; elektrik, santexnika və su izolyasiyasında qənaət etməyin.
• “Ağıllı idarəetmə” düyməsi eyni məhsulun daha ucuz olduğu mağazaları göstərir.`,
    ru: `Контроль бюджета:
• Приоритеты: сначала конструкции и инженерия, затем отделка, в конце мебель и освещение.
• Заложите 10–15% резерва на непредвиденное и 5–10% запаса материалов на подрезку.
• Для дорогих покупок (диван, холодильник, кондиционер) сравните минимум 3 магазина или бренда.
• Экономьте на легко заменяемом (декор, лампы), но не на проводке, сантехнике и гидроизоляции.
• Кнопка «Умное управление» покажет магазины, где тот же товар дешевле.` },

  { id: 'flooring',
    keys: ['flooring', 'laminate', 'tile', 'parquet', ' floor ', 'döşəmə', 'laminat', 'kafel', 'parket', 'напольн', 'ламинат', 'плитк', 'паркет', 'покрыти', ' пол ', ' полы ', ' пола '],
    en: `Flooring:
• Porcelain tile: best for kitchens, bathrooms and entrances; water resistant and durable.
• Laminate: affordable and quick to install; choose a water-resistant class for kitchens and hallways.
• Parquet/oak: warm and long-lasting, but more expensive and sensitive to moisture.
• Order 5–10% extra for cutting, and level the subfloor first, because an uneven base ruins any covering.
• Underfloor heating works best with tile and thin laminate.`,
    az: `Döşəmə seçimi:
• Farfor kafel: mətbəx, hamam və giriş üçün ən yaxşısı, suya davamlı və möhkəmdir.
• Laminat: əlverişli və tez quraşdırılır; mətbəx və dəhlizlər üçün suya davamlı sinif seçin.
• Parket/palıd: isti və uzunömürlüdür, amma baha və rütubətə həssasdır.
• Kəsim üçün 5–10% artıq alın; əvvəlcə əsası düzləyin, yoxsa heç bir örtük yaxşı görünməz.
• İsidilən döşəmə kafel və nazik laminatla daha yaxşı işləyir.`,
    ru: `Напольные покрытия:
• Керамогранит: лучший выбор для кухни, ванной и прихожей; влагостойкий и прочный.
• Ламинат: доступный и быстро укладывается; для кухни и коридора берите влагостойкий класс.
• Паркет/дуб: тёплый и долговечный, но дороже и боится влаги.
• Берите 5–10% запаса на подрезку; сначала выровняйте основание, иначе любое покрытие будет выглядеть плохо.
• Тёплый пол лучше работает с плиткой и тонким ламинатом.` },

  { id: 'kitchen',
    keys: ['kitchen', 'cook', 'fridge', 'refrigerator', 'mətbəx', 'soyuducu', 'ocaq', 'кухн', 'холодильн'],
    en: `Kitchen planning:
• Follow the work triangle: sink, cooktop and fridge each 1.2–2.7 m from one another.
• Leave 100–120 cm between facing counters.
• Plan at least 4–6 sockets above the counter plus dedicated lines for the oven and dishwasher.
• Choose a hood that vents outside if possible.
• Typical order of work: plumbing and electrics → tiles/floor → cabinets → appliances.
• Compare fridge brands in the catalog; prices differ a lot.`,
    az: `Mətbəx planlaşdırması:
• “İş üçbucağı” qaydası: lavabo, ocaq və soyuducu arasındakı məsafə 1,2–2,7 m olsun.
• Qarşı-qarşıya tezgahlar arasında 100–120 sm saxlayın.
• Tezgah üstündə ən azı 4–6 rozetka, soba və qabyuyan üçün ayrıca xətt nəzərdə tutun.
• Mümkündürsə, havanı çölə atan davlumbaz seçin.
• İşlərin ardıcıllığı: santexnika və elektrik → kafel/döşəmə → mebel → texnika.
• Kataloqda soyuducu brendlərini müqayisə edin, qiymət fərqi böyükdür.`,
    ru: `Планирование кухни:
• Правило рабочего треугольника: мойка, плита и холодильник на расстоянии 1,2–2,7 м друг от друга.
• Между противоположными столешницами оставьте 100–120 см.
• Предусмотрите минимум 4–6 розеток над столешницей и отдельные линии для духовки и посудомойки.
• По возможности выбирайте вытяжку с отводом наружу.
• Порядок работ: сантехника и электрика → плитка/пол → шкафы → техника.
• Сравните бренды холодильников в каталоге: разница в цене большая.` },

  { id: 'engineering',
    keys: ['plumb', 'pipe', 'electric', 'wiring', 'socket', 'cable', 'water', 'santexnika', 'elektrik', 'kabel', 'boru', 'rozetka', 'сантех', 'труб', 'электр', 'проводк', 'розетк', 'кабел', 'водопровод'],
    en: `Electrical and plumbing:
• Do this before finishing the walls; changes later are expensive.
• Electrical: 1.5 mm² cable for lighting, 2.5 mm² for sockets; separate lines for the oven, AC and water heater; install an RCD in the switchboard.
• Plumbing: PPR pipes for water supply, a shut-off valve for each bathroom and the kitchen, and a pressure test before closing the walls.
• Group wet zones to shorten pipe runs and waterproof the bathroom.
• Have a licensed electrician or plumber make the final connections.`,
    az: `Elektrik və santexnika:
• Bunları divarlar bəzənməzdən əvvəl edin; sonradan dəyişmək bahadır.
• Elektrik: işıq üçün 1,5 mm², rozetkalar üçün 2,5 mm² kabel; soba, kondisioner və su qızdırıcısı üçün ayrı xətlər; şitdə qaçaq cərəyan rölesi (UZO) qoyun.
• Santexnika: su xətti üçün PPR boru, hər hamam və mətbəxə ayrıca bağlayıcı kran; divarları bağlamazdan əvvəl təzyiq sınağı keçirin.
• Islaq zonaları bir yerdə toplayın, hamamda su izolyasiyası edin.
• Son qoşulmanı lisenziyalı usta ilə edin.`,
    ru: `Электрика и сантехника:
• Делайте это до отделки стен: переделки потом дорогие.
• Электрика: кабель 1,5 мм² для освещения и 2,5 мм² для розеток; отдельные линии для духовки, кондиционера и водонагревателя; в щитке нужно УЗО.
• Сантехника: PPR-трубы для водоснабжения, отдельные краны на каждую ванную и кухню; опрессовку проводите до закрытия стен.
• Группируйте мокрые зоны, в ванной делайте гидроизоляцию.
• Финальное подключение доверьте лицензированному специалисту.` },

  { id: 'hvac',
    keys: ['heat', 'cool', 'air condition', ' ac ', 'boiler', 'radiator', 'isitmə', 'kondisioner', 'kombi', 'soyutma', 'qazan', 'отоплен', 'кондиционер', 'котел', 'котёл', 'радиатор', 'охлажд', 'обогрев'],
    en: `Heating and cooling:
• Rule of thumb for cooling: about 100 W per m², so a 12000 BTU (≈3.5 kW) split AC suits a room of 25–35 m².
• Mount the split unit high on a wall, not directly above the bed or sofa.
• Put radiators under windows to offset cold drafts.
• A 24 kW combi boiler is usually enough for an apartment or small house; larger or multi-floor houses need a proper calculation.
• Good insulation and windows save more than any device.`,
    az: `İsitmə və soyutma:
• Soyutma üçün təxminən 100 Vt/m²: 12000 BTU (≈3,5 kVt) kondisioner 25–35 m² otağa uyğundur.
• Kondisioneri divarın yuxarısında, çarpayı və ya divanın düz üstündə olmayaraq yerləşdirin.
• Radiatorları soyuq hava axınını kəsmək üçün pəncərələrin altına qoyun.
• 24 kVt kombi qazan adətən mənzil və ya kiçik ev üçün kifayətdir; böyük və çoxmərtəbəli evlərdə hesablama lazımdır.
• Yaxşı izolyasiya və pəncərələr istənilən cihazdan çox qənaət edir.`,
    ru: `Отопление и охлаждение:
• Ориентир для охлаждения: около 100 Вт/м², поэтому кондиционер 12000 BTU (≈3,5 кВт) подходит для комнаты 25–35 м².
• Размещайте сплит-систему высоко на стене, не прямо над кроватью или диваном.
• Радиаторы ставьте под окнами, чтобы перекрыть холодный поток воздуха.
• Двухконтурного котла 24 кВт обычно хватает для квартиры или небольшого дома; для больших и многоэтажных домов нужен расчёт.
• Хорошая изоляция и окна экономят больше, чем любое устройство.` }
];

const KB_TEXT = {
  hello: {
    en: "Hello! I'm your home-planning consultant. Ask me about lighting, layout, colors, flooring, kitchen, electrical, heating or budget.",
    az: "Salam! Mən ev planlaşdırma məsləhətçisiyəm. İşıqlandırma, yerləşmə, rənglər, döşəmə, mətbəx, elektrik, isitmə və ya büdcə haqqında soruşun.",
    ru: "Здравствуйте! Я консультант по планированию дома. Спросите об освещении, планировке, цветах, полах, кухне, электрике, отоплении или бюджете."
  },
  fallback: {
    en: "I don't have a detailed answer for that yet. Try asking about: lighting, space planning, colors and paint, flooring, kitchen, electrical and plumbing, heating and cooling, budget, or how to use this app.",
    az: "Bu mövzuda hələ ətraflı cavabım yoxdur. Bunlar haqqında soruşun: işıqlandırma, məkan planı, rəng və boya, döşəmə, mətbəx, elektrik və santexnika, isitmə və soyutma, büdcə və ya tətbiqdən istifadə.",
    ru: "Подробного ответа на это пока нет. Спросите про: освещение, планировку, цвета и краску, полы, кухню, электрику и сантехнику, отопление и охлаждение, бюджет или работу с приложением."
  }
};

const chat = { msgs: [], busy: false };

// lowercase + strip dotted-İ artefacts + treat ı as i, so AZ text matches regardless of case
const nrm = s => s.toLowerCase().replace(/\u0307/g, '').replace(/ı/g, 'i');

function ctxLine(id) {
  const h = state.house; if (!h) return '';
  const sum = total();
  if (id === 'budget') {
    let s = t('ctxBudget', { sum: fmt(sum), perm2: fmt(sum / h.area) });
    if (h.budget) s += h.budget >= sum ? t('ctxLimitOk', { v: fmt(h.budget - sum) }) : t('ctxLimitOver', { v: fmt(sum - h.budget) });
    return '\n\n' + s;
  }
  if (id === 'layout') return '\n\n' + t('ctxLayout', { area: h.area, rooms: h.rooms, each: (h.area / h.rooms).toFixed(1) });
  return '';
}

function localAnswer(text) {
  if (/^\s*(hi|hello|hey|salam|привет|здравствуйте|добрый день)(?=[\s!.,?]|$)/i.test(text)) return KB_TEXT.hello[lang];
  const q = ' ' + nrm(text).replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim() + ' ';
  let best = null, bestScore = 0;
  for (const topic of KB) {
    let score = 0;
    for (const key of topic.keys) if (q.includes(nrm(key))) score++;
    if (score > bestScore) { best = topic; bestScore = score; }
  }
  return best ? best[lang] + ctxLine(best.id) : KB_TEXT.fallback[lang];
}

async function askRemote() {
  const ctrl = new AbortController(), to = setTimeout(() => ctrl.abort(), 25000);
  try {
    const messages = chat.msgs.filter(m => !m.welcome)
      .map(m => ({ role: m.role === 'bot' ? 'assistant' : 'user', content: m.text }));
    const h = state.house;
    const context = h ? `House: ${h.floors} floors, ${h.rooms} rooms, ${h.area} m2. Items: ${state.items.length}. Total cost: ${total().toFixed(2)} AZN. Budget limit: ${h.budget || 'none'}.` : '';
    const r = await fetch(AI_ENDPOINT, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang, messages, context }), signal: ctrl.signal
    });
    if (!r.ok) return null;
    const j = await r.json();
    return (j.reply || '').trim() || null;
  } finally { clearTimeout(to); }
}

async function sendChat(text) {
  text = (text || '').trim();
  if (!text || chat.busy) return;
  chat.msgs.push({ role: 'user', text });
  chat.busy = true; renderChat(true);
  let reply = null;
  if (AI_ENDPOINT) reply = await askRemote().catch(() => null);
  if (!reply) {
    await new Promise(r => setTimeout(r, 450 + Math.random() * 450));
    reply = localAnswer(text);
  }
  chat.msgs.push({ role: 'bot', text: reply });
  chat.busy = false; renderChat(false);
}

function renderChat(typing) {
  const log = $('#chatLog'); if (!log) return;
  log.innerHTML = '';
  chat.msgs.forEach(m => {
    const d = document.createElement('div');
    d.className = 'msg ' + m.role;
    d.textContent = m.welcome ? t('consultWelcome') : m.text;
    log.appendChild(d);
  });
  if (typing) {
    const d = document.createElement('div'); d.className = 'msg bot typing';
    d.innerHTML = '<i></i><i></i><i></i>'; log.appendChild(d);
  }
  log.scrollTop = log.scrollHeight;
  $('#chatChips').hidden = chat.msgs.length > 1;
}

function renderChips() {
  const box = $('#chatChips'); if (!box) return;
  box.innerHTML = '';
  ['chipLight', 'chipBudget', 'chipLayout', 'chipColor'].forEach(k => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = t(k);
    b.addEventListener('click', () => sendChat(t(k)));
    box.appendChild(b);
  });
}

function toggleChat() {
  const p = $('#chatPanel'); p.hidden = !p.hidden;
  if (!p.hidden) { renderChat(false); $('#chatInput').focus(); }
}

function initChat() {
  chat.msgs = [{ role: 'bot', welcome: true }];
  $('#chatFab').addEventListener('click', toggleChat);
  $('#chatClose').addEventListener('click', toggleChat);
  $('#chatForm').addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('#chatInput'), v = inp.value; inp.value = '';
    sendChat(v);
  });
}

/* =====================================================================
   DYNAMIC SCROLL EFFECTS
   reveal on scroll, counters, progress bar, parallax, section nav,
   quick-actions bar, back-to-top, rotating tip banner
   ===================================================================== */
const REDUCE = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

/* ---- animated counters ---- */
const _num = new WeakMap();
function countTo(el, to, format, dur = 1000) {
  const from = _num.has(el) ? _num.get(el) : 0;
  _num.set(el, to);
  cancelAnimationFrame(el._raf);
  if (REDUCE || from === to) { el.textContent = format(to); return; }
  const box = el.closest('.stat');
  if (box) { box.classList.remove('pulse'); void box.offsetWidth; box.classList.add('pulse'); }
  const t0 = performance.now();
  const step = now => {
    const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = format(from + (to - from) * e);
    if (p < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}
function resetCounters() { ['#stTotal', '#stItems', '#stFloors', '#stArea', '#stRemain'].forEach(s => _num.delete($(s))); }

/* ---- reveal on scroll ---- */
const REV = { io: null, items: [] };
function initReveal() {
  if (REDUCE || !('IntersectionObserver' in window)) return;
  const items = [];
  items.push([$('#ticker'), 'up', 0]);
  $$('#dashView .stat').forEach((el, i) => items.push([el, 'pop', 80 + i * 90]));
  $$('.dash-grid > .col').forEach((col, ci) =>
    [...col.children].forEach((el, i) => items.push([el, ci ? 'right' : 'left', ci * 120 + i * 160])));
  $$('#dashView > .card.full').forEach(el => items.push([el, 'up', 0]));

  REV.io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target; REV.io.unobserve(el);
      el.classList.add('in');
      el._t = setTimeout(() => el.classList.add('done'), 1500);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  items.forEach(([el, kind, d]) => {
    if (!el) return;
    el.dataset.reveal = kind; el.style.setProperty('--d', d + 'ms'); REV.items.push(el);
  });
}
function replayReveal() {
  if (!REV.io) return;
  REV.items.forEach(el => { clearTimeout(el._t); el.classList.remove('in', 'done'); REV.io.observe(el); });
}

/* ---- section navigator ---- */
let NAV = [];
function buildNav() {
  const cols = $$('.dash-grid > .col');
  const targets = [cols[0].children[0], cols[0].children[1], cols[1].children[0], cols[1].children[1],
    $('#planCard'), $('#floorsWrap').closest('.card'), $('#itemsTable').closest('.card')];
  const icons = ['➕', '🧠', '💡', '🕘', '🏠', '🧱', '📋'];
  const box = $('#secNav'); box.innerHTML = '';
  NAV = targets.map((el, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = icons[i];
    b.addEventListener('click', () => goTo(el)); box.appendChild(b);
    return { el, b };
  });
}
function refreshNavLabels() {
  NAV.forEach(n => { const h = $('h2', n.el), l = h ? h.textContent : ''; n.b.dataset.label = l; n.b.setAttribute('aria-label', l); });
}
function goTo(el) {
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 1500);
}
function updateNavActive() {
  if (!NAV.length || $('#dashView').hidden) return;
  let cur = 0;
  NAV.forEach((n, i) => { if (n.el.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
  NAV.forEach((n, i) => n.b.classList.toggle('active', i === cur));
}

/* ---- rotating tip banner ---- */
let tickIdx = 0;
function renderTicker() {
  const el = $('#tickerText'); if (!el) return;
  const id = TIP_ORDER[tickIdx % TIP_ORDER.length], c = TIPS[id][lang];
  el.classList.remove('swap'); void el.offsetWidth;
  el.textContent = c.title + ': ' + c.short; el.dataset.tip = id; el.classList.add('swap');
}

/* ---- init all effects ---- */
function initFX() {
  initReveal(); buildNav();

  const bar = $('#scrollBar'), top = $('#toTop'), quick = $('#quickBar'), bg = $('.bg-layer');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      top.classList.toggle('show', y > 500);
      quick.classList.toggle('show', y > 380);
      if (!REDUCE) bg.style.transform = `translate3d(0, ${-Math.min(y * 0.05, innerHeight * 0.035)}px, 0) scale(1.08)`;
      updateNavActive();
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // quick-actions bar
  const cols = $$('.dash-grid > .col'), addCard = cols[0].children[0], smartCard = cols[0].children[1];
  quick.addEventListener('click', e => {
    const b = e.target.closest('button[data-q]'); if (!b || b.disabled) return;
    switch (b.dataset.q) {
      case 'add': goTo(addCard); setTimeout(() => { const f = ADD.mode === 'custom' ? $('#cuName') : ADD.mode === 'catalog' ? $('#catSearch') : $('#selPack'); if (f) f.focus({ preventScroll: true }); }, 600); break;
      case 'search': goTo(smartCard); setTimeout(() => $('#inSearch').focus({ preventScroll: true }), 600); break;
      case 'undo': doUndo(); break;
      case 'redo': doRedo(); break;
      case 'smart': smartAnalysis(); smartCard.scrollIntoView({ behavior: 'smooth', block: 'center' }); break;
    }
  });

  // rotating tip banner
  const tk = $('#ticker');
  tk.addEventListener('click', () => { const id = $('#tickerText').dataset.tip; if (id) openTip(id); });
  tk.addEventListener('keydown', e => { if (e.key === 'Enter') tk.click(); });
  setInterval(() => { tickIdx++; renderTicker(); }, 5000);

  // mouse spotlight on cards
  document.addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.card'); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  // 3D tilt on tip cards
  const grid = $('#tipsGrid');
  grid.addEventListener('pointermove', e => {
    const c = e.target.closest('.tip-card'); if (!c || REDUCE) return;
    const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(700px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateY(-4px)`;
  });
  grid.addEventListener('pointerout', e => {
    const c = e.target.closest('.tip-card'); if (c && !c.contains(e.relatedTarget)) c.style.transform = '';
  });
}

/* =====================================================================
   VISUAL LAYER: page transitions, floor/room transitions, ripples, hover effects
   ===================================================================== */
function enterView(name) {
  const el = name === 'auth' ? $('#authView') : name === 'setup' ? $('#setupView') : $('#dashView');
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (name === 'dash') { PLAN._key = null; PLAN.seen = new Set(); }
  if (REDUCE) return;
  el.classList.remove('view-enter'); void el.offsetWidth; el.classList.add('view-enter');
  setTimeout(() => el.classList.remove('view-enter'), 700);
  if (name === 'setup') {
    const fe = $('#floorEditors'); fe.classList.add('setup-enter');
    setTimeout(() => fe.classList.remove('setup-enter'), 1200);
  }
}

/* after every plan render: animate floor/view changes, drop in new objects, keep the room selection */
function afterPlanRender(stage) {
  const key = PLAN.floor + PLAN.view, prev = PLAN._f || PLAN.floor;
  if (PLAN._key !== key) {
    stage.style.setProperty('--dy', (PLAN.floor > prev ? 26 : PLAN.floor < prev ? -26 : 0) + 'px');
    stage.classList.remove('swap'); void stage.offsetWidth; stage.classList.add('swap');
    PLAN._key = key; PLAN._f = PLAN.floor; PLAN.seen = new Set();
  }
  const svg = stage.querySelector('svg'); if (!svg) return;
  const seen = PLAN.seen || (PLAN.seen = new Set()), groups = new Map();
  $$('[data-uid]', svg).forEach(el => { const u = el.dataset.uid; if (!groups.has(u)) groups.set(u, []); groups.get(u).push(el); });
  let n = 0;
  groups.forEach((els, u) => {
    if (seen.has(u)) return; seen.add(u);
    if (REDUCE) return;
    const delay = Math.min(n++ * 55, 700);
    els.forEach(el => { el.classList.add('pl-new'); el.style.animationDelay = delay + 'ms'; });
  });
  applyRoomSelection(svg);
}

function applyRoomSelection(svg) {
  $$('.plan-room.selected', svg).forEach(r => r.classList.remove('selected'));
  if (!PLAN.selRoom) return;
  const r = $(`.plan-room[data-room="${PLAN.selRoom}"]`, svg);
  if (r) r.classList.add('selected');
}

/* highlight a room on the plan and on its card; switch the plan to the right floor if needed */
function focusRoom(id, opts = {}) {
  const r = roomById(id); if (!r || !state.house) return;
  PLAN.selRoom = id;
  if (opts.switchFloor && r.floor !== PLAN.floor) { PLAN.floor = r.floor; renderPlan(); }
  else { const svg = $('#planStage svg'); if (svg) applyRoomSelection(svg); }
  const poly = $(`#planStage .plan-room[data-room="${id}"]`);
  if (poly && !REDUCE) { poly.classList.remove('pulse'); poly.getBoundingClientRect(); poly.classList.add('pulse'); }
  const card = $(`.room-card[data-room="${id}"]`);
  if (card && !REDUCE) { card.classList.remove('focus'); void card.offsetWidth; card.classList.add('focus'); setTimeout(() => card.classList.remove('focus'), 1400); }
}

function initVisuals() {
  // icon chips in front of the section titles
  const ICONS = ['➕', '🧠', '💡', '🕘', '🏠', '🧱', '📋'];
  NAV.forEach((n, i) => { const h = $('h2', n.el); if (h) h.dataset.ico = ICONS[i]; });

  // top bar tightens after a little scrolling
  const topbar = $('.topbar');
  addEventListener('scroll', () => topbar.classList.toggle('scrolled', scrollY > 12), { passive: true });

  // click ripple
  document.addEventListener('pointerdown', e => {
    if (REDUCE) return;
    const b = e.target.closest && e.target.closest('.btn, .seg button, .tab, .chip, .quickbar button, .chat-fab, .star, .stepper button, .lang-switch button');
    if (!b || b.disabled) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 1.4;
    const s = document.createElement('span'); s.className = 'rip';
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(s); s.addEventListener('animationend', () => s.remove());
  }, { passive: true });

  // every element that gets un-hidden (form modes, search results, chat, modal...) opens with a soft animation
  if (!REDUCE) {
    new MutationObserver(list => list.forEach(m => {
      const el = m.target;
      if (m.oldValue === null || el.hasAttribute('hidden') || el.classList.contains('view')) return;
      el.classList.remove('fx-in'); void el.offsetWidth; el.classList.add('fx-in');
      clearTimeout(el._fx); el._fx = setTimeout(() => el.classList.remove('fx-in'), 700);
    })).observe(document.body, { attributes: true, attributeFilter: ['hidden'], attributeOldValue: true, subtree: true });
  }

  // background follows the mouse a little
  if (!REDUCE && matchMedia('(pointer: fine)').matches) {
    const deco = $('.bg-deco'); let raf = 0, mx = 0, my = 0;
    addEventListener('pointermove', e => {
      mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0; deco.style.setProperty('--px', (mx * -26).toFixed(1) + 'px'); deco.style.setProperty('--py', (my * -18).toFixed(1) + 'px');
      });
    }, { passive: true });
  }

  // furniture on the plan lifts when hovered
  const stage = $('#planStage');
  const setHover = uid => {
    if (PLAN._hov === uid) return;
    $$('.pl-obj.hov', stage).forEach(el => el.classList.remove('hov'));
    PLAN._hov = uid;
    if (uid) $$(`[data-uid="${uid}"]`, stage).forEach(el => el.classList.add('hov'));
  };
  stage.addEventListener('mouseover', e => {
    if (stage.classList.contains('dragging')) return;
    const el = e.target.closest && e.target.closest('[data-uid]'); setHover(el ? el.dataset.uid : null);
  });
  stage.addEventListener('mouseleave', () => setHover(null));
  stage.addEventListener('pointerdown', () => setHover(null));

  // rooms: form <-> plan <-> cards stay in sync
  $('#selRoom').addEventListener('change', () => focusRoom($('#selRoom').value, { switchFloor: true }));
  $('#selFloor').addEventListener('change', () => focusRoom($('#selRoom').value, { switchFloor: true }));
  $('#floorsWrap').addEventListener('click', e => {
    if (e.target.closest('button, input, select, .room-edit')) return;
    const c = e.target.closest('.room-card'); if (!c) return;
    selectRoomInForm(c.dataset.room); goTo($('#planCard'));
  });
}

/* =====================================================================
   EXPANDED ADD-PRODUCT FORM
   catalog (search, brand filter, sorting, favorites), custom item, ready sets,
   discount / VAT / extra costs, status, note, add to one room / floor / house
   ===================================================================== */
const VAT_RATE = 0.18;                                   // change if the tax rate is different
const ADD = { mode: 'catalog' };
const STATUSES = ['planned', 'ordered', 'bought'];
const CAT_ICON = { construction: '🧱', engineering: '⚙️', finishes: '🎨', furniture: '🪑', lighting: '💡', bathroom: '🛁', decor: '🖼️', smart: '📷', outdoor: '🌳' };
const clampN = (v, a, b) => Math.min(Math.max(v, a), b);
const favKey = x => `${x.catId}|${x.subId}|${x.n}|${x.s}`;
const getFavs = () => (state.user ? store.get('ssf_favs_' + state.user.email, []) : []);
const setFavs = a => { if (state.user) store.set('ssf_favs_' + state.user.email, a); };

function curProd() {                                      // product chosen in the catalog selects
  const cat = findCat($('#selCat').value); if (!cat) return null;
  const sub = cat.subs.find(s => s.id === $('#selSub').value); if (!sub) return null;
  const idx = parseInt($('#selProduct').value, 10), p = sub.items[idx];
  return p ? { catId: cat.id, subId: sub.id, idx, p } : null;
}
const keyOf = c => favKey({ catId: c.catId, subId: c.subId, n: c.p.n, s: c.p.s });

/* ---------- ready sets follow the room type ---------- */
const PACK_FOR = { living: 'living', kitchen: 'kitchen', dining: 'kitchen', master: 'bedroom', bedroom: 'bedroom', kids: 'bedroom', guest: 'bedroom',
  bathroom: 'bath', toilet: 'bath', office: 'office', hallway: 'secure', laundry: 'electric', storage: 'electric', garage: 'secure' };
function suggestPack() {                                  // pre-select the set that fits the chosen room type
  const r = roomById($('#selRoom').value), id = r && PACK_FOR[r.type];
  if (id && ADD.mode === 'pack') { $('#selPack').value = id; renderPack(); updatePrice(); }
}

/* ---------- modes ---------- */
function setMode(m) {
  ADD.mode = m;
  $$('#addModes button').forEach(b => b.classList.toggle('active', b.dataset.mode === m));
  const cat = m === 'catalog', cus = m === 'custom', pack = m === 'pack';
  $('#boxSearch').hidden = !cat; $('#boxCatalog').hidden = !cat; $('#boxCustom').hidden = !cus;
  $('#rowCat').hidden = pack; $('#boxPack').hidden = !pack;
  $('#itemOpts').hidden = pack; $('#scopeWrap').hidden = pack;
  renderQuick();
  if (pack) { suggestPack(); renderPack(); }
  if (state.house) updatePrice();
}

/* ---------- fill the selects ---------- */
function populateAddForm() {
  if (!state.house) return;
  fillSelect($('#selSort'), [{ v: 'default', l: t('sortDefault') }, { v: 'asc', l: t('sortAsc') }, { v: 'desc', l: t('sortDesc') }, { v: 'name', l: t('sortName') }], true);
  fillSelect($('#selCat'), CATALOG.map(c => ({ v: c.id, l: c.names[lang] })), true);
  populateSubs(true);
  fillSelect($('#selFloor'), Array.from({ length: state.house.floors }, (_, i) => ({ v: String(i + 1), l: t('floor') + ' ' + (i + 1) })), true);
  populateRooms(true);
  fillSelect($('#startRoom'), state.rooms.map(r => ({ v: r.id, l: roomName(r.id) })), true);
  fillSelect($('#selScope'), [{ v: 'room', l: t('scopeRoom') }, { v: 'floor', l: t('scopeFloor') }, { v: 'house', l: t('scopeHouse') }], true);
  fillSelect($('#selStatus'), STATUSES.map(s => ({ v: s, l: t('st_' + s) })), true);
  fillSelect($('#selPack'), PACKS.map(p => ({ v: p.id, l: p.names[lang] })), true);
  setMode(ADD.mode);
}
function populateSubs(keep) {
  const cat = findCat($('#selCat').value);
  fillSelect($('#selSub'), cat.subs.map(s => ({ v: s.id, l: s.names[lang] })), keep);
  populateBrands(keep);
}
function populateBrands(keep) {
  const sub = findSub($('#selCat').value, $('#selSub').value);
  const brands = [...new Set(sub.items.map(i => i.s))];
  fillSelect($('#selBrand'), [{ v: '', l: t('allBrands') }, ...brands.map(b => ({ v: b, l: b }))], keep);
  populateProducts(keep);
}
function populateProducts(keep) {
  const sub = findSub($('#selCat').value, $('#selSub').value);
  const brand = $('#selBrand').value, sort = $('#selSort').value;
  let list = sub.items.map((p, i) => ({ p, i })).filter(o => !brand || o.p.s === brand);
  if (sort === 'asc') list = bubbleSort(list, (a, b) => a.p.p - b.p.p);                 // Bubble Sort
  else if (sort === 'desc') list = bubbleSort(list, (a, b) => b.p.p - a.p.p);
  else if (sort === 'name') list = bubbleSort(list, (a, b) => a.p.n.localeCompare(b.p.n, LOCALES[lang]));
  fillSelect($('#selProduct'), list.map(o => ({ v: String(o.i), l: `${o.p.n} — ${o.p.s} (${o.p.p} ₼)` })), keep);
  onProductChange();
}
function onProductChange() { updateProdCard(); updateFavBtn(); updatePrice(); }

function pickProduct(catId, subId, idx) {                 // load a product into the form
  setMode('catalog');
  $('#selCat').value = catId; populateSubs(false);
  $('#selSub').value = subId; populateBrands(false);
  $('#selProduct').value = String(idx);
  onProductChange();
}

/* ---------- product card, favorites, quick picks, search ---------- */
function updateProdCard() {
  const box = $('#prodCard'); if (!box) return;
  const cur = curProd(); if (!cur) { box.innerHTML = ''; return; }
  const { catId, subId, idx, p } = cur, sub = findSub(catId, subId);
  const others = sub.items.map((x, i) => ({ x, i })).filter(o => o.x.n === p.n && o.i !== idx);
  const min = Math.min(...sub.items.filter(x => x.n === p.n).map(x => x.p));
  let tag = '';
  if (!others.length) tag = `<span class="prod-tag only">${esc(t('prodOnly', { store: p.s }))}</span>`;
  else if (p.p <= min) tag = `<span class="prod-tag best">✓ ${esc(t('prodBest'))}</span>`;
  box.innerHTML = `<div class="prod-ico">${CAT_ICON[catId] || '📦'}</div>
    <div class="prod-info"><strong>${esc(p.n)}</strong>
      <span class="sub">${esc(p.s)} · ${esc(findCat(catId).names[lang])} / ${esc(sub.names[lang])}</span>
      <div>${tag}</div><div class="alt-row"></div></div>
    <div class="prod-price">${fmt(p.p)}</div>`;
  const row = $('.alt-row', box);
  if (others.length) {
    const lb = document.createElement('span'); lb.className = 'lbl'; lb.textContent = t('prodOther'); row.appendChild(lb);
    others.forEach(o => {
      const d = o.x.p - p.p, b = document.createElement('button'); b.type = 'button'; b.className = 'chip alt';
      b.innerHTML = `${esc(o.x.s)} · ${fmt(o.x.p)} <span class="diff ${d < 0 ? 'down' : 'up'}">${d < 0 ? '−' : '+'}${fmt(Math.abs(d))}</span>`;
      b.addEventListener('click', () => { $('#selBrand').value = ''; populateProducts(true); $('#selProduct').value = String(o.i); onProductChange(); });
      row.appendChild(b);
    });
  }
}
function updateFavBtn() {
  const b = $('#btnFav'); if (!b) return;
  const cur = curProd(), on = !!cur && getFavs().includes(keyOf(cur));
  b.textContent = on ? '★' : '☆'; b.classList.toggle('on', on);
}
function toggleFav() {
  const cur = curProd(); if (!cur) return;
  const k = keyOf(cur), a = getFavs(), i = a.indexOf(k);
  if (i >= 0) { a.splice(i, 1); toast(t('favRemoved')); } else { a.unshift(k); toast(t('favAdded')); }
  setFavs(a.slice(0, 30)); updateFavBtn(); renderQuick();
}
function quickList() {
  const out = [], seen = new Set();
  const add = (x, fav) => { if (!x) return; const k = favKey(x); if (seen.has(k)) return; seen.add(k); out.push({ ...x, fav }); };
  getFavs().forEach(k => add(CAT_INDEX.find(y => favKey(y) === k), true));
  [...state.items].reverse().forEach(it => { if (!it.custom) add(findProduct(it.name, it.store), false); });
  return out.slice(0, 8);
}
function renderQuick() {
  const box = $('#quickPicks'); if (!box) return;
  box.innerHTML = '';
  const list = ADD.mode === 'catalog' && state.house ? quickList() : [];
  if (!list.length) { box.hidden = true; return; }
  const lb = document.createElement('span'); lb.className = 'qp-label'; lb.textContent = t('quickPicks'); box.appendChild(lb);
  list.forEach(x => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (x.fav ? ' fav' : '');
    b.textContent = (x.fav ? '★ ' : '🕘 ') + x.n + ' · ' + x.s; b.title = x.n + ' · ' + x.s + ' · ' + fmt(x.p);
    b.addEventListener('click', () => pickProduct(x.catId, x.subId, x.idx));
    box.appendChild(b);
  });
  box.hidden = false;
}
function renderResults() {
  const box = $('#catResults'), q = nrm($('#catSearch').value.trim());
  if (!q) { box.hidden = true; box.innerHTML = ''; return; }
  const toks = q.split(/\s+/);
  const hits = CAT_INDEX.filter(x => {
    const hay = nrm(`${x.n} ${x.s} ${findCat(x.catId).names[lang]} ${findSub(x.catId, x.subId).names[lang]}`);
    return toks.every(k => hay.includes(k));
  });
  box.innerHTML = '';
  if (!hits.length) { const d = document.createElement('div'); d.className = 'none'; d.textContent = t('noResults'); box.appendChild(d); }
  hits.slice(0, 8).forEach(x => {
    const b = document.createElement('button'); b.type = 'button';
    const l = document.createElement('span');
    l.innerHTML = `${esc(x.n)} <small>${esc(x.s)} · ${esc(findCat(x.catId).names[lang])}</small>`;
    const pr = document.createElement('b'); pr.textContent = fmt(x.p);
    b.append(l, pr);
    b.addEventListener('click', () => { $('#catSearch').value = ''; box.hidden = true; pickProduct(x.catId, x.subId, x.idx); });
    box.appendChild(b);
  });
  box.hidden = false;
}

/* ---------- ready sets ---------- */
function renderPack() {
  const ul = $('#packList'); if (!ul) return; ul.innerHTML = '';
  const pk = PACKS.find(p => p.id === $('#selPack').value) || PACKS[0]; if (!pk) return;
  pk.items.forEach(([n, s, q]) => {
    const f = findProduct(n, s); if (!f) return;
    const li = document.createElement('li');
    li.innerHTML = `<span>${q} × ${esc(n)}</span><em>${esc(s)}</em><b>${fmt(f.p * q)}</b>`;
    ul.appendChild(li);
  });
}

/* ---------- price calculation ---------- */
function calcPrice(list) {
  const disc = clampN(parseFloat($('#inDisc').value) || 0, 0, 90);
  const extra = Math.max(0, parseFloat($('#inExtra').value) || 0);
  const vat = $('#chkVat').checked;
  const afterDisc = list * (1 - disc / 100), vatAmt = vat ? afterDisc * VAT_RATE : 0;
  return { list, disc, extra, vat, vatAmt, unit: afterDisc + vatAmt + extra };   // price of ONE unit
}
function roomsForScope() {
  const scope = $('#selScope').value, room = $('#selRoom').value, floor = parseInt($('#selFloor').value, 10);
  if (scope === 'house') return state.rooms.map(r => r.id);
  if (scope === 'floor') return state.rooms.filter(r => r.floor === floor).map(r => r.id);
  return room ? [room] : [];
}
function baseProduct() {
  if (ADD.mode === 'custom') {
    const name = $('#cuName').value.trim(), price = parseFloat($('#cuPrice').value);
    if (!name || !(price > 0)) return { error: 'errCustom' };
    return { catId: $('#selCat').value, subId: $('#selSub').value, name, store: $('#cuStore').value.trim() || t('customDefaultStore'), list: price, custom: true };
  }
  const cur = curProd(); if (!cur) return { error: 'errSelect' };
  return { catId: cur.catId, subId: cur.subId, name: cur.p.n, store: cur.p.s, list: cur.p.p };
}
function updatePrice() {
  const out = $('#pricePreview'); if (!out || !state.house) return;
  const lines = $('#priceLines'); lines.innerHTML = '';
  const row = (label, val, cls) => {
    const d = document.createElement('div'); if (cls) d.className = cls;
    const a = document.createElement('span'); a.textContent = label;
    const b = document.createElement('b'); b.textContent = val; d.append(a, b); lines.appendChild(d);
  };
  const scope = $('#selScope').value;
  $('#btnAdd').textContent = ADD.mode === 'pack' ? t('addPackBtn') : scope !== 'room' ? t('addManyBtn') : t('addBtn');

  if (ADD.mode === 'pack') {
    const pk = PACKS.find(p => p.id === $('#selPack').value) || PACKS[0];
    let sum = 0; pk.items.forEach(([n, s, q]) => { const f = findProduct(n, s); if (f) sum += f.p * q; });
    row(t('plPack', { n: pk.items.length }), fmt(sum)); out.textContent = fmt(sum); return;
  }
  const b = baseProduct(), qty = Math.max(1, parseInt($('#inQty').value, 10) || 1);
  const list = !b.error ? b.list : (ADD.mode === 'custom' ? parseFloat($('#cuPrice').value) || 0 : 0);
  const c = calcPrice(list), rooms = roomsForScope().length || 1;
  row(t('plList'), `${fmt(c.list)} × ${qty}`);
  if (c.disc) row(`${t('plDiscount')} −${c.disc}%`, `− ${fmt(c.list * c.disc / 100 * qty)}`, 'minus');
  if (c.vat) row(`${t('plVat')} ${Math.round(VAT_RATE * 100)}%`, `+ ${fmt(c.vatAmt * qty)}`, 'plus');
  if (c.extra) row(t('plExtra'), `+ ${fmt(c.extra * qty)}`, 'plus');
  if (rooms > 1) row(t('plRooms'), `× ${rooms}`);
  out.textContent = fmt(c.unit * qty * rooms);
}

/* ---------- build items, add, queue ---------- */
function buildItems() {
  const room = $('#selRoom').value;
  if (ADD.mode === 'pack') {
    const pack = PACKS.find(p => p.id === $('#selPack').value);
    if (!pack || !room) return { error: 'errSelect' };
    const items = [];
    pack.items.forEach(([n, s, q]) => {
      const f = findProduct(n, s); if (!f) return;
      items.push({ catId: f.catId, subId: f.subId, name: f.n, store: f.s, price: f.p, listPrice: f.p, discount: 0, vat: false, extra: 0, qty: q, roomId: room, status: 'planned', note: '' });
    });
    return { items, pack };
  }
  const rooms = roomsForScope(); if (!rooms.length) return { error: 'errSelect' };
  const b = baseProduct(); if (b.error) return b;
  const qty = Math.max(1, parseInt($('#inQty').value, 10) || 1), c = calcPrice(b.list);
  const note = $('#inNote').value.trim().slice(0, 80), status = $('#selStatus').value || 'planned';
  return { items: rooms.map(roomId => ({
    catId: b.catId, subId: b.subId, name: b.name, store: b.store, price: c.unit, listPrice: b.list,
    discount: c.disc, vat: c.vat, extra: c.extra, qty, roomId, status, note, custom: b.custom || undefined
  })) };
}
function commitBatch(items, pack) {
  items.forEach(it => { it.uid = state.uid++; state.items.push(it); });
  const f = items[0];
  let key, params, label, msg;
  if (pack) {
    const nm = pack.names[lang];
    key = 'l_addPack'; params = { name: nm, n: items.length, roomId: f.roomId }; label = t('u_pack', { name: nm });
    msg = t('okPack', { name: nm, n: items.length });
  } else if (items.length > 1) {
    key = 'l_addMany'; params = { name: f.name, qty: f.qty, n: items.length }; label = t('u_add', { name: f.name });
    msg = t('okAddedMany', { name: f.name, qty: f.qty, n: items.length });
  } else {
    key = 'l_add'; params = { name: f.name, qty: f.qty, roomId: f.roomId }; label = t('u_add', { name: f.name });
    msg = t('okAdded', { name: f.name, qty: f.qty });
  }
  state.undo.push({ type: 'batch', items, label }); state.redo.clear();   // one Undo step for the whole batch
  log(key, params);
  afterChange();
  toast(msg);
  if (state.house.budget && total() > state.house.budget) toast(t('overBudgetAlert', { sum: fmt(total() - state.house.budget) }), 'warn');
}
function doAdd() {
  const r = buildItems(); if (r.error) return toast(t(r.error), 'err');
  commitBatch(r.items, r.pack);
  $('#inNote').value = '';
  if (ADD.mode === 'custom') { $('#cuName').value = ''; $('#cuPrice').value = ''; updatePrice(); }
}
function doQueue() {
  const r = buildItems(); if (r.error) return toast(t(r.error), 'err');
  r.items.forEach(it => state.queue.enqueue(it));
  const f = r.items[0];
  if (r.items.length > 1) { log('l_queueMany', { n: r.items.length, name: r.pack ? r.pack.names[lang] : f.name }); toast(t('okQueued', { name: r.pack ? r.pack.names[lang] : f.name, qty: r.items.length })); }
  else { log('l_queue', { name: f.name, qty: f.qty, roomId: f.roomId }); toast(t('okQueued', { name: f.name, qty: f.qty })); }
  renderQueue();
}

/* ---------- wiring ---------- */
function stepQty(d) { const i = $('#inQty'); i.value = clampN((parseInt(i.value, 10) || 1) + d, 1, 999); updatePrice(); }
function initAddForm() {
  $$('#addModes button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  $('#selCat').addEventListener('change', () => populateSubs(false));
  $('#selSub').addEventListener('change', () => populateBrands(false));
  $('#selBrand').addEventListener('change', () => populateProducts(false));
  $('#selSort').addEventListener('change', () => populateProducts(true));
  $('#selProduct').addEventListener('change', onProductChange);
  $('#selFloor').addEventListener('change', () => { populateRooms(false); suggestPack(); updatePrice(); });
  $('#selRoom').addEventListener('change', suggestPack);
  ['#selScope', '#inQty', '#inDisc', '#inExtra', '#chkVat', '#cuPrice', '#cuName'].forEach(s => {
    $(s).addEventListener('input', updatePrice); $(s).addEventListener('change', updatePrice);
  });
  $('#selPack').addEventListener('change', () => { renderPack(); updatePrice(); });
  $('#qtyMinus').addEventListener('click', () => stepQty(-1));
  $('#qtyPlus').addEventListener('click', () => stepQty(1));
  $('#btnFav').addEventListener('click', toggleFav);
  $('#catSearch').addEventListener('input', renderResults);
  $('#catSearch').addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.target.value = ''; renderResults(); }
    if (e.key === 'Enter') { const f = $('#catResults button'); if (f) { e.preventDefault(); f.click(); } }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.cat-search')) $('#catResults').hidden = true; });
  $('#btnAdd').addEventListener('click', doAdd);
  $('#btnQueue').addEventListener('click', doQueue);
}

/* ------------------------------ Init ------------------------------- */
function init() {
  // language
  $$('.lang-switch button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  // auth
  $('#tabLogin').addEventListener('click', () => setAuthMode('login'));
  $('#tabRegister').addEventListener('click', () => setAuthMode('register'));
  $('#authForm').addEventListener('submit', handleAuth);
  $('#btnLogout').addEventListener('click', logout);
  $('#btnEditHouse').addEventListener('click', openSetup);
  $('#setupForm').addEventListener('submit', handleSetup);
  initSetupForm();
  // add form
  initAddForm();
  // smart control
  $('#btnSearch').addEventListener('click', doSearch);
  $('#inSearch').addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
  $('#btnSort').addEventListener('click', doSort);
  $('#btnUndo').addEventListener('click', doUndo);
  $('#btnRedo').addEventListener('click', doRedo);
  $('#btnSmart').addEventListener('click', smartAnalysis);
  $('#btnBFS').addEventListener('click', () => runTraversal('bfs'));
  $('#btnDFS').addEventListener('click', () => runTraversal('dfs'));
  $('#btnConfirmNext').addEventListener('click', confirmNext);
  $('#btnProcessAll').addEventListener('click', processAll);
  // floor plan view switch + auto-arrange
  $('#btnPlan2d').addEventListener('click', () => { PLAN.view = '2d'; renderPlan(); });
  $('#btnPlan3d').addEventListener('click', () => { PLAN.view = '3d'; renderPlan(); });
  $('#btnPlanReset').addEventListener('click', resetLayout);
  // modal
  $('#modalClose').addEventListener('click', closeTip);
  $('#modalBack').addEventListener('click', closeTip);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && state.openTip) closeTip(); });

  initChat();
  initFX();
  initVisuals();
  applyLang();

  // restore session
  const sess = store.get('ssf_session');
  const users = store.get('ssf_users', {});
  if (sess && users[sess]) loginUser(sess, users[sess].name);
  else showView('auth');
}

document.addEventListener('DOMContentLoaded', init);