/* Laufzettel – Warenkatalog (v3)
   Abteilungen (ABT) und rund 1.000 Waren mit Suchwörtern und Richtpreisen.
   Zeilenformat:  Name | Suchwörter (Komma) | Richtpreis € | Packung | Stückpreis (optional)
   Zeile mit „>“ davor = Sorte der Ware darüber (z. B. Käse > Gouda). Sorten stehen in derselben Abteilung.
   Namen nie mit einer Zahl beginnen oder enden lassen (die Eingabe liest Zahlen als Anzahl).
   Richtpreise = grobe Discounter-Werte (Stand 2025), nur zur Orientierung.
   Sobald man in der App einen echten Preis einträgt, gilt dieser für den jeweiligen Laden.
   Prüfen: node pruefen.js */

const ABT = {
  obst:        { name: 'Obst',                          ico: '🍎' },
  gemuese:     { name: 'Gemüse & Salat',                ico: '🥬' },
  brot:        { name: 'Brot & Backwaren',              ico: '🥖' },
  molkerei:    { name: 'Milch, Joghurt & Eier',         ico: '🥛' },
  kaese:       { name: 'Käse',                          ico: '🧀' },
  wurst:       { name: 'Wurst & Aufschnitt',            ico: '🥓' },
  fleisch:     { name: 'Fleisch, Geflügel & Fisch',     ico: '🥩' },
  kuehl:       { name: 'Kühlregal: Feinkost & Veggie',  ico: '🥗' },
  fruehstueck: { name: 'Frühstück, Kaffee & Tee',       ico: '☕' },
  nudeln:      { name: 'Nudeln, Reis & Konserven',      ico: '🍝' },
  backen:      { name: 'Backen, Gewürze, Öl & Saucen',  ico: '🧂' },
  snacks:      { name: 'Süßes & Knabbern',              ico: '🍫' },
  getraenke:   { name: 'Getränke',                      ico: '🧃' },
  drogerie:    { name: 'Drogerie & Hygiene',            ico: '🧴' },
  haushalt:    { name: 'Haushalt & Putzen',             ico: '🧽' },
  tier:        { name: 'Tierbedarf',                    ico: '🐾' },
  nonfood:     { name: 'Aktionsware & Non-Food',        ico: '🏷️' },
  tk:          { name: 'Tiefkühl',                      ico: '🧊' },
  sonstiges:   { name: 'Sonstiges',                     ico: '📦' },
};

/* Typische Laufwege. Filialen unterscheiden sich – in der App unter „Laufweg“ per Ziehen anpassbar. */
const LAUFWEG = {
  lidl:     ['obst','gemuese','brot','molkerei','kaese','wurst','fleisch','kuehl','fruehstueck','nudeln','backen','snacks','getraenke','drogerie','haushalt','tier','nonfood','tk','sonstiges'],
  kaufland: ['obst','gemuese','brot','fleisch','wurst','kaese','molkerei','kuehl','fruehstueck','nudeln','backen','snacks','getraenke','drogerie','haushalt','tier','nonfood','tk','sonstiges'],
};

