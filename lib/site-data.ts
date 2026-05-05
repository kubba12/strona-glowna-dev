export const siteUrl = "https://calantris.com";
export const contactEmail = "kontakt@calantris.pl";

export const navItems = [
  { label: "Start", href: "/" },
  { label: "Usługi", href: "/uslugi" },
  { label: "Proces", href: "/proces" },
  { label: "Pakiety", href: "/pakiety" },
  { label: "Kreator", href: "/zbuduj-strone" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Kontakt", href: "/kontakt" }
];

export const audiences = [
  "nowe firmy",
  "lokalne biznesy",
  "usługodawcy",
  "małe marki",
  "osoby, które chcą szybko wystartować online"
];

export const benefits = [
  "wszystko w jednym miejscu",
  "nowoczesny wygląd",
  "szybka i responsywna strona",
  "pomoc z domeną i hostingiem",
  "podstawowe SEO",
  "spójny wizerunek firmy",
  "bez technicznego chaosu po stronie klienta"
];

export type ServiceCategory = {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  cardDescription: string;
  seoTitle: string;
  seoDescription: string;
  heroDescription: string;
  keywords: string[];
  intro: string[];
  outcomes: string[];
  sections: Array<{
    title: string;
    body: string;
  }>;
  faq: Array<{
    question: string;
    answer: string;
  }>;
};

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "landing-page",
    title: "Stworzenie landing page",
    shortTitle: "Landing page",
    eyebrow: "Strona internetowa",
    cardDescription:
      "Projektujemy nowoczesną, responsywną stronę, która pokazuje ofertę i prowadzi klienta do kontaktu.",
    seoTitle: "Stworzenie landing page dla firmy | Calantris",
    seoDescription:
      "Calantris tworzy landing page dla firm: nowoczesne, responsywne i gotowe do publikacji strony ofertowe.",
    heroDescription:
      "Tworzymy landing page, który jasno prezentuje firmę, pokazuje najważniejsze usługi i prowadzi użytkownika do kontaktu bez chaosu.",
    keywords: [
      "stworzenie landing page",
      "landing page dla firmy",
      "strona internetowa dla firmy",
      "responsywny landing page",
      "strona ofertowa"
    ],
    intro: [
      "Landing page jest najczęściej pierwszą stroną, którą widzi potencjalny klient. Dlatego projektujemy go tak, aby od razu tłumaczył, czym zajmuje się firma, komu pomaga i dlaczego warto wysłać zapytanie.",
      "Dbamy o strukturę treści, czytelne sekcje, mocne CTA i responsywność. Strona ma działać dobrze na telefonie i komputerze, a nie tylko wyglądać atrakcyjnie na jednym ekranie."
    ],
    outcomes: [
      "czytelna prezentacja oferty",
      "responsywny układ strony",
      "sekcje prowadzące do kontaktu",
      "nowoczesny wygląd",
      "gotowość do publikacji"
    ],
    sections: [
      {
        title: "Landing page, który prowadzi użytkownika",
        body:
          "Układ strony porządkujemy tak, aby użytkownik szybko zrozumiał ofertę i wiedział, co zrobić dalej. Każda sekcja ma swoją rolę: buduje zaufanie, wyjaśnia korzyści albo kieruje do kontaktu."
      },
      {
        title: "Projekt dopasowany do firmy",
        body:
          "Nie korzystamy z przypadkowego układu. Dobieramy styl, rytm sekcji i komunikację do branży, etapu firmy oraz tego, jak klient ma postrzegać markę."
      },
      {
        title: "Gotowość do rozwoju",
        body:
          "Landing page może być pierwszym krokiem do większej strony. Projektujemy strukturę tak, aby później można było dodać portfolio, blog, dodatkowe podstrony usług albo formularze."
      }
    ],
    faq: [
      {
        question: "Czy landing page wystarczy na start?",
        answer:
          "Tak. Dla wielu firm landing page jest najlepszym pierwszym krokiem, bo pozwala szybko pokazać ofertę i zdobywać zapytania."
      },
      {
        question: "Czy strona będzie responsywna?",
        answer:
          "Tak. Projektujemy widok na telefon, tablet i komputer, ale najważniejsze decyzje podejmujemy pod realne użycie przez klientów."
      },
      {
        question: "Czy można później rozbudować stronę?",
        answer:
          "Tak. Landing page może stać się bazą dla kolejnych podstron i dalszego SEO."
      }
    ]
  },
  {
    slug: "logo-dla-firmy",
    title: "Stworzenie logo",
    shortTitle: "Logo dla firmy",
    eyebrow: "Identyfikacja wizualna",
    cardDescription:
      "Tworzymy prosty i profesjonalny znak, który pasuje do charakteru firmy i strony internetowej.",
    seoTitle: "Stworzenie logo dla firmy | Calantris",
    seoDescription:
      "Projektujemy proste i profesjonalne logo dla firm, które chcą spójnie wystartować online razem ze stroną.",
    heroDescription:
      "Tworzymy logo, które porządkuje wizerunek firmy i pasuje do strony, kolorystyki oraz pierwszych materiałów marki.",
    keywords: [
      "stworzenie logo",
      "logo dla firmy",
      "projekt logo",
      "identyfikacja wizualna",
      "logo do strony internetowej"
    ],
    intro: [
      "Logo pomaga firmie wyglądać wiarygodnie już od pierwszego kontaktu. Projektujemy znaki proste, czytelne i łatwe do użycia w internecie.",
      "Największą wartością jest spójność. Jeśli logo powstaje razem ze stroną, kolorystyka, kształty i charakter marki tworzą jedną całość."
    ],
    outcomes: [
      "czytelny znak marki",
      "spójność ze stroną",
      "wersje do użycia online",
      "kolory dopasowane do firmy",
      "profesjonalny pierwszy kontakt"
    ],
    sections: [
      {
        title: "Logo jako fundament wizerunku",
        body:
          "Na start firma nie zawsze potrzebuje rozbudowanej księgi znaku. Często potrzebuje prostego, estetycznego logo, które dobrze działa na stronie, w social media i w stopce maila."
      },
      {
        title: "Znak dopasowany do strony",
        body:
          "Projektując logo w kontekście landing page, łatwiej zachować jeden kierunek wizualny. Strona nie wygląda wtedy jak zlepek osobnych decyzji."
      },
      {
        title: "Minimalizm bez przypadkowości",
        body:
          "Stawiamy na znaki, które można łatwo zastosować, skalować i zapamiętać. Logo ma wspierać firmę, a nie komplikować komunikację."
      }
    ],
    faq: [
      {
        question: "Czy logo można zamówić razem ze stroną?",
        answer:
          "Tak. To rekomendowany wariant, bo całość od początku powstaje jako spójny system."
      },
      {
        question: "Czy logo sprawdzi się w małym rozmiarze?",
        answer:
          "Projektujemy z myślą o użyciu online, więc zwracamy uwagę na czytelność w małych formatach."
      },
      {
        question: "Czy logo może być minimalistyczne?",
        answer:
          "Tak. Minimalizm często najlepiej pasuje do nowoczesnej strony firmowej."
      }
    ]
  },
  {
    slug: "hosting-i-publikacja",
    title: "Rejestracja domeny + hosting",
    shortTitle: "Domena i hosting",
    eyebrow: "Uruchomienie online",
    cardDescription:
      "Pomagamy z domeną, hostingiem i publikacją strony, żeby firma mogła stabilnie działać online.",
    seoTitle: "Rejestracja domeny i hosting strony | Calantris",
    seoDescription:
      "Pomagamy firmom z rejestracją domeny, hostingiem, konfiguracją i publikacją strony internetowej.",
    heroDescription:
      "Zajmujemy się technicznym startem strony: domeną, hostingiem, konfiguracją i publikacją, żeby właściciel firmy nie musiał składać tego samodzielnie.",
    keywords: [
      "rejestracja domeny",
      "hosting strony firmowej",
      "publikacja strony",
      "pomoc z domeną",
      "uruchomienie strony online"
    ],
    intro: [
      "Gotowa strona musi jeszcze trafić do internetu. Pomagamy przejść przez wybór domeny, hosting, podpięcie adresu i podstawową konfigurację.",
      "Celem jest prosty start bez technicznego chaosu. Firma otrzymuje stronę, którą można realnie pokazać klientom i wykorzystać w komunikacji."
    ],
    outcomes: [
      "pomoc z domeną",
      "konfiguracja hostingu",
      "publikacja online",
      "kontrola działania",
      "mniej technicznych decyzji"
    ],
    sections: [
      {
        title: "Domena, która pasuje do firmy",
        body:
          "Pomagamy uporządkować wybór domeny i kierunek adresu. Dobra domena powinna być prosta do zapamiętania i naturalna dla marki."
      },
      {
        title: "Hosting dobrany do potrzeb",
        body:
          "Nie każda firma potrzebuje skomplikowanej infrastruktury. Dobieramy rozwiązanie adekwatne do skali strony i planów rozwoju."
      },
      {
        title: "Publikacja i kontrola",
        body:
          "Po wdrożeniu sprawdzamy działanie strony, linków i widoków. Dzięki temu projekt kończy się realnym startem online."
      }
    ],
    faq: [
      {
        question: "Czy muszę mieć domenę przed startem?",
        answer:
          "Nie. Możemy pomóc w wyborze i rejestracji domeny."
      },
      {
        question: "Czy Calantris publikuje stronę?",
        answer:
          "Tak. Możemy pomóc w publikacji strony i podstawowej konfiguracji hostingu."
      },
      {
        question: "Czy hosting jest częścią każdego pakietu?",
        answer:
          "Hosting jest częścią pakietów Business i Pro, a w pakiecie Start może zostać ustalony osobno."
      }
    ]
  },
  {
    slug: "podstawowe-seo",
    title: "Pozycjonowanie w przeglądarce SEO",
    shortTitle: "SEO",
    eyebrow: "Widoczność w Google",
    cardDescription:
      "Przygotowujemy stronę tak, aby była czytelna dla Google i dobrze opisywała usługi firmy.",
    seoTitle: "Pozycjonowanie SEO strony firmowej | Calantris",
    seoDescription:
      "Calantris przygotowuje podstawy SEO dla stron firmowych: nagłówki, meta dane, strukturę treści i opisy usług.",
    heroDescription:
      "Porządkujemy podstawy SEO, żeby strona była zrozumiała dla użytkowników i wyszukiwarek od pierwszego dnia publikacji.",
    keywords: [
      "pozycjonowanie SEO",
      "SEO dla strony firmowej",
      "podstawowe SEO",
      "optymalizacja landing page",
      "widoczność w Google"
    ],
    intro: [
      "SEO zaczyna się od jasnej strony. Jeśli treść dobrze tłumaczy ofertę, Google i użytkownicy łatwiej rozumieją, czym zajmuje się firma.",
      "W Calantris przygotowujemy fundament: tytuły stron, opisy, logiczne nagłówki, treści usługowe i strukturę, którą można później rozwijać."
    ],
    outcomes: [
      "meta title i description",
      "struktura H1/H2/H3",
      "teksty opisujące usługi",
      "czytelność dla Google",
      "baza pod dalsze SEO"
    ],
    sections: [
      {
        title: "SEO bez sztucznego upychania fraz",
        body:
          "Treści mają brzmieć naturalnie i jednocześnie pomagać wyszukiwarce zrozumieć temat strony. To fundament pod dalsze pozycjonowanie."
      },
      {
        title: "Struktura, która porządkuje stronę",
        body:
          "Dbamy o tytuły, nagłówki i logiczny układ sekcji. Dzięki temu strona jest czytelna dla użytkowników i technicznie lepiej przygotowana."
      },
      {
        title: "Dobry start do dalszego rozwoju",
        body:
          "Podstawowe SEO nie zastępuje długofalowej strategii, ale daje stronie solidną bazę do rozbudowy o kolejne treści i podstrony."
      }
    ],
    faq: [
      {
        question: "Czy SEO jest w pakiecie Start?",
        answer:
          "W pakiecie Start skupiamy się na stronie i logo. Dostosowanie pod SEO pojawia się w Business, a pełniejszy zakres SEO w Pro."
      },
      {
        question: "Czy dodajecie meta title i description?",
        answer:
          "Tak. Przygotowujemy podstawowe meta dane i strukturę nagłówków."
      },
      {
        question: "Czy SEO obejmuje pisanie treści?",
        answer:
          "Pomagamy uporządkować treści tak, aby naturalnie opisywały ofertę i wspierały widoczność strony."
      }
    ]
  }
];

