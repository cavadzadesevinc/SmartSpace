'use strict';
/* =====================================================================
   SmartSpace & Flow - data file
   texts (AZ / EN / RU), renovation tips, product catalog, ready sets,
   and the knowledge base of the AI consultant.
   Loaded before app.js.
   ===================================================================== */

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
    themeToDark: "Switch to dark theme", themeToLight: "Switch to light theme",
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
    planHint: "Drag an object to move it (also into another room) · click it to select, then rotate with the buttons or R / Shift+R / E · double-click removes it · click a room to select it.",
    planReset: "Auto-arrange", planNothingReset: "Nothing to reset: no object has been moved on this floor.",
    rot90l: "Rotate 90° left (Shift+R)", rot90r: "Rotate 90° right (R)", rot180: "Rotate 180° (E)", objDeselect: "Deselect (Esc)",
    u_move: "move {name}", l_move: "Moved {name} to {room}", l_reset: "Auto-arranged floor {n}",
    u_rotate: "rotate {name} by {deg}°", l_rotate: "Rotated {name} by {deg}° in {room}",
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
    rep_savings: "Cheaper stores for the same products could save {v}:", rep_noSavings: "You already buy every product at the cheapest store.",
    rep_saveItem: "{name}: buy at {store} instead (cheapest), save {v}",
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
    themeToDark: "Qaranlıq mövzuya keç", themeToLight: "İşıqlı mövzuya keç",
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
    planHint: "Köçürmək üçün obyekti sürüşdürün (başqa otağa da) · seçmək üçün klikləyin, sonra düymələr və ya R / Shift+R / E ilə çevirin · silmək üçün iki dəfə klikləyin · otağı seçmək üçün otağa klikləyin.",
    planReset: "Avtomatik düz", planNothingReset: "Sıfırlanacaq heç nə yoxdur: bu mərtəbədə obyekt köçürülməyib.",
    rot90l: "90° sola çevir (Shift+R)", rot90r: "90° sağa çevir (R)", rot180: "180° çevir (E)", objDeselect: "Seçimi ləğv et (Esc)",
    u_move: "{name} köçürülməsi", l_move: "{name} {room} otağına köçürüldü", l_reset: "Mərtəbə {n} avtomatik düzüldü",
    u_rotate: "{name} obyektinin {deg}° çevrilməsi", l_rotate: "{room} otağında {name} {deg}° çevrildi",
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
    rep_savings: "Eyni məhsulların daha ucuz mağazalardan alınması {v} qənaət edə bilər:", rep_noSavings: "Bütün məhsulları artıq ən ucuz mağazadan alırsınız.",
    rep_saveItem: "{name}: əvəzinə {store} mağazasından alın (ən ucuz), {v} qənaət",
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
    themeToDark: "Включить тёмную тему", themeToLight: "Включить светлую тему",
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
    planHint: "Перетащите объект, чтобы переместить его (в том числе в другую комнату) · нажмите на него, чтобы выбрать, затем поверните кнопками или клавишами R / Shift+R / E · двойной щелчок удаляет · нажмите на комнату, чтобы выбрать её.",
    planReset: "Авторасстановка", planNothingReset: "Нечего сбрасывать: на этом этаже ничего не перемещали.",
    rot90l: "Повернуть на 90° влево (Shift+R)", rot90r: "Повернуть на 90° вправо (R)", rot180: "Повернуть на 180° (E)", objDeselect: "Снять выбор (Esc)",
    u_move: "перемещение {name}", l_move: "{name} перемещён в {room}", l_reset: "Этаж {n}: авторасстановка",
    u_rotate: "поворот {name} на {deg}°", l_rotate: "{name} повёрнут на {deg}° в {room}",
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
    rep_savings: "Покупка тех же товаров в более дешёвых магазинах сэкономит {v}:", rep_noSavings: "Вы уже покупаете все товары в самых дешёвых магазинах.",
    rep_saveItem: "{name}: купите в {store} (дешевле всего), экономия {v}",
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