const KATALOG_ROH = {
obst: `
Äpfel|apfel,tafeläpfel,apfel rot|2.29|1 kg|0.40
>Elstar|elstar äpfel|2.49|1 kg|0.40
>Braeburn||2.49|1 kg|0.40
>Gala|gala äpfel,royal gala|2.29|1 kg|0.40
>Pink Lady|pink lady äpfel|2.99|4 Stk|0.75
>Granny Smith|grüne äpfel,apfel grün|2.49|1 kg|0.40
>Jonagold||2.29|1 kg|0.40
>Boskop|kochäpfel,backäpfel|2.49|1 kg|0.45
Bananen|banane|1.49|1 kg|0.25
>Bio-Bananen|biobananen|1.99|1 kg|0.30
>Babybananen|minibananen|1.49|300 g
Birnen|birne,williams christ,abate|2.49|1 kg|0.45
Orangen|orange,apfelsine,apfelsinen,navelorangen|2.49|1,5 kg|0.40
>Saftorangen|orangen zum pressen,pressorangen|2.29|2 kg
>Blutorangen|blutorange|2.49|1 kg
Mandarinen|mandarine,clementine,clementinen,satsumas|2.29|1 kg|0.20
Grapefruit|grapefruits,pomelo|0.79|1 Stk|0.79
Zitronen|zitrone|1.29|500 g|0.35
Limetten|limette|0.99|250 g|0.30
Weintrauben|trauben,weintraube|2.49|500 g
>Helle Trauben|weiße trauben,grüne trauben|2.49|500 g
>Rote Trauben|blaue trauben,dunkle trauben|2.49|500 g
Erdbeeren|erdbeere|2.99|500 g
Heidelbeeren|blaubeeren,heidelbeere,blaubeere|2.49|250 g
Himbeeren|himbeere|1.99|125 g
Brombeeren|brombeere|1.99|125 g
Johannisbeeren|johannisbeere|1.99|125 g
Kirschen|kirsche,süßkirschen|3.99|500 g
Kiwis|kiwi|1.99|6 Stk|0.35
Mango|mangos|1.29|1 Stk|1.29
Ananas||1.99|1 Stk|1.99
Papaya|papayas|1.49|1 Stk|1.49
Maracuja|passionsfrucht|0.49|1 Stk|0.49
Avocado|avocados|0.99|1 Stk|0.99
Melone|melonen|2.99|1 Stk|2.99
>Wassermelone|wassermelonen|3.99|1 Stk|3.99
>Honigmelone|honigmelonen,galiamelone,netzmelone,cantaloupe|1.99|1 Stk|1.99
Pfirsiche|pfirsich,plattpfirsiche|2.49|1 kg|0.35
Nektarinen|nektarine|2.49|1 kg|0.35
Aprikosen|aprikose,marillen|2.99|500 g
Pflaumen|pflaume,zwetschgen,zwetschen|2.49|1 kg
Granatapfel|granatäpfel|1.29|1 Stk|1.29
Feigen|feige|0.59|1 Stk|0.59
Kaki|kakis,sharonfrucht|0.59|1 Stk|0.59
Rhabarber||2.49|1 kg
Kokosnuss||1.49|1 Stk|1.49
Obstsalat|obstbecher,geschnittenes obst,obst geschnitten|1.99|250 g
Obst|früchte,obstkorb|2.49|1 kg
`,
gemuese: `
Gurke|gurken,salatgurke,salatgurken,schlangengurke|0.69|1 Stk|0.69
>Minigurken|snackgurken,mini gurken|1.49|400 g
Tomaten|tomate,rispentomaten,strauchtomaten|1.79|500 g|0.30
>Cherrytomaten|cherry tomaten,kirschtomaten,cocktailtomaten,snacktomaten|1.29|250 g
>Datteltomaten|dattel tomaten|1.49|250 g
>Fleischtomaten|fleischtomate,ochsenherz|2.49|1 kg|0.50
>Romatomaten|roma tomaten,eiertomaten|1.79|500 g
Paprika|paprikas,paprika mix|1.99|3 Stk|0.69
>Paprika rot|rote paprika|0.79|1 Stk|0.79
>Paprika gelb|gelbe paprika|0.79|1 Stk|0.79
>Paprika grün|grüne paprika|0.59|1 Stk|0.59
>Spitzpaprika|spitzpaprikas|1.99|300 g
>Snackpaprika|minipaprika,mini paprika|1.79|200 g
Chilischoten|chilis,peperoni,jalapeños,jalapenos|0.99|50 g
Zucchini|zucchinis|0.89|1 Stk|0.89
Aubergine|auberginen|0.99|1 Stk|0.99
Karotten|möhren,möhre,karotte,mohrrüben,wurzeln|0.99|1 kg
>Bundmöhren|möhren mit grün,bundkarotten|1.29|1 Bund
Kartoffeln|kartoffel,erdäpfel,speisekartoffeln|2.49|2,5 kg
>Festkochende Kartoffeln|festkochend,salatkartoffeln|2.49|2,5 kg
>Vorwiegend festkochende Kartoffeln|vorwiegend festkochend|2.49|2,5 kg
>Mehligkochende Kartoffeln|mehligkochend,mehlige kartoffeln|2.49|2,5 kg
>Drillinge|drillingskartoffeln,babykartoffeln|1.99|1 kg
>Frühkartoffeln|neue kartoffeln|2.49|1,5 kg
Süßkartoffeln|süßkartoffel|1.99|1 kg|0.60
Zwiebeln|zwiebel,speisezwiebeln|1.19|1 kg|0.15
>Rote Zwiebeln|rote zwiebel|0.99|500 g
>Gemüsezwiebeln|gemüsezwiebel|0.49|1 Stk|0.49
>Schalotten|schalotte|0.99|250 g
Frühlingszwiebeln|lauchzwiebeln,frühlingszwiebel,lauchzwiebel|0.69|1 Bund
Knoblauch|knoblauchzehen,knoblauchknolle|0.89|2 Knollen|0.45
Ingwer|ingwerwurzel|0.69|1 Stück
Kurkumawurzel|kurkuma frisch|0.99|100 g
Lauch|porree,lauchstange|0.79|1 Stk|0.79
Brokkoli|broccoli|1.29|1 Stk|1.29
Blumenkohl||1.79|1 Stk|1.79
Romanesco||1.99|1 Stk|1.99
Rosenkohl|rosenkohl frisch|1.99|500 g
Grünkohl|grünkohl frisch|1.99|500 g
Champignons|pilze,champignon|1.29|250 g
>Braune Champignons|braune pilze,steinchampignons|1.49|250 g
>Kräuterseitlinge|kräuterseitling|1.99|200 g
>Austernpilze|austernpilz|1.99|150 g
>Pfifferlinge|pfifferling,eierschwammerl|2.99|200 g
>Shiitake|shiitake pilze|2.49|150 g
Salat|blattsalat,pflücksalat,babyleaf|1.29|1 Pck
>Eisbergsalat|eisberg|0.99|1 Stk|0.99
>Kopfsalat|salatkopf|0.89|1 Stk|0.89
>Römersalat|romana,salatherzen|1.49|2 Stk
>Lollo Rosso|lollo bionda,lollo|0.99|1 Stk|0.99
>Rucola|rauke|0.99|125 g
>Feldsalat|rapunzel|1.49|150 g
>Chicorée|chicoree|1.49|500 g
>Radicchio||0.99|1 Stk|0.99
>Salatmischung|salatmix,salat mix,gemischter salat|1.29|200 g
Spinat|babyspinat,blattspinat|1.49|250 g
Mangold||1.99|1 Bund
Kohlrabi||0.79|1 Stk|0.79
Weißkohl|kohl,weißkraut|1.29|1 Stk|1.29
>Spitzkohl||1.49|1 Stk|1.49
>Wirsing||1.29|1 Stk|1.29
>Chinakohl||1.29|1 Stk|1.29
>Rotkohlkopf|rotkohl frisch|1.29|1 Stk|1.29
>Pak Choi|pak choy,bok choy|1.49|1 Stk|1.49
Sellerie|knollensellerie,sellerieknolle|1.29|1 Stk|1.29
>Staudensellerie|stangensellerie,selleriestangen|1.29|1 Stk|1.29
Fenchel|fenchelknolle|0.99|1 Stk|0.99
Radieschen||0.69|1 Bund
Rettich|radi,weißer rettich,daikon|0.99|1 Stk|0.99
Meerrettich|meerrettichwurzel,kren|1.49|1 Stk
Kürbis|kürbisse|1.99|1 Stk|1.99
>Hokkaido|hokkaidokürbis|1.99|1 Stk|1.99
>Butternut|butternutkürbis|2.49|1 Stk|2.49
Spargel|spargel weiß,weißer spargel|4.99|500 g
>Grüner Spargel|spargel grün|3.49|500 g
Rote Bete|rote beete,rote bete vorgegart|1.29|500 g
Grüne Bohnen|bohnen grün,brechbohnen,buschbohnen|1.99|500 g
Zuckerschoten|zuckerschote,kaiserschoten,erbsenschoten|1.99|200 g
Maiskolben|mais frisch|1.99|2 Stk
Pastinaken|pastinake|1.99|500 g
Petersilienwurzel|wurzelpetersilie|1.49|500 g
Topinambur||2.49|500 g
Artischocken|artischocke|1.49|1 Stk|1.49
Sprossen|mungbohnensprossen,sojasprossen|0.99|1 Pck
Kresse|gartenkresse|0.59|1 Schale
Kräuter|frische kräuter,kräutertopf|0.99|1 Topf
>Petersilie|glatte petersilie,krause petersilie|0.79|1 Bund
>Basilikum||1.49|1 Topf
>Schnittlauch||0.79|1 Bund
>Dill||0.79|1 Bund
>Koriander|koriandergrün|0.79|1 Bund
>Minze|pfefferminze|0.99|1 Topf
>Thymian||0.99|1 Topf
>Rosmarin||0.99|1 Topf
>Salbei||0.99|1 Topf
>Zitronengras||0.99|1 Pck
Suppengrün|suppengemüse,suppenbund|1.29|1 Bund
Geschnittenes Gemüse|gemüse geschnitten,pfannenmix frisch,wokmix frisch|1.99|400 g
Gemüse|gemüse frisch|1.29|1 Pck
`,
brot: `
Brot|mischbrot,weizenbrot,landbrot,bauernbrot|1.79|750 g
>Roggenbrot|roggenmischbrot|1.79|750 g
>Dinkelbrot||2.29|500 g
>Vollkornbrot|kornbrot,mehrkornbrot|1.69|500 g
>Körnerbrot|sonnenblumenbrot,kürbiskernbrot|1.99|500 g
>Sauerteigbrot|sauerteig|2.49|750 g
>Ciabatta||1.29|1 Stk|1.29
>Fladenbrot|pide,türkisches brot|1.29|1 Stk|1.29
>Pumpernickel|schwarzbrot|0.99|500 g
>Eiweißbrot|low carb brot|1.99|250 g
>Glutenfreies Brot|brot glutenfrei|2.99|300 g
Toast|toastbrot|1.29|500 g
>Buttertoast||1.29|500 g
>Vollkorntoast|vollkorn toast|1.39|500 g
>Sandwichtoast|sandwich,sandwichbrot,american sandwich|1.49|750 g
Brötchen|semmeln,schrippen,semmel,weckle,wecken|1.29|6 Stk|0.22
>Weizenbrötchen||0.19|1 Stk|0.19
>Körnerbrötchen|mehrkornbrötchen|0.39|1 Stk|0.39
>Kaiserbrötchen|kaisersemmel|0.25|1 Stk|0.25
>Roggenbrötchen||0.35|1 Stk|0.35
>Laugenbrezeln|brezel,brezeln,breze|0.45|1 Stk|0.45
>Laugenbrötchen|laugenstange,laugenstangen|0.45|1 Stk|0.45
>Aufbackbrötchen|aufback,brötchen zum aufbacken|0.99|6 Stk
>Milchbrötchen|rosinenbrötchen,milchhörnchen|1.49|10 Stk
Baguette|stangenbrot,baguettebrötchen|0.89|1 Stk|0.89
Croissants|croissant|0.59|1 Stk|0.59
Wraps|tortilla,tortillas,wrap,tortilla wraps|1.49|6 Stk
Burgerbrötchen|burger buns,hamburgerbrötchen,buns|1.29|4 Stk
Hot-Dog-Brötchen|hotdog brötchen,hot dog buns|1.29|6 Stk
Pita|pitabrot,pitataschen|1.19|4 Stk
Naan|naanbrot|1.49|2 Stk
Knäckebrot|knäcke|1.19|250 g
Zwieback||1.29|225 g
Pfannkuchen|pancakes,crêpes,crepes|1.49|6 Stk
Kuchen|blechkuchen,kuchenstück|2.49|1 Pck
>Marmorkuchen||1.99|400 g
>Käsekuchen|käsetorte|2.99|1 Stk
>Apfelkuchen|apfelstrudel|2.49|1 Stk
>Rührkuchen|sandkuchen,zitronenkuchen|1.79|400 g
>Torte|sahnetorte,schwarzwälder|4.99|1 Stk
>Stollen|christstollen,quarkstollen|3.99|750 g
Berliner|krapfen,pfannkuchen süß|0.59|1 Stk|0.59
Donuts|donut|0.69|1 Stk|0.69
Muffins|muffin|1.99|4 Stk|0.50
Plunder|plundergebäck,zimtschnecke,franzbrötchen,quarktasche|0.69|1 Stk|0.69
Hefezopf|stuten,rosinenstuten|1.99|500 g
Gebäck|backwaren|1.49|1 Pck
`,
molkerei: `
Milch|frischmilch|1.09|1 l
>Vollmilch|frische vollmilch|1.09|1 l
>Fettarme Milch|milch fettarm,teilentrahmte milch|0.99|1 l
>H-Milch|h milch,haltbare milch|0.99|1 l
>Laktosefreie Milch|milch laktosefrei|1.29|1 l
>Weidemilch|heumilch|1.29|1 l
Hafermilch|haferdrink,pflanzenmilch|1.19|1 l
>Sojamilch|sojadrink|1.29|1 l
>Mandelmilch|mandeldrink|1.79|1 l
>Barista-Haferdrink|barista,hafer barista|1.79|1 l
>Kokosdrink|kokosmilch drink|1.79|1 l
Butter|markenbutter,süßrahmbutter|1.99|250 g
>Sauerrahmbutter||1.99|250 g
>Kräuterbutter|knoblauchbutter|1.29|125 g
>Streichzarte Butter|butter streichzart,streichfähige butter|2.29|250 g
>Butterschmalz|ghee|2.99|250 g
Margarine|streichfett,halbfettmargarine,pflanzenmargarine|1.39|500 g
Joghurt|jogurt,joghurt natur|0.85|500 g
>Naturjoghurt|natur joghurt|0.85|500 g
>Griechischer Joghurt|joghurt griechische art,griechisch joghurt|1.29|500 g
>Fruchtjoghurt|joghurt erdbeer,joghurt mit frucht|0.39|150 g|0.39
>Joghurt fettarm|fettarmer joghurt,magerjoghurt|0.79|500 g
>Sojajoghurt|veganer joghurt,joghurtalternative,haferjoghurt|1.29|500 g
>Trinkjoghurt|joghurtdrink|0.59|250 ml
>Skyr||1.39|450 g
Quark|speisequark|0.69|250 g
>Magerquark||1.19|500 g
>Sahnequark|quark sahnestufe|0.89|250 g
>Kräuterquark||0.99|200 g
>Proteinquark|high protein quark,protein quark|1.29|500 g
Sahne|schlagsahne,schlagrahm,rahm|0.99|200 g
>Kochsahne|cremefine,kochcreme|0.79|200 g
>Sprühsahne|sahne aus der dose|1.49|250 g
>Hafer-Sahne|pflanzliche sahne,hafer cuisine,soja cuisine|0.99|200 ml
Schmand|saure sahne,sauerrahm|0.79|200 g
>Crème fraîche|creme fraiche,crème fraiche|0.89|200 g
Eier|ei,eier bodenhaltung|2.79|10 Stk|0.28
>Freilandeier|eier freiland|2.99|10 Stk|0.30
>Bio-Eier|bioeier,bio eier|3.49|10 Stk|0.35
>Eier Größe L|große eier|2.99|10 Stk|0.30
>Gekochte Eier|bunte eier,ostereier|1.69|6 Stk|0.28
Pudding|dessert|0.79|4 × 125 g
>Schokopudding|schokoladenpudding|0.79|4 × 125 g
>Vanillepudding||0.79|4 × 125 g
>Grießpudding|grießbrei|0.79|4 × 125 g
>Proteinpudding|protein pudding,high protein pudding|0.99|200 g
>Mousse au Chocolat|mousse|1.29|4 × 60 g
>Panna Cotta||1.29|2 × 100 g
>Milchreis|milchreis kühl|0.69|200 g
>Rote Grütze|grütze|1.49|500 g
Buttermilch||0.79|500 ml
>Kefir||0.89|500 ml
>Ayran||0.79|500 ml
>Dickmilch|sauermilch|0.69|500 g
`,
kaese: `
Käse|käsesorten|2.49|200 g
>Scheibenkäse|käsescheiben,käse in scheiben|1.79|200 g
>Gouda|goudascheiben,junger gouda,mittelalter gouda|1.79|200 g
>Butterkäse||1.79|200 g
>Edamer||1.79|200 g
>Emmentaler|emmentaler scheiben|1.99|200 g
>Bergkäse|alpenkäse|2.49|200 g
>Leerdammer|maasdamer,lochkäse|2.29|200 g
>Tilsiter||1.99|200 g
>Cheddar||1.99|200 g
>Appenzeller|würziger käse|2.49|200 g
>Räucherkäse|rauchkäse|1.69|200 g
>Reibekäse|geriebener käse,pizzakäse,gratinkäse,käse gerieben|1.79|200 g
>Mozzarella|mozarella,büffelmozzarella,mini mozzarella|0.89|125 g|0.89
>Feta|schafskäse,hirtenkäse,salatkäse,weißer käse|1.69|200 g
>Parmesan|parmigiano|2.69|150 g
>Grana Padano|grana|2.29|150 g
>Pecorino||2.49|150 g
>Frischkäse|frisch käse,doppelrahmfrischkäse|1.09|200 g
>Kräuterfrischkäse|frischkäse kräuter|1.09|200 g
>Camembert|weichkäse|1.49|125 g
>Brie||1.99|200 g
>Ziegenkäse|ziegenfrischkäse,ziegenkäserolle|1.99|150 g
>Halloumi|grillkäse,grill käse|2.29|225 g
>Hüttenkäse|körniger frischkäse|0.99|200 g
>Mascarpone||1.39|250 g
>Ricotta||1.19|250 g
>Gorgonzola|blauschimmelkäse,blue cheese|1.99|200 g
>Harzer|harzer käse,handkäse,sauermilchkäse|1.29|200 g
>Schmelzkäse|streichkäse,käseecken|1.29|200 g
>Toastkäse|burgerkäse,schmelzkäsescheiben,käse für burger|1.29|10 Scheiben
>Raclettekäse|raclette|3.99|400 g
>Fondue-Käse|käsefondue|4.99|400 g
>Minikäse|snackkäse,käsesnack|1.99|6 Stk
>Käsewürfel|käse gewürfelt|1.79|200 g
>Obazda|käseaufstrich|1.49|150 g
>Veganer Käse|käsealternative,vegan käse|1.99|150 g
`,
wurst: `
Aufschnitt|wurst,wurstaufschnitt,wurstscheiben|1.49|200 g
>Mortadella||1.29|100 g
>Bierschinken||1.29|200 g
>Jagdwurst||1.29|200 g
>Gelbwurst||1.29|200 g
>Geflügelwurst|putenbrust aufschnitt,putenaufschnitt,hähnchenbrust aufschnitt,geflügelaufschnitt|1.49|150 g
>Fleischwurst|lyoner|1.99|400 g
>Leberkäse|fleischkäse|1.99|400 g
>Sülze|presskopf|1.29|200 g
>Blutwurst|rotwurst|1.29|250 g
Salami|salamischeiben|1.49|100 g
>Pfeffersalami||1.49|100 g
>Paprikasalami||1.49|100 g
>Geflügelsalami|putensalami,hähnchensalami|1.49|100 g
>Minisalami|snacksalami,salamisticks,landjäger,cabanossi|1.79|100 g
>Chorizo||1.79|100 g
>Pizzasalami|peperonisalami|1.29|80 g
Schinken|schinkenscheiben|1.99|200 g
>Kochschinken|hinterschinken,gekochter schinken|1.99|200 g
>Lachsschinken||1.99|80 g
>Schwarzwälder Schinken|rohschinken,roher schinken,katenschinken|2.49|100 g
>Serrano|serranoschinken|2.49|80 g
>Parmaschinken|prosciutto|2.99|80 g
Schinkenwürfel|speckwürfel,schinkenspeckwürfel|1.29|2 × 75 g
>Bacon|baconscheiben,frühstücksspeck,bacon scheiben|1.49|150 g
>Speck|bauchspeck,durchwachsener speck|1.99|200 g
Leberwurst|streichwurst|1.29|125 g
>Grobe Leberwurst|leberwurst grob|1.29|125 g
>Teewurst||1.29|125 g
>Mettwurst|zwiebelmettwurst,streichmettwurst|1.49|200 g
Wiener|würstchen,wienerle,wiener würstchen|2.29|6 Stk
>Frankfurter|frankfurter würstchen|2.29|6 Stk
>Bockwurst|bockwürste|2.49|5 Stk
>Geflügelwürstchen|geflügel wiener,puten wiener|1.99|6 Stk
>Käsekrainer|käsewurst|2.49|4 Stk
>Weißwurst|weißwürste|2.49|4 Stk
>Mini-Würstchen|cocktailwürstchen,partywürstchen|1.99|200 g
>Currywurst|curry wurst|2.29|2 Stk
`,
fleisch: `
Hackfleisch|hack,gehacktes,gemischtes hack,hackfleisch gemischt|3.99|500 g
>Rinderhack|rinderhackfleisch,hack rind|4.49|500 g
>Schweinehack|schweinehackfleisch|3.49|500 g
>Geflügelhack|putenhack,hähnchenhack|3.99|400 g
>Mett|schweinemett,zwiebelmett|2.49|400 g
Hähnchen|hühnchen,chicken,ganzes hähnchen|4.99|1 kg
>Hähnchenbrust|hühnchenbrust,hähnchenbrustfilet,hühnerbrust,hähnchenfilet,hühnchenfilet|4.99|400 g
>Hähnchenschenkel|hähnchenkeulen,hähnchenkeule|3.99|1 kg
>Chicken Wings|hähnchenflügel,wings|3.49|1 kg
>Hähnchengeschnetzeltes|hähnchen geschnetzelt|3.99|400 g
>Hähnchenschnitzel|hähnchen minutenschnitzel|4.49|400 g
>Grillhähnchen|brathähnchen,halbes hähnchen|3.99|1 Stk|3.99
Pute|truthahn|4.99|400 g
>Putenbrust|putenbrustfilet|4.99|400 g
>Putenschnitzel|putenfilet|4.99|400 g
>Putengeschnetzeltes|puten geschnetzeltes|4.49|400 g
>Putenoberkeule|putenkeule|4.99|1 kg
Schwein|schweinefleisch|4.99|1 kg
>Schnitzel|schweineschnitzel,schnitzelfleisch|4.99|500 g
>Schweinefilet|filet,schweinelende|6.99|600 g
>Nackensteak|schweinenacken,nacken,nackensteaks|4.99|600 g
>Kotelett|koteletts,schweinekotelett,stielkotelett|4.49|600 g
>Schweinebauch|bauchfleisch,bauchscheiben|4.49|600 g
>Schweinebraten|braten schwein|5.49|1 kg
>Kassler|kasseler|4.99|600 g
>Geschnetzeltes|schweinegeschnetzeltes|3.99|500 g
>Gyros|gyrosfleisch|3.99|500 g
>Spareribs|rippchen,schälrippchen,ribs|5.99|1 kg
>Eisbein|schweinshaxe,haxe|4.99|1 Stk|4.99
Rind|rindfleisch|9.99|1 kg
>Steak|steaks,rindersteak|7.99|350 g
>Rumpsteak|entrecote,ribeye,hüftsteak|7.99|300 g
>Rinderbraten|braten rind,schmorbraten|9.99|1 kg
>Rindergulasch|gulasch rind|5.99|500 g
>Suppenfleisch|beinscheibe,rinderbrust|5.99|600 g
>Rouladen|rinderrouladen|6.99|500 g
Gulasch|gemischtes gulasch|5.49|500 g
>Schweinegulasch||4.49|500 g
Bratwurst|bratwürste,grillwurst|2.99|400 g
>Rostbratwurst|nürnberger,nürnberger würstchen,rostbratwürstchen|2.49|300 g
>Thüringer|thüringer bratwurst|2.99|400 g
>Geflügelbratwurst|putenbratwurst|2.99|400 g
>Grobe Bratwurst|bratwurst grob|2.99|400 g
>Salsiccia||3.49|400 g
Frikadellen|buletten,fleischpflanzerl,fleischküchle|2.49|4 Stk
Burger Patties|patties,burgerpatties,hamburger fleisch|2.99|4 Stk
Lamm|lammfleisch,lammkoteletts,lammkeule,lammlachse|8.99|400 g
Grillfleisch|grillpaket,grillteller,grillspieße,schaschlik|4.99|600 g
Fisch|fischfilet|4.99|400 g
>Lachs|lachsfilet,frischer lachs,lachsfilets|4.99|250 g
>Seelachs|seelachsfilet,alaska seelachs|3.49|400 g
>Kabeljau|kabeljaufilet,dorsch|5.99|400 g
>Forelle|forellenfilet,regenbogenforelle|4.99|1 Stk|4.99
>Dorade|doraden|4.99|1 Stk|4.99
>Thunfischsteak|thunfisch frisch|5.99|250 g
>Pangasius|pangasiusfilet|3.49|400 g
>Rotbarsch|rotbarschfilet|4.99|400 g
Fleisch|braten,fleisch frisch|5.99|1 kg
`,
kuehl: `
Teig|frischer teig|1.29|1 Rolle
>Pizzateig|pizza teig|1.29|1 Rolle
>Blätterteig||1.29|1 Rolle
>Flammkuchenteig||1.29|1 Rolle
>Quicheteig|mürbeteig|1.29|1 Rolle
>Hefeteig||1.29|1 Rolle
>Croissantteig|croissants zum backen|1.49|1 Rolle
>Strudelteig|yufka,filoteig|1.49|1 Pck
Frische Pasta|frische nudeln,pasta frisch|1.99|400 g
>Tortellini|tortelloni|1.99|400 g
>Ravioli frisch|frische ravioli|1.99|400 g
>Gnocchi||1.29|500 g
>Schupfnudeln||1.29|500 g
>Spätzle|eierspätzle|1.49|500 g
>Käsespätzle||2.49|400 g
>Maultaschen||2.29|360 g
Hummus|humus|1.39|200 g
Veganer Aufstrich|brotaufstrich vegan,aufstrich vegan|1.29|150 g
Tofu|naturtofu|1.59|200 g
>Räuchertofu||1.79|200 g
>Seitan||2.49|200 g
>Tempeh||2.49|200 g
Feinkostsalat|feinkost,salate|1.49|200 g
>Kartoffelsalat||1.69|500 g
>Nudelsalat||1.69|500 g
>Krautsalat|coleslaw|1.19|500 g
>Fleischsalat||1.49|200 g
>Eiersalat||1.49|200 g
>Thunfischsalat||1.79|150 g
>Heringssalat||1.49|200 g
>Geflügelsalat|hähnchensalat|1.79|150 g
>Couscoussalat|bulgursalat,taboulé|1.99|200 g
Fertigsalat|salatschale,salat to go,salatbowl|2.49|1 Stk|2.49
Hering|heringsfilet,bismarckhering,rollmops|1.99|200 g
>Matjes|matjesfilet|2.49|200 g
>Brathering||2.29|500 g
Räucherlachs|lachs geräuchert,stremellachs|2.79|100 g
>Graved Lachs|gravad lachs|2.99|100 g
Räucherfisch|makrele geräuchert,bückling,forelle geräuchert|2.49|200 g
Veggie|vegan,vegetarisch,fleischersatz|1.99|1 Pck
>Veggie-Aufschnitt|vegane wurst,veggie aufschnitt|1.49|80 g
>Veggie-Burger|vegane burger,veggie burger|2.49|2 Stk
>Veggie-Hack|veganes hack,pflanzenhack|2.49|250 g
>Veggie-Nuggets|vegane nuggets|2.49|200 g
>Veggie-Würstchen|vegane würstchen,vegane bratwurst|2.29|200 g
>Falafel||1.99|200 g
Dip|dips,kräuterdip|1.19|200 g
>Tzatziki||1.19|200 g
>Guacamole||1.79|150 g
>Aioli||1.29|125 g
>Salsa|salsa dip|1.49|300 g
Antipasti|antipasti mix,oliven gefüllt,eingelegtes gemüse|1.99|150 g
Smoothie|smoothies|1.99|750 ml
Frischsaft|frisch gepresst,gekühlter saft,o saft frisch|2.49|1 l
Sushi|sushi box|3.99|1 Pck
Hefe|frischhefe,frische hefe|0.15|42 g
`,
fruehstueck: `
Müsli|muesli,früchtemüsli|1.99|750 g
>Knuspermüsli|crunchy,granola,knusper müsli|1.99|750 g
>Schokomüsli|schoko müsli|1.99|750 g
>Bircher Müsli|bircher|1.79|500 g
>Proteinmüsli|protein müsli|2.99|400 g
>Basismüsli|müsli ohne zucker,zuckerfreies müsli|1.69|750 g
Haferflocken|hafer flocken|0.69|500 g
>Zarte Haferflocken|haferflocken zart|0.69|500 g
>Kernige Haferflocken|haferflocken kernig|0.69|500 g
>Porridge|overnight oats,haferbrei|1.79|400 g
Cornflakes|cornflakes natur|1.69|500 g
>Cerealien|frühstücksflocken,cereals,frühstückscerealien|1.99|375 g
>Schokoflakes|choco pops,schoko pops|1.99|375 g
>Nougatkissen|schokokissen|1.99|375 g
Marmelade|konfitüre,gelee,fruchtaufstrich,aufstrich|1.39|450 g
>Erdbeermarmelade|erdbeerkonfitüre|1.39|450 g
>Kirschmarmelade|kirschkonfitüre|1.39|450 g
>Aprikosenmarmelade|aprikosenkonfitüre|1.39|450 g
>Himbeermarmelade|himbeerkonfitüre|1.39|450 g
>Orangenmarmelade|bittere orange|1.49|450 g
>Pflaumenmus|zwetschgenmus|1.69|450 g
Honig|blütenhonig|2.99|500 g
>Waldhonig||3.49|500 g
>Cremiger Honig|honig cremig|2.99|500 g
Ahornsirup|agavendicksaft,dattelsirup|3.99|250 ml
Nuss-Nougat-Creme|nutella,schokocreme,nougatcreme,nusscreme,schoko aufstrich|2.49|400 g
Erdnussbutter|erdnusscreme,peanut butter,erdnussmus|1.99|350 g
Nussmus|mandelmus,cashewmus|3.99|250 g
Kaffee|filterkaffee,kaffeepulver,gemahlener kaffee,röstkaffee|5.99|500 g
>Kaffeebohnen|bohnenkaffee,ganze bohnen,crema,caffè crema|11.99|1 kg
>Espresso|espressobohnen|11.99|1 kg
>Entkoffeinierter Kaffee|koffeinfrei,entkoffeiniert|5.49|500 g
>Kaffeepads|pads|2.19|16 Stk
>Kaffeekapseln|kapseln,kaffee kapseln|2.19|10 Stk
>Instantkaffee|löslicher kaffee|2.49|200 g
>Cappuccinopulver|cappuccino pulver,cappuccino|1.99|500 g
Tee|teebeutel|0.99|20 Btl.
>Schwarzer Tee|schwarztee,earl grey,assam|1.29|25 Btl.
>Grüner Tee||1.29|20 Btl.
>Pfefferminztee|minztee|0.79|25 Btl.
>Kamillentee||0.79|20 Btl.
>Früchtetee||0.99|20 Btl.
>Kräutertee||0.99|20 Btl.
>Rooibos|rotbuschtee|1.29|20 Btl.
>Ingwertee|ingwer zitrone tee|1.29|20 Btl.
>Fencheltee|fenchel anis kümmel|0.79|20 Btl.
>Chai|chai tee|1.49|20 Btl.
>Loser Tee|tee lose|2.99|100 g
Kakaopulver|kakao,trinkschokolade,instant kakao,kaba|2.49|500 g
Kaffeesahne|kaffeeweißer|0.99|340 g
>Kondensmilch|dosenmilch|0.79|340 g
`,
nudeln: `
Nudeln|pasta|0.99|500 g
>Spaghetti||0.79|500 g
>Spaghettini|dünne spaghetti|0.79|500 g
>Penne|penne rigate|0.79|500 g
>Fusilli|spirelli,spiralnudeln|0.79|500 g
>Farfalle|schmetterlingsnudeln|0.79|500 g
>Rigatoni||0.79|500 g
>Tagliatelle|bandnudeln,fettuccine|1.29|500 g
>Makkaroni|maccaroni|0.79|500 g
>Hörnchennudeln|hörnchen,gabelspaghetti|0.79|500 g
>Lasagneplatten|lasagne platten|0.99|500 g
>Cannelloni||1.49|250 g
>Vollkornnudeln|vollkorn pasta,vollkornspaghetti|1.19|500 g
>Eiernudeln|eier nudeln|1.29|500 g
>Suppennudeln|fadennudeln,buchstabennudeln|0.79|250 g
>Glutenfreie Nudeln|nudeln glutenfrei|1.99|500 g
>Linsennudeln|kichererbsennudeln,proteinnudeln|1.99|250 g
>Orzo|kritharaki|1.29|500 g
Reis|langkornreis|1.79|1 kg
>Basmatireis|basmati|2.29|1 kg
>Jasminreis|duftreis|2.29|1 kg
>Risottoreis|arborio|1.49|500 g
>Parboiled Reis|parboiled|1.69|1 kg
>Kochbeutelreis|reis im kochbeutel,beutelreis|1.29|4 × 125 g
>Vollkornreis|naturreis|1.99|1 kg
>Rundkornreis|milchreis trocken,milchreis zum kochen|0.99|500 g
>Sushireis||1.99|500 g
>Wildreis|wildreismischung|2.49|500 g
>Express-Reis|mikrowellenreis,reis express|1.49|250 g
Asianudeln|asia nudeln,mie nudeln,mienudeln|1.29|250 g
>Reisnudeln||1.29|250 g
>Glasnudeln||1.29|200 g
>Udon|udon nudeln|1.49|200 g
>Soba|sobanudeln|1.99|250 g
Instantnudeln|ramen,yum yum,nudelsuppe,instant nudeln,cup noodles|0.45|60 g
Couscous||1.29|500 g
>Bulgur||1.29|500 g
>Quinoa||2.49|500 g
>Hirse||1.49|500 g
>Polenta|maisgrieß|1.29|500 g
Hülsenfrüchte|hülsenfrucht|1.49|500 g
>Linsen|berglinsen,tellerlinsen|1.49|500 g
>Rote Linsen||1.49|500 g
>Dosenlinsen|linsen dose,linsen gekocht|0.79|400 g
>Kichererbsen|kichererbsen dose|0.79|400 g
>Kidneybohnen|bohnen,bohnen dose,kidney bohnen|0.79|400 g
>Weiße Bohnen|weisse bohnen,cannellini|0.79|400 g
>Schwarze Bohnen||0.89|400 g
>Baked Beans|bohnen in tomatensauce|0.99|415 g
Tomatenkonserven|dosentomaten,tomaten dose|0.65|400 g
>Passierte Tomaten|tomaten passiert,passata|0.65|500 g
>Stückige Tomaten|tomatenstücke,gehackte tomaten|0.65|400 g
>Geschälte Tomaten|pelati|0.79|400 g
>Tomatenmark||0.59|200 g
>Getrocknete Tomaten|tomaten getrocknet,tomaten in öl|1.99|280 g
Mais|zuckermais,maisdose,mais dose|0.79|340 g
Gemüsekonserven|dosengemüse,gemüse dose|0.99|400 g
>Dosenerbsen|erbsen dose,erbsen und möhren dose|0.79|400 g
>Dosenbohnen|bohnen grün dose,brechbohnen dose|0.89|400 g
>Dosenchampignons|champignons dose,pilze dose|0.89|314 ml
>Spargel im Glas|spargelstangen glas|2.49|370 ml
>Artischockenherzen||1.79|390 g
Thunfisch|thunfischdose,thunfisch dose|1.49|150 g
>Thunfisch in Öl|thunfisch öl|1.49|150 g
>Thunfisch im eigenen Saft|thunfisch natur,thunfisch saft|1.49|150 g
Fischkonserve|heringsdose,fischdose|1.19|125 g
>Sardinen|ölsardinen|1.19|125 g
>Makrele|makrelenfilet|1.29|125 g
>Hering in Tomatensauce|heringsfilet tomate|0.99|200 g
Oliven|oliven glas|1.39|160 g
>Grüne Oliven||1.39|160 g
>Schwarze Oliven||1.39|160 g
>Kalamata|kalamata oliven|1.79|160 g
Gewürzgurken|essiggurken,saure gurken,gurken glas,gurkenglas|1.39|670 g
>Cornichons||1.49|360 g
>Senfgurken||1.69|720 ml
>Silberzwiebeln|perlzwiebeln|1.29|370 ml
>Eingelegte Peperoni|peperoni glas,peperoni eingelegt|1.49|300 g
>Kapern||1.29|100 g
Suppe|dosensuppe,fertigsuppe|1.79|800 g
>Eintopf|erbseneintopf,linseneintopf|1.79|800 g
>Gulaschsuppe||1.99|800 g
>Erbsensuppe||1.79|800 g
>Tomatensuppe||1.49|400 ml
>Hühnersuppe|hühnernudelsuppe|1.79|800 g
>Tütensuppe|instantsuppe,suppe tüte,terrine|0.69|1 Btl.
Ravioli|ravioli dose,dosenravioli|1.49|800 g
Chili con Carne|chili dose|1.99|800 g
Würstchen im Glas|würstchen glas|1.99|6 Stk
Pesto|pesto verde,pesto genovese,pesto grün|1.69|190 g
>Pesto Rosso|rotes pesto|1.69|190 g
Nudelsauce|pastasauce,sugo,soße für nudeln|1.49|400 g
>Tomatensauce|tomatensoße|1.29|400 g
>Bolognese|bolognesesauce,sauce bolognese|1.69|400 g
>Arrabbiata||1.49|400 g
>Carbonara|carbonarasauce|1.79|400 g
Fix-Tüte|fix,fixtüte,würzmischung|0.59|1 Btl.
Apfelmus|apfelmark|1.19|720 ml
Obstkonserve|dosenobst,fruchtcocktail|1.29|425 ml
>Dosenpfirsiche|pfirsiche dose|1.29|425 ml
>Dosenananas|ananas dose,ananasringe|1.29|340 g
>Dosenmandarinen|mandarinen dose|0.99|314 ml
>Sauerkirschen|kirschen glas,schattenmorellen|1.49|720 ml
Rotkohl|rotkraut,blaukraut,rotkohl glas|1.09|720 ml
Sauerkraut||0.99|770 g
Kartoffelpüree|püree,kartoffelbrei,kartoffelpüreepulver|1.19|3 Btl.
Knödel|klöße|1.29|6 Stk
>Semmelknödel||1.29|6 Stk
>Kartoffelknödel|kartoffelklöße|1.29|6 Stk
`,
backen: `
Mehl|weizenmehl,mehl 405,type 405|0.79|1 kg
>Dinkelmehl||1.49|1 kg
>Vollkornmehl|weizenvollkornmehl|1.19|1 kg
>Roggenmehl||1.19|1 kg
>Grieß|hartweizengrieß,weichweizengrieß|0.79|500 g
>Paniermehl|semmelbrösel,panko|0.79|400 g
Zucker|feinzucker,haushaltszucker|0.99|1 kg
>Puderzucker||0.89|250 g
>Brauner Zucker|rohrzucker|1.49|500 g
>Gelierzucker||1.29|500 g
>Vanillezucker|vanillinzucker|0.45|5 Btl.
>Hagelzucker||0.99|250 g
>Süßstoff|süßungsmittel,stevia,flüssigsüße,erythrit,xylit|1.49|1 Stk
Backpulver|backtriebmittel|0.45|5 Btl.
Natron|kaiser natron|0.79|5 Btl.
Trockenhefe||0.45|3 × 7 g
Speisestärke|stärke,maisstärke|0.89|400 g
Puddingpulver|vanillepudding pulver,puddingpulver vanille|0.79|3 Btl.
Sahnesteif||0.59|3 Btl.
Gelatine|blattgelatine,agar agar,tortenguss|0.99|1 Pck
Backmischung|kuchenmischung,brownie mischung,waffelteig|1.99|1 Pck
Kuvertüre|backschokolade|1.49|200 g
Schokotropfen|schokodrops,chocolate chips|1.29|100 g
Backkakao|kakao ungesüßt|1.49|250 g
Streusel|zuckerstreusel,schokostreusel,deko streusel|0.99|1 Pck
Marzipan|marzipanrohmasse|1.79|200 g
Zitronat|orangeat|0.99|100 g
Kokosraspeln|kokosflocken|0.99|200 g
Gemahlene Mandeln|mandeln gemahlen,mandelmehl|2.29|200 g
Gemahlene Haselnüsse|haselnüsse gemahlen,nüsse gemahlen|2.29|200 g
Mandelblättchen|mandelstifte,gehobelte mandeln|1.49|100 g
Leinsamen|geschrotete leinsamen|1.29|500 g
Chiasamen|chia samen,chia|2.49|200 g
Sonnenblumenkerne||1.29|500 g
Kürbiskerne||1.99|200 g
Pinienkerne||2.49|50 g
Öl|speiseöl,bratöl,pflanzenöl|1.79|1 l
>Sonnenblumenöl||1.79|1 l
>Rapsöl||1.79|1 l
>Olivenöl|olive oil,natives olivenöl,extra vergine|6.49|750 ml
>Kokosöl|kokosfett,palmin|1.99|250 g
>Sesamöl||2.49|250 ml
>Frittierfett|frittieröl|2.49|1 l
Essig|kräuteressig,branntweinessig|0.99|500 ml
>Balsamico|balsamicoessig,aceto|1.49|500 ml
>Balsamico-Creme|balsamicocreme,crema di balsamico|1.79|150 ml
>Apfelessig||0.99|500 ml
>Weißweinessig||0.99|500 ml
>Essigessenz||0.79|400 ml
Salz|speisesalz|0.39|500 g
>Jodsalz|jodiertes salz|0.39|500 g
>Meersalz|grobes salz,salzmühle|0.99|500 g
>Kräutersalz||1.29|100 g
Pfeffer|pfeffer schwarz,pfeffermühle,pfefferkörner|1.29|50 g
>Weißer Pfeffer||1.29|50 g
Gewürze|gewürz,gewürzmischung|0.89|1 Dose
>Paprikapulver|paprika edelsüß,paprika rosenscharf,paprika geräuchert|0.79|1 Dose
>Curry|currypulver|0.99|1 Dose
>Oregano|oregano getrocknet|0.79|1 Dose
>Zimt|zimtpulver,zimtstangen|0.89|1 Dose
>Muskat|muskatnuss|1.29|1 Dose
>Chilipulver|chili,chiliflocken,cayennepfeffer|0.89|1 Dose
>Kreuzkümmel|cumin|0.99|1 Dose
>Kümmel||0.79|1 Dose
>Kurkuma|kurkumapulver,gelbwurz|0.99|1 Dose
>Knoblauchpulver|knoblauchgranulat|0.99|1 Dose
>Kräuter der Provence|provence kräuter|0.89|1 Dose
>Italienische Kräuter|pizzagewürz|0.89|1 Dose
>Basilikum getrocknet|getrocknetes basilikum|0.79|1 Dose
>Lorbeerblätter|lorbeer|0.89|1 Dose
>Grillgewürz|gyrosgewürz,hähnchengewürz,steakpfeffer|0.99|1 Dose
>Nelken|gewürznelken|0.99|1 Dose
>Lebkuchengewürz|spekulatiusgewürz|0.79|1 Btl.
>Vanilleschote|vanille,bourbon vanille|2.49|1 Stk|2.49
Brühe|instantbrühe,bouillon,brühwürfel,fond|1.19|1 Glas
>Gemüsebrühe||1.19|1 Glas
>Hühnerbrühe||1.29|1 Glas
>Rinderbrühe||1.29|1 Glas
Ketchup|tomatenketchup|1.29|500 ml
>Curry-Ketchup|curry ketchup,currysauce|1.29|500 ml
Mayonnaise|mayo,salatmayonnaise|1.39|500 ml
>Remoulade||1.19|250 ml
>Salatcreme||1.29|500 ml
>Vegane Mayo|vegane mayonnaise|1.79|250 ml
Senf|mittelscharfer senf|0.69|250 ml
>Süßer Senf|weißwurstsenf|0.79|250 ml
>Dijonsenf|dijon senf|1.29|200 ml
>Scharfer Senf||0.79|200 ml
>Sahnemeerrettich|meerrettich glas,tafelmeerrettich|1.19|200 g
Sojasauce|sojasoße,sojasauce dunkel|1.49|250 ml
>Teriyakisauce|teriyaki|1.79|250 ml
>Sweet-Chili-Sauce|sweet chili,süßsauer sauce,süß sauer sauce|1.49|250 ml
>Fischsauce||1.79|200 ml
>Austernsauce||1.79|200 ml
>Hoisinsauce|hoisin|1.79|250 ml
>Sriracha|chilisauce,scharfe sauce,hot sauce,tabasco|1.99|250 ml
>Currypaste|rote currypaste,grüne currypaste|1.79|100 g
Sauce|soße,saucen,soßen|1.19|1 Fl.
>Grillsauce|bbq sauce,barbecue sauce|1.29|500 ml
>Knoblauchsauce|knoblauchsoße|1.29|250 ml
>Cocktailsauce||1.29|250 ml
>Burgersauce|burger sauce|1.49|250 ml
>Hollandaise|sauce hollandaise|0.99|250 ml
>Bratensauce|bratensoße,soßenbinder,saucenbinder|1.29|1 Glas
>Worcestersauce|worcester|1.49|150 ml
>Salatdressing|dressing,joghurtdressing,french dressing|1.29|500 ml
>Salatkräuter|salatkrönung,dressingmix|0.79|5 Btl.
Kokosmilch|kokosnussmilch,coconut milk|1.39|400 ml
Tahin|tahini,sesampaste|2.49|300 g
Zitronensaft|zitronensaftkonzentrat|0.79|200 ml
`,
snacks: `
Schokolade|schoki,tafel schokolade|1.19|100 g
>Vollmilchschokolade|milchschokolade|1.19|100 g
>Zartbitterschokolade|zartbitter,dunkle schokolade,bitterschokolade|1.19|100 g
>Nussschokolade|haselnussschokolade,ganze nuss|1.29|100 g
>Weiße Schokolade||1.19|100 g
>Schokoriegel|riegel schoko|1.49|5 Stk
>Schokolinsen|schokobons,schokokugeln|1.49|200 g
>Pralinen|pralinés,konfekt|2.99|200 g
>Schoko-Nikolaus|schokoweihnachtsmann,schokoladen nikolaus,osterhase|1.49|1 Stk|1.49
Chips|kartoffelchips,crisps|1.49|175 g
>Paprikachips|chips paprika|1.49|175 g
>Salzchips|chips salz,chips gesalzen|1.49|175 g
>Sour Cream Chips|chips sour cream|1.49|175 g
>Stapelchips|chips dose|1.69|165 g
>Gemüsechips|linsenchips,kichererbsenchips|1.99|100 g
Tortilla-Chips|nachos,tortillachips,tortilla chips|1.49|300 g
Salzstangen|knabbergebäck,salzgebäck|0.79|250 g
>Salzbrezeln||0.79|250 g
>Erdnussflips|flips|0.99|200 g
Erdnüsse|erdnusskerne,erdnüsse geröstet|1.69|250 g
Nüsse|nussmischung|2.49|200 g
>Studentenfutter||1.79|200 g
>Cashews|cashewkerne|2.49|200 g
>Mandeln|ganze mandeln|2.49|200 g
>Walnüsse|walnusskerne|2.49|200 g
>Haselnüsse|haselnusskerne|2.49|200 g
>Pistazien||3.49|250 g
>Macadamia|macadamianüsse|3.99|125 g
Trockenobst|trockenfrüchte|1.79|200 g
>Rosinen|sultaninen|0.99|250 g
>Datteln||1.79|200 g
>Cranberries|getrocknete cranberries|1.79|200 g
>Getrocknete Aprikosen|softaprikosen|1.99|200 g
>Trockenpflaumen|backpflaumen|1.79|200 g
>Bananenchips||1.49|200 g
Gummibärchen|gummibären,goldbären|1.09|200 g
>Fruchtgummi|weingummi|1.09|200 g
>Saure Schlangen|saure fruchtgummis|1.09|200 g
>Lakritz||1.29|200 g
>Schaumzucker|marshmallows|0.99|200 g
Kekse|plätzchen|1.29|1 Pck
>Butterkekse|leibniz|0.99|200 g
>Cookies|schoko cookies|1.49|200 g
>Doppelkekse|prinzenrolle,doppelkeks|1.29|400 g
>Waffeln|waffelröllchen|1.29|1 Pck
>Löffelbiskuit||1.29|200 g
>Schokokekse|schokoladenkekse|1.29|1 Pck
>Vollkornkekse|haferkekse|1.29|1 Pck
>Lebkuchen|spekulatius,dominosteine,zimtsterne,weihnachtsgebäck|1.99|1 Pck
Riegel|energieriegel|1.49|1 Pck
>Müsliriegel||1.49|6 Stk
>Proteinriegel|protein bar|1.49|1 Stk|1.49
Popcorn|mais popcorn|1.29|1 Pck
Reiswaffeln|maiswaffeln,reiscracker|0.99|100 g
Cracker|crackers,salzcracker|1.29|1 Pck
>Käsecracker|käsegebäck|1.29|1 Pck
Kaugummi||0.99|1 Pck
>Bonbons|lutscher,hustenbonbons|0.99|1 Pck
>Pfefferminz|minzbonbons,pfefferminzdragees|0.99|1 Pck
Süßigkeiten|süßes,naschzeug,süßkram|1.49|1 Pck
`,
getraenke: `
Wasser|mineralwasser,mineral,tafelwasser|1.29|6 × 1,5 l
>Sprudel|sprudelwasser,wasser spritzig|1.29|6 × 1,5 l
>Wasser medium|medium wasser|1.29|6 × 1,5 l
>Stilles Wasser|wasser still|1.29|6 × 1,5 l
>Wasserkasten|kasten wasser,kiste wasser|4.99|12 × 1 l
>Aromawasser|wasser mit geschmack|0.79|1,5 l
Cola|coca cola,pepsi|0.79|1,5 l
>Cola Zero|cola light|0.79|1,5 l
>Cola-Mix|spezi,mezzo mix,cola mix|0.79|1,5 l
Limonade|limo,brause|0.79|1,5 l
>Orangenlimonade|fanta|0.79|1,5 l
>Zitronenlimonade|sprite|0.79|1,5 l
>Eistee|ice tea,eistee pfirsich,eistee zitrone|0.79|1,5 l
>Tonic Water|tonic|0.99|1 l
>Ginger Ale|ginger beer|0.99|1 l
>Bitter Lemon||0.99|1 l
>Mate|mate tee,club mate|1.19|0,5 l
Saft|fruchtsaft,nektar|1.69|1 l
>Orangensaft|o-saft,o saft|1.69|1 l
>Apfelsaft||1.29|1 l
>Multivitaminsaft|multivitamin|1.49|1 l
>Traubensaft||1.69|1 l
>Kirschsaft|kirschnektar|1.69|1 l
>Ananassaft||1.69|1 l
>Maracujasaft|maracujanektar|1.69|1 l
>Grapefruitsaft||1.69|1 l
>Tomatensaft||1.29|1 l
>Gemüsesaft|karottensaft,möhrensaft|1.49|0,75 l
Schorle|saftschorle|0.89|1,5 l
>Apfelschorle||0.89|1,5 l
>Rhabarberschorle||0.99|1,5 l
Bier|kasten bier,bierkasten|0.89|0,5 l
>Pils|pilsener|0.79|0,5 l
>Helles||0.89|0,5 l
>Weizenbier|weizen,hefeweizen,weißbier|0.99|0,5 l
>Radler|alster|0.79|0,5 l
>Alkoholfreies Bier|bier alkoholfrei,alkoholfrei|0.79|0,5 l
>Export||0.79|0,5 l
>Malzbier|malztrunk|0.79|0,33 l
Wein|wein trocken|3.49|0,75 l
>Rotwein||3.49|0,75 l
>Weißwein||3.49|0,75 l
>Roséwein|rosé,rose|3.49|0,75 l
>Glühwein||2.49|1 l
>Alkoholfreier Wein|wein alkoholfrei|2.99|0,75 l
Sekt|sekt trocken|2.99|0,75 l
>Prosecco|secco|3.49|0,75 l
>Kindersekt|kinderpunsch|1.49|0,75 l
Spirituosen|schnaps,alkohol|9.99|0,7 l
>Wodka||7.99|0,7 l
>Rum|brauner rum|9.99|0,7 l
>Gin||11.99|0,7 l
>Likör|eierlikör|5.99|0,7 l
>Whisky|whiskey|12.99|0,7 l
Energydrink|energy,red bull,monster,energy drink|0.99|0,25 l
Sportgetränk|iso drink,isotonisch|0.99|0,5 l
Kakaodrink|kakao trinkfertig,schokomilch,milchdrink|0.99|500 ml
>Eiskaffee|kaffeedrink,cold brew|0.99|250 ml
Sirup|getränkesirup,sirup himbeer|1.99|500 ml
`,
drogerie: `
Toilettenpapier|klopapier,wc papier,klorolle,klorollen|3.99|10 Rollen
>Feuchtes Toilettenpapier|feuchtes klopapier|0.99|1 Pck
Taschentücher|papiertaschentücher,tempo|1.49|1 Pck
>Kosmetiktücher|tücherbox|1.29|1 Box
Zahnpasta|zahncreme|0.79|75 ml
>Kinderzahnpasta||0.79|50 ml
Zahnbürste|zahnbürsten|1.49|2 Stk
>Aufsteckbürsten|ersatzbürsten,bürstenköpfe|3.99|4 Stk
Zahnseide|interdentalbürsten|1.29|1 Pck
Mundspülung|mundwasser|1.29|500 ml
Shampoo|haarshampoo|1.19|300 ml
>Anti-Schuppen-Shampoo|schuppenshampoo|1.49|300 ml
>Trockenshampoo||1.99|200 ml
>Kindershampoo||1.29|300 ml
Spülung|haarspülung,conditioner|1.19|300 ml
>Haarkur|haarmaske|1.49|200 ml
Duschgel|dusche,duschbad,duschcreme|0.95|250 ml
>Badezusatz|schaumbad,badeschaum,badesalz|1.29|500 ml
Seife|seifenstück|0.89|1 Stk
>Flüssigseife|handseife|0.89|500 ml
>Seife Nachfüller|seifennachfüllung,nachfüllpack seife|1.49|1 l
>Desinfektionsmittel|handdesinfektion,desinfektionsgel|2.49|100 ml
Deo|deodorant,antitranspirant|1.45|150 ml
>Deospray||1.45|150 ml
>Deoroller||1.29|50 ml
Rasierer|einwegrasierer|2.99|1 Pck
>Rasierklingen|klingen|5.99|1 Pck
>Rasierschaum|rasiergel|1.29|200 ml
>Aftershave|after shave,rasierwasser|2.49|100 ml
Creme|lotion,feuchtigkeitscreme,nivea|1.99|1 Stk
>Bodylotion|körperlotion|1.49|400 ml
>Handcreme||0.99|100 ml
>Gesichtscreme|tagescreme,nachtcreme|2.49|50 ml
>Lippenpflege|labello,lippenbalsam|0.99|1 Stk
>Fußcreme||1.29|100 ml
Sonnencreme|sonnenschutz,sonnenmilch,sonnenspray|3.99|200 ml
Wattepads|abschminkpads|0.89|1 Pck
>Wattestäbchen|ohrstäbchen|0.69|1 Pck
>Watte|wattebällchen|0.79|1 Pck
>Abschminktücher|make up entferner,mizellenwasser|1.49|1 Pck
Kosmetik|makeup,make up,schminke|2.99|1 Stk
>Mascara|wimperntusche|2.99|1 Stk
>Lippenstift||2.49|1 Stk
>Nagellack|nagellackentferner|1.99|1 Stk
>Haargummis|haarspangen,haarklammern|1.49|1 Pck
Haargel|stylinggel|1.29|1 Stk
>Haarspray||1.49|300 ml
>Haarwachs|haarpaste|1.99|75 ml
>Haarfarbe|haartönung,coloration|2.99|1 Pck
Binden|damenbinden,damenhygiene|1.29|1 Pck
>Tampons||1.49|1 Pck
>Slipeinlagen||0.99|1 Pck
Windeln|pampers,babywindeln|5.49|1 Pck
>Feuchttücher|babytücher,feuchte tücher|0.99|1 Pck
>Babynahrung|babybrei,gläschen,babygläschen|0.89|190 g
>Quetschie|quetschies,fruchtpüree beutel|0.79|100 g
>Babypflege|babycreme,wundschutzcreme,babyöl|1.99|1 Stk
Pflaster|wundpflaster,heftpflaster|1.49|1 Pck
>Blasenpflaster||2.99|1 Pck
>Verband|mullbinde,kompressen|1.99|1 Pck
Vitamine|vitamintabletten,nahrungsergänzung|1.49|1 Pck
>Magnesium|magnesiumtabletten|1.49|1 Pck
>Vitamin C|vitamin c tabletten|1.29|1 Pck
>Brausetabletten||0.59|20 Stk
Kondome|präservative|3.99|1 Pck
Ohrstöpsel|ohropax|1.49|1 Pck
`,
haushalt: `
Küchenrolle|küchenpapier,haushaltsrollen,küchentücher,küchenrollen|2.29|4 Rollen
Spülmittel|geschirrspülmittel,spüli,handspülmittel|0.89|500 ml
Spülmaschinentabs|tabs,geschirrtabs,spültabs,spülmaschinen tabs,geschirrspültabs|4.49|40 Stk
>Klarspüler||1.29|500 ml
>Spülmaschinensalz|regeneriersalz|0.99|2 kg
>Maschinenpfleger|spülmaschinenreiniger|1.99|250 ml
Waschmittel|waschpulver|3.99|20 WL
>Vollwaschmittel||3.99|20 WL
>Colorwaschmittel|color waschmittel|3.99|20 WL
>Flüssigwaschmittel|flüssig waschmittel|3.99|20 WL
>Waschpods|waschmittel caps,caps|4.99|20 Stk
>Feinwaschmittel|wollwaschmittel|2.49|1 l
>Schwarzwaschmittel||2.99|1 l
>Fleckentferner|gallseife,vorwaschspray|1.99|1 Stk
>Hygienespüler|wäschedesinfektion|2.49|1 l
>Farbfangtücher||1.99|20 Stk
Weichspüler||1.39|1 l
Müllbeutel|mülltüten,abfallbeutel|1.39|1 Rolle
>Biomüllbeutel|biobeutel,kompostbeutel|1.79|1 Rolle
>Müllsäcke|müllbeutel groß,blaue säcke|1.99|1 Rolle
Alufolie|aluminiumfolie|1.29|1 Rolle
>Frischhaltefolie||1.29|1 Rolle
>Backpapier||1.29|1 Rolle
>Gefrierbeutel|zipbeutel,frühstücksbeutel|1.29|1 Pck
>Butterbrotpapier||0.99|1 Pck
>Muffinförmchen|papierbackförmchen|0.99|1 Pck
Schwämme|schwamm,spülschwamm|1.19|1 Pck
>Putztücher|putztuch,mikrofasertuch|1.49|1 Pck
>Spültücher|spültuch,spüllappen|0.99|1 Pck
>Spülbürste||1.49|1 Stk
>Gummihandschuhe|haushaltshandschuhe,einmalhandschuhe|1.29|1 Paar
>Stahlwolle|topfreiniger|0.99|1 Pck
Reiniger|putzmittel,reinigungsmittel|1.29|1 Fl.
>Allzweckreiniger||1.29|1 l
>Badreiniger|kalkreiniger|1.49|500 ml
>Glasreiniger|fensterreiniger|1.29|500 ml
>WC-Reiniger|wc reiniger,klo reiniger|0.99|750 ml
>WC-Steine|wc stein,beckensteine|1.49|1 Stk
>Entkalker|essigreiniger|1.29|500 ml
>Scheuermilch|scheuerpulver|0.99|500 ml
>Bodenreiniger|wischpflege|1.49|1 l
>Backofenreiniger|grillreiniger|2.49|500 ml
>Abflussreiniger|rohrfrei|1.99|1 Stk
>Möbelpolitur||1.99|300 ml
Batterien|batterie,akkus|2.99|8 Stk
>AA Batterien|mignon|2.99|8 Stk
>AAA Batterien|micro batterien|2.99|8 Stk
>Knopfzellen|knopfzelle|1.99|2 Stk
Glühbirne|leuchtmittel,led lampe,led birne|1.99|1 Stk
Kerzen|kerze|1.49|1 Pck
>Teelichter|teelicht|1.49|50 Stk
>Stumpenkerzen||2.49|1 Stk
Servietten||1.29|1 Pck
>Pappteller|einweggeschirr,pappbecher|1.49|1 Pck
>Strohhalme|trinkhalme|0.99|1 Pck
Grillkohle|kohle,holzkohle|3.99|3 kg
>Grillanzünder|anzünder,kaminanzünder|1.29|1 Pck
Streichhölzer|zündhölzer|0.99|1 Pck
>Feuerzeug||0.99|1 Stk
Staubsaugerbeutel||3.99|1 Pck
Insektenschutz|mückenspray,fliegenfalle|2.49|1 Stk
Klebeband|tesa,tesafilm,paketband|1.29|1 Rolle
Wäscheklammern||1.29|1 Pck
Raumduft|lufterfrischer,duftstecker,raumspray|1.99|1 Stk
Schuhcreme|schuhpflege|1.49|1 Stk
`,
tier: `
Katzenfutter|katzen futter|0.39|100 g
>Katzennassfutter|nassfutter katze|0.39|100 g
>Katzentrockenfutter|trockenfutter katze|2.49|1 kg
>Katzenleckerli|katzensnacks|0.99|1 Pck
>Katzenmilch||0.69|200 ml
Katzenstreu|streu|3.49|10 l
Hundefutter|hunde futter|1.49|800 g
>Hundenassfutter|nassfutter hund|1.49|800 g
>Hundetrockenfutter|trockenfutter hund|4.99|3 kg
>Hundeleckerli|leckerli,hundesnacks|1.29|1 Pck
>Kauknochen|kaustangen,kausnack|1.99|1 Pck
>Kotbeutel|hundekotbeutel,gassibeutel|1.49|1 Rolle
Vogelfutter|streufutter,wildvogelfutter|1.49|1 Pck
>Meisenknödel||1.99|6 Stk
Nagerfutter|kaninchenfutter,meerschweinchenfutter,hamsterfutter|1.99|1 kg
>Heu|stroh|1.99|1 Pck
>Einstreu|kleintierstreu|2.99|1 Pck
Fischfutter|aquarium|1.99|1 Dose
`,
nonfood: `
Blumen|blumenstrauß,strauß|2.99|1 Bund
>Tulpen||2.99|10 Stk
>Rosen||3.99|10 Stk
Pflanze|topfpflanze,kräuterpflanze|2.99|1 Stk
>Orchidee|orchideen|5.99|1 Stk
>Blumenerde|erde|2.99|20 l
>Weihnachtsstern|poinsettie|2.99|1 Stk
Socken|strümpfe|3.99|1 Pck
>Unterwäsche|unterhosen,boxershorts|5.99|1 Pck
>T-Shirt|tshirt|4.99|1 Stk
>Strumpfhose||2.99|1 Stk
Geschenk|geschenke|1.99|1 Stk
>Geschenkpapier||1.99|1 Rolle
>Glückwunschkarte|karte,geburtstagskarte|1.49|1 Stk
>Geschenktüte||1.29|1 Stk
Schreibwaren|büro|1.49|1 Pck
>Kugelschreiber|kuli,stifte|1.49|1 Pck
>Collegeblock|block,notizblock,schreibblock|1.49|1 Stk
>Hefte|schulhefte,heft|0.99|1 Stk
Adventskalender|adventkalender|2.99|1 Stk
Weihnachtsdeko|christbaumkugeln,lichterkette,weihnachtsschmuck|2.99|1 Pck
Zeitschrift|zeitung,magazin|2.49|1 Stk
Ladekabel|usb kabel,kabel|3.99|1 Stk
Werkzeug|schraubendreher,schrauben,dübel|4.99|1 Stk
Aktionsware|angebot,aktionsartikel,non food|4.99|1 Stk
`,
tk: `
Pizza|tiefkühlpizza,tk pizza,steinofenpizza|1.99|1 Stk|1.99
>Pizza Salami|salamipizza|1.99|1 Stk|1.99
>Pizza Margherita|margherita|1.69|1 Stk|1.69
>Pizza Funghi|pilzpizza|1.99|1 Stk|1.99
>Pizza Thunfisch|thunfischpizza|1.99|1 Stk|1.99
>Pizza Spinat|spinatpizza|1.99|1 Stk|1.99
>Flammkuchen|tk flammkuchen|1.99|1 Stk|1.99
>Ofenbaguettes|pizzabaguette,baguettes|1.99|2 Stk
>Minipizza|pizzinis,pizza snacks|1.99|1 Pck
Pommes|pommes frites,fritten,backofenpommes|1.99|1 kg
>Kroketten||1.79|750 g
>Rösti|röstis,kartoffelpuffer,reibekuchen|1.79|600 g
>Wedges|kartoffelwedges,country potatoes|1.99|750 g
>Süßkartoffelpommes||2.49|750 g
Eis|speiseeis,eiscreme|2.49|900 ml
>Vanilleeis||2.49|900 ml
>Schokoeis||2.49|900 ml
>Erdbeereis||2.49|900 ml
>Stieleis|eis am stiel|2.49|6 Stk
>Eisbecher||2.99|4 Stk
>Eiskonfekt||1.99|1 Pck
>Wassereis|eis wasser|1.49|10 Stk
>Veganes Eis|eis vegan|2.99|500 ml
Fischstäbchen|backfisch|2.49|450 g
>Schlemmerfilet||2.49|400 g
>TK-Lachs|lachs tk,lachsfilet tk|4.99|500 g
>Garnelen|shrimps,krabben,scampi,crevetten|3.99|225 g
>Tintenfischringe|calamari|2.99|400 g
TK-Gemüse|tk gemüse,tiefkühlgemüse,gemüsemischung|1.39|750 g
>Erbsen|tk erbsen|1.29|750 g
>Erbsen und Möhren|erbsen möhren|1.29|750 g
>Buttergemüse|kaisergemüse|1.69|750 g
>Rahmspinat|spinat tk,tk spinat,blattspinat tk|1.29|450 g
>TK-Brokkoli|brokkoli tk,broccoli tk|1.49|750 g
>TK-Bohnen|bohnen tk,prinzessbohnen|1.49|750 g
>TK-Rosenkohl|rosenkohl tk|1.49|750 g
>Wokgemüse|asia gemüse|1.79|750 g
>Pfannengemüse|gemüsepfanne|1.99|750 g
>Grillgemüse|ofengemüse|1.99|750 g
>TK-Kräuter|tk kräuter,tiefkühlkräuter|0.99|50 g
TK-Obst|tk obst,tiefkühlobst|1.99|300 g
>TK-Beeren|tk beeren,tiefkühlbeeren,beerenmix,beerenmischung,himbeeren tk|1.99|300 g
>Smoothie-Mix|smoothie mix|2.49|500 g
>TK-Mango|mango tk,mangostücke|2.49|500 g
Fertiggericht|tk gericht,tiefkühlgericht|2.49|1 Pck
>Lasagne|tk lasagne,fertiglasagne|2.49|400 g
>Pfannengericht|bami goreng,nasi goreng|2.49|500 g
>Frühlingsrollen|mini frühlingsrollen|1.99|1 Pck
>Gemüsebratlinge|bratlinge|1.99|1 Pck
Chicken Nuggets|nuggets,hähnchennuggets|2.79|500 g
>TK-Hähnchen|hähnchen tk,chicken wings tk,hähnchenbrustfilet tk|4.99|1 kg
>Cordon bleu|cordon bleu tk|2.99|2 Stk
Kräuterbaguette|knoblauchbaguette,tk baguette|1.49|2 Stk
TK-Brötchen|tk brötchen,tiefkühlbrötchen|1.99|10 Stk
TK-Kuchen|torte tk,tiefkühltorte,blechkuchen tk|2.99|1 Stk|2.99
Eiswürfel||1.29|2 kg
`,
};

