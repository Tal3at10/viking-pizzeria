// Auto-generated restaurant configuration & menu catalog
window.SITE_CONFIG = {
  "slug": "viking-pizzeria",
  "brandName": "Viking Pizzeria & Kebab",
  "brandShort": "Viking Pizzeria",
  "city": "Sandviken",
  "address": "Storgatan 22",
  "zipCity": "811 34 Sandviken",
  "phone": "026-25 55 22",
  "swish": "123 456 78 90",
  "instagram": "",
  "defaultImg": "../assets/images/hero.jpg",
  "cookingVerb": "Tillagas",
  "weekData": [
    {
      "day": "Mån",
      "rev": 8200,
      "ord": 32
    },
    {
      "day": "Tis",
      "rev": 9100,
      "ord": 36
    },
    {
      "day": "Ons",
      "rev": 9900,
      "ord": 39
    },
    {
      "day": "Tor",
      "rev": 11600,
      "ord": 45
    },
    {
      "day": "Fre",
      "rev": 19500,
      "ord": 74
    },
    {
      "day": "Lör",
      "rev": 21200,
      "ord": 81
    },
    {
      "day": "Sön",
      "rev": 15800,
      "ord": 62
    }
  ],
  "baseBestSellers": [
    {
      "name": "Kebabpizza",
      "cat": "Pizzor",
      "img": "assets/images/pizza-kebab.jpg",
      "sold": 148,
      "rev": 20572
    },
    {
      "name": "Sandvik Special",
      "cat": "Pizzor",
      "img": "assets/images/pizza-gourmet.jpg",
      "sold": 112,
      "rev": 15568
    },
    {
      "name": "Gyros rulle",
      "cat": "Kebab & Gyros",
      "img": "assets/images/gyrosrulle.jpg",
      "sold": 105,
      "rev": 15750
    },
    {
      "name": "Viking 200g högrev",
      "cat": "Burgare",
      "img": "assets/images/burger-meal.jpg",
      "sold": 76,
      "rev": 12844
    },
    {
      "name": "Italiensk oxfilé pasta",
      "cat": "Pasta",
      "img": "assets/images/pasta-oxfile.jpg",
      "sold": 69,
      "rev": 9591
    }
  ],
  "heatmap": [
    {
      "hour": "11:00–13:30",
      "label": "Lunch",
      "orders": 29,
      "pct": 45
    },
    {
      "hour": "16:30–18:00",
      "label": "Tidig kväll",
      "orders": 42,
      "pct": 66
    },
    {
      "hour": "18:00–20:30",
      "label": "Kvällsrush",
      "orders": 64,
      "pct": 100
    }
  ],
  "defaultSettings": {
    "name": "Viking Pizzeria & Kebab",
    "address": "Storgatan 22",
    "zipCity": "811 34 Sandviken",
    "phone": "026-25 55 22",
    "swish": "123 456 78 90",
    "instagram": "",
    "waitTime": "15–20 min",
    "orderType": "Avhämtning · Storgatan 22",
    "acceptOrders": true,
    "staffPin": "1234",
    "introMsg": "Tack för din beställning hos Viking Pizzeria & Kebab! Vi bekräftar din beställning inom kort.",
    "outroMsg": "Välkommen till Storgatan 22, Sandviken. Swish: 123 456 78 90"
  },
  "defaultOrders": [
    {
      "id": "#1024",
      "customer": "Niklas Andersson",
      "phone": "070-214 66 80",
      "tid": "18:08",
      "pickupTime": "18:25",
      "kanal": "Swish",
      "paymentStatus": "verified",
      "total": 294,
      "status": "cooking",
      "elapsedSec": 250,
      "note": "",
      "items": [
        {
          "qty": 1,
          "name": "Sandvik Special",
          "price": 139,
          "mods": [
            "Normal storlek"
          ]
        },
        {
          "qty": 1,
          "name": "Kebabtallrik",
          "price": 155,
          "mods": [
            "Blandad sås (mild + stark)"
          ]
        }
      ]
    },
    {
      "id": "#1023",
      "customer": "Frida Lind",
      "phone": "073-819 04 51",
      "tid": "18:14",
      "pickupTime": "Snarast",
      "kanal": "Swish",
      "paymentStatus": "unverified",
      "total": 308,
      "status": "new",
      "elapsedSec": 45,
      "note": "",
      "items": [
        {
          "qty": 1,
          "name": "Viking 200g högrev",
          "price": 169,
          "mods": []
        },
        {
          "qty": 1,
          "name": "Italiensk oxfilé pasta",
          "price": 139,
          "mods": []
        }
      ]
    }
  ],
  "defaultHours": [
    {
      "day": "Måndag–Torsdag",
      "time": "11:00–21:00",
      "note": ""
    },
    {
      "day": "Fredag",
      "time": "11:00–22:00",
      "note": ""
    },
    {
      "day": "Lördag",
      "time": "12:00–22:00",
      "note": ""
    },
    {
      "day": "Söndag",
      "time": "12:00–21:00",
      "note": ""
    }
  ],
  "defaultCatering": [
    {
      "title": "Sandvikens IF Ungdom — Pizza efter cup",
      "meta": "22 dec · 32 personer · Sandviken",
      "phone": "070-445 81 10",
      "status": "new"
    }
  ]
};

