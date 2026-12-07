/* =========================================
   EXPLORE - COMPLETE JAVASCRIPT
   40 DESTINATIONS + 160 LOCAL PHOTOS
   ========================================= */


/* =========================================
   1. DESTINATION INFORMATION
   ========================================= */

var destinationInfo = {

    "Lebanon": {
        description: "Discover a country where mountains meet the sea, filled with history, culture and beautiful landscapes.",
        bestTime: "April to June and September to November.",
        places: [
            ["Beirut", "Explore the lively capital, its streets, restaurants and seaside."],
            ["Byblos", "Discover one of the oldest continuously inhabited cities in the world."],
            ["Baalbek", "Visit the impressive ancient Roman temples."]
        ]
    },

    "France": {
        description: "Discover romantic cities, charming villages, beautiful beaches and famous landmarks.",
        bestTime: "April to June and September to October.",
        places: [
            ["Paris", "Visit the Eiffel Tower, the Louvre and charming streets."],
            ["Nice", "Enjoy the French Riviera and its beautiful coastline."],
            ["Lyon", "Discover historic streets and delicious French food."]
        ]
    },

    "Monaco": {
        description: "Discover a glamorous destination known for its beautiful harbor and Mediterranean views.",
        bestTime: "April to June and September.",
        places: [
            ["Monte Carlo", "Explore the famous casino square and elegant streets."],
            ["Prince's Palace Monaco", "Discover the official residence of Monaco's royal family."],
            ["Larvotto Beach", "Relax beside the Mediterranean Sea."]
        ]
    },

    "Italy": {
        description: "Explore a country filled with art, history, delicious food and beautiful coastlines.",
        bestTime: "April to June and September to October.",
        places: [
            ["Rome", "Discover the Colosseum and the Trevi Fountain."],
            ["Florence", "Explore Renaissance art and beautiful architecture."],
            ["Venice", "Enjoy romantic canals and historic bridges."]
        ]
    },

    "Spain": {
        description: "Experience lively cities, sunny beaches and Spanish culture.",
        bestTime: "April to June and September to October.",
        places: [
            ["Barcelona", "Discover Gaudi's architecture and beautiful beaches."],
            ["Madrid", "Explore museums, parks and lively city squares."],
            ["Seville", "Visit beautiful palaces and traditional Spanish streets."]
        ]
    },

    "Greece": {
        description: "Enjoy sunny islands, ancient history, blue waters and traditional villages.",
        bestTime: "May to October.",
        places: [
            ["Santorini", "Admire white buildings and spectacular sea views."],
            ["Athens", "Discover the Acropolis and ancient Greek history."],
            ["Mykonos", "Explore beautiful beaches and charming streets."]
        ]
    },

    "Switzerland": {
        description: "Discover the Swiss Alps, peaceful lakes and charming mountain villages.",
        bestTime: "June to September.",
        places: [
            ["Zermatt Matterhorn", "Enjoy spectacular views of the Matterhorn."],
            ["Lucerne Switzerland", "Explore the beautiful lake and historic old town."],
            ["Interlaken Switzerland", "Discover mountain scenery and outdoor adventures."]
        ]
    },

    "United Kingdom": {
        description: "Explore historic landmarks, beautiful countryside and vibrant cities.",
        bestTime: "May to September.",
        places: [
            ["London Big Ben", "Visit Big Ben, Tower Bridge and famous museums."],
            ["Edinburgh Castle", "Discover the castle and historic streets."],
            ["Stonehenge England", "Explore the famous prehistoric stone monument."]
        ]
    },

    "Netherlands": {
        description: "Discover charming canals, colorful flower fields and historic cities.",
        bestTime: "April to May and June to September.",
        places: [
            ["Amsterdam Netherlands", "Explore canals, museums and beautiful streets."],
            ["Keukenhof Gardens", "Discover spectacular colorful flower gardens."],
            ["Rotterdam Netherlands", "Admire modern architecture and the lively waterfront."]
        ]
    },

    "Portugal": {
        description: "Enjoy beautiful coastlines, historic towns and Portuguese culture.",
        bestTime: "May to October.",
        places: [
            ["Lisbon Portugal", "Explore colorful streets and historic neighborhoods."],
            ["Porto Portugal", "Discover riverside views and charming architecture."],
            ["Algarve Portugal", "Enjoy spectacular beaches and coastal cliffs."]
        ]
    },

    "Croatia": {
        description: "Discover crystal-clear waters, historic towns and beautiful islands.",
        bestTime: "May to September.",
        places: [
            ["Dubrovnik Croatia", "Walk through the historic old town."],
            ["Split Croatia", "Explore Diocletian's Palace and the waterfront."],
            ["Plitvice Lakes Croatia", "Discover beautiful waterfalls and turquoise lakes."]
        ]
    },

    "Austria": {
        description: "Explore elegant cities, Alpine scenery and historic architecture.",
        bestTime: "May to September.",
        places: [
            ["Vienna Austria", "Discover palaces, museums and beautiful streets."],
            ["Salzburg Austria", "Explore the old town and mountain views."],
            ["Hallstatt Austria", "Admire the picturesque lakeside village."]
        ]
    },

    "Czech Republic": {
        description: "Discover medieval towns, beautiful castles and historic architecture.",
        bestTime: "April to June and September.",
        places: [
            ["Prague Czech Republic", "Explore Charles Bridge and the Old Town Square."],
            ["Cesky Krumlov", "Discover a charming medieval town and castle."],
            ["Karlovy Vary", "Enjoy beautiful architecture and spa traditions."]
        ]
    },

    "Iceland": {
        description: "Experience spectacular waterfalls, glaciers and volcanic landscapes.",
        bestTime: "June to August.",
        places: [
            ["Reykjavik Iceland", "Explore Iceland's colorful capital."],
            ["Blue Lagoon Iceland", "Discover Iceland's famous geothermal waters."],
            ["Skogafoss Iceland", "Admire one of Iceland's most famous waterfalls."]
        ]
    },

    "Germany": {
        description: "Explore historic cities, fairy-tale castles and beautiful countryside.",
        bestTime: "May to September.",
        places: [
            ["Berlin Germany", "Discover famous landmarks and modern culture."],
            ["Munich Germany", "Explore beautiful squares and Bavarian culture."],
            ["Neuschwanstein Castle Germany", "Visit the famous fairy-tale castle."]
        ]
    },

    "Sweden": {
        description: "Discover Scandinavian design, peaceful forests and charming cities.",
        bestTime: "June to August.",
        places: [
            ["Stockholm Sweden", "Explore islands, colorful streets and museums."],
            ["Gothenburg Sweden", "Discover canals, parks and a lively waterfront."],
            ["Abisko Sweden", "Experience spectacular Arctic landscapes."]
        ]
    },

    "Japan": {
        description: "Experience a unique mix of ancient traditions, modern cities and beautiful nature.",
        bestTime: "March to May and October to November.",
        places: [
            ["Tokyo Japan", "Discover bright city streets, shopping and technology."],
            ["Kyoto Japan", "Explore traditional temples and peaceful gardens."],
            ["Mount Fuji Japan", "Admire Japan's famous mountain and surrounding lakes."]
        ]
    },

    "Indonesia": {
        description: "Discover tropical islands, green rice terraces and beautiful beaches.",
        bestTime: "April to October.",
        places: [
            ["Bali Indonesia", "Enjoy tropical beaches, temples and rice terraces."],
            ["Jakarta Indonesia", "Explore Indonesia's busy capital city."],
            ["Komodo National Park Indonesia", "Discover incredible islands and natural landscapes."]
        ]
    },

    "Maldives": {
        description: "Relax in a tropical paradise surrounded by turquoise waters and white-sand beaches.",
        bestTime: "November to April.",
        places: [
            ["Male Maldives", "Explore the capital and its colorful local markets."],
            ["Maafushi Maldives", "Enjoy beautiful beaches and island activities."],
            ["Baa Atoll Maldives", "Discover clear waters and incredible marine life."]
        ]
    },

    "United Arab Emirates": {
        description: "Discover modern skylines, desert adventures and traditional Arabian culture.",
        bestTime: "November to March.",
        places: [
            ["Dubai Burj Khalifa", "Visit the Burj Khalifa and explore the famous city."],
            ["Sheikh Zayed Grand Mosque Abu Dhabi", "Discover the beautiful grand mosque."],
            ["Sharjah UAE", "Explore museums, markets and cultural attractions."]
        ]
    },

    "Turkey": {
        description: "Explore a fascinating destination connecting Europe and Asia.",
        bestTime: "April to June and September to October.",
        places: [
            ["Hagia Sophia Istanbul", "Discover the Hagia Sophia and the Grand Bazaar."],
            ["Cappadocia Turkey", "Admire unusual rock formations and hot-air balloons."],
            ["Antalya Turkey", "Enjoy beautiful beaches and historic streets."]
        ]
    },

    "South Korea": {
        description: "Experience modern cities, traditional palaces and beautiful mountain scenery.",
        bestTime: "April to May and September to October.",
        places: [
            ["Seoul South Korea", "Explore palaces, shopping streets and modern attractions."],
            ["Busan South Korea", "Discover beaches, markets and coastal views."],
            ["Jeju Island South Korea", "Enjoy waterfalls, nature and volcanic landscapes."]
        ]
    },

    "Thailand": {
        description: "Explore tropical beaches, temples and lively cities.",
        bestTime: "November to February.",
        places: [
            ["Bangkok Thailand", "Discover temples and busy markets."],
            ["Phuket Thailand", "Enjoy beautiful beaches and clear waters."],
            ["Chiang Mai Thailand", "Explore temples and mountain scenery."]
        ]
    },

    "Singapore": {
        description: "Discover a modern city known for its gardens, architecture and multicultural atmosphere.",
        bestTime: "February to April.",
        places: [
            ["Marina Bay Sands Singapore", "Admire the famous skyline and waterfront."],
            ["Gardens by the Bay Singapore", "Explore impressive gardens and futuristic structures."],
            ["Sentosa Island Singapore", "Enjoy beaches and entertainment attractions."]
        ]
    },

    "Vietnam": {
        description: "Discover beautiful landscapes, historic cities and delicious local culture.",
        bestTime: "February to April.",
        places: [
            ["Hanoi Vietnam", "Explore historic streets and traditional markets."],
            ["Ha Long Bay Vietnam", "Admire spectacular limestone islands and clear waters."],
            ["Hoi An Vietnam", "Discover colorful lanterns and charming old streets."]
        ]
    },

    "United States": {
        description: "Explore diverse landscapes, exciting cities and famous landmarks.",
        bestTime: "April to June and September to October.",
        places: [
            ["New York City USA", "Discover Times Square, Central Park and the Statue of Liberty."],
            ["Los Angeles California", "Explore Hollywood and the famous California coastline."],
            ["Grand Canyon Arizona", "Admire one of the world's most impressive natural landscapes."]
        ]
    },

    "Brazil": {
        description: "Experience vibrant cities, tropical beaches and incredible natural wonders.",
        bestTime: "May to September.",
        places: [
            ["Rio de Janeiro Brazil", "Discover Christ the Redeemer and Copacabana Beach."],
            ["Sao Paulo Brazil", "Explore Brazil's largest city and its cultural attractions."],
            ["Iguazu Falls Brazil", "Admire spectacular waterfalls surrounded by nature."]
        ]
    },

    "Mexico": {
        description: "Discover colorful cities, ancient ruins and beautiful Caribbean beaches.",
        bestTime: "December to April.",
        places: [
            ["Mexico City Mexico", "Explore historic squares, museums and local culture."],
            ["Cancun Mexico", "Enjoy turquoise waters and white-sand beaches."],
            ["Chichen Itza Mexico", "Discover the famous ancient Mayan archaeological site."]
        ]
    },

    "Canada": {
        description: "Explore breathtaking mountains, peaceful lakes and welcoming cities.",
        bestTime: "June to September.",
        places: [
            ["Toronto Canada", "Discover the CN Tower and lively city neighborhoods."],
            ["Vancouver Canada", "Enjoy beautiful parks and mountain views."],
            ["Banff Canada", "Explore turquoise lakes and spectacular mountain scenery."]
        ]
    },

    "Argentina": {
        description: "Discover lively cities, beautiful mountains and impressive natural landscapes.",
        bestTime: "October to December and March to May.",
        places: [
            ["Buenos Aires Argentina", "Explore colorful neighborhoods and elegant architecture."],
            ["Patagonia Argentina", "Discover glaciers, mountains and incredible nature."],
            ["Iguazu Falls Argentina", "Admire spectacular waterfalls and tropical scenery."]
        ]
    },

    "Peru": {
        description: "Explore ancient civilizations, impressive mountains and rich cultural traditions.",
        bestTime: "May to September.",
        places: [
            ["Machu Picchu Peru", "Discover the famous ancient Inca city."],
            ["Lima Peru", "Explore historic neighborhoods and coastal views."],
            ["Cusco Peru", "Discover Inca history and beautiful architecture."]
        ]
    },

    "Dominican Republic": {
        description: "Enjoy tropical beaches, warm weather and beautiful Caribbean scenery.",
        bestTime: "December to April.",
        places: [
            ["Punta Cana Dominican Republic", "Relax on beautiful white-sand beaches."],
            ["Santo Domingo Dominican Republic", "Explore the historic colonial city."],
            ["Samana Dominican Republic", "Discover waterfalls and beautiful natural landscapes."]
        ]
    },

    "Colombia": {
        description: "Discover colorful cities, tropical landscapes and beautiful Caribbean coastlines.",
        bestTime: "December to March.",
        places: [
            ["Cartagena Colombia", "Explore colorful streets and historic architecture."],
            ["Medellin Colombia", "Discover a lively city surrounded by mountains."],
            ["Tayrona National Park Colombia", "Enjoy tropical beaches and beautiful nature."]
        ]
    },

    "Morocco": {
        description: "Experience colorful markets, desert landscapes and beautiful historic cities.",
        bestTime: "March to May and September to November.",
        places: [
            ["Marrakech Morocco", "Explore colorful souks and traditional architecture."],
            ["Chefchaouen Morocco", "Discover the famous blue-painted streets."],
            ["Sahara Desert Morocco", "Experience the beauty of the desert landscapes."]
        ]
    },

    "Egypt": {
        description: "Discover ancient monuments, fascinating history and the beauty of the Nile.",
        bestTime: "October to April.",
        places: [
            ["Pyramids of Giza Egypt", "Visit the famous pyramids and Egyptian Museum."],
            ["Luxor Egypt", "Explore ancient temples and the Valley of the Kings."],
            ["Sharm El Sheikh Egypt", "Enjoy beautiful beaches and clear Red Sea waters."]
        ]
    },

    "South Africa": {
        description: "Explore spectacular coastlines, wildlife and impressive natural landscapes.",
        bestTime: "May to September.",
        places: [
            ["Table Mountain Cape Town", "Discover Table Mountain and beautiful coastal views."],
            ["Kruger National Park South Africa", "Experience one of Africa's famous wildlife reserves."],
            ["Johannesburg South Africa", "Explore museums, culture and city attractions."]
        ]
    },

    "Tanzania": {
        description: "Discover incredible wildlife, mountain landscapes and tropical islands.",
        bestTime: "June to October.",
        places: [
            ["Serengeti Tanzania", "Experience spectacular wildlife and open landscapes."],
            ["Mount Kilimanjaro Tanzania", "Admire Africa's highest mountain."],
            ["Zanzibar Tanzania", "Enjoy turquoise waters and beautiful beaches."]
        ]
    },

    "Seychelles": {
        description: "Relax among tropical islands, turquoise waters and beautiful beaches.",
        bestTime: "April to May and October to November.",
        places: [
            ["Mahe Seychelles", "Explore beautiful beaches and green mountain scenery."],
            ["Praslin Seychelles", "Discover the famous Vallee de Mai nature reserve."],
            ["La Digue Seychelles", "Enjoy peaceful island life and spectacular beaches."]
        ]
    },

    "Australia": {
        description: "Explore vibrant cities, unique wildlife and spectacular natural wonders.",
        bestTime: "September to November and March to May.",
        places: [
            ["Sydney Opera House Australia", "Discover the Opera House and famous harbor."],
            ["Melbourne Australia", "Explore art, cafes and colorful city streets."],
            ["Great Barrier Reef Australia", "Admire one of the world's most famous coral reef systems."]
        ]
    },

    "New Zealand": {
        description: "Discover dramatic mountains, peaceful lakes and breathtaking natural scenery.",
        bestTime: "December to March.",
        places: [
            ["Queenstown New Zealand", "Enjoy spectacular lakes and mountain views."],
            ["Auckland New Zealand", "Explore the harbor and lively city attractions."],
            ["Milford Sound New Zealand", "Discover impressive fjords and waterfalls."]
        ]
    }

};
var hotelInfo = {

    "Lebanon": [
        ["Budget", "Hamra Urban Gardens", "Affordable stay in Beirut.", "$"],
        ["Mid-range", "The Smallville Hotel", "Modern hotel in Badaro.", "$$"],
        ["Luxury", "InterContinental Phoenicia Beirut", "Luxury stay overlooking the marina.", "$$$"]
    ],

    "France": [
        ["Budget", "ibis Paris", "Practical city accommodation.", "$"],
        ["Mid-range", "Hôtel Le Six", "Boutique hotel in Paris.", "$$"],
        ["Luxury", "Le Meurice", "Elegant luxury hotel in Paris.", "$$$"]
    ],

    "Italy": [
        ["Budget", "Hotel Milano", "A comfortable city stay.", "$"],
        ["Mid-range", "Hotel Artemide", "Stylish hotel in Rome.", "$$"],
        ["Luxury", "Hotel de Russie", "Luxury stay in Rome.", "$$$"]
    ],

    "Japan": [
        ["Budget", "Sotetsu Fresa Inn", "Convenient city accommodation.", "$"],
        ["Mid-range", "Hotel Gracery Shinjuku", "Modern hotel in Tokyo.", "$$"],
        ["Luxury", "The Peninsula Tokyo", "Premium hotel in Tokyo.", "$$$"]
    ],
    "Monaco": [
    ["Budget", "Novotel Monte-Carlo", "Comfortable stay near the city center.", "$"],
    ["Mid-range", "Columbus Hotel Monte-Carlo", "Stylish hotel in Fontvieille.", "$$"],
    ["Luxury", "Hôtel de Paris Monte-Carlo", "Elegant luxury in Monte Carlo.", "$$$"]
],

"Spain": [
    ["Budget", "ibis Barcelona Centro", "Convenient stay in Barcelona.", "$"],
    ["Mid-range", "H10 Madison", "Modern hotel in Barcelona.", "$$"],
    ["Luxury", "Hotel Arts Barcelona", "Luxury hotel near the beach.", "$$$"]
],

"Greece": [
    ["Budget", "Athens Center Square Hotel", "Stay close to central Athens.", "$"],
    ["Mid-range", "Electra Metropolis Athens", "Stylish hotel in the city center.", "$$"],
    ["Luxury", "Hotel Grande Bretagne", "Luxury stay in Athens.", "$$$"]
],

"Switzerland": [
    ["Budget", "ibis Styles Zurich City Center", "Practical stay in Zurich.", "$"],
    ["Mid-range", "Hotel Schweizerhof Zürich", "Comfortable hotel near the station.", "$$"],
    ["Luxury", "Baur au Lac", "Luxury hotel overlooking Lake Zurich.", "$$$"]
],

"United Kingdom": [
    ["Budget", "Premier Inn London County Hall", "Convenient stay in London.", "$"],
    ["Mid-range", "The Resident Covent Garden", "Boutique hotel in central London.", "$$"],
    ["Luxury", "The Savoy", "Iconic luxury hotel in London.", "$$$"]
],
"Netherlands": [
    ["Budget", "ibis Amsterdam Centre", "Convenient stay near Amsterdam Central Station.", "$"],
    ["Mid-range", "Hotel Estheréa", "Charming hotel along the canals.", "$$"],
    ["Luxury", "Waldorf Astoria Amsterdam", "Elegant luxury beside the canals.", "$$$"]
],

"Portugal": [
    ["Budget", "ibis Lisboa Centro Saldanha", "Affordable stay in Lisbon.", "$"],
    ["Mid-range", "PortoBay Liberdade", "Stylish hotel in central Lisbon.", "$$"],
    ["Luxury", "Four Seasons Hotel Ritz Lisbon", "Luxury stay with beautiful city views.", "$$$"]
],

"Croatia": [
    ["Budget", "Hotel Lero", "Comfortable stay in Dubrovnik.", "$"],
    ["Mid-range", "Cornaro Hotel", "Modern hotel in Split.", "$$"],
    ["Luxury", "Hotel Excelsior Dubrovnik", "Luxury hotel overlooking the Adriatic.", "$$$"]
],

"Austria": [
    ["Budget", "Motel One Wien-Staatsoper", "Affordable stay in central Vienna.", "$"],
    ["Mid-range", "Hotel Sacher Wien", "Historic hotel in Vienna.", "$$"],
    ["Luxury", "Park Hyatt Vienna", "Elegant luxury in a historic building.", "$$$"]
],

"Czech Republic": [
    ["Budget", "ibis Praha Old Town", "Convenient stay in Prague.", "$"],
    ["Mid-range", "Hotel Majestic Plaza Prague", "Comfortable hotel near the Old Town.", "$$"],
    ["Luxury", "Four Seasons Hotel Prague", "Luxury stay overlooking the Vltava River.", "$$$"]
],
"Iceland": [
    ["Budget", "Hotel Cabin", "Simple and comfortable stay in Reykjavik.", "$"],
    ["Mid-range", "Center Hotels Arnarhvoll", "Modern hotel with city and harbor views.", "$$"],
    ["Luxury", "The Reykjavik EDITION", "Luxury hotel beside the old harbor.", "$$$"]
],

"Germany": [
    ["Budget", "Motel One Berlin-Hauptbahnhof", "Affordable stay near Berlin Central Station.", "$"],
    ["Mid-range", "25hours Hotel Bikini Berlin", "Creative hotel overlooking the city.", "$$"],
    ["Luxury", "Hotel Adlon Kempinski Berlin", "Elegant luxury near Brandenburg Gate.", "$$$"]
],

"Sweden": [
    ["Budget", "Generator Stockholm", "Affordable accommodation in Stockholm.", "$"],
    ["Mid-range", "Downtown Camper by Scandic", "Modern hotel in central Stockholm.", "$$"],
    ["Luxury", "Grand Hôtel Stockholm", "Luxury stay overlooking the waterfront.", "$$$"]
],

"Indonesia": [
    ["Budget", "Grandmas Plus Hotel Legian", "Affordable stay in Bali.", "$"],
    ["Mid-range", "The Haven Bali Seminyak", "Comfortable hotel near Seminyak Beach.", "$$"],
    ["Luxury", "The Apurva Kempinski Bali", "Luxury resort overlooking the ocean.", "$$$"]
],

"Maldives": [
    ["Budget", "Kaani Palm Beach", "Comfortable island stay on Maafushi.", "$"],
    ["Mid-range", "Adaaran Club Rannalhi", "Tropical island resort.", "$$"],
    ["Luxury", "Soneva Jani", "Luxury overwater villas in a tropical setting.", "$$$"]
],

"United Arab Emirates": [
    ["Budget", "Rove Downtown Dubai", "Modern and affordable Dubai stay.", "$"],
    ["Mid-range", "Vida Downtown", "Stylish hotel near Downtown Dubai.", "$$"],
    ["Luxury", "Atlantis The Royal", "Luxury resort on Palm Jumeirah.", "$$$"]
],

"Turkey": [
    ["Budget", "Cheers Hostel Istanbul", "Affordable stay in historic Istanbul.", "$"],
    ["Mid-range", "The Marmara Taksim", "Comfortable hotel overlooking the city.", "$$"],
    ["Luxury", "Ciragan Palace Kempinski Istanbul", "Luxury hotel beside the Bosphorus.", "$$$"]
],

"South Korea": [
    ["Budget", "Toyoko Inn Seoul Dongdaemun", "Convenient and affordable Seoul stay.", "$"],
    ["Mid-range", "L7 Myeongdong", "Modern hotel near shopping streets.", "$$"],
    ["Luxury", "Signiel Seoul", "Luxury hotel with spectacular skyline views.", "$$$"]
],

"Thailand": [
    ["Budget", "Lub d Bangkok Siam", "Affordable stay near Bangkok attractions.", "$"],
    ["Mid-range", "Centre Point Hotel Silom", "Comfortable hotel near the river.", "$$"],
    ["Luxury", "Mandarin Oriental Bangkok", "Luxury riverside hotel.", "$$$"]
],

"Singapore": [
    ["Budget", "Hotel Boss", "Affordable city stay near transport.", "$"],
    ["Mid-range", "Oasia Hotel Downtown", "Modern hotel in the city center.", "$$"],
    ["Luxury", "Marina Bay Sands", "Iconic luxury hotel overlooking the bay.", "$$$"]
],
"Vietnam": [
    ["Budget", "Hanoi La Castela Hotel", "Affordable stay in the heart of Hanoi.", "$"],
    ["Mid-range", "La Siesta Classic Ma May", "Boutique hotel in Hanoi's Old Quarter.", "$$"],
    ["Luxury", "Capella Hanoi", "Luxury hotel with elegant design.", "$$$"]
],

"United States": [
    ["Budget", "Pod 51", "Compact and affordable stay in New York.", "$"],
    ["Mid-range", "The Standard High Line", "Modern hotel in Manhattan.", "$$"],
    ["Luxury", "The Plaza", "Iconic luxury hotel in New York.", "$$$"]
],

"Brazil": [
    ["Budget", "Ibis Copacabana Posto 5", "Practical stay near Copacabana Beach.", "$"],
    ["Mid-range", "Windsor Excelsior Copacabana", "Comfortable hotel overlooking the beach.", "$$"],
    ["Luxury", "Copacabana Palace", "Iconic luxury hotel in Rio de Janeiro.", "$$$"]
],

"Mexico": [
    ["Budget", "Hotel MX Roma", "Affordable stay in Mexico City.", "$"],
    ["Mid-range", "Camino Real Polanco", "Comfortable hotel in Mexico City.", "$$"],
    ["Luxury", "The St. Regis Mexico City", "Luxury hotel overlooking Paseo de la Reforma.", "$$$"]
],

"Canada": [
    ["Budget", "Samesun Vancouver", "Affordable accommodation in Vancouver.", "$"],
    ["Mid-range", "Hotel Le Germain Montreal", "Stylish hotel in downtown Montreal.", "$$"],
    ["Luxury", "Fairmont Banff Springs", "Luxury mountain resort in Banff.", "$$$"]
],

"Argentina": [
    ["Budget", "America del Sur Hostel Buenos Aires", "Affordable stay in Buenos Aires.", "$"],
    ["Mid-range", "Palo Santo Hotel", "Modern boutique hotel in Palermo.", "$$"],
    ["Luxury", "Alvear Palace Hotel", "Elegant luxury hotel in Buenos Aires.", "$$$"]
],

"Peru": [
    ["Budget", "Pariwana Hostel Lima", "Affordable stay in Miraflores.", "$"],
    ["Mid-range", "Casa Andina Premium Miraflores", "Comfortable hotel in Lima.", "$$"],
    ["Luxury", "Belmond Miraflores Park", "Luxury hotel overlooking the Pacific Ocean.", "$$$"]
],

"Dominican Republic": [
    ["Budget", "whala!bávaro", "Affordable stay near Bavaro Beach.", "$"],
    ["Mid-range", "Catalonia Bávaro Beach", "All-inclusive tropical resort.", "$$"],
    ["Luxury", "Eden Roc Cap Cana", "Luxury resort in Cap Cana.", "$$$"]
],

"Colombia": [
    ["Budget", "Viajero Cartagena Hostel", "Affordable stay in Cartagena.", "$"],
    ["Mid-range", "Hotel Casa San Agustin", "Charming hotel in Cartagena's old town.", "$$"],
    ["Luxury", "Sofitel Legend Santa Clara", "Luxury hotel in a historic building.", "$$$"]
],

"Morocco": [
    ["Budget", "Equity Point Marrakech", "Affordable stay near the medina.", "$"],
    ["Mid-range", "Riad Kniza", "Traditional riad in Marrakech.", "$$"],
    ["Luxury", "La Mamounia", "Iconic luxury hotel in Marrakech.", "$$$"]
],
"Egypt": [
    ["Budget", "Steigenberger Hotel El Tahrir", "Comfortable stay in central Cairo.", "$"],
    ["Mid-range", "Marriott Mena House", "Hotel with views of the Pyramids.", "$$"],
    ["Luxury", "Four Seasons Hotel Cairo at Nile Plaza", "Luxury stay overlooking the Nile.", "$$$"]
],

"South Africa": [
    ["Budget", "ONOMO Hotel Cape Town", "Affordable stay in Cape Town.", "$"],
    ["Mid-range", "The Commodore Hotel", "Comfortable hotel near the waterfront.", "$$"],
    ["Luxury", "One&Only Cape Town", "Luxury resort beside the marina.", "$$$"]
],

"Tanzania": [
    ["Budget", "The Secret Garden Hotel", "Simple accommodation in Zanzibar.", "$"],
    ["Mid-range", "Zanzibar Serena Hotel", "Seaside hotel in Stone Town.", "$$"],
    ["Luxury", "The Residence Zanzibar", "Luxury beachfront resort.", "$$$"]
],

"Seychelles": [
    ["Budget", "La Digue Island Lodge", "Relaxed island accommodation.", "$"],
    ["Mid-range", "Savoy Seychelles Resort & Spa", "Beachfront resort on Mahé.", "$$"],
    ["Luxury", "Four Seasons Resort Seychelles", "Luxury villas surrounded by nature.", "$$$"]
],

"Australia": [
    ["Budget", "Wake Up! Sydney", "Affordable stay in central Sydney.", "$"],
    ["Mid-range", "Ovolo Woolloomooloo", "Stylish hotel by Sydney Harbour.", "$$"],
    ["Luxury", "Park Hyatt Sydney", "Luxury hotel overlooking the Opera House.", "$$$"]
],

"New Zealand": [
    ["Budget", "Haka House Auckland", "Affordable accommodation in Auckland.", "$"],
    ["Mid-range", "Rydges Wellington", "Comfortable stay in Wellington.", "$$"],
    ["Luxury", "The Hotel Britomart", "Luxury boutique hotel in Auckland.", "$$$"]
]

};