/* ---------- Aufbereitung ---------- */

function norm(s) {
  return String(s).toLowerCase()
    .replace(/ß/g, 'ss').replace(/[-_]/g, ' ')
    .replace(/[^a-z0-9äöüéèêàáâîïôûç ]/g, '')
    .replace(/\s+/g, ' ').trim();
}

const KATALOG = [];          // {name, key, kat, p, pack, stk, such:[norm], ober?, sorten?}
const NACH_KEY = new Map();  // key → Eintrag
const INDEX = new Map();     // norm-Wort → Eintrag

for (const [kat, block] of Object.entries(KATALOG_ROH)) {
  let oben = null;
  for (let zeile of block.trim().split('\n')) {
    const istSorte = zeile.startsWith('>');
    if (istSorte) zeile = zeile.slice(1);
    const [name, syn, preis, pack, stk] = zeile.split('|');
    const e = {
      name, kat,
      key: norm(name),
      p: preis ? parseFloat(preis) : null,
      pack: pack || '',
      stk: stk ? parseFloat(stk) : null,
      such: [norm(name), ...(syn ? syn.split(',').map(norm).filter(Boolean) : [])],
    };
    if (istSorte && oben) { e.ober = oben.key; (oben.sorten = oben.sorten || []).push(e.key); }
    else oben = e;
    KATALOG.push(e);
    if (!NACH_KEY.has(e.key)) NACH_KEY.set(e.key, e);
  }
}
/* Namen haben Vorrang vor Suchwörtern; bei gleichen Suchwörtern gilt der erste Eintrag */
for (const e of KATALOG) if (!INDEX.has(e.key)) INDEX.set(e.key, e);
for (const e of KATALOG) for (const w of e.such) if (!INDEX.has(w)) INDEX.set(w, e);