const MENU = [
  {
    "id": "pizzor",
    "label": "Pizzor & Sandviken-Favoriter",
    "desc": "Bl.a. Sandvik Special, Blå Gul, Viking Kebab & Familjemeny – nygräddade på Storgatan 22.",
    "optGroup": "viking_pizza",
    "items": [
      {
        "id": "vk-familjemeny",
        "name": "Familjemeny",
        "price": 499,
        "desc": "Valfria 3 st pizzor och kebabrätter eller blanda med 3 valfria drycker. 3 pizzasallader ingår",
        "img": "assets/images/pizza-kebab.jpg"
      },
      {
        "id": "vk-margherita",
        "name": "Margherita",
        "price": 139,
        "desc": "Tomatsås och ost.",
        "img": "assets/images/pizza-margherita.jpg"
      },
      {
        "id": "vk-bussola",
        "name": "Bussola",
        "price": 139,
        "desc": "Tomatsås, ost, skinka och räkor.",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "vk-funghi",
        "name": "Funghi",
        "price": 139,
        "desc": "Tomatsås, ost och champinjoner.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "vk-vesuvio",
        "name": "Vesuvio",
        "price": 135,
        "desc": "Tomatsås, ost och skinka.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "vk-capricciosa",
        "name": "Capricciosa",
        "price": 139,
        "desc": "Tomatsås, ost, skinka och champinjoner.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "vk-opera",
        "name": "Opera",
        "price": 139,
        "desc": "Tomatsås, ost, skinka och tonfisk.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "vk-hawaii",
        "name": "Hawaii",
        "price": 139,
        "desc": "Tomatsås, ost, skinka och ananas.",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "vk-marinara",
        "name": "Marinara",
        "price": 139,
        "desc": "Tomatsås, ost, musslor och räkor.",
        "img": "assets/images/pizza-margherita.jpg"
      },
      {
        "id": "vk-tonno",
        "name": "Tonno",
        "price": 149,
        "desc": "Tomatsås, ost, tonfisk och lök.",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "vk-amigo",
        "name": "Amigo",
        "price": 139,
        "desc": "Tomatsås, ost, svamp och räkor.",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "vk-calzone-inbakad",
        "name": "Calzone (Inbakad)",
        "price": 139,
        "desc": "Tomatsås, ost och skinka.",
        "img": "assets/images/calzone.jpg"
      },
      {
        "id": "vk-gorgonzola",
        "name": "Gorgonzola",
        "price": 139,
        "desc": "Tomatsås, ost, gorgonzola och skinka.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "vk-salami",
        "name": "Salami",
        "price": 139,
        "desc": "Tomatsås, ost, salami, paprika och lök.",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "vk-la-mafia",
        "name": "La Mafia",
        "price": 139,
        "desc": "Tomatsås, ost, bacon, ägg och lök.",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "vk-bolognese",
        "name": "Bolognese",
        "price": 139,
        "desc": "Tomatsås, ost och köttfärs.",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "vk-afrikana",
        "name": "Afrikana",
        "price": 139,
        "desc": "Tomatsås, ost, ananas och banan.",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "vk-alcapone",
        "name": "Alcapone",
        "price": 139,
        "desc": "Tomatsås, ost, skinka och salami.",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "vk-balanzone",
        "name": "Balanzone",
        "price": 139,
        "desc": "Tomatsås, ost, bacon, paprika och lök.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "vk-amore",
        "name": "Amore",
        "price": 145,
        "desc": "Tomatsås, ost, skinka, räkor, lök, banan och curry.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "vk-napoli",
        "name": "Napoli",
        "price": 145,
        "desc": "Tomatsås, ost, skinka, räkor och ananas.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "vk-gudfadern",
        "name": "Gudfadern",
        "price": 130,
        "desc": "Tomatsås, ost, skinka, räkor och champinjoner.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "vk-vegetarisk",
        "name": "Vegetarisk",
        "price": 145,
        "desc": "Tomatsås, ost, svamp, oliver, paprika, lök, ananas och kronärtskocka.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "vk-disco",
        "name": "Disco",
        "price": 145,
        "desc": "Tomatsås, ost, skinka, räkor och köttfärssås.",
        "img": "assets/images/pizza-gourmet.jpg"
      },
      {
        "id": "vk-primavera",
        "name": "Primavera",
        "price": 130,
        "desc": "Tomatsås, ost, skinka, champinjoner, lök, bacon och ägg.",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "vk-tacopizza-inbakad",
        "name": "Tacopizza (Inbakad)",
        "price": 145,
        "desc": "Tomatsås, ost, tacofärs, tacosås, lök, isbergssallad och feferoni.",
        "img": "assets/images/calzone.jpg"
      },
      {
        "id": "vk-havets-special",
        "name": "Havets Special",
        "price": 145,
        "desc": "Tomatsås, ost, räkor, musslor och tonfisk.",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "vk-azteka",
        "name": "Azteka",
        "price": 145,
        "desc": "Tomatsås, ost, tacofärs, färska tomater, grön chili och tacosås.",
        "img": "assets/images/pizza-mex.jpg"
      },
      {
        "id": "vk-mexicana",
        "name": "Mexicana",
        "price": 149,
        "desc": "Tomatsås, ost, tacofärs, tacosalsa, jalapenos och majs.",
        "img": "assets/images/pizza-mex.jpg"
      },
      {
        "id": "vk-pepperoni",
        "name": "Pepperoni",
        "price": 149,
        "desc": "Tomatsås, ost, pepperonikorv, paprika, lök och soltorkade tomater.",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "vk-banana",
        "name": "Banana",
        "price": 149,
        "desc": "Tomatsås, ost, skinka, banan, ananas och curry.",
        "img": "assets/images/pizza-slice.jpg"
      },
      {
        "id": "vk-kalle",
        "name": "Kalle",
        "price": 130,
        "desc": "Tomatsås, ost, skinka, köttfärssås, lök och paprika.",
        "img": "assets/images/pizza-artisan.jpg"
      },
      {
        "id": "vk-calzone-special",
        "name": "Calzone (Special)",
        "price": 135,
        "desc": "Tomatsås, ost, skinka och räkor. (Inbakad)",
        "img": "assets/images/calzone.jpg"
      },
      {
        "id": "vk-bla-hawaii",
        "name": "Blå Hawaii",
        "price": 135,
        "desc": "Tomatsås, ost, skinka, räkor, ananas, salami och gorgonzolaost.",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "vk-elmaco",
        "name": "Elmaco",
        "price": 135,
        "desc": "Tomatsås, ost, skinka, köttfärssås, tacosås, tacokrydda, jalapenos och grön chili.",
        "img": "assets/images/pizza-mex.jpg"
      },
      {
        "id": "vk-favoriten",
        "name": "Favoriten",
        "price": 135,
        "desc": "Tomatsås, ost, skinka, bacon, lök, räkor, köttfärssås och champinjoner.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "vk-rusticana",
        "name": "Rusticana",
        "price": 135,
        "desc": "Tomatsås, ost, skinka, fetaost, färska tomater, pepperonikorv, oliver och soltorkade tomater.",
        "img": "assets/images/pizza-diavola.jpg"
      },
      {
        "id": "vk-quattro-stagioni",
        "name": "Quattro Stagioni",
        "price": 135,
        "desc": "Tomatsås, ost, champinjoner, räkor, musslor, oliver och kronärtskocka.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "vk-dubbel-calzone-inbakad",
        "name": "Dubbel Calzone (Inbakad)",
        "price": 135,
        "desc": "Tomatsås, ost, skinka, räkor och champinjoner.",
        "img": "assets/images/calzone.jpg"
      },
      {
        "id": "vk-indiana",
        "name": "Indiana",
        "price": 135,
        "desc": "Tomatsås, ost, kyckling, skinka, räkor och champinjoner.",
        "img": "assets/images/pizza-classic.jpg"
      },
      {
        "id": "vk-kycklingpizza",
        "name": "Kycklingpizza",
        "price": 155,
        "desc": "Tomatsås, ost, ananas, banan, curry och kyckling.",
        "img": "assets/images/pizza-mozz.jpg"
      },
      {
        "id": "vk-bombay",
        "name": "Bombay",
        "price": 135,
        "desc": "Tomatsås, ost, kyckling, banan, jordnötter och curry.",
        "img": "assets/images/pizza-artisan.jpg"
      }
    ]
  },
  {
    "id": "kebab",
    "label": "Kebab, Gyros & Rullar",
    "desc": "Kebab med bröd, rulle, tallrik, Skrovmål & Gyros.",
    "optGroup": "kebab",
    "items": [
      {
        "id": "vk-gyros-rulle",
        "name": "Gyros rulle",
        "price": 150,
        "desc": "Gyrosrulle i tunnbröd, sallad,lök,tomat,fefferoni , sås",
        "img": "assets/images/gyrosrulle.jpg"
      },
      {
        "id": "vk-kebab-med-brod",
        "name": "Kebab med Bröd",
        "price": 135,
        "desc": "Kebab med bröd. Serveras med isbergssallad, tomat, lök, feferoni och valfri kebabsås.",
        "img": "assets/images/kebab-brod.jpg"
      },
      {
        "id": "vk-kebabrulle",
        "name": "Kebabrulle",
        "price": 149,
        "desc": "Kebab med bröd. Serveras med isbergssallad, tomat, lök, feferoni och valfri kebabsås.",
        "img": "assets/images/kebabrulle.jpg"
      },
      {
        "id": "vk-kebabtallrik",
        "name": "Kebabtallrik",
        "price": 155,
        "desc": "Kebab med pommes frites. Serveras med isbergssallad, tomat, lök, feferoni och valfri kebabsås.",
        "img": "assets/images/kebabtallrik.jpg"
      },
      {
        "id": "vk-kebab-med-mos",
        "name": "Kebab med Mos",
        "price": 149,
        "desc": "Kebab med mos. Serveras med isbergssallad, tomat, lök, feferoni och valfri kebabsås.",
        "img": "assets/images/kebabtallrik.jpg"
      },
      {
        "id": "vk-kebab-skrovmal",
        "name": "Kebab Skrovmål",
        "price": 155,
        "desc": "Kebab med bröd och pommes frites. Serveras med isbergssallad, tomat, lök, feferoni, valfri kebabsås och dryck.",
        "img": "assets/images/kebabtallrik.jpg"
      },
      {
        "id": "vk-superkebabrulle",
        "name": "Superkebabrulle",
        "price": 155,
        "desc": "Superkebabrulle. Serveras med isbergssallad, tomat, lök, feferoni, pommes frites och valfri kebabsås.",
        "img": "assets/images/kebabrulle.jpg"
      },
      {
        "id": "vk-mixtallrik",
        "name": "Mixtallrik",
        "price": 165,
        "desc": "Kebab och kyckling med pommes frites. Serveras med isbergssallad, tomat, lök, feferoni och valfri kebabsås.",
        "img": "assets/images/kebabtallrik.jpg"
      },
      {
        "id": "vk-gyrostallrik",
        "name": "Gyrostallrik",
        "price": 149,
        "desc": "Med blandade grönsaker",
        "img": "assets/images/gyrosrulle.jpg"
      },
      {
        "id": "vk-gyros-med-brod",
        "name": "Gyros med bröd",
        "price": 135,
        "desc": "Gyros, isbergssallad, lök , tomat , feferoni ,välj mellan röd , vit eller blandat sås",
        "img": "assets/images/gyrosrulle.jpg"
      },
      {
        "id": "vk-falafelrulle",
        "name": "Falafelrulle",
        "price": 135,
        "desc": "Falafelrulle med isbergssallad, lök, tomat, fefferoni och kebabsås.",
        "img": "assets/images/falafel.jpg"
      },
      {
        "id": "vk-falafeltallrik",
        "name": "Falafeltallrik",
        "price": 139,
        "desc": "Falafel med pommes frites. Serveras med isbergssallad, lök, tomat, fefferoni och valfri kebabsås.",
        "img": "assets/images/falafel.jpg"
      },
      {
        "id": "vk-ost-skinkrulle",
        "name": "Ost- & Skinkrulle",
        "price": 135,
        "desc": "Ost, skinka, isbergssallad, färska tomater, lök och fefferoni.",
        "img": "assets/images/kebabrulle.jpg"
      }
    ]
  },
  {
    "id": "pasta-grill",
    "label": "Pasta, Schnitzel & Husman",
    "desc": "Italiensk oxfilépasta, lövbit, rödspätta, hemgjorda köttbullar & planksteksklassiker.",
    "optGroup": "pasta",
    "items": [
      {
        "id": "vk-kyckling-chilipasta",
        "name": "Kyckling chilipasta",
        "price": 139,
        "desc": "Kycklingfilébitar med lök, grädde och chili.",
        "img": "assets/images/pasta-kyckling.jpg"
      },
      {
        "id": "vk-flaskfile-pasta",
        "name": "Fläskfilé pasta",
        "price": 139,
        "desc": "Fläskfilé, pasta , lök färsk, färska champinjoner, färska paprika ,",
        "img": "assets/images/pasta-kyckling.jpg"
      },
      {
        "id": "vk-italiensk-oxfile-pasta",
        "name": "Italiensk oxfilé pasta",
        "price": 139,
        "desc": "Oxfilé, pasta , färska champinjoner, färsk lök, färska paprika ,",
        "img": "assets/images/pasta-oxfile.jpg"
      },
      {
        "id": "vk-fish-n-chips",
        "name": "Fish n Chips",
        "price": 119,
        "desc": "Med remouladsås.",
        "img": "assets/images/fish-chips.jpg"
      },
      {
        "id": "vk-kycklingfile-med-stekta-champinjoner",
        "name": "Kycklingfilé med Stekta champinjoner",
        "price": 149,
        "desc": "Med pommes eller stekt potatis",
        "img": "assets/images/schnitzel.jpg"
      },
      {
        "id": "vk-biffstek",
        "name": "Biffstek",
        "price": 155,
        "desc": "Med lök, stekt potatis och gräddsås.",
        "img": "assets/images/schnitzel.jpg"
      },
      {
        "id": "vk-flasknoisette",
        "name": "Fläsknoisette",
        "price": 149,
        "desc": "Fläsknoisette serveras med vår bearnaisesås. Du väljer antingen pommes eller stekt potatis som alternativ.",
        "img": "assets/images/schnitzel.jpg"
      },
      {
        "id": "vk-flaskfile-hawaii",
        "name": "Fläskfilé Hawaii",
        "price": 159,
        "desc": "Serveras med ananas tillsammans med vår bearnaisesås. Du väljer antingen pommes eller stekt potatis som alternativ.",
        "img": "assets/images/schnitzel.jpg"
      },
      {
        "id": "vk-file-oscar",
        "name": "Filé Oscar",
        "price": 159,
        "desc": "Serveras med räkor, sparris och vår bearnaisesås. Du väljer antingen pommes eller stekt potatis som alternativ.",
        "img": "assets/images/schnitzel.jpg"
      },
      {
        "id": "vk-grillbiff",
        "name": "Grillbiff",
        "price": 149,
        "desc": "Grillbiffen serveras med vår bearnaisesås. Du väljer antingen pommes eller stekt potatis som alternativ.",
        "img": "assets/images/schnitzel.jpg"
      },
      {
        "id": "vk-lovbit",
        "name": "Lövbit",
        "price": 149,
        "desc": "Lövbit serveras med vår bearnaisesås. Du väljer antingen pommes eller stekt potatis som alternativ.",
        "img": "assets/images/schnitzel.jpg"
      },
      {
        "id": "vk-hemmagjord-kottbullar-6-stycken",
        "name": "Hemmagjord Köttbullar-6 stycken",
        "price": 149,
        "desc": "Köttbullar med potatismos och lingonsylt.",
        "img": "assets/images/schnitzel.jpg"
      },
      {
        "id": "vk-kycklingfile",
        "name": "Kycklingfilé",
        "price": 149,
        "desc": "Kycklingfilé med bearnaisesås och tzatziki. Du väljer antingen pommes eller stekt potatis som alternativ.",
        "img": "assets/images/schnitzel.jpg"
      },
      {
        "id": "vk-rodspatta",
        "name": "Rödspätta",
        "price": 145,
        "desc": "Rödspätta med remouladsås. Du väljer antingen pommes eller stekt potatis som alternativ.",
        "img": "assets/images/fish-chips.jpg"
      },
      {
        "id": "vk-schnitzel",
        "name": "Schnitzel",
        "price": 149,
        "desc": "Schnitzel serveras med vår bearnaisesås. Du väljer antingen pommes eller stekt potatis som alternativ.",
        "img": "assets/images/schnitzel.jpg"
      },
      {
        "id": "vk-falukorv-med-agg",
        "name": "Falukorv med Ägg",
        "price": 145,
        "desc": "Bräckt falukorv med stekt potatis",
        "img": "assets/images/schnitzel.jpg"
      }
    ]
  },
  {
    "id": "burgare",
    "label": "200 g Högrevsburgare & Meals",
    "desc": "Saftiga högrevsburgare med pommes eller klassiska burgermeals.",
    "optGroup": "burger",
    "items": [
      {
        "id": "vk-big-star-90-g",
        "name": "Big Star 90 g",
        "price": 99,
        "desc": "Dressing, isbergssallad, lök och ketchup.",
        "img": "assets/images/burger-meal.jpg"
      },
      {
        "id": "vk-superstar-150-g",
        "name": "Superstar 150 g",
        "price": 110,
        "desc": "Dressing, isbergssallad, lök och ketchup.",
        "img": "assets/images/burger-meal.jpg"
      },
      {
        "id": "vk-jumbostar-200-g",
        "name": "Jumbostar 200 g",
        "price": 129,
        "desc": "Dressing, isbergssallad, lök och ketchup.",
        "img": "assets/images/burger-meal.jpg"
      },
      {
        "id": "vk-big-meal-90-g",
        "name": "Big Meal 90 g",
        "price": 135,
        "desc": "Dressing, isbergssallad, lök och ketchup.",
        "img": "assets/images/burger-meal.jpg"
      },
      {
        "id": "vk-supermeal-150-g",
        "name": "Supermeal 150 g",
        "price": 145,
        "desc": "Dressing, isbergssallad, lök och ketchup. Välj dryck 33 cl i nästa steg.",
        "img": "assets/images/burger-meal.jpg"
      },
      {
        "id": "vk-jumbomeal-200-g",
        "name": "Jumbomeal 200 g",
        "price": 159,
        "desc": "Dressing, isbergssallad, lök och ketchup. Välj dryck 33 cl i nästa steg.",
        "img": "assets/images/burger-meal.jpg"
      },
      {
        "id": "vk-viking-200g-hogrev",
        "name": "Viking 200g högrev",
        "price": 169,
        "desc": "Bacon, ost, rostad lök, dressing och sallad. Serveras med pommes frites. Välj dryck i nästa steg.",
        "img": "assets/images/burger-meal.jpg"
      },
      {
        "id": "vk-hot-200g-hogrev",
        "name": "Hot 200g högrev",
        "price": 169,
        "desc": "Bacon, chilisås, ost, rostad lök, jalapeños, dressing, sallad och pommes frites. Välj dryck i nästa steg.",
        "img": "assets/images/burger-meal.jpg"
      },
      {
        "id": "vk-special-200g-hogrev",
        "name": "Special 200g högrev",
        "price": 169,
        "desc": "Bacon, lökringar, ost, salsasås, dressing, sallad och pommes frites. Välj dryck i nästa steg.",
        "img": "assets/images/burger-meal.jpg"
      },
      {
        "id": "vk-husets-200-g-hogrev",
        "name": "Husets 200 g högrev",
        "price": 169,
        "desc": "Bacon, ägg, halloumi, chilidressing, lök, sallad och pommes frites. Välj dryck i nästa steg.",
        "img": "assets/images/burger-meal.jpg"
      },
      {
        "id": "vk-chicky-bits-6-stycken",
        "name": "Chicky bits-6 stycken",
        "price": 130,
        "desc": "Serveras med pommes frites.",
        "img": "assets/images/burger-meal.jpg"
      }
    ]
  },
  {
    "id": "sallad-dryck",
    "label": "Sallader & Dryck",
    "desc": "Matiga sallader med hembakat bröd samt kylda drycker.",
    "optGroup": "sallad",
    "items": [
      {
        "id": "vk-pastasallad",
        "name": "Pastasallad",
        "price": 150,
        "desc": "Isbergssallad, gurka, tomat ärtor och majs. Välj tillbehör i nästa steg.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "vk-grekisk-sallad",
        "name": "Grekisk Sallad",
        "price": 149,
        "desc": "Isbergssallad, gurka, tomat, ärtor, majs, fetaost, lök och oliver.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "vk-kebabsallad",
        "name": "Kebabsallad",
        "price": 155,
        "desc": "Isbergssallad, gurka, tomat, ärtor, majs, kebabkött, rödlök och fefferoni.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "vk-kycklingsallad",
        "name": "Kycklingsallad",
        "price": 149,
        "desc": "Isbergssallad, gurka, tomat, ärtor, majs, kyckling och ananas.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "vk-tonfisksallad",
        "name": "Tonfisksallad",
        "price": 149,
        "desc": "Isbergssallad, gurka, tomat, ärtor, majs, tonfisk, rödlök, feferoni, ägg, oliver och citron.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "vk-ost-och-skinksallad",
        "name": "Ost- och Skinksallad",
        "price": 149,
        "desc": "Isbergssallad, gurka, tomat, ärtor, majs, ost, skinka och ananas.",
        "img": "assets/images/sallad.jpg"
      },
      {
        "id": "vk-coca-cola-original-taste-33-cl",
        "name": "Coca-Cola Original Taste 33 cl",
        "price": 25,
        "desc": "En klassisk favorit för alla tillfällen sedan 1886.",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "vk-coca-cola-zero-33-cl",
        "name": "Coca-Cola Zero 33 cl",
        "price": 25,
        "desc": "Snygg favorit, original Cola smak, noll socker.",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "vk-fanta-orange-33-cl",
        "name": "Fanta Orange 33 cl",
        "price": 25,
        "desc": "Fantastisk apelsinsmak!",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "vk-fanta-orange-zero-33-cl",
        "name": "Fanta Orange Zero 33 cl",
        "price": 25,
        "desc": "Fantastisk apelsinsmak, utan tillsatt socker!",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "vk-fanta-exotic-33-cl",
        "name": "Fanta Exotic 33 cl",
        "price": 25,
        "desc": "Kolsyrad läskedryck med tropisk fruktsmak.",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "vk-fanta-lemon-zero-33-cl",
        "name": "Fanta Lemon Zero 33 cl",
        "price": 25,
        "desc": "Legendarisk citronsmak utan tillsatt socker!",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "vk-pepsi-max-33-cl",
        "name": "Pepsi Max 33 cl",
        "price": 25,
        "desc": "",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "vk-pepsi-33-cl",
        "name": "Pepsi 33 cl",
        "price": 25,
        "desc": "",
        "img": "assets/images/drinks-assorted.jpg"
      }
    ]
  }
];

