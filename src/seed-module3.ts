// Modul 3 – Ochrana informácií a povinnosti zamestnanca. Generované z dokumentu „Modul 3 – … (návrh)“ (1. 12. 2026).
import type { SeedTopic } from './seed-data'
import type { SeedQuestion } from './seed-questions'

export const topicsModule3: SeedTopic[] = [
  {
    "module": "ochrana-informacii",
    "slug": "klasifikacia",
    "title": "Klasifikácia informácií",
    "summary": "Nie každá informácia úradu je verejná. Ako rozoznať, akú ochranu dokument potrebuje, a čo z toho vyplýva pre e-mail, tlač a zdieľanie.",
    "order": 201,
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
                "text": "Každý dokument má úroveň citlivosti. Od nej závisí, komu ho smiete poslať, kam ho uložiť a ako ho zničiť. Úroveň určuje autor dokumentu. Keď si nie ste istí, zvoľte vyššiu a opýtajte sa nadriadeného.",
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
                "text": "Tri úrovne v bežnej práci",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": ":",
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
                    "text": "Verejné",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – príklady: tlačové správy, zverejnené zmluvy, obsah webu; kto ich smie vidieť: ktokoľvek; e-mail mimo úradu: áno; tlač: bez obmedzení; likvidácia: bežný papier",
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
                    "text": "Interné",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – príklady: interné postupy, zápisnice z porád, organizačné pokyny; kto ich smie vidieť: zamestnanci úradu; e-mail mimo úradu: len keď to vyžaduje práca; tlač: vyzdvihnúť hneď; likvidácia: skartovačka",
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
                    "text": "Citlivé",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – príklady: osobné údaje, bezpečnostná dokumentácia, rozpracované rozhodnutia, ponuky vo verejnom obstarávaní; kto ich smie vidieť: len tí, ktorí ich potrebujú na prácu; e-mail mimo úradu: len chránene; tlač: zabezpečená tlač, nikdy nenechať v tlačiarni; likvidácia: skartovačka, spisy podľa registratúrneho poriadku",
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
                "text": "Utajované skutočnosti sú iný svet.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Zákon č. 215/2004 Z. z. pozná štyri stupne utajenia: Vyhradené, Dôverné, Tajné a Prísne tajné. Pracovať s nimi smie len oprávnená osoba, a nikdy nie v bežnom e-maile, na OneDrive či na služobnom notebooku. Ak by ste na takýto dokument narazili mimo určeného režimu, nič s ním nerobte a hneď to nahláste.",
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
                "text": "Pozor na slovo „dôverné“.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Keď interný dokument označíte „DÔVERNÉ“, môže to pôsobiť ako zákonný stupeň utajenia. Pre bežné citlivé dokumenty preto používajte označenie, ktoré určuje smernica úradu.",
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
                "text": "Verejné neznamená „môžem to poslať komukoľvek sám“.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Úrad sprístupňuje informácie podľa zákona o slobodnom prístupe k informáciám (č. 211/2000 Z. z.). Žiadosti však vybavuje určený útvar podľa postupu, nie jednotlivec z vlastnej iniciatívy. Keď vás o dokument požiada novinár alebo neznámy človek, odkážte ho na tento postup.",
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
    "exampleCaption": "Priečinok so štyrmi dokumentmi a ich označeniami; jeden je zdieľaný „Všetkým“.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Neoznačený dokument s osobnými údajmi",
        "text": "Zoznam zamestnancov s rodnými číslami nemá žiadne označenie, takže s ním každý zaobchádza ako s bežným súborom."
      },
      {
        "title": "Citlivý dokument v priečinku pre všetkých",
        "text": "Bezpečnostná správa leží v priečinku, ku ktorému má prístup celý úrad aj externisti."
      },
      {
        "title": "„DÔVERNÉ“ na internom dokumente",
        "text": "Zápisnica z porady je označená ako utajovaná skutočnosť, hoci ňou nie je – mätie to aj ľudí, aj pravidlá."
      },
      {
        "title": "Verejná prezentácia s internými poznámkami",
        "text": "Snímky pre konferenciu majú v poznámkach rozpočet a mená, ktoré sa na verejnosť nemajú dostať."
      }
    ],
    "dos": [
      {
        "text": "Pri každom novom dokumente sa opýtajte: kto ho smie vidieť?"
      },
      {
        "text": "Citlivé dokumenty označte a ukladajte len tam, kam majú prístup ľudia, ktorí ich potrebujú."
      },
      {
        "text": "Pri pochybnosti zvoľte vyššiu úroveň a opýtajte sa nadriadeného."
      }
    ],
    "donts": [
      {
        "text": "Neposielajte interné a citlivé dokumenty „pre istotu“ celému oddeleniu."
      },
      {
        "text": "Nepoužívajte označenie „Dôverné“ ani „Tajné“ pre bežné dokumenty."
      },
      {
        "text": "Nevybavujte žiadosti o informácie zvonka sami – odkážte na určený postup."
      }
    ],
    "cheatsheet": [
      {
        "text": "Úroveň citlivosti určuje, čo s dokumentom smiete."
      },
      {
        "text": "Keď neviete, zvoľte prísnejšie."
      },
      {
        "text": "Utajované skutočnosti nikdy do bežných systémov."
      }
    ],
    "related": [
      "osobne-udaje",
      "udaje",
      "zakonne-povinnosti"
    ]
  },
  {
    "module": "ochrana-informacii",
    "slug": "osobne-udaje",
    "title": "Osobné údaje v praxi",
    "summary": "Čo všetko je osobný údaj, prečo platí „len toľko, koľko treba“ a čo urobiť, keď údaje omylom odídu zlému človeku.",
    "order": 202,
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
                "text": "Osobný údaj je viac, než si myslíte.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Je to akákoľvek informácia, podľa ktorej sa dá zistiť, o koho ide: meno, služobný e-mail v tvare meno.priezvisko, telefón, fotka, hlasový záznam, ŠPZ, IP adresa. Aj „vedúca oddelenia X“ je osobný údaj, keď je taká len jedna.",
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
                "text": "Niektoré údaje sú obzvlášť citlivé.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Zdravotný stav, náboženstvo, politické názory, členstvo v odboroch či biometria majú prísnejšiu ochranu. Rodné číslo sa nesmie zverejňovať a vyžadovať ho treba len tam, kde to ukladá predpis.",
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
                "text": "Len toľko, koľko treba.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Spracúvajte len údaje potrebné na daný účel. Keď kolega potrebuje jeden kontakt, pošlite jeden kontakt, nie celú tabuľku. Keď na prihlásenie na podujatie stačí meno, nepýtajte dátum narodenia. A nekopírujte si údaje „na neskôr“ do vlastných priečinkov.",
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
                "text": "Mlčanlivosť platí aj po odchode.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Zákon o ochrane osobných údajov (č. 18/2018 Z. z.) zaväzuje mlčanlivosťou každého, kto s osobnými údajmi prichádza do styku. Povinnosť trvá aj po skončení pracovného pomeru.",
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
                "text": "Únik je aj omyl.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Porušením ochrany osobných údajov je aj e-mail zlému adresátovi, stratený USB kľúč či verejný odkaz na tabuľku. Úrad musí závažné porušenie oznámiť Úradu na ochranu osobných údajov do 72 hodín od zistenia. Preto ho hneď nahláste IT a zodpovednej osobe, aj keď sa vám zdá malé. Neriešte ho potichu sami.",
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
    "exampleCaption": "Rozpísaný e-mail s tabuľkou v prílohe, ktorý sa chystá odísť von z úradu.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Celá tabuľka namiesto jedného riadku",
        "text": "Kolega potrebuje kontakt na jedného žiadateľa, príloha obsahuje všetkých 340."
      },
      {
        "title": "Zbytočné rodné čísla",
        "text": "Na vybavenie stačí meno a telefón, rodné čísla v tabuľke nemajú čo robiť."
      },
      {
        "title": "Externý adresát z automatického dopĺňania",
        "text": "Adresa patrí menovcovi z inej organizácie, nie kolegovi z úradu."
      },
      {
        "title": "Kópia do súkromnej schránky",
        "text": "Odosielateľ si dal kópiu na súkromný e-mail, aby „to dokončil doma“."
      }
    ],
    "dos": [
      {
        "text": "Posielajte len údaje, ktoré príjemca naozaj potrebuje."
      },
      {
        "text": "Pred odoslaním osobných údajov skontrolujte adresáta aj prílohu."
      },
      {
        "text": "Každý únik, aj malý omyl, hneď nahláste."
      }
    ],
    "donts": [
      {
        "text": "Nevyžadujte rodné číslo, kde stačí meno."
      },
      {
        "text": "Neukladajte si kópie osobných údajov do vlastných priečinkov ani súkromných schránok."
      },
      {
        "text": "Nespoliehajte sa na to, že adresát omylom poslaný e-mail vymaže."
      }
    ],
    "cheatsheet": [
      {
        "text": "Osobný údaj = čokoľvek, podľa čoho viem, o koho ide."
      },
      {
        "text": "Len toľko, koľko treba."
      },
      {
        "text": "Omyl nahlásený hneď je menší problém ako omyl zatajený."
      }
    ],
    "related": [
      "klasifikacia",
      "email-prilohy",
      "incident"
    ]
  },
  {
    "module": "ochrana-informacii",
    "slug": "email-prilohy",
    "title": "E-mail, prílohy a skryté údaje",
    "summary": "Hromadné správy, preposlané vlákna a súbory, ktoré v sebe nesú viac, než vidno na obrazovke.",
    "order": 203,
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
                "text": "Hromadná správa von = skrytá kópia.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Keď posielate jednu správu viacerým ľuďom mimo úradu, dajte ich adresy do poľa Skrytá kópia (Bcc). Adresy v poli Komu alebo Kópia vidí každý príjemca – a to je zverejnenie osobných údajov.",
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
                "text": "Pod správou je história.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Preposlané vlákno obsahuje všetky predchádzajúce správy, interné poznámky aj prílohy. Pred preposlaním von ho celé prečítajte alebo napíšte novú správu len s tým, čo príjemca potrebuje.",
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
                "text": "Súbory skrývajú viac, než vidno.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Word si pamätá komentáre a sledované zmeny, Excel skryté hárky a stĺpce, každý súbor meno autora. Pred odoslaním von použite Súbor → Informácie → Vyhľadať problémy → Skontrolovať dokument. Najistejšie je poslať PDF.",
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
                "text": "Čierny obdĺžnik nie je začiernenie.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Keď v PDF prekreslíte text čiernym obdĺžnikom, text pod ním ostane a dá sa skopírovať. Na skrytie údajov použite nástroj na redigovanie, ktorý text naozaj odstráni.",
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
                "text": "Stiahnutie správy mimo úradu nefunguje.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Funkcia „Stiahnuť správu“ spravidla zaberie len vo vnútri organizácie. Ak odišlo niečo citlivé zlému adresátovi, je to incident – nahláste ho.",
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
                "text": "Pracovná pošta ostáva v úrade.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Automatické preposielanie do súkromnej schránky nenastavujte ani počas dovolenky. Na zastupovanie slúži automatická odpoveď alebo prístup kolegu k schránke.",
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
    "exampleCaption": "Odchádzajúci e-mail externému partnerovi s dvoma prílohami a preposlaným vláknom.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "40 externých adries v poli Komu",
        "text": "Každý účastník uvidí e-mailové adresy všetkých ostatných."
      },
      {
        "title": "Interná poznámka v histórii vlákna",
        "text": "Pod správou je starší e-mail kolegu: „s týmto dodávateľom máme zlé skúsenosti“."
      },
      {
        "title": "Skrytý hárok v Exceli",
        "text": "Rozpočet má skrytý hárok „mzdy“, ktorý príjemca jedným klikom zobrazí."
      },
      {
        "title": "Komentáre vo Worde",
        "text": "Návrh zmluvy obsahuje interné komentáre o vyjednávacej pozícii úradu."
      }
    ],
    "dos": [
      {
        "text": "Pri hromadných správach von používajte skrytú kópiu."
      },
      {
        "text": "Pred preposlaním vlákna prečítajte celú históriu."
      },
      {
        "text": "Pred odoslaním súboru von ho skontrolujte alebo pošlite ako PDF."
      }
    ],
    "donts": [
      {
        "text": "Nezakrývajte citlivé údaje v PDF čiernym obdĺžnikom ani bielym písmom."
      },
      {
        "text": "Nespoliehajte sa na stiahnutie odoslanej správy."
      },
      {
        "text": "Nepresmerúvajte pracovnú poštu do súkromnej schránky."
      }
    ],
    "cheatsheet": [
      {
        "text": "Hromadne von = Bcc."
      },
      {
        "text": "Pod správou je história, v súbore sú skryté vrstvy."
      },
      {
        "text": "Odoslané je odoslané."
      }
    ],
    "related": [
      "udaje",
      "osobne-udaje",
      "bec"
    ]
  },
  {
    "module": "ochrana-informacii",
    "slug": "tlac-skartovanie",
    "title": "Tlač, papierové dokumenty a skartovanie",
    "summary": "Zabudnutý výtlačok v tlačiarni, papiere v koši a spisy, ktoré nesmiete zničiť sami.",
    "order": 204,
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
                "text": "Papier uniká ticho.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Výtlačok zabudnutý v tlačiarni, podklady nechané v zasadačke alebo kôš plný konceptov – nikto si nevšimne, že niekto odišiel s kópiou.",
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
                "text": "Tlačte a hneď vyzdvihnite.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Citlivé dokumenty tlačte zabezpečenou tlačou, pri ktorej sa tlač spustí až po prihlásení pri tlačiarni. Nájdený cudzí výtlačok nečítajte a odovzdajte ho autorovi alebo nadriadenému.",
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
                "text": "Do koša nič citlivé.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Koncepty, kópie a poznámky s osobnými alebo internými údajmi patria do skartovačky, nie do koša ani do zberu papiera. Prúžky z jednoduchej skartovačky sa dajú poskladať, preto používajte skartovačky s krížovým rezom.",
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
                "text": "Spisy neskartujte sami.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Spisy úradu sú registratúrne záznamy podľa zákona o archívoch a registratúrach (č. 395/2002 Z. z.). Vyraďujú sa až po uplynutí lehoty uloženia vo vyraďovacom konaní: záznamy s trvalou hodnotou idú do archívu, ostatné sa zničia. Pracovné kópie a koncepty, ktoré nie sú súčasťou spisu, môžete skartovať sami.",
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
                "text": "Čistý stôl a čistá zasadačka.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Na konci dňa dajte citlivé papiere do zamknutej skrinky. Po rokovaní skontrolujte stôl, tabuľu aj flipchart.",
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
                "text": "Dátové nosiče nehádžte do koša.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Starý USB kľúč, disk či pamäťovú kartu odovzdajte IT na bezpečné zničenie. Dáta sa dajú obnoviť aj z nosiča, ktorý „nefunguje“.",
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
    "exampleCaption": "Kútik s tlačiarňou a košom vedľa zasadačky na konci pracovného dňa.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Zabudnutý výtlačok v tlačiarni",
        "text": "Výplatné pásky ležia v zásobníku od rána a vidí ich každý, kto ide okolo."
      },
      {
        "title": "Citlivé papiere v zbere",
        "text": "V nádobe na papier sú celé strany so žiadosťami občanov."
      },
      {
        "title": "Popísaný flipchart",
        "text": "V zasadačke ostali poznámky z rokovania o rozpočte, o hodinu tam má stretnutie externá firma."
      },
      {
        "title": "USB disk v koši",
        "text": "Starý disk so zálohou dokumentov skončil v bežnom odpade."
      }
    ],
    "dos": [
      {
        "text": "Citlivé dokumenty tlačte zabezpečene a hneď ich vyzdvihnite."
      },
      {
        "text": "Nepotrebné papiere s osobnými alebo internými údajmi skartujte."
      },
      {
        "text": "Staré dátové nosiče odovzdajte IT."
      }
    ],
    "donts": [
      {
        "text": "Nehádžte citlivé papiere do koša ani do zberu papiera."
      },
      {
        "text": "Neskartujte spisy mimo vyraďovacieho konania."
      },
      {
        "text": "Nenechávajte podklady v zasadačke ani na stole po odchode."
      }
    ],
    "cheatsheet": [
      {
        "text": "Vytlačené = vyzdvihnuté."
      },
      {
        "text": "Citlivý papier = skartovačka, spis = registratúra."
      },
      {
        "text": "Starý nosič = IT, nie kôš."
      }
    ],
    "related": [
      "klasifikacia",
      "zariadenie",
      "tailgating"
    ]
  },
  {
    "module": "ochrana-informacii",
    "slug": "zverejnovanie",
    "title": "Čo o práci nezverejňovať",
    "summary": "Fotka z kancelárie, príspevok o služobnej ceste či podrobný profil na LinkedIn – z čoho si útočník poskladá útok na mieru.",
    "order": 205,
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
                "text": "Útočník číta, čo zverejníte.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Pred cieleným útokom si zbiera verejné informácie: kto pracuje na akej pozícii, kto schvaľuje platby, kto je asistentka riaditeľa, kedy je kto mimo úradu. Volá sa to OSINT a stačí naň prehliadač.",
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
                "text": "Fotky z kancelárie prezrádzajú viac, než chcete.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Na monitore býva otvorená pošta alebo systém, na tabuli plán projektu či heslo k Wi-Fi, na krku vstupná karta s menom a vzhľadom, ktorý sa dá napodobniť. Pred zverejnením si fotku prezrite celú, aj pozadie.",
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
                "text": "Neprítomnosť ohlasujte až potom.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Príspevok „celý týždeň som v Bruseli“ hovorí útočníkovi, kedy vás nemožno rýchlo overiť a kedy sa za vás môže vydávať. Zážitky zo služobnej cesty zdieľajte až po návrate.",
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
                "text": "Profil áno, technické detaily nie.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Pozícia a úrad na LinkedIn sú v poriadku. Zoznam konkrétnych systémov, verzií a dodávateľov, s ktorými pracujete, je však hotový podklad na prípravu útoku.",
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
                "text": "Za úrad hovorí hovorca.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Oficiálne vyjadrenia médiám a verejnosti dáva len určený útvar. Na otázky novinárov alebo na diskusie o úrade na sociálnych sieťach reagujte odkazom naň.",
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
                "text": "Pozor aj na hlas.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Telefonáty o pracovných veciach vo vlaku, v kaviarni či na chodbe počuje každý okolo. Citlivé veci preberajte, keď nie ste medzi cudzími ľuďmi.",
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
    "exampleCaption": "Príspevok na sociálnej sieti: selfie zamestnanca pri pracovnom stole s textom o nadchádzajúcom teambuildingu.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Monitor v pozadí",
        "text": "Na obrazovke je čitateľný zoznam e-mailov s menami odosielateľov."
      },
      {
        "title": "Vstupná karta na krku",
        "text": "Karta s menom, fotkou a logom úradu sa dá podľa fotky napodobniť."
      },
      {
        "title": "Tabuľa na stene",
        "text": "Na tabuli je plán migrácie systémov a názov Wi-Fi siete s heslom."
      },
      {
        "title": "Ohlásená neprítomnosť",
        "text": "„Budúci týždeň je celé oddelenie na teambuildingu“ – útočník vie, kedy nikto nezdvihne telefón."
      }
    ],
    "dos": [
      {
        "text": "Pred zverejnením fotky skontrolujte monitory, tabule, preukazy a dokumenty v zábere."
      },
      {
        "text": "Služobné cesty a neprítomnosť zdieľajte až po návrate."
      },
      {
        "text": "Otázky médií posielajte na určený útvar."
      }
    ],
    "donts": [
      {
        "text": "Nezverejňujte fotky vstupnej karty ani interiéru zabezpečených priestorov."
      },
      {
        "text": "Neuvádzajte na profiloch konkrétne systémy a verzie, ktoré spravujete."
      },
      {
        "text": "Nepreberajte citlivé pracovné veci na verejnosti."
      }
    ],
    "cheatsheet": [
      {
        "text": "Čo zverejníte vy, prečíta aj útočník."
      },
      {
        "text": "Pozrite sa aj na pozadie fotky."
      },
      {
        "text": "O úrade hovorí hovorca."
      }
    ],
    "related": [
      "pretexting",
      "bec",
      "vishing"
    ]
  },
  {
    "module": "ochrana-informacii",
    "slug": "navstevy",
    "title": "Návštevy a externí dodávatelia",
    "summary": "Kto za návštevu zodpovedá, ako overiť technika, ktorého nikto neohlásil, a prečo majú externisti dostať len taký prístup, aký naozaj potrebujú.",
    "order": 206,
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
                "text": "Za návštevu zodpovedá ten, kto ju pozval.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Návštevu si vyzdvihnite na recepcii, sprevádzajte ju po celý čas a odprevaďte ju späť. Návšteva nemá byť sama v kancelárii ani na chodbe.",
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
                "text": "Technika overte, aj keď má uniformu.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Údržbár, technik tlačiarní či „človek od dodávateľa“ môže byť ktokoľvek. Keď o zásahu neviete, slušne sa spýtajte, kto ho objednal, a overte to u IT alebo správy budovy. Skutočného technika overenie nezdrží.",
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
                "text": "Vzdialený prístup riadi IT.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Keď dodávateľ zavolá, že sa potrebuje pripojiť na váš počítač, odkážte ho na IT. Neinštalujte program, ktorý vám pošle, a nehovorte mu svoje heslo.",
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
                "text": "Externisti len toľko, koľko treba.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Dodávateľ má dostať prístup len k dokumentom a systémom, ktoré na prácu potrebuje, s obmedzenou dobou platnosti. Po skončení zákazky sa prístupy rušia – dajte IT vedieť, keď spolupráca skončí.",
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
                "text": "Dodávateľ je častá cesta útoku.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Má legitímny prístup a jeho e-mailom ľudia dôverujú. Napadnutá schránka dodávateľa je ideálny štart pre podvodnú faktúru alebo škodlivú prílohu. Novela zákona o kybernetickej bezpečnosti preto kladie dôraz na bezpečnosť dodávateľského reťazca.",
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
    "exampleCaption": "Chodba úradu počas dopoludnia a obrazovka so zdieľaným priečinkom projektu.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Návšteva bez sprievodu",
        "text": "Hosť s preukazom návštevy blúdi sám po chodbe a nazerá do otvorených kancelárií."
      },
      {
        "title": "Neohlásený technik",
        "text": "Muž s náradím otvára rack pri tlačiarni, nikto o zásahu nevie."
      },
      {
        "title": "Žiadosť o vzdialený prístup",
        "text": "Dodávateľ v e-maile posiela odkaz na program, aby sa „rýchlo pripojil“."
      },
      {
        "title": "Prístup po skončení projektu",
        "text": "Externá firma má prístup do priečinka projektu ešte rok po jeho skončení."
      }
    ],
    "dos": [
      {
        "text": "Návštevu sprevádzajte od príchodu až po odchod."
      },
      {
        "text": "Neohláseného technika overte u IT alebo správy budovy."
      },
      {
        "text": "Keď spolupráca s externistom skončí, dajte to vedieť IT."
      }
    ],
    "donts": [
      {
        "text": "Nenechávajte návštevu samu v kancelárii ani na chodbe."
      },
      {
        "text": "Neinštalujte programy na vzdialený prístup na pokyn dodávateľa."
      },
      {
        "text": "Nedávajte externistom prístup k celému priečinku „pre istotu“."
      }
    ],
    "cheatsheet": [
      {
        "text": "Kto pozval, ten sprevádza."
      },
      {
        "text": "Neohlásený zásah = overiť."
      },
      {
        "text": "Prístup externistu má dátum konca."
      }
    ],
    "related": [
      "tailgating",
      "pretexting",
      "zariadenie"
    ]
  },
  {
    "module": "ochrana-informacii",
    "slug": "odchod",
    "title": "Zmena pozície a odchod",
    "summary": "Ako odovzdať agendu, čo vrátiť a prečo staré prístupy nemajú zostať „pre istotu“.",
    "order": 207,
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
                "text": "Prístupy sa nemajú hromadiť.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Keď prejdete na iné oddelenie, staré prístupy už nepotrebujete. Každý zbytočný prístup je príležitosť pre útočníka, ktorý získa váš účet. Dajte vedieť nadriadenému alebo IT, ktoré prístupy treba zrušiť.",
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
                "text": "Dokumenty patria úradu.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " To, čo ste vytvorili v práci, patrí úradu. Pri odchode si nekopírujte dokumenty na USB ani do súkromnej schránky, ani „na ukážku do portfólia“.",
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
                "text": "Odovzdajte agendu včas.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Dokumenty, ktoré máte len vo svojom osobnom OneDrive alebo na notebooku, presuňte na tímové úložisko. Po zrušení účtu by sa k nim kolegovia nedostali.",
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
                "text": "Vráťte všetko, čo patrí úradu.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Notebook, služobný telefón, vstupnú kartu, kľúče, tokeny. Zo súkromného telefónu odstráňte pracovný účet a aplikácie úradu.",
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
                "text": "Mlčanlivosť odchodom nekončí.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Povinnosť mlčanlivosti o osobných údajoch a o informáciách, s ktorými ste pracovali, trvá aj po skončení pracovného pomeru.",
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
                "text": "Vedúci: odchod hláste vopred.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Účet odchádzajúceho zamestnanca má byť zablokovaný k jeho poslednému dňu, nie o mesiac neskôr. Zdieľané heslá a servisné účty, ktoré poznal, treba zmeniť.",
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
    "exampleCaption": "Posledný pracovný deň zamestnanca: pracovný stôl, obrazovka s priečinkami a výpis účtov z IT.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Kópia dokumentov na USB",
        "text": "Do tašky putuje USB disk s priečinkom „Moje dokumenty – záloha“."
      },
      {
        "title": "Projekt len v osobnom OneDrive",
        "text": "Rozpracované podklady nevidia kolegovia, po zrušení účtu zmiznú."
      },
      {
        "title": "Aktívny účet po odchode",
        "text": "Výpis z IT ukazuje účet bývalej kolegyne, ktorý sa ešte mesiac po odchode prihlasoval."
      },
      {
        "title": "Nezmenené zdieľané heslo",
        "text": "Heslo k spoločnej schránke oddelenia poznal aj odchádzajúci a nikto ho nezmenil."
      }
    ],
    "dos": [
      {
        "text": "Pri zmene pozície požiadajte o zrušenie prístupov, ktoré už nepotrebujete."
      },
      {
        "text": "Pred odchodom presuňte dokumenty na tímové úložisko a odovzdajte agendu."
      },
      {
        "text": "Vráťte zariadenia, karty a kľúče a odstráňte pracovný účet zo súkromného telefónu."
      }
    ],
    "donts": [
      {
        "text": "Nekopírujte si pracovné dokumenty na súkromné zariadenia ani do súkromnej schránky."
      },
      {
        "text": "Nenechávajte si staré prístupy „pre istotu“."
      },
      {
        "text": "Neposielajte interné dokumenty bývalým kolegom."
      }
    ],
    "cheatsheet": [
      {
        "text": "Nová pozícia = nové prístupy, staré preč."
      },
      {
        "text": "Pracovné dokumenty ostávajú v úrade."
      },
      {
        "text": "Mlčanlivosť platí aj po odchode."
      }
    ],
    "related": [
      "udaje",
      "hesla",
      "zakonne-povinnosti"
    ]
  },
  {
    "module": "ochrana-informacii",
    "slug": "zakonne-povinnosti",
    "title": "Zákonné povinnosti",
    "summary": "Ktoré predpisy sa vás v práci týkajú, čo od vás reálne vyžadujú a prečo je včas nahlásený omyl vždy lepší ako zatajený.",
    "order": 208,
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
                "text": "Kybernetickú bezpečnosť upravuje zákon.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Zákon o kybernetickej bezpečnosti (č. 69/2018 Z. z.) prešiel veľkou novelou, ktorá platí od 1. januára 2025 a preberá európsku smernicu NIS2. Podrobnosti dopĺňajú vyhlášky NBÚ o bezpečnostných opatreniach a o hláseniach, účinné od 1. septembra 2025. Úrad podľa nich prijíma bezpečnostné opatrenia, hlási incidenty a podrobuje sa auditu. Toto školenie je jedným z tých opatrení.",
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
                "text": "Čo z toho vyplýva pre vás:",
                "version": 1,
                "format": 1,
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
                    "text": "Zákon o kybernetickej bezpečnosti, č. 69/2018 Z. z.",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – Dodržiavať bezpečnostné pravidlá úradu a hneď hlásiť incidenty aj podozrenia.",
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
                    "text": "Zákon o ochrane osobných údajov, č. 18/2018 Z. z. a GDPR",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – Spracúvať len potrebné údaje, zachovávať mlčanlivosť aj po odchode, únik hlásiť hneď (lehota úradu je 72 hodín).",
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
                    "text": "Zákon o ochrane utajovaných skutočností, č. 215/2004 Z. z.",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – S utajovanými skutočnosťami pracuje len oprávnená osoba v určenom režime.",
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
                    "text": "Zákon o archívoch a registratúrach, č. 395/2002 Z. z.",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – Spisy sa vyraďujú len vo vyraďovacom konaní, nie svojvoľne.",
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
                    "text": "Zákon o slobodnom prístupe k informáciám, č. 211/2000 Z. z.",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – Žiadosti o informácie vybavuje určený útvar, nie jednotlivec.",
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
                    "text": "Interné smernice úradu",
                    "version": 1,
                    "format": 1,
                    "mode": "normal",
                    "style": "",
                    "detail": 0
                  },
                  {
                    "type": "text",
                    "text": " – Sú záväzné, nie odporúčania.",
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
                "text": "Hlásiť treba aj to, čo sa nestalo.",
                "version": 1,
                "format": 1,
                "mode": "normal",
                "style": "",
                "detail": 0
              },
              {
                "type": "text",
                "text": " Úrad hlási nielen incidenty, ale aj významné hrozby a udalosti odvrátené na poslednú chvíľu. Keď ste takmer zadali heslo na falošnej stránke alebo sa vás neznámy človek vypytoval na IT úradu, nahláste to. Pomôžete zachytiť útok, ktorý môže pokračovať u kolegov.",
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
                "text": " Porušenie povinností môže mať pracovnoprávne následky. Najväčšiu škodu však spôsobuje omyl, ktorý niekto zatají – úrad potom nestihne zákonné lehoty ani obmedziť škodu.",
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
    "exampleCaption": "Tri situácie z jedného týždňa a otázka, ktorú z nich treba nahlásiť.",
    "flagsHeading": "Varovné znaky",
    "redFlags": [
      {
        "title": "Takmer zadané heslo",
        "text": "Zamestnanec si na falošnej prihlasovacej stránke všimol zlú adresu až pred kliknutím na Prihlásiť. Nič sa nestalo, ale útok prebieha."
      },
      {
        "title": "Zatajený omyl",
        "text": "Kolegyňa poslala tabuľku zlému adresátovi a „vyriešila“ to prosbou o vymazanie."
      },
      {
        "title": "Vypytovanie sa na IT",
        "text": "Neznámy „študent“ telefonicky zisťuje, aký antivírus a e-mailový systém úrad používa."
      }
    ],
    "dos": [
      {
        "text": "Hláste incidenty, podozrenia aj udalosti, ktoré sa podarilo odvrátiť."
      },
      {
        "text": "Poznajte interné smernice, ktoré sa týkajú vašej práce."
      },
      {
        "text": "Pri nejasnosti sa opýtajte – IT, zodpovednej osoby alebo nadriadeného."
      }
    ],
    "donts": [
      {
        "text": "Nezatajujte omyly ani ich neriešte potichu sami."
      },
      {
        "text": "Neberte interné smernice ako odporúčania."
      },
      {
        "text": "Nečakajte, kým sa potvrdí, že škoda naozaj vznikla."
      }
    ],
    "cheatsheet": [
      {
        "text": "Pravidlá úradu sú záväzné."
      },
      {
        "text": "Hlási sa aj to, čo sa takmer stalo."
      },
      {
        "text": "Včas nahlásený omyl je menší problém."
      }
    ],
    "related": [
      "incident",
      "osobne-udaje",
      "klasifikacia"
    ]
  }
]