/* Mögliche Grundformen eines Wortes (Plural, Verkleinerung) */
function formen(w) {
  const f = [w];
  const end = ['nen', 'en', 'er', 'n', 'e', 's', 'chen'];
  for (const e of end) if (w.length > e.length + 2 && w.endsWith(e)) f.push(w.slice(0, -e.length));
  // Umlaut-Plural: Äpfel → Apfel, Würste → Wurst
  const ohneUml = w.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u');
  if (ohneUml !== w) { f.push(ohneUml); for (const e of end) if (ohneUml.endsWith(e)) f.push(ohneUml.slice(0, -e.length)); }
  return f;
}

/* Sortierte Liste aller Suchwörter, lange zuerst – für Wortteil-Treffer (Vollkornbrot → brot) */
const TEILE = [...INDEX.keys()].filter(w => (w.length >= 3 || w === 'öl') && !w.includes(' ')).sort((a, b) => b.length - a.length);

/* Findet den passenden Katalogeintrag zu einem eingetippten Namen. */
function finde(text) {
  const voll = norm(text);
  if (INDEX.has(voll)) return INDEX.get(voll);          // „Frische Pasta“ ist selbst eine Ware
  const n = voll.replace(/^(bio|frische?r?s?|tk|neue?)\s+/, '');
  if (!n) return null;
  if (INDEX.has(n)) return INDEX.get(n);
  for (const f of formen(n)) if (INDEX.has(f)) return INDEX.get(f);
  // Mehrere Wörter: letztes Wort zuerst (rote Paprika → paprika), dann die anderen
  const woerter = n.split(' ').reverse();
  for (const w of woerter) {
    if (INDEX.has(w)) return INDEX.get(w);
    for (const f of formen(w)) if (INDEX.has(f)) return INDEX.get(f);
  }
  // Wortteile: Endung zählt am meisten (Vollkornbrot → Brot), dann Anfang (Hähnchenbrustfilet → Hähnchen…)
  for (const w of woerter) {
    for (const t of TEILE) if (w.length > t.length && w.endsWith(t)) return INDEX.get(t);
  }
  for (const w of woerter) {
    for (const t of TEILE) if (t.length >= 4 && w.length > t.length && w.startsWith(t)) return INDEX.get(t);
  }
  // Angefangenes Wort: Erdbeer → Erdbeeren (kürzester Treffer)
  if (n.length >= 4) {
    let best = null;
    for (const w of INDEX.keys()) if (w.startsWith(n) && (!best || w.length < best.length)) best = w;
    if (best) return INDEX.get(best);
  }
  return null;
}