/* =========================================
   2. DESTINATION PHOTO FILES
   ========================================= */

var destinationPhotos = {

    "Lebanon": {
        main: "lebanon.jpg",
        places: ["beirut.jpg", "byblos.jpg", "baalbek.jpg"]
    },

    "France": {
        main: "france.jpg",
        places: ["paris.jpg", "nice.jpg", "lyon.jpg"]
    },

    "Monaco": {
        main: "monaco.jpg",
        places: ["monte-carlo.jpg", "princes-palace.jpg", "larvotto-beach.jpg"]
    },

    "Italy": {
        main: "italy.jpg",
        places: ["rome.jpg", "florence.jpg", "venice.jpg"]
    },

    "Spain": {
        main: "spain.jpg",
        places: ["barcelona.jpg", "madrid.jpg", "seville.jpg"]
    },

    "Greece": {
        main: "greece.jpg",
        places: ["santorini.jpg", "athens.jpg", "mykonos.jpg"]
    },

    "Switzerland": {
        main: "switzerland.jpg",
        places: ["zermatt.jpg", "lucerne.jpg", "interlaken.jpg"]
    },

    "United Kingdom": {
        main: "uk.jpg",
        places: ["london.jpg", "edinburgh.jpg", "stonehenge.jpg"]
    },

    "Netherlands": {
        main: "netherlands.jpg",
        places: ["amsterdam.jpg", "keukenhof.jpg", "rotterdam.jpg"]
    },

    "Portugal": {
        main: "portugal.jpg",
        places: ["lisbon.jpg", "porto.jpg", "algarve.jpg"]
    },

    "Croatia": {
        main: "croatia.jpg",
        places: ["dubrovnik.jpg", "split.jpg", "plitvice-lakes.jpg"]
    },

    "Austria": {
        main: "austria.jpg",
        places: ["vienna.jpg", "salzburg.jpg", "hallstatt.jpg"]
    },

    "Czech Republic": {
        main: "czech-republic.jpg",
        places: ["prague.jpg", "cesky-krumlov.jpg", "karlovy-vary.jpg"]
    },

    "Iceland": {
        main: "iceland.jpg",
        places: ["reykjavik.jpg", "blue-lagoon.jpg", "skogafoss.jpg"]
    },

    "Germany": {
        main: "germany.jpg",
        places: ["berlin.jpg", "munich.jpg", "neuschwanstein.jpg"]
    },

    "Sweden": {
        main: "sweden.jpg",
        places: ["stockholm.jpg", "gothenburg.jpg", "abisko.jpg"]
    },

    "Japan": {
        main: "japan.jpg",
        places: ["tokyo.jpg", "kyoto.jpg", "mount-fuji.jpg"]
    },

    "Indonesia": {
        main: "indonesia.jpg",
        places: ["bali.jpg", "jakarta.jpg", "komodo.jpg"]
    },

    "Maldives": {
        main: "maldives.jpg",
        places: ["male.jpg", "maafushi.jpg", "baa-atoll.jpg"]
    },

    "United Arab Emirates": {
        main: "uae.jpg",
        places: ["dubai.jpg", "abu-dhabi.jpg", "sharjah.jpg"]
    },

    "Turkey": {
        main: "turkey.jpg",
        places: ["istanbul.jpg", "cappadocia.jpg", "antalya.jpg"]
    },

    "South Korea": {
        main: "south-korea.jpg",
        places: ["seoul.jpg", "busan.jpg", "jeju-island.jpg"]
    },

    "Thailand": {
        main: "thailand.jpg",
        places: ["bangkok.jpg", "phuket.jpg", "chiang-mai.jpg"]
    },

    "Singapore": {
        main: "singapore.jpg",
        places: ["marina-bay.jpg", "gardens-by-the-bay.jpg", "sentosa.jpg"]
    },

    "Vietnam": {
        main: "vietnam.jpg",
        places: ["hanoi.jpg", "ha-long-bay.jpg", "hoi-an.jpg"]
    },

    "United States": {
        main: "usa.jpg",
        places: ["new-york.jpg", "los-angeles.jpg", "grand-canyon.jpg"]
    },

    "Brazil": {
        main: "brazil.jpg",
        places: ["rio-de-janeiro.jpg", "sao-paulo.jpg", "iguazu-falls.jpg"]
    },

    "Mexico": {
        main: "mexico.jpg",
        places: ["mexico-city.jpg", "cancun.jpg", "chichen-itza.jpg"]
    },

    "Canada": {
        main: "canada.jpg",
        places: ["toronto.jpg", "vancouver.jpg", "banff.jpg"]
    },

    "Argentina": {
        main: "argentina.jpg",
        places: ["buenos-aires.jpg", "patagonia.jpg", "iguazu-falls-argentina.jpg"]
    },

    "Peru": {
        main: "peru.jpg",
        places: ["machu-picchu.jpg", "lima.jpg", "cusco.jpg"]
    },

    "Dominican Republic": {
        main: "dominican-republic.jpg",
        places: ["punta-cana.jpg", "santo-domingo.jpg", "samana.jpg"]
    },

    "Colombia": {
        main: "colombia.jpg",
        places: ["cartagena.jpg", "medellin.jpg", "tayrona.jpg"]
    },

    "Morocco": {
        main: "morocco.jpg",
        places: ["marrakech.jpg", "chefchaouen.jpg", "sahara.jpg"]
    },

    "Egypt": {
        main: "egypt.jpg",
        places: ["pyramids.jpg", "luxor.jpg", "sharm-el-sheikh.jpg"]
    },

    "South Africa": {
        main: "south-africa.jpg",
        places: ["table-mountain.jpg", "kruger.jpg", "johannesburg.jpg"]
    },

    "Tanzania": {
        main: "tanzania.jpg",
        places: ["serengeti.jpg", "kilimanjaro.jpg", "zanzibar.jpg"]
    },

    "Seychelles": {
        main: "seychelles.jpg",
        places: ["mahe.jpg", "praslin.jpg", "la-digue.jpg"]
    },

    "Australia": {
        main: "australia.jpg",
        places: ["sydney.jpg", "melbourne.jpg", "great-barrier-reef.jpg"]
    },

    "New Zealand": {
        main: "new-zealand.jpg",
        places: ["queenstown.jpg", "auckland.jpg", "milford-sound.jpg"]
    }

};