export const packages = [
  {
    name: "Start",
    description: "Stworzenie landing page + stworzenie logo",
    bestFor: "dla firm, które chcą szybko wystartować z profesjonalną stroną i znakiem",
    features: ["Stworzenie landing page", "Stworzenie logo"],
    recommended: false
  },
  {
    name: "Business",
    description:
      "Landing page, logo, domena + hosting oraz dostosowanie pod SEO",
    bestFor: "dla firm, które chcą mieć spójny start online bez technicznego chaosu",
    features: [
      "Stworzenie landing page",
      "Stworzenie logo",
      "Rejestracja domeny + hosting",
      "Dostosowanie pod SEO"
    ],
    recommended: true
  },
  {
    name: "Pro",
    description: "Landing page, logo, domena + hosting i pozycjonowanie SEO",
    bestFor: "dla firm, które chcą pełnego startu i mocniejszej bazy pod widoczność",
    features: [
      "Stworzenie landing page",
      "Stworzenie logo",
      "Rejestracja domeny + hosting",
      "Pozycjonowanie w przeglądarce SEO"
    ],
    recommended: false
  }
];

export const packageComparisonRows = [
  {
    label: "Stworzenie landing page",
    description: "Projekt i wdrożenie responsywnej strony ofertowej.",
    availability: { Start: true, Business: true, Pro: true }
  },
  {
    label: "Stworzenie logo",
    description: "Prosty, profesjonalny znak dopasowany do strony.",
    availability: { Start: true, Business: true, Pro: true }
  },
  {
    label: "Rejestracja domeny + hosting",
    description: "Pomoc z domeną, hostingiem i publikacją online.",
    availability: { Start: false, Business: true, Pro: true }
  },
  {
    label: "Dostosowanie pod SEO",
    description: "Podstawowe nagłówki, meta dane i struktura treści.",
    availability: { Start: false, Business: true, Pro: true }
  },
  {
    label: "Pozycjonowanie w przeglądarce SEO",
    description: "Mocniejsza baza pod widoczność i dalszy rozwój treści.",
    availability: { Start: false, Business: false, Pro: true }
  }
];