/* Vorschläge beim Tippen (Katalog). Passt ein Oberbegriff genau, folgen seine Sorten direkt dahinter. */
function vorschlaege(text, max = 24) {
  const n = norm(text);
  if (!n) return [];
  const a = [], b = [], c = [];
  for (const e of KATALOG) {
    let rang = 9;
    for (const w of e.such) {
      if (w === n) rang = Math.min(rang, 0);
      else if (w.startsWith(n)) rang = Math.min(rang, w === e.key ? 1 : 2);
      else if (n.length >= 3 && w.includes(n)) rang = Math.min(rang, 3);
    }
    if (rang < 9) (rang <= 1 ? a : rang === 2 ? b : c).push(e);
  }
  // kurze, genaue Namen zuerst: „Käse“ vor „Käsekuchen“
  a.sort((x, y) => (x.key === n ? 0 : 1) - (y.key === n ? 0 : 1) || x.name.length - y.name.length);
  const aus = [], gesehen = new Set();
  const nimm = e => { if (e && !gesehen.has(e.key)) { gesehen.add(e.key); aus.push(e); } };
  for (const e of a) { nimm(e); if (e.sorten && e.key.startsWith(n)) e.sorten.forEach(k => nimm(NACH_KEY.get(k))); }
  for (const e of [...b, ...c]) nimm(e);
  return aus.slice(0, max);
}

if (typeof module !== 'undefined') module.exports = { ABT, LAUFWEG, KATALOG, NACH_KEY, INDEX, finde, formen, vorschlaege, norm };
