// Interaktívne cvičenia (dobrovoľné). Obsah je v kóde, v admine sa dajú len vypnúť (Nastavenia cvičení).
// Všetky mená, adresy a domény sú vymyslené – odkazy v ukážkach nikam nevedú.

export type Spot = { id: string; title: string; explain: string }

export type EmailScene = {
  kind: 'email'
  title: string
  fromName: string
  fromAddr: string
  subject: string
  date: string
  greeting: string
  body: string[]
  urgency?: string
  button?: string
  link?: string
  attachment?: string
  signature: string
  to?: string // zobrazí riadok Komu (inak „Komu: mne“) a okno ako koncept
  prompt?: string // vlastná inštrukcia namiesto „Klikajte na miesta, ktoré sú podozrivé.“
  quoted?: { header: string; text: string } // preposlaná história pod správou
  attachments?: { name: string; kind: 'xls' | 'doc' | 'pdf'; preview: string }[] // prílohy s náhľadom
  spots: Partial<
    Record<
      'from' | 'to' | 'subject' | 'greeting' | 'urgency' | 'link' | 'attachment' | 'signature' | 'body0' | 'body1' | 'body2' | 'quoted' | 'att0' | 'att1',
      Spot
    >
  >
}

export type SmsScene = {
  kind: 'sms'
  title: string
  sender: string
  time: string
  text: string
  link: string
  spots: Partial<Record<'sender' | 'text' | 'link' | 'time', Spot>>
}

export type DeskScene = {
  kind: 'desk'
  title: string
  spots: Partial<Record<'postit' | 'screen' | 'usb' | 'papers' | 'badge' | 'phone', Spot>>
}

export type PostScene = {
  kind: 'post'
  title: string
  prompt?: string
  author: string
  text: string
  board: string[]
  inbox: string[]
  badge: string
  spots: Partial<Record<'text' | 'board' | 'monitor' | 'badge', Spot>>
}

export type Scene = EmailScene | SmsScene | DeskScene | PostScene

export type ChoiceItem = { label: string; title: string; detail?: string; question?: string; options: string[]; correct: number; explain: string }

export type CardItem = {
  channel: 'E-mail' | 'SMS' | 'Telefonát' | 'Teams' | 'List'
  from: string
  text: string
  fraud: boolean
  explain: string
}

export type UrlItem = { url: string; question: string; options: string[]; correct: number; explain: string; realDomain: string }

export type DialogNode = {
  id: string
  speaker?: string
  line: string
  options?: { text: string; next: string }[]
  end?: 'good' | 'bad'
  explain?: string
}

export type MfaItem = { context: string; prompt: { app: string; place: string; device: string; time: string; number?: string }; approve: boolean; explain: string }

type Base = { slug: string; title: string; summary: string; icon: string; module: string; topics: string[]; minutes: number }

export type Exercise =
  | (Base & { type: 'hotspot'; scenes: Scene[] })
  | (Base & { type: 'cards'; items: CardItem[] })
  | (Base & { type: 'url'; items: UrlItem[] })
  | (Base & { type: 'dialog'; intro: string; nodes: DialogNode[] })
  | (Base & { type: 'mfa'; items: MfaItem[] })
  | (Base & { type: 'password' })
  | (Base & { type: 'choice'; question: string; items: ChoiceItem[] })

const SE = 'socialne-inzinierstvo'
const M2 = 'zaklady-kyberbezpecnosti'
const M3 = 'ochrana-informacii'
const LEVELS = ['Verejné', 'Interné', 'Citlivé', 'Utajovaná skutočnosť']
const SEND = ['Áno', 'Áno, ale chránene', 'Nie']