export const processDetails = [
  {
    number: "01",
    title: "Poznajemy Twoją firmę",
    summary: "Zbieramy informacje o ofercie, klientach i celu strony.",
    details:
      "Najpierw porządkujemy najważniejsze informacje: czym zajmuje się firma, kto ma wejść na stronę i co użytkownik powinien zrobić po jej obejrzeniu. Dzięki temu projekt nie zaczyna się od przypadkowego układu, tylko od konkretnej decyzji biznesowej.",
    imageLabel: "Brief i kierunek"
  },
  {
    number: "02",
    title: "Układamy strukturę strony",
    summary: "Wybieramy sekcje, kolejność informacji i główne CTA.",
    details:
      "Tworzymy prostą ścieżkę dla użytkownika. Ustalamy, gdzie pojawi się oferta, jak pokazać zaufanie, kiedy zaprosić do kontaktu i które informacje powinny być widoczne bez szukania.",
    imageLabel: "Mapa sekcji"
  },
  {
    number: "03",
    title: "Projektujemy wygląd",
    summary: "Dobieramy styl, kolory, typografię i elementy marki.",
    details:
      "Projekt ma wyglądać nowocześnie, ale też pasować do charakteru firmy. Jeśli potrzebne jest logo, dopasowujemy je do strony, aby całość od początku była spójna.",
    imageLabel: "UI i marka"
  },
  {
    number: "04",
    title: "Tworzymy stronę",
    summary: "Wdrażamy responsywny landing page gotowy do użycia.",
    details:
      "Budujemy stronę w komponentowej strukturze, dbając o responsywność i płynne działanie. Użytkownik ma widzieć dopracowany efekt zarówno na telefonie, jak i na komputerze.",
    imageLabel: "Kod i preview"
  },
  {
    number: "05",
    title: "Konfigurujemy start online",
    summary: "Pomagamy z domeną, hostingiem, publikacją i podstawowym SEO.",
    details:
      "Na tym etapie strona przechodzi z projektu do działania online. Porządkujemy hosting, domenę, podstawowe meta dane i strukturę, żeby firma mogła pokazać stronę klientom.",
    imageLabel: "Domena i SEO"
  },
  {
    number: "06",
    title: "Publikujemy i sprawdzamy",
    summary: "Finalnie kontrolujemy stronę i oddajemy gotowy link.",
    details:
      "Po publikacji sprawdzamy linki, widoki, responsywność i najważniejsze elementy kontaktu. Strona jest gotowa do użycia w social media, wizytówce Google, reklamach i rozmowach sprzedażowych.",
    imageLabel: "Strona online"
  }
];

