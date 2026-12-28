// Modul 4 – Ochrana osobných údajov (GDPR). Generované z dokumentu „Modul GDPR – otázky a odpovede“
// (finálna verzia 22. 12. 2026) a prezentácie zodpovednej osoby (17. 12. 2026).
import type { SeedTopic } from './seed-data'
import type { SeedFinalQuestion, SeedQuestion } from './seed-questions'

export const topicsModule4: SeedTopic[] = [
  {
    "module": "ochrana-osobnych-udajov",
    "slug": "gdpr-pojmy",
    "title": "Právny rámec a základné pojmy",
    "summary": "GDPR, zákon o ochrane osobných údajov a Smernica č. 4/2026. Kto je prevádzkovateľ, sprostredkovateľ, zodpovedná osoba, oprávnená a dotknutá osoba a čo je osobný údaj.",
    "order": 301,
    "readingMinutes": 6,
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
                "text": "Ochranu osobných údajov upravuje Nariadenie Európskeho parlamentu a Rady (EÚ) 2016/679 (GDPR), zákon č. 18/2018 Z. z. o ochrane osobných údajov a na úrade Smernica č. 4/2026 o ochrane osobných údajov. Každý zamestnanec je povinný postupovať podľa nich a zároveň podľa svojej pracovnej náplne, pokynov nadriadeného a pracovných postupov.",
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
                "text": "Od 1. januára 2027 nahrádza doterajší zákon č. 18/2018 Z. z. nový zákon č. 339/2026 Z. z. o zabezpečení ochrany fyzických osôb pri spracúvaní osobných údajov a o zmene a doplnení niektorých zákonov (zákon o ochrane osobných údajov). Nariadenie GDPR platí naďalej.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Čo je osobný údaj",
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
                "text": "Osobný údaj je akákoľvek informácia o identifikovanej alebo identifikovateľnej fyzickej osobe, ktorú možno priamo alebo nepriamo identifikovať. Môže to byť meno, priezvisko, dátum narodenia, telefónne číslo, adresa, lokalizačné údaje, e-mail, číslo občianskeho preukazu alebo iné prvky fyzickej, psychickej, ekonomickej, kultúrnej či spoločenskej identity.",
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
                    "text": "IČO",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " je osobným údajom len pri fyzickej osobe – podnikateľovi (SZČO).",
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
                    "text": "Meno a priezvisko",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " samotné, bez ďalšieho identifikátora, osobným údajom nie je.",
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
                    "text": "E-mailová adresa",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " je osobným údajom vtedy, keď z nej možno identifikovať konkrétnu osobu, napríklad meno.priezvisko@vicepremier.gov.sk. Zamestnávateľ ju môže poskytnúť aj bez súhlasu zamestnanca, ak to súvisí s plnením pracovných povinností.",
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
                "value": 4,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Osobitná kategória",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " sú citlivé údaje s vyššou ochranou: zdravotný stav, sexuálna orientácia, rasový alebo etnický pôvod, politické názory, náboženské alebo filozofické presvedčenie a členstvo v odboroch. Ich spracúvanie je v zásade zakázané, okrem osobitných podmienok, napríklad výslovného súhlasu.",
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
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Spracúvanie osobných údajov",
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
                "text": "Spracúvanie je akákoľvek operácia s osobnými údajmi: získavanie, zaznamenávanie, usporadúvanie, kopírovanie, uchovávanie, zmena, vyhľadávanie, prehliadanie, poskytovanie, ako aj vymazanie alebo likvidácia. Nezáleží na tom, či ide o počítač alebo papier.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Kto je kto",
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
                    "text": "Prevádzkovateľ",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " je Úrad podpredsedu vlády Slovenskej republiky pre Plán obnovy a znalostnú ekonomiku.",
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
                    "text": "Sprostredkovateľ",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " spracúva osobné údaje za prevádzkovateľa, často ako externý dodávateľ (napríklad dochádzkového systému). Musí mať s úradom uzatvorenú sprostredkovateľskú zmluvu.",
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
                    "text": "Zodpovedná osoba",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " monitoruje spracúvanie osobných údajov, metodicky usmerňuje a poskytuje súčinnosť. Je kontaktom pre hlásenie bezpečnostných incidentov, uplatnených práv dotknutých osôb a pre dozorný orgán. Nezodpovedá za údaje, ktoré spracúvajú zamestnanci. Kontakt: Mgr. Soňa Kovárová, gdpr@vicepremier.gov.sk, tel. +421 2 200 95 124.",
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
                "value": 4,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Oprávnená osoba",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " je každý zamestnanec úradu, ktorý spracúva osobné údaje v rozsahu nevyhnutnom na plnenie svojich služobných alebo pracovných úloh.",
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
                "value": 5,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Dotknutá osoba",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " je osoba, ktorej osobné údaje sa spracúvajú, vrátane zamestnanca úradu.",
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
                "value": 6,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Dozorný orgán",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " je Úrad na ochranu osobných údajov SR, Galvaniho 7/B, Bratislava, dataprotection.gov.sk.",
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
                "text": "Úrad plní informačnú povinnosť voči dotknutým osobám na webe vicepremier.gov.sk/ochrana-osobnych-udajov.",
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
    "exampleCaption": "Žiadosť doručená úradu s vyznačenými osobnými údajmi.",
    "flagsHeading": "Osobné údaje na ukážke",
    "redFlags": [
      {
        "title": "Meno s dátumom narodenia",
        "text": "Spolu jednoznačne identifikujú konkrétnu osobu."
      },
      {
        "title": "E-mail meno.priezvisko",
        "text": "Z adresy je jasné, o koho ide, preto je osobným údajom."
      },
      {
        "title": "IČO živnostníka",
        "text": "IČO fyzickej osoby – podnikateľa je osobný údaj. IČO firmy nie je."
      },
      {
        "title": "Zdravotný stav",
        "text": "Patrí do osobitnej kategórie a má vyššiu ochranu."
      }
    ],
    "dos": [
      {
        "text": "Pracujte len s osobnými údajmi, ktoré potrebujete na svoju prácu."
      },
      {
        "text": "S otázkami k ochrane osobných údajov sa obráťte na zodpovednú osobu."
      },
      {
        "text": "Zdravotné a iné citlivé údaje chráňte ešte dôslednejšie."
      }
    ],
    "donts": [
      {
        "text": "Nepovažujte za osobný údaj len rodné číslo – je ním aj e-mail, telefón či fotografia."
      },
      {
        "text": "Neposkytujte údaje externému dodávateľovi bez sprostredkovateľskej zmluvy."
      },
      {
        "text": "Nespoliehajte sa, že za údaje zodpovedá niekto iný – oprávnenou osobou ste vy."
      }
    ],
    "cheatsheet": [
      {
        "text": "Prevádzkovateľ = úrad. Dozorný orgán = Úrad na ochranu osobných údajov SR."
      },
      {
        "text": "Oprávnená osoba = každý zamestnanec, ktorý pracuje s osobnými údajmi."
      },
      {
        "text": "Zodpovedná osoba: gdpr@vicepremier.gov.sk."
      }
    ],
    "related": [
      "gdpr-zasady",
      "gdpr-prava"
    ]
  },
  {
    "module": "ochrana-osobnych-udajov",
    "slug": "gdpr-zasady",
    "title": "Zásady spracúvania osobných údajov",
    "summary": "Sedem zásad: zákonnosť, spravodlivosť a transparentnosť, obmedzenie účelu, správnosť, obmedzenie uchovávania, minimalizácia údajov, integrita a dôvernosť, zodpovednosť.",
    "order": 302,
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
                "text": "Každé spracúvanie osobných údajov musí byť v súlade so základnými zásadami. Sú to pravidlá, podľa ktorých sa dá posúdiť takmer každá situácia v praxi.",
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
                    "text": "Zákonnosť, spravodlivosť a transparentnosť",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – osobné údaje možno spracúvať len zákonným spôsobom.",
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
                    "text": "Obmedzenie účelu",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – osobné údaje sa môžu získavať len na konkrétne určený účel.",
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
                    "text": "Správnosť",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – spracúvané údaje musia byť správne a podľa potreby aktualizované.",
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
                "value": 4,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Obmedzenie uchovávania",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – údaje sa uchovávajú najdlhšie dovtedy, kým je to potrebné na účel, na ktorý sa spracúvajú.",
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
                "value": 5,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Minimalizácia údajov",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – údaje musia byť primerané, relevantné a obmedzené na rozsah nevyhnutný na daný účel.",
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
                "value": 6,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Integrita a dôvernosť",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – primerané technické a organizačné opatrenia zaručujú bezpečnosť údajov.",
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
                "value": 7,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Zodpovednosť",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – prevádzkovateľ je zodpovedný za dodržiavanie zásad a musí to vedieť preukázať.",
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
                "text": "Najčastejšie sa v praxi porušuje minimalizácia údajov – keď formulár, tabuľka alebo kópia dokladu obsahuje viac údajov, ako účel naozaj vyžaduje.",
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
    "exampleCaption": "Prihláška na interné školenie, ktorá pýta viac, ako je potrebné.",
    "flagsHeading": "Čo je zle",
    "redFlags": [
      {
        "title": "Rodné číslo",
        "text": "Na prihlásenie na školenie nie je potrebné – porušuje minimalizáciu údajov."
      },
      {
        "title": "Adresa trvalého pobytu",
        "text": "Ani tento údaj účel prihlášky nevyžaduje."
      },
      {
        "title": "Použitie na iné účely",
        "text": "Údaje sa získavajú na konkrétny účel, nie „na čokoľvek ďalšie“."
      },
      {
        "title": "Uchovávanie natrvalo",
        "text": "Údaje sa uchovávajú len kým je to potrebné – nie bez obmedzenia."
      }
    ],
    "dos": [
      {
        "text": "Pri každom formulári či tabuľke si položte otázku: potrebujem tento údaj naozaj?"
      },
      {
        "text": "Opravte nesprávne alebo zastarané údaje hneď, ako o tom viete."
      },
      {
        "text": "Údaje, ktoré už na účel nepotrebujete, nechajte vymazať."
      }
    ],
    "donts": [
      {
        "text": "Nezbierajte údaje „pre istotu“, ak ich účel nevyžaduje."
      },
      {
        "text": "Nepoužívajte údaje získané na jeden účel na iný, nesúvisiaci účel."
      },
      {
        "text": "Nenechávajte staré tabuľky s osobnými údajmi na zdieľaných diskoch."
      }
    ],
    "cheatsheet": [
      {
        "text": "Len na určený účel, len v nevyhnutnom rozsahu, len po potrebnú dobu."
      },
      {
        "text": "Údaje musia byť správne a v bezpečí."
      },
      {
        "text": "Za dodržiavanie zásad zodpovedá prevádzkovateľ."
      }
    ],
    "related": [
      "gdpr-pravny-zaklad",
      "gdpr-uchovavanie"
    ]
  },
  {
    "module": "ochrana-osobnych-udajov",
    "slug": "gdpr-pravny-zaklad",
    "title": "Právny základ a účel spracúvania",
    "summary": "Na každé spracúvanie treba právny základ: zákon, zmluvu, verejný záujem, oprávnený záujem, súhlas alebo ochranu života. Ako má vyzerať súhlas a prečo musí byť dodržaný účel.",
    "order": 303,
    "readingMinutes": 6,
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
                "text": "Spracúvanie osobných údajov musí byť zákonné a odôvodnené. Na každý osobný údaj potrebujeme právny titul, o ktorý sa spracúvanie opiera – tzv. právny základ. Ak ho nemáme, údaje spracúvať nemôžeme.",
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
                    "text": "Zákonná povinnosť",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – konkrétny zákon prikazuje alebo umožňuje spracúvať údaje, napríklad zákon o archívoch a registratúrach, Zákonník práce, zákon o štátnej službe, o výkone práce vo verejnom záujme, o zdravotnom a sociálnom poistení, o dani z príjmov, o slobodnom prístupe k informáciám či o sťažnostiach.",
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
                    "text": "Zmluvný vzťah",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – spracúvanie je nevyhnutné na plnenie zmluvy s dotknutou osobou alebo na opatrenia pred jej uzatvorením, napríklad pracovná zmluva, dohoda o vykonaní práce, nájomná zmluva či dohoda o používaní motorového vozidla.",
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
                    "text": "Verejný záujem",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – spracúvanie je nevyhnutné na splnenie úlohy vo verejnom záujme alebo pri výkone verejnej moci.",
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
                "value": 4,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Oprávnený záujem",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – prevádzkovateľ alebo tretia strana sleduje oprávnený záujem, ktorý neprevažuje nad právami dotknutej osoby. Pred spracúvaním treba vykonať test proporcionality. Orgán verejnej moci ho môže použiť len mimo výkonu verejnej moci, napríklad pri kamerovom systéme vo vstupných priestoroch budovy na ochranu majetku a bezpečnosti.",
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
                "value": 5,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Súhlas dotknutej osoby",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – osoba súhlasila so spracúvaním na jeden alebo viac konkrétnych účelov.",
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
                "value": 6,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Životne dôležité záujmy",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – ochrana života alebo zdravia dotknutej či inej osoby, napríklad pri náhlom ohrození.",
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
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Súhlas",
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
                "text": "Súhlas musí byť konkrétny, informovaný, jednoznačne prejavený a poskytnutý slobodne. Prevádzkovateľ musí vedieť preukázať, že ho dotknutá osoba dala. Osoba ho môže kedykoľvek odvolať – odvolanie musí byť také jednoduché ako udelenie a nemá vplyv na spracúvanie pred odvolaním. O tejto možnosti musí byť osoba informovaná vopred.",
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
                    "text": "Písomne",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – podpísaním súhlasu v listinnej podobe.",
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
                    "text": "Ústne",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – súhlas zachytený audiozáznamom, napríklad telefonicky.",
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
                    "text": "Elektronicky",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – aktívnym zaškrtnutím nepredvyplneného políčka v online formulári.",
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
                "value": 4,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Konkludentne",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – napríklad vstupom na verejné podujatie. Pri fotení na podujatiach sa namiesto súhlasu zvyčajne uplatňuje oprávnený alebo verejný záujem.",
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
                "text": "Súhlas si od dotknutej osoby pýtame len vtedy, ak spracúvame jej údaje na právnom základe súhlasu. V opačnom prípade ide o porušenie pravidiel spracúvania osobných údajov.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Účel spracúvania",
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
                "text": "Osobné údaje možno získavať len na vopred určené, konkrétne a legitímne účely a účel musí byť dodržaný po celý čas. Príklady účelov na úrade: výberové konanie, BOZP, mzdová a personálna agenda, žiadosti o sprístupnenie informácií, petície a sťažnosti, zmluvná agenda. Ďalšie spracúvanie na archiváciu vo verejnom záujme, vedecký či historický výskum alebo štatistiku sa za nezlučiteľné nepovažuje.",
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
    "exampleCaption": "Online formulár so súhlasom, ktorý nespĺňa podmienky.",
    "flagsHeading": "Čo je zle",
    "redFlags": [
      {
        "title": "Predvyplnené políčko",
        "text": "Elektronický súhlas vzniká len aktívnym zaškrtnutím prázdneho políčka."
      },
      {
        "title": "Súhlas „na všetky účely“",
        "text": "Súhlas musí byť konkrétny, na jasne určený účel."
      },
      {
        "title": "Chýba poučenie o odvolaní",
        "text": "Osoba musí vopred vedieť, že súhlas môže kedykoľvek odvolať."
      },
      {
        "title": "Zbytočný súhlas",
        "text": "Mzdy sa spracúvajú na základe zákona. Pýtať si súhlas tu je chyba."
      }
    ],
    "dos": [
      {
        "text": "Pred spracúvaním si overte, na akom právnom základe údaje spracúvate."
      },
      {
        "text": "Súhlas si pýtajte len tam, kde je právnym základom práve súhlas."
      },
      {
        "text": "Pri pochybnostiach o právnom základe sa poraďte so zodpovednou osobou."
      }
    ],
    "donts": [
      {
        "text": "Nepoužívajte predvyplnené políčka súhlasu."
      },
      {
        "text": "Nepoužívajte údaje na iný účel, než na aký boli získané."
      },
      {
        "text": "Nepýtajte si súhlas pri agende, ktorú vám ukladá zákon."
      }
    ],
    "cheatsheet": [
      {
        "text": "Bez právneho základu žiadne spracúvanie."
      },
      {
        "text": "Súhlas: konkrétny, informovaný, jednoznačný, slobodný a odvolateľný."
      },
      {
        "text": "Účel sa dodržiava po celý čas spracúvania."
      }
    ],
    "related": [
      "gdpr-zasady",
      "gdpr-prava"
    ]
  },
  {
    "module": "ochrana-osobnych-udajov",
    "slug": "gdpr-uchovavanie",
    "title": "Rozsah, kópie, uchovávanie a výmaz",
    "summary": "Spracúvať len nevyhnutný rozsah, nerobiť nadbytočné kópie dokladov, uchovávať len po potrebnú dobu a bezpečne vymazať údaje, keď účel skončí.",
    "order": 304,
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
                "text": "Spracúvané osobné údaje musia byť primerané, relevantné a obmedzené na nevyhnutný rozsah daný účelom. Nemôžeme spracúvať viac údajov, než účel vyžaduje. Najčastejšie sa spracúvajú titul, meno a priezvisko, dátum narodenia, rodné číslo, adresa pobytu, štátna príslušnosť a číslo občianskeho preukazu.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Kopírovanie dokladov",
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
                "text": "K porušeniu minimalizácie dochádza v praxi najčastejšie pri kopírovaní úradných dokladov. Ak oprávnená osoba kopíruje rodný list, sobášny list, občiansky preukaz a pod., musí vždy zabezpečiť, aby nespracúvala údaje, ktoré nie sú pre účel relevantné a nevyhnutné – a to bez ohľadu na to, na akom právnom základe kopíruje. Údaje, ktoré na účel nepotrebujete, na kópii anonymizujte. Nevytvárajte nadbytočné kópie dokumentov.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Doba uchovávania",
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
                "text": "Osobné údaje sa uchovávajú najviac dovtedy, kým je to potrebné na účel. Dlhšie len na archiváciu vo verejnom záujme, výskum alebo štatistiku s primeranými opatreniami. Prevádzkovateľ dobu uchovávania posudzuje pred spracúvaním a kedykoľvek počas neho.",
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
                    "text": "Po skončení veci",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " (napríklad správneho konania) eviduje zamestnanec spis v príručnej registratúre v kancelárii po lehotu podľa registratúrneho poriadku.",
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
                    "text": "Po uplynutí lehoty",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " odovzdá spis do archívu.",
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
                    "text": "Po odovzdaní do archívu",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " anonymizuje v počítači všetky osobné údaje k danému spisu a zlikviduje všetky fotokópie v tejto veci.",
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
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Výmaz",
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
                "text": "Oprávnená osoba je povinná pravidelne skúmať, či účel spracúvania ešte trvá, a po jeho splnení bez zbytočného odkladu zabezpečiť výmaz. Výmaz musí byť taký, aby sa údaje nedali obnoviť.",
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
                    "text": "Listinné dokumenty",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – skartovací prístroj.",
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
                    "text": "Prenosné médiá",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – fyzická likvidácia.",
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
                    "text": "Elektronické údaje",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – výmaz z informačného systému so zohľadnením záloh, archivačných a registratúrnych lehôt a bezpečného prepísania alebo zneprístupnenia podľa internej bezpečnostnej politiky a IT pokynov.",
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
        ]
      }
    },
    "exampleCaption": "Kópia občianskeho preukazu založená v spise, hoci treba len meno a číslo dokladu.",
    "flagsHeading": "Čo je zle",
    "redFlags": [
      {
        "title": "Nezakryté rodné číslo",
        "text": "Účel ho nevyžaduje, na kópii sa malo anonymizovať."
      },
      {
        "title": "Fotografia a dátum narodenia",
        "text": "Ani tieto údaje na overenie nie sú potrebné."
      },
      {
        "title": "Adresa trvalého pobytu",
        "text": "Ďalší údaj navyše, ktorý sa mal zakryť."
      },
      {
        "title": "Tretia kópia",
        "text": "Nadbytočné kópie dokladov nevytvárame."
      }
    ],
    "dos": [
      {
        "text": "Pred kopírovaním dokladu si ujasnite, ktoré údaje naozaj potrebujete."
      },
      {
        "text": "Nepotrebné údaje na kópii zakryte (anonymizujte)."
      },
      {
        "text": "Po odovzdaní spisu do archívu zlikvidujte fotokópie a anonymizujte údaje v počítači."
      },
      {
        "text": "Papiere skartujte, prenosné médiá odovzdajte na fyzickú likvidáciu."
      }
    ],
    "donts": [
      {
        "text": "Nekopírujte doklady „pre istotu“ a nerobte viac kópií."
      },
      {
        "text": "Neuchovávajte údaje po skončení účelu a lehoty."
      },
      {
        "text": "Nevyhadzujte dokumenty s osobnými údajmi do bežného odpadu ani do zberu papiera."
      }
    ],
    "cheatsheet": [
      {
        "text": "Len nevyhnutný rozsah – zvyšok na kópii anonymizovať."
      },
      {
        "text": "Príručná registratúra → archív → anonymizácia a likvidácia kópií."
      },
      {
        "text": "Výmaz tak, aby sa údaje nedali obnoviť."
      }
    ],
    "related": [
      "gdpr-zasady",
      "gdpr-zabezpecenie"
    ]
  },
  {
    "module": "ochrana-osobnych-udajov",
    "slug": "gdpr-incident",
    "title": "Bezpečnostný incident",
    "summary": "Čo je porušenie ochrany osobných údajov, najčastejšie incidenty, hlásenie zodpovednej osobe do 24 hodín (pri IT incidente súbežne aj IT) a úloha zodpovednej osoby.",
    "order": 305,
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
                "text": "Osobné údaje musia byť chránené pred neoprávneným alebo nezákonným spracúvaním, náhodnou stratou, zničením a poškodením. Porušenie bezpečnosti, ktoré vedie k zničeniu, strate, zmene, neoprávnenému poskytnutiu osobných údajov alebo k neoprávnenému prístupu k nim, sa nazýva bezpečnostný incident.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Najčastejšie incidenty",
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
                    "text": "Únik",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – e-mail s osobnými údajmi odoslaný nesprávnemu adresátovi, dokument zabudnutý v kopírke na chodbe.",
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
                    "text": "Neoprávnený prístup",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – zamestnanec si pozrie údaje, ktoré na prácu nepotrebuje; útočník získa prístup cez napadnutý účet.",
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
                    "text": "Neoprávnená zmena",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – omylom vymazané údaje bez zálohy, nesprávna úprava, ktorá údaje poškodí.",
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
                "value": 4,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Strata alebo krádež",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – notebook alebo USB kľúč bez šifrovania, mobil s kontaktmi či e-mailmi, stratený spis.",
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
                "value": 5,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Neoprávnené zverejnenie",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – napríklad nesprávne anonymizovaná zmluva v CRZ.",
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
                "value": 6,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Fyzická bezpečnosť",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – neuzamknuté spisy voľne prístupné nepovolaným osobám, dokumenty vyhodené do bežného odpadu namiesto skartácie.",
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
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Ako postupovať",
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
                    "text": "1. Nahláste",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " incident zodpovednej osobe bez zbytočného odkladu, najneskôr do 24 hodín (gdpr@vicepremier.gov.sk). Ak má incident povahu IT, súbežne ho nahláste aj IT.",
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
                    "text": "2. Poskytnite súčinnosť",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " zodpovednej osobe pri zdokumentovaní všetkých skutočností. Nič nemažte a nezakrývajte.",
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
                    "text": "3. Úrad oznámi",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " incident s pravdepodobným rizikom pre práva a slobody osôb Úradu na ochranu osobných údajov SR bez zbytočného odkladu, najneskôr do 72 hodín od zistenia. Robí to prostredníctvom zodpovednej osoby.",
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
                "text": "Incident sa hlási aj vtedy, keď sa ho podarilo napraviť. Za nenahlásenie incidentu dozornému orgánu hrozí pokuta až do 10 000 000 eur, za porušenie povinností podľa Nariadenia GDPR až do 20 000 000 eur.",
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
    "exampleCaption": "Odoslaný e-mail so zoznamom žiadateľov – adresát bol vybraný omylom.",
    "flagsHeading": "Čo sa stalo",
    "redFlags": [
      {
        "title": "Nesprávny adresát",
        "text": "Našepkávač ponúkol externú adresu s podobným menom."
      },
      {
        "title": "Príloha s osobnými údajmi",
        "text": "Zoznam žiadateľov s kontaktmi – ide o únik osobných údajov."
      },
      {
        "title": "Odoslané pred chvíľou",
        "text": "Plynie lehota: nahlásiť zodpovednej osobe najneskôr do 24 hodín."
      }
    ],
    "dos": [
      {
        "text": "Incident nahláste zodpovednej osobe hneď, najneskôr do 24 hodín."
      },
      {
        "text": "Ak ide o IT incident (napadnutý účet, vírus, stratený notebook), súbežne informujte IT."
      },
      {
        "text": "Poskytnite zodpovednej osobe všetky informácie a dôkazy."
      }
    ],
    "donts": [
      {
        "text": "Nečakajte, či si chybu niekto všimne."
      },
      {
        "text": "Nemažte e-maily ani súbory, ktoré s incidentom súvisia."
      },
      {
        "text": "Nehlaste incident sami Úradu na ochranu osobných údajov – robí to úrad cez zodpovednú osobu."
      }
    ],
    "cheatsheet": [
      {
        "text": "Zamestnanec → zodpovedná osoba do 24 hodín (+ IT pri IT incidente)."
      },
      {
        "text": "Úrad → Úrad na ochranu osobných údajov SR do 72 hodín."
      },
      {
        "text": "Hlási sa aj incident, ktorý sa podarilo napraviť."
      }
    ],
    "related": [
      "gdpr-zabezpecenie",
      "gdpr-anonymizacia"
    ]
  },
  {
    "module": "ochrana-osobnych-udajov",
    "slug": "gdpr-zabezpecenie",
    "title": "Digitálne a organizačné zabezpečenie",
    "summary": "Desatoro digitálneho a desatoro organizačného zabezpečenia osobných údajov: heslá, zariadenia, e-mail, pracovné systémy, čistý stôl, prístup len pre nevyhnutný okruh osôb.",
    "order": 306,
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
                "text": "Zásada integrity a dôvernosti sa v každodennej práci premieta do jednoduchých pravidiel. Prvé sa týkajú počítačov a e-mailu, druhé kancelárie a papierových dokumentov.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Desatoro digitálneho zabezpečenia",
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
                    "text": "Používajte silné heslá, pre rôzne aplikácie a systémy rôzne.",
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
                    "text": "Nikdy neprezrádzajte svoje heslá.",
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
                    "text": "Chráňte svoj počítač, notebook, tablet aj mobilný telefón.",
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
                "value": 4,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Nepoužívajte verejné zariadenia na pracovné účely.",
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
                "value": 5,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Dajte si pozor na podvodné e-maily a nereagujte na e-mailové výzvy na zmenu hesla.",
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
                "value": 6,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Pri hromadných e-mailoch skryte e-mailové adresy príjemcov.",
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
                "value": 7,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Neposielajte osobné údaje e-mailom bez šifrovania.",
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
                "value": 8,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Nepoužívajte sociálne siete a súkromné e-mailové kontá na pracovné účely.",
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
                "value": 9,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Osobné údaje ukladajte výhradne v pracovných systémoch a aplikáciách a nekopírujte z nich dáta.",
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
                "value": 10,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Priebežne odstraňujte zo svojich zariadení nepotrebné osobné údaje.",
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
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Desatoro organizačného zabezpečenia",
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
                    "text": "Zabezpečte kancelárie a priestory, v ktorých sú osobné údaje.",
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
                    "text": "Dokumenty ukladajte bezpečne.",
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
                    "text": "Evidujte prideľovanie kľúčov a iných prístupových údajov k uzamykateľným priestorom.",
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
                "value": 4,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "K osobným údajom má mať prístup len minimálny nevyhnutný počet osôb.",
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
                "value": 5,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Zabráňte náhodnému odpozorovaniu údajov z papierov, monitorov a iných zobrazovacích zariadení.",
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
                "value": 6,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Zásada čistého stola – nenechávajte dokumenty s osobnými údajmi ležať na stole.",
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
                "value": 7,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Poučte osoby, ktoré smú vstupovať do priestorov s osobnými údajmi.",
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
                "value": 8,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Papierové dokumenty po naskenovaní vkladajte do systémov a aplikácií.",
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
                "value": 9,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Nepotrebné drafty a kópie písomností s osobnými údajmi dôkladne skartujte.",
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
                "value": 10,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Na stretnutiach nenechávajte zariadenia, poznámky a dokumenty bez dozoru a mimo svojho dosahu.",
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
        ]
      }
    },
    "exampleCaption": "Pracovné miesto, od ktorého zamestnanec práve odišiel na obed.",
    "flagsHeading": "Čo je zle",
    "redFlags": [
      {
        "title": "Odomknutá obrazovka",
        "text": "Ktokoľvek okoloidúci vidí a môže upravovať osobné údaje."
      },
      {
        "title": "Dokumenty na stole",
        "text": "Porušená zásada čistého stola – spisy patria do uzamknutej skrine."
      },
      {
        "title": "Heslo na lístku",
        "text": "Heslo sa nikdy nezapisuje a neprezrádza."
      },
      {
        "title": "Kľúč v zámke skrine",
        "text": "Kľúče od uzamykateľných priestorov sa evidujú a nenechávajú voľne."
      }
    ],
    "dos": [
      {
        "text": "Pri odchode od počítača ho uzamknite (Windows + L)."
      },
      {
        "text": "Dokumenty s osobnými údajmi odkladajte do uzamknutej skrine."
      },
      {
        "text": "Pri hromadnom e-maile dávajte adresy príjemcov do skrytej kópie."
      },
      {
        "text": "Osobné údaje ukladajte len v pracovných systémoch."
      }
    ],
    "donts": [
      {
        "text": "Nezapisujte si heslá na papier a nikomu ich neprezrádzajte."
      },
      {
        "text": "Nepoužívajte súkromný e-mail ani sociálne siete na pracovné účely."
      },
      {
        "text": "Nenechávajte zariadenia a dokumenty bez dozoru, ani na stretnutiach."
      }
    ],
    "cheatsheet": [
      {
        "text": "Silné heslá, uzamknutý počítač, čistý stôl."
      },
      {
        "text": "Hromadný e-mail = skrytá kópia."
      },
      {
        "text": "Prístup k údajom len pre tých, ktorí ich potrebujú."
      }
    ],
    "related": [
      "gdpr-incident",
      "gdpr-uchovavanie"
    ]
  },
  {
    "module": "ochrana-osobnych-udajov",
    "slug": "gdpr-anonymizacia",
    "title": "Anonymizácia a sprístupňovanie",
    "summary": "Kedy sa osobné údaje sprístupňujú a kedy anonymizujú: údaje funkcionárov a radových zamestnancov, podpisy, pečiatky, IBAN a povinne zverejňované zmluvy v CRZ.",
    "order": 307,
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
                "text": "Informácie, ktoré sa dotýkajú osobnosti a súkromia fyzickej osoby (písomnosti osobnej povahy, podobizne, obrazové a zvukové záznamy), a osobné údaje spracúvané v informačnom systéme možno sprístupniť len vtedy, ak to ustanovuje osobitný predpis alebo na základe predchádzajúceho súhlasu dotknutej osoby. V ostatných prípadoch je nevyhnutná anonymizácia.",
                "version": 1,
                "format": 0,
                "mode": "normal",
                "style": "",
                "detail": 0
              }
            ]
          },
          {
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Kto a v akom rozsahu",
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
                    "text": "Verejní funkcionári a vedúci zamestnanci",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – pri osobách, ktoré určuje zákon (verejní funkcionári, vedúci štátni zamestnanci, vedúci zamestnanci pri práci vo verejnom záujme), sa sprístupňuje titul, meno, priezvisko, funkcia a deň vymenovania, pracovné zaradenie, miesto výkonu, orgán, plat, odmeny a ďalšie finančné náležitosti za výkon funkcie.",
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
                    "text": "Radoví zamestnanci",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – ich osobné údaje sa nesprístupňujú. Výnimkou je len meno, priezvisko, pracovný e-mail a služobné telefónne číslo, a to len ak to súvisí s plnením pracovných povinností.",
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
                    "text": "Podpisy",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – zamestnancov, vedúcich zamestnancov ani funkcionárov sa nesprístupňujú nikdy.",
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
                "value": 4,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Dovolenka a PN",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – informácia o tom, či je zamestnanec na dovolenke alebo PN, sa nesprístupňuje nikdy.",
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
                "value": 5,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Pečiatky a IBAN",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – na dokumentoch treba vždy anonymizovať pečiatky s identifikačným číslom alebo údajmi fyzickej osoby, podpis a IBAN fyzickej osoby.",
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
            "type": "heading",
            "tag": "h2",
            "version": 1,
            "format": "",
            "indent": 0,
            "direction": "ltr",
            "children": [
              {
                "type": "text",
                "text": "Zmluvy v Centrálnom registri zmlúv",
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
                "text": "Pri povinne zverejňovaných zmluvách sa osobné údaje anonymizujú. Nesprístupňuje sa:",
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
                    "text": "rodné číslo, dátum narodenia, číslo občianskeho preukazu, cestovného pasu alebo iného dokladu totožnosti,",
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
                    "text": "podpisy a adresy trvalého pobytu,",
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
                    "text": "tituly, mená a priezviská osôb, ktoré nie sú zmluvnou stranou (napríklad zamestnanca povereného komunikáciou),",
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
                "value": 4,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "pečiatky s identifikačnými údajmi alebo číslom fyzickej osoby,",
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
                "value": 5,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "IBAN fyzickej osoby, ak nie je súčasťou podnikateľského účtu podľa povahy zmluvy.",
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
                "text": "Rodné číslo je jedným z najpresnejších identifikátorov osoby, jeho zverejnenie predstavuje vysoké riziko zneužitia identity. Úrad na ochranu osobných údajov SR už za neanonymizované zmluvy ukladal pokuty vo výške niekoľko sto až niekoľko tisíc eur.",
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
    "exampleCaption": "Zmluva pripravená na zverejnenie v CRZ, v ktorej zostali neanonymizované údaje.",
    "flagsHeading": "Čo treba anonymizovať",
    "redFlags": [
      {
        "title": "Rodné číslo a dátum narodenia",
        "text": "Najpresnejšie identifikátory – nikdy sa nezverejňujú."
      },
      {
        "title": "Adresa trvalého pobytu",
        "text": "Pri fyzickej osobe sa v CRZ anonymizuje."
      },
      {
        "title": "Kontaktná osoba úradu",
        "text": "Radový zamestnanec nie je zmluvnou stranou – jeho meno sa anonymizuje."
      },
      {
        "title": "IBAN fyzickej osoby",
        "text": "Anonymizuje sa, ak nejde o podnikateľský účet."
      },
      {
        "title": "Podpis a pečiatka s číslom",
        "text": "Podpisy a pečiatky s identifikačným číslom sa nesprístupňujú nikdy."
      }
    ],
    "dos": [
      {
        "text": "Pred zverejnením zmluvy v CRZ skontrolujte každú stranu vrátane príloh a podpisovej strany."
      },
      {
        "text": "Anonymizujte tak, aby sa údaj nedal prečítať ani skopírovať zo súboru."
      },
      {
        "text": "Pri pochybnostiach sa obráťte na zodpovednú osobu ešte pred zverejnením."
      }
    ],
    "donts": [
      {
        "text": "Nezverejňujte podpisy ani pečiatky s identifikačným číslom."
      },
      {
        "text": "Neposkytujte informáciu o tom, že je kolega na dovolenke alebo PN."
      },
      {
        "text": "Nesprístupňujte údaje radových zamestnancov nad rámec služobného kontaktu."
      }
    ],
    "cheatsheet": [
      {
        "text": "Bez osobitného predpisu alebo súhlasu = anonymizovať."
      },
      {
        "text": "Podpisy, PN a dovolenka sa nesprístupňujú nikdy."
      },
      {
        "text": "V CRZ: RČ, dátum narodenia, doklady, adresa, podpisy, pečiatky, IBAN FO."
      }
    ],
    "related": [
      "gdpr-incident",
      "gdpr-prava"
    ]
  },
  {
    "module": "ochrana-osobnych-udajov",
    "slug": "gdpr-prava",
    "title": "Práva dotknutých osôb",
    "summary": "Právo na informácie, prístup, opravu, výmaz, obmedzenie spracúvania, námietku a odvolanie súhlasu – a kam smerovať žiadosti dotknutých osôb.",
    "order": 308,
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
                "text": "Každá dotknutá osoba – občan, žiadateľ, dodávateľ aj zamestnanec úradu – má voči prevádzkovateľovi tieto práva:",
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
                    "text": "Právo na informácie",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – vedieť, kto a prečo jej údaje spracúva.",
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
                    "text": "Právo na prístup",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – byť informovaná o všetkých osobných údajoch, ktoré o nej úrad spracúva, a o účeloch spracúvania.",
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
                    "text": "Právo na opravu",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – nesprávne údaje treba opraviť.",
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
                "value": 4,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Právo na výmaz",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – údaje, ktoré už nie je dôvod spracúvať, treba vymazať.",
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
                "value": 5,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Právo na obmedzenie spracúvania",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – napríklad keď osoba napadne správnosť údajov, úrad obmedzí spracúvanie, kým správnosť overuje.",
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
                "value": 6,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Právo vzniesť námietku",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – používa sa iba pri právnom základe oprávnený záujem a rieši sa prostredníctvom zodpovednej osoby.",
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
                "value": 7,
                "version": 1,
                "format": "",
                "indent": 0,
                "direction": "ltr",
                "children": [
                  {
                    "type": "text",
                    "text": "Právo odvolať súhlas",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – ak sa údaje spracúvajú na právnom základe súhlasu.",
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
                "text": "Uplatnené práva dotknutých osôb rieši úrad prostredníctvom zodpovednej osoby. Ak vám príde takáto žiadosť, bez odkladu ju postúpte na gdpr@vicepremier.gov.sk. Viac informácií pre dotknuté osoby je na vicepremier.gov.sk/ochrana-osobnych-udajov.",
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
    "exampleCaption": "E-mail od občana, ktorý prišiel na pracovnú adresu zamestnanca.",
    "flagsHeading": "Na čo si dať pozor",
    "redFlags": [
      {
        "title": "„Čo o mne evidujete?“",
        "text": "Uplatnenie práva na prístup k osobným údajom."
      },
      {
        "title": "„Vymažte moje údaje“",
        "text": "Žiadosť o výmaz – zamestnanec ju sám nevybavuje."
      },
      {
        "title": "Adresované zamestnancovi",
        "text": "Žiadosť treba bez odkladu postúpiť zodpovednej osobe."
      }
    ],
    "dos": [
      {
        "text": "Žiadosť dotknutej osoby postúpte hneď zodpovednej osobe."
      },
      {
        "text": "Odkážte osobu na informácie na webe úradu."
      },
      {
        "text": "Ak osoba upozorní na nesprávny údaj, informujte zodpovednú osobu a údaj neopravujte svojvoľne bez overenia."
      }
    ],
    "donts": [
      {
        "text": "Neodkladajte žiadosť len preto, že sa netýka vašej agendy."
      },
      {
        "text": "Nemažte údaje na vlastnú päsť na základe e-mailu."
      },
      {
        "text": "Neposielajte údaje osobe bez overenia jej totožnosti."
      }
    ],
    "cheatsheet": [
      {
        "text": "Prístup, oprava, výmaz, obmedzenie, námietka, odvolanie súhlasu."
      },
      {
        "text": "Žiadosti vybavuje úrad cez zodpovednú osobu."
      },
      {
        "text": "gdpr@vicepremier.gov.sk"
      }
    ],
    "related": [
      "gdpr-pojmy",
      "gdpr-pravny-zaklad"
    ]
  }
]

export const questionsModule4: SeedQuestion[] = [
  {
    "topic": "gdpr-pojmy",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Ktorý predpis Európskej únie je základom ochrany osobných údajov?",
    "options": [
      {
        "text": "Nariadenie (EÚ) 2016/679 (GDPR)",
        "correct": true
      },
      {
        "text": "Smernica NIS2 o kybernetickej bezpečnosti",
        "correct": false
      },
      {
        "text": "Nariadenie eIDAS o elektronickej identifikácii",
        "correct": false
      }
    ],
    "explanation": "Základom je Nariadenie GDPR. Na Slovensku ho dopĺňa zákon o ochrane osobných údajov a na úrade Smernica č. 4/2026."
  },
  {
    "topic": "gdpr-pojmy",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kto je dotknutou osobou?",
    "options": [
      {
        "text": "Každá osoba, ktorej osobné údaje sa spracúvajú, vrátane zamestnanca úradu",
        "correct": true
      },
      {
        "text": "Len občan, ktorý úradu podal žiadosť alebo sťažnosť",
        "correct": false
      },
      {
        "text": "Zamestnanec, ktorý osobné údaje pri práci spracúva",
        "correct": false
      }
    ],
    "explanation": "Dotknutou osobou je ten, koho údaje sa spracúvajú. Aj zamestnanec úradu je dotknutou osobou, napríklad v personálnej agende."
  },
  {
    "topic": "gdpr-pojmy",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Kto je sprostredkovateľ?",
    "options": [
      {
        "text": "Osoba, ktorá spracúva osobné údaje za prevádzkovateľa na základe sprostredkovateľskej zmluvy, napríklad externý dodávateľ dochádzkového systému",
        "correct": true
      },
      {
        "text": "Zodpovedná osoba, ktorá dohliada na ochranu osobných údajov",
        "correct": false
      },
      {
        "text": "Úrad na ochranu osobných údajov SR",
        "correct": false
      }
    ],
    "explanation": "Sprostredkovateľ robí pre úrad čiastkové úkony s osobnými údajmi. Bez sprostredkovateľskej zmluvy ich spracúvať nesmie."
  },
  {
    "topic": "gdpr-pojmy",
    "order": 4,
    "difficulty": "medium",
    "multiple": true,
    "question": "Ktoré z týchto činností sú spracúvaním osobných údajov?",
    "options": [
      {
        "text": "Prezeranie papierového spisu s osobnými údajmi",
        "correct": true
      },
      {
        "text": "Skopírovanie zoznamu účastníkov do tabuľky",
        "correct": true
      },
      {
        "text": "Skartovanie dokumentu s osobnými údajmi",
        "correct": true
      },
      {
        "text": "Žiadna z nich, ak sa údaje nespracúvajú v počítači",
        "correct": false
      }
    ],
    "explanation": "Spracúvanie je akákoľvek operácia s osobnými údajmi, v počítači aj na papieri, vrátane prezerania a likvidácie."
  },
  {
    "topic": "gdpr-pojmy",
    "order": 5,
    "difficulty": "hard",
    "multiple": true,
    "question": "Ktoré údaje sú osobnými údajmi?",
    "options": [
      {
        "text": "Lokalizačné údaje služobného mobilu konkrétneho zamestnanca",
        "correct": true
      },
      {
        "text": "Číslo občianskeho preukazu",
        "correct": true
      },
      {
        "text": "Názov a sídlo odboru úradu",
        "correct": false
      }
    ],
    "explanation": "Osobným údajom je čokoľvek, čo vedie alebo môže viesť k identifikácii fyzickej osoby. Názov útvaru sa týka organizácie, nie človeka."
  },
  {
    "topic": "gdpr-pojmy",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Kto zodpovedá za ochranu osobných údajov, ktoré zamestnanec spracúva pri svojej práci?",
    "options": [
      {
        "text": "Zamestnanec ako oprávnená osoba a prevádzkovateľ; zodpovedná osoba dohliada a metodicky usmerňuje",
        "correct": true
      },
      {
        "text": "Zodpovedná osoba, lebo má ochranu osobných údajov na starosti",
        "correct": false
      },
      {
        "text": "IT oddelenie, lebo spravuje systémy, v ktorých sú údaje uložené",
        "correct": false
      }
    ],
    "explanation": "Zodpovedná osoba nezodpovedá za údaje, ktoré spracúvajú zamestnanci. Dohliada, radí a poskytuje súčinnosť."
  },
  {
    "topic": "gdpr-zasady",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Čo hovorí zásada obmedzenia účelu?",
    "options": [
      {
        "text": "Osobné údaje sa môžu získavať len na konkrétne určený účel",
        "correct": true
      },
      {
        "text": "Osobné údaje sa môžu použiť na akýkoľvek účel úradu",
        "correct": false
      },
      {
        "text": "Osobné údaje môže spracúvať len obmedzený počet útvarov",
        "correct": false
      }
    ],
    "explanation": "Účel musí byť určený vopred a údaje sa nesmú použiť na niečo, čo s ním nesúvisí."
  },
  {
    "topic": "gdpr-zasady",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kto zodpovedá za dodržiavanie základných zásad spracúvania?",
    "options": [
      {
        "text": "Prevádzkovateľ",
        "correct": true
      },
      {
        "text": "Úrad na ochranu osobných údajov SR",
        "correct": false
      },
      {
        "text": "Dotknutá osoba",
        "correct": false
      }
    ],
    "explanation": "To je zásada zodpovednosti: prevádzkovateľ musí zásady dodržiavať a vedieť to preukázať."
  },
  {
    "topic": "gdpr-zasady",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "V evidencii je stará adresa zamestnanca, ktorý sa medzitým presťahoval. Ktorú zásadu treba uplatniť?",
    "options": [
      {
        "text": "Zásadu správnosti, údaj treba aktualizovať",
        "correct": true
      },
      {
        "text": "Zásadu obmedzenia uchovávania, údaj treba vymazať",
        "correct": false
      },
      {
        "text": "Zásadu transparentnosti, zamestnanca treba informovať o evidencii",
        "correct": false
      }
    ],
    "explanation": "Spracúvané údaje musia byť správne a podľa potreby aktualizované."
  },
  {
    "topic": "gdpr-zasady",
    "order": 4,
    "difficulty": "medium",
    "multiple": false,
    "question": "Čo znamená zásada integrity a dôvernosti?",
    "options": [
      {
        "text": "Primerané technické a organizačné opatrenia zaručujú bezpečnosť osobných údajov",
        "correct": true
      },
      {
        "text": "Osobné údaje môže vidieť každý zamestnanec úradu, ktorý sa zaviaže mlčanlivosťou",
        "correct": false
      },
      {
        "text": "Osobné údaje sa nesmú nikdy meniť ani opravovať",
        "correct": false
      }
    ],
    "explanation": "Údaje treba chrániť pred neoprávneným spracúvaním, stratou, zničením aj poškodením."
  },
  {
    "topic": "gdpr-zasady",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Formulár na prihlásenie na interné školenie pýta rodné číslo a adresu trvalého pobytu. Ktorú zásadu porušuje?",
    "options": [
      {
        "text": "Zásadu minimalizácie osobných údajov",
        "correct": true
      },
      {
        "text": "Zásadu správnosti",
        "correct": false
      },
      {
        "text": "Zásadu zodpovednosti",
        "correct": false
      }
    ],
    "explanation": "Na prihlásenie na školenie tieto údaje nie sú potrebné. Získavať sa smú len údaje nevyhnutné na účel."
  },
  {
    "topic": "gdpr-zasady",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Na zdieľanom disku je tabuľka uchádzačov z výberového konania, ktoré skončilo pred tromi rokmi, a lehota podľa registratúrneho poriadku uplynula. Ktorá zásada je porušená?",
    "options": [
      {
        "text": "Zásada obmedzenia uchovávania",
        "correct": true
      },
      {
        "text": "Zásada správnosti",
        "correct": false
      },
      {
        "text": "Zásada transparentnosti",
        "correct": false
      }
    ],
    "explanation": "Údaje sa smú uchovávať len dovtedy, kým je to potrebné na účel. Po splnení účelu a uplynutí lehoty sa majú vymazať."
  },
  {
    "topic": "gdpr-pravny-zaklad",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Čo platí, ak na spracúvanie osobných údajov nemáme právny základ?",
    "options": [
      {
        "text": "Osobné údaje nemôžeme spracúvať",
        "correct": true
      },
      {
        "text": "Môžeme ich spracúvať, ak ich nezverejníme",
        "correct": false
      },
      {
        "text": "Môžeme ich spracúvať a zodpovednú osobu informovať dodatočne",
        "correct": false
      }
    ],
    "explanation": "Každé spracúvanie musí stáť na právnom základe. Bez neho je nezákonné."
  },
  {
    "topic": "gdpr-pravny-zaklad",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Plnenie pracovnej zmluvy alebo dohody o vykonaní práce je príkladom ktorého právneho základu?",
    "options": [
      {
        "text": "Zmluvný vzťah",
        "correct": true
      },
      {
        "text": "Súhlas dotknutej osoby",
        "correct": false
      },
      {
        "text": "Oprávnený záujem",
        "correct": false
      }
    ],
    "explanation": "Spracúvanie je nevyhnutné na plnenie zmluvy, ktorej stranou je dotknutá osoba."
  },
  {
    "topic": "gdpr-pravny-zaklad",
    "order": 3,
    "difficulty": "medium",
    "multiple": true,
    "question": "Aký musí byť súhlas dotknutej osoby?",
    "options": [
      {
        "text": "Konkrétny",
        "correct": true
      },
      {
        "text": "Informovaný",
        "correct": true
      },
      {
        "text": "Jednoznačne prejavený a poskytnutý slobodne",
        "correct": true
      },
      {
        "text": "Vopred zaškrtnutý v online formulári",
        "correct": false
      }
    ],
    "explanation": "Elektronický súhlas sa dáva aktívnym zaškrtnutím nepredvyplneného políčka. Predvyplnené políčko súhlasom nie je."
  },
  {
    "topic": "gdpr-pravny-zaklad",
    "order": 4,
    "difficulty": "medium",
    "multiple": false,
    "question": "Dotknutá osoba odvolá súhlas. Čo platí?",
    "options": [
      {
        "text": "Spracúvanie pred odvolaním zostáva zákonné a odvolanie musí byť také jednoduché ako udelenie",
        "correct": true
      },
      {
        "text": "Celé doterajšie spracúvanie sa spätne stáva nezákonným",
        "correct": false
      },
      {
        "text": "Súhlas sa dá odvolať len písomne s úradne overeným podpisom",
        "correct": false
      }
    ],
    "explanation": "Odvolanie pôsobí do budúcnosti. Dotknutá osoba o tom musí byť informovaná ešte pred udelením súhlasu."
  },
  {
    "topic": "gdpr-pravny-zaklad",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Kolega chce adresy z vybavených sťažností použiť na rozoslanie pozvánok na konferenciu úradu. Môže?",
    "options": [
      {
        "text": "Nie, údaje získané na vybavenie sťažností sa nesmú ďalej spracúvať na nezlučiteľný účel",
        "correct": true
      },
      {
        "text": "Áno, ak je konferencia vo verejnom záujme",
        "correct": false
      },
      {
        "text": "Áno, ak pozvánky pošle skrytou kópiou",
        "correct": false
      }
    ],
    "explanation": "Účel spracúvania musí byť dodržaný po celý čas. Pozvánka na konferenciu nie je vybavovanie sťažnosti."
  },
  {
    "topic": "gdpr-pravny-zaklad",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Ktoré ďalšie spracúvanie sa nepovažuje za nezlučiteľné s pôvodným účelom?",
    "options": [
      {
        "text": "Archivácia vo verejnom záujme, vedecký alebo historický výskum a štatistické účely",
        "correct": true
      },
      {
        "text": "Propagácia podujatí úradu",
        "correct": false
      },
      {
        "text": "Poskytnutie údajov inému orgánu na jeho vlastnú agendu",
        "correct": false
      }
    ],
    "explanation": "Nariadenie GDPR tieto účely výslovne pripúšťa, ak sú prijaté primerané záruky."
  },
  {
    "topic": "gdpr-uchovavanie",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Ako sa likviduje prenosné médium (napríklad USB kľúč) s osobnými údajmi?",
    "options": [
      {
        "text": "Fyzickou likvidáciou",
        "correct": true
      },
      {
        "text": "Vymazaním súborov a odovzdaním kolegovi",
        "correct": false
      },
      {
        "text": "Vyhodením do bežného odpadu",
        "correct": false
      }
    ],
    "explanation": "Výmaz musí byť taký, aby sa údaje zo zničeného nosiča nedali obnoviť."
  },
  {
    "topic": "gdpr-uchovavanie",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Ako dlho sa môžu osobné údaje uchovávať?",
    "options": [
      {
        "text": "Najviac dovtedy, kým je to potrebné na účel, na ktorý sa spracúvajú",
        "correct": true
      },
      {
        "text": "Vždy desať rokov od získania",
        "correct": false
      },
      {
        "text": "Kým ich zamestnanec považuje za užitočné",
        "correct": false
      }
    ],
    "explanation": "To je zásada obmedzenia uchovávania. Dlhšie len na archiváciu, výskum alebo štatistiku s primeranými opatreniami."
  },
  {
    "topic": "gdpr-uchovavanie",
    "order": 3,
    "difficulty": "medium",
    "multiple": true,
    "question": "Čo treba zohľadniť pri výmaze elektronických osobných údajov?",
    "options": [
      {
        "text": "Zálohy",
        "correct": true
      },
      {
        "text": "Archivačné a registratúrne lehoty",
        "correct": true
      },
      {
        "text": "Bezpečné prepísanie alebo zneprístupnenie podľa IT pokynov",
        "correct": true
      },
      {
        "text": "Nič, stačí presunúť súbor do koša",
        "correct": false
      }
    ],
    "explanation": "Údaje sa po výmaze nesmú dať obnoviť, a to ani zo záloh."
  },
  {
    "topic": "gdpr-uchovavanie",
    "order": 4,
    "difficulty": "medium",
    "multiple": false,
    "question": "Kde je spis po skončení správneho konania, kým sa odovzdá do archívu?",
    "options": [
      {
        "text": "V príručnej registratúre v kancelárii po lehotu určenú registratúrnym poriadkom",
        "correct": true
      },
      {
        "text": "Hneď po skončení konania sa skartuje",
        "correct": false
      },
      {
        "text": "Na zdieľanom disku prístupnom celému úradu",
        "correct": false
      }
    ],
    "explanation": "Po zániku účelu sa spis eviduje v príručnej registratúre. Po uplynutí lehoty ide do archívu."
  },
  {
    "topic": "gdpr-uchovavanie",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Na overenie totožnosti potrebujete meno a číslo občianskeho preukazu. Ako postupujete?",
    "options": [
      {
        "text": "Kópiu robíte len ak je nevyhnutná a údaje, ktoré účel nevyžaduje, na nej anonymizujete",
        "correct": true
      },
      {
        "text": "Pre istotu skopírujete obe strany preukazu",
        "correct": false
      },
      {
        "text": "Preukaz si odfotíte služobným mobilom",
        "correct": false
      }
    ],
    "explanation": "Nespracúvate viac údajov, než vyžaduje účel. Kópie dokladov sú najčastejšie porušenie zásady minimalizácie."
  },
  {
    "topic": "gdpr-uchovavanie",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Kedy prevádzkovateľ posudzuje dobu uchovávania osobných údajov?",
    "options": [
      {
        "text": "Pred spracúvaním a kedykoľvek počas spracúvania",
        "correct": true
      },
      {
        "text": "Len raz, pri vzniku novej agendy",
        "correct": false
      },
      {
        "text": "Len pri kontrole dozorného orgánu",
        "correct": false
      }
    ],
    "explanation": "Doba uchovávania sa priebežne prehodnocuje. Oprávnená osoba má pravidelne skúmať, či účel ešte trvá."
  },
  {
    "topic": "gdpr-incident",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Čo je bezpečnostný incident pri ochrane osobných údajov?",
    "options": [
      {
        "text": "Porušenie bezpečnosti, ktoré vedie k zničeniu, strate, zmene, neoprávnenému poskytnutiu osobných údajov alebo neoprávnenému prístupu k nim",
        "correct": true
      },
      {
        "text": "Len útok hackera zvonka na systémy úradu",
        "correct": false
      },
      {
        "text": "Len výpadok informačného systému",
        "correct": false
      }
    ],
    "explanation": "Incidentom je aj omyl zamestnanca, strata dokumentu alebo náhodné zmazanie údajov."
  },
  {
    "topic": "gdpr-incident",
    "order": 2,
    "difficulty": "easy",
    "multiple": true,
    "question": "Ktoré situácie sú bezpečnostným incidentom?",
    "options": [
      {
        "text": "E-mail s osobnými údajmi odoslaný omylom nesprávnemu adresátovi",
        "correct": true
      },
      {
        "text": "Strata služobného telefónu",
        "correct": true
      },
      {
        "text": "Dokument s osobnými údajmi zabudnutý v kopírke na chodbe",
        "correct": true
      },
      {
        "text": "Plánovaná zmena hesla na výzvu IT oddelenia",
        "correct": false
      }
    ],
    "explanation": "Únik, strata zariadenia aj voľne dostupný dokument patria medzi najčastejšie incidenty."
  },
  {
    "topic": "gdpr-incident",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Komu oprávnená osoba hlási bezpečnostný incident?",
    "options": [
      {
        "text": "Zodpovednej osobe; ak má incident povahu IT, súbežne aj IT",
        "correct": true
      },
      {
        "text": "Priamo Úradu na ochranu osobných údajov SR",
        "correct": false
      },
      {
        "text": "Nikomu, ak sa údaje podarilo získať späť",
        "correct": false
      }
    ],
    "explanation": "Hlásenie ide priamo zodpovednej osobe. Incident sa hlási aj vtedy, keď sa ho podarilo napraviť."
  },
  {
    "topic": "gdpr-incident",
    "order": 4,
    "difficulty": "medium",
    "multiple": false,
    "question": "Kolega z iného odboru si zo zvedavosti otvorí personálne údaje, ktoré na prácu nepotrebuje. Je to incident?",
    "options": [
      {
        "text": "Áno, ide o neoprávnený prístup k osobným údajom",
        "correct": true
      },
      {
        "text": "Nie, je to zamestnanec úradu",
        "correct": false
      },
      {
        "text": "Nie, ak údaje nikomu neukázal",
        "correct": false
      }
    ],
    "explanation": "Zamestnanec smie pracovať len s údajmi, ktoré potrebuje na plnenie svojich úloh."
  },
  {
    "topic": "gdpr-incident",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Čo urobí zamestnanec po nahlásení incidentu zodpovednej osobe?",
    "options": [
      {
        "text": "Poskytne jej potrebnú súčinnosť pri zdokumentovaní všetkých skutočností",
        "correct": true
      },
      {
        "text": "Incident sám uzavrie, keď škodu napraví",
        "correct": false
      },
      {
        "text": "Zmaže súvisiace e-maily, aby sa údaje ďalej nešírili",
        "correct": false
      }
    ],
    "explanation": "Zodpovedná osoba incident dokumentuje a posúdi, či ho treba oznámiť Úradu na ochranu osobných údajov SR. Zamestnanec jej pri tom poskytne súčinnosť a dôkazy nemaže (sn. 18)."
  },
  {
    "topic": "gdpr-incident",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Zamestnanec omylom vymaže tabuľku s osobnými údajmi a nemá zálohu. Nikto cudzí údaje nevidel. Je to incident?",
    "options": [
      {
        "text": "Áno, strata alebo neoprávnená zmena osobných údajov je incident",
        "correct": true
      },
      {
        "text": "Nie, lebo údaje nikto neoprávnený nevidel",
        "correct": false
      },
      {
        "text": "Len vtedy, ak išlo o osobitnú kategóriu údajov",
        "correct": false
      }
    ],
    "explanation": "Incident nie je len únik. Patrí sem aj zničenie, strata a poškodenie údajov."
  },
  {
    "topic": "gdpr-zabezpecenie",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Čo znamená zásada čistého stola?",
    "options": [
      {
        "text": "Nenechávať dokumenty s osobnými údajmi voľne ležať na stole",
        "correct": true
      },
      {
        "text": "Raz týždenne upratať kanceláriu",
        "correct": false
      },
      {
        "text": "Nemať na stole súkromné veci",
        "correct": false
      }
    ],
    "explanation": "Dokumenty s osobnými údajmi patria pri odchode od stola do uzamknutej skrine alebo zásuvky."
  },
  {
    "topic": "gdpr-zabezpecenie",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kde sa majú ukladať osobné údaje a pracovné dáta?",
    "options": [
      {
        "text": "Výhradne v pracovných systémoch a aplikáciách",
        "correct": true
      },
      {
        "text": "V súkromnom cloude, ak je chránený heslom",
        "correct": false
      },
      {
        "text": "V súkromnej e-mailovej schránke ako záloha",
        "correct": false
      }
    ],
    "explanation": "Súkromné kontá a sociálne siete sa na pracovné účely nepoužívajú a dáta sa z pracovných systémov nekopírujú."
  },
  {
    "topic": "gdpr-zabezpecenie",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Potrebujete poslať e-mailom zoznam s osobnými údajmi. Ako postupujete?",
    "options": [
      {
        "text": "Neposielate ho bez šifrovania",
        "correct": true
      },
      {
        "text": "Stačí do predmetu napísať „Dôverné\"",
        "correct": false
      },
      {
        "text": "Pošlete ho na súkromnú adresu kolegu, ktorý ho potrebuje",
        "correct": false
      }
    ],
    "explanation": "Osobné údaje sa e-mailom neposielajú bez šifrovania."
  },
  {
    "topic": "gdpr-zabezpecenie",
    "order": 4,
    "difficulty": "medium",
    "multiple": false,
    "question": "Kto má mať prístup k osobným údajom?",
    "options": [
      {
        "text": "Len minimálny nevyhnutný počet osôb",
        "correct": true
      },
      {
        "text": "Všetci zamestnanci odboru, ktorý agendu vedie",
        "correct": false
      },
      {
        "text": "Každý, kto má prístup do budovy",
        "correct": false
      }
    ],
    "explanation": "Prístup majú len tí, ktorí údaje potrebujú na svoju prácu."
  },
  {
    "topic": "gdpr-zabezpecenie",
    "order": 5,
    "difficulty": "hard",
    "multiple": true,
    "question": "Na stretnutí odchádzate na prestávku. Čo urobíte?",
    "options": [
      {
        "text": "Zariadenia, poznámky a dokumenty si zoberiete alebo ich nenecháte bez dozoru",
        "correct": true
      },
      {
        "text": "Uzamknete obrazovku počítača",
        "correct": true
      },
      {
        "text": "Necháte notebook otvorený, v miestnosti sú len kolegovia",
        "correct": false
      }
    ],
    "explanation": "Na stretnutiach sa zariadenia ani dokumenty nenechávajú bez dozoru a mimo dosahu."
  },
  {
    "topic": "gdpr-zabezpecenie",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Dokumenty ste naskenovali a zostali vám pracovné drafty s osobnými údajmi. Čo s nimi?",
    "options": [
      {
        "text": "Naskenované dokumenty vložíte do systému a nepotrebné drafty a kópie dôkladne skartujete",
        "correct": true
      },
      {
        "text": "Drafty dáte do zberu papiera",
        "correct": false
      },
      {
        "text": "Necháte si ich v zásuvke pre prípad potreby",
        "correct": false
      }
    ],
    "explanation": "Nepotrebné drafty a kópie s osobnými údajmi sa skartujú. Vyhodenie do bežného odpadu je incident."
  },
  {
    "topic": "gdpr-anonymizacia",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kedy možno sprístupniť osobné údaje fyzickej osoby spracúvané v informačnom systéme?",
    "options": [
      {
        "text": "Ak to ustanovuje osobitný predpis alebo na základe predchádzajúceho súhlasu dotknutej osoby; inak sa anonymizujú",
        "correct": true
      },
      {
        "text": "Vždy, keď o ne niekto požiada podľa zákona o slobodnom prístupe k informáciám",
        "correct": false
      },
      {
        "text": "Vždy, keď o ne požiada novinár",
        "correct": false
      }
    ],
    "explanation": "Bez osobitného predpisu alebo súhlasu treba údaje pred sprístupnením anonymizovať."
  },
  {
    "topic": "gdpr-anonymizacia",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Prečo je zverejnenie rodného čísla obzvlášť nebezpečné?",
    "options": [
      {
        "text": "Je jedným z najpresnejších identifikátorov osoby a hrozí zneužitie identity",
        "correct": true
      },
      {
        "text": "Lebo z neho možno zistiť zdravotný stav",
        "correct": false
      },
      {
        "text": "Lebo je zároveň číslom bankového účtu",
        "correct": false
      }
    ],
    "explanation": "Rodné číslo jednoznačne identifikuje osobu, preto jeho únik predstavuje vysoké riziko."
  },
  {
    "topic": "gdpr-anonymizacia",
    "order": 3,
    "difficulty": "medium",
    "multiple": true,
    "question": "Ktoré údaje vedúceho štátneho zamestnanca sa sprístupňujú?",
    "options": [
      {
        "text": "Titul, meno, priezvisko a funkcia",
        "correct": true
      },
      {
        "text": "Plat, odmeny a ďalšie finančné náležitosti za výkon funkcie",
        "correct": true
      },
      {
        "text": "Podpis",
        "correct": false
      },
      {
        "text": "Informácia o tom, že je práve na PN",
        "correct": false
      }
    ],
    "explanation": "Pri taxatívne určených osobách zákon sprístupnenie týchto údajov ukladá. Podpis a PN sa nesprístupňujú nikdy."
  },
  {
    "topic": "gdpr-anonymizacia",
    "order": 4,
    "difficulty": "medium",
    "multiple": false,
    "question": "V zmluve na zverejnenie v CRZ je uvedený bežný zamestnanec, ktorý je poverený komunikáciou s druhou stranou. Čo s jeho menom?",
    "options": [
      {
        "text": "Anonymizuje sa, lebo nie je zmluvnou stranou",
        "correct": true
      },
      {
        "text": "Zverejní sa, lebo ide o pracovný kontakt",
        "correct": false
      },
      {
        "text": "Zverejní sa len bez titulu",
        "correct": false
      }
    ],
    "explanation": "Tituly, mená a priezviská osôb, ktoré nie sú zmluvnou stranou, sa v CRZ nesprístupňujú."
  },
  {
    "topic": "gdpr-anonymizacia",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Na dokumente je pečiatka s identifikačným číslom. Čo s ňou?",
    "options": [
      {
        "text": "Pred sprístupnením sa anonymizuje, aj pri zmluvách v CRZ",
        "correct": true
      },
      {
        "text": "Ponechá sa, je to úradná pečiatka",
        "correct": false
      },
      {
        "text": "Anonymizuje sa len pri dokumentoch mimo CRZ",
        "correct": false
      }
    ],
    "explanation": "Pečiatky s identifikačným číslom alebo údajmi fyzickej osoby sa anonymizujú vždy."
  },
  {
    "topic": "gdpr-anonymizacia",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Čo hrozí, ak sa zmluva v CRZ zverejní nesprávne anonymizovaná?",
    "options": [
      {
        "text": "Ide o bezpečnostný incident a Úrad na ochranu osobných údajov SR už za to ukladal pokuty",
        "correct": true
      },
      {
        "text": "Nič, CRZ je verejný register",
        "correct": false
      },
      {
        "text": "Len oprava zmluvy, incident to nie je",
        "correct": false
      }
    ],
    "explanation": "Zverejnenie nesprávne anonymizovanej zmluvy je neoprávnené zverejnenie. Pokuty boli v rádoch stoviek až tisícov eur."
  },
  {
    "topic": "gdpr-prava",
    "order": 1,
    "difficulty": "easy",
    "multiple": true,
    "question": "Ktoré sú práva dotknutej osoby?",
    "options": [
      {
        "text": "Právo na prístup k osobným údajom",
        "correct": true
      },
      {
        "text": "Právo na opravu osobných údajov",
        "correct": true
      },
      {
        "text": "Právo na výmaz osobných údajov",
        "correct": true
      },
      {
        "text": "Právo určiť, ktorý zamestnanec bude jej žiadosť vybavovať",
        "correct": false
      }
    ],
    "explanation": "Práva dotknutých osôb sú zhrnuté aj na vicepremier.gov.sk/ochrana-osobnych-udajov."
  },
  {
    "topic": "gdpr-prava",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kde sa dotknuté osoby dozvedia, ako úrad spracúva ich osobné údaje?",
    "options": [
      {
        "text": "Na webe úradu v časti Ochrana osobných údajov",
        "correct": true
      },
      {
        "text": "Len osobne na podateľni",
        "correct": false
      },
      {
        "text": "Na webe Úradu na ochranu osobných údajov SR",
        "correct": false
      }
    ],
    "explanation": "Úrad plní informačnú povinnosť zverejnením informácií na vicepremier.gov.sk/ochrana-osobnych-udajov."
  },
  {
    "topic": "gdpr-prava",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Občan namieta, že úrad o ňom vedie nesprávne údaje. Čo môže žiadať?",
    "options": [
      {
        "text": "Obmedzenie spracúvania, kým úrad overuje správnosť údajov",
        "correct": true
      },
      {
        "text": "Okamžitý výmaz všetkých svojich údajov bez overenia",
        "correct": false
      },
      {
        "text": "Nič, kým nepodá súdnu žalobu",
        "correct": false
      }
    ],
    "explanation": "Pri spochybnení správnosti úrad obmedzí spracúvanie na čas overenia a nesprávne údaje opraví."
  },
  {
    "topic": "gdpr-prava",
    "order": 4,
    "difficulty": "medium",
    "multiple": false,
    "question": "Dostanete od občana žiadosť o výmaz jeho údajov. Ako postupujete?",
    "options": [
      {
        "text": "Bez odkladu ju postúpite zodpovednej osobe",
        "correct": true
      },
      {
        "text": "Údaje hneď sami vymažete",
        "correct": false
      },
      {
        "text": "Žiadosť odložíte, ak sa netýka vašej agendy",
        "correct": false
      }
    ],
    "explanation": "Uplatnené práva dotknutých osôb rieši úrad prostredníctvom zodpovednej osoby."
  },
  {
    "topic": "gdpr-prava",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Kedy sa uplatňuje právo odvolať súhlas?",
    "options": [
      {
        "text": "Keď sa osobné údaje spracúvajú na právnom základe súhlasu",
        "correct": true
      },
      {
        "text": "Pri akomkoľvek spracúvaní vrátane plnenia zákonnej povinnosti",
        "correct": false
      },
      {
        "text": "Len pri údajoch zverejnených v CRZ",
        "correct": false
      }
    ],
    "explanation": "Ak úrad spracúva údaje napríklad na základe zákona, súhlas nebol podmienkou a nedá sa ani odvolať."
  },
  {
    "topic": "gdpr-prava",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Čo zahŕňa právo na prístup k osobným údajom?",
    "options": [
      {
        "text": "Byť informovaný o všetkých osobných údajoch, ktoré úrad o osobe spracúva, a o účeloch spracúvania",
        "correct": true
      },
      {
        "text": "Právo nahliadnuť do celého spisu vrátane údajov iných osôb",
        "correct": false
      },
      {
        "text": "Právo na prístup do informačných systémov úradu",
        "correct": false
      }
    ],
    "explanation": "Prístup sa týka údajov o samotnej dotknutej osobe, nie údajov iných osôb ani samotných systémov."
  }
]

// Pevný záverečný test zodpovednej osoby – vždy týchto 20 otázok (1 bod za otázku)
export const finalQuestionsModule4: SeedFinalQuestion[] = [
  {
    "final": "ochrana-osobnych-udajov",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kto je prevádzkovateľom osobných údajov?",
    "options": [
      {
        "text": "Úrad podpredsedu vlády Slovenskej republiky pre Plán obnovy a znalostnú ekonomiku",
        "correct": true
      },
      {
        "text": "Úrad na ochranu osobných údajov Slovenskej republiky",
        "correct": false
      },
      {
        "text": "Každý externý dodávateľ informačných technológií",
        "correct": false
      }
    ],
    "explanation": "Prevádzkovateľom je úrad. Úrad na ochranu osobných údajov je dozorný orgán a externý dodávateľ môže byť nanajvýš sprostredkovateľ (sn. 4, 5)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Ktorý interný predpis upravuje ochranu osobných údajov na úrade?",
    "options": [
      {
        "text": "Smernica č. 1/2026 o registratúrnom poriadku",
        "correct": false
      },
      {
        "text": "Smernica č. 4/2026 o ochrane osobných údajov",
        "correct": true
      },
      {
        "text": "Metodický pokyn o zverejňovaní zmlúv v CRZ",
        "correct": false
      }
    ],
    "explanation": "Ochranu osobných údajov na úrade upravuje Smernica č. 4/2026, popri Nariadení GDPR a zákone o ochrane osobných údajov. Od 1. januára 2027 platí nový zákon č. 339/2026 Z. z. o ochrane osobných údajov, ktorý nahrádza zákon č. 18/2018 Z. z. (sn. 2)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 3,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kto je oprávnenou osobou?",
    "options": [
      {
        "text": "Každý zamestnanec úradu, ktorý spracúva osobné údaje v rozsahu nevyhnutnom na plnenie svojich služobných alebo pracovných úloh",
        "correct": true
      },
      {
        "text": "Zamestnanec poverený vedením registratúrneho denníka a archívu",
        "correct": false
      },
      {
        "text": "Vedúci zamestnanec, ktorý podpisuje sprostredkovateľské zmluvy",
        "correct": false
      }
    ],
    "explanation": "Oprávnenou osobou je každý zamestnanec, ktorý pri práci spracúva osobné údaje, nielen vybrané funkcie (sn. 6)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 4,
    "difficulty": "easy",
    "multiple": false,
    "question": "Ako sa likvidujú listinné dokumenty po výmaze osobných údajov?",
    "options": [
      {
        "text": "Odovzdaním do triedeného papierového zberu po prečiarknutí identifikačných údajov",
        "correct": false
      },
      {
        "text": "Uložením do zapečatenej obálky v príručnej registratúre",
        "correct": false
      },
      {
        "text": "Skartovacím prístrojom tak, aby sa nedali obnoviť",
        "correct": true
      }
    ],
    "explanation": "Výmaz sa musí vykonať tak, aby sa údaje nedali obnoviť. Pri listinách to znamená skartovací prístroj (sn. 17)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 5,
    "difficulty": "easy",
    "multiple": false,
    "question": "Čo sa pri hromadných e-mailoch vyžaduje v rámci digitálneho zabezpečenia ochrany osobných údajov?",
    "options": [
      {
        "text": "Skryť e-mailové adresy príjemcov",
        "correct": true
      },
      {
        "text": "Uviesť všetky adresy v poli na kópiu pre kontrolu doručenia",
        "correct": false
      },
      {
        "text": "Odoslať zoznam príjemcov v prílohe bez hesla",
        "correct": false
      }
    ],
    "explanation": "Pri hromadných e-mailoch treba adresy príjemcov skryť, teda použiť skrytú kópiu (sn. 21)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 6,
    "difficulty": "easy",
    "multiple": false,
    "question": "V akej lehote musí oprávnená osoba nahlásiť bezpečnostný incident zodpovednej osobe?",
    "options": [
      {
        "text": "Do 72 hodín od zistenia incidentu",
        "correct": false
      },
      {
        "text": "Bez zbytočného odkladu, najneskôr do 24 hodín",
        "correct": true
      },
      {
        "text": "Najneskôr do konca nasledujúceho pracovného dňa",
        "correct": false
      }
    ],
    "explanation": "Zamestnanec hlási incident zodpovednej osobe bez zbytočného odkladu, najneskôr do 24 hodín. Lehota 72 hodín platí pre oznámenie úradu dozornému orgánu (sn. 5, 19)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 7,
    "difficulty": "easy",
    "multiple": false,
    "question": "V akej lehote oznamuje prevádzkovateľ (prostredníctvom zodpovednej osoby) porušenie ochrany osobných údajov s pravdepodobným rizikom Úradu na ochranu osobných údajov SR?",
    "options": [
      {
        "text": "Najneskôr do 24 hodín od nahlásenia zamestnancom",
        "correct": false
      },
      {
        "text": "Do 48 hodín od prijatia stanoviska IT oddelenia",
        "correct": false
      },
      {
        "text": "Bez zbytočného odkladu, najneskôr do 72 hodín od zistenia",
        "correct": true
      }
    ],
    "explanation": "Ak incident pravdepodobne ohrozuje práva a slobody ľudí, úrad ho oznámi dozornému orgánu najneskôr do 72 hodín od zistenia (sn. 19)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 8,
    "difficulty": "medium",
    "multiple": false,
    "question": "Kto je kontaktným miestom pre hlásenie bezpečnostných incidentov a uplatnených práv dotknutých osôb?",
    "options": [
      {
        "text": "Zodpovedná osoba",
        "correct": true
      },
      {
        "text": "Podateľňa a registratúrne stredisko",
        "correct": false
      },
      {
        "text": "Bezpečnostný manažér pre fyzickú ochranu objektu",
        "correct": false
      }
    ],
    "explanation": "Zodpovedná osoba je kontaktom pre hlásenie bezpečnostných incidentov aj uplatnených práv dotknutých osôb (sn. 5)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 9,
    "difficulty": "medium",
    "multiple": false,
    "question": "Ktorý údaj patrí medzi osobitnú kategóriu osobných údajov?",
    "options": [
      {
        "text": "Dátum vzniku služobného pomeru a pracovné zaradenie",
        "correct": false
      },
      {
        "text": "Informácie o zdravotnom stave",
        "correct": true
      },
      {
        "text": "Služobné telefónne číslo pridelené zamestnancovi",
        "correct": false
      }
    ],
    "explanation": "Osobitnú kategóriu tvoria citlivé údaje, napríklad zdravotný stav, rasový pôvod, politické názory či členstvo v odboroch (sn. 3)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 10,
    "difficulty": "medium",
    "multiple": false,
    "question": "Kedy je IBAN osobným údajom?",
    "options": [
      {
        "text": "Vždy, ak je evidovaný v informačnom systéme prevádzkovateľa",
        "correct": false
      },
      {
        "text": "Len vtedy, ak ide o účet vedený v zahraničí",
        "correct": false
      },
      {
        "text": "Ak ide o účet fyzickej osoby",
        "correct": true
      }
    ],
    "explanation": "IBAN fyzickej osoby je osobný údaj, preto sa pri sprístupňovaní a v CRZ anonymizuje, ak nie je súčasťou podnikateľského účtu podľa povahy zmluvy. IBAN právnickej osoby osobným údajom nie je (sn. 24, 25)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 11,
    "difficulty": "medium",
    "multiple": false,
    "question": "Kedy sa samostatná e-mailová adresa považuje za osobný údaj?",
    "options": [
      {
        "text": "Len vtedy, keď z nej možno identifikovať konkrétnu fyzickú osobu",
        "correct": true
      },
      {
        "text": "Vždy, ak obsahuje doménu orgánu verejnej moci",
        "correct": false
      },
      {
        "text": "Len vtedy, ak je vedená v poštovom klientovi mimo pracovnej siete",
        "correct": false
      }
    ],
    "explanation": "Adresa typu meno.priezvisko@vicepremier.gov.sk identifikuje osobu, a preto je osobným údajom. Všeobecná adresa útvaru ním nie je (sn. 3)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 12,
    "difficulty": "medium",
    "multiple": false,
    "question": "Čo platí o sprístupňovaní podpisov zamestnancov, vedúcich zamestnancov alebo funkcionárov?",
    "options": [
      {
        "text": "Sprístupňujú sa v rozsahu nevyhnutnom na overenie pravosti rozhodnutia",
        "correct": false
      },
      {
        "text": "Nikdy sa nesprístupňujú",
        "correct": true
      },
      {
        "text": "Sprístupňujú sa len pri zmluvách zverejňovaných mimo registra zmlúv",
        "correct": false
      }
    ],
    "explanation": "Podpisy zamestnancov, vedúcich zamestnancov ani funkcionárov sa nikdy nesprístupňujú, ani pri zmluvách v CRZ (sn. 24, 25)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 13,
    "difficulty": "medium",
    "multiple": false,
    "question": "Čo platí o sprístupňovaní informácií o tom, či je zamestnanec na dovolenke alebo PN?",
    "options": [
      {
        "text": "Sprístupňujú sa len na základe súhlasu priameho nadriadeného",
        "correct": false
      },
      {
        "text": "Sprístupňujú sa v súhrnnej podobe pri vybavovaní žiadostí o informácie",
        "correct": false
      },
      {
        "text": "Nikdy sa nesprístupňujú",
        "correct": true
      }
    ],
    "explanation": "Informácia o dovolenke alebo PN zamestnanca sa nesprístupňuje nikdy (sn. 24)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 14,
    "difficulty": "medium",
    "multiple": false,
    "question": "Aký je postup pri kopírovaní úradných dokladov (napr. občianskeho preukazu, rodného alebo sobášneho listu)?",
    "options": [
      {
        "text": "Vyhotoviť jednu pracovnú kópiu pre príručný spis a doplniť ju o účel spracúvania",
        "correct": false
      },
      {
        "text": "Vždy zabezpečiť, aby sa nespracúvali údaje, ktoré nie sú relevantné a nevyhnutné na účel, a nevytvárať nadbytočné kópie",
        "correct": true
      },
      {
        "text": "Uložiť sken dokladu v šifrovanej zložke do ukončenia registratúrnej lehoty",
        "correct": false
      }
    ],
    "explanation": "Kopírovanie dokladov je najčastejšie porušenie zásady minimalizácie. Údaje, ktoré účel nevyžaduje, treba na kópii anonymizovať a kópie zbytočne nerobiť (sn. 14, 15)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 15,
    "difficulty": "hard",
    "multiple": false,
    "question": "Aký je postup po odovzdaní spisu do archívu?",
    "options": [
      {
        "text": "Anonymizovať v počítači všetky osobné údaje vo vzťahu ku konkrétnemu spisu a zlikvidovať všetky vyhotovené fotokópie v tejto veci",
        "correct": true
      },
      {
        "text": "Ponechať fotokópie v príručnej registratúre pre prípad doplnenia spisu",
        "correct": false
      },
      {
        "text": "Ponechať elektronickú evidenciu v pôvodnom rozsahu až do vyradenia archívneho fondu",
        "correct": false
      }
    ],
    "explanation": "Po odovzdaní spisu do archívu zanikol účel spracúvania na útvare. Údaje v počítači sa anonymizujú a fotokópie zlikvidujú (sn. 16)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 16,
    "difficulty": "hard",
    "multiple": false,
    "question": "Kedy môže orgán verejnej moci použiť oprávnený záujem ako právny základ?",
    "options": [
      {
        "text": "Pri každom spracúvaní, pri ktorom nie je výslovne ustanovená zákonná povinnosť",
        "correct": false
      },
      {
        "text": "Len mimo výkonu verejnej moci a po vykonaní testu proporcionality",
        "correct": true
      },
      {
        "text": "Namiesto súhlasu dotknutej osoby pri akomkoľvek internom zázname",
        "correct": false
      }
    ],
    "explanation": "Oprávnený záujem vyžaduje vopred test proporcionality a úrad ho môže použiť len mimo výkonu verejnej moci, napríklad pri kamerách vo vstupných priestoroch (sn. 11)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 17,
    "difficulty": "hard",
    "multiple": false,
    "question": "Čo platí o vyžiadaní súhlasu dotknutej osoby?",
    "options": [
      {
        "text": "Pýta sa len vtedy, ak sa osobné údaje spracúvajú na právnom základe súhlasu; inak ide o porušenie pravidiel spracúvania osobných údajov",
        "correct": true
      },
      {
        "text": "Pýta sa vždy, ak ide o spracúvanie údajov mimo registra zmlúv",
        "correct": false
      },
      {
        "text": "Pýta sa len pri prenosných nosičoch a elektronických formulároch",
        "correct": false
      }
    ],
    "explanation": "Súhlas je len jeden z právnych základov. Ak sa údaje spracúvajú napríklad na základe zákona, pýtať si súhlas je chyba (sn. 12)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 18,
    "difficulty": "hard",
    "multiple": false,
    "question": "Ktoré údaje bežných radových zamestnancov možno výnimočne sprístupniť?",
    "options": [
      {
        "text": "Pracovné zaradenie, útvar a rozsah pracovnej náplne",
        "correct": false
      },
      {
        "text": "Meno, priezvisko a úradný kontakt na overenie podpisového práva",
        "correct": false
      },
      {
        "text": "Meno, priezvisko, pracovný e-mail a služobné telefónne číslo, len ak to súvisí s plnením ich pracovných povinností",
        "correct": true
      }
    ],
    "explanation": "Súkromné osobné údaje zamestnancov sa nesprístupňujú. Služobné kontaktné údaje (meno, priezvisko, pracovný e-mail a služobné telefónne číslo) možno poskytnúť len v nevyhnutnom rozsahu a vtedy, ak to priamo súvisí s ich pracovnou agendou alebo komunikáciou navonok (sn. 24)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 19,
    "difficulty": "hard",
    "multiple": false,
    "question": "Čo sa pri povinne zverejňovaných zmluvách v CRZ nesprístupňuje?",
    "options": [
      {
        "text": "Rodné číslo, dátum narodenia, čísla dokladov totožnosti, podpisy, adresy trvalého pobytu, údaje fyzických osôb, ktoré nie sú zmluvnou stranou, pečiatky s identifikačnými údajmi/číslom FO a IBAN FO (ak nie je súčasťou podnikateľského účtu podľa povahy zmluvy)",
        "correct": true
      },
      {
        "text": "Len rodné číslo, číslo občianskeho preukazu a podpis štatutárneho orgánu",
        "correct": false
      },
      {
        "text": "Všetky identifikačné údaje zmluvných strán vrátane obchodného mena, IČO a názvu úradu",
        "correct": false
      }
    ],
    "explanation": "Pri zverejňovaní zmlúv v CRZ treba chrániť osobné údaje fyzických osôb. Anonymizuje sa preto napríklad rodné číslo, dátum narodenia, číslo dokladu, podpis či adresa bydliska (sn. 25)."
  },
  {
    "final": "ochrana-osobnych-udajov",
    "order": 20,
    "difficulty": "hard",
    "multiple": false,
    "question": "Aké horné hranice pokút sú uvedené za nenahlásenie incidentu a za porušenie povinností podľa Nariadenia GDPR?",
    "options": [
      {
        "text": "Až do 5 000 000 Eur za nenahlásenie incidentu a až do 10 000 000 Eur za porušenie povinností",
        "correct": false
      },
      {
        "text": "Až do 10 000 000 Eur za nenahlásenie incidentu a až do 20 000 000 Eur za porušenie povinností",
        "correct": true
      },
      {
        "text": "Až do 20 000 000 Eur za nenahlásenie incidentu a až do 40 000 000 Eur za porušenie povinností",
        "correct": false
      }
    ],
    "explanation": "Za nenahlásenie incidentu hrozí pokuta až 10 000 000 eur, za porušenie povinností podľa Nariadenia GDPR až 20 000 000 eur (sn. 19)."
  }
]
