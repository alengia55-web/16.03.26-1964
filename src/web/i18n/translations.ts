export type Lang = "en" | "el" | "fr" | "es" | "de";

export const LANGUAGES: { code: Lang; label: string; flag: string; hreflang: string; locale: string }[] = [
  { code: "en", label: "English", flag: "🇬🇧", hreflang: "en", locale: "en_US" },
  { code: "el", label: "Ελληνικά", flag: "🇬🇷", hreflang: "el", locale: "el_GR" },
  { code: "fr", label: "Français", flag: "🇫🇷", hreflang: "fr", locale: "fr_FR" },
  { code: "es", label: "Español", flag: "🇪🇸", hreflang: "es", locale: "es_ES" },
  { code: "de", label: "Deutsch", flag: "🇩🇪", hreflang: "de", locale: "de_DE" },
];

export const translations: Record<Lang, {
  // SEO
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;

  // Nav
  navHome: string;
  navStory: string;
  navMenu: string;
  navGallery: string;
  navFindUs: string;
  navContact: string;
  navReserve: string;

  // Hero
  heroEstablished: string;
  heroLocation: string;
  heroTagline: string;
  heroReserve: string;
  heroViewMenu: string;
  heroReviews: string;
  heroKastraki: string;
  heroBeneathRocks: string;

  // About
  aboutSubtitle: string;
  aboutTitle: string;
  aboutSince: string;
  aboutP1: string;
  aboutP2: string;
  aboutP3: string;
  aboutYears: string;
  aboutReviews: string;
  aboutRating: string;

  // Menu
  menuSubtitle: string;
  menuTitle: string;
  menuDescription: string;
  menuNote: string;
  menuReserve: string;

  // Menu categories
  catAppetizers: string;
  catSalads: string;
  catCheeses: string;
  catGrilled: string;
  catCooked: string;
  catWines: string;
  catDrinks: string;
  catWhiteWines: string;
  catRedWines: string;
  catRoseWines: string;
  catRetsina: string;
  catSpirits: string;
  catBeers: string;
  grilledNote: string;

  // Featured dishes
  featLambName: string;
  featLambDesc: string;
  featSouvlakiName: string;
  featSouvlakiDesc: string;
  featMoussakaName: string;
  featMoussakaDesc: string;

  // Gallery
  gallerySubtitle: string;
  galleryTitle: string;
  galleryDescription: string;
  galleryInstagram: string;

  // Testimonials
  testimonialsSubtitle: string;
  testimonialsTitle: string;
  testimonial1: string;
  testimonial2: string;
  testimonial3: string;

  // Location
  locationSubtitle: string;
  locationTitle: string;
  locationAddress: string;
  locationHours: string;
  locationContact: string;
  locationGettingHere: string;
  locationDirections: string[];
  locationDaily: string;
  locationLunchDinner: string;

  // FAQ
  faqSubtitle: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];

  // CTA
  ctaTitle: string;
  ctaTitleLine2: string;
  ctaDescription: string;
  ctaReserve: string;
  ctaCall: string;

  // Footer
  footerDescription: string;
  footerNavigation: string;
  footerContact: string;
  footerRights: string;
  footerBonAppetit: string;

  // Landing
  landingExplore: string;
  landingTagline: string;
}> = {
  // ============================================================
  // ENGLISH
  // ============================================================
  en: {
    seoTitle: "Taverna Xarama Meteora | Best Restaurant in Kastraki & Kalambaka Since 1982",
    seoDescription: "Taverna Xarama — the best family-run Greek taverna in Kastraki, Meteora since 1982. Authentic grilled lamb chops, souvlaki & traditional Greek cuisine. Top-rated restaurant near Meteora monasteries in Kalambaka. Reserve your table today!",
    seoKeywords: "restaurants in meteora, restaurants in kalambaka, restaurants in kastraki, tavernas meteora, tavernas kalambaka, tavernas kastraki, best taverna near me, best restaurant near me, Greek food Meteora, traditional Greek grill, souvlaki Meteora, lamb chops Greece, where to eat Meteora, where to eat Kalambaka",

    navHome: "Home",
    navStory: "Our Story",
    navMenu: "Menu",
    navGallery: "Gallery",
    navFindUs: "Find Us",
    navContact: "Contact",
    navReserve: "Reserve Table",

    heroEstablished: "Established 1982",
    heroLocation: "Kastraki, Meteora • Greece",
    heroTagline: "\"Family-run taverna since 1982 — The best Greek grill restaurant in Kastraki, near Kalambaka & Meteora\"",
    heroReserve: "Reserve Your Table",
    heroViewMenu: "View Our Menu",
    heroReviews: "4.5 Stars • 800+ Reviews",
    heroKastraki: "Kastraki Village",
    heroBeneathRocks: "Beneath the Meteora Rocks",

    aboutSubtitle: "Our Heritage",
    aboutTitle: "A Family Taverna in Kastraki",
    aboutSince: "Since 1982 — Near Kalambaka & Meteora",
    aboutP1: "Nestled in the charming village of <strong>Kastraki</strong>, beneath the awe-inspiring Meteora rock formations and just minutes from <strong>Kalambaka</strong>, <strong>Taverna Xarama</strong> has been welcoming guests for over four decades. What began as a humble family grill has grown into one of the <em>best-rated tavernas in Meteora</em> and the wider Kalambaka area.",
    aboutP2: "Every dish that leaves our kitchen carries the love, recipes, and traditions passed down through <em>three generations</em>. Our specialty is the traditional Greek σούβλα — the ancient art of slow-grilling meats over charcoal, perfected over forty years of dedication. Whether you're searching for <em>restaurants in Meteora</em>, <em>tavernas in Kastraki</em>, or the <em>best restaurant in Kalambaka</em>, you'll find your answer here.",
    aboutP3: "From tender παϊδάκια (lamb chops) to succulent σουβλάκι, every bite tells the story of authentic Greek hospitality beneath the sacred rocks. Visitors from around the world rate us among the <em>best tavernas near Meteora monasteries</em>.",
    aboutYears: "Years",
    aboutReviews: "Reviews",
    aboutRating: "Rating",

    menuSubtitle: "From Our Kitchen",
    menuTitle: "Our Menu",
    menuDescription: "Traditional Greek grill & taverna dishes — family recipes from Kastraki, served near the Meteora monasteries",
    menuNote: "All grilled dishes served with french fries",
    menuReserve: "Reserve Your Table",

    catAppetizers: "Appetizers",
    catSalads: "Salads",
    catCheeses: "Cheeses",
    catGrilled: "Grilled",
    catCooked: "Cooked Dishes",
    catWines: "Wine List",
    catDrinks: "Drinks",
    catWhiteWines: "White Wines",
    catRedWines: "Red Wines",
    catRoseWines: "Rosé Wines",
    catRetsina: "Retsina",
    catSpirits: "Spirits",
    catBeers: "Beers",
    grilledNote: "All grilled dishes served with french fries",

    featLambName: "Lamb Ribs",
    featLambDesc: "Tender lamb ribs grilled to perfection over charcoal, seasoned with oregano and fresh lemon",
    featSouvlakiName: "Pork Souvlaki",
    featSouvlakiDesc: "Marinated pork skewers prepared with traditional herbs, served with french fries",
    featMoussakaName: "Moussaka",
    featMoussakaDesc: "Traditional Greek dish with layers of eggplant, potatoes, minced meat, and béchamel sauce",

    gallerySubtitle: "Memories",
    galleryTitle: "Photos from Our Taverna",
    galleryDescription: "Authentic Greek food & dining in Kastraki beneath the Meteora rocks",
    galleryInstagram: "Follow us on Instagram for daily updates",

    testimonialsSubtitle: "What Our Guests Say",
    testimonialsTitle: "Guest Reviews — Best Taverna in Meteora",
    testimonial1: "The best lamb chops we had in all of Greece! The view of Meteora while dining is simply unforgettable. A must-visit for anyone traveling to Meteora.",
    testimonial2: "Family-run with heart and soul. You can taste the tradition and love in every single bite. We've returned three times now and will keep coming back.",
    testimonial3: "Authentic Greek hospitality at its finest. The mixed grill platter is incredible value. The atmosphere feels like stepping back in time. Highly recommend!",

    locationSubtitle: "Visit Us",
    locationTitle: "Find Our Restaurant in Kastraki, Meteora",
    locationAddress: "Address",
    locationHours: "Opening Hours",
    locationContact: "Contact",
    locationGettingHere: "Getting Here",
    locationDirections: [
      "Located on the main road through Kastraki village",
      "2 km from Kalambaka town center",
      "15 minutes from Kalambaka town",
      "Free street parking available nearby",
      "Easy access to all Meteora monasteries",
    ],
    locationDaily: "Daily: 12:00 – 23:00",
    locationLunchDinner: "Lunch & Dinner",

    faqSubtitle: "Questions",
    faqTitle: "Restaurants in Meteora — FAQ",
    faqs: [
      { question: "What is the best restaurant near Meteora monasteries?", answer: "Taverna Xarama in Kastraki is consistently rated as one of the best restaurants in Meteora. Located just minutes from the monasteries, we've been serving traditional Greek cuisine since 1982. With 4.5 stars from over 800 reviews, visitors searching for restaurants in Meteora or restaurants in Kastraki always find us among the top choices." },
      { question: "Where are the best tavernas in Kalambaka and Kastraki?", answer: "For the best tavernas in Kalambaka and Kastraki, Taverna Xarama is a top-rated choice. We're located in Kastraki village, just 2 km from central Kalambaka. Our specialty is traditional charcoal-grilled meats — lamb chops, souvlaki, and pork ribs — prepared with family recipes since 1982. One of the most authentic tavernas in Meteora." },
      { question: "Where to eat traditional Greek food in Kastraki?", answer: "Taverna Xarama offers the most authentic Greek cuisine in Kastraki. Our specialty is the traditional Greek grill (σούβλα) including tender lamb ribs, pork souvlaki, and mixed grilled meats, all prepared using family recipes passed down through three generations. We're the go-to restaurant in Kastraki for visitors exploring Meteora." },
      { question: "What are the best restaurants in Meteora for tourists?", answer: "Tourists visiting Meteora love Taverna Xarama for its authentic food, warm hospitality, and location right in Kastraki village beneath the famous rock pillars. Whether you're looking for restaurants in Meteora, tavernas in Kalambaka, or the best restaurant near you in the Meteora area, our family taverna offers excellent food at fair prices." },
      { question: "Is this a family-friendly restaurant in Meteora?", answer: "Absolutely! Taverna Xarama has been family-run since 1982 and we warmly welcome families with children. Our restaurant in Kastraki features a relaxed atmosphere, outdoor seating with stunning Meteora views, and a menu that caters to all ages. We're one of the most family-friendly tavernas in the Kalambaka area." },
      { question: "Do I need a reservation at Taverna Xarama?", answer: "While walk-ins are welcome at our restaurant in Kastraki, we recommend making a reservation, especially during peak tourist season (April–October) and weekend evenings. As one of the busiest tavernas in Meteora, tables fill up quickly. Reserve easily through our online booking system." },
      { question: "What are the opening hours of Taverna Xarama?", answer: "Our Kastraki restaurant is open daily from 12:00 noon until 23:00 (11 PM). We serve both lunch and dinner, making us perfect for a meal after visiting the Meteora monasteries or a relaxing evening. We're one of the few restaurants in Kastraki open every day." },
      { question: "How do I get to Taverna Xarama from Kalambaka?", answer: "Taverna Xarama is at Patriarchou Dimitriou 39, Kastraki village — just 5 minutes by car from Kalambaka center, or 15 minutes from the Meteora monasteries. Free street parking is available. We're easy to find when searching for restaurants in Kalambaka or tavernas in Kastraki." },
    ],

    ctaTitle: "Ready to Experience",
    ctaTitleLine2: "Authentic Greek Flavors?",
    ctaDescription: "Join us beneath the majestic Meteora rocks for an unforgettable dining experience. Your table awaits at Taverna Xarama.",
    ctaReserve: "Reserve a Table",
    ctaCall: "Call",

    footerDescription: "A family tradition since 1982. Experience authentic Greek cuisine and hospitality beneath the legendary Meteora rocks in Kastraki, Greece.",
    footerNavigation: "Navigation",
    footerContact: "Contact Us",
    footerRights: "All rights reserved.",
    footerBonAppetit: "Καλή όρεξη — Bon appétit",

    landingExplore: "Explore",
    landingTagline: "Traditional Greek Grill Since 1982",
  },

  // ============================================================
  // GREEK
  // ============================================================
  el: {
    seoTitle: "Ταβέρνα Χαράμα Μετέωρα | Το Καλύτερο Εστιατόριο στο Καστράκι & Καλαμπάκα από το 1982",
    seoDescription: "Ταβέρνα Χαράμα — η καλύτερη οικογενειακή ταβέρνα στο Καστράκι Μετεώρων από το 1982. Αυθεντικά ψητά παϊδάκια, σουβλάκι & παραδοσιακή ελληνική κουζίνα. Κορυφαίο εστιατόριο κοντά στα μοναστήρια των Μετεώρων στην Καλαμπάκα.",
    seoKeywords: "εστιατόρια μετέωρα, εστιατόρια καλαμπάκα, εστιατόρια καστράκι, ταβέρνες μετέωρα, ταβέρνες καλαμπάκα, ταβέρνες καστράκι, καλύτερη ταβέρνα μετέωρα, καλύτερο εστιατόριο καλαμπάκα, ψητοπωλείο μετέωρα, φαγητό καστράκι, ελληνική κουζίνα μετέωρα, σουβλάκι μετέωρα, παϊδάκια καστράκι",

    navHome: "Αρχική",
    navStory: "Ιστορία",
    navMenu: "Μενού",
    navGallery: "Γκαλερί",
    navFindUs: "Τοποθεσία",
    navContact: "Επικοινωνία",
    navReserve: "Κράτηση",

    heroEstablished: "Από το 1982",
    heroLocation: "Καστράκι, Μετέωρα • Ελλάδα",
    heroTagline: "\"Οικογενειακή ταβέρνα από το 1982 — Το καλύτερο ψητοπωλείο στο Καστράκι, κοντά στην Καλαμπάκα & τα Μετέωρα\"",
    heroReserve: "Κάντε Κράτηση",
    heroViewMenu: "Δείτε το Μενού",
    heroReviews: "4.5 Αστέρια • 800+ Κριτικές",
    heroKastraki: "Χωριό Καστράκι",
    heroBeneathRocks: "Κάτω από τους Βράχους των Μετεώρων",

    aboutSubtitle: "Η Κληρονομιά μας",
    aboutTitle: "Οικογενειακή Ταβέρνα στο Καστράκι",
    aboutSince: "Από το 1982 — Κοντά στην Καλαμπάκα & τα Μετέωρα",
    aboutP1: "Φωλιασμένη στο γραφικό χωριό <strong>Καστράκι</strong>, κάτω από τους εντυπωσιακούς βράχους των Μετεώρων και μόλις λίγα λεπτά από την <strong>Καλαμπάκα</strong>, η <strong>Ταβέρνα Χαράμα</strong> υποδέχεται επισκέπτες εδώ και πάνω από τέσσερις δεκαετίες. Από μια απλή οικογενειακή ψησταριά εξελιχθήκαμε σε μία από τις <em>κορυφαίες ταβέρνες στα Μετέωρα</em> και την ευρύτερη περιοχή της Καλαμπάκας.",
    aboutP2: "Κάθε πιάτο που φεύγει από την κουζίνα μας κουβαλάει την αγάπη, τις συνταγές και τις παραδόσεις <em>τριών γενεών</em>. Η ειδικότητά μας είναι η παραδοσιακή ελληνική σούβλα — η αρχαία τέχνη του αργού ψησίματος κρεάτων σε κάρβουνα. Αν ψάχνετε <em>εστιατόρια στα Μετέωρα</em>, <em>ταβέρνες στο Καστράκι</em> ή το <em>καλύτερο εστιατόριο στην Καλαμπάκα</em>, η απάντηση είναι εδώ.",
    aboutP3: "Από τα τρυφερά παϊδάκια μέχρι το ζουμερό σουβλάκι, κάθε μπουκιά αφηγείται την ιστορία της αυθεντικής ελληνικής φιλοξενίας κάτω από τους ιερούς βράχους. Επισκέπτες από όλο τον κόσμο μας κατατάσσουν ανάμεσα στις <em>καλύτερες ταβέρνες κοντά στα μοναστήρια των Μετεώρων</em>.",
    aboutYears: "Χρόνια",
    aboutReviews: "Κριτικές",
    aboutRating: "Βαθμολογία",

    menuSubtitle: "Από την Κουζίνα μας",
    menuTitle: "Το Μενού μας",
    menuDescription: "Παραδοσιακή ελληνική ψησταριά & πιάτα ταβέρνας — οικογενειακές συνταγές από το Καστράκι, κοντά στα Μετέωρα",
    menuNote: "Όλα τα ψητά σερβίρονται με πατάτες τηγανητές",
    menuReserve: "Κάντε Κράτηση",

    catAppetizers: "Ορεκτικά",
    catSalads: "Σαλάτες",
    catCheeses: "Τυριά",
    catGrilled: "Της Ώρας",
    catCooked: "Μαγειρευτά",
    catWines: "Κρασιά",
    catDrinks: "Ποτά",
    catWhiteWines: "Λευκά Κρασιά",
    catRedWines: "Κόκκινα Κρασιά",
    catRoseWines: "Ροζέ Κρασιά",
    catRetsina: "Ρετσίνα",
    catSpirits: "Αλκοολούχα",
    catBeers: "Μπύρες",
    grilledNote: "Όλα τα ψητά σερβίρονται με πατάτες τηγανητές",

    featLambName: "Παϊδάκια",
    featLambDesc: "Τρυφερά παϊδάκια ψημένα στα κάρβουνα με ρίγανη και φρέσκο λεμόνι",
    featSouvlakiName: "Σουβλάκι Χοιρινό",
    featSouvlakiDesc: "Μαριναρισμένα χοιρινά σουβλάκια με παραδοσιακά μυρωδικά, σερβιρισμένα με πατάτες",
    featMoussakaName: "Μουσακάς",
    featMoussakaDesc: "Παραδοσιακό ελληνικό πιάτο με στρώσεις μελιτζάνας, πατάτας, κιμά και μπεσαμέλ",

    gallerySubtitle: "Αναμνήσεις",
    galleryTitle: "Φωτογραφίες από την Ταβέρνα μας",
    galleryDescription: "Αυθεντική ελληνική κουζίνα & φαγητό στο Καστράκι κάτω από τα Μετέωρα",
    galleryInstagram: "Ακολουθήστε μας στο Instagram",

    testimonialsSubtitle: "Τι Λένε οι Επισκέπτες μας",
    testimonialsTitle: "Κριτικές — Η Καλύτερη Ταβέρνα στα Μετέωρα",
    testimonial1: "Τα καλύτερα παϊδάκια σε όλη την Ελλάδα! Η θέα στα Μετέωρα ενώ τρως είναι αξέχαστη. Must-visit για όποιον ταξιδεύει στα Μετέωρα.",
    testimonial2: "Οικογενειακή, με ψυχή και καρδιά. Γεύεσαι την παράδοση και την αγάπη σε κάθε μπουκιά. Έχουμε επιστρέψει τρεις φορές.",
    testimonial3: "Αυθεντική ελληνική φιλοξενία στο μέγιστο. Η ποικιλία ψητών κρεάτων είναι απίστευτη αξία. Το συστήνω ανεπιφύλακτα!",

    locationSubtitle: "Επισκεφθείτε μας",
    locationTitle: "Βρείτε το Εστιατόριό μας στο Καστράκι, Μετέωρα",
    locationAddress: "Διεύθυνση",
    locationHours: "Ωράριο",
    locationContact: "Επικοινωνία",
    locationGettingHere: "Πώς να Φτάσετε",
    locationDirections: [
      "Στον κεντρικό δρόμο του χωριού Καστράκι",
      "2 χλμ από το κέντρο της Καλαμπάκας",
      "15 λεπτά από την Καλαμπάκα",
      "Δωρεάν πάρκινγκ στον δρόμο",
      "Εύκολη πρόσβαση σε όλα τα μοναστήρια",
    ],
    locationDaily: "Καθημερινά: 12:00 – 23:00",
    locationLunchDinner: "Μεσημεριανό & Βραδινό",

    faqSubtitle: "Ερωτήσεις",
    faqTitle: "Εστιατόρια στα Μετέωρα — Συχνές Ερωτήσεις",
    faqs: [
      { question: "Ποιο είναι το καλύτερο εστιατόριο κοντά στα μοναστήρια των Μετεώρων;", answer: "Η Ταβέρνα Χαράμα στο Καστράκι αξιολογείται σταθερά ως ένα από τα καλύτερα εστιατόρια στα Μετέωρα. Βρισκόμαστε λίγα λεπτά από τα μοναστήρια και σερβίρουμε παραδοσιακή ελληνική κουζίνα από το 1982, με 4.5 αστέρια σε πάνω από 800 κριτικές." },
      { question: "Πού βρίσκονται οι καλύτερες ταβέρνες στην Καλαμπάκα και το Καστράκι;", answer: "Η Ταβέρνα Χαράμα είναι κορυφαία επιλογή ταβέρνας στην Καλαμπάκα και το Καστράκι. Βρισκόμαστε μόλις 2 χλμ από το κέντρο της Καλαμπάκας, με ειδικότητα τα ψητά κρέατα σε κάρβουνα — παϊδάκια, σουβλάκι και μπριζόλες." },
      { question: "Πού να φάω παραδοσιακό ελληνικό φαγητό στο Καστράκι;", answer: "Η Ταβέρνα Χαράμα προσφέρει την πιο αυθεντική ελληνική κουζίνα στο Καστράκι. Η ειδικότητά μας είναι η παραδοσιακή σούβλα με παϊδάκια, σουβλάκι και ποικιλία ψητών κρεάτων, με οικογενειακές συνταγές τριών γενεών." },
      { question: "Χρειάζομαι κράτηση στην Ταβέρνα Χαράμα;", answer: "Δεχόμαστε επισκέπτες χωρίς κράτηση, αλλά συστήνουμε να κλείσετε τραπέζι, ειδικά τους τουριστικούς μήνες (Απρίλιο-Οκτώβριο). Κάντε εύκολα κράτηση μέσω του ηλεκτρονικού μας συστήματος." },
      { question: "Ποιο είναι το ωράριο της Ταβέρνας Χαράμα;", answer: "Είμαστε ανοιχτά καθημερινά από τις 12:00 το μεσημέρι μέχρι τις 23:00. Σερβίρουμε μεσημεριανό και βραδινό, ιδανικά μετά την επίσκεψη στα μοναστήρια των Μετεώρων." },
      { question: "Πώς φτάνω στην Ταβέρνα Χαράμα από την Καλαμπάκα;", answer: "Βρισκόμαστε στην οδό Πατριάρχου Δημητρίου 39, Καστράκι — μόλις 5 λεπτά με αυτοκίνητο από το κέντρο της Καλαμπάκας. Υπάρχει δωρεάν πάρκινγκ στον δρόμο." },
    ],

    ctaTitle: "Έτοιμοι να Γευτείτε",
    ctaTitleLine2: "Αυθεντικές Ελληνικές Γεύσεις;",
    ctaDescription: "Ελάτε κάτω από τους μεγαλοπρεπείς βράχους των Μετεώρων για μια αξέχαστη γαστρονομική εμπειρία. Το τραπέζι σας περιμένει στην Ταβέρνα Χαράμα.",
    ctaReserve: "Κράτηση Τραπεζιού",
    ctaCall: "Καλέστε",

    footerDescription: "Οικογενειακή παράδοση από το 1982. Ζήστε την αυθεντική ελληνική κουζίνα και φιλοξενία κάτω από τους θρυλικούς βράχους των Μετεώρων στο Καστράκι.",
    footerNavigation: "Πλοήγηση",
    footerContact: "Επικοινωνία",
    footerRights: "Με επιφύλαξη παντός δικαιώματος.",
    footerBonAppetit: "Καλή όρεξη!",

    landingExplore: "Εξερεύνηση",
    landingTagline: "Παραδοσιακή Ελληνική Ψησταριά από το 1982",
  },

  // ============================================================
  // FRENCH
  // ============================================================
  fr: {
    seoTitle: "Taverna Xarama Meteora | Meilleur Restaurant à Kastraki & Kalambaka Depuis 1982",
    seoDescription: "Taverna Xarama — la meilleure taverne grecque familiale à Kastraki, Météores depuis 1982. Côtelettes d'agneau grillées, souvlaki & cuisine grecque traditionnelle. Restaurant le mieux noté près des monastères des Météores à Kalambaka.",
    seoKeywords: "restaurants météores, restaurants kalambaka, restaurants kastraki, tavernes météores, tavernes kalambaka, tavernes kastraki, meilleur restaurant météores, meilleur restaurant kalambaka, cuisine grecque météores, où manger météores, où manger kalambaka, restaurant près monastères météores",

    navHome: "Accueil",
    navStory: "Notre Histoire",
    navMenu: "Menu",
    navGallery: "Galerie",
    navFindUs: "Nous Trouver",
    navContact: "Contact",
    navReserve: "Réserver",

    heroEstablished: "Depuis 1982",
    heroLocation: "Kastraki, Météores • Grèce",
    heroTagline: "\"Taverne familiale depuis 1982 — Le meilleur restaurant grec à Kastraki, près de Kalambaka & des Météores\"",
    heroReserve: "Réservez Votre Table",
    heroViewMenu: "Voir Notre Menu",
    heroReviews: "4.5 Étoiles • 800+ Avis",
    heroKastraki: "Village de Kastraki",
    heroBeneathRocks: "Sous les Rochers des Météores",

    aboutSubtitle: "Notre Héritage",
    aboutTitle: "Une Taverne Familiale à Kastraki",
    aboutSince: "Depuis 1982 — Près de Kalambaka & des Météores",
    aboutP1: "Nichée dans le charmant village de <strong>Kastraki</strong>, sous les impressionnantes formations rocheuses des Météores et à quelques minutes de <strong>Kalambaka</strong>, la <strong>Taverna Xarama</strong> accueille ses hôtes depuis plus de quatre décennies. Ce qui a commencé comme un simple grill familial est devenu l'une des <em>meilleures tavernes des Météores</em> et de la région de Kalambaka.",
    aboutP2: "Chaque plat qui quitte notre cuisine porte l'amour, les recettes et les traditions transmises à travers <em>trois générations</em>. Notre spécialité est le σούβλα grec traditionnel — l'art ancien de griller lentement les viandes sur charbon de bois. Que vous cherchiez des <em>restaurants aux Météores</em>, des <em>tavernes à Kastraki</em> ou le <em>meilleur restaurant à Kalambaka</em>, la réponse est ici.",
    aboutP3: "Des tendres παϊδάκια (côtelettes d'agneau) aux succulents σουβλάκι, chaque bouchée raconte l'histoire de l'authentique hospitalité grecque sous les rochers sacrés. Les visiteurs du monde entier nous classent parmi les <em>meilleures tavernes près des monastères des Météores</em>.",
    aboutYears: "Ans",
    aboutReviews: "Avis",
    aboutRating: "Note",

    menuSubtitle: "De Notre Cuisine",
    menuTitle: "Notre Menu",
    menuDescription: "Grillades grecques traditionnelles & plats de taverne — recettes familiales de Kastraki, près des monastères des Météores",
    menuNote: "Tous les grillades sont servies avec des frites",
    menuReserve: "Réservez Votre Table",

    catAppetizers: "Entrées",
    catSalads: "Salades",
    catCheeses: "Fromages",
    catGrilled: "Grillades",
    catCooked: "Plats Cuisinés",
    catWines: "Carte des Vins",
    catDrinks: "Boissons",
    catWhiteWines: "Vins Blancs",
    catRedWines: "Vins Rouges",
    catRoseWines: "Vins Rosés",
    catRetsina: "Retsina",
    catSpirits: "Spiritueux",
    catBeers: "Bières",
    grilledNote: "Tous les grillades sont servies avec des frites",

    featLambName: "Côtelettes d'Agneau",
    featLambDesc: "Tendres côtelettes d'agneau grillées à la perfection sur charbon, assaisonnées d'origan et de citron frais",
    featSouvlakiName: "Souvlaki de Porc",
    featSouvlakiDesc: "Brochettes de porc marinées aux herbes traditionnelles, servies avec des frites",
    featMoussakaName: "Moussaka",
    featMoussakaDesc: "Plat grec traditionnel avec des couches d'aubergine, pommes de terre, viande hachée et sauce béchamel",

    gallerySubtitle: "Souvenirs",
    galleryTitle: "Photos de Notre Taverne",
    galleryDescription: "Cuisine grecque authentique & restauration à Kastraki sous les rochers des Météores",
    galleryInstagram: "Suivez-nous sur Instagram",

    testimonialsSubtitle: "Ce Que Disent Nos Hôtes",
    testimonialsTitle: "Avis Clients — Meilleure Taverne des Météores",
    testimonial1: "Les meilleures côtelettes d'agneau de toute la Grèce ! La vue sur les Météores pendant le repas est tout simplement inoubliable. Un incontournable !",
    testimonial2: "Tenue en famille avec cœur et âme. On goûte la tradition et l'amour dans chaque bouchée. Nous y sommes retournés trois fois.",
    testimonial3: "L'hospitalité grecque authentique à son meilleur. L'assiette de grillades mixtes est d'une valeur incroyable. Hautement recommandé !",

    locationSubtitle: "Visitez-nous",
    locationTitle: "Trouvez Notre Restaurant à Kastraki, Météores",
    locationAddress: "Adresse",
    locationHours: "Heures d'Ouverture",
    locationContact: "Contact",
    locationGettingHere: "Comment Venir",
    locationDirections: [
      "Situé sur la route principale du village de Kastraki",
      "À 2 km du centre-ville de Kalambaka",
      "À 15 minutes de Kalambaka",
      "Parking gratuit dans la rue",
      "Accès facile à tous les monastères des Météores",
    ],
    locationDaily: "Tous les jours : 12h00 – 23h00",
    locationLunchDinner: "Déjeuner & Dîner",

    faqSubtitle: "Questions",
    faqTitle: "Restaurants aux Météores — FAQ",
    faqs: [
      { question: "Quel est le meilleur restaurant près des monastères des Météores ?", answer: "La Taverna Xarama à Kastraki est régulièrement classée parmi les meilleurs restaurants des Météores. Située à quelques minutes des monastères, nous servons une cuisine grecque traditionnelle depuis 1982, avec 4,5 étoiles sur plus de 800 avis." },
      { question: "Où sont les meilleures tavernes à Kalambaka et Kastraki ?", answer: "La Taverna Xarama est un choix de premier ordre parmi les tavernes de Kalambaka et Kastraki. Nous sommes à 2 km du centre de Kalambaka, spécialisés dans les viandes grillées au charbon — côtelettes d'agneau, souvlaki et côtes de porc." },
      { question: "Où manger de la cuisine grecque traditionnelle à Kastraki ?", answer: "La Taverna Xarama propose la cuisine grecque la plus authentique de Kastraki. Notre spécialité est le gril traditionnel grec avec des côtelettes d'agneau, du souvlaki et des viandes grillées, préparés selon des recettes familiales de trois générations." },
      { question: "Faut-il réserver à la Taverna Xarama ?", answer: "Les visites sans réservation sont les bienvenues, mais nous recommandons de réserver, surtout pendant la haute saison touristique (avril-octobre). Réservez facilement via notre système en ligne." },
      { question: "Quels sont les horaires d'ouverture ?", answer: "Notre restaurant à Kastraki est ouvert tous les jours de 12h00 à 23h00. Nous servons déjeuner et dîner, parfait après une visite des monastères des Météores." },
      { question: "Comment aller à la Taverna Xarama depuis Kalambaka ?", answer: "Nous sommes au 39 Patriarchou Dimitriou, Kastraki — à 5 minutes en voiture du centre de Kalambaka. Parking gratuit disponible. Facile à trouver parmi les restaurants de Kalambaka." },
    ],

    ctaTitle: "Prêt à Découvrir",
    ctaTitleLine2: "les Saveurs Grecques Authentiques ?",
    ctaDescription: "Rejoignez-nous sous les majestueux rochers des Météores pour une expérience culinaire inoubliable. Votre table vous attend à la Taverna Xarama.",
    ctaReserve: "Réserver une Table",
    ctaCall: "Appeler",

    footerDescription: "Une tradition familiale depuis 1982. Découvrez la cuisine et l'hospitalité grecques authentiques sous les légendaires rochers des Météores à Kastraki, Grèce.",
    footerNavigation: "Navigation",
    footerContact: "Contactez-nous",
    footerRights: "Tous droits réservés.",
    footerBonAppetit: "Καλή όρεξη — Bon appétit",

    landingExplore: "Explorer",
    landingTagline: "Grill Grec Traditionnel Depuis 1982",
  },

  // ============================================================
  // SPANISH
  // ============================================================
  es: {
    seoTitle: "Taverna Xarama Meteora | Mejor Restaurante en Kastraki y Kalambaka Desde 1982",
    seoDescription: "Taverna Xarama — la mejor taberna griega familiar en Kastraki, Meteora desde 1982. Auténticas chuletas de cordero a la parrilla, souvlaki y cocina griega tradicional. Restaurante mejor valorado cerca de los monasterios de Meteora en Kalambaka.",
    seoKeywords: "restaurantes en meteora, restaurantes en kalambaka, restaurantes en kastraki, tabernas meteora, tabernas kalambaka, tabernas kastraki, mejor restaurante meteora, mejor taberna kalambaka, cocina griega meteora, dónde comer meteora, dónde comer kalambaka, restaurante cerca monasterios meteora",

    navHome: "Inicio",
    navStory: "Nuestra Historia",
    navMenu: "Menú",
    navGallery: "Galería",
    navFindUs: "Ubicación",
    navContact: "Contacto",
    navReserve: "Reservar",

    heroEstablished: "Desde 1982",
    heroLocation: "Kastraki, Meteora • Grecia",
    heroTagline: "\"Taberna familiar desde 1982 — El mejor restaurante griego en Kastraki, cerca de Kalambaka y Meteora\"",
    heroReserve: "Reserve Su Mesa",
    heroViewMenu: "Ver Nuestro Menú",
    heroReviews: "4.5 Estrellas • 800+ Opiniones",
    heroKastraki: "Pueblo de Kastraki",
    heroBeneathRocks: "Bajo las Rocas de Meteora",

    aboutSubtitle: "Nuestra Herencia",
    aboutTitle: "Una Taberna Familiar en Kastraki",
    aboutSince: "Desde 1982 — Cerca de Kalambaka y Meteora",
    aboutP1: "Ubicada en el encantador pueblo de <strong>Kastraki</strong>, bajo las impresionantes formaciones rocosas de Meteora y a pocos minutos de <strong>Kalambaka</strong>, la <strong>Taverna Xarama</strong> lleva más de cuatro décadas recibiendo huéspedes. Lo que comenzó como una simple parrilla familiar se ha convertido en una de las <em>mejores tabernas de Meteora</em> y la zona de Kalambaka.",
    aboutP2: "Cada plato que sale de nuestra cocina lleva el amor, las recetas y las tradiciones transmitidas a través de <em>tres generaciones</em>. Nuestra especialidad es la σούβλα griega tradicional — el antiguo arte de asar lentamente carnes sobre carbón. Si busca <em>restaurantes en Meteora</em>, <em>tabernas en Kastraki</em> o el <em>mejor restaurante en Kalambaka</em>, la respuesta está aquí.",
    aboutP3: "Desde las tiernas παϊδάκια (chuletas de cordero) hasta el suculento σουβλάκι, cada bocado cuenta la historia de la auténtica hospitalidad griega bajo las rocas sagradas. Visitantes de todo el mundo nos clasifican entre las <em>mejores tabernas cerca de los monasterios de Meteora</em>.",
    aboutYears: "Años",
    aboutReviews: "Opiniones",
    aboutRating: "Valoración",

    menuSubtitle: "De Nuestra Cocina",
    menuTitle: "Nuestro Menú",
    menuDescription: "Parrilla griega tradicional y platos de taberna — recetas familiares de Kastraki, cerca de los monasterios de Meteora",
    menuNote: "Todos los platos a la parrilla se sirven con patatas fritas",
    menuReserve: "Reserve Su Mesa",

    catAppetizers: "Entrantes",
    catSalads: "Ensaladas",
    catCheeses: "Quesos",
    catGrilled: "Parrilla",
    catCooked: "Platos Cocinados",
    catWines: "Carta de Vinos",
    catDrinks: "Bebidas",
    catWhiteWines: "Vinos Blancos",
    catRedWines: "Vinos Tintos",
    catRoseWines: "Vinos Rosados",
    catRetsina: "Retsina",
    catSpirits: "Licores",
    catBeers: "Cervezas",
    grilledNote: "Todos los platos a la parrilla se sirven con patatas fritas",

    featLambName: "Chuletas de Cordero",
    featLambDesc: "Tiernas chuletas de cordero a la parrilla con carbón, sazonadas con orégano y limón fresco",
    featSouvlakiName: "Souvlaki de Cerdo",
    featSouvlakiDesc: "Brochetas de cerdo marinadas con hierbas tradicionales, servidas con patatas fritas",
    featMoussakaName: "Moussaka",
    featMoussakaDesc: "Plato griego tradicional con capas de berenjena, patatas, carne picada y salsa bechamel",

    gallerySubtitle: "Recuerdos",
    galleryTitle: "Fotos de Nuestra Taberna",
    galleryDescription: "Auténtica comida griega en Kastraki bajo las rocas de Meteora",
    galleryInstagram: "Síguenos en Instagram",

    testimonialsSubtitle: "Lo Que Dicen Nuestros Huéspedes",
    testimonialsTitle: "Opiniones — Mejor Taberna en Meteora",
    testimonial1: "¡Las mejores chuletas de cordero de toda Grecia! La vista de Meteora mientras cenas es simplemente inolvidable. ¡Imprescindible!",
    testimonial2: "Familiar, con corazón y alma. Se saborea la tradición y el amor en cada bocado. Hemos vuelto tres veces.",
    testimonial3: "Hospitalidad griega auténtica en su máxima expresión. La parrillada mixta tiene un valor increíble. ¡Altamente recomendado!",

    locationSubtitle: "Visítenos",
    locationTitle: "Encuentre Nuestro Restaurante en Kastraki, Meteora",
    locationAddress: "Dirección",
    locationHours: "Horario",
    locationContact: "Contacto",
    locationGettingHere: "Cómo Llegar",
    locationDirections: [
      "En la carretera principal del pueblo de Kastraki",
      "A 2 km del centro de Kalambaka",
      "A 15 minutos de Kalambaka",
      "Aparcamiento gratuito en la calle",
      "Fácil acceso a todos los monasterios de Meteora",
    ],
    locationDaily: "Todos los días: 12:00 – 23:00",
    locationLunchDinner: "Almuerzo y Cena",

    faqSubtitle: "Preguntas",
    faqTitle: "Restaurantes en Meteora — Preguntas Frecuentes",
    faqs: [
      { question: "¿Cuál es el mejor restaurante cerca de los monasterios de Meteora?", answer: "Taverna Xarama en Kastraki está constantemente valorada como uno de los mejores restaurantes de Meteora. A pocos minutos de los monasterios, servimos cocina griega tradicional desde 1982, con 4,5 estrellas en más de 800 opiniones." },
      { question: "¿Dónde están las mejores tabernas en Kalambaka y Kastraki?", answer: "Taverna Xarama es una de las mejores tabernas de Kalambaka y Kastraki. Estamos a 2 km del centro de Kalambaka, especializados en carnes a la parrilla con carbón — chuletas de cordero, souvlaki y costillas de cerdo." },
      { question: "¿Dónde comer comida griega tradicional en Kastraki?", answer: "Taverna Xarama ofrece la cocina griega más auténtica de Kastraki. Nuestra especialidad es la parrilla tradicional griega con chuletas de cordero, souvlaki y carnes a la brasa, con recetas familiares de tres generaciones." },
      { question: "¿Necesito reserva en Taverna Xarama?", answer: "Se aceptan visitas sin reserva, pero recomendamos reservar, especialmente en temporada alta (abril-octubre). Reserve fácilmente a través de nuestro sistema online." },
      { question: "¿Cuál es el horario de apertura?", answer: "Nuestro restaurante en Kastraki está abierto todos los días de 12:00 a 23:00. Servimos almuerzo y cena, perfecto después de visitar los monasterios de Meteora." },
      { question: "¿Cómo llegar a Taverna Xarama desde Kalambaka?", answer: "Estamos en Patriarchou Dimitriou 39, Kastraki — a 5 minutos en coche del centro de Kalambaka. Aparcamiento gratuito disponible." },
    ],

    ctaTitle: "¿Listo para Disfrutar",
    ctaTitleLine2: "Sabores Griegos Auténticos?",
    ctaDescription: "Únase a nosotros bajo las majestuosas rocas de Meteora para una experiencia gastronómica inolvidable. Su mesa le espera en Taverna Xarama.",
    ctaReserve: "Reservar Mesa",
    ctaCall: "Llamar",

    footerDescription: "Una tradición familiar desde 1982. Viva la auténtica cocina y hospitalidad griega bajo las legendarias rocas de Meteora en Kastraki, Grecia.",
    footerNavigation: "Navegación",
    footerContact: "Contacto",
    footerRights: "Todos los derechos reservados.",
    footerBonAppetit: "Καλή όρεξη — ¡Buen provecho!",

    landingExplore: "Explorar",
    landingTagline: "Parrilla Griega Tradicional Desde 1982",
  },

  // ============================================================
  // GERMAN
  // ============================================================
  de: {
    seoTitle: "Taverna Xarama Meteora | Bestes Restaurant in Kastraki & Kalambaka Seit 1982",
    seoDescription: "Taverna Xarama — die beste familiengeführte griechische Taverne in Kastraki, Meteora seit 1982. Authentische gegrillte Lammkoteletts, Souvlaki & traditionelle griechische Küche. Bestbewertetes Restaurant nahe der Meteora-Klöster in Kalambaka.",
    seoKeywords: "restaurants in meteora, restaurants in kalambaka, restaurants in kastraki, tavernen meteora, tavernen kalambaka, tavernen kastraki, bestes restaurant meteora, bestes restaurant kalambaka, griechische küche meteora, wo essen meteora, wo essen kalambaka, restaurant nahe meteora klöster, griechisch essen kalambaka",

    navHome: "Startseite",
    navStory: "Unsere Geschichte",
    navMenu: "Speisekarte",
    navGallery: "Galerie",
    navFindUs: "Anfahrt",
    navContact: "Kontakt",
    navReserve: "Reservieren",

    heroEstablished: "Seit 1982",
    heroLocation: "Kastraki, Meteora • Griechenland",
    heroTagline: "\"Familientaverne seit 1982 — Das beste griechische Grillrestaurant in Kastraki, nahe Kalambaka & Meteora\"",
    heroReserve: "Tisch Reservieren",
    heroViewMenu: "Speisekarte Ansehen",
    heroReviews: "4,5 Sterne • 800+ Bewertungen",
    heroKastraki: "Dorf Kastraki",
    heroBeneathRocks: "Unter den Meteora-Felsen",

    aboutSubtitle: "Unser Erbe",
    aboutTitle: "Eine Familientaverne in Kastraki",
    aboutSince: "Seit 1982 — Nahe Kalambaka & Meteora",
    aboutP1: "Eingebettet im charmanten Dorf <strong>Kastraki</strong>, unter den beeindruckenden Felsformationen von Meteora und nur wenige Minuten von <strong>Kalambaka</strong> entfernt, begrüßt die <strong>Taverna Xarama</strong> seit über vier Jahrzehnten Gäste. Was als einfacher Familiengrill begann, ist zu einer der <em>bestbewerteten Tavernen in Meteora</em> und der weiteren Region Kalambaka geworden.",
    aboutP2: "Jedes Gericht, das unsere Küche verlässt, trägt die Liebe, Rezepte und Traditionen von <em>drei Generationen</em>. Unsere Spezialität ist die traditionelle griechische σούβλα — die uralte Kunst des langsamen Grillens über Holzkohle. Ob Sie nach <em>Restaurants in Meteora</em>, <em>Tavernen in Kastraki</em> oder dem <em>besten Restaurant in Kalambaka</em> suchen, hier finden Sie Ihre Antwort.",
    aboutP3: "Von zarten παϊδάκια (Lammkoteletts) bis zum saftigen σουβλάκι erzählt jeder Bissen die Geschichte authentischer griechischer Gastfreundschaft unter den heiligen Felsen. Besucher aus aller Welt zählen uns zu den <em>besten Tavernen nahe der Meteora-Klöster</em>.",
    aboutYears: "Jahre",
    aboutReviews: "Bewertungen",
    aboutRating: "Bewertung",

    menuSubtitle: "Aus Unserer Küche",
    menuTitle: "Unsere Speisekarte",
    menuDescription: "Traditioneller griechischer Grill & Tavernengerichte — Familienrezepte aus Kastraki, nahe den Meteora-Klöstern",
    menuNote: "Alle Grillgerichte werden mit Pommes Frites serviert",
    menuReserve: "Tisch Reservieren",

    catAppetizers: "Vorspeisen",
    catSalads: "Salate",
    catCheeses: "Käse",
    catGrilled: "Vom Grill",
    catCooked: "Hausmannskost",
    catWines: "Weinkarte",
    catDrinks: "Getränke",
    catWhiteWines: "Weißweine",
    catRedWines: "Rotweine",
    catRoseWines: "Roséweine",
    catRetsina: "Retsina",
    catSpirits: "Spirituosen",
    catBeers: "Biere",
    grilledNote: "Alle Grillgerichte werden mit Pommes Frites serviert",

    featLambName: "Lammkoteletts",
    featLambDesc: "Zarte Lammkoteletts perfekt über Holzkohle gegrillt, gewürzt mit Oregano und frischer Zitrone",
    featSouvlakiName: "Schweine-Souvlaki",
    featSouvlakiDesc: "Marinierte Schweinespieße mit traditionellen Kräutern, serviert mit Pommes Frites",
    featMoussakaName: "Moussaka",
    featMoussakaDesc: "Traditionelles griechisches Gericht mit Schichten von Aubergine, Kartoffeln, Hackfleisch und Béchamelsauce",

    gallerySubtitle: "Erinnerungen",
    galleryTitle: "Fotos aus Unserer Taverne",
    galleryDescription: "Authentisches griechisches Essen in Kastraki unter den Meteora-Felsen",
    galleryInstagram: "Folgen Sie uns auf Instagram",

    testimonialsSubtitle: "Was Unsere Gäste Sagen",
    testimonialsTitle: "Gästebewertungen — Beste Taverne in Meteora",
    testimonial1: "Die besten Lammkoteletts in ganz Griechenland! Der Blick auf Meteora beim Essen ist einfach unvergesslich. Ein Muss für jeden Meteora-Besucher!",
    testimonial2: "Familiengeführt mit Herz und Seele. Man schmeckt die Tradition und Liebe in jedem Bissen. Wir sind schon dreimal zurückgekommen.",
    testimonial3: "Authentische griechische Gastfreundschaft vom Feinsten. Die gemischte Grillplatte ist ein unglaubliches Preis-Leistungs-Verhältnis. Sehr empfehlenswert!",

    locationSubtitle: "Besuchen Sie Uns",
    locationTitle: "Finden Sie Unser Restaurant in Kastraki, Meteora",
    locationAddress: "Adresse",
    locationHours: "Öffnungszeiten",
    locationContact: "Kontakt",
    locationGettingHere: "Anfahrt",
    locationDirections: [
      "An der Hauptstraße durch das Dorf Kastraki",
      "2 km vom Zentrum Kalambaka",
      "15 Minuten von Kalambaka",
      "Kostenlose Parkplätze in der Nähe",
      "Einfacher Zugang zu allen Meteora-Klöstern",
    ],
    locationDaily: "Täglich: 12:00 – 23:00",
    locationLunchDinner: "Mittagessen & Abendessen",

    faqSubtitle: "Fragen",
    faqTitle: "Restaurants in Meteora — Häufige Fragen",
    faqs: [
      { question: "Was ist das beste Restaurant in der Nähe der Meteora-Klöster?", answer: "Die Taverna Xarama in Kastraki wird regelmäßig als eines der besten Restaurants in Meteora bewertet. Nur wenige Minuten von den Klöstern entfernt, servieren wir seit 1982 traditionelle griechische Küche, mit 4,5 Sternen bei über 800 Bewertungen." },
      { question: "Wo sind die besten Tavernen in Kalambaka und Kastraki?", answer: "Die Taverna Xarama ist eine erstklassige Wahl unter den Tavernen in Kalambaka und Kastraki. Wir sind 2 km vom Zentrum Kalambaka entfernt, spezialisiert auf Holzkohle-Grillgerichte — Lammkoteletts, Souvlaki und Schweinerippchen." },
      { question: "Wo kann man in Kastraki traditionelles griechisches Essen bekommen?", answer: "Die Taverna Xarama bietet die authentischste griechische Küche in Kastraki. Unsere Spezialität ist der traditionelle griechische Grill mit Lammkoteletts, Souvlaki und Grillgerichten nach Familienrezepten aus drei Generationen." },
      { question: "Brauche ich eine Reservierung in der Taverna Xarama?", answer: "Walk-ins sind willkommen, aber wir empfehlen eine Reservierung, besonders in der Hauptsaison (April-Oktober). Reservieren Sie einfach über unser Online-System." },
      { question: "Was sind die Öffnungszeiten?", answer: "Unser Restaurant in Kastraki ist täglich von 12:00 bis 23:00 Uhr geöffnet. Wir servieren Mittag- und Abendessen, perfekt nach einem Besuch der Meteora-Klöster." },
      { question: "Wie komme ich von Kalambaka zur Taverna Xarama?", answer: "Wir sind in der Patriarchou Dimitriou 39, Kastraki — nur 5 Autominuten vom Zentrum Kalambaka. Kostenlose Parkplätze sind vorhanden." },
    ],

    ctaTitle: "Bereit, Authentische",
    ctaTitleLine2: "Griechische Aromen zu Erleben?",
    ctaDescription: "Besuchen Sie uns unter den majestätischen Meteora-Felsen für ein unvergessliches kulinarisches Erlebnis. Ihr Tisch wartet in der Taverna Xarama.",
    ctaReserve: "Tisch Reservieren",
    ctaCall: "Anrufen",

    footerDescription: "Eine Familientradition seit 1982. Erleben Sie authentische griechische Küche und Gastfreundschaft unter den legendären Meteora-Felsen in Kastraki, Griechenland.",
    footerNavigation: "Navigation",
    footerContact: "Kontakt",
    footerRights: "Alle Rechte vorbehalten.",
    footerBonAppetit: "Καλή όρεξη — Guten Appetit!",

    landingExplore: "Entdecken",
    landingTagline: "Traditioneller Griechischer Grill Seit 1982",
  },
};