/* =========================================
   3. SEARCH FOR DESTINATIONS
   ========================================= */

function searchDestinations() {

    var searchInput = document.getElementById("search");

    if (!searchInput) return;

    var search = searchInput.value.toLowerCase();

    var destinations = document.getElementsByClassName("destination-card");
    var continents = document.getElementsByClassName("continent");

    for (var i = 0; i < destinations.length; i++) {

        var name = destinations[i].textContent.toLowerCase();

        if (name.includes(search)) {
            destinations[i].style.display = "";
        } else {
            destinations[i].style.display = "none";
        }
    }

    for (var j = 0; j < continents.length; j++) {

        var visibleCards = continents[j].querySelectorAll(".destination-card");

        var hasVisibleCard = false;

        for (var k = 0; k < visibleCards.length; k++) {

            if (visibleCards[k].style.display !== "none") {
                hasVisibleCard = true;
            }
        }

        continents[j].style.display = hasVisibleCard ? "" : "none";
    }
}


/* =========================================
   4. PLAN YOUR TRIP
   ========================================= */
var previousCountry = "";
function planTrip() {

    var destination = document.getElementById("destination").value;
    var budget = document.getElementById("budget").value;
    var style = document.getElementById("style").value;
    var days = document.getElementById("days").value;

    var recommendations = {

        Low: {
            Relaxation: ["Indonesia", "Thailand", "Vietnam", "Egypt", "Lebanon", "Morocco", "Turkey"],
            Adventure: ["Vietnam", "Peru", "Tanzania", "Nepal", "Brazil", "Colombia", "South Africa"],
            Shopping: ["Thailand", "Turkey", "Egypt", "Morocco", "Vietnam", "Malaysia"],
            Culture: ["Egypt", "Lebanon", "Morocco", "Greece", "Italy", "Mexico", "India"]
        },

        Medium: {
            Relaxation: ["Greece", "Maldives", "Croatia", "Spain", "Portugal", "Seychelles", "Indonesia"],
            Adventure: ["Tanzania", "Iceland", "New Zealand", "Canada", "Argentina", "South Africa", "Costa Rica"],
            Shopping: ["France", "Italy", "Turkey", "South Korea", "Singapore", "United Kingdom", "Japan"],
            Culture: ["Italy", "France", "Japan", "Germany", "Austria", "Lebanon", "Spain"]
        },

        Luxury: {
            Relaxation: ["Seychelles", "Maldives", "Switzerland", "Monaco", "Greece", "Australia"],
            Adventure: ["Switzerland", "New Zealand", "Iceland", "Australia", "Canada", "Tanzania"],
            Shopping: ["United Arab Emirates", "France", "Japan", "United Kingdom", "Singapore", "Monaco"],
            Culture: ["Japan", "France", "Italy", "United Kingdom", "Austria", "United States"]
        }

    };

    var country;
  var previousCountry = country;

    if (destination !== "Anywhere") {
        country = destination;
    }

    else {
        var countries = recommendations[budget][style];

       var randomIndex = Math.floor(Math.random() * countries.length);

country = countries[randomIndex];

while (country === previousCountry && countries.length > 1) {
    randomIndex = Math.floor(Math.random() * countries.length);
    country = countries[randomIndex];
}

previousCountry = country;
    }

    var photo = destinationPhotos[country].main;

document.getElementById("result").innerHTML =

    "<div class='trip-result-card'>" +

        "<img src='images/" + photo + "' alt='" + country + "'>" +

        "<h2>Your Recommended Destination</h2>" +

        "<h3>" + country + "</h3>" +

        "<p>We think " + country +
        " could be the perfect destination for your " +
        days + " adventure!</p>" +

        "<a href='destination.html?country=" +
        encodeURIComponent(country) +
        "' class='back-button'>Discover Destination</a>" +
        "<button onclick='planTrip()'>Try Another Destination</button>" + 

    "</div>";
}