export const miniBuilderSections = [
  { id: "nav", label: "Nawigacja" },
  { id: "content", label: "Treść" },
  { id: "contact", label: "Kontakt" },
  { id: "faq", label: "FAQ" },
  { id: "footer", label: "Stopka" }
] as const;

export const builderSections = [
  "Hero",
  "Nawigacja",
  "Oferta usług",
  "Bloki treści",
  "Kontakt",
  "FAQ",
  "Portfolio",
  "Stopka"
];

export const builderGoals = [
  "zdobywanie zapytań",
  "profesjonalny wizerunek",
  "szybki start online",
  "prezentacja usług",
  "widoczność w Google"
];

export const builderStyles = [
  "premium i minimalistyczny",
  "technologiczny i nowoczesny",
  "lokalny i zaufany",
  "elegancki i spokojny"
];

export const portfolioItems = [
  {
    title: "Northcut",
    slug: "northcut",
    href: "https://demo1-northcut.calantris.com",
    image: "/portfolio/northcut.png",
    category: "Demo landing page",
    description:
      "Nowoczesny landing page dla marki usługowej, zaprojektowany z mocnym pierwszym ekranem, czytelną prezentacją oferty i rytmem sekcji prowadzącym użytkownika do kontaktu.",
    tags: ["Landing page", "Responsywność", "Premium UI"]
  }
];