/* ------------------------------ Tips ------------------------------- */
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
      list: ["Add a 10–15% contingency reserve for unexpected work and price changes.", "Compare at least three stores or brands for every big-ticket item.", "Prioritize: structure and engineering first, finishes second, furniture and decor last.", "Buy materials with a 5–10% surplus for cutting and waste, but not more.", "Use the Smart control button to find cheaper stores for the same products."]
    },
    az: {
      title: "Büdcə planı", short: "Prioritetlər və ehtiyat ilə xərcləri idarə edin.",
      text: "Təmir xərcləri hiss olunmadan artır, ona görə heç nə almazdan əvvəl aydın büdcə təyin edin. Xərcləri kateqoriyalara (tikinti, mühəndislik, bəzək materialları, mebel, işıqlandırma) bölün və hər alışı izləyin. Əvvəlcə sonradan dəyişdirilməsi çətin olan işlərə (konstruksiya, elektrik, santexnika) pul ayırın, dekor və lampa kimi asan dəyişən şeylərdə qənaət edin.",
      list: ["Gözlənilməz işlər və qiymət dəyişikliyi üçün 10–15% ehtiyat ayırın.", "Hər bahalı məhsul üçün ən azı üç mağaza və ya brendi müqayisə edin.", "Prioritet: əvvəl konstruksiya və mühəndislik, sonra bəzək materialları, axırda mebel və dekor.", "Kəsim və itki üçün materialı 5–10% ehtiyatla alın, artıq yox.", "Eyni məhsulun daha ucuz olduğu mağazaları tapmaq üçün “Ağıllı idarəetmə” düyməsindən istifadə edin."]
    },
    ru: {
      title: "План бюджета", short: "Контролируйте расходы с помощью приоритетов и резерва.",
      text: "Расходы на ремонт растут незаметно, поэтому задайте чёткий бюджет до первых покупок. Разделите траты по категориям (строительство, инженерия, отделка, мебель, освещение) и записывайте каждую покупку. Сначала тратьте на то, что сложно изменить потом — конструкции, проводку, сантехнику, — а экономьте на легко заменяемом: декоре и лампах.",
      list: ["Заложите резерв 10–15% на непредвиденные работы и изменение цен.", "Сравнивайте минимум три магазина или бренда для каждой крупной покупки.", "Приоритеты: сначала конструкции и инженерия, затем отделка, в конце мебель и декор.", "Покупайте материалы с запасом 5–10% на подрезку и отходы, не больше.", "Используйте кнопку «Умное управление», чтобы найти магазины, где тот же товар дешевле."]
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

/* ------------------------- Catalog database ------------------------ */
// Sample prices in AZN (₼) - illustrative only. n = product, s = store / brand, p = price.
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

/* ---------- first extension: more products and four new categories ---------- */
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

/* ---------- second extension: wider range of products, stores and brands ---------- */
if (!findCat('appliances')) CATALOG.push({ id: 'appliances', names: { az: 'Məişət texnikası', en: 'Appliances', ru: 'Бытовая техника' }, subs: [] });
const ensureSub = (cid, sid, names) => {
  const cat = findCat(cid); let s = cat.subs.find(x => x.id === sid);
  if (!s) { s = { id: sid, names, items: [] }; cat.subs.push(s); }
  return s;
};
// adds one product with several store offers; offers that already exist are skipped
const addP = (cid, sid, name, offers) => {
  const items = findSub(cid, sid).items;
  offers.forEach(([store, price]) => { if (!items.some(i => i.n === name && i.s === store)) items.push({ n: name, s: store, p: price }); });
};

ensureSub('construction', 'bulk', { az: 'Qum, çınqıl və yapışdırıcılar', en: 'Sand, gravel & adhesives', ru: 'Песок, щебень и клей' });
ensureSub('construction', 'insul', { az: 'İzolyasiya və su izolyasiyası', en: 'Insulation & waterproofing', ru: 'Изоляция и гидроизоляция' });
ensureSub('construction', 'tools', { az: 'Alət və avadanlıq', en: 'Tools & equipment', ru: 'Инструменты и оборудование' });
ensureSub('furniture', 'hall', { az: 'Dəhliz və saxlama', en: 'Hallway & storage', ru: 'Прихожая и хранение' });
ensureSub('furniture', 'kidsroom', { az: 'Uşaq otağı', en: "Children's room", ru: 'Детская комната' });
ensureSub('lighting', 'pendant', { az: 'Asma və divar işıqları', en: 'Pendant & wall lights', ru: 'Подвесные и настенные светильники' });
ensureSub('bathroom', 'bathfit', { az: 'Hamam aksesuarları', en: 'Bathroom fittings', ru: 'Аксессуары для ванной' });
ensureSub('decor', 'bedding', { az: 'Yataq dəstləri və yastıqlar', en: 'Bedding & cushions', ru: 'Постельное и подушки' });
ensureSub('decor', 'plants', { az: 'Bitkilər və vazalar', en: 'Plants & vases', ru: 'Растения и вазы' });
ensureSub('smart', 'entertain', { az: 'TV, səs və şəbəkə', en: 'TV, audio & network', ru: 'ТВ, звук и сеть' });
ensureSub('outdoor', 'gardentools', { az: 'Bağ alətləri', en: 'Garden tools & lighting', ru: 'Садовая техника и свет' });
ensureSub('appliances', 'kitchenapp', { az: 'Mətbəx texnikası', en: 'Kitchen appliances', ru: 'Кухонная техника' });
ensureSub('appliances', 'laundryapp', { az: 'Camaşırxana', en: 'Laundry', ru: 'Стирка и уход' });
ensureSub('appliances', 'climate', { az: 'İqlim və hava', en: 'Climate & air', ru: 'Климат и воздух' });

/* ----- Construction ----- */
addP('construction', 'cement', 'Cement M500 (50 kg)', [['Bazarstore', 11.2], ['Kontakt Home', 12.6], ['Koçtaş', 13]]);
addP('construction', 'cement', 'Cement M400 (50 kg)', [['Holcim', 11.4], ['Kontakt Home', 10.9], ['Koçtaş', 11.5]]);
addP('construction', 'cement', 'Ready-mix concrete B25 (m³)', [['Baku Beton', 128], ['Azər Beton', 141]]);
addP('construction', 'cement', 'Ready-mix concrete B30 (m³)', [['BetonPro', 148], ['Baku Beton', 140], ['Azər Beton', 155]]);
addP('construction', 'cement', 'Rebar Ø12 (ton)', [['Metal Market', 1420], ['Steel House', 1480]]);
addP('construction', 'cement', 'Rebar Ø16 (ton)', [['Baku Steel', 1430], ['Metal Market', 1405], ['Steel House', 1465]]);
addP('construction', 'bulk', 'Construction sand (m³)', [['Bazarstore', 18], ['Kontakt Home', 20], ['Baku Beton', 17]]);
addP('construction', 'bulk', 'Gravel 5–20 mm (m³)', [['Bazarstore', 24], ['Kontakt Home', 26], ['Baku Beton', 23]]);
addP('construction', 'bulk', 'Tile adhesive 25 kg', [['Ceresit', 12], ['Knauf', 11], ['Bazarstore', 9.5], ['Koçtaş', 10.5]]);
addP('construction', 'bulk', 'Gypsum plaster 30 kg', [['Knauf', 11.5], ['Ceresit', 12.5], ['Bazarstore', 10]]);
addP('construction', 'bulk', 'Self-leveling screed 25 kg', [['Ceresit', 16], ['Knauf', 15], ['Bazarstore', 12]]);
addP('construction', 'bricks', 'Red brick (1000 pcs)', [['Bazarstore', 265], ['Koçtaş', 295]]);
addP('construction', 'bricks', 'Aerated block 60×30×20 (m³)', [['Bazarstore', 88], ['Kontakt Home', 92], ['Koçtaş', 97]]);
addP('construction', 'bricks', 'Roof tiles (m²)', [['Terreal', 26], ['Bazarstore', 21]]);
addP('construction', 'bricks', 'Concrete block 20×20×40 (1 pc)', [['Bazarstore', 1.4], ['Kontakt Home', 1.5], ['Baku Beton', 1.3]]);
addP('construction', 'insul', 'Mineral wool insulation (m²)', [['Rockwool', 11], ['Knauf', 10], ['Bazarstore', 8.5]]);
addP('construction', 'insul', 'XPS insulation board 50 mm (m²)', [['Penoplex', 8], ['Bazarstore', 7], ['Koçtaş', 7.8]]);
addP('construction', 'insul', 'Waterproofing membrane (roll)', [['Technonicol', 85], ['Bazarstore', 72], ['Ceresit', 90]]);
addP('construction', 'tools', 'Cordless drill 18V', [['Bosch', 145], ['Makita', 158], ['DeWalt', 162]]);
addP('construction', 'tools', 'Angle grinder 125 mm', [['Bosch', 85], ['Makita', 90], ['DeWalt', 95]]);
addP('construction', 'tools', 'Laser level', [['Bosch', 120], ['Makita', 135], ['DeWalt', 140]]);
addP('construction', 'tools', 'Toolbox set 108 pcs', [['Stanley', 80], ['Bosch', 95], ['Koçtaş', 70]]);

/* ----- Engineering ----- */
addP('engineering', 'plumbing', 'PPR water pipe Ø25 (m)', [['Bazarstore', 2.1], ['Kontakt Home', 2.3], ['Koçtaş', 2.5]]);
addP('engineering', 'plumbing', 'PPR water pipe Ø32 (m)', [['Wavin', 3.6], ['Bazarstore', 3.2], ['Koçtaş', 3.7]]);
addP('engineering', 'plumbing', 'Mixer tap', [['Hansgrohe', 190], ['Vitra', 105], ['Roca', 120]]);
addP('engineering', 'plumbing', 'Mixer tap (economy)', [['Koçtaş', 58], ['Kontakt Home', 66]]);
addP('engineering', 'plumbing', 'Water heater 80 L', [['Bosch', 460], ['Vestel', 380], ['Baxi', 440]]);
addP('engineering', 'plumbing', 'Water heater 50 L', [['Ariston', 330], ['Vestel', 300], ['Bosch', 360]]);
addP('engineering', 'plumbing', 'Water filter (3-stage)', [['Aquaphor', 95], ['Brita', 110], ['Bazarstore', 80]]);
addP('engineering', 'plumbing', 'Water pump 0.75 kW', [['Grundfos', 260], ['Wilo', 245], ['Koçtaş', 210]]);
addP('engineering', 'electrical', 'Cable 3×2.5 (100 m)', [['Nexans', 150], ['Bazarstore', 138], ['Koçtaş', 145]]);
addP('engineering', 'electrical', 'Cable 3×1.5 (100 m)', [['Schneider Electric', 105], ['Nexans', 98], ['Bazarstore', 92]]);
addP('engineering', 'electrical', 'Switchboard 12 modules', [['Schneider Electric', 82], ['Legrand', 78], ['Hager', 80]]);
addP('engineering', 'electrical', 'Socket & switch set', [['Schneider Electric', 9.5], ['ABB', 10], ['Viko', 6.5], ['Bazarstore', 5.5]]);
addP('engineering', 'electrical', 'Circuit breaker 16A', [['ABB', 6.5], ['Schneider Electric', 7], ['Legrand', 6.8], ['Bazarstore', 4.5]]);
addP('engineering', 'electrical', 'RCD 40A 30mA', [['ABB', 38], ['Schneider Electric', 41], ['Legrand', 40], ['Hager', 39]]);
addP('engineering', 'electrical', 'Extension cord 5 m', [['Legrand', 14], ['Philips', 12], ['Bazarstore', 8.5]]);
addP('engineering', 'hvac', 'Split AC 12000 BTU', [['LG', 920], ['Midea', 690], ['Haier', 740], ['Daikin', 1150], ['Vestel', 650]]);
addP('engineering', 'hvac', 'Split AC 18000 BTU', [['Gree', 1050], ['Samsung', 1250], ['LG', 1220], ['Midea', 920], ['Daikin', 1480]]);
addP('engineering', 'hvac', 'Split AC 24000 BTU', [['Gree', 1450], ['Samsung', 1680], ['LG', 1620], ['Midea', 1280]]);
addP('engineering', 'hvac', 'Panel radiator', [['Purmo', 195], ['Bazarstore', 150], ['Zehnder', 260]]);
addP('engineering', 'hvac', 'Aluminium radiator (10 sections)', [['Global', 160], ['Bazarstore', 120], ['Royal', 140]]);
addP('engineering', 'hvac', 'Electric radiator 2000 W', [['Ballu', 85], ['Electrolux', 110], ['Bazarstore', 65]]);
addP('engineering', 'hvac', 'Combi boiler 24 kW', [['Bosch', 1420], ['Vaillant', 1580], ['Ariston', 1180], ['Buderus', 1500]]);
addP('engineering', 'hvac', 'Combi boiler 30 kW', [['Baxi', 1480], ['Bosch', 1650], ['Vaillant', 1790], ['Ariston', 1390]]);
addP('engineering', 'hvac', 'Underfloor heating mat (m²)', [['Nexans', 52], ['Bazarstore', 32]]);
addP('engineering', 'hvac', 'Ventilation fan (bathroom)', [['Vents', 28], ['Soler & Palau', 36], ['Bazarstore', 20]]);

/* ----- Finishes ----- */
addP('finishes', 'paint', 'Interior paint 10 L', [['Tikkurila', 105], ['Jotun', 112], ['Caparol', 118], ['Koçtaş', 70]]);
addP('finishes', 'paint', 'Interior paint 5 L', [['Dulux', 52], ['Tikkurila', 58], ['Jotun', 61], ['Bazarstore', 36], ['Koçtaş', 40]]);
addP('finishes', 'paint', 'Facade paint 15 L', [['Dulux', 132], ['Jotun', 150], ['Bazarstore', 98]]);
addP('finishes', 'paint', 'Primer 10 L', [['Tikkurila', 46], ['Dulux', 44], ['Bazarstore', 29]]);
addP('finishes', 'paint', 'Wood varnish 2.5 L', [['Tikkurila', 38], ['Dulux', 35], ['Bazarstore', 27], ['Jotun', 41]]);
addP('finishes', 'paint', 'Silicone sealant 280 ml', [['Soudal', 5], ['Ceresit', 4.5], ['Bazarstore', 3.2]]);
addP('finishes', 'paint', 'Paint roller & brush set', [['Bazarstore', 12], ['Koçtaş', 14], ['Dulux', 18]]);
addP('finishes', 'flooring', 'Laminate (m²)', [['Egger', 24], ['Kronospan', 20], ['Bazarstore', 17], ['Koçtaş', 19]]);
addP('finishes', 'flooring', 'Porcelain tile (m²)', [['Vitra', 36], ['Qua Granite', 38], ['Bazarstore', 24], ['Koçtaş', 27]]);
addP('finishes', 'flooring', 'Ceramic wall tile (m²)', [['Kale', 24], ['Vitra', 27], ['Bazarstore', 17], ['Koçtaş', 19]]);
addP('finishes', 'flooring', 'Oak parquet (m²)', [['Tarkett', 72], ['Bazarstore', 52], ['Quick-Step', 78]]);
addP('finishes', 'flooring', 'SPC vinyl floor (m²)', [['Tarkett', 34], ['Quick-Step', 38], ['Bazarstore', 22], ['Egger', 29]]);
addP('finishes', 'flooring', 'Skirting board 2.4 m', [['Bazarstore', 4.5], ['Koçtaş', 5.2], ['Quick-Step', 8]]);
addP('finishes', 'doors', 'Interior door', [['Bazarstore', 130], ['Koçtaş', 145], ['Artdoor', 210]]);
addP('finishes', 'doors', 'Entrance steel door', [['Doorhan', 520], ['Kale', 560], ['Bazarstore', 430]]);
addP('finishes', 'doors', 'PVC window 120×140', [['KBE', 200], ['Salamander', 230], ['Bazarstore', 150]]);
addP('finishes', 'doors', 'PVC window 90×120', [['Rehau', 165], ['Veka', 150], ['KBE', 155], ['Bazarstore', 115]]);
addP('finishes', 'doors', 'Balcony sliding door 240×210', [['Rehau', 560], ['Veka', 520], ['KBE', 540]]);
addP('finishes', 'doors', 'Handle & lock set', [['Bazarstore', 12], ['Koçtaş', 15], ['Häfele', 28]]);
addP('finishes', 'walls', 'Decorative plaster 25 kg', [['Caparol', 38], ['Bazarstore', 22]]);
addP('finishes', 'walls', 'Wallpaper roll', [['AS Création', 30], ['Bazarstore', 15]]);
addP('finishes', 'walls', 'Putty / filler 25 kg', [['Knauf', 13], ['Ceresit', 14], ['Bazarstore', 10], ['Caparol', 16]]);
addP('finishes', 'walls', 'Drywall sheet 12.5 mm', [['Knauf', 8.5], ['Gyproc', 9], ['Bazarstore', 7], ['Koçtaş', 7.8]]);
addP('finishes', 'walls', 'MDF wall panel (m²)', [['Bazarstore', 14], ['Koçtaş', 16], ['Kronospan', 19]]);

/* ----- Furniture ----- */
addP('furniture', 'living', '3-seater sofa', [['Bellona', 980], ['Istikbal', 1050], ['Dogtas', 860], ['Vivense', 790], ['Jysk', 680]]);
addP('furniture', 'living', 'Corner sofa', [['IKEA', 1290], ['Bellona', 1480], ['Istikbal', 1560], ['Mobilya Plaza', 1150], ['Vivense', 1190]]);
addP('furniture', 'living', '2-seater sofa', [['IKEA', 640], ['Bellona', 720], ['Jysk', 520], ['Mobilya Plaza', 560]]);
addP('furniture', 'living', 'Coffee table', [['Jysk', 120], ['Bellona', 175], ['Mobilya Plaza', 135], ['Vivense', 160]]);
addP('furniture', 'living', 'Side table', [['IKEA', 55], ['Jysk', 48], ['Mobilya Plaza', 62]]);
addP('furniture', 'living', 'TV unit', [['IKEA', 290], ['Bellona', 410], ['Jysk', 260], ['Vivense', 340]]);
addP('furniture', 'living', 'Armchair', [['Bellona', 420], ['Jysk', 230]]);
addP('furniture', 'living', 'Bookshelf', [['Jysk', 120], ['Vivense', 170]]);
addP('furniture', 'bedroom', 'Bed 160×200', [['Mobilya Plaza', 590], ['Bellona', 820], ['Istikbal', 890], ['Jysk', 520], ['Vivense', 640]]);
addP('furniture', 'bedroom', 'Bed 140×200', [['IKEA', 560], ['Jysk', 440], ['Mobilya Plaza', 510], ['Bellona', 700]]);
addP('furniture', 'bedroom', 'Orthopedic mattress', [['IKEA', 380], ['Jysk', 340], ['Yataş', 460], ['Dormeo', 500]]);
addP('furniture', 'bedroom', 'Wardrobe 3-door', [['IKEA', 690], ['Bellona', 920], ['Jysk', 620], ['Vivense', 740]]);
addP('furniture', 'bedroom', 'Wardrobe 2-door', [['IKEA', 480], ['Mobilya Plaza', 520], ['Jysk', 410]]);
addP('furniture', 'bedroom', 'Chest of drawers', [['IKEA', 210], ['Jysk', 180], ['Mobilya Plaza', 230], ['Bellona', 290]]);
addP('furniture', 'bedroom', 'Bedside table', [['IKEA', 55], ['Jysk', 45], ['Mobilya Plaza', 60], ['Bellona', 85]]);
addP('furniture', 'bedroom', 'Dressing table', [['IKEA', 160], ['Mobilya Plaza', 180], ['Bellona', 240]]);
addP('furniture', 'kitchen', 'Kitchen set 3 m', [['IKEA', 1900], ['Bellona', 2700], ['Mobilya Plaza', 2050], ['Vivense', 2350], ['Dogtas', 2600]]);
addP('furniture', 'kitchen', 'Kitchen set 4 m', [['Mebel Studio', 2850], ['IKEA', 2450], ['Bellona', 3400], ['Mobilya Plaza', 2650]]);
addP('furniture', 'kitchen', 'Dining table', [['Jysk', 330], ['Bellona', 520], ['Mobilya Plaza', 410], ['Vivense', 440]]);
addP('furniture', 'kitchen', 'Dining chair (set of 4)', [['IKEA', 220], ['Jysk', 190], ['Bellona', 340], ['Mobilya Plaza', 240]]);
addP('furniture', 'kitchen', 'Bar stool (set of 2)', [['IKEA', 120], ['Jysk', 95], ['Mobilya Plaza', 130]]);
addP('furniture', 'kitchen', 'Refrigerator', [['LG', 1180], ['Bosch', 1320], ['Arçelik', 880], ['Vestel', 760], ['Haier', 950]]);
addP('furniture', 'office', 'Desk', [['Jysk', 160], ['Bellona', 260], ['Vivense', 190]]);
addP('furniture', 'office', 'Office chair', [['Jysk', 140], ['Bellona', 230], ['Vivense', 175]]);
addP('furniture', 'hall', 'Shoe cabinet', [['IKEA', 95], ['Jysk', 80], ['Mobilya Plaza', 105]]);
addP('furniture', 'hall', 'Coat rack', [['IKEA', 40], ['Jysk', 35], ['Bazarstore', 28]]);
addP('furniture', 'hall', 'Hallway bench', [['IKEA', 85], ['Jysk', 70], ['Mobilya Plaza', 90]]);
addP('furniture', 'kidsroom', 'Kids bed 90×200', [['IKEA', 280], ['Jysk', 240], ['Mobilya Plaza', 260]]);
addP('furniture', 'kidsroom', 'Bunk bed', [['IKEA', 420], ['Jysk', 360], ['Mobilya Plaza', 390]]);
addP('furniture', 'kidsroom', 'Kids desk', [['IKEA', 120], ['Jysk', 105], ['Mobilya Plaza', 130]]);
addP('furniture', 'kidsroom', 'Toy storage unit', [['IKEA', 90], ['Jysk', 75], ['Mobilya Plaza', 85]]);

/* ----- Lighting ----- */
addP('lighting', 'ceiling', 'LED chandelier', [['IKEA', 180], ['Osram', 210], ['Eglo', 260], ['Jysk', 150], ['Zara Home', 340]]);
addP('lighting', 'ceiling', 'LED panel 60×60', [['Philips', 52], ['Yeelight', 58], ['Bazarstore', 28], ['Koçtaş', 32]]);
addP('lighting', 'ceiling', 'Spotlight set (6 pcs)', [['Philips', 55], ['Osram', 49], ['Bazarstore', 26], ['Koçtaş', 30]]);
addP('lighting', 'pendant', 'Pendant light', [['IKEA', 45], ['Philips', 70], ['Eglo', 85], ['Jysk', 38], ['Zara Home', 120]]);
addP('lighting', 'pendant', 'Wall sconce', [['IKEA', 32], ['Philips', 48], ['Eglo', 55]]);
addP('lighting', 'lamps', 'Floor lamp', [['Philips', 110], ['Eglo', 95], ['Jysk', 65], ['Zara Home', 160]]);
addP('lighting', 'lamps', 'Table lamp', [['IKEA', 28], ['Eglo', 55], ['Jysk', 24], ['Zara Home', 90]]);
addP('lighting', 'lamps', 'Reading lamp (LED)', [['Xiaomi', 38], ['Philips', 45], ['IKEA', 30], ['Osram', 40]]);
addP('lighting', 'lamps', 'LED strip 5 m', [['Philips Hue', 85], ['Xiaomi', 35], ['Yeelight', 32], ['Bazarstore', 14]]);
addP('lighting', 'lamps', 'LED bulb E27 (pack of 4)', [['Philips', 14], ['Osram', 12], ['Xiaomi', 11], ['IKEA', 9], ['Bazarstore', 7]]);

/* ----- Bathroom ----- */
addP('bathroom', 'sanitary', 'Bathtub 170 cm', [['Vitra', 480], ['Jacob Delafon', 690], ['Bazarstore', 340]]);
addP('bathroom', 'sanitary', 'Bathtub 150 cm', [['Roca', 440], ['Cersanit', 350], ['Vitra', 410], ['Bazarstore', 290]]);
addP('bathroom', 'sanitary', 'Toilet wall-hung', [['Vitra', 260], ['Villeroy & Boch', 480], ['Bazarstore', 170]]);
addP('bathroom', 'sanitary', 'Toilet floor-standing', [['Roca', 190], ['Cersanit', 140], ['Vitra', 170], ['Bazarstore', 110]]);
addP('bathroom', 'sanitary', 'Washbasin with cabinet', [['Vitra', 290], ['Cersanit', 260], ['Bazarstore', 190]]);
addP('bathroom', 'sanitary', 'Shower enclosure 90×90', [['Roca', 520], ['Cersanit', 310], ['Bazarstore', 240]]);
addP('bathroom', 'bathfit', 'Shower set (rain head + hose)', [['Grohe', 190], ['Hansgrohe', 240], ['Vitra', 110], ['Bazarstore', 70]]);
addP('bathroom', 'bathfit', 'Bath mixer tap', [['Grohe', 165], ['Hansgrohe', 210], ['Vitra', 120], ['Bazarstore', 70]]);
addP('bathroom', 'bathfit', 'Towel warmer radiator', [['Zehnder', 260], ['Kermi', 230], ['Bazarstore', 140]]);
addP('bathroom', 'bathfit', 'Bathroom mirror with LED', [['IKEA', 90], ['Roca', 150], ['Bazarstore', 65]]);
addP('bathroom', 'bathfit', 'Bathroom cabinet', [['IKEA', 110], ['Roca', 165], ['Jysk', 95]]);
addP('bathroom', 'bathfit', 'Bathroom accessories set', [['IKEA', 35], ['Roca', 48], ['Bazarstore', 24]]);

/* ----- Decor & textiles ----- */
addP('decor', 'textiles', 'Curtains (pair)', [['Jysk', 55], ['H&M Home', 80], ['Bellona', 95]]);
addP('decor', 'textiles', 'Blackout curtains (pair)', [['IKEA', 75], ['Jysk', 62], ['Zara Home', 160], ['H&M Home', 85]]);
addP('decor', 'textiles', 'Area rug 200×300', [['Jysk', 160], ['Zara Home', 340], ['Bellona', 280], ['Bazarstore', 130]]);
addP('decor', 'textiles', 'Area rug 160×230', [['IKEA', 130], ['Carpet Land', 190], ['Jysk', 105]]);
addP('decor', 'bedding', 'Bedding set (double)', [['IKEA', 55], ['H&M Home', 70], ['Zara Home', 130], ['Jysk', 45], ['Yataş', 85]]);
addP('decor', 'bedding', 'Cushion cover set (4 pcs)', [['IKEA', 18], ['H&M Home', 25], ['Zara Home', 48], ['Jysk', 14]]);
addP('decor', 'bedding', 'Throw blanket', [['IKEA', 22], ['H&M Home', 30], ['Zara Home', 55], ['Jysk', 19]]);
addP('decor', 'wall', 'Wall mirror', [['Zara Home', 160], ['Jysk', 60], ['Bellona', 130]]);
addP('decor', 'wall', 'Framed art print', [['IKEA', 25], ['H&M Home', 38], ['Zara Home', 70], ['Jysk', 22]]);
addP('decor', 'wall', 'Wall clock', [['IKEA', 15], ['Jysk', 14], ['Zara Home', 40]]);
addP('decor', 'plants', 'Large indoor plant (pot)', [['IKEA', 45], ['Bazarstore', 38], ['Jysk', 40]]);
addP('decor', 'plants', 'Decorative vase', [['IKEA', 18], ['Zara Home', 55], ['H&M Home', 28], ['Jysk', 15]]);

/* ----- Smart home & security ----- */
addP('smart', 'security', 'Security camera', [['Xiaomi', 48], ['TP-Link', 55], ['Ezviz', 62], ['Reolink', 78]]);
addP('smart', 'security', 'Video doorbell', [['Ring', 180], ['Ezviz', 120], ['Xiaomi', 75], ['Hikvision', 95]]);
addP('smart', 'security', 'Smart lock', [['Xiaomi', 165], ['Samsung', 280], ['Hikvision', 190]]);
addP('smart', 'security', 'Smoke detector', [['Google Nest', 140], ['Ei Electronics', 34]]);
addP('smart', 'security', 'Gas leak detector', [['Xiaomi', 32], ['Bosch', 48], ['Tuya', 26]]);
addP('smart', 'security', 'Alarm system kit', [['Ajax', 520], ['Hikvision', 340], ['Tuya', 220]]);
addP('smart', 'control', 'Smart thermostat', [['Honeywell', 140], ['Bosch', 160]]);
addP('smart', 'control', 'Smart bulb (Wi-Fi)', [['Philips Hue', 32], ['Xiaomi', 14], ['Tuya', 12], ['IKEA', 16], ['Yeelight', 15]]);
addP('smart', 'control', 'Smart plug (Wi-Fi)', [['Xiaomi', 14], ['Tuya', 11], ['TP-Link', 16]]);
addP('smart', 'control', 'Smart speaker', [['Google Nest', 95], ['Amazon Echo', 85], ['Xiaomi', 70]]);
addP('smart', 'control', 'Robot vacuum', [['Xiaomi', 380], ['Roborock', 650], ['iRobot', 780], ['Samsung', 720], ['LG', 690]]);
addP('smart', 'entertain', 'Smart TV 43 inch', [['Samsung', 780], ['LG', 820], ['Sony', 980], ['Xiaomi', 520], ['Vestel', 460]]);
addP('smart', 'entertain', 'Smart TV 55 inch', [['Samsung', 1150], ['LG', 1200], ['Sony', 1400], ['Xiaomi', 780], ['Vestel', 690]]);
addP('smart', 'entertain', 'Soundbar', [['Samsung', 320], ['LG', 340], ['Sony', 380], ['JBL', 260], ['Xiaomi', 170]]);
addP('smart', 'entertain', 'Wi-Fi router (mesh, 2 pcs)', [['TP-Link', 140], ['Xiaomi', 120], ['Tenda', 95], ['Huawei', 160]]);

/* ----- Outdoor & garden ----- */
addP('outdoor', 'garden', 'Garden bench', [['Jysk', 140], ['IKEA', 160], ['Koçtaş', 130]]);
addP('outdoor', 'garden', 'Garden table & 4 chairs', [['IKEA', 380], ['Jysk', 340], ['Bazarstore', 290], ['Koçtaş', 310]]);
addP('outdoor', 'garden', 'Sun lounger', [['IKEA', 150], ['Jysk', 120], ['Bazarstore', 95]]);
addP('outdoor', 'garden', 'Gas grill', [['Napoleon', 780], ['Koçtaş', 330]]);
addP('outdoor', 'garden', 'Charcoal BBQ grill', [['Weber', 190], ['Char-Broil', 150], ['Bazarstore', 95], ['Koçtaş', 110]]);
addP('outdoor', 'garden', 'Outdoor floodlight', [['Bazarstore', 34], ['Eglo', 58]]);
addP('outdoor', 'gardentools', 'Garden hose 25 m', [['Gardena', 48], ['Karcher', 42], ['Bazarstore', 24], ['Koçtaş', 29]]);
addP('outdoor', 'gardentools', 'Lawn mower (electric)', [['Bosch', 260], ['Makita', 310], ['Gardena', 340], ['Bazarstore', 190]]);
addP('outdoor', 'gardentools', 'Solar garden light (4 pcs)', [['Bazarstore', 22], ['Philips', 35], ['Koçtaş', 26]]);
addP('outdoor', 'gardentools', 'High-pressure washer', [['Karcher', 240], ['Bosch', 210], ['Makita', 280], ['Bazarstore', 150]]);

/* ----- Appliances (own category) ----- */
addP('appliances', 'kitchenapp', 'Dishwasher 60 cm', [['Bosch', 920], ['Beko', 640], ['Arçelik', 680], ['Samsung', 810], ['Vestel', 560]]);
addP('appliances', 'kitchenapp', 'Built-in oven', [['Bosch', 780], ['Beko', 520], ['Arçelik', 560], ['Samsung', 690]]);
addP('appliances', 'kitchenapp', 'Gas hob 4-burner', [['Bosch', 380], ['Beko', 240], ['Arçelik', 260], ['Ariston', 280]]);
addP('appliances', 'kitchenapp', 'Cooker hood 60 cm', [['Bosch', 310], ['Beko', 190], ['Arçelik', 210], ['Ariston', 230]]);
addP('appliances', 'kitchenapp', 'Microwave oven', [['Samsung', 190], ['LG', 205], ['Bosch', 230], ['Beko', 150]]);
addP('appliances', 'kitchenapp', 'Side-by-side refrigerator', [['Samsung', 2100], ['LG', 2250], ['Bosch', 2480], ['Haier', 1850]]);
addP('appliances', 'kitchenapp', 'Coffee machine', [["De'Longhi", 420], ['Bosch', 480], ['Philips', 390], ['Beko', 250]]);
addP('appliances', 'laundryapp', 'Washing machine 8 kg', [['Bosch', 940], ['Beko', 690], ['Arçelik', 720], ['Samsung', 850], ['LG', 880], ['Vestel', 610]]);
addP('appliances', 'laundryapp', 'Tumble dryer 8 kg', [['Bosch', 980], ['Beko', 720], ['Samsung', 900], ['LG', 940], ['Arçelik', 760]]);
addP('appliances', 'laundryapp', 'Steam iron', [['Philips', 55], ['Tefal', 60], ['Bosch', 65], ['Braun', 70]]);
addP('appliances', 'climate', 'Air purifier', [['Xiaomi', 190], ['Philips', 320], ['Samsung', 450], ['Dyson', 980]]);
addP('appliances', 'climate', 'Humidifier', [['Xiaomi', 70], ['Philips', 95], ['Boneco', 120]]);
addP('appliances', 'climate', 'Dehumidifier', [['Ballu', 280], ['Electrolux', 340], ['Midea', 260]]);
addP('appliances', 'climate', 'Ceiling fan', [['Westinghouse', 160], ['Bazarstore', 90], ['Hunter', 210]]);

/* flat list of every product: used by search, quick picks and ready sets */
const CAT_INDEX = [];
CATALOG.forEach(c => c.subs.forEach(s => s.items.forEach((p, idx) =>
  CAT_INDEX.push({ catId: c.id, subId: s.id, idx, n: p.n, s: p.s, p: p.p }))));
const findProduct = (n, s) => CAT_INDEX.find(x => x.n === n && x.s === s);

/* ----------------------------- Ready sets -------------------------- */
// items: [product name, store, quantity]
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
    items: [['Security camera', 'Dahua', 2], ['Smart lock', 'Yale', 1], ['Smoke detector', 'Bosch', 2], ['Smart thermostat', 'Tuya', 1]] },
  { id: 'kids', names: { az: 'Uşaq otağı dəsti', en: "Children's room set", ru: 'Набор для детской' },
    items: [['Kids bed 90×200', 'IKEA', 1], ['Kids desk', 'IKEA', 1], ['Toy storage unit', 'IKEA', 1], ['Table lamp', 'IKEA', 1], ['Area rug 160×230', 'IKEA', 1], ['Curtains (pair)', 'IKEA', 1]] },
  { id: 'hall', names: { az: 'Dəhliz dəsti', en: 'Hallway set', ru: 'Набор для прихожей' },
    items: [['Shoe cabinet', 'IKEA', 1], ['Coat rack', 'IKEA', 1], ['Hallway bench', 'IKEA', 1], ['Wall mirror', 'IKEA', 1], ['LED panel 60×60', 'Osram', 1]] },
  { id: 'laundry', names: { az: 'Camaşırxana dəsti', en: 'Laundry set', ru: 'Набор для стирки' },
    items: [['Washing machine 8 kg', 'Beko', 1], ['Tumble dryer 8 kg', 'Beko', 1], ['Steam iron', 'Philips', 1], ['Water heater 50 L', 'Ariston', 1]] },
  { id: 'tools', names: { az: 'Alət dəsti', en: 'Tool kit', ru: 'Набор инструментов' },
    items: [['Cordless drill 18V', 'Bosch', 1], ['Angle grinder 125 mm', 'Bosch', 1], ['Laser level', 'Bosch', 1], ['Toolbox set 108 pcs', 'Stanley', 1]] },
  { id: 'garden', names: { az: 'Bağ dəsti', en: 'Garden set', ru: 'Набор для сада' },
    items: [['Garden bench', 'Bazarstore', 1], ['Garden table & 4 chairs', 'Bazarstore', 1], ['Charcoal BBQ grill', 'Weber', 1], ['Outdoor floodlight', 'Osram', 2], ['Garden hose 25 m', 'Gardena', 1], ['Solar garden light (4 pcs)', 'Bazarstore', 2]] },
  { id: 'smarthome', names: { az: 'Ağıllı ev başlanğıc dəsti', en: 'Smart home starter', ru: 'Стартовый набор умного дома' },
    items: [['Smart thermostat', 'Tuya', 1], ['Smart plug (Wi-Fi)', 'Xiaomi', 4], ['Smart bulb (Wi-Fi)', 'Xiaomi', 4], ['Security camera', 'Xiaomi', 2], ['Video doorbell', 'Xiaomi', 1], ['Smart speaker', 'Xiaomi', 1]] },
  { id: 'kitchenapp', names: { az: 'Mətbəx texnikası dəsti', en: 'Kitchen appliances set', ru: 'Набор кухонной техники' },
    items: [['Built-in oven', 'Bosch', 1], ['Gas hob 4-burner', 'Bosch', 1], ['Cooker hood 60 cm', 'Bosch', 1], ['Dishwasher 60 cm', 'Bosch', 1], ['Microwave oven', 'Samsung', 1]] }
];