/* =========================================
   5. MAKE DESTINATION CARDS CLICKABLE
   ========================================= */

function makeDestinationCardsClickable() {

    var cards = document.getElementsByClassName("destination-card");

    for (var i = 0; i < cards.length; i++) {

        var card = cards[i];

        var countryName = card.textContent.trim();

        countryName = countryName.replace(/^[^A-Za-z]+/, "").trim();

        if (countryName === "") continue;

        var link = card.querySelector("a");

        if (card.tagName === "A") {

            card.href = "destination.html?country=" +
                encodeURIComponent(countryName);

        } else if (link) {

            link.href = "destination.html?country=" +
                encodeURIComponent(countryName);

        } else {

            card.innerHTML =
                '<a href="destination.html?country=' +
                encodeURIComponent(countryName) +
                '">' + card.innerHTML + '</a>';
        }
    }
}


/* =========================================
   6. SHOW DESTINATION PAGE
   ========================================= */
function showDestination() {

    var params = new URLSearchParams(window.location.search);
    var country = params.get("country");

    // GET DESTINATION INFORMATION
    var info = destinationInfo[country];
    var photos = destinationPhotos[country];

    if (!info || !photos) return;

    // SHOW HOTELS
    showHotels(country);

    /* COUNTRY INFORMATION */

    var countryName = document.getElementById("country-name");
    var countryDescription = document.getElementById("country-description");
    var welcomeTitle = document.getElementById("welcome-title");
    var welcomeDescription = document.getElementById("welcome-description");
    var bestTime = document.getElementById("best-time");
    var continentLabel = document.getElementById("continent-label");
    var attractions = document.getElementById("attractions");
    var pageTitle = document.getElementById("page-title");
    var hero = document.getElementById("destination-hero");

    if (countryName) {
        countryName.textContent = country.toUpperCase();
    }

    if (countryDescription) {
        countryDescription.textContent = info.description;
    }

    if (welcomeTitle) {
        welcomeTitle.textContent = "Welcome to " + country;
    }

    if (welcomeDescription) {
        welcomeDescription.textContent = info.description;
    }

    if (bestTime) {
        bestTime.textContent = info.bestTime;
    }

    document.title = "EXPLORE | " + country;

    if (pageTitle) {
        pageTitle.textContent = document.title;
    }

    /* CONTINENT */

    var continent = "ASIA";

    var europe = [
        "France", "Monaco", "Italy", "Spain", "Greece",
        "Switzerland", "United Kingdom", "Netherlands",
        "Portugal", "Croatia", "Austria", "Czech Republic",
        "Iceland", "Germany", "Sweden"
    ];

    var asia = [
        "Lebanon", "Japan", "Indonesia", "Maldives",
        "United Arab Emirates", "Turkey", "South Korea",
        "Thailand", "Singapore", "Vietnam"
    ];

    var northAmerica = [
        "United States", "Canada", "Mexico", "Dominican Republic"
    ];

    var southAmerica = [
        "Brazil", "Argentina", "Peru", "Colombia"
    ];

    var africa = [
        "Morocco", "Egypt", "South Africa", "Tanzania", "Seychelles"
    ];

    var oceania = [
        "Australia", "New Zealand"
    ];

    if (europe.includes(country)) {
        continent = "EUROPE";
    } else if (asia.includes(country)) {
        continent = country === "Lebanon" ? "MIDDLE EAST" : "ASIA";
    } else if (northAmerica.includes(country)) {
        continent = "NORTH AMERICA";
    } else if (southAmerica.includes(country)) {
        continent = "SOUTH AMERICA";
    } else if (africa.includes(country)) {
        continent = "AFRICA";
    } else if (oceania.includes(country)) {
        continent = "OCEANIA";
    }

    if (continentLabel) {
        continentLabel.textContent = "DISCOVER " + continent;
    }

    /* MAIN COUNTRY PHOTO */

    if (hero) {
        hero.style.backgroundImage =
            "url('images/" + photos.main + "')";

        hero.style.backgroundSize = "cover";
        hero.style.backgroundPosition = "center";
        hero.style.backgroundRepeat = "no-repeat";
    }

    /* THREE ATTRACTION PHOTOS */

    if (attractions) {

        attractions.innerHTML = "";

        for (var i = 0; i < info.places.length; i++) {

            var place = info.places[i];
            var imageURL = "images/" + photos.places[i];

            var placeCard = document.createElement("div");
            placeCard.className = "place";

            var image = document.createElement("img");
            image.src = imageURL;
            image.alt = place[0];

            image.onerror = function () {
                console.log("Could not load image:", this.src);
            };

            var placeInfo = document.createElement("div");
            placeInfo.className = "place-info";

            var placeTitle = document.createElement("h3");
            placeTitle.textContent = place[0];

            var placeDescription = document.createElement("p");
            placeDescription.textContent = place[1];

            placeInfo.appendChild(placeTitle);
            placeInfo.appendChild(placeDescription);

            placeCard.appendChild(image);
            placeCard.appendChild(placeInfo);

            attractions.appendChild(placeCard);
        }
    }
}  
/* =========================================
   7. START THE WEBSITE
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    makeDestinationCardsClickable();

    showDestination();

});
function revealElements() {

    var elements = document.querySelectorAll(".reveal");

    for (var i = 0; i < elements.length; i++) {

        var windowHeight = window.innerHeight;
        var elementTop = elements[i].getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            elements[i].classList.add("active");
        }

    }
}

window.addEventListener("scroll", revealElements);

window.addEventListener("load", revealElements);
var quizAnswers = [];

function selectAnswer(button) {

    var box = button.closest(".quiz-box");
    var buttons = box.querySelectorAll("button");

    for (var i = 0; i < buttons.length; i++) {
        buttons[i].style.backgroundColor = "";
        buttons[i].style.color = "";
    }

    button.style.backgroundColor = "#d8b8a5";
    button.style.color = "#ffffff";

    var question = box.querySelector("h3").innerText;
    var questionNumber = parseInt(question.match(/\d+/)[0]);

    quizAnswers[questionNumber - 1] = button.innerText;

    document.getElementById("quiz-result").innerHTML = "";
}
function calculateQuiz() {

    var result = document.getElementById("quiz-result");

    // CHECK IF ALL 5 QUESTIONS ARE ANSWERED
    if (quizAnswers.length < 5 || quizAnswers.includes(undefined)) {
        result.innerHTML = "Please answer all 5 questions first!";
        return;
    }

    // DESTINATION SCORES
    var scores = {
        "Maldives": 0,
        "Switzerland": 0,
        "Italy": 0,
        "Japan": 0,
        "United Arab Emirates": 0,
        "Thailand": 0,
        "Greece": 0
    };

    // QUESTION 1: PERFECT HOLIDAY
    if (quizAnswers[0] === "Relaxing by the beach") {
        scores["Maldives"] += 3;
        scores["Thailand"] += 1;
    } else if (quizAnswers[0] === "Exploring nature") {
        scores["Switzerland"] += 3;
        scores["Thailand"] += 1;
    } else if (quizAnswers[0] === "Discovering big cities") {
        scores["Japan"] += 3;
        scores["United Arab Emirates"] += 2;
    } else {
        scores["Italy"] += 2;
        scores["Greece"] += 2;
    }

    // QUESTION 2: WEATHER
    if (quizAnswers[1] === "Sunny and hot") {
        scores["Maldives"] += 2;
        scores["Greece"] += 2;
    } else if (quizAnswers[1] === "Cool and snowy") {
        scores["Switzerland"] += 3;
        scores["Japan"] += 1;
    } else if (quizAnswers[1] === "Warm and tropical") {
        scores["Thailand"] += 3;
        scores["Maldives"] += 2;
    } else {
        scores["Italy"] += 2;
        scores["Japan"] += 1;
    }

    // QUESTION 3: WHO YOU TRAVEL WITH
    if (quizAnswers[2] === "Family") {
        scores["Switzerland"] += 2;
        scores["Greece"] += 1;
    } else if (quizAnswers[2] === "Friends") {
        scores["Thailand"] += 2;
        scores["Italy"] += 1;
    } else if (quizAnswers[2] === "Solo") {
        scores["Japan"] += 2;
        scores["Switzerland"] += 1;
    } else {
        scores["Maldives"] += 2;
        scores["Italy"] += 1;
    }

    // QUESTION 4: WHAT YOU WANT TO SEE
    if (quizAnswers[3] === "Beautiful beaches") {
        scores["Maldives"] += 3;
        scores["Greece"] += 2;
    } else if (quizAnswers[3] === "Amazing landscapes") {
        scores["Switzerland"] += 3;
        scores["Thailand"] += 1;
    } else if (quizAnswers[3] === "Shopping and entertainment") {
        scores["United Arab Emirates"] += 3;
        scores["Japan"] += 2;
    } else {
        scores["Italy"] += 3;
        scores["Japan"] += 1;
    }

    // QUESTION 5: BUDGET
    if (quizAnswers[4] === "Budget-friendly") {
        scores["Thailand"] += 3;
        scores["Greece"] += 1;
    } else if (quizAnswers[4] === "Moderate") {
        scores["Italy"] += 2;
        scores["Japan"] += 1;
    } else {
        scores["Maldives"] += 2;
        scores["United Arab Emirates"] += 2;
    }

    // FIND THE HIGHEST SCORE
    var destination = "Maldives";
    var highestScore = 0;

    for (var country in scores) {
        if (scores[country] > highestScore) {
            highestScore = scores[country];
            destination = country;
        }
    }

    // GET DESTINATION PHOTO
    var photo = "images/" + destinationPhotos[destination].main;

    // DISPLAY RESULT
    result.innerHTML = `
        <div class="trip-result-card">
            <img src="${photo}" alt="${destination}">
            <h2>Your destination is ${destination}!</h2>
            <p>We think this destination is perfect for your travel style. Start exploring and discover what makes it special!</p>
            <a href="destination.html?country=${encodeURIComponent(destination)}">
                DISCOVER DESTINATION
            </a>
        </div>
    `;
}
function showHotels(country) {
    var hotelContainer = document.getElementById("hotels");
    if (!hotelContainer) return;

    var hotels = hotelInfo[country] || [];
    hotelContainer.innerHTML = "";

    if (hotels.length === 0) {
        hotelContainer.innerHTML =
            "<p>Hotel suggestions coming soon!</p>";
        return;
    }

    for (var i = 0; i < hotels.length; i++) {
        var hotelName = hotels[i][1];

        hotelContainer.innerHTML += `
            <div class="hotel-card">
                <p>${hotels[i][0]} STAY</p>
                <h3>${hotelName}</h3>
                <p>${hotels[i][2]}</p>
                <h3>${hotels[i][3]}</h3>

                <a class="hotel-button"
                   href="https://www.google.com/search?q=${encodeURIComponent(hotelName)}"
                   target="_blank">
                   VIEW HOTEL
                </a>
            </div>
        `;
    }
}
var bucketList = [];
var bucketList = [];

function addToBucketList() {
    var destination = document.getElementById("bucket-destination").value;

    if (destination === "") {
        alert("Please choose a destination!");
        return;
    }

    if (bucketList.includes(destination)) {
        alert("This destination is already on your list!");
        return;
    }

    bucketList.push(destination);

    displayBucketList();

    document.getElementById("bucket-destination").value = "";
}
function displayBucketList() {
    var bucketItems = document.getElementById("bucket-items");
    bucketItems.innerHTML = "";

    for (var i = 0; i < bucketList.length; i++) {
        var destination = bucketList[i];

        bucketItems.innerHTML += `
            <div class="bucket-card">
                <label>
                    <input type="checkbox"
                        onchange="checkDestination('${destination}', this)"
                    >
                    <h3>${destination}</h3>
                </label>

                <button onclick="removeFromBucketList('${destination}')">
                    REMOVE
                </button>
            </div>
        `;
    }
}

function checkDestination(destination, checkbox) {
    var title = checkbox.parentElement.querySelector("h3");

    if (checkbox.checked) {
        title.style.textDecoration = "line-through";
        title.style.opacity = "0.5";
    } else {
        title.style.textDecoration = "none";
        title.style.opacity = "1";
    }
}

    
function removeFromBucketList(destination) {
    bucketList = bucketList.filter(function(item) {
        return item !== destination;
    });

    displayBucketList();
}
