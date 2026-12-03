/* Laufzettel – Warenkatalog
   Abteilungen (ABT) und rund 260 Waren mit Suchwörtern und Richtpreisen.
   Zeilenformat:  Name | Suchwörter (Komma) | Richtpreis € | Packung | Stückpreis (optional)
   Richtpreise = grobe Discounter-Werte (Stand 2025), nur zur Orientierung.
   Sobald man in der App einen echten Preis einträgt, gilt dieser für den jeweiligen Laden. */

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
Äpfel|apfel,äpfel,apfel rot,apfel grün|2.29|1 kg|0.40
Bananen|banane|1.49|1 kg|0.25
Birnen|birne|2.49|1 kg|0.45
Orangen|orange,apfelsine,apfelsinen|2.49|1,5 kg|0.40
Mandarinen|mandarine,clementine,clementinen|2.29|1 kg|0.20
Zitronen|zitrone|1.29|500 g|0.35
Limetten|limette|0.99|250 g|0.30
Weintrauben|trauben,weintraube|2.49|500 g
Erdbeeren|erdbeere|2.99|500 g
Heidelbeeren|blaubeeren,heidelbeere,blaubeere|2.49|250 g
Himbeeren|himbeere|1.99|125 g
Kiwis|kiwi|1.99|6 Stk|0.35
Mango|mangos|1.29|1 Stk|1.29
Ananas||1.99|1 Stk|1.99
Avocado|avocados|0.99|1 Stk|0.99
Melone|wassermelone,honigmelone,netzmelone|2.99|1 Stk|2.99
Pfirsiche|pfirsich,nektarine,nektarinen|2.49|1 kg|0.35
Pflaumen|pflaume,zwetschgen,zwetschen|2.49|1 kg
Granatapfel|granatäpfel|1.29|1 Stk|1.29
Obst|früchte,obstkorb|2.49|1 kg
`,
gemuese: `
Gurke|gurken,salatgurke,salatgurken,schlangengurke|0.69|1 Stk|0.69
Tomaten|tomate,rispentomaten,strauchtomaten,fleischtomaten|1.79|500 g|0.30
Cherrytomaten|cherry tomaten,kirschtomaten,cocktailtomaten,datteltomaten,snacktomaten|1.29|250 g
Paprika|paprikas,spitzpaprika,paprika rot,paprika gelb,paprika grün|1.99|3 Stk|0.69
Zucchini|zucchinis|0.89|1 Stk|0.89
Aubergine|auberginen|0.99|1 Stk|0.99
Karotten|möhren,möhre,karotte,mohrrüben,wurzeln|0.99|1 kg
Kartoffeln|kartoffel,erdäpfel,speisekartoffeln,drillinge|2.49|2,5 kg
Süßkartoffeln|süßkartoffel|1.99|1 kg|0.60
Zwiebeln|zwiebel,gemüsezwiebel,gemüsezwiebeln|1.19|1 kg|0.15
Rote Zwiebeln|rote zwiebel|0.99|500 g
Frühlingszwiebeln|lauchzwiebeln,frühlingszwiebel,lauchzwiebel|0.69|1 Bund
Knoblauch||0.89|2 Knollen|0.45
Ingwer||0.69|1 Stück
Lauch|porree,lauchstange|0.79|1 Stk|0.79
Brokkoli|broccoli|1.29|1 Stk|1.29
Blumenkohl||1.79|1 Stk|1.79
Champignons|pilze,champignon,braune champignons|1.29|250 g
Eisbergsalat|eisberg|0.99|1 Stk|0.99
Kopfsalat|salatkopf|0.89|1 Stk|0.89
Salat|blattsalat,salatmix,pflücksalat,römersalat,salatherzen,babyleaf|1.29|1 Pck
Rucola|rauke|0.99|125 g
Feldsalat|rapunzel|1.49|150 g
Spinat|babyspinat,blattspinat|1.49|250 g
Kohlrabi||0.79|1 Stk|0.79
Weißkohl|kohl,spitzkohl,wirsing,chinakohl|1.29|1 Stk|1.29
Sellerie|staudensellerie,knollensellerie,stangensellerie|1.29|1 Stk|1.29
Radieschen||0.69|1 Bund
Kürbis|hokkaido,hokkaidokürbis,butternut|1.99|1 Stk|1.99
Spargel||4.99|500 g
Rote Bete|rote beete,rote bete vorgegart|1.29|500 g
Grüne Bohnen|bohnen grün,brechbohnen,buschbohnen|1.99|500 g
Petersilie||0.79|1 Bund
Basilikum||1.49|1 Topf
Schnittlauch||0.79|1 Bund
Dill||0.79|1 Bund
Koriander||0.79|1 Bund
Minze|pfefferminze|0.99|1 Topf
Kräuter|frische kräuter,kräutertopf,thymian,rosmarin|0.99|1 Topf
Gemüse|suppengemüse,suppengrün|1.29|1 Pck
`,
brot: `
Brot|mischbrot,roggenbrot,weizenbrot,landbrot,bauernbrot,dinkelbrot|1.79|750 g
Vollkornbrot|körnerbrot,kornbrot,mehrkornbrot|1.69|500 g
Toast|toastbrot,sandwich,sandwichtoast,buttertoast,vollkorntoast|1.29|500 g
Brötchen|semmeln,schrippen,semmel,weizenbrötchen,körnerbrötchen,kaiserbrötchen|1.29|6 Stk|0.22
Aufbackbrötchen|aufback,aufbackbrötchen,brötchen zum aufbacken|0.99|6 Stk
Baguette|stangenbrot|0.89|1 Stk|0.89
Laugenbrezeln|brezel,brezeln,breze,laugenstange,laugenbrötchen|0.45|1 Stk|0.45
Croissants|croissant|0.59|1 Stk|0.59
Wraps|tortilla,tortillas,wrap,tortilla wraps|1.49|6 Stk
Burgerbrötchen|burger buns,hamburgerbrötchen,buns,burger brötchen|1.29|4 Stk
Knäckebrot|knäcke|1.19|250 g
Zwieback||1.29|225 g
Kuchen|gebäck,blechkuchen,kuchenstück|2.49|1 Pck
Berliner|krapfen,pfannkuchen süß,donut,donuts|0.59|1 Stk|0.59
Muffins|muffin|1.99|4 Stk|0.50
`,
molkerei: `
Milch|vollmilch,frischmilch,h-milch,h milch,haltbare milch,fettarme milch,laktosefreie milch|1.09|1 l
Hafermilch|haferdrink,pflanzenmilch,sojamilch,mandelmilch,sojadrink,mandeldrink,oatly|1.19|1 l
Butter|markenbutter,süßrahmbutter,sauerrahmbutter,kräuterbutter|1.99|250 g
Margarine|streichfett,halbfettmargarine|1.39|500 g
Joghurt|jogurt,naturjoghurt,griechischer joghurt,joghurt natur|0.85|500 g
Fruchtjoghurt|joghurt erdbeer,joghurt mit frucht|0.39|150 g|0.39
Quark|magerquark,speisequark,sahnequark|0.69|250 g
Skyr||1.39|450 g
Sahne|schlagsahne,schlagrahm,kochsahne,rahm|0.99|200 g
Schmand|saure sahne,crème fraîche,creme fraiche,sauerrahm,crème fraiche|0.79|200 g
Eier|ei,freilandeier,bioeier,bio eier|2.79|10 Stk|0.28
Pudding|grießpudding,schokopudding,vanillepudding,dessert|0.79|4 × 125 g
Milchreis|milchreis kühl|0.69|200 g
Buttermilch|kefir,ayran,dickmilch|0.79|500 ml
`,
kaese: `
Scheibenkäse|käse,käsescheiben,gouda,butterkäse,edamer,tilsiter,emmentaler,bergkäse,leerdammer,maasdamer|1.79|200 g
Reibekäse|geriebener käse,pizzakäse,gratinkäse,käse gerieben|1.79|200 g
Mozzarella|mozarella|0.89|125 g|0.89
Feta|schafskäse,hirtenkäse,salatkäse,weißer käse|1.69|200 g
Parmesan|grana padano,hartkäse,pecorino|2.69|150 g
Frischkäse|frisch käse,doppelrahmfrischkäse,kräuterfrischkäse|1.09|200 g
Camembert|brie,weichkäse|1.49|125 g
Halloumi|grillkäse,grill käse|2.29|225 g
Hüttenkäse|körniger frischkäse|0.99|200 g
Mascarpone||1.39|250 g
Ricotta||1.19|250 g
`,
wurst: `
Salami|salamischeiben,pfeffersalami|1.49|100 g
Schinken|kochschinken,hinterschinken,schinkenscheiben,lachsschinken|1.99|200 g
Aufschnitt|wurst,wurstaufschnitt,wurstscheiben,mortadella,bierschinken|1.49|200 g
Geflügelwurst|putenbrust aufschnitt,putenaufschnitt,hähnchenbrust aufschnitt,geflügelaufschnitt|1.49|150 g
Leberwurst|teewurst,mettwurst,streichwurst|1.29|125 g
Fleischwurst|lyoner,gelbwurst|1.99|400 g
Wiener|würstchen,wienerle,frankfurter,bockwurst,wiener würstchen|2.29|6 Stk
Schinkenwürfel|speck,bacon,speckwürfel,frühstücksspeck,baconscheiben|1.29|2 × 75 g
Leberkäse|fleischkäse|1.99|400 g
Chorizo||1.79|100 g
`,
fleisch: `
Hackfleisch|hack,gehacktes,gemischtes hack,hackfleisch gemischt,mett|3.99|500 g
Rinderhack|rinderhackfleisch,hack rind|4.49|500 g
Hähnchenbrust|hühnchenbrust,hähnchenbrustfilet,hühnerbrust,hähnchen,hühnchen,hähnchenfilet,hühnchenfilet,chicken|4.99|400 g
Hähnchenschenkel|hähnchenkeulen,hähnchenkeule,chicken wings,hähnchenflügel|3.99|1 kg
Putenbrust|pute,putenschnitzel,putenfilet,putengeschnetzeltes|4.99|400 g
Schnitzel|schweineschnitzel,schnitzelfleisch|4.99|500 g
Schweinefilet|filet,schweinelende|6.99|600 g
Steak|steaks,rumpsteak,entrecote,rindersteak,hüftsteak|7.99|350 g
Gulasch|rindergulasch,schweinegulasch|5.49|500 g
Geschnetzeltes|gyros,schweinegeschnetzeltes|3.99|500 g
Bratwurst|bratwürste,rostbratwurst,grillwurst,thüringer|2.99|400 g
Frikadellen|buletten,fleischpflanzerl,fleischküchle|2.49|4 Stk
Burger Patties|patties,burgerpatties,hamburger fleisch|2.99|4 Stk
Lachs|lachsfilet,frischer lachs,fisch,fischfilet|4.99|250 g
Fleisch|rindfleisch,schweinefleisch,suppenfleisch,braten,schweinebraten,rinderbraten,kassler,schweinenacken,nackensteak|5.99|1 kg
`,
kuehl: `
Pizzateig|teig,blätterteig,flammkuchenteig,quicheteig,frischer teig,croissantteig|1.29|1 Rolle
Tortellini|frische pasta,ravioli frisch,frische nudeln,tortelloni|1.99|400 g
Gnocchi|schupfnudeln|1.29|500 g
Spätzle|eierspätzle,käsespätzle|1.49|500 g
Hummus|humus|1.39|200 g
Tofu|räuchertofu,seitan,tempeh|1.59|200 g
Kartoffelsalat||1.69|500 g
Nudelsalat||1.69|500 g
Krautsalat|coleslaw,fleischsalat,eiersalat,thunfischsalat|1.19|500 g
Hering|matjes,heringsfilet,bismarckhering,rollmops|1.99|200 g
Räucherlachs|lachs geräuchert,graved lachs,stremellachs|2.79|100 g
Veggie|vegane wurst,veggie aufschnitt,veggie burger,vegane burger,vegan,vegetarisch,fleischersatz|1.99|1 Pck
Dip|dips,tzatziki,guacamole,aioli,kräuterdip|1.19|200 g
Smoothie|smoothies|1.99|750 ml
Hefe|frischhefe,frische hefe|0.15|42 g
`,
fruehstueck: `
Müsli|muesli,granola,knuspermüsli,früchtemüsli,schokomüsli,crunchy|1.99|750 g
Haferflocken|hafer flocken,porridge,overnight oats|0.69|500 g
Cornflakes|cerealien,frühstücksflocken,choco pops,cereals,schokoflakes,frühstückscerealien|1.69|500 g
Marmelade|konfitüre,gelee,fruchtaufstrich,erdbeermarmelade,aufstrich|1.39|450 g
Honig|waldhonig,blütenhonig|2.99|500 g
Nuss-Nougat-Creme|nutella,schokocreme,nougatcreme,nusscreme,schoko aufstrich|2.49|400 g
Erdnussbutter|erdnusscreme,peanut butter,erdnussmus|1.99|350 g
Kaffee|filterkaffee,kaffeepulver,gemahlener kaffee,röstkaffee|5.99|500 g
Kaffeebohnen|espresso,bohnenkaffee,ganze bohnen,crema,espressobohnen|11.99|1 kg
Kaffeepads|kapseln,kaffeekapseln,pads,kaffee kapseln|2.19|16 Stk
Instantkaffee|löslicher kaffee,cappuccino pulver,cappuccino|2.49|200 g
Tee|kräutertee,früchtetee,schwarztee,grüner tee,pfefferminztee,kamillentee,teebeutel,ingwertee|0.99|20 Btl.
Kakaopulver|kakao,trinkschokolade,instant kakao,kaba|2.49|500 g
Kaffeesahne|kondensmilch,kaffeeweißer|0.99|340 g
`,
nudeln: `
Nudeln|spaghetti,penne,fusilli,farfalle,pasta,makkaroni,maccaroni,tagliatelle,bandnudeln,spirelli,rigatoni,vollkornnudeln,lasagneplatten,eiernudeln,suppennudeln,hörnchen,hörnchennudeln|0.99|500 g
Reis|basmatireis,jasminreis,langkornreis,risottoreis,parboiled reis,kochbeutelreis,vollkornreis,basmati|1.79|1 kg
Couscous|bulgur,quinoa,hirse|1.29|500 g
Linsen|rote linsen,berglinsen,tellerlinsen|1.49|500 g
Passierte Tomaten|tomaten passiert,passata,stückige tomaten,tomatenstücke,dosentomaten,gehackte tomaten,geschälte tomaten,tomaten dose|0.65|500 g
Tomatenmark||0.59|200 g
Mais|zuckermais,maisdose,mais dose|0.79|340 g
Kidneybohnen|bohnen,weiße bohnen,baked beans,bohnen dose,kidney bohnen|0.79|400 g
Kichererbsen||0.79|400 g
Thunfisch|thunfischdose,thunfisch dose|1.49|150 g
Fischkonserve|sardinen,ölsardinen,makrele,makrelenfilet,heringsdose|1.19|125 g
Oliven|schwarze oliven,grüne oliven|1.39|160 g
Gewürzgurken|essiggurken,cornichons,saure gurken,gurken glas,gurkenglas|1.39|670 g
Suppe|dosensuppe,eintopf,fertigsuppe,erbsensuppe,linseneintopf,gulaschsuppe|1.79|800 g
Ravioli|ravioli dose,dosenravioli|1.49|800 g
Instantnudeln|ramen,yum yum,nudelsuppe,asia nudeln,instant nudeln,cup noodles|0.45|60 g
Pesto|pesto rosso,pesto verde,pesto genovese|1.69|190 g
Nudelsauce|tomatensauce,tomatensoße,pastasauce,sugo,bolognese,bolognesesauce,arrabbiata,soße für nudeln|1.49|400 g
Apfelmus|apfelmark|1.19|720 ml
Obstkonserve|pfirsiche dose,ananas dose,mandarinen dose,dosenobst,fruchtcocktail|1.29|425 ml
Rotkohl|rotkraut,blaukraut,rotkohl glas|1.09|720 ml
Sauerkraut||0.99|770 g
Kartoffelpüree|püree,kartoffelbrei,kartoffelpüreepulver|1.19|3 Btl.
Knödel|semmelknödel,kartoffelknödel,klöße,kartoffelklöße|1.29|6 Stk
`,
backen: `
Mehl|weizenmehl,dinkelmehl,vollkornmehl,mehl 405,type 405|0.79|1 kg
Zucker|puderzucker,brauner zucker,rohrzucker,feinzucker,gelierzucker|0.99|1 kg
Vanillezucker|vanillinzucker|0.45|5 Btl.
Backpulver|natron|0.45|5 Btl.
Trockenhefe||0.45|3 × 7 g
Speisestärke|stärke,maisstärke|0.89|400 g
Puddingpulver|vanillepudding pulver,puddingpulver vanille|0.79|3 Btl.
Backmischung|kuchenmischung,brownie mischung,waffelteig|1.99|1 Pck
Kuvertüre|backschokolade,schokodrops,schokotropfen|1.49|200 g
Gemahlene Mandeln|mandeln gemahlen,haselnüsse gemahlen,nüsse gemahlen,mandelmehl|2.29|200 g
Streusel|zuckerstreusel,schokostreusel,deko streusel|0.99|1 Pck
Öl|sonnenblumenöl,rapsöl,speiseöl,bratöl,pflanzenöl|1.79|1 l
Olivenöl|olive oil,natives olivenöl|6.49|750 ml
Essig|balsamico,weißweinessig,apfelessig,kräuteressig,balsamicoessig,aceto|0.99|500 ml
Salz|meersalz,jodsalz,speisesalz|0.39|500 g
Pfeffer|pfeffer schwarz,pfeffermühle,pfefferkörner|1.29|50 g
Gewürze|gewürz,paprikapulver,curry,currypulver,oregano,zimt,muskat,chili,chiliflocken,kreuzkümmel,kurkuma,knoblauchpulver,kräuter der provence,italienische kräuter|0.89|1 Dose
Brühe|gemüsebrühe,hühnerbrühe,instantbrühe,bouillon,brühwürfel,rinderbrühe,fond|1.19|1 Glas
Ketchup|tomatenketchup,curry ketchup|1.29|500 ml
Mayonnaise|mayo,remoulade,salatmayonnaise|1.39|500 ml
Senf|mittelscharfer senf,süßer senf,dijonsenf|0.69|250 ml
Sojasauce|sojasoße,teriyaki,teriyakisauce,sojasauce dunkel|1.49|250 ml
Sauce|soße,saucen,soßen,grillsauce,bbq sauce,barbecue sauce,dressing,salatdressing,currysauce,hollandaise,sauce hollandaise,bratensauce,bratensoße,sweet chili,chilisauce|1.19|1 Fl.
Kokosmilch|kokosnussmilch,coconut milk|1.39|400 ml
`,
snacks: `
Schokolade|schoki,tafel schokolade,milchschokolade,zartbitter,zartbitterschokolade,vollmilchschokolade,nussschokolade|1.19|100 g
Chips|kartoffelchips,paprikachips,crisps,chips paprika,chips salz|1.49|175 g
Tortilla-Chips|nachos,tortillachips,tortilla chips|1.49|300 g
Salzstangen|salzbrezeln,knabbergebäck,salzgebäck|0.79|250 g
Erdnüsse|erdnusskerne,erdnüsse geröstet,erdnussflips,flips|1.69|250 g
Nüsse|studentenfutter,cashews,cashewkerne,mandeln,walnüsse,haselnüsse,nussmischung,pistazien|2.49|200 g
Trockenobst|rosinen,datteln,cranberries,getrocknete aprikosen,trockenfrüchte,trockenpflaumen|1.79|200 g
Gummibärchen|fruchtgummi,gummibären,weingummi,lakritz,haribo,saure schlangen|1.09|200 g
Kekse|plätzchen,butterkekse,cookies,doppelkekse,waffeln,löffelbiskuit,leibniz,prinzenrolle|1.29|1 Pck
Riegel|müsliriegel,schokoriegel,proteinriegel,energieriegel|1.49|1 Pck
Popcorn||1.29|1 Pck
Reiswaffeln|maiswaffeln,reiscracker|0.99|100 g
Cracker|crackers,salzcracker|1.29|1 Pck
Kaugummi|bonbons,pfefferminz,lutscher,minzbonbons|0.99|1 Pck
Süßigkeiten|süßes,naschzeug,süßkram|1.49|1 Pck
`,
getraenke: `
Wasser|mineralwasser,sprudel,stilles wasser,sprudelwasser,mineral,wasser still,wasser medium,wasser spritzig,tafelwasser|1.29|6 × 1,5 l
Cola|cola zero,cola light,coca cola,pepsi|0.79|1,5 l
Limonade|limo,fanta,sprite,eistee,ice tea,brause,orangenlimonade,zitronenlimonade,tonic,ginger ale,spezi,mezzo mix|0.79|1,5 l
Saft|orangensaft,apfelsaft,multivitaminsaft,o-saft,traubensaft,fruchtsaft,nektar,maracujasaft,kirschsaft,ananassaft|1.69|1 l
Schorle|apfelschorle,saftschorle,rhabarberschorle|0.89|1,5 l
Bier|pils,radler,weizen,weizenbier,hefeweizen,alkoholfreies bier,helles,export,kasten bier,bierkasten|0.89|0,5 l
Wein|rotwein,weißwein,rosé,rose,roséwein,sekt,prosecco,secco,glühwein,sekt trocken|3.49|0,75 l
Energydrink|energy,red bull,monster,energy drink|0.99|0,25 l
Kakaodrink|kakao trinkfertig,schokomilch,milchdrink,eiskaffee|0.99|500 ml
Sirup|getränkesirup,sirup himbeer|1.99|500 ml
`,
drogerie: `
Toilettenpapier|klopapier,wc papier,klorolle,klorollen|3.99|10 Rollen
Taschentücher|papiertaschentücher,tempo,kosmetiktücher|1.49|1 Pck
Zahnpasta|zahncreme|0.79|75 ml
Zahnbürste|zahnbürsten|1.49|2 Stk
Zahnseide|interdentalbürsten|1.29|1 Pck
Mundspülung|mundwasser|1.29|500 ml
Shampoo|haarshampoo|1.19|300 ml
Spülung|haarspülung,conditioner,haarkur|1.19|300 ml
Duschgel|dusche,duschbad,duschcreme|0.95|250 ml
Seife|flüssigseife,handseife,seifenstück|0.89|500 ml
Deo|deodorant,deospray,deoroller,antitranspirant|1.45|150 ml
Rasierer|rasierklingen,rasierschaum,rasiergel,einwegrasierer|2.99|1 Pck
Creme|bodylotion,handcreme,gesichtscreme,lotion,feuchtigkeitscreme,nivea|1.99|1 Stk
Sonnencreme|sonnenschutz,sonnenmilch,sonnenspray|3.99|200 ml
Wattepads|watte,wattestäbchen,ohrstäbchen,abschminkpads|0.89|1 Pck
Binden|tampons,slipeinlagen,damenhygiene|1.29|1 Pck
Windeln|pampers,babywindeln|5.49|1 Pck
Feuchttücher|feuchtes toilettenpapier,babytücher,feuchte tücher|0.99|1 Pck
Pflaster|wundpflaster,heftpflaster|1.49|1 Pck
Haargel|haarspray,haarwachs,stylinggel|1.29|1 Stk
`,
haushalt: `
Küchenrolle|küchenpapier,haushaltsrollen,zewa,küchentücher,küchenrollen|2.29|4 Rollen
Spülmittel|geschirrspülmittel,spüli,handspülmittel|0.89|500 ml
Spülmaschinentabs|tabs,geschirrtabs,spültabs,spülmaschinen tabs,geschirrspültabs|4.49|40 Stk
Klarspüler|spülmaschinensalz,regeneriersalz|1.29|1 Stk
Waschmittel|vollwaschmittel,colorwaschmittel,waschpulver,flüssigwaschmittel,waschpods,feinwaschmittel|3.99|20 WL
Weichspüler||1.39|1 l
Müllbeutel|mülltüten,müllsäcke,abfallbeutel,müllbeutel 35 l|1.39|1 Rolle
Alufolie|frischhaltefolie,backpapier,gefrierbeutel,zipbeutel,butterbrotpapier|1.29|1 Rolle
Schwämme|schwamm,spülschwamm,putztuch,putztücher,mikrofasertuch,spültuch,spüllappen|1.19|1 Pck
Reiniger|allzweckreiniger,putzmittel,badreiniger,glasreiniger,wc reiniger,wc-reiniger,entkalker,scheuermilch,kalkreiniger,essigreiniger,bodenreiniger|1.29|1 Fl.
Batterien|batterie,akkus,aa batterien,aaa batterien|2.99|8 Stk
Glühbirne|leuchtmittel,led lampe,led birne,lampe|1.99|1 Stk
Kerzen|teelichter,kerze,teelicht|1.49|1 Pck
Servietten||1.29|1 Pck
Grillkohle|kohle,grillanzünder,anzünder,holzkohle|3.99|3 kg
Streichhölzer|feuerzeug|0.99|1 Pck
`,
tier: `
Katzenfutter|katzennassfutter,katzentrockenfutter,katzen futter,katzenleckerli|0.39|100 g
Katzenstreu|streu|3.49|10 l
Hundefutter|hunde futter,hundetrockenfutter,hundenassfutter,leckerli,kauknochen,hundeleckerli|1.49|800 g
Vogelfutter|meisenknödel,streufutter|1.49|1 Pck
`,
nonfood: `
Blumen|blumenstrauß,tulpen,rosen,strauß|2.99|1 Bund
Pflanze|topfpflanze,orchidee,kräuterpflanze,blumenerde,erde|2.99|1 Stk
Socken|strümpfe,unterwäsche,t-shirt|3.99|1 Pck
Geschenk|geschenkpapier,karte,glückwunschkarte|1.99|1 Stk
`,
tk: `
Pizza|tiefkühlpizza,tk pizza,tk-pizza,steinofenpizza,pizza salami,pizza margherita|1.99|1 Stk|1.99
Pommes|pommes frites,fritten,backofenpommes,kroketten,rösti,wedges,kartoffelwedges,süßkartoffelpommes|1.99|1 kg
Eis|speiseeis,eiscreme,vanilleeis,schokoeis,stieleis,eis am stiel,eisbecher,eiskonfekt,erdbeereis,himbeereis,heidelbeereis|2.49|900 ml
Wassereis|eis wasser|1.49|10 Stk
Fischstäbchen|backfisch,schlemmerfilet|2.49|450 g
TK-Gemüse|tk gemüse,tiefkühlgemüse,erbsen,erbsen und möhren,gemüsemischung,buttergemüse,kaisergemüse,brokkoli tk,bohnen tk,wokgemüse|1.39|750 g
Rahmspinat|spinat tk,tk spinat,blattspinat tk|1.29|450 g
TK-Beeren|tk beeren,tiefkühlbeeren,beerenmix,beerenmischung,himbeeren tk,tk obst,smoothie mix|1.99|300 g
Garnelen|shrimps,krabben,scampi,crevetten|3.99|225 g
Kräuterbaguette|knoblauchbaguette,tk baguette|1.49|2 Stk
Lasagne|tk lasagne,fertiglasagne|2.49|400 g
Chicken Nuggets|nuggets,hähnchennuggets,chicken wings tk|2.79|500 g
TK-Kräuter|tk kräuter,tiefkühlkräuter,8 kräuter|0.99|50 g
Eiswürfel||1.29|2 kg
Fertiggericht|tk gericht,tiefkühlgericht,pfannengericht,bami goreng,nasi goreng|2.49|1 Pck
`,
};

/* ---------- Aufbereitung ---------- */

function norm(s) {
  return String(s).toLowerCase()
    .replace(/ß/g, 'ss').replace(/[-_]/g, ' ')
    .replace(/[^a-z0-9äöüéèêàáâîïôûç ]/g, '')
    .replace(/\s+/g, ' ').trim();
}

const KATALOG = [];          // {name, key, kat, p, pack, stk, such:[norm]}
const INDEX = new Map();     // norm-Wort → Eintrag

for (const [kat, block] of Object.entries(KATALOG_ROH)) {
  for (const zeile of block.trim().split('\n')) {
    const [name, syn, preis, pack, stk] = zeile.split('|');
    const e = {
      name, kat,
      key: norm(name),
      p: preis ? parseFloat(preis) : null,
      pack: pack || '',
      stk: stk ? parseFloat(stk) : null,
      such: [norm(name), ...(syn ? syn.split(',').map(norm).filter(Boolean) : [])],
    };
    KATALOG.push(e);
    for (const w of e.such) if (!INDEX.has(w)) INDEX.set(w, e);
  }
}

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
  const n = norm(text).replace(/^(bio|frische?r?s?|tk|neue?)\s+/, '');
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

/* Vorschläge beim Tippen (Katalog) */
function vorschlaege(text, max = 12) {
  const n = norm(text);
  if (!n) return [];
  const a = [], b = [], c = [];
  const gesehen = new Set();
  for (const e of KATALOG) {
    let rang = 9;
    for (const w of e.such) {
      if (w === n) rang = Math.min(rang, 0);
      else if (w.startsWith(n)) rang = Math.min(rang, w === e.key ? 1 : 2);
      else if (n.length >= 3 && w.includes(n)) rang = Math.min(rang, 3);
    }
    if (rang < 9 && !gesehen.has(e.key)) { gesehen.add(e.key); (rang <= 1 ? a : rang === 2 ? b : c).push(e); }
  }
  return [...a, ...b, ...c].slice(0, max);
}

if (typeof module !== 'undefined') module.exports = { ABT, LAUFWEG, KATALOG, finde, vorschlaege, norm };
