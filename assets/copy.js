/* Bilingual product demo content. All records are fictional. */
const content = {
  hu: {
    apartment: "Duna 02",
    guest: "Anna Kovács",
    dates: "Jún. 12–15.",
    menu: "Menü",
    skip: "Ugrás a tartalomhoz",
    eyebrow: "Autonóm apartmanüzemeltetés",
    sample: "Mintaadatok",
    workspace: "Munkaterület",
    property: "Duna apartmanok",
    today: "Mai áttekintés",
    date: "Június 12., péntek",
    stats: ["Érkezés","Távozás","Nyitott feladat"],
    sections: ["Ma","Foglalások","Recepció","Üzemeltetés","Csapat","Automatizálás","Adatszolgáltatás"],
    sub: ["A mai érkezések és a következő teendők.","Közvetlen és közvetítőn keresztül érkezett foglalások.","A vendégek és a helyszíni csapat üzenetei.","Takarítás, javítás és feladatátadás.","Munkakörök és hozzáférések apartmanonként.","Szabályok a foglalás teljes életciklusára.","Az adatszolgáltatás és a számlázás állapota."],
    rows: [
      [
        ["Önálló bejelentkezés","Duna 02","Kész","A vendég megadta az érkezéshez szükséges adatokat."],
        ["Takarítás átadása","Duna 04","Folyamatban","A feladatot a takarító átvette. Az apartman állapota a munka lezárásakor frissül."],
        ["Esti érkezés","Duna 01","18:30","Airbnb-foglalás egy főre. Az érkezési tájékoztató elküldve."]
      ],
      [
        ["Anna Kovács","Duna 02","Saját weboldal","Június 12–15. · 2 vendég · Az érkezési adatok rendelkezésre állnak."],
        ["Milan Weber","Duna 04","Booking.com","Június 12–14. · 2 vendég · A takarítás folyamatban van."],
        ["Emma Rossi","Duna 01","Airbnb","Június 12–16. · 1 vendég · Várható érkezés 18:30."]
      ],
      [
        ["Anna Kovács","Duna 02","Megválaszolva","„Hol találom a bejáratot?” A vendég megkapta az apartmanhoz tartozó útbaigazítást."],
        ["Takarítócsapat","Duna 04","Belső üzenet","„Átvettük a feladatot. A lakás 14 órára készen áll.”"],
        ["Emma Rossi","Duna 01","Jóváhagyásra vár","A vendég késői kijelentkezést kér. A választervezet tulajdonosi jóváhagyásra vár."]
      ],
      [
        ["Ágyneműcsere","Duna 04","Folyamatban","Felelős: Júlia · Határidő: 14:00 · A következő vendég délután érkezik."],
        ["Csaptelep javítása","Duna 01","Kiosztva","Felelős: Márk · A javítást az érkezés előtt kell elvégezni."],
        ["Érkezés előtti ellenőrzés","Duna 02","Kész","A takarító ellenőrizte a lakást és lezárta a feladatlistát."]
      ],
      [
        ["Júlia Nagy","Duna 04","Takarítás","A saját beosztását és a rá kiosztott takarítási feladatokat látja."],
        ["Márk Tóth","Duna 01","Karbantartás","Hozzáfér a kiosztott hibajegyekhez és frissítheti azok állapotát."],
        ["Anna Kiss","Duna 02","Tulajdonos","Kezeli a hozzáféréseket, a szabályokat és a jóváhagyásokat."]
      ],
      [
        ["Érkezési tájékoztató","Foglalás","Aktív","Visszaigazolt foglalás után a rendszer elküldi az érkezéshez szükséges tudnivalókat."],
        ["Takarítás kiosztása","Távozás","Aktív","Kijelentkezéskor a rendszer feladatot hoz létre a takarítócsapatnak."],
        ["Késői kijelentkezés","Vendégkérés","Jóváhagyással","A rendszer előkészíti a választ. A kivételről a tulajdonos dönt."]
      ],
      [
        ["NTAK","Napi zárás","Ellenőrzésre kész","A napi adatok előkészítve. A hiányzó tételek a zárás előtt áttekinthetők."],
        ["VIZA","Vendégadatok","Adatok rögzítve","Anna bejelentkezéséhez a szükséges vendégadatok rendelkezésre állnak."],
        ["Számlázás","Duna 02","Előkészítve","A foglaláshoz tartozó számlázási adatok és az idegenforgalmi adó tételei áttekinthetők."]
      ]
    ],
    controls: [["Jogosultságok","A takarító a saját beosztását látja. A karbantartó a rá kiosztott hibákat kezeli."],["Jóváhagyások","A megszokott feladatok automatikusan futnak. A rendkívüli kérések a megfelelő emberhez kerülnek."],["Eseménynapló","Foglalásonként visszakövetheted az üzeneteket, a feladatátadásokat és az adminisztráció állapotát."]]
  },
  en: {
    apartment: "Danube 02",
    guest: "Anna Kovács",
    dates: "12–15 Jun",
    menu: "Menu",
    skip: "Skip to content",
    eyebrow: "Autonomous apartment operations",
    sample: "Sample data",
    workspace: "Workspace",
    property: "Danube apartments",
    today: "Today at a glance",
    date: "Friday, 12 June",
    stats: ["Arrivals","Departures","Open tasks"],
    sections: ["Today","Reservations","Reception","Operations","Team","Automation","Reporting"],
    sub: ["Arrivals and work in progress across your apartments.","Direct and channel bookings in one calendar.","Guest correspondence and team conversations.","Cleaning assignments, repairs and handovers.","Staff roles and property access.","Operating rules across the lifetime of a stay.","Reporting readiness and billing checks."],
    rows: [
      [
        ["Self check-in","Danube 02","Complete","The guest has supplied the details needed for arrival."],
        ["Cleaning handover","Danube 04","In progress","The cleaner accepted the assignment. Completing the checklist updates the apartment’s readiness."],
        ["Evening arrival","Danube 01","18:30","An Airbnb booking for one. Arrival instructions have been delivered."]
      ],
      [
        ["Anna Kovács","Danube 02","Direct website","12–15 June · 2 guests · Arrival details received."],
        ["Milan Weber","Danube 04","Booking.com","12–14 June · 2 guests · Turnover in progress."],
        ["Emma Rossi","Danube 01","Airbnb","12–16 June · 1 guest · Expected at 18:30."]
      ],
      [
        ["Anna Kovács","Danube 02","Answered","“Where is the entrance?” The guest received directions specific to this apartment."],
        ["Cleaning team","Danube 04","Internal","“We have the assignment. The apartment will be ready by 14:00.”"],
        ["Emma Rossi","Danube 01","Needs approval","The guest requested late checkout. A draft response is waiting for the owner."]
      ],
      [
        ["Linen change","Danube 04","In progress","Assigned to Júlia · Due at 14:00 · Next arrival this afternoon."],
        ["Tap repair","Danube 01","Assigned","Assigned to Márk · Repair scheduled before the next guest arrives."],
        ["Arrival inspection","Danube 02","Complete","The cleaner checked the apartment and signed off the turnover checklist."]
      ],
      [
        ["Júlia Nagy","Danube 04","Cleaning","Can view her schedule and manage the cleaning tasks assigned to her."],
        ["Márk Tóth","Danube 01","Maintenance","Can open assigned repair tickets and update their status."],
        ["Anna Kiss","Danube 02","Owner","Manages team access, operating rules and approvals."]
      ],
      [
        ["Arrival instructions","Reservation","Enabled","A confirmed reservation triggers an apartment-specific arrival message."],
        ["Cleaning assignment","Departure","Enabled","Checkout creates a turnover task for the cleaning team."],
        ["Late checkout","Guest request","Approval required","Delvane drafts the reply and routes the exception to the owner."]
      ],
      [
        ["NTAK","Daily close","Ready to review","Daily records are prepared for review, with missing items surfaced before closing."],
        ["VIZA","Guest records","Details received","The details needed for Anna’s check-in have been collected."],
        ["Invoicing","Danube 02","Prepared","Review billing details and local tourism tax items linked to the stay."]
      ]
    ],
    controls: [["Access by role","Cleaners see their schedules. Maintenance staff work from the repair tickets assigned to them."],["Approval rules","Routine work moves automatically. Exceptions reach the person authorised to decide."],["Activity history","Trace guest messages, staff handovers and administrative checks back to the reservation."]]
  }
};
if (typeof module !== "undefined") module.exports = content;
