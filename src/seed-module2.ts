// Modul 2 – Základy kyberbezpečnosti. Generované z dokumentu „Modul 2 – obsah a otázky (návrh)“ (1. 12. 2026).
import type { SeedTopic } from './seed-data'
import type { SeedQuestion } from './seed-questions'

export const topicsModule2: SeedTopic[] = [
  {
    "module": "zaklady-kyberbezpecnosti",
    "slug": "hesla",
    "title": "Heslá a správca hesiel",
    "summary": "Ako vytvoriť heslo, ktoré sa nedá uhádnuť ani prelomiť, a prečo má mať každý účet vlastné.",
    "order": 101,
    "readingMinutes": 4,
    "content": {
      "root": {
        "type": "root",
        "format": "",
        "indent": 0,
        "version": 1,
        "direction": "ltr",
        "children": [
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Heslo je kľúč k vašej pošte, dokumentom aj systémom úradu. Útočník ho nemusí hádať – najčastejšie ho získa z úniku inej služby, kde ste použili rovnaké heslo, alebo vás oň jednoducho požiada (phishing).",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Dĺžka porazí zložitosť.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Heslo P@ssw0rd1! vyzerá zložito, ale je v každom slovníku útočníka. Heslová fráza zo 4–5 náhodných slov, napríklad modrý-bicykel-varí-polievku, je dlhšia, ľahko zapamätateľná a prakticky neprelomiteľná.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Jedno heslo = jeden účet.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Keď unikne heslo z e-shopu a rovnaké máte v práci, útočník automaticky skúša prihlásenie aj tam. Tomu sa hovorí credential stuffing a je to jeden z najčastejších spôsobov prieniku.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Správca hesiel",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " si zapamätá všetky heslá za vás, vygeneruje silné heslá a sám ich vyplní len na správnej stránke – čím vás chráni aj pred falošnými stránkami. Vy si pamätáte len jedno silné hlavné heslo.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Heslo nikomu neprezraďte.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " IT podpora vaše heslo nikdy nepotrebuje a nikdy si ho nevypýta – ani telefonicky, ani e-mailom.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          }
        ]
      }
    },
    "exampleCaption": "Porovnanie troch hesiel s odhadom, ako dlho by ich útočník lámal, a lístok s heslom nalepený na monitore.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Krátke „zložité“ heslo",
        "text": "Leto2025! spĺňa pravidlá, ale útočník ho uhádne za pár minút – ročné obdobie + rok + výkričník je známy vzor."
      },
      {
        "title": "Rovnaké heslo všade",
        "text": "Jeden únik z ľubovoľnej služby otvorí všetky vaše účty."
      },
      {
        "title": "Osobné údaje v hesle",
        "text": "Meno dieťaťa, psa či dátum narodenia útočník nájde na sociálnych sieťach."
      },
      {
        "title": "Heslo na lístku",
        "text": "Lístok na monitore alebo pod klávesnicou uvidí každý, kto prejde okolo."
      }
    ],
    "dos": [
      {
        "text": "Používajte heslovú frázu aspoň zo 4 náhodných slov."
      },
      {
        "text": "Pre každý účet majte iné heslo – pomôže správca hesiel."
      },
      {
        "text": "Keď máte podozrenie, že heslo niekto pozná, hneď ho zmeňte a nahláste to."
      }
    ],
    "donts": [
      {
        "text": "Nepoužívajte pracovné heslo nikde inde."
      },
      {
        "text": "Neukladajte heslá na papier, do súboru „hesla.xlsx“ ani do e-mailu."
      },
      {
        "text": "Nikomu heslo nediktujte – ani kolegovi, ani „IT podpore“."
      }
    ],
    "cheatsheet": [
      {
        "text": "Dlhé > zložité."
      },
      {
        "text": "Jeden účet = jedno heslo."
      },
      {
        "text": "IT sa na heslo nikdy nepýta."
      }
    ],
    "related": [
      "mfa",
      "incident",
      "phishing"
    ]
  },
  {
    "module": "zaklady-kyberbezpecnosti",
    "slug": "mfa",
    "title": "Dvojfaktorové overenie (MFA)",
    "summary": "Druhý krok pri prihlásení zastaví útočníka aj vtedy, keď pozná vaše heslo – ak neschválite niečo, čo ste nespustili.",
    "order": 102,
    "readingMinutes": 4,
    "content": {
      "root": {
        "type": "root",
        "format": "",
        "indent": 0,
        "version": 1,
        "direction": "ltr",
        "children": [
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Dvojfaktorové (viacfaktorové) overenie – MFA – znamená, že na prihlásenie nestačí heslo. Treba ešte druhý dôkaz: potvrdenie v aplikácii v telefóne, kód z SMS alebo bezpečnostný kľúč. Aj keď útočník heslo získa, bez vášho telefónu sa neprihlási.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "MFA nie je nepriestrelné.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Útočníci sa ho naučili obchádzať cez ľudí:",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "list",
            "listType": "bullet",
            "tag": "ul",
            "start": 1,
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "listitem",
                "value": 1,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Zahltenie výzvami (MFA fatigue): útočník pozná heslo a opakovane spúšťa prihlásenie. Váš telefón zvoní výzvami, kým jednu omylom alebo z otravy neschválite.",
                    "version": 1,
                    "format": 0,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  }
                ]
              },
              {
                "type": "listitem",
                "value": 2,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "„Nadiktujte mi kód“: volá „banka“ alebo „IT podpora“ a pýta si kód, ktorý vám práve prišiel. Kód je v skutočnosti z prihlásenia útočníka.",
                    "version": 1,
                    "format": 0,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  }
                ]
              },
              {
                "type": "listitem",
                "value": 3,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Falošná prihlasovacia stránka: podvodná stránka vypýta heslo aj kód a hneď ich použije na skutočnej stránke.",
                    "version": 1,
                    "format": 0,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  }
                ]
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Zlaté pravidlo:",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " schváľte prihlásenie len vtedy, keď sa práve teraz prihlasujete vy. Výzva, ktorú ste nečakali, znamená, že vaše heslo pozná niekto iný – zamietnite ju, zmeňte heslo a nahláste to.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          }
        ]
      }
    },
    "exampleCaption": "Obrazovka telefónu o 23:40 s tretou výzvou „Schváliť prihlásenie?“ za sebou, lokalita prihlásenia v inej krajine.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Výzva, ktorú ste nespustili",
        "text": "Neprihlasujete sa, a predsa prišla výzva – niekto pozná vaše heslo."
      },
      {
        "title": "Viac výziev za sebou",
        "text": "Opakované výzvy sú typický útok zahltením."
      },
      {
        "title": "Nezvyčajný čas",
        "text": "Prihlásenie v noci alebo cez víkend, keď nepracujete."
      },
      {
        "title": "Cudzia lokalita alebo zariadenie",
        "text": "Výzva ukazuje mesto či krajinu, kde nie ste."
      }
    ],
    "dos": [
      {
        "text": "Schvaľujte len prihlásenie, ktoré ste práve spustili vy."
      },
      {
        "text": "Pri nečakanej výzve ju zamietnite, zmeňte heslo a nahláste to."
      },
      {
        "text": "Keď si meníte telefón, presuňte si overovanie včas, nie až po strate starého."
      }
    ],
    "donts": [
      {
        "text": "Nikomu nediktujte kód z SMS ani z aplikácie."
      },
      {
        "text": "Neschvaľujte výzvu „len aby prestala zvoniť“."
      },
      {
        "text": "Nezadávajte kód na stránke, na ktorú ste prišli cez odkaz v e-maile."
      }
    ],
    "cheatsheet": [
      {
        "text": "Nečakaná výzva = niekto má vaše heslo."
      },
      {
        "text": "Kód je len pre vás, nikomu ho nediktujte."
      },
      {
        "text": "Zamietnuť, zmeniť heslo, nahlásiť."
      }
    ],
    "related": [
      "hesla",
      "phishing",
      "vishing"
    ]
  },
  {
    "module": "zaklady-kyberbezpecnosti",
    "slug": "zariadenie",
    "title": "Zariadenie a aktualizácie",
    "summary": "Zamknutá obrazovka, včasný reštart po aktualizácii a len schválený softvér – tri návyky, ktoré zastavia väčšinu útokov na počítač.",
    "order": 103,
    "readingMinutes": 4,
    "content": {
      "root": {
        "type": "root",
        "format": "",
        "indent": 0,
        "version": 1,
        "direction": "ltr",
        "children": [
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Aktualizácie opravujú diery.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Keď výrobca vydá bezpečnostnú opravu, útočníci ju rozoberú a do pár dní vedia zneužiť počítače, ktoré ju ešte nemajú. Preto reštart po aktualizácii neodkladajte o týždne – stačí ho urobiť na konci dňa.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Zamykajte obrazovku.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Kým odídete na kávu, stlačte ",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": "Win + L",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " (na Macu Ctrl + Cmd + Q). Odomknutý počítač je otvorený prístup k vašej pošte, dokumentom aj systémom – stačí pár sekúnd.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Inštalujte len schválený softvér.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Bezplatné programy, „cracknuté“ verzie či rozšírenia prehliadača môžu obsahovať škodlivý kód. Ak potrebujete program, požiadajte IT Helpdesk.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Antivírus berte vážne.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Keď ochrana (ESET) ohlási hrozbu, nezatvárajte hlásenie bez prečítania a nepokúšajte sa ju vypnúť. Ak si nie ste istí, čo hlásenie znamená, nahláste ho.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Služobné zariadenie je služobné.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Nenechávajte ho používať rodinu, nepripájajte neznáme USB kľúče a nenabíjajte telefón z neznámych USB portov.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          }
        ]
      }
    },
    "exampleCaption": "Kancelársky stôl: odomknutý počítač s otvorenou poštou, okno „Reštartovať neskôr“ odložené 14-krát, neznámy USB kľúč v počítači a otvorené hlásenie antivírusu.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Odomknutá obrazovka",
        "text": "Ktokoľvek okolo môže čítať poštu alebo poslať e-mail vaším menom."
      },
      {
        "title": "Odkladaný reštart",
        "text": "Počítač beží bez bezpečnostných opráv, ktoré už útočníci poznajú."
      },
      {
        "title": "Neznámy USB kľúč",
        "text": "Môže obsahovať škodlivý kód, ktorý sa spustí po pripojení."
      },
      {
        "title": "Ignorované hlásenie antivírusu",
        "text": "Hrozba mohla zostať v počítači a šíriť sa ďalej."
      }
    ],
    "dos": [
      {
        "text": "Pri odchode od počítača ho vždy zamknite (Win + L)."
      },
      {
        "text": "Po aktualizácii počítač reštartujte najneskôr na konci dňa."
      },
      {
        "text": "O nový program požiadajte IT Helpdesk."
      }
    ],
    "donts": [
      {
        "text": "Nevypínajte antivírus ani aktualizácie."
      },
      {
        "text": "Neinštalujte programy ani rozšírenia na vlastnú päsť."
      },
      {
        "text": "Nepripájajte nájdené ani darované USB kľúče."
      }
    ],
    "cheatsheet": [
      {
        "text": "Odchádzam = Win + L."
      },
      {
        "text": "Aktualizácia čaká = reštart dnes."
      },
      {
        "text": "Softvér len cez IT."
      }
    ],
    "related": [
      "baiting",
      "mimo-uradu",
      "incident"
    ]
  },
  {
    "module": "zaklady-kyberbezpecnosti",
    "slug": "udaje",
    "title": "Práca s údajmi a zdieľanie",
    "summary": "Kam ukladať pracovné dokumenty, ako ich bezpečne zdieľať a čo nikdy neposielať mimo úradu.",
    "order": 104,
    "readingMinutes": 5,
    "content": {
      "root": {
        "type": "root",
        "format": "",
        "indent": 0,
        "version": 1,
        "direction": "ltr",
        "children": [
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Väčšina únikov údajov nie je hackerský útok, ale omyl: zlý adresát, verejný odkaz, dokument v súkromnom e-maile. Pár návykov tomu predíde.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Ukladajte na miesta úradu.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Pracovné súbory patria na úložiská úradu (OneDrive / SharePoint / sieťový disk), nie na USB kľúč, do súkromného e-mailu ani na súkromné cloudy. Úložiská úradu sa zálohujú a prístup k nim sa dá riadiť.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Zdieľajte konkrétnym ľuďom.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Pri zdieľaní odkazom zvoľte „Konkrétni ľudia“, nie „Ktokoľvek s odkazom“. Verejný odkaz môže kolega preposlať ďalej a dokument potom vidí ktokoľvek, ku komu sa odkaz dostane.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Pozor na adresátov.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Automatické dopĺňanie adresy často ponúkne nesprávneho človeka s podobným menom. Pred odoslaním citlivých údajov skontrolujte adresu a prílohu.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Citlivé údaje posielajte chránene.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Osobné údaje (rodné čísla, zdravotné údaje, mzdy) neposielajte bežným e-mailom mimo úradu bez ochrany.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Nezabudnite na papier.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Vytlačené dokumenty nenechávajte v tlačiarni ani na stole a nepotrebné skartujte.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          }
        ]
      }
    },
    "exampleCaption": "Okno zdieľania dokumentu „Mzdy_2026.xlsx“ s nastavením „Ktokoľvek s odkazom môže upravovať“ a e-mail s doplneným nesprávnym adresátom.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Zdieľanie „Ktokoľvek s odkazom“",
        "text": "Dokument otvorí každý, ku komu sa odkaz dostane, aj mimo úradu."
      },
      {
        "title": "Právo upravovať",
        "text": "Príjemca môže dokument zmeniť alebo zmazať, hoci ho potreboval len čítať."
      },
      {
        "title": "Externý adresát s podobným menom",
        "text": "Automatické dopĺňanie ponúklo súkromnú adresu namiesto kolegu."
      },
      {
        "title": "Citlivý obsah v prílohe",
        "text": "Mzdy a osobné údaje si vyžadujú chránený prenos."
      }
    ],
    "dos": [
      {
        "text": "Ukladajte pracovné súbory len na úložiská úradu."
      },
      {
        "text": "Zdieľajte konkrétnym ľuďom a len s potrebným oprávnením."
      },
      {
        "text": "Pred odoslaním skontrolujte adresátov aj prílohu."
      }
    ],
    "donts": [
      {
        "text": "Neposielajte pracovné dokumenty na súkromný e-mail."
      },
      {
        "text": "Nevytvárajte verejné odkazy na citlivé dokumenty."
      },
      {
        "text": "Nenechávajte vytlačené dokumenty v tlačiarni."
      }
    ],
    "cheatsheet": [
      {
        "text": "Úložisko úradu, nie USB ani súkromný e-mail."
      },
      {
        "text": "Zdieľať konkrétnym ľuďom."
      },
      {
        "text": "Pred „Odoslať“ ešte raz pozrieť adresáta."
      }
    ],
    "related": [
      "ai-nastroje",
      "bec",
      "incident"
    ]
  },
  {
    "module": "zaklady-kyberbezpecnosti",
    "slug": "mimo-uradu",
    "title": "Práca mimo úradu",
    "summary": "Ako bezpečne pracovať z domu, z vlaku či z kaviarne – Wi-Fi, VPN, cudzie pohľady a stratený notebook.",
    "order": 105,
    "readingMinutes": 4,
    "content": {
      "root": {
        "type": "root",
        "format": "",
        "indent": 0,
        "version": 1,
        "direction": "ltr",
        "children": [
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Mimo úradu chýba ochrana, ktorú v budove beriete ako samozrejmosť: zabezpečená sieť, zamknuté dvere, kolegovia okolo. Treba ju nahradiť vlastnými návykmi.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Verejná Wi-Fi nie je vaša sieť.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " V kaviarni, hoteli či vo vlaku nemáte istotu, kto sieť prevádzkuje. Útočník môže vytvoriť sieť s rovnakým názvom („Kaviaren_Free“) a sledovať, kam sa pripájate. Na pracovné veci používajte VPN úradu, prípadne hotspot zo služobného telefónu.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Pozor na pohľady cez rameno.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Vo vlaku či na letisku vidí na obrazovku a do papierov aj človek vedľa vás. Citlivé dokumenty neotvárajte na verejnosti a telefonáty o pracovných veciach nevedte nahlas medzi cudzími ľuďmi.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Zariadenie nenechávajte bez dozoru.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Notebook v aute, na stole v kaviarni či v batožine v hoteli je ľahký cieľ. Stratu alebo krádež služobného zariadenia nahláste hneď – IT ho vie na diaľku zablokovať.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Doma oddeľte prácu od rodiny.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Služobný počítač nepožičiavajte deťom ani na „rýchle pozretie“ a domáci router majte s vlastným silným heslom, nie s predvoleným.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          }
        ]
      }
    },
    "exampleCaption": "Scéna vo vlaku: otvorený notebook s tabuľkou, zoznam Wi-Fi sietí s dvoma podobnými názvami a cestujúci, ktorý sa pozerá cez rameno.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Otvorená sieť bez hesla",
        "text": "Ktokoľvek v nej môže sledovať prenos alebo podvrhnúť stránky."
      },
      {
        "title": "Dve siete s podobným názvom",
        "text": "Jedna z nich môže byť falošná sieť útočníka."
      },
      {
        "title": "Citlivý dokument na verejnosti",
        "text": "Sused vidí obsah obrazovky, prípadne si ju odfotí."
      },
      {
        "title": "Nepripojená VPN",
        "text": "Pripojenie nejde cez chránený kanál úradu."
      }
    ],
    "dos": [
      {
        "text": "Mimo úradu pracujte cez VPN alebo hotspot zo služobného telefónu."
      },
      {
        "text": "Stratu alebo krádež zariadenia nahláste hneď, aj v noci či cez víkend."
      },
      {
        "text": "Na verejnosti otvárajte len to, čo pokojne môže vidieť aj sused."
      }
    ],
    "donts": [
      {
        "text": "Nepripájajte sa na neznáme otvorené Wi-Fi siete bez VPN."
      },
      {
        "text": "Nenechávajte notebook v aute ani bez dozoru."
      },
      {
        "text": "Nepožičiavajte služobné zariadenie rodine."
      }
    ],
    "cheatsheet": [
      {
        "text": "Mimo úradu = VPN."
      },
      {
        "text": "Strata zariadenia = hneď volať IT."
      },
      {
        "text": "Verejnosť vidí na obrazovku."
      }
    ],
    "related": [
      "zariadenie",
      "udaje",
      "tailgating"
    ]
  },
  {
    "module": "zaklady-kyberbezpecnosti",
    "slug": "bezpecny-internet",
    "title": "Bezpečný internet",
    "summary": "Ako spoznať falošnú stránku, preklepovú doménu či podvodnú reklamu vo vyhľadávači a čo sťahovať nesmiete.",
    "order": 106,
    "readingMinutes": 5,
    "content": {
      "root": {
        "type": "root",
        "format": "",
        "indent": 0,
        "version": 1,
        "direction": "ltr",
        "children": [
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Skutočná doména je tá posledná pred prvým lomítkom.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " V adrese https://vicepremier.gov.sk.overenie-uctu.com/prihlasenie nie je skutočnou doménou vicepremier.gov.sk, ale overenie-uctu.com. Čítajte adresu sprava od prvého lomítka.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Preklepové domény",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " vyzerajú takmer rovnako ako pravé: rnicrosoft.com (rn namiesto m), slovensko-sk.com, vicepremler.gov.sk. Pri prihlasovaní používajte uložené záložky, nie odkazy z e-mailov.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Zelený zámok neznamená dôveryhodnú stránku.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " HTTPS len šifruje spojenie – aj podvodná stránka má zámok. Hovorí, že nikto nepočúva, nie s kým hovoríte.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Reklamy vo vyhľadávači.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Pri hľadaní „stiahnuť [program]“ bývajú prvé výsledky platené reklamy, ktoré môžu viesť na falošné stránky so škodlivým súborom. Softvér aj tak inštaluje IT, nie vy.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Rozšírenia prehliadača",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " môžu čítať všetko, čo na stránkach vidíte a píšete, vrátane hesiel. Inštalujte len schválené.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Falošné varovania.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Stránka, ktorá zrazu zobrazí „Váš počítač je infikovaný, zavolajte na číslo…“, je podvod. Zatvorte kartu a ak sa nedá, celý prehliadač.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          }
        ]
      }
    },
    "exampleCaption": "Výsledky vyhľadávania „stiahnuť PDF editor“ s reklamou navrchu a otvorená stránka s adresou pdf-editor-sk.download-free.net.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Označenie „Sponzorované“",
        "text": "Prvý výsledok je platená reklama, nie oficiálna stránka."
      },
      {
        "title": "Doména nesedí s výrobcom",
        "text": "Skutočná doména je download-free.net, nie stránka výrobcu."
      },
      {
        "title": "Tlačidlo „Stiahnuť zadarmo“ a odpočítavanie",
        "text": "Tlak na rýchle stiahnutie je typický pre podvodné stránky."
      },
      {
        "title": "Súbor .exe alebo .zip mimo IT",
        "text": "Program z internetu neinštalujete – rieši to IT Helpdesk."
      }
    ],
    "dos": [
      {
        "text": "Na dôležité stránky chodte cez uložené záložky."
      },
      {
        "text": "Čítajte adresu: skutočná doména je posledná časť pred prvým lomítkom."
      },
      {
        "text": "Pri falošnom varovaní zatvorte prehliadač a nahláste to."
      }
    ],
    "donts": [
      {
        "text": "Nesťahujte a neinštalujte programy z internetu."
      },
      {
        "text": "Nevolajte na čísla z vyskakovacích varovaní."
      },
      {
        "text": "Neinštalujte rozšírenia prehliadača bez schválenia."
      }
    ],
    "cheatsheet": [
      {
        "text": "Zámok ≠ dôvera."
      },
      {
        "text": "Doménu čítam sprava od lomítka."
      },
      {
        "text": "Záložka namiesto odkazu."
      }
    ],
    "related": [
      "phishing",
      "quishing",
      "zariadenie"
    ]
  },
  {
    "module": "zaklady-kyberbezpecnosti",
    "slug": "ai-nastroje",
    "title": "AI nástroje a únik údajov",
    "summary": "Čo môžete a nemôžete vkladať do verejných AI chatbotov a ako rozpoznať falošný hlas či video vytvorené umelou inteligenciou.",
    "order": 107,
    "readingMinutes": 4,
    "content": {
      "root": {
        "type": "root",
        "format": "",
        "indent": 0,
        "version": 1,
        "direction": "ltr",
        "children": [
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "AI chatboty (ChatGPT, Gemini, Copilot a ďalšie) šetria čas pri písaní a sumarizácii. Majú však dve riziká: únik údajov, ktoré do nich vložíte, a nové, presvedčivejšie podvody.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Čo vložíte, už nemáte pod kontrolou.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Verejné AI služby môžu vložený text ukladať, čítať ich zamestnanci alebo ho použiť na trénovanie. Do verejných nástrojov preto nevkladajte osobné údaje, interné dokumenty, zmluvy, prístupové údaje ani nič, čo by ste neposlali cudziemu človeku.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "AI sa mýli s istotou.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Výstup znie presvedčivo, aj keď obsahuje vymyslené fakty, paragrafy či čísla. Za text, ktorý odošlete, zodpovedáte vy – overte ho.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Deepfake hlas a video.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Útočníkovi stačí pár sekúnd nahrávky (z videa, rozhovoru, porady), aby napodobnil hlas riaditeľa. Hovor „od šéfa“ s naliehavou žiadosťou o platbu alebo údaje overte spätným volaním na známe číslo, nie na to, z ktorého volá.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "AI phishing je bez chýb.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Podvodné e-maily už nemajú gramatické chyby a sú šité na mieru. Spoliehajte sa na overenie žiadosti, nie na chyby v texte.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          }
        ]
      }
    },
    "exampleCaption": "Okno AI chatbotu, do ktorého zamestnanec vložil tabuľku s menami, rodnými číslami a výškou platov s prosbou „sprav mi z toho súhrn“.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Verejná AI služba",
        "text": "Nástroj nie je schválený úradom a údaje odchádzajú k tretej strane."
      },
      {
        "title": "Osobné údaje v texte",
        "text": "Mená, rodné čísla a platy nesmú opustiť systémy úradu."
      },
      {
        "title": "Celá tabuľka namiesto ukážky",
        "text": "Na súhrn netreba skutočné údaje – stačí anonymizovaný príklad."
      },
      {
        "title": "Prihlásenie súkromným účtom",
        "text": "Konverzácia sa ukladá do súkromného účtu mimo kontroly úradu."
      }
    ],
    "dos": [
      {
        "text": "Používajte len AI nástroje, ktoré úrad schválil."
      },
      {
        "text": "Pred vložením textu odstráňte mená a ďalšie osobné či citlivé údaje."
      },
      {
        "text": "Výstup AI vždy skontrolujte, než ho použijete alebo odošlete."
      }
    ],
    "donts": [
      {
        "text": "Nevkladajte do verejných AI nástrojov interné dokumenty ani osobné údaje."
      },
      {
        "text": "Nekonajte podľa hovoru či videa „od vedenia“ bez overenia iným kanálom."
      },
      {
        "text": "Nepovažujte bezchybný text za dôkaz, že správa je pravá."
      }
    ],
    "cheatsheet": [
      {
        "text": "Čo vložím do AI, už nie je moje."
      },
      {
        "text": "Známy hlas sa dá falšovať."
      },
      {
        "text": "AI výstup overiť pred použitím."
      }
    ],
    "related": [
      "udaje",
      "bec",
      "vishing"
    ]
  },
  {
    "module": "zaklady-kyberbezpecnosti",
    "slug": "incident",
    "title": "Bezpečnostný incident – čo robiť",
    "summary": "Čo je bezpečnostný incident, komu a ako rýchlo ho nahlásiť a čo v prvých minútach nerobiť.",
    "order": 108,
    "readingMinutes": 4,
    "content": {
      "root": {
        "type": "root",
        "format": "",
        "indent": 0,
        "version": 1,
        "direction": "ltr",
        "children": [
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Incident je každá udalosť, ktorá ohrozuje údaje alebo systémy úradu.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Nemusí ísť o hackerský útok – incidentom je aj klik na podvodný odkaz, zadané heslo na falošnej stránke, stratený notebook, e-mail s osobnými údajmi odoslaný zlému adresátovi či nezvyčajné správanie počítača.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Rýchlosť rozhoduje.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Útočník, ktorý získal heslo, ho začne používať za pár minút. Každá hodina medzi chybou a nahlásením zväčšuje škodu. Pri úniku osobných údajov má úrad zákonnú lehotu na ohlásenie, preto musí IT o udalosti vedieť hneď.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Nahlásenie nie je priznanie viny.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Kto chybu nahlási do pár minút, pomôže viac ako ktokoľvek iný. Keď si nie ste istí, či ide o incident, nahláste to aj tak – zbytočné nahlásenie je v poriadku.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Ako nahlásiť:",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " IT Helpdesk na helpdesk.uppvl.sk alebo telefonicky. Povedzte, čo sa stalo, kedy, na akom zariadení a čo ste už urobili.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "paragraph",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "textFormat": 0,
            "children": [
              {
                "type": "text",
                "text": "Do príchodu IT:",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " neodstraňujte podozrivý e-mail ani súbory, nevypínajte počítač, kým vám to IT nepovie, a nepokúšajte sa vec opraviť sami. Ak IT odporučí, odpojte počítač od siete (kábel, Wi-Fi).",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          }
        ]
      }
    },
    "exampleCaption": "Časová os dvoch príbehov po kliknutí na podvodný odkaz: kolega A nahlási udalosť o 5 minút a účet sa zablokuje, kolega B čaká do rána a útočník zatiaľ rozošle phishing z jeho schránky celému úradu.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "„Asi to nič nebolo“",
        "text": "Odkladanie nahlásenia dáva útočníkovi čas."
      },
      {
        "title": "Zmazaný podozrivý e-mail",
        "text": "IT potom nevie zistiť, kto ešte e-mail dostal a kam viedol odkaz."
      },
      {
        "title": "Pokus o vlastnú opravu",
        "text": "Inštalácia „čistiaceho“ programu môže zničiť stopy alebo situáciu zhoršiť."
      },
      {
        "title": "Mlčanie z hanby",
        "text": "Incident sa odhalí neskôr a so väčšou škodou."
      }
    ],
    "dos": [
      {
        "text": "Incident alebo podozrenie nahláste IT Helpdesku hneď."
      },
      {
        "text": "Popíšte, čo sa stalo, kedy a na akom zariadení."
      },
      {
        "text": "Riadte sa pokynmi IT, napríklad pri odpojení zo siete."
      }
    ],
    "donts": [
      {
        "text": "Nemažte podozrivé e-maily ani súbory."
      },
      {
        "text": "Neriešte incident sami a netajte ho."
      },
      {
        "text": "Nečakajte s nahlásením do rána ani do pondelka."
      }
    ],
    "cheatsheet": [
      {
        "text": "Radšej nahlásiť zbytočne ako neskoro."
      },
      {
        "text": "Nemazať, neopravovať, nahlásiť."
      },
      {
        "text": "Nahlásenie nie je priznanie viny."
      }
    ],
    "related": [
      "obrana",
      "phishing",
      "hesla"
    ]
  }
]