export const questionsModule3: SeedQuestion[] = [
  {
    "topic": "klasifikacia",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kto určuje úroveň citlivosti nového dokumentu?",
    "options": [
      {
        "text": "IT oddelenie",
        "correct": false
      },
      {
        "text": "Autor dokumentu, pri pochybnosti po dohode s nadriadeným",
        "correct": true
      },
      {
        "text": "Ktokoľvek, kto dokument otvorí",
        "correct": false
      },
      {
        "text": "Nikto, určí sa až pri zverejnení",
        "correct": false
      }
    ],
    "explanation": "Úroveň určuje ten, kto dokument vytvára, pretože najlepšie vie, čo obsahuje. Keď si nie je istý, poradí sa s nadriadeným."
  },
  {
    "topic": "klasifikacia",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Ktorý dokument je citlivý?",
    "options": [
      {
        "text": "Tlačová správa zverejnená na webe úradu",
        "correct": false
      },
      {
        "text": "Pozvánka na verejnú konferenciu",
        "correct": false
      },
      {
        "text": "Tabuľka s menami, rodnými číslami a mzdami zamestnancov",
        "correct": true
      },
      {
        "text": "Zverejnená zmluva z centrálneho registra zmlúv",
        "correct": false
      }
    ],
    "explanation": "Osobné údaje, najmä rodné čísla a mzdy, patria medzi citlivé informácie. Ostatné dokumenty sú už verejné."
  },
  {
    "topic": "klasifikacia",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Napíšete zápisnicu z internej porady a chcete ju chrániť. Ako ju označíte?",
    "options": [
      {
        "text": "„DÔVERNÉ“, aby bolo jasné, že nie je pre verejnosť",
        "correct": false
      },
      {
        "text": "„TAJNÉ“, aby ju nikto nepreposielal",
        "correct": false
      },
      {
        "text": "Označením pre interné dokumenty podľa smernice úradu",
        "correct": true
      },
      {
        "text": "Neoznačím ju, interné dokumenty sa neoznačujú",
        "correct": false
      }
    ],
    "explanation": "Slová Dôverné a Tajné sú zákonné stupne utajenia. Bežné interné dokumenty sa označujú podľa smernice úradu."
  },
  {
    "topic": "klasifikacia",
    "order": 4,
    "difficulty": "medium",
    "multiple": false,
    "question": "Novinár vám zavolá a požiada o kópiu interného postupu úradu. Čo urobíte?",
    "options": [
      {
        "text": "Pošlem ju, úrad má byť transparentný.",
        "correct": false
      },
      {
        "text": "Odmietnem a zavesím.",
        "correct": false
      },
      {
        "text": "Odkážem ho na postup pre žiadosti o informácie a dám vedieť nadriadenému.",
        "correct": true
      },
      {
        "text": "Pošlem mu len prvú stranu.",
        "correct": false
      }
    ],
    "explanation": "Žiadosti o informácie vybavuje určený útvar podľa zákona o slobodnom prístupe k informáciám, nie jednotlivý zamestnanec."
  },
  {
    "topic": "klasifikacia",
    "order": 5,
    "difficulty": "hard",
    "multiple": true,
    "question": "Ktoré tvrdenia o utajovaných skutočnostiach sú pravdivé?",
    "options": [
      {
        "text": "Zákon rozlišuje stupne Vyhradené, Dôverné, Tajné a Prísne tajné.",
        "correct": true
      },
      {
        "text": "Pracovať s nimi smie len oprávnená osoba.",
        "correct": true
      },
      {
        "text": "Stačí ich poslať e-mailom s heslom k prílohe.",
        "correct": false
      },
      {
        "text": "Nepatria na bežný OneDrive ani do bežnej pošty.",
        "correct": true
      }
    ],
    "explanation": "Utajované skutočnosti majú vlastný zákonný režim. Bežné nástroje úradu na ne nie sú určené, ani keď je príloha zaheslovaná."
  },
  {
    "topic": "klasifikacia",
    "order": 6,
    "difficulty": "hard",
    "multiple": true,
    "question": "Pripravujete prezentáciu na verejnú konferenciu z interných podkladov. Čo skontrolujete pred odoslaním organizátorom?",
    "options": [
      {
        "text": "Poznámky pod snímkami",
        "correct": true
      },
      {
        "text": "Skryté snímky",
        "correct": true
      },
      {
        "text": "Vložené tabuľky a grafy s pôvodnými údajmi",
        "correct": true
      },
      {
        "text": "Nič, prezentácia je určená pre verejnosť, takže je verejná celá",
        "correct": false
      }
    ],
    "explanation": "Dokument pre verejnosť môže v sebe skrývať interné informácie. Verejný je len ten obsah, ktorý ste vedome pripravili na zverejnenie."
  },
  {
    "topic": "osobne-udaje",
    "order": 1,
    "difficulty": "easy",
    "multiple": true,
    "question": "Čo z toho je osobný údaj?",
    "options": [
      {
        "text": "Meno a priezvisko žiadateľa",
        "correct": true
      },
      {
        "text": "Služobný e-mail v tvare jana.novakova@uppvl.sk",
        "correct": true
      },
      {
        "text": "Fotka z podujatia, na ktorej je človek rozpoznateľný",
        "correct": true
      },
      {
        "text": "Celkový počet zamestnancov úradu",
        "correct": false
      }
    ],
    "explanation": "Osobný údaj je každá informácia, podľa ktorej sa dá zistiť konkrétny človek. Súhrnné číslo bez mien ním nie je."
  },
  {
    "topic": "osobne-udaje",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kolega potrebuje telefónne číslo jedného žiadateľa. Čo mu pošlete?",
    "options": [
      {
        "text": "Celú tabuľku žiadateľov, nech si nájde sám",
        "correct": false
      },
      {
        "text": "Len meno a telefónne číslo toho žiadateľa",
        "correct": true
      },
      {
        "text": "Odkaz na celý priečinok s podkladmi",
        "correct": false
      },
      {
        "text": "Snímku obrazovky s otvorenou tabuľkou",
        "correct": false
      }
    ],
    "explanation": "Posielajte len to, čo príjemca naozaj potrebuje. Celá tabuľka zbytočne šíri údaje ďalších ľudí."
  },
  {
    "topic": "osobne-udaje",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Omylom ste poslali tabuľku s osobnými údajmi človeku mimo úradu. Ten odpísal, že ju vymazal. Čo urobíte?",
    "options": [
      {
        "text": "Poďakujem a vec považujem za vybavenú.",
        "correct": false
      },
      {
        "text": "Vymažem e-mail z odoslaných, aby nebol dôkaz.",
        "correct": false
      },
      {
        "text": "Hneď to nahlásim IT a zodpovednej osobe, aj keď adresát e-mail vymazal.",
        "correct": true
      },
      {
        "text": "Počkám, či sa niekto ozve so sťažnosťou.",
        "correct": false
      }
    ],
    "explanation": "Aj omyl je porušenie ochrany osobných údajov. Úrad musí posúdiť riziko a prípadne ho do 72 hodín oznámiť dozornému úradu."
  },
  {
    "topic": "osobne-udaje",
    "order": 4,
    "difficulty": "medium",
    "multiple": false,
    "question": "Prečo treba únik osobných údajov nahlásiť ihneď?",
    "options": [
      {
        "text": "Aby sa dal e-mail technicky stiahnuť späť.",
        "correct": false
      },
      {
        "text": "Úrad má na oznámenie Úradu na ochranu osobných údajov najviac 72 hodín od zistenia.",
        "correct": true
      },
      {
        "text": "Lebo inak škodu zaplatí zamestnanec.",
        "correct": false
      },
      {
        "text": "Pri malých únikoch to dôležité nie je.",
        "correct": false
      }
    ],
    "explanation": "Lehota 72 hodín plynie od chvíle, keď sa úrad o porušení dozvie. Každá hodina meškania skracuje čas na posúdenie a reakciu."
  },
  {
    "topic": "osobne-udaje",
    "order": 5,
    "difficulty": "hard",
    "multiple": true,
    "question": "Ktoré tvrdenia o povinnosti mlčanlivosti sú pravdivé?",
    "options": [
      {
        "text": "Týka sa každého, kto pri práci príde do styku s osobnými údajmi.",
        "correct": true
      },
      {
        "text": "Trvá aj po skončení pracovného pomeru.",
        "correct": true
      },
      {
        "text": "Končí dňom odchodu z úradu.",
        "correct": false
      },
      {
        "text": "Týka sa len personálneho oddelenia.",
        "correct": false
      }
    ],
    "explanation": "Zákon o ochrane osobných údajov zaväzuje mlčanlivosťou každú osobu, ktorá s údajmi pracuje, a to aj po skončení pracovného vzťahu."
  },
  {
    "topic": "osobne-udaje",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Pripravujete prezenčnú listinu na verejný seminár pre externých účastníkov. Ktoré údaje si vypýtate?",
    "options": [
      {
        "text": "Meno, organizáciu, rodné číslo a podpis",
        "correct": false
      },
      {
        "text": "Meno, organizáciu a podpis",
        "correct": true
      },
      {
        "text": "Meno, adresu bydliska, dátum narodenia a podpis",
        "correct": false
      },
      {
        "text": "Meno, číslo občianskeho preukazu a podpis",
        "correct": false
      }
    ],
    "explanation": "Na prezenčnú listinu stačí meno, organizácia a podpis. Ďalšie údaje by ste zbierali bez účelu, čo princíp minimalizácie zakazuje."
  },
  {
    "topic": "email-prilohy",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Posielate pozvánku 40 externým účastníkom. Kam dáte ich adresy?",
    "options": [
      {
        "text": "Do poľa Komu",
        "correct": false
      },
      {
        "text": "Do poľa Kópia",
        "correct": false
      },
      {
        "text": "Do poľa Skrytá kópia (Bcc)",
        "correct": true
      },
      {
        "text": "Je to jedno",
        "correct": false
      }
    ],
    "explanation": "Adresy v poliach Komu a Kópia vidí každý príjemca. Skrytá kópia ich pred ostatnými skryje."
  },
  {
    "topic": "email-prilohy",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Chcete externému partnerovi preposlať dlhé interné vlákno. Čo urobíte?",
    "options": [
      {
        "text": "Prepošlem ho celé, nech má kontext.",
        "correct": false
      },
      {
        "text": "Prečítam celú históriu a pošlem len to, čo partner potrebuje, najlepšie v novej správe.",
        "correct": true
      },
      {
        "text": "Prepošlem ho a napíšem, nech číta len prvú správu.",
        "correct": false
      },
      {
        "text": "Prepošlem ho, interné vlákna nič citlivé neobsahujú.",
        "correct": false
      }
    ],
    "explanation": "Preposlané vlákno nesie všetky predchádzajúce správy a prílohy. Nová správa s potrebným obsahom je najbezpečnejšia."
  },
  {
    "topic": "email-prilohy",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Pred zverejnením PDF potrebujete skryť rodné číslo. Čo je správne?",
    "options": [
      {
        "text": "Nakresliť cez neho čierny obdĺžnik",
        "correct": false
      },
      {
        "text": "Zmeniť farbu písma na bielu",
        "correct": false
      },
      {
        "text": "Použiť nástroj na redigovanie, ktorý text z dokumentu odstráni",
        "correct": true
      },
      {
        "text": "Zmenšiť písmo, aby nebolo čitateľné",
        "correct": false
      }
    ],
    "explanation": "Obdĺžnik ani biele písmo text neodstránia – dá sa skopírovať alebo zobraziť. Redigovanie ho z dokumentu naozaj vymaže."
  },
  {
    "topic": "email-prilohy",
    "order": 4,
    "difficulty": "medium",
    "multiple": true,
    "question": "Čo môže súbor Word alebo Excel obsahovať bez toho, aby ste to videli?",
    "options": [
      {
        "text": "Komentáre a sledované zmeny",
        "correct": true
      },
      {
        "text": "Skryté hárky, riadky a stĺpce",
        "correct": true
      },
      {
        "text": "Meno autora a ďalšie metadáta",
        "correct": true
      },
      {
        "text": "Heslo k vášmu účtu",
        "correct": false
      }
    ],
    "explanation": "Kancelárske súbory si pamätajú históriu úprav a skryté časti. Pred odoslaním von ich treba skontrolovať alebo previesť do PDF."
  },
  {
    "topic": "email-prilohy",
    "order": 5,
    "difficulty": "hard",
    "multiple": false,
    "question": "Citlivý e-mail odišiel zlému externému adresátovi. Hneď ste použili „Stiahnuť správu“. Čo platí?",
    "options": [
      {
        "text": "Správa je stiahnutá, netreba nič ďalšie.",
        "correct": false
      },
      {
        "text": "Stačí poslať druhý e-mail s prosbou, aby prvý ignoroval.",
        "correct": false
      },
      {
        "text": "Stiahnutie mimo úradu spravidla nefunguje, treba to nahlásiť ako incident.",
        "correct": true
      },
      {
        "text": "Treba počkať, či príde potvrdenie o stiahnutí.",
        "correct": false
      }
    ],
    "explanation": "Stiahnutie správy funguje len v rámci organizácie a za určitých podmienok. Externý adresát správu väčšinou už má."
  },
  {
    "topic": "email-prilohy",
    "order": 6,
    "difficulty": "hard",
    "multiple": true,
    "question": "Chcete si na dovolenku nastaviť automatické preposielanie pracovnej pošty na súkromný Gmail. Čo platí?",
    "options": [
      {
        "text": "Pracovná pošta by tým opustila systémy úradu.",
        "correct": true
      },
      {
        "text": "Na zastupovanie slúži automatická odpoveď alebo prístup kolegu k schránke.",
        "correct": true
      },
      {
        "text": "Je to v poriadku, ak má Gmail zapnuté dvojfaktorové overenie.",
        "correct": false
      },
      {
        "text": "Je to v poriadku, ak to bude len pár dní.",
        "correct": false
      }
    ],
    "explanation": "Súkromná schránka nie je pod kontrolou úradu, bez ohľadu na jej zabezpečenie. Zastupovanie sa rieši nástrojmi úradu."
  },
  {
    "topic": "tlac-skartovanie",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Vytlačili ste dokument s osobnými údajmi. Čo urobíte?",
    "options": [
      {
        "text": "Hneď ho vyzdvihnem z tlačiarne.",
        "correct": true
      },
      {
        "text": "Vyzdvihnem ho po obede.",
        "correct": false
      },
      {
        "text": "Požiadam kolegu, nech mi ho niekedy prinesie.",
        "correct": false
      },
      {
        "text": "Nechám ho tam, tlačiareň je na chodbe úradu.",
        "correct": false
      }
    ],
    "explanation": "Výtlačok v tlačiarni vidí každý, kto ide okolo, vrátane návštev a externých pracovníkov."
  },
  {
    "topic": "tlac-skartovanie",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kam patria nepotrebné koncepty s osobnými údajmi?",
    "options": [
      {
        "text": "Do zberu papiera",
        "correct": false
      },
      {
        "text": "Do koša pod stolom",
        "correct": false
      },
      {
        "text": "Do skartovačky",
        "correct": true
      },
      {
        "text": "Stačí ich roztrhnúť na polovicu",
        "correct": false
      }
    ],
    "explanation": "Z koša aj zo zberu papiera sa dá dokument vytiahnuť. Skartovačka s krížovým rezom ho zničí tak, že sa nedá poskladať."
  },
  {
    "topic": "tlac-skartovanie",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "V tlačiarni nájdete cudzí výtlačok s mzdami kolegov. Čo urobíte?",
    "options": [
      {
        "text": "Nechám ho tam, nie je môj.",
        "correct": false
      },
      {
        "text": "Hodím ho do koša.",
        "correct": false
      },
      {
        "text": "Nečítam ho a odovzdám ho autorovi alebo nadriadenému.",
        "correct": true
      },
      {
        "text": "Prečítam ho, aby som zistil, komu patrí, a potom ho pošlem poštou.",
        "correct": false
      }
    ],
    "explanation": "Výtlačok treba čo najrýchlejšie dostať k tomu, komu patrí, a nešíriť jeho obsah ďalej."
  },
  {
    "topic": "tlac-skartovanie",
    "order": 4,
    "difficulty": "medium",
    "multiple": true,
    "question": "Čo platí o spisoch úradu (registratúrnych záznamoch)?",
    "options": [
      {
        "text": "Vyraďujú sa až po uplynutí lehoty uloženia.",
        "correct": true
      },
      {
        "text": "Záznamy s trvalou hodnotou sa odovzdávajú do archívu.",
        "correct": true
      },
      {
        "text": "Každý ich môže skartovať, keď ich už nepotrebuje.",
        "correct": false
      },
      {
        "text": "Pracovné kópie, ktoré nie sú súčasťou spisu, môžem skartovať sám.",
        "correct": true
      }
    ],
    "explanation": "O vyradení spisov rozhoduje vyraďovacie konanie podľa zákona o archívoch a registratúrach. Bežné pracovné kópie sú vaša zodpovednosť."
  },
  {
    "topic": "tlac-skartovanie",
    "order": 5,
    "difficulty": "hard",
    "multiple": true,
    "question": "Po rokovaní s externou firmou odchádzate zo zasadačky ako posledný. Čo skontrolujete?",
    "options": [
      {
        "text": "Tabuľu a flipchart",
        "correct": true
      },
      {
        "text": "Papiere a podklady na stole",
        "correct": true
      },
      {
        "text": "Či ste sa odhlásili z počítača a projektora",
        "correct": true
      },
      {
        "text": "Nič, zasadačku upratuje upratovacia služba",
        "correct": false
      }
    ],
    "explanation": "Po rokovaní ostávajú v miestnosti poznámky aj prihlásené zariadenia. Upratovacia služba nerozlišuje, čo je citlivé."
  },
  {
    "topic": "tlac-skartovanie",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Starý služobný USB kľúč prestal fungovať. Čo s ním urobíte?",
    "options": [
      {
        "text": "Vyhodím ho do koša, aj tak nefunguje.",
        "correct": false
      },
      {
        "text": "Odnesiem ho do zberu elektroodpadu.",
        "correct": false
      },
      {
        "text": "Odovzdám ho IT na bezpečné zničenie.",
        "correct": true
      },
      {
        "text": "Nechám ho v šuflíku.",
        "correct": false
      }
    ],
    "explanation": "Aj z poškodeného nosiča sa dajú dáta často obnoviť. Bezpečné zničenie zabezpečí IT."
  },
  {
    "topic": "zverejnovanie",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Chcete zverejniť fotku z kancelárie. Čo skontrolujete?",
    "options": [
      {
        "text": "Len to, či na nej dobre vyzerám",
        "correct": false
      },
      {
        "text": "Čo je vidieť na monitoroch, tabuliach, preukazoch a dokumentoch",
        "correct": true
      },
      {
        "text": "Nič, fotka z kancelárie je neškodná",
        "correct": false
      },
      {
        "text": "Len to, či má dobrý filter",
        "correct": false
      }
    ],
    "explanation": "Citlivé informácie bývajú v pozadí – na obrazovke, tabuli alebo na vstupnej karte."
  },
  {
    "topic": "zverejnovanie",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Kto dáva oficiálne vyjadrenia za úrad médiám?",
    "options": [
      {
        "text": "Ktokoľvek, kto pozná odpoveď",
        "correct": false
      },
      {
        "text": "Oddelenie IT",
        "correct": false
      },
      {
        "text": "Určený hovorca alebo komunikačný útvar",
        "correct": true
      },
      {
        "text": "Ktorýkoľvek vedúci zamestnanec",
        "correct": false
      }
    ],
    "explanation": "Za úrad hovorí určený útvar. Ostatní zamestnanci odkážu novinára naň."
  },
  {
    "topic": "zverejnovanie",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Prečo je riskantné zverejniť „celý týždeň som na služobnej ceste v Bruseli“?",
    "options": [
      {
        "text": "Kolegovia budú závidieť.",
        "correct": false
      },
      {
        "text": "Útočník vie, kedy sa za vás môže vydávať a kedy vás nemožno rýchlo overiť.",
        "correct": true
      },
      {
        "text": "Porušuje to zákon o ochrane osobných údajov.",
        "correct": false
      },
      {
        "text": "Nie je to riskantné.",
        "correct": false
      }
    ],
    "explanation": "Neprítomnosť je ideálny čas na podvod typu „som na ceste, pošlite platbu“. Overiť si to u vás je ťažšie."
  },
  {
    "topic": "zverejnovanie",
    "order": 4,
    "difficulty": "medium",
    "multiple": true,
    "question": "Čo môžete bez obáv uviesť na profile LinkedIn?",
    "options": [
      {
        "text": "Názov pozície a úradu",
        "correct": true
      },
      {
        "text": "Všeobecnú oblasť práce, napríklad „správa IT infraštruktúry“",
        "correct": true
      },
      {
        "text": "Konkrétne verzie firewallov a systémov, ktoré spravujete",
        "correct": false
      },
      {
        "text": "Fotku vstupnej karty z prvého pracovného dňa",
        "correct": false
      }
    ],
    "explanation": "Všeobecné údaje o práci sú v poriadku. Konkrétne technológie a fotky preukazov pomáhajú pri príprave útoku."
  },
  {
    "topic": "zverejnovanie",
    "order": 5,
    "difficulty": "hard",
    "multiple": true,
    "question": "Na čo útočníci využívajú verejne dostupné informácie o zamestnancoch?",
    "options": [
      {
        "text": "Na phishingové e-maily šité na mieru",
        "correct": true
      },
      {
        "text": "Na zistenie, kto schvaľuje platby a kto je jeho asistent",
        "correct": true
      },
      {
        "text": "Na uveriteľnú zámienku pri telefonáte",
        "correct": true
      },
      {
        "text": "Na nič, verejné informácie sa zneužiť nedajú",
        "correct": false
      }
    ],
    "explanation": "Aj neškodné informácie sa dajú poskladať do presvedčivého útoku. Čím viac útočník vie, tým uveriteľnejšie znie."
  },
  {
    "topic": "zverejnovanie",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Vo vlaku vám volá kolega kvôli rozpracovanému verejnému obstarávaniu. Čo je správne?",
    "options": [
      {
        "text": "Preberiem to, nikto nepočúva.",
        "correct": false
      },
      {
        "text": "Preberiem to po anglicky, aby tomu okolie nerozumelo.",
        "correct": false
      },
      {
        "text": "Poviem, že zavolám neskôr, alebo hovorím len všeobecne bez podrobností.",
        "correct": true
      },
      {
        "text": "Preberiem to, len nepoviem názov úradu.",
        "correct": false
      }
    ],
    "explanation": "Cudzí ľudia okolo počujú všetko a spoznať, o ktorý úrad ide, je často ľahké. Citlivé veci počkajú na súkromie."
  },
  {
    "topic": "navstevy",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Prichádza vám návšteva. Čo je správne?",
    "options": [
      {
        "text": "Pošlem jej kód od vchodu, nech príde rovno ku mne.",
        "correct": false
      },
      {
        "text": "Vyzdvihnem ju na recepcii a sprevádzam ju po celý čas.",
        "correct": true
      },
      {
        "text": "Recepcia jej povie, kde sedím, nájde si ma sama.",
        "correct": false
      },
      {
        "text": "Nechám ju čakať v mojej kancelárii, kým sa vrátim z porady.",
        "correct": false
      }
    ],
    "explanation": "Za návštevu zodpovedá ten, kto ju pozval. Sama by sa nemala pohybovať po úrade."
  },
  {
    "topic": "navstevy",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Pri tlačiarni pracuje technik, o ktorom nič neviete. Čo urobíte?",
    "options": [
      {
        "text": "Nechám ho pracovať, má predsa náradie.",
        "correct": false
      },
      {
        "text": "Slušne sa spýtam, kto ho objednal, a overím to u IT alebo správy budovy.",
        "correct": true
      },
      {
        "text": "Ponúknem mu svoj počítač, ak bude potrebovať.",
        "correct": false
      },
      {
        "text": "Nič, nie je to moja vec.",
        "correct": false
      }
    ],
    "explanation": "Uniforma ani náradie nie sú dôkaz. Skutočného technika overenie nezdrží."
  },
  {
    "topic": "navstevy",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Volá dodávateľ softvéru, že sa potrebuje pripojiť na váš počítač kvôli aktualizácii. Čo urobíte?",
    "options": [
      {
        "text": "Nainštalujem program, ktorý mi pošle.",
        "correct": false
      },
      {
        "text": "Nadiktujem mu svoje heslo, aby to bolo rýchlejšie.",
        "correct": false
      },
      {
        "text": "Odkážem ho na IT, ktoré vzdialený prístup dodávateľov riadi.",
        "correct": true
      },
      {
        "text": "Súhlasím, ak sa predstaví názvom firmy, ktorú poznám.",
        "correct": false
      }
    ],
    "explanation": "Vzdialený prístup dáva plnú kontrolu nad počítačom. Povoľuje a sleduje ho IT, nie jednotlivý zamestnanec."
  },
  {
    "topic": "navstevy",
    "order": 4,
    "difficulty": "medium",
    "multiple": true,
    "question": "Čo platí pri zdieľaní dokumentov s externou firmou?",
    "options": [
      {
        "text": "Zdieľam len dokumenty, ktoré na prácu potrebuje.",
        "correct": true
      },
      {
        "text": "Prístup má obmedzenú dobu platnosti.",
        "correct": true
      },
      {
        "text": "Po skončení spolupráce sa prístup ruší.",
        "correct": true
      },
      {
        "text": "Najjednoduchšie je dať jej prístup k celému priečinku oddelenia.",
        "correct": false
      }
    ],
    "explanation": "Prístup externistu má byť čo najmenší a časovo obmedzený, aby sa po skončení zákazky nedal zneužiť."
  },
  {
    "topic": "navstevy",
    "order": 5,
    "difficulty": "hard",
    "multiple": true,
    "question": "Prečo útočníci často útočia cez dodávateľov?",
    "options": [
      {
        "text": "Dodávateľ má legitímny prístup do systémov alebo budovy.",
        "correct": true
      },
      {
        "text": "E-mailom dodávateľa ľudia dôverujú, takže sa dá zneužiť na podvod.",
        "correct": true
      },
      {
        "text": "Bezpečnosť dodávateľa úrad priamo neriadi.",
        "correct": true
      },
      {
        "text": "Dodávatelia nemajú žiadne zabezpečenie.",
        "correct": false
      }
    ],
    "explanation": "Útok cez dôveryhodného partnera obchádza mnohé obranné opatrenia úradu. Preto je bezpečnosť dodávateľského reťazca dôležitou témou."
  },
  {
    "topic": "navstevy",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Návšteva sa počas stretnutia ospravedlní, že ide na toaletu. Po 15 minútach sa stále nevrátila. Čo urobíte?",
    "options": [
      {
        "text": "Počkám, určite sa vráti.",
        "correct": false
      },
      {
        "text": "Pokračujem v práci, návšteva je dospelá.",
        "correct": false
      },
      {
        "text": "Idem ju hľadať a ak ju nenájdem, informujem recepciu alebo bezpečnostnú službu.",
        "correct": true
      },
      {
        "text": "Zamknem kanceláriu a stretnutie ukončím.",
        "correct": false
      }
    ],
    "explanation": "Za návštevu zodpovedáte. Zmiznutie návštevy môže byť nevinné, ale aj pokus o prístup do priestorov, kam nemá."
  },
  {
    "topic": "odchod",
    "order": 1,
    "difficulty": "easy",
    "multiple": false,
    "question": "Odchádzate z úradu. Môžete si skopírovať dokumenty, ktoré ste vytvorili?",
    "options": [
      {
        "text": "Áno, ja som ich vytvoril.",
        "correct": false
      },
      {
        "text": "Áno, ak neobsahujú osobné údaje.",
        "correct": false
      },
      {
        "text": "Nie, patria úradu – odovzdám ich kolegom.",
        "correct": true
      },
      {
        "text": "Áno, ak ich uložím len na šifrovaný USB kľúč.",
        "correct": false
      }
    ],
    "explanation": "Dokumenty vytvorené pri práci patria úradu, bez ohľadu na to, kto ich napísal."
  },
  {
    "topic": "odchod",
    "order": 2,
    "difficulty": "easy",
    "multiple": true,
    "question": "Čo pri odchode vrátite?",
    "options": [
      {
        "text": "Služobný notebook a telefón",
        "correct": true
      },
      {
        "text": "Vstupnú kartu",
        "correct": true
      },
      {
        "text": "Kľúče a bezpečnostné tokeny",
        "correct": true
      },
      {
        "text": "Nič, služobné zariadenia zostávajú zamestnancovi",
        "correct": false
      }
    ],
    "explanation": "Všetko, čo vám úrad zapôžičal, sa pri odchode vracia. Karta ani kľúče nesmú zostať u bývalého zamestnanca."
  },
  {
    "topic": "odchod",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Prešli ste na iné oddelenie a stále máte prístup do systémov starého oddelenia. Čo urobíte?",
    "options": [
      {
        "text": "Nechám ho, môže sa hodiť.",
        "correct": false
      },
      {
        "text": "Nevadí to, kým ho nepoužívam.",
        "correct": false
      },
      {
        "text": "Dám vedieť nadriadenému alebo IT, aby ho zrušili.",
        "correct": true
      },
      {
        "text": "Svoje prihlasovacie údaje odovzdám nástupcovi.",
        "correct": false
      }
    ],
    "explanation": "Nepotrebný prístup zväčšuje škodu, ak útočník získa váš účet. Prihlasovacie údaje sa nikdy neodovzdávajú."
  },
  {
    "topic": "odchod",
    "order": 4,
    "difficulty": "medium",
    "multiple": false,
    "question": "Kde majú byť podklady k rozpracovanému projektu pred vaším odchodom?",
    "options": [
      {
        "text": "V mojom osobnom OneDrive",
        "correct": false
      },
      {
        "text": "Na mojom notebooku",
        "correct": false
      },
      {
        "text": "Na tímovom úložisku úradu, kde ich vidia kolegovia",
        "correct": true
      },
      {
        "text": "V mojej e-mailovej schránke",
        "correct": false
      }
    ],
    "explanation": "Po zrušení účtu sa kolegovia k osobnému úložisku ani schránke nedostanú. Tímové úložisko zostane."
  },
  {
    "topic": "odchod",
    "order": 5,
    "difficulty": "hard",
    "multiple": true,
    "question": "Člen vášho tímu končí v piatok. Čo ako vedúci zabezpečíte?",
    "options": [
      {
        "text": "Včas to nahlásim, aby bol účet zablokovaný k poslednému dňu.",
        "correct": true
      },
      {
        "text": "Zmeníme zdieľané heslá, ktoré poznal.",
        "correct": true
      },
      {
        "text": "Prevezmem jeho agendu a dokumenty.",
        "correct": true
      },
      {
        "text": "Nechám mu účet aktívny ešte mesiac, keby sa niečo hľadalo.",
        "correct": false
      }
    ],
    "explanation": "Účet bývalého zamestnanca je častý spôsob prístupu, ktorý si nikto nevšimne. Dokumenty sa dajú zachovať aj bez aktívneho účtu."
  },
  {
    "topic": "odchod",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Bývalý kolega vás po odchode požiada o internú prezentáciu, ktorú ste spolu pripravovali. Čo urobíte?",
    "options": [
      {
        "text": "Pošlem mu ju, robil na nej aj on.",
        "correct": false
      },
      {
        "text": "Pošlem ju na jeho súkromný e-mail, aby to bolo diskrétne.",
        "correct": false
      },
      {
        "text": "Nepošlem ju – je to interný dokument a on už nie je zamestnancom úradu.",
        "correct": true
      },
      {
        "text": "Pošlem ju bez posledných snímok.",
        "correct": false
      }
    ],
    "explanation": "Odchodom zaniká dôvod, prečo mal k interným dokumentom prístup. Ak potrebuje niečo verejné, nájde to vo zverejnenej verzii."
  },
  {
    "topic": "zakonne-povinnosti",
    "order": 1,
    "difficulty": "easy",
    "multiple": true,
    "question": "Ktoré udalosti má zmysel nahlásiť?",
    "options": [
      {
        "text": "Klikol som na odkaz v podvodnom e-maile.",
        "correct": true
      },
      {
        "text": "Takmer som zadal heslo na falošnej stránke, ale včas som si všimol adresu.",
        "correct": true
      },
      {
        "text": "Neznámy človek sa telefonicky vypytoval, aké systémy úrad používa.",
        "correct": true
      },
      {
        "text": "Vypršala mi platnosť hesla a zmenil som si ho.",
        "correct": false
      }
    ],
    "explanation": "Hlási sa každý incident aj pokus o útok, ktorý sa podarilo odvrátiť. Bežná zmena hesla je štandardný postup."
  },
  {
    "topic": "zakonne-povinnosti",
    "order": 2,
    "difficulty": "easy",
    "multiple": false,
    "question": "Ktorý zákon upravuje kybernetickú bezpečnosť a preberá smernicu NIS2?",
    "options": [
      {
        "text": "Zákon o kybernetickej bezpečnosti (č. 69/2018 Z. z.)",
        "correct": true
      },
      {
        "text": "Zákon o ochrane osobných údajov (č. 18/2018 Z. z.)",
        "correct": false
      },
      {
        "text": "Zákon o archívoch a registratúrach (č. 395/2002 Z. z.)",
        "correct": false
      },
      {
        "text": "Zákon o slobodnom prístupe k informáciám (č. 211/2000 Z. z.)",
        "correct": false
      }
    ],
    "explanation": "Smernicu NIS2 preberá novela zákona o kybernetickej bezpečnosti, účinná od 1. januára 2025."
  },
  {
    "topic": "zakonne-povinnosti",
    "order": 3,
    "difficulty": "medium",
    "multiple": false,
    "question": "Prečo sa hlásia aj udalosti, pri ktorých nevznikla žiadna škoda?",
    "options": [
      {
        "text": "Aby sa našiel vinník.",
        "correct": false
      },
      {
        "text": "Ukazujú slabé miesto a pomôžu zachytiť útok, ktorý môže pokračovať u ďalších kolegov.",
        "correct": true
      },
      {
        "text": "Lebo za každú udalosť sa platí pokuta.",
        "correct": false
      },
      {
        "text": "Takéto udalosti sa nehlásia.",
        "correct": false
      }
    ],
    "explanation": "Útočníci zvyčajne skúšajú viac ľudí naraz. Jedno včasné hlásenie môže ochrániť celý úrad."
  },
  {
    "topic": "zakonne-povinnosti",
    "order": 4,
    "difficulty": "medium",
    "multiple": true,
    "question": "Ktoré tvrdenia sú pravdivé?",
    "options": [
      {
        "text": "Mlčanlivosť o osobných údajoch trvá aj po skončení pracovného pomeru.",
        "correct": true
      },
      {
        "text": "S utajovanými skutočnosťami smie pracovať len oprávnená osoba.",
        "correct": true
      },
      {
        "text": "Spisy úradu sa vyraďujú podľa zákona o archívoch a registratúrach.",
        "correct": true
      },
      {
        "text": "Interné smernice úradu sú len odporúčania.",
        "correct": false
      }
    ],
    "explanation": "Zákony aj interné smernice sú záväzné. Smernice úradu podrobnejšie upravujú, ako zákonné povinnosti plniť v praxi."
  },
  {
    "topic": "zakonne-povinnosti",
    "order": 5,
    "difficulty": "hard",
    "multiple": true,
    "question": "Čo priniesla novela zákona o kybernetickej bezpečnosti účinná od 1. januára 2025?",
    "options": [
      {
        "text": "Podrobnejšiu povinnosť hlásiť kybernetické incidenty",
        "correct": true
      },
      {
        "text": "Väčší dôraz na bezpečnosť dodávateľského reťazca",
        "correct": true
      },
      {
        "text": "Bezpečnostné opatrenia založené na analýze rizík",
        "correct": true
      },
      {
        "text": "Zrušenie povinnosti auditu kybernetickej bezpečnosti",
        "correct": false
      }
    ],
    "explanation": "Novela rozšírila a spresnila povinnosti, vrátane hlásenia incidentov a dohľadu nad dodávateľmi. Audity a samohodnotenia zostávajú."
  },
  {
    "topic": "zakonne-povinnosti",
    "order": 6,
    "difficulty": "hard",
    "multiple": false,
    "question": "Poslali ste zlý súbor externému partnerovi a bojíte sa následkov. Čo je správne?",
    "options": [
      {
        "text": "Počkám, či si to niekto všimne.",
        "correct": false
      },
      {
        "text": "Poprosím partnera o vymazanie a ďalej to neriešim.",
        "correct": false
      },
      {
        "text": "Hneď to nahlásim, aby úrad mohol obmedziť škodu a stihol zákonné lehoty.",
        "correct": true
      },
      {
        "text": "Nahlásim to, až keď partner potvrdí, že súbor otvoril.",
        "correct": false
      }
    ],
    "explanation": "Pri úniku osobných údajov plynie úradu 72-hodinová lehota od zistenia. Čím skôr sa o omyle dozvie, tým viac môže urobiť."
  }
]