const MODIFIER_GROUPS = {
  "viking_pizza": [
    {
      "label": "Storlek & Botten",
      "type": "radio",
      "choices": [
        {
          "label": "Normal storlek",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Familjepizza",
          "price": 160
        },
        {
          "label": "Glutenfri botten",
          "price": 25
        }
      ]
    },
    {
      "label": "Extra tillval",
      "type": "checkbox",
      "choices": [
        {
          "label": "Vitlökssås i bägare",
          "price": 15
        },
        {
          "label": "Bearnaisesås",
          "price": 15
        },
        {
          "label": "Kebabsås mild / stark",
          "price": 15
        },
        {
          "label": "Extra mozzarellaost",
          "price": 20
        },
        {
          "label": "Pizzasallad",
          "price": 20
        }
      ]
    }
  ],
  "kebab": [
    {
      "label": "Val av sås",
      "type": "radio",
      "choices": [
        {
          "label": "Mild sås",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Blandad sås (mild + stark)",
          "price": 0
        },
        {
          "label": "Vitlökssås",
          "price": 0
        },
        {
          "label": "Stark sås",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillbehör",
      "type": "checkbox",
      "choices": [
        {
          "label": "Fårost / fetaost",
          "price": 15
        },
        {
          "label": "Extra kött",
          "price": 30
        },
        {
          "label": "Peperoni & feferoni extra",
          "price": 10
        }
      ]
    }
  ],
  "pasta": [
    {
      "label": "Tillbehör & Sås",
      "type": "radio",
      "choices": [
        {
          "label": "Standard enligt beskrivning",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Pommes frites + bearnaise",
          "price": 0
        },
        {
          "label": "Stekt potatis",
          "price": 0
        }
      ]
    }
  ],
  "burger": [
    {
      "label": "Tillbehör & tillval",
      "type": "checkbox",
      "choices": [
        {
          "label": "Extra cheddarost",
          "price": 15
        },
        {
          "label": "Krispigt bacon",
          "price": 18
        },
        {
          "label": "Chilicheese (4 st)",
          "price": 35
        },
        {
          "label": "Lökringar (4 st)",
          "price": 35
        }
      ]
    }
  ],
  "sallad": [
    {
      "label": "Välj dressing (ingår)",
      "type": "radio",
      "choices": [
        {
          "label": "Vitlöksdressing",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Kebabsås mild",
          "price": 0
        },
        {
          "label": "Rhode Island",
          "price": 0
        },
        {
          "label": "Olivolja & vinäger",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillbehör",
      "type": "checkbox",
      "choices": [
        {
          "label": "Nybakat bröd (extra)",
          "price": 15
        },
        {
          "label": "Fetaost",
          "price": 15
        }
      ]
    }
  ]
};