export const questionsModule2: SeedQuestion[] = [
  {
    "topic": "hesla",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Ktoré heslo je najbezpečnejšie?",
    "options": [
      {
        "text": "Leto2025!",
        "correct": false
      },
      {
        "text": "P@ssw0rd123",
        "correct": false
      },
      {
        "text": "modrý-bicykel-varí-polievku",
        "correct": true
      },
      {
        "text": "Bratislava1",
        "correct": false
      }
    ],
    "explanation": "Dlhá fráza z náhodných slov je ťažšie prelomiteľná ako krátke heslo so znakmi, ktoré sleduje známy vzor."
  },
  {
    "topic": "hesla",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kolega z IT podpory vám volá a pýta si vaše heslo, aby „opravil schránku“. Čo urobíte?",
    "options": [
      {
        "text": "Poviem mu ho, je to predsa IT.",
        "correct": false
      },
      {
        "text": "Pošlem ho e-mailom, aby to bolo písomne.",
        "correct": false
      },
      {
        "text": "Heslo neprezradím, hovor ukončím a ozvem sa na IT Helpdesk sám.",
        "correct": true
      },
      {
        "text": "Nadiktujem len prvú polovicu.",
        "correct": false
      }
    ],
    "explanation": "IT podpora heslo nikdy nepotrebuje. Žiadosť o heslo je vždy varovný signál."
  },
  {
    "topic": "hesla",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Prečo je nebezpečné mať rovnaké heslo v práci aj na e-shope?",
    "options": [
      {
        "text": "E-shop môže vidieť vaše pracovné e-maily.",
        "correct": false
      },
      {
        "text": "Keď unikne heslo z e-shopu, útočník ho vyskúša aj na pracovnom účte.",
        "correct": true
      },
      {
        "text": "Rovnaké heslo sa rýchlejšie opotrebuje.",
        "correct": false
      },
      {
        "text": "Nie je to nebezpečné, ak je heslo dlhé.",
        "correct": false
      }
    ],
    "explanation": "Uniknuté heslá útočníci automaticky skúšajú na ďalších službách (credential stuffing). Ani dlhé heslo nepomôže, ak unikne."
  },
  {
    "topic": "hesla",
    "order": 4,
    "difficulty": "medium",
    "multiple": true,
    "question": "Čo robí správca hesiel?",
    "options": [
      {
        "text": "Vygeneruje silné a jedinečné heslá.",
        "correct": true
      },
      {
        "text": "Vyplní heslo len na stránke, pre ktorú bolo uložené.",
        "correct": true
      },
      {
        "text": "Zaručí, že vás nikto neoklame telefonicky.",
        "correct": false
      },
      {
        "text": "Pamätá si heslá, takže si pamätáte len jedno hlavné heslo.",
        "correct": true
      }
    ],
    "explanation": "Správca hesiel chráni aj pred falošnými stránkami, lebo na nesprávnej doméne heslo nevyplní. Pred telefonickým podvodom vás však neochráni."
  },
  {
    "topic": "hesla",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Heslo Jakub2014! spĺňa pravidlá úradu (veľké písmeno, číslo, znak). Prečo je napriek tomu slabé?",
    "options": [
      {
        "text": "Je príliš dlhé.",
        "correct": false
      },
      {
        "text": "Obsahuje osobné údaje, ktoré sa dajú zistiť, a sleduje bežný vzor meno + rok + znak.",
        "correct": true
      },
      {
        "text": "Obsahuje výkričník, ktorý systémy nepodporujú.",
        "correct": false
      },
      {
        "text": "Nie je slabé, spĺňa všetky pravidlá.",
        "correct": false
      }
    ],
    "explanation": "Splnenie pravidiel neznamená silu. Útočníci skúšajú práve vzory typu meno + rok + znak a údaje z vašich sociálnych sietí."
  },
  {
    "topic": "hesla",
    "order": 6,
    "difficulty": "hard",
    "multiple": true,
    "question": "Dostali ste upozornenie, že vaše súkromné heslo sa objavilo v úniku dát. Rovnaké heslo ste pred rokom mali aj v práci, odvtedy ste ho zmenili. Čo je správne?",
    "options": [
      {
        "text": "Zmeniť heslo všade, kde ho ešte používate.",
        "correct": true
      },
      {
        "text": "Zapnúť dvojfaktorové overenie na dotknutých účtoch.",
        "correct": true
      },
      {
        "text": "Nič – pracovné heslo už je iné.",
        "correct": false
      },
      {
        "text": "Informovať IT Helpdesk, ak je podobné aj vaše súčasné pracovné heslo.",
        "correct": true
      }
    ],
    "explanation": "Útočníci skúšajú aj obmeny uniknutého hesla (Leto2024! → Leto2025!). Ak je súčasné heslo podobné, je ohrozené."
  },
  {
    "topic": "mfa",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Čo je dvojfaktorové overenie?",
    "options": [
      {
        "text": "Dve rôzne heslá k jednému účtu.",
        "correct": false
      },
      {
        "text": "Prihlásenie heslom a ďalším dôkazom, napríklad potvrdením v telefóne.",
        "correct": true
      },
      {
        "text": "Prihlásenie dvoch ľudí naraz.",
        "correct": false
      },
      {
        "text": "Heslo, ktoré sa mení každé dva mesiace.",
        "correct": false
      }
    ],
    "explanation": "Druhý faktor je niečo, čo máte (telefón, kľúč), nielen niečo, čo viete (heslo)."
  },
  {
    "topic": "mfa",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "V noci vám príde výzva na schválenie prihlásenia, hoci sa neprihlasujete. Čo urobíte?",
    "options": [
      {
        "text": "Schválim ju, asi je to aktualizácia.",
        "correct": false
      },
      {
        "text": "Ignorujem ju a ráno na ňu zabudnem.",
        "correct": false
      },
      {
        "text": "Zamietnem ju, zmením heslo a nahlásim to IT Helpdesku.",
        "correct": true
      },
      {
        "text": "Vypnem si dvojfaktorové overenie, aby ma nebudilo.",
        "correct": false
      }
    ],
    "explanation": "Výzva, ktorú ste nespustili, znamená, že útočník pozná vaše heslo. Zostáva mu už len posledný krok."
  },
  {
    "topic": "mfa",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Volá vám „IT podpora“: „Posielame vám kód na overenie identity, prečítajte nám ho.“ Čo je pravda?",
    "options": [
      {
        "text": "Je to bežný postup, IT kód potrebuje.",
        "correct": false
      },
      {
        "text": "Kód je s veľkou pravdepodobnosťou z prihlásenia útočníka do vášho účtu.",
        "correct": true
      },
      {
        "text": "Kód je bezpečné prezradiť, platí len minútu.",
        "correct": false
      },
      {
        "text": "Stačí prezradiť len prvé tri číslice.",
        "correct": false
      }
    ],
    "explanation": "Overovací kód nikto okrem vás nepotrebuje. Kto ho pýta, chce sa prihlásiť za vás."
  },
  {
    "topic": "mfa",
    "order": 4,
    "difficulty": "medium",
    "multiple": true,
    "question": "Ktoré situácie sú znakom útoku?",
    "options": [
      {
        "text": "Päť výziev na schválenie za dve minúty.",
        "correct": true
      },
      {
        "text": "Výzva ukazuje prihlásenie z inej krajiny.",
        "correct": true
      },
      {
        "text": "Výzva prišla hneď po tom, ako ste zadali heslo do Outlooku.",
        "correct": false
      },
      {
        "text": "SMS s kódom, o ktorý ste nežiadali.",
        "correct": true
      }
    ],
    "explanation": "Výzva bezprostredne po vlastnom prihlásení je v poriadku. Ostatné znamenajú, že sa prihlasuje niekto iný."
  },
  {
    "topic": "mfa",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Prečo útočníci posielajú desiatky výziev za sebou (MFA fatigue)?",
    "options": [
      {
        "text": "Aby zistili číslo vášho telefónu.",
        "correct": false
      },
      {
        "text": "Aby vybili batériu telefónu.",
        "correct": false
      },
      {
        "text": "Rátajú s tým, že výzvu z únavy alebo omylom schválite.",
        "correct": true
      },
      {
        "text": "Aby zahltili server úradu.",
        "correct": false
      }
    ],
    "explanation": "Útok stojí na ľudskej únave a otrave. Stačí jedno nesprávne ťuknutie a útočník je dnu."
  },
  {
    "topic": "mfa",
    "order": 6,
    "difficulty": "hard",
    "multiple": true,
    "question": "Klikli ste na odkaz v e-maile, zadali heslo a potom aj kód z aplikácie. Až potom ste si všimli, že adresa stránky bola zvláštna. Čo urobíte?",
    "options": [
      {
        "text": "Hneď si zmením heslo.",
        "correct": true
      },
      {
        "text": "Okamžite to nahlásim IT Helpdesku, aj keď sa mi nič nezdá podozrivé.",
        "correct": true
      },
      {
        "text": "Nič, kód už vypršal, takže útočník nemá prístup.",
        "correct": false
      },
      {
        "text": "Nahlásim aj e-mail, z ktorého odkaz prišiel.",
        "correct": true
      }
    ],
    "explanation": "Falošná stránka mohla heslo aj kód použiť hneď, prihlásenie útočníka už môže bežať. IT ho vie ukončiť len vtedy, ak sa o ňom rýchlo dozvie."
  },
  {
    "topic": "zariadenie",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Odchádzate od počítača na päť minút. Čo urobíte?",
    "options": [
      {
        "text": "Nič, o päť minút som späť.",
        "correct": false
      },
      {
        "text": "Vypnem monitor.",
        "correct": false
      },
      {
        "text": "Zamknem počítač, napríklad Win + L.",
        "correct": true
      },
      {
        "text": "Zatvorím len e-mail.",
        "correct": false
      }
    ],
    "explanation": "Vypnutý monitor ani zatvorený e-mail nič nechráni. Zamknutie trvá sekundu."
  },
  {
    "topic": "zariadenie",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Počítač žiada reštart kvôli aktualizácii. Čo je správne?",
    "options": [
      {
        "text": "Odkladať ho, kým sa dá.",
        "correct": false
      },
      {
        "text": "Reštartovať čo najskôr, najneskôr na konci dňa.",
        "correct": true
      },
      {
        "text": "Aktualizácie vypnúť, spomaľujú prácu.",
        "correct": false
      },
      {
        "text": "Reštartovať raz za mesiac.",
        "correct": false
      }
    ],
    "explanation": "Bezpečnostné opravy fungujú až po reštarte. Útočníci zneužívajú práve počítače bez nich."
  },
  {
    "topic": "zariadenie",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Potrebujete program na úpravu PDF. Na internete ste našli bezplatný. Čo urobíte?",
    "options": [
      {
        "text": "Nainštalujem ho, je zadarmo a má dobré hodnotenie.",
        "correct": false
      },
      {
        "text": "Požiadam IT Helpdesk o schválený program.",
        "correct": true
      },
      {
        "text": "Nainštalujem ho a potom ho skontrolujem antivírusom.",
        "correct": false
      },
      {
        "text": "Stiahnem ho domov a prinesiem na USB.",
        "correct": false
      }
    ],
    "explanation": "Bezplatné programy často obsahujú reklamný alebo škodlivý kód. IT vie, čo je bezpečné a čo úrad už má."
  },
  {
    "topic": "zariadenie",
    "order": 4,
    "difficulty": "medium",
    "multiple": true,
    "question": "Antivírus ohlásil hrozbu v stiahnutom súbore a súbor zablokoval. Čo urobíte?",
    "options": [
      {
        "text": "Súbor neotváram a nepokúšam sa ho obnoviť.",
        "correct": true
      },
      {
        "text": "Dočasne vypnem antivírus a súbor otvorím, je od známeho odosielateľa.",
        "correct": false
      },
      {
        "text": "Ak neviem, odkiaľ súbor je, alebo sa hlásenie opakuje, nahlásim to.",
        "correct": true
      },
      {
        "text": "Hlásenie zatvorím a pokračujem, antivírus to vyriešil.",
        "correct": false
      }
    ],
    "explanation": "Ani známy odosielateľ nie je záruka, jeho schránka môže byť napadnutá. Opakované hlásenie môže znamenať, že hrozba je ešte v počítači."
  },
  {
    "topic": "zariadenie",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Prečo útočníci zneužívajú najmä počítače, ktoré sa dlho nereštartovali?",
    "options": [
      {
        "text": "Majú plnú pamäť a spomalený antivírus.",
        "correct": false
      },
      {
        "text": "Bezpečnostné opravy ešte nie sú dokončené a známe diery sú stále otvorené.",
        "correct": true
      },
      {
        "text": "Majú vypršané heslo.",
        "correct": false
      },
      {
        "text": "Strácajú pripojenie k doméne.",
        "correct": false
      }
    ],
    "explanation": "Po zverejnení opravy útočníci presne vedia, kde je diera. Kým oprava nie je dokončená reštartom, počítač je zraniteľný."
  },
  {
    "topic": "zariadenie",
    "order": 6,
    "difficulty": "hard",
    "multiple": true,
    "question": "Kolega vás požiada, aby ste mu na chvíľu požičali svoj prihlásený notebook, lebo ten jeho sa aktualizuje. Čo je správne?",
    "options": [
      {
        "text": "Požičiam mu ho prihlásený, je to kolega.",
        "correct": false
      },
      {
        "text": "Kolega sa môže prihlásiť pod svojím účtom na inom zariadení.",
        "correct": true
      },
      {
        "text": "Všetko, čo urobí pod mojím účtom, sa zaznamená na mňa.",
        "correct": true
      },
      {
        "text": "Prezradím mu svoje heslo, aby sa prihlásil sám.",
        "correct": false
      }
    ],
    "explanation": "Prihlásený počítač je vaša identita. Za akcie pod vaším účtom zodpovedáte vy, preto ho nikomu nepožičiavajte."
  },
  {
    "topic": "udaje",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kam patria pracovné dokumenty?",
    "options": [
      {
        "text": "Na súkromný Google Drive, aby boli dostupné aj doma.",
        "correct": false
      },
      {
        "text": "Na úložiská úradu (OneDrive, SharePoint, sieťový disk).",
        "correct": true
      },
      {
        "text": "Na USB kľúč, ktorý nosím pri sebe.",
        "correct": false
      },
      {
        "text": "Do e-mailu, ktorý si pošlem sám sebe na súkromnú adresu.",
        "correct": false
      }
    ],
    "explanation": "Úložiská úradu sa zálohujú a chránia. Súkromné úložiská a USB kľúče úrad nekontroluje a ľahko sa stratia."
  },
  {
    "topic": "udaje",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Chcete zdieľať dokument s dvomi kolegami. Ktoré nastavenie zvolíte?",
    "options": [
      {
        "text": "Ktokoľvek s odkazom.",
        "correct": false
      },
      {
        "text": "Konkrétni ľudia – zadám ich mená.",
        "correct": true
      },
      {
        "text": "Všetci v organizácii môžu upravovať.",
        "correct": false
      },
      {
        "text": "Pošlem odkaz do skupinového chatu celého úradu.",
        "correct": false
      }
    ],
    "explanation": "Zdieľanie konkrétnym ľuďom zaručí, že dokument otvorí len ten, komu je určený."
  },
  {
    "topic": "udaje",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Odoslali ste e-mail s tabuľkou osobných údajov nesprávnemu adresátovi mimo úradu. Čo urobíte?",
    "options": [
      {
        "text": "Pošlem mu ďalší e-mail, nech to zmaže, a ďalej to neriešim.",
        "correct": false
      },
      {
        "text": "Nič, aj tak to asi nečíta.",
        "correct": false
      },
      {
        "text": "Hneď to nahlásim IT Helpdesku a zodpovednej osobe za ochranu osobných údajov.",
        "correct": true
      },
      {
        "text": "Skúsim e-mail odvolať a ak sa to podarí, nikomu nič nehovorím.",
        "correct": false
      }
    ],
    "explanation": "Únik osobných údajov môže byť potrebné nahlásiť úradu na ochranu osobných údajov v zákonnej lehote. Rozhodne o tom zodpovedná osoba, preto potrebuje informáciu hneď."
  },
  {
    "topic": "udaje",
    "order": 4,
    "difficulty": "medium",
    "multiple": true,
    "question": "Ktoré zvyky znižujú riziko úniku údajov?",
    "options": [
      {
        "text": "Pred odoslaním skontrolovať adresátov navrhnutých automatickým dopĺňaním.",
        "correct": true
      },
      {
        "text": "Dať príjemcovi právo len čítať, ak nepotrebuje upravovať.",
        "correct": true
      },
      {
        "text": "Posielať citlivé súbory na súkromný e-mail, aby boli zálohované.",
        "correct": false
      },
      {
        "text": "Vyzdvihnúť si výtlačky hneď z tlačiarne.",
        "correct": true
      }
    ],
    "explanation": "Súkromný e-mail nie je záloha, ale miesto mimo kontroly úradu."
  },
  {
    "topic": "udaje",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Pred rokom ste vytvorili verejný odkaz („Ktokoľvek s odkazom“) na dokument pre externého partnera. Spolupráca skončila. Aké je riziko?",
    "options": [
      {
        "text": "Žiadne, odkaz po roku sám vyprší.",
        "correct": false
      },
      {
        "text": "Odkaz stále funguje a dokument otvorí ktokoľvek, ku komu sa odkaz dostal, aj s novými údajmi, ktoré ste odvtedy pridali.",
        "correct": true
      },
      {
        "text": "Riziko je len vtedy, ak partner odkaz zverejní na webe.",
        "correct": false
      },
      {
        "text": "Dokument je chránený, lebo je na úložisku úradu.",
        "correct": false
      }
    ],
    "explanation": "Verejné odkazy často platia bez obmedzenia. Po skončení spolupráce zdieľanie zrušte a pravidelne kontrolujte, s kým máte dokumenty zdieľané."
  },
  {
    "topic": "udaje",
    "order": 6,
    "difficulty": "hard",
    "multiple": true,
    "question": "Ktoré údaje sú osobné údaje podľa GDPR?",
    "options": [
      {
        "text": "Meno a priezvisko spolu s pracovnou e-mailovou adresou.",
        "correct": true
      },
      {
        "text": "Rodné číslo.",
        "correct": true
      },
      {
        "text": "Počet zamestnancov úradu.",
        "correct": false
      },
      {
        "text": "IP adresa alebo poloha telefónu konkrétneho človeka.",
        "correct": true
      }
    ],
    "explanation": "Osobný údaj je čokoľvek, čo sa dá priradiť konkrétnemu človeku – aj pracovné kontakty či IP adresa. Súhrnné čísla bez mien osobnými údajmi nie sú."
  },
  {
    "topic": "mimo-uradu",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Pracujete z kaviarne. Ako sa najbezpečnejšie pripojíte?",
    "options": [
      {
        "text": "Na otvorenú Wi-Fi kaviarne, je to rýchlejšie.",
        "correct": false
      },
      {
        "text": "Cez hotspot zo služobného telefónu alebo cez Wi-Fi so zapnutou VPN úradu.",
        "correct": true
      },
      {
        "text": "Na Wi-Fi, ktorá má najsilnejší signál.",
        "correct": false
      },
      {
        "text": "Na Wi-Fi s názvom, ktorý vyzerá oficiálne.",
        "correct": false
      }
    ],
    "explanation": "Na verejnej sieti nemáte istotu, kto ju prevádzkuje. VPN alebo vlastný hotspot chráni prenos."
  },
  {
    "topic": "mimo-uradu",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Stratili ste služobný telefón vo vlaku. Kedy to nahlásite?",
    "options": [
      {
        "text": "Až keď ho nenájdem ani po týždni.",
        "correct": false
      },
      {
        "text": "V pondelok v práci.",
        "correct": false
      },
      {
        "text": "Hneď, ako zistím, že ho nemám.",
        "correct": true
      },
      {
        "text": "Netreba, je zamknutý kódom.",
        "correct": false
      }
    ],
    "explanation": "IT môže zariadenie na diaľku zablokovať alebo vymazať. Každá hodina navyše dáva nálezcovi čas."
  },
  {
    "topic": "mimo-uradu",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "V hoteli vidíte dve Wi-Fi siete: „Hotel_Danube“ a „Hotel_Danube_Free“. Čo je správne?",
    "options": [
      {
        "text": "Pripojím sa na tú, ktorá nemá heslo.",
        "correct": false
      },
      {
        "text": "Overím si na recepcii, ktorá sieť je hotelová, a pracujem cez VPN.",
        "correct": true
      },
      {
        "text": "Pripojím sa na obe a uvidím, ktorá je rýchlejšia.",
        "correct": false
      },
      {
        "text": "Vyberiem tú s „Free“, hotely ju tak zvyknú označovať.",
        "correct": false
      }
    ],
    "explanation": "Útočníci vytvárajú siete s názvami, ktoré napodobňujú tú pravú. Overenie na recepcii a VPN riziko odstránia."
  },
  {
    "topic": "mimo-uradu",
    "order": 4,
    "difficulty": "medium",
    "multiple": true,
    "question": "Čo patrí k bezpečnej práci z domu?",
    "options": [
      {
        "text": "Domáci router má zmenené predvolené heslo.",
        "correct": true
      },
      {
        "text": "Deti môžu na služobnom notebooku robiť úlohy, keď je prihlásený.",
        "correct": false
      },
      {
        "text": "Pri odchode od stola počítač zamknem aj doma.",
        "correct": true
      },
      {
        "text": "Pracovné dokumenty ukladám na úložiská úradu, nie na domáci disk.",
        "correct": true
      }
    ],
    "explanation": "Služobné zariadenie patrí len vám, aj doma. Deti môžu nechtiac stiahnuť škodlivý kód alebo zmazať dokumenty."
  },
  {
    "topic": "mimo-uradu",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Prečo je riziková otvorená Wi-Fi bez hesla, aj keď stránky používajú HTTPS?",
    "options": [
      {
        "text": "HTTPS na otvorenej Wi-Fi nefunguje.",
        "correct": false
      },
      {
        "text": "Útočník môže prevádzkovať falošnú sieť a presmerovať vás na podvodné stránky alebo vidieť, kam sa pripájate.",
        "correct": true
      },
      {
        "text": "Otvorená Wi-Fi automaticky nainštaluje škodlivý kód.",
        "correct": false
      },
      {
        "text": "Nie je riziková, HTTPS chráni úplne všetko.",
        "correct": false
      }
    ],
    "explanation": "HTTPS chráni obsah spojenia, ale nie pred falošnou sieťou, podvrhnutými stránkami či odhalením, kam sa pripájate. VPN pridá ďalšiu vrstvu."
  },
  {
    "topic": "mimo-uradu",
    "order": 6,
    "difficulty": "hard",
    "multiple": true,
    "question": "Vo vlaku vám volá kolega a pýta sa na podrobnosti citlivého spisu. Čo urobíte?",
    "options": [
      {
        "text": "Poviem, že sa ozvem, keď budem na mieste, kde ma nikto nepočuje.",
        "correct": true
      },
      {
        "text": "Odpoviem potichu, ľudia aj tak nepočúvajú.",
        "correct": false
      },
      {
        "text": "Nespomeniem mená ani podrobnosti, ktoré by niekto okolo mohol zneužiť.",
        "correct": true
      },
      {
        "text": "Prepnem hovor na hlasitý odposluch, aby som mal voľné ruky na notebook.",
        "correct": false
      }
    ],
    "explanation": "Útočníci zbierajú informácie aj z rozhovorov na verejnosti. Citlivé veci riešte na mieste, kde vás nikto nepočuje."
  },
  {
    "topic": "bezpecny-internet",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Čo znamená zámok (HTTPS) pri adrese stránky?",
    "options": [
      {
        "text": "Že stránka je overená a dôveryhodná.",
        "correct": false
      },
      {
        "text": "Že spojenie je šifrované – stránka však môže byť aj podvodná.",
        "correct": true
      },
      {
        "text": "Že stránku skontroloval antivírus.",
        "correct": false
      },
      {
        "text": "Že ide o stránku štátnej správy.",
        "correct": false
      }
    ],
    "explanation": "Certifikát si zadarmo vybaví aj útočník. Zámok hovorí o šifrovaní, nie o dôveryhodnosti."
  },
  {
    "topic": "bezpecny-internet",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Pri prehliadaní sa zobrazí: „Váš počítač je infikovaný! Zavolajte Microsoft podporu na číslo…“. Čo urobíte?",
    "options": [
      {
        "text": "Zavolám na uvedené číslo.",
        "correct": false
      },
      {
        "text": "Zatvorím kartu alebo prehliadač a nahlásim to IT Helpdesku.",
        "correct": true
      },
      {
        "text": "Kliknem na „Odstrániť vírus“.",
        "correct": false
      },
      {
        "text": "Nainštalujem program, ktorý stránka ponúka.",
        "correct": false
      }
    ],
    "explanation": "Ide o falošné varovanie. Microsoft ani nikto iný vás takto neupozorňuje a číslo vedie k podvodníkom."
  },
  {
    "topic": "bezpecny-internet",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Ktorá adresa naozaj patrí k doméne vicepremier.gov.sk?",
    "options": [
      {
        "text": "https://vicepremier.gov.sk.prihlasenie.eu/login",
        "correct": false
      },
      {
        "text": "https://vicepremier-gov.sk/login",
        "correct": false
      },
      {
        "text": "https://mail.vicepremier.gov.sk/owa",
        "correct": true
      },
      {
        "text": "https://login.vicepremler.gov.sk",
        "correct": false
      }
    ],
    "explanation": "Pri mail.vicepremier.gov.sk je skutočnou doménou vicepremier.gov.sk. Ostatné patria prihlasenie.eu, vicepremier-gov.sk a preklepovej vicepremler.gov.sk."
  },
  {
    "topic": "bezpecny-internet",
    "order": 4,
    "difficulty": "medium",
    "multiple": true,
    "question": "Ktoré znaky ukazujú na falošnú stránku na stiahnutie programu?",
    "options": [
      {
        "text": "Označenie „Sponzorované“ vo výsledkoch vyhľadávania.",
        "correct": true
      },
      {
        "text": "Doména nesedí s názvom výrobcu.",
        "correct": true
      },
      {
        "text": "Odpočítavanie „Sťahovanie začne o 5 sekúnd“.",
        "correct": true
      },
      {
        "text": "Stránka má zámok v adrese.",
        "correct": false
      }
    ],
    "explanation": "Zámok má dnes takmer každá stránka, aj podvodná, preto nič nedokazuje."
  },
  {
    "topic": "bezpecny-internet",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Prečo je rizikové nainštalovať si užitočné bezplatné rozšírenie prehliadača?",
    "options": [
      {
        "text": "Spomalí internetové pripojenie úradu.",
        "correct": false
      },
      {
        "text": "Rozšírenie môže čítať obsah stránok vrátane zadávaných hesiel a jeho vlastník ho môže neskôr zmeniť na škodlivé.",
        "correct": true
      },
      {
        "text": "Rozšírenia fungujú len v súkromných prehliadačoch.",
        "correct": false
      },
      {
        "text": "Je to rizikové len pri platéných rozšíreniach.",
        "correct": false
      }
    ],
    "explanation": "Obľúbené rozšírenia sa občas predajú novému majiteľovi, ktorý do nich cez aktualizáciu pridá škodlivý kód."
  },
  {
    "topic": "bezpecny-internet",
    "order": 6,
    "difficulty": "hard",
    "multiple": true,
    "question": "Kolega vám posiela odkaz https://sharepoint.com.dokumenty-uradu.info/zmluva. Čo je pravda?",
    "options": [
      {
        "text": "Skutočná doména je dokumenty-uradu.info, nie SharePoint.",
        "correct": true
      },
      {
        "text": "Kolegova schránka môže byť napadnutá – overte si to s ním inou cestou.",
        "correct": true
      },
      {
        "text": "Je to bezpečné, lebo adresa začína sharepoint.com.",
        "correct": false
      },
      {
        "text": "Ak ste už zadali heslo, zmeňte ho a hneď to nahláste.",
        "correct": true
      }
    ],
    "explanation": "Útočníci dávajú známe mená na začiatok adresy, aby oklamali oko. Rozhoduje to, čo je pred prvým lomítkom úplne na konci."
  },
  {
    "topic": "ai-nastroje",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Ktorý text je bezpečné vložiť do verejného AI chatbotu?",
    "options": [
      {
        "text": "Návrh zmluvy s dodávateľom.",
        "correct": false
      },
      {
        "text": "Tabuľku zamestnancov s platmi.",
        "correct": false
      },
      {
        "text": "Všeobecnú otázku „Ako napísať zdvorilý e-mail s odmietnutím?“",
        "correct": true
      },
      {
        "text": "Interný e-mail s prístupovými údajmi do systému.",
        "correct": false
      }
    ],
    "explanation": "Všeobecná otázka neobsahuje údaje úradu ani ľudí. Ostatné texty by opustili kontrolu úradu."
  },
  {
    "topic": "ai-nastroje",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Volá vám riaditeľ, hlas znie presne ako on, a naliehavo žiada okamžitú platbu dodávateľovi. Čo urobíte?",
    "options": [
      {
        "text": "Zaplatím, hlas je určite jeho.",
        "correct": false
      },
      {
        "text": "Hovor ukončím a zavolám mu späť na známe číslo alebo si to overím osobne.",
        "correct": true
      },
      {
        "text": "Požiadam ho, aby mi to poslal e-mailom, a potom zaplatím.",
        "correct": false
      },
      {
        "text": "Zaplatím polovicu a zvyšok po overení.",
        "correct": false
      }
    ],
    "explanation": "Hlas sa dá napodobniť z krátkej nahrávky. Overenie iným kanálom, ktorý si zvolíte vy, podvod odhalí."
  },
  {
    "topic": "ai-nastroje",
    "order": 3,
    "difficulty": "medium",
    "multiple": true,
    "question": "Prečo je rizikové vložiť interný dokument do verejného AI nástroja?",
    "options": [
      {
        "text": "Služba môže text ukladať a použiť na trénovanie.",
        "correct": true
      },
      {
        "text": "Text môžu v rámci kontroly čítať zamestnanci poskytovateľa.",
        "correct": true
      },
      {
        "text": "AI dokument automaticky zverejní na internete.",
        "correct": false
      },
      {
        "text": "Úrad nemá kontrolu nad tým, kde a ako dlho sa údaje uchovávajú.",
        "correct": true
      }
    ],
    "explanation": "AI dokument sám nezverejní, ale údaje odchádzajú k tretej strane mimo kontroly úradu."
  },
  {
    "topic": "ai-nastroje",
    "order": 4,
    "difficulty": "medium",
    "multiple": false,
    "question": "AI vám pripravila stanovisko s odkazom na konkrétny paragraf zákona. Čo urobíte?",
    "options": [
      {
        "text": "Odošlem ho, AI pracuje so zákonmi presne.",
        "correct": false
      },
      {
        "text": "Paragraf a fakty si overím v Slov-Lexe alebo u kolegov, než stanovisko použijem.",
        "correct": true
      },
      {
        "text": "Požiadam AI, aby potvrdila, že paragraf je správny.",
        "correct": false
      },
      {
        "text": "Paragraf vymažem a zvyšok odošlem.",
        "correct": false
      }
    ],
    "explanation": "AI si vie vymyslieť neexistujúce paragrafy a uvádza ich s istotou. Opýtať sa AI znova overenie nenahradí."
  },
  {
    "topic": "ai-nastroje",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Prečo už gramatické chyby nie sú spoľahlivým znakom phishingu?",
    "options": [
      {
        "text": "Lebo spamové filtre chybné e-maily vyradia.",
        "correct": false
      },
      {
        "text": "Útočníci používajú AI, ktorá píše bezchybne a v slovenčine na mieru konkrétnemu človeku.",
        "correct": true
      },
      {
        "text": "Lebo phishing chodí len v angličtine.",
        "correct": false
      },
      {
        "text": "Chyby stále sú spoľahlivým znakom.",
        "correct": false
      }
    ],
    "explanation": "Rozhodujú obsah a žiadosť – naliehavosť, neobvyklá požiadavka, odkaz či príloha – nie pravopis."
  },
  {
    "topic": "ai-nastroje",
    "order": 6,
    "difficulty": "hard",
    "multiple": true,
    "question": "Potrebujete zhrnúť zápisnicu s menami účastníkov a citlivými rozhodnutiami. Ako postupujete správne?",
    "options": [
      {
        "text": "Použijem AI nástroj schválený úradom, ak ho máme.",
        "correct": true
      },
      {
        "text": "Pri inom nástroji najprv odstránim mená a citlivé údaje.",
        "correct": true
      },
      {
        "text": "Vložím ju do verejného chatbotu v anonymnom okne prehliadača.",
        "correct": false
      },
      {
        "text": "Vložím ju a potom konverzáciu v chatbote vymažem.",
        "correct": false
      }
    ],
    "explanation": "Anonymné okno ani vymazanie konverzácie nezaručí, že poskytovateľ údaje neuložil. Rozhoduje, aký nástroj použijete a čo doň vložíte."
  },
  {
    "topic": "incident",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Klikli ste na odkaz v podozrivom e-maile, ale nič sa nestalo. Čo urobíte?",
    "options": [
      {
        "text": "Nič, keď sa nič nestalo.",
        "correct": false
      },
      {
        "text": "E-mail zmažem, aby som naň znova neklikol.",
        "correct": false
      },
      {
        "text": "Nahlásim to IT Helpdesku a e-mail nemažem.",
        "correct": true
      },
      {
        "text": "Spustím antivírus a ak nič nenájde, je to v poriadku.",
        "correct": false
      }
    ],
    "explanation": "Ak sa nič viditeľné nestalo, neznamená to, že sa nestalo nič. IT vie skontrolovať, kam odkaz viedol a či ho dostali aj iní."
  },
  {
    "topic": "incident",
    "order": 2,
    "difficulty": "easy",
    "multiple": true,
    "question": "Ktoré udalosti sú bezpečnostný incident?",
    "options": [
      {
        "text": "Stratili ste služobný notebook.",
        "correct": true
      },
      {
        "text": "Zadali ste heslo na stránke, ktorá sa ukázala ako falošná.",
        "correct": true
      },
      {
        "text": "Zabudli ste heslo a potrebujete ho obnoviť.",
        "correct": false
      },
      {
        "text": "Poslali ste dokument s osobnými údajmi nesprávnemu adresátovi.",
        "correct": true
      }
    ],
    "explanation": "Zabudnuté heslo je bežná požiadavka, nie incident. Ostatné ohrozujú údaje alebo prístup."
  },
  {
    "topic": "incident",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "V piatok večer zistíte, že ste zadali heslo na falošnej stránke. Kedy to nahlásite?",
    "options": [
      {
        "text": "V pondelok ráno, cez víkend IT nepracuje.",
        "correct": false
      },
      {
        "text": "Hneď – zmením heslo a kontaktujem IT, aj mimo pracovného času.",
        "correct": true
      },
      {
        "text": "Len ak si v pondelok všimnem niečo podozrivé.",
        "correct": false
      },
      {
        "text": "Vôbec, heslo som zmenil.",
        "correct": false
      }
    ],
    "explanation": "Za víkend môže útočník napadnutý účet dlho zneužívať. Zmena hesla nemusí ukončiť už otvorené prihlásenia – to vie len IT."
  },
  {
    "topic": "incident",
    "order": 4,
    "difficulty": "medium",
    "multiple": false,
    "question": "Po otvorení prílohy sa súbory na disku začali premenovávať a objavila sa žiadosť o výkupné. Čo urobíte ako prvé?",
    "options": [
      {
        "text": "Zaplatím výkupné, aby som dostal súbory späť.",
        "correct": false
      },
      {
        "text": "Okamžite volám IT a podľa pokynov odpojím počítač od siete.",
        "correct": true
      },
      {
        "text": "Vypnem počítač a idem domov.",
        "correct": false
      },
      {
        "text": "Skúsim súbory obnoviť z koša.",
        "correct": false
      }
    ],
    "explanation": "Ransomware sa môže šíriť sieťou na ďalšie počítače. Odpojenie zo siete ho zastaví a IT potrebuje vedieť o útoku hneď."
  },
  {
    "topic": "incident",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Prečo nemáte mazať podozrivý e-mail predtým, než ho nahlásite?",
    "options": [
      {
        "text": "Lebo zmazané e-maily sa nedajú obnoviť ani IT.",
        "correct": false
      },
      {
        "text": "IT z neho zistí, odkiaľ prišiel, kto ďalší ho dostal a kam vedie odkaz, a môže ho odstrániť všetkým.",
        "correct": true
      },
      {
        "text": "Lebo zmazanie e-mailu spustí škodlivý kód.",
        "correct": false
      },
      {
        "text": "Na tom nezáleží, stačí IT povedať, že e-mail prišiel.",
        "correct": false
      }
    ],
    "explanation": "Podozrivý e-mail je dôkaz. IT ho vie vyhľadať vo všetkých schránkach a ochrániť kolegov, ktorí naň ešte neklikli."
  },
  {
    "topic": "incident",
    "order": 6,
    "difficulty": "hard",
    "multiple": true,
    "question": "Čo všetko by malo byť v nahlásení incidentu?",
    "options": [
      {
        "text": "Čo sa stalo a kedy približne.",
        "correct": true
      },
      {
        "text": "Na akom zariadení alebo účte.",
        "correct": true
      },
      {
        "text": "Čo ste už urobili (zmena hesla, odpojenie, zmazanie…).",
        "correct": true
      },
      {
        "text": "Najprv vlastná analýza, či šlo naozaj o útok.",
        "correct": false
      }
    ],
    "explanation": "Analýzu urobí IT. Od vás potrebuje hlavne rýchlu a pravdivú informáciu o tom, čo sa stalo a čo ste už urobili."
  }
]