/* ------------------- AI consultant knowledge base ------------------ */
const KB = [
  { id: 'app',
    keys: ['how to use', 'how do i use', 'how does this work', 'tutorial', 'undo', 'redo', 'queue', 'bfs', 'dfs', 'algorithm', 'graph', 'website', 'rotate', 'theme', 'dark',
      'necə işlə', 'necə istifadə', 'növbə', 'geri al', 'təkrar et', 'alqoritm', 'qraf', 'çevir', 'qaranlıq',
      'как пользоваться', 'как работает', 'очеред', 'отменить', 'повторить', 'алгоритм', 'граф', 'приложени', 'повернуть', 'тёмн', 'темн'],
    en: `How to use SmartSpace & Flow:
• Add: choose category → subcategory → product, then floor, room and quantity; the price goes into the budget automatically. You can also add your own item or a ready set.
• Queue (FIFO): "Add to queue" collects items, then you confirm them one by one in order.
• Undo/Redo: reverses add, remove, move and rotate actions (stack).
• Search (linear) and Sort A→Z (bubble sort) help you find products in the table.
• BFS/DFS: choose a start room and watch the traversal order across neighboring rooms.
• Floor plan: every added element appears inside its room; switch between 2D and 3D, drag objects to move them, click one and press R / Shift+R / E to rotate it.
• Smart control: cost per m², empty rooms and cheaper stores for the same products.
• The sun/moon button in the top bar switches between light and dark theme.`,
    az: `SmartSpace & Flow necə işləyir:
• Əlavə: kateqoriya → alt kateqoriya → məhsul, sonra mərtəbə, otaq və miqdar; qiymət büdcəyə avtomatik əlavə olunur. Öz məhsulunuzu və ya hazır dəsti də əlavə edə bilərsiniz.
• Növbə (FIFO): “Növbəyə əlavə et” elementləri toplayır, sonra sırayla təsdiqləyirsiniz.
• Geri al/Təkrar et: əlavə, silmə, köçürmə və çevirmə əməliyyatlarını geri qaytarır (stek).
• Axtarış (xətti) və A→Z sıralama (bubble sort) cədvəldə məhsulu tapmağa kömək edir.
• BFS/DFS: başlanğıc otaq seçib qonşu otaqlar üzrə gəzinti ardıcıllığına baxın.
• Mərtəbə planı: əlavə edilən hər element öz otağında görünür; 2D və 3D arasında keçid edin, obyektləri sürüşdürərək köçürün, birinə klikləyib R / Shift+R / E ilə çevirin.
• Ağıllı idarəetmə: 1 m² xərci, boş otaqlar və eyni məhsulun daha ucuz olduğu mağazalar.
• Yuxarı paneldəki günəş/ay düyməsi işıqlı və qaranlıq mövzu arasında keçid edir.`,
    ru: `Как пользоваться SmartSpace & Flow:
• Добавление: категория → подкатегория → товар, затем этаж, комната и количество; цена автоматически идёт в бюджет. Можно добавить и свой товар или готовый набор.
• Очередь (FIFO): «В очередь» накапливает позиции, затем подтверждайте их по порядку.
• Отменить/Повторить: откатывает добавление, удаление, перемещение и поворот (стек).
• Поиск (линейный) и сортировка А→Я (пузырьком) помогают найти товар в таблице.
• BFS/DFS: выберите стартовую комнату и смотрите порядок обхода соседних комнат.
• План этажей: каждый добавленный элемент отображается в своей комнате; переключайтесь между 2D и 3D, перетаскивайте объекты, нажмите на объект и поверните его клавишами R / Shift+R / E.
• Умное управление: стоимость за м², пустые комнаты и магазины, где тот же товар дешевле.
• Кнопка солнца/луны в верхней панели переключает светлую и тёмную тему.` },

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
Tip: use the floor plan (drag and rotate objects to try layouts) and the BFS/DFS buttons to see how rooms connect; rooms with many neighbors need the most open space.`,
    az: `Məkan və hərəkət:
• Əsas keçidlər 90–100 sm, mebellər arası minimum 60–70 sm olmalıdır.
• Mətbəx tezgahının qarşısında 100–120 sm, divan ilə jurnal masası arasında təxminən 45 sm boşluq saxlayın.
• Qapılar otağın ortasına deyil, divara doğru açılmalıdır.
• Kiçik otaqlarda açıq rənglər, asma rəflər və çoxfunksiyalı mebel (qutulu çarpayı, açılan stol) seçin.
• Əvvəlcə ən böyük əşyanı (çarpayı və ya divan) yerləşdirin, qalanını onun ətrafında düzün.
Məsləhət: mərtəbə planından (yerləşməni sınamaq üçün obyektləri sürüşdürün və çevirin) və BFS/DFS düymələrindən istifadə edib otaqların əlaqəsinə baxın; çox qonşusu olan otaqlara daha çox açıq yer lazımdır.`,
    ru: `Пространство и перемещение:
• Основные проходы — 90–100 см, между мебелью минимум 60–70 см.
• Перед кухонной столешницей оставьте 100–120 см, между диваном и журнальным столиком около 45 см.
• Двери должны открываться к стене, а не в центр комнаты.
• В маленьких комнатах выбирайте светлые цвета, навесные полки и многофункциональную мебель (кровать с ящиками, раскладной стол).
• Сначала поставьте самый крупный предмет (кровать или диван), остальное расставьте вокруг него.
Совет: используйте план этажей (перетаскивайте и поворачивайте объекты, чтобы примерить расстановку) и кнопки BFS/DFS, чтобы увидеть связи между комнатами; комнатам с множеством соседей нужно больше свободного места.` },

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