export const EXERCISES: Exercise[] = [
  // ───────────────────────────── 1. Nájdi znaky podvodu
  {
    slug: 'najdi-znaky-podvodu',
    title: 'Nájdi znaky podvodu',
    summary: 'Tri realistické správy – e-mail, SMS a faktúra. Klikajte na miesta, ktoré vás majú zastaviť.',
    icon: 'mail-search',
    module: SE,
    topics: ['phishing', 'smishing', 'bec'],
    minutes: 5,
    type: 'hotspot',
    scenes: [
      {
        kind: 'email',
        title: 'E-mail „od IT podpory“',
        fromName: 'IT Helpdesk',
        fromAddr: 'helpdesk@vicepremier-gov.sk-overenie.com',
        subject: 'NALIEHAVÉ: Vaša schránka bude zablokovaná',
        date: 'dnes 07:52',
        greeting: 'Vážený používateľ,',
        body: [
          'zistili sme, že vaša poštová schránka prekročila limit a neprešla bezpečnostným overením.',
          'Aby ste nestratili prístup k e-mailom, potvrďte svoje prihlasovacie údaje.',
        ],
        urgency: 'Ak overenie nedokončíte do 2 hodín, schránka bude natrvalo zablokovaná.',
        button: 'Overiť schránku',
        link: 'https://vicepremier-gov.sk-overenie.com/owa/login',
        signature: 'S pozdravom, IT oddelenie',
        spots: {
          from: { id: 'from', title: 'Cudzia adresa odosielateľa', explain: 'Skutočná doména je sk-overenie.com, nie vicepremier.gov.sk. Meno „IT Helpdesk“ si môže napísať ktokoľvek.' },
          subject: { id: 'subject', title: 'Naliehavosť už v predmete', explain: 'Veľké písmená a „NALIEHAVÉ“ majú vyvolať paniku, aby ste nečítali pozorne.' },
          greeting: { id: 'greeting', title: 'Neosobné oslovenie', explain: 'IT úradu vás pozná menom. „Vážený používateľ“ je typické pre hromadný phishing.' },
          urgency: { id: 'urgency', title: 'Časový tlak a hrozba', explain: '„Do 2 hodín“ a „natrvalo zablokovaná“ – útočník vám berie čas na overenie.' },
          link: { id: 'link', title: 'Odkaz na podvodnú stránku', explain: 'Odkaz vedie na sk-overenie.com. Skutočná doména je posledná časť pred prvým lomítkom.' },
        },
      },
      {
        kind: 'sms',
        title: 'SMS od „kuriéra“',
        sender: '+421 948 117 302',
        time: '14:27',
        text: 'Vasa zasielka c. SK83920 nemohla byt dorucena pre nedoplatok 1,49 EUR. Doplatte do 24 hod, inak bude vratena:',
        link: 'https://balik-sk.delivery-track.top/sk',
        spots: {
          sender: { id: 'sender', title: 'Súkromné číslo namiesto služby', explain: 'Kuriérske firmy posielajú SMS z krátkeho čísla alebo pod menom, nie zo súkromného mobilu.' },
          text: { id: 'text', title: 'Malá suma a lehota', explain: 'Malá suma znižuje ostražitosť a „do 24 hodín“ tlačí na rýchlu reakciu. Cieľom sú údaje z karty.' },
          link: { id: 'link', title: 'Podivná doména', explain: 'delivery-track.top nemá s kuriérom nič spoločné. Stav zásielky si overte v aplikácii alebo na webe kuriéra, ktorý zadáte sami.' },
        },
      },
      {
        kind: 'email',
        title: 'Faktúra so zmenou účtu',
        fromName: 'Martin Kováč – TechServis s.r.o.',
        fromAddr: 'm.kovac@techservis-sro.eu',
        subject: 'RE: Faktúra 2026/1187 – zmena bankového spojenia',
        date: 'včera 16:41',
        greeting: 'Dobrý deň, pani Horná,',
        body: [
          'v prílohe posielam faktúru za servis z novembra.',
          'Upozorňujeme, že sme zmenili banku. Platbu prosím pošlite už na nový účet SK31 1200 0000 1987 4263 5541.',
          'Kvôli audit-u prosím zatiaľ nevolajte na naše staré číslo, všetko riešime e-mailom.',
        ],
        urgency: 'Faktúra je po splatnosti, prosím o úhradu ešte dnes.',
        attachment: 'Faktura_2026_1187.pdf',
        signature: 'Martin Kováč, obchodné oddelenie',
        spots: {
          from: { id: 'from', title: 'Podobná, ale iná doména', explain: 'Dodávateľ doteraz písal z techservis.sk. techservis-sro.eu vyzerá dôveryhodne, no je to iná doména.' },
          body1: { id: 'body1', title: 'Zmena čísla účtu e-mailom', explain: 'Zmenu bankového spojenia vždy overte telefonicky na čísle zo zmluvy, nie z e-mailu.' },
          body2: { id: 'body2', title: 'Odrádza od overenia', explain: '„Nevolajte, riešime len e-mailom“ – útočník chce zabrániť, aby ste si to overili inou cestou.' },
          urgency: { id: 'urgency', title: 'Tlak na rýchlu platbu', explain: '„Ešte dnes“ a „po splatnosti“ majú zabrániť tomu, aby ste platbu konzultovali s kolegami.' },
        },
      },
    ],
  },

  // ───────────────────────────── 2. Podvod, alebo v poriadku?
  {
    slug: 'podvod-alebo-v-poriadku',
    title: 'Podvod, alebo v poriadku?',
    summary: 'Desať rýchlych správ. Pri každej rozhodnite – nie každá je podvod.',
    icon: 'cards',
    module: SE,
    topics: ['phishing', 'smishing', 'quishing', 'vishing'],
    minutes: 4,
    type: 'cards',
    items: [
      { channel: 'E-mail', from: 'Microsoft 365 <no-reply@m365-security-alerts.com>', text: 'Zistili sme prihlásenie z Ruska. Ak ste to neboli vy, okamžite si zmeňte heslo cez tento odkaz.', fraud: true, explain: 'Doména m365-security-alerts.com nepatrí Microsoftu a odkaz na zmenu hesla v e-maile je typická pasca. Heslo si meňte len cez známu stránku.' },
      { channel: 'Teams', from: 'Eva Horná (váš odbor)', text: 'Ahoj, pošleš mi ešte dnes podklady k porade? Ďakujem.', fraud: false, explain: 'Bežná pracovná žiadosť od kolegyne cez interný nástroj, bez odkazu, bez tlaku na peniaze či údaje.' },
      { channel: 'SMS', from: 'Banka', text: 'Vas ucet bol zablokovany. Odblokujte ho na: https://banka-sk-overenie.top', fraud: true, explain: 'Banky neposielajú odkazy na odblokovanie účtu. Doména .top s „overenie“ je podvod.' },
      { channel: 'E-mail', from: 'IT Helpdesk <helpdesk@uppvl.sk>', text: 'V sobotu od 8:00 do 12:00 bude odstávka e-mailu z dôvodu údržby. Netreba nič robiť.', fraud: false, explain: 'Informatívny oznam bez odkazu, bez žiadosti o heslo či akciu. Takto vyzerá bežná správa IT.' },
      { channel: 'Telefonát', from: '„Microsoft podpora“', text: 'Váš počítač posiela vírusy. Nainštalujte si program na vzdialenú pomoc, aby sme to opravili.', fraud: true, explain: 'Microsoft nikomu takto nevolá. Program na vzdialený prístup by útočníkovi dal kontrolu nad počítačom.' },
      { channel: 'E-mail', from: 'Riaditeľ odboru <riaditel.odboru@gmail.com>', text: 'Som na rokovaní, nemôžem volať. Potrebujem, aby si hneď kúpil 5 darčekových kariet a poslal mi kódy.', fraud: true, explain: 'Súkromná adresa, nedostupnosť a darčekové karty – klasický podvod „CEO fraud“. Overte si to osobne alebo telefonicky.' },
      { channel: 'List', from: 'QR kód na parkovacom automate', text: 'Platba za parkovanie – naskenujte QR kód. (Nálepka je nalepená cez pôvodný kód.)', fraud: true, explain: 'Prelepený QR kód môže viesť na falošnú platobnú stránku. Platbu urobte cez oficiálnu aplikáciu alebo automat.' },
      { channel: 'E-mail', from: 'Kolega Peter <peter.maly@vicepremier.gov.sk>', text: 'Posielam ti zápisnicu z porady, ako sme sa dohodli. (príloha Zapisnica_porada.docx)', fraud: false, explain: 'Očakávaná príloha od kolegu z domény úradu, nadväzuje na dohodu. Pri pochybnosti sa ho stačí krátko spýtať.' },
      { channel: 'SMS', from: '8888', text: 'Váš prihlasovací kód je 482913. Ak ste o kód nežiadali, ignorujte túto správu a nikomu ho nehovorte.', fraud: false, explain: 'Kód, o ktorý ste požiadali pri prihlásení, je v poriadku. Podvod by bol, keby ho od vás niekto pýtal.' },
      { channel: 'E-mail', from: 'HR oddelenie <hr@vicepremier.gov.sk.odmeny-2026.com>', text: 'Zoznam ročných odmien je k dispozícii. Prihláste sa a pozrite si svoju sumu.', fraud: true, explain: 'Skutočná doména je odmeny-2026.com – úrad je len začiatok adresy. Zvedavosť na odmeny je obľúbená návnada.' },
    ],
  },

  // ───────────────────────────── 3. Skontroluj odkaz
  {
    slug: 'skontroluj-odkaz',
    title: 'Skontroluj odkaz',
    summary: 'Kam vás odkaz naozaj zavedie? Naučte sa nájsť skutočnú doménu v adrese.',
    icon: 'link',
    module: M2,
    topics: ['bezpecny-internet', 'phishing'],
    minutes: 4,
    type: 'url',
    items: [
      { url: 'https://vicepremier.gov.sk.overenie-uctu.com/prihlasenie', question: 'Kam vás odkaz naozaj zavedie?', options: ['vicepremier.gov.sk', 'overenie-uctu.com', 'prihlasenie'], correct: 1, realDomain: 'overenie-uctu.com', explain: 'Rozhoduje posledná časť pred prvým lomítkom: overenie-uctu.com. „vicepremier.gov.sk“ je len zavádzajúci začiatok.' },
      { url: 'https://mail.vicepremier.gov.sk/owa/', question: 'Patrí tento odkaz úradu?', options: ['Áno, doména je vicepremier.gov.sk', 'Nie, doména je mail.vicepremier', 'Nedá sa určiť'], correct: 0, realDomain: 'vicepremier.gov.sk', explain: '„mail.“ je len poddoména. Skutočná doména je vicepremier.gov.sk – odkaz je v poriadku.' },
      { url: 'https://login.rnicrosoftonline.com/common/oauth2', question: 'Je to prihlasovacia stránka Microsoftu?', options: ['Áno', 'Nie, je to preklepová doména'], correct: 1, realDomain: 'rnicrosoftonline.com', explain: '„rn“ vyzerá ako „m“. Doména rnicrosoftonline.com nepatrí Microsoftu.' },
      { url: 'https://sharepoint.com.dokumenty-uradu.info/zmluva.pdf', question: 'Kam vás odkaz naozaj zavedie?', options: ['sharepoint.com', 'dokumenty-uradu.info', 'zmluva.pdf'], correct: 1, realDomain: 'dokumenty-uradu.info', explain: 'Zložené meno začína „sharepoint.com“, ale doména je dokumenty-uradu.info.' },
      { url: 'https://www.slovensko.sk/sk/titulna-stranka', question: 'Patrí odkaz portálu slovensko.sk?', options: ['Áno', 'Nie'], correct: 0, realDomain: 'slovensko.sk', explain: 'Doména je slovensko.sk, „www.“ je bežná poddoména. Odkaz je v poriadku.' },
      { url: 'https://slovensko-sk.eu/overenie-eid', question: 'Je to portál slovensko.sk?', options: ['Áno', 'Nie, je to iná doména'], correct: 1, realDomain: 'slovensko-sk.eu', explain: 'slovensko-sk.eu je úplne iná doména, ktorá len napodobňuje skutočný portál.' },
      { url: 'https://helpdesk.uppvl.sk/issues/new', question: 'Kam vás odkaz zavedie?', options: ['uppvl.sk – IT Helpdesk úradu', 'helpdesk.sk', 'issues.sk'], correct: 0, realDomain: 'uppvl.sk', explain: 'Doména je uppvl.sk, „helpdesk.“ je poddoména. Toto je skutočný IT Helpdesk.' },
      { url: 'http://192.168.14.7/login.php', question: 'Čo je na tomto odkaze podozrivé?', options: ['Nič', 'Namiesto mena je IP adresa a chýba HTTPS'], correct: 1, realDomain: '192.168.14.7', explain: 'Prihlasovacia stránka na holej IP adrese a bez HTTPS je silný varovný signál.' },
    ],
  },

  // ───────────────────────────── 4. Telefonát
  {
    slug: 'telefonat',
    title: 'Telefonát z „IT podpory“',
    summary: 'Volá vám neznámy človek, že rieši problém s vaším účtom. Ako zareagujete?',
    icon: 'phone',
    module: SE,
    topics: ['vishing', 'pretexting'],
    minutes: 3,
    type: 'dialog',
    intro: 'Je piatok 15:40. Zazvoní vám služobný telefón z neznámeho čísla.',
    nodes: [
      { id: 'start', speaker: 'Volajúci', line: 'Dobrý deň, Tomáš z IT podpory. Vidíme, že z vášho účtu odchádza podozrivá pošta. Musíme to rýchlo vyriešiť, máte chvíľu?', options: [{ text: 'Áno, čo potrebujete?', next: 'help' }, { text: 'Z ktorého oddelenia ste? Zavolám vám späť cez helpdesk.', next: 'callback' }] },
      { id: 'help', speaker: 'Volajúci', line: 'Výborne. Teraz vám príde na mobil kód. Nadiktujte mi ho, aby som mohol zablokovať útočníka.', options: [{ text: 'Dobre, kód je 482 913.', next: 'bad_code' }, { text: 'Kód nikomu nediktujem. Ozvem sa na helpdesk sám.', next: 'callback' }] },
      { id: 'callback', speaker: 'Volajúci', line: 'Na to nie je čas, každá minúta je dôležitá! Ak to nevyriešime hneď, budete za únik zodpovedný vy.', options: [{ text: 'Tak dobre, nechcem mať problém. Čo mám urobiť?', next: 'pressure' }, { text: 'Rozumiem, ale bez overenia nič nerobím. Hovor ukončím a volám helpdesk.', next: 'good_end' }] },
      { id: 'pressure', speaker: 'Volajúci', line: 'Otvorte si stránku pomoc-it.net a nainštalujte program, cez ktorý sa vám pripojím.', options: [{ text: 'Inštalujem…', next: 'bad_install' }, { text: 'Toto nie je štandardný postup. Končím a nahlásim to.', next: 'good_end' }] },
      { id: 'bad_code', line: 'Útočník práve použil váš kód a prihlásil sa do vašej schránky.', end: 'bad', explain: 'Kód z SMS alebo aplikácie je posledná ochrana účtu. Skutočné IT ho nikdy nepotrebuje. Zmeňte heslo a hneď to nahláste.' },
      { id: 'bad_install', line: 'Program dal útočníkovi plnú kontrolu nad vaším počítačom.', end: 'bad', explain: 'IT úradu vás nikdy nežiada inštalovať program z neznámej stránky. Odpojte počítač zo siete a okamžite volajte IT Helpdesk.' },
      { id: 'good_end', line: 'Hovor ste ukončili, zavolali na IT Helpdesk a nahlásili pokus o podvod. IT varovalo celý úrad.', end: 'good', explain: 'Presne tak: zámienka (problém s účtom), časový tlak a hrozba zodpovednosťou sú typické znaky vishingu. Overenie spätným volaním na známe číslo útok zastaví.' },
    ],
  },

  // ───────────────────────────── 5. Čistý stôl
  {
    slug: 'cisty-stol',
    title: 'Čistý stôl',
    summary: 'Kolega odišiel na obed. Nájdite na jeho stole všetko, čo by mohol zneužiť cudzí človek.',
    icon: 'desk',
    module: M2,
    topics: ['zariadenie', 'tailgating', 'hesla'],
    minutes: 3,
    type: 'hotspot',
    scenes: [
      {
        kind: 'desk',
        title: 'Stôl kolegu počas obeda',
        spots: {
          screen: { id: 'screen', title: 'Odomknutý počítač', explain: 'Ktokoľvek môže čítať poštu, posielať e-maily jeho menom alebo kopírovať dokumenty. Stačí Win + L.' },
          postit: { id: 'postit', title: 'Heslo na lístku', explain: 'Lístok s heslom na monitore uvidí každý, kto prejde okolo – aj návšteva či upratovacia služba.' },
          usb: { id: 'usb', title: 'Neznámy USB kľúč', explain: 'Nájdený alebo darovaný USB kľúč môže spustiť škodlivý kód. Nepripájajte ho, odovzdajte IT.' },
          papers: { id: 'papers', title: 'Citlivé dokumenty na stole', explain: 'Vytlačené mzdy či osobné údaje patria do zamknutej skrinky, nepotrebné do skartovačky.' },
          badge: { id: 'badge', title: 'Vstupná karta na stole', explain: 'S kartou sa cudzí človek dostane do zabezpečených priestorov. Noste ju pri sebe.' },
        },
      },
    ],
  },

  // ───────────────────────────── 6. MFA výzvy
  {
    slug: 'mfa-vyzvy',
    title: 'Schváliť, alebo zamietnuť?',
    summary: 'Na telefón vám prichádzajú výzvy na prihlásenie. Ktoré schválite?',
    icon: 'shield-check',
    module: M2,
    topics: ['mfa'],
    minutes: 3,
    type: 'mfa',
    items: [
      { context: 'Práve ste na svojom notebooku v kancelárii zadali heslo do Outlooku.', prompt: { app: 'Microsoft 365', place: 'Bratislava, Slovensko', device: 'Windows · Outlook', time: 'teraz' }, approve: true, explain: 'Výzva prišla hneď po vašom vlastnom prihlásení a údaje sedia – schváliť je v poriadku.' },
      { context: 'Sedíte doma pri večeri. Telefón zrazu ukáže výzvu na prihlásenie.', prompt: { app: 'Microsoft 365', place: 'São Paulo, Brazília', device: 'Windows · Chrome', time: '21:14' }, approve: false, explain: 'Neprihlasujete sa a lokalita nesedí. Niekto pozná vaše heslo – zamietnite, zmeňte heslo a nahláste to.' },
      { context: 'Za poslednú minútu vám prišli už tri rovnaké výzvy. Toto je štvrtá.', prompt: { app: 'Microsoft 365', place: 'Bratislava, Slovensko', device: 'Windows · Edge', time: 'teraz' }, approve: false, explain: 'Opakované výzvy sú útok zahltením (MFA fatigue). Ani pri známej lokalite neschvaľujte nič, čo ste nespustili.' },
      { context: 'Volá vám „technik z IT“: „O chvíľu vám príde výzva, potvrďte ju prosím, testujeme váš účet.“', prompt: { app: 'Microsoft 365', place: 'Bratislava, Slovensko', device: 'Windows · Chrome', time: 'teraz' }, approve: false, explain: 'Skutočné IT vás nikdy nežiada schváliť výzvu. Toto je kombinácia vishingu a obchádzania MFA.' },
      { context: 'Ste na služobnej ceste v Košiciach a v hoteli sa pripájate na VPN úradu.', prompt: { app: 'VPN úradu', place: 'Košice, Slovensko', device: 'Windows · VPN klient', time: 'teraz' }, approve: true, explain: 'Prihlásenie ste práve spustili vy a lokalita zodpovedá miestu, kde ste. Schváliť je v poriadku.' },
      { context: 'Prihlasujete sa na webe. Obrazovka ukazuje číslo 47 a telefón žiada zadať číslo.', prompt: { app: 'Microsoft 365', place: 'Bratislava, Slovensko', device: 'Windows · Edge', time: 'teraz', number: '47' }, approve: true, explain: 'Číslo na obrazovke a vo výzve sa zhoduje s vaším prihlásením. Takéto párovanie čísla chráni pred omylom.' },
      { context: 'Neprihlasujete sa nikam, ale telefón žiada zadať číslo zobrazené na obrazovke.', prompt: { app: 'Microsoft 365', place: 'Neznáma lokalita', device: 'Neznáme zariadenie', time: 'teraz', number: '?' }, approve: false, explain: 'Žiadnu obrazovku s číslom nevidíte, lebo sa neprihlasujete vy. Zamietnite a nahláste to.' },
    ],
  },

  // ───────────────────────────── 7. Silné heslo
  {
    slug: 'silne-heslo',
    title: 'Silné heslo',
    summary: 'Vyskúšajte, ako dlho by útočník lámal rôzne heslá, a poskladajte si silnú heslovú frázu.',
    icon: 'key',
    module: M2,
    topics: ['hesla'],
    minutes: 3,
    type: 'password',
  },
  // ───────────────────────────── 8. Zaraď dokument (modul 3)
  {
    slug: 'zarad-dokument',
    title: 'Zaraď dokument',
    summary: 'Osem dokumentov z bežnej práce. Pri každom rozhodnite, akú ochranu potrebuje.',
    icon: 'folder-sort',
    module: M3,
    topics: ['klasifikacia', 'osobne-udaje'],
    minutes: 4,
    type: 'choice',
    question: 'Akú úroveň citlivosti má tento dokument?',
    items: [
      { label: 'Dokument', title: 'Tlačová správa o výsledkoch projektu', detail: 'Už zverejnená na webe úradu.', options: LEVELS, correct: 0, explain: 'Dokument určený na zverejnenie a už zverejnený je verejný.' },
      { label: 'Dokument', title: 'Zápisnica z porady oddelenia', detail: 'Rozdelenie úloh na budúci mesiac.', options: LEVELS, correct: 1, explain: 'Bežný pracovný dokument pre zamestnancov úradu – interný, nie pre verejnosť.' },
      { label: 'Tabuľka', title: 'Výplaty zamestnancov odboru', detail: 'Mená, osobné čísla a sumy.', options: LEVELS, correct: 2, explain: 'Mzdy a osobné údaje sú citlivé – vidieť ich majú len tí, ktorí ich potrebujú na prácu.' },
      { label: 'Dokument', title: 'Organizačný pokyn o čerpaní dovoleniek', detail: 'Platí pre všetkých zamestnancov úradu.', options: LEVELS, correct: 1, explain: 'Pokyn je určený zamestnancom úradu, verejnosti sa nezverejňuje – je interný.' },
      { label: 'Dokument', title: 'Bezpečnostná dokumentácia', detail: 'Schéma siete úradu a zoznam serverov.', options: LEVELS, correct: 2, explain: 'Informácie o infraštruktúre by útočníkovi uľahčili útok. Je to citlivý dokument s úzkym okruhom prístupu.' },
      { label: 'Priečinok', title: 'Ponuky uchádzačov vo verejnom obstarávaní', detail: 'Pred vyhodnotením súťaže.', options: LEVELS, correct: 2, explain: 'Únik ponúk pred vyhodnotením by mohol ovplyvniť súťaž. Do vyhodnotenia sú citlivé.' },
      { label: 'List', title: 'Doručená písomnosť s označením „VYHRADENÉ“', detail: 'Stupeň utajenia podľa zákona č. 215/2004 Z. z.', options: LEVELS, correct: 3, explain: 'Vyhradené je zákonný stupeň utajenia. Pracuje s ním len oprávnená osoba – ak ňou nie ste, nič s dokumentom nerobte a nahláste to.' },
      { label: 'Zmluva', title: 'Zmluva z Centrálneho registra zmlúv', detail: 'Zverejnená podľa zákona.', options: LEVELS, correct: 0, explain: 'Zverejnená zmluva je verejná. Interné podklady k nej (napríklad vyjednávanie) však nie.' },
    ],
  },

  // ───────────────────────────── 9. Komu to môžem poslať? (modul 3)
  {
    slug: 'komu-to-poslat',
    title: 'Komu to môžem poslať?',
    summary: 'Dokument, príjemca a spôsob. Rozhodnite, či sa to smie poslať – a ako.',
    icon: 'send-check',
    module: M3,
    topics: ['klasifikacia', 'osobne-udaje', 'email-prilohy', 'odchod'],
    minutes: 4,
    type: 'choice',
    question: 'Smiete to poslať?',
    items: [
      { label: 'E-mail', title: 'Pozvánka na verejný seminár', detail: '→ 40 externým účastníkom, adresy v skrytej kópii', options: SEND, correct: 0, explain: 'Verejná pozvánka s adresami v skrytej kópii je v poriadku – účastníci navzájom nevidia svoje adresy.' },
      { label: 'E-mail', title: 'Zoznam žiadateľov s rodnými číslami', detail: '→ kolegovi z iného odboru, ktorý s nimi nepracuje', options: SEND, correct: 2, explain: 'Osobné údaje dostane len ten, kto ich potrebuje na prácu. Rovnaký úrad nestačí.' },
      { label: 'E-mail', title: 'Zoznam žiadateľov (meno, telefón)', detail: '→ zmluvnému spracovateľovi, ktorý pre úrad robí prieskum', options: SEND, correct: 1, explain: 'Spracovateľ údaje potrebuje a má zmluvu, ale osobné údaje mimo úradu posielajte len chráneným spôsobom podľa postupu úradu.' },
      { label: 'E-mail', title: 'Interná zápisnica z porady', detail: '→ bývalému kolegovi, ktorý odišiel minulý mesiac', options: SEND, correct: 2, explain: 'Odchodom zanikol dôvod, prečo mal k interným dokumentom prístup.' },
      { label: 'Príloha', title: 'Návrh zmluvy s internými komentármi', detail: '→ dodávateľovi, ako Word', options: SEND, correct: 2, explain: 'V takejto podobe nie: komentáre prezradia vyjednávaciu pozíciu úradu. Odstráňte ich a pošlite čistú verziu, najlepšie ako PDF.' },
      { label: 'Odkaz', title: 'Bezpečnostná správa o zraniteľnostiach', detail: '→ kolegovi z IT, ktorý ich opravuje, odkazom z úložiska úradu', options: SEND, correct: 0, explain: 'Kolega ju potrebuje na prácu a odkaz z úložiska úradu dokument neodnáša mimo úradu.' },
      { label: 'E-mail', title: 'Rozpracovaný rozpočet odboru', detail: '→ na vlastný súkromný e-mail, aby ste ho dokončili doma', options: SEND, correct: 2, explain: 'Pracovné dokumenty nepatria do súkromných schránok. Na prácu mimo úradu použite prístup, ktorý úrad poskytuje.' },
    ],
  },

  // ───────────────────────────── 10. Pred odoslaním (modul 3)
  {
    slug: 'pred-odoslanim',
    title: 'Pred odoslaním',
    summary: 'E-mail pre externého partnera je pripravený na odoslanie. Nájdite, čo by z úradu odišlo navyše.',
    icon: 'paperclip',
    module: M3,
    topics: ['email-prilohy', 'klasifikacia'],
    minutes: 3,
    type: 'hotspot',
    scenes: [
      {
        kind: 'email',
        title: 'Preposlaná pozvánka s podkladmi',
        prompt: 'Klikajte na to, čo by z úradu nemalo odísť.',
        fromName: 'Vy',
        fromAddr: 'meno.priezvisko@urad.sk',
        to: 'anna.kral@firma-a.sk; peter.biely@firma-b.sk; jana.cerna@firma-c.sk; +37 ďalších',
        subject: 'FW: Podklady k stretnutiu partnerov',
        date: 'koncept',
        greeting: 'Dobrý deň,',
        body: ['v prílohe posielam podklady k štvrtkovému stretnutiu partnerov projektu.'],
        signature: 'S pozdravom, oddelenie projektov',
        quoted: { header: 'Od: Marek H. (interné) · Komu: tím projektu', text: '„S firmou B máme zlé skúsenosti, nech podpíšu čím skôr, kým si nevšimnú zmenu termínov.“' },
        attachments: [
          { name: 'rozpocet_2027.xlsx', kind: 'xls', preview: 'Hárky: Rozpočet · mzdy (skrytý)' },
          { name: 'navrh_zmluvy.docx', kind: 'doc', preview: 'Komentár J. Malá: „Najviac môžeme ustúpiť o 15 %.“' },
        ],
        spots: {
          to: { id: 'to', title: '40 externých adries v poli Komu', explain: 'Každý účastník uvidí e-mailové adresy všetkých ostatných. Pri hromadnej správe von patria adresy do skrytej kópie.' },
          quoted: { id: 'quoted', title: 'Interná poznámka v histórii vlákna', explain: 'Preposlané vlákno nesie aj staršie interné správy. Pred preposlaním von ho prečítajte celé alebo napíšte novú správu.' },
          att0: { id: 'att0', title: 'Skrytý hárok v Exceli', explain: 'Skrytý hárok „mzdy“ si príjemca zobrazí jedným klikom. Odstráňte ho, alebo pošlite len PDF s tým, čo partner potrebuje.' },
          att1: { id: 'att1', title: 'Komentáre v návrhu zmluvy', explain: 'Interný komentár prezradí vyjednávaciu pozíciu úradu. Pred odoslaním použite Skontrolovať dokument a pošlite čistú verziu.' },
        },
      },
    ],
  },

  // ───────────────────────────── 11. Pred zverejnením (modul 3)
  {
    slug: 'pred-zverejnenim',
    title: 'Pred zverejnením',
    summary: 'Kolegyňa chce zverejniť fotku z kancelárie. Nájdite, čo na nej nemá byť.',
    icon: 'camera',
    module: M3,
    topics: ['zverejnovanie', 'tlac-skartovanie'],
    minutes: 3,
    type: 'hotspot',
    scenes: [
      {
        kind: 'post',
        title: 'Príspevok na sociálnej sieti',
        prompt: 'Klikajte na to, čo by sa nemalo zverejniť.',
        author: 'Martina K.',
        text: 'Budúci týždeň je celé oddelenie na teambuildingu. Kancelária bude prázdna, konečne oddych!',
        board: ['Migrácia systémov', '1. pošta – 12/2026', '2. VPN – 01/2027', 'Wi-Fi: URAD-HOST', 'heslo: Zima2026!'],
        inbox: ['Hlavná P. – Rozpočet', 'Kráľ M. – VO tender', 'IT – Odstávka VPN', 'Riaditeľ – Porada'],
        badge: 'J. Malá',
        spots: {
          text: { id: 'text', title: 'Ohlásená neprítomnosť', explain: 'Útočník sa dozvie, kedy nikto z oddelenia nezdvihne telefón a nemôže si nič overiť. Zážitky zdieľajte až po návrate.' },
          board: { id: 'board', title: 'Tabuľa s plánom a heslom k Wi-Fi', explain: 'Plán migrácie prezrádza, ktoré systémy sa menia a kedy. Heslo k Wi-Fi na fotke je zverejnené heslo.' },
          monitor: { id: 'monitor', title: 'Čitateľný monitor', explain: 'Zoznam e-mailov prezrádza mená, témy aj prebiehajúce obstarávanie. Pred fotením monitor zamknite alebo ho nemajte v zábere.' },
          badge: { id: 'badge', title: 'Vstupná karta', explain: 'Podľa fotky sa dá karta s menom a logom napodobniť. Pred fotením ju schovajte.' },
        },
      },
    ],
  },
]

export const exerciseBySlug = (slug: string) => EXERCISES.find((e) => e.slug === slug) || null

// koľko bodov má cvičenie (na výsledok „X z Y“)
export function exerciseMax(e: Exercise): number {
  switch (e.type) {
    case 'hotspot':
      return e.scenes.reduce((n, s) => n + Object.keys(s.spots).length, 0)
    case 'cards':
    case 'url':
    case 'mfa':
    case 'choice':
      return e.items.length
    case 'dialog':
    case 'password':
      return 1
  }
}
