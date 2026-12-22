---
id: m02
titolo: Glicolisi, fermentazione e respirazione
sottotitolo: Le tre vie di demolizione del glucosio e le loro rese
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: glicolisi; fermentazione; respirazione aerobica; ATP; resa in ATP; gradiente protonico; accettore finale di elettroni
fonti: D. L. Nelson, M. M. Cox, Lehninger Principles of Biochemistry, 7ª ed., capitoli 14-19; J. R. Morris et al., Biology: How Life Works, 2ª ed., §25.2; Libro della galassia, capitolo «Respirazione, fermentazione e chemiosintesi», sezione La glicolisi
c-gr: g/9.81
---

La base dei reattori occupa il container accanto al modulo tecnico, e il registro delle rese vi riporta il bilancio di ogni vasca insieme alle vie metaboliche che vi avvengono.

## La glicolisi {#glicolisi}

La via è comune a quasi tutti gli organismi e si svolge senza accettori esterni:

$$\mathrm{glucosio}+2\,\mathrm{NAD^+}+2\,\mathrm{ADP}+2\,\mathrm P_i\longrightarrow 2\,\mathrm{piruvato}+2\,\mathrm{NADH}+2\,\mathrm{ATP}$$

| Elemento del bilancio | Valore |
|---|---|
| ATP consumati nella fase preparatoria | 2 |
| ATP prodotti nella fase di resa | 4 |
| ATP netti | 2 |
| NADH prodotti | 2 |
| prodotto finale | piruvato |

La quarta riga contiene il problema che le vie successive devono risolvere: il NADH va riossidato, perché la cellula dispone di una quantità limitata di NAD⁺ e senza rigenerazione la glicolisi si ferma.

| Destino del NADH | Via |
|---|---|
| ceduto a un accettore organico | fermentazione |
| ceduto a una catena di trasporto | respirazione |
| accumulato | impossibile, la via si arresta |

La terza riga è la ragione per cui ogni organismo deve scegliere fra le prime due: non esiste una terza possibilità, e la scelta dipende dalla disponibilità di accettori.

## La fermentazione {#fermentazione}

| Tipo | Accettore | Prodotto |
|---|---|---|
| lattica | piruvato | lattato |
| alcolica | acetaldeide da piruvato | etanolo e anidride carbonica |
| propionica | piruvato e ossalacetato | propionato |
| mista | vari | acidi e gas diversi |

La prima riga è la più semplice: il piruvato stesso accetta gli elettroni del NADH, quindi la via si chiude senza alcun accettore esterno.

| Grandezza | Valore |
|---|---|
| ATP netti per glucosio | 2 |
| energia libera della fermentazione lattica | −196 kilojoule per mole |
| energia conservata in 2 ATP | circa 100 kilojoule |
| rendimento | 51 per cento |

La quarta riga è alta quanto quella della respirazione, e il confronto mostra che la fermentazione è efficiente nel conservare l'energia che estrae: il suo limite sta nella quantità estratta invece che nella resa del processo.

| Confronto | Fermentazione | Respirazione |
|---|---|---|
| energia estratta per glucosio | 196 kilojoule | 2 870 kilojoule |
| ATP prodotti | 2 | da 30 a 32 |
| rendimento di conservazione | 51 per cento | 56 per cento |

La prima riga porta la differenza vera: la fermentazione lascia il carbonio in composti ancora ricchi di energia, come il lattato e l'etanolo, mentre la respirazione lo porta fino ad anidride carbonica.

## La respirazione aerobica {#respirazione}

$$\mathrm{C_6H_{12}O_6}+6\,\mathrm{O_2}\longrightarrow 6\,\mathrm{CO_2}+6\,\mathrm{H_2O}$$

| Fase | Localizzazione | Prodotti |
|---|---|---|
| glicolisi | citoplasma | 2 ATP, 2 NADH, 2 piruvato |
| ossidazione del piruvato | matrice mitocondriale | 2 NADH, 2 acetil-CoA |
| ciclo dell'acido citrico | matrice | 6 NADH, 2 FADH₂, 2 ATP |
| catena di trasporto e fosforilazione | membrana interna | da 26 a 28 ATP |

L'ultima riga produce quasi tutto l'ATP del bilancio, e lo fa senza alcuna reazione che trasferisca direttamente un gruppo fosfato: l'energia passa attraverso il gradiente protonico.

| Trasportatore | Protoni pompati per coppia di elettroni |
|---|---|
| NADH alla catena | 10 |
| FADH₂ alla catena | 6 |

La differenza fra le due righe dipende dal punto in cui ciascun trasportatore cede gli elettroni: il FADH₂ entra più a valle, quindi salta il primo complesso e pompa quattro protoni in meno.

| Grandezza | Valore |
|---|---|
| NADH prodotti per glucosio | 10 |
| FADH₂ prodotti | 2 |
| protoni complessivi | 112 |
| ATP corrispondenti a 3,5 protoni ciascuno | 32 |

L'ultima riga ricostruisce la resa dichiarata, e il registro delle rese annota che il valore dipende dal rapporto fra protoni e ATP, che varia fra gli organismi e non è una costante universale.

::: figura libro-chemiosmosi
{"w":740,"h":315,"items":[{"t":"rect","p":[40,140,660,50],"c":"muted","r":0},{"t":"text","p":[370,60],"s":"spazio fra le membrane: molti protoni","c":"ax","size":11},{"t":"text","p":[370,300],"s":"interno del mitocondrio","c":"ax","size":11},{"t":"poly","pts":[[90,125],[150,125],[150,205],[90,205]],"close":true,"c":"force2","w":2},{"t":"text","p":[120,170],"s":"I","c":"force2","size":14},{"t":"arrow","p":[160,235,160,95],"c":"force4","w":1.6,"head":7},{"t":"text","p":[168,90],"s":"H⁺","c":"force4","size":11,"a":"start"},{"t":"poly","pts":[[230,125],[290,125],[290,205],[230,205]],"close":true,"c":"force2","w":2},{"t":"text","p":[260,170],"s":"III","c":"force2","size":14},{"t":"arrow","p":[300,235,300,95],"c":"force4","w":1.6,"head":7},{"t":"text","p":[308,90],"s":"H⁺","c":"force4","size":11,"a":"start"},{"t":"poly","pts":[[370,125],[430,125],[430,205],[370,205]],"close":true,"c":"force2","w":2},{"t":"text","p":[400,170],"s":"IV","c":"force2","size":14},{"t":"arrow","p":[440,235,440,95],"c":"force4","w":1.6,"head":7},{"t":"text","p":[448,90],"s":"H⁺","c":"force4","size":11,"a":"start"},{"t":"arrow","p":[150,250,226,250],"c":"force3","w":1.6,"head":7},{"t":"arrow","p":[290,250,366,250],"c":"force3","w":1.6,"head":7},{"t":"text","p":[188,244],"s":"e⁻","c":"force3","size":11},{"t":"text","p":[328,244],"s":"e⁻","c":"force3","size":11},{"t":"text","p":[90,272],"s":"NADH → NAD⁺","c":"force3","size":11},{"t":"text","p":[440,254],"s":"O₂ → H₂O","c":"force3","size":11,"a":"start"},{"t":"poly","pts":[[560,125],[600,125],[600,205],[560,205]],"close":true,"c":"force","w":2},{"t":"circle","p":[580,236,20],"c":"body"},{"t":"poly","pts":[[600.0,236.0],[599.3,241.2],[597.3,246.0],[594.1,250.1],[590.0,253.3],[585.2,255.3],[580.0,256.0],[574.8,255.3],[570.0,253.3],[565.9,250.1],[562.7,246.0],[560.7,241.2],[560.0,236.0],[560.7,230.8],[562.7,226.0],[565.9,221.9],[570.0,218.7],[574.8,216.7],[580.0,216.0],[585.2,216.7],[590.0,218.7],[594.1,221.9],[597.3,226.0],[599.3,230.8],[600.0,236.0]],"c":"force","w":2},{"t":"arrow","p":[620,95,620,230],"c":"force4","w":1.6,"head":7},{"t":"text","p":[628,90],"s":"H⁺","c":"force4","size":11,"a":"start"},{"t":"text","p":[580,175],"s":"ATP","c":"force","size":10},{"t":"text","p":[580,112],"s":"ATP sintasi","c":"force","size":11},{"t":"text","p":[580,282],"s":"ADP + fosfato → ATP","c":"force","size":11}]}
---
Schema della chemiosmosi. Gli elettroni ceduti dal NADH percorrono i complessi della catena di trasporto fino all'ossigeno; tre complessi usano l'energia per pompare protoni attraverso la membrana. I protoni rientrano attraverso l'ATP sintasi, che li usa per produrre ATP.
:::

## I bilanci dei reattori {#bilanci}

| Reattore | Via prevalente | ATP per elettrone trasferito |
|---|---|---|
| R-1, ossigeno | respirazione aerobica | alto |
| R-2, nitrato | respirazione con nitrato | medio |
| R-3, solfato | respirazione con solfato | basso |
| vasca di equalizzazione | fermentazione | molto basso |

L'ultima riga descrive ciò che avviene prima del trattamento vero e proprio: nella vasca di raccolta, priva di accettori, i reflui fermentano e producono acidi organici, che i reattori successivi utilizzano come donatori.

| Grandezza nella vasca | Valore |
|---|---|
| acidi organici prodotti | 1,8 grammi per litro |
| pH risultante | 5,2 |
| correzione con base | 0,4 chilogrammi al giorno locale |

La terza riga è il costo della fermentazione spontanea, e il registro lo riporta perché una vasca più piccola ridurrebbe l'acidificazione a scapito della regolarità del carico.

## Le due fasi della glicolisi {#fasi}

| Fase | Reazioni | Bilancio dell'ATP |
|---|---|---|
| preparatoria | dalla fosforilazione del glucosio alla scissione | −2 |
| di resa | dalla gliceraldeide fosfato al piruvato | +4 |

La prima riga descrive un investimento: la cellula spende ATP per rendere la molecola instabile e scindibile, e lo recupera con interesse nella fase successiva.

| Reazione chiave | Funzione |
|---|---|
| fosforilazione del glucosio | lo trattiene nella cellula e lo attiva |
| seconda fosforilazione | rende la molecola simmetrica e scindibile |
| scissione in due triosi | da qui ogni reazione avviene due volte |
| ossidazione della gliceraldeide fosfato | produce NADH e un legame ad alta energia |
| due trasferimenti di fosfato | producono i quattro ATP |

La terza riga è il punto in cui il bilancio raddoppia, e dimenticarlo è l'errore di calcolo più comune nei bilanci scritti a mano.

| Grandezza | Valore |
|---|---|
| reazioni della via | 10 |
| enzimi coinvolti | 10 |
| intermedi fosforilati | 8 su 9 |

L'ultima riga ha una ragione funzionale: i composti fosforilati sono carichi e non attraversano la membrana, quindi la via trattiene i propri intermedi nella cellula senza bisogno di trasportatori.

## Il ciclo dell'acido citrico {#ciclo}

| Passaggio | Prodotti per giro |
|---|---|
| ingresso dell'acetil-CoA | due atomi di carbonio |
| quattro ossidazioni | 3 NADH e 1 FADH₂ |
| una fosforilazione a livello di substrato | 1 ATP |
| due decarbossilazioni | 2 anidride carbonica |

L'ultima riga chiude il bilancio del carbonio: i due atomi entrati come acetile escono come anidride carbonica, quindi il ciclo completa l'ossidazione del glucosio cominciata nella glicolisi.

| Grandezza per glucosio | Valore |
|---|---|
| giri del ciclo | 2 |
| NADH prodotti nel ciclo | 6 |
| FADH₂ prodotti | 2 |
| ATP prodotti direttamente | 2 |
| anidride carbonica prodotta | 4 nel ciclo, 2 nell'ossidazione del piruvato |

L'ultima riga porta il totale di sei molecole di anidride carbonica, pari ai sei atomi di carbonio del glucosio, e il registro delle rese usa questo controllo per verificare ogni bilancio scritto a mano.

## Perché la via è universale {#universale}

| Osservazione | Contenuto |
|---|---|
| la glicolisi è presente in tutti i domini | sì |
| gli enzimi sono omologhi fra i domini | in gran parte |
| la via non richiede membrane né organelli | corretto |
| funziona senza accettori esterni | corretto |

Le ultime due righe spiegano l'universalità: una via che si svolge nel citoplasma e si chiude su se stessa può funzionare in qualunque ambiente, e per questo viene attribuita al repertorio dell'ultimo antenato comune.

| Via alternativa | Diffusione |
|---|---|
| via dei pentoso fosfati | universale, con funzione biosintetica |
| via di Entner e Doudoroff | diffusa fra i batteri |
| via di Embden, Meyerhof e Parnas | la glicolisi classica, universale |

La seconda riga produce un ATP netto invece di due, e il registro delle rese annota che gli organismi che la usano accettano una resa minore in cambio di un numero inferiore di enzimi.

## Il controllo della via {#controllo}

| Punto di regolazione | Segnale |
|---|---|
| fosfofruttochinasi | inibita da ATP abbondante, attivata da ADP |
| piruvato chinasi | inibita da ATP e da alanina |
| ingresso nel ciclo dell'acido citrico | inibito da NADH abbondante |

La prima riga è il punto di regolazione principale: quando la cellula ha ATP in abbondanza la via rallenta, perché proseguire sprecherebbe substrato senza produrre nulla di utile.

| Effetto osservato nei reattori | Contenuto |
|---|---|
| carico elevato di substrato | la via accelera fino al limite degli enzimi |
| accettore scarso | la via rallenta per accumulo di NADH |
| entrambi | fermentazione e acidificazione |

La terza riga descrive la condizione che il registro delle rese chiama sovraccarico, e che nei reattori si riconosce dal calo del pH prima che dai dati di consumo.

## Il bilancio dei reflui {#reflui}

| Grandezza del trattamento | Valore |
|---|---|
| carico organico giornaliero | 14 chilogrammi di sostanza secca |
| domanda chimica di ossigeno corrispondente | 19 chilogrammi |
| ossigeno disponibile per il trattamento | 11 chilogrammi al giorno locale |
| frazione trattata per via aerobica | 58 per cento |

L'ultima riga discende dal rapporto fra la terza e la seconda, e la parte restante passa ai reattori con nitrato e solfato, che la trattano più lentamente.

| Destino del carico | Frazione |
|---|---|
| ossidazione aerobica in R-1 | 58 per cento |
| denitrificazione in R-2 | 27 per cento |
| solfato-riduzione in R-3 | 11 per cento |
| residuo non trattato | 4 per cento |

L'ultima riga è il margine che il programma considera accettabile, e il registro delle rese annota che portarlo a zero richiederebbe un quarto reattore oppure più ossigeno di quanto i fotobioreattori producano.

## Che cosa resta del glucosio {#resta}

| Via | Prodotto finale | Energia residua nel prodotto |
|---|---|---|
| fermentazione lattica | lattato | 1 340 kilojoule per mole |
| fermentazione alcolica | etanolo e anidride carbonica | 1 370 |
| respirazione aerobica | anidride carbonica e acqua | nessuna |

L'ultima riga chiude il bilancio: la respirazione porta il carbonio allo stato più ossidato, quindi nulla resta da estrarre, mentre le fermentazioni lasciano quasi metà dell'energia nei propri prodotti.

| Conseguenza ecologica | Contenuto |
|---|---|
| i prodotti della fermentazione sono substrati per altri | sì |
| la fermentazione alimenta le respirazioni anaerobiche | sì |
| nei reattori la vasca di equalizzazione alimenta R-1, R-2 e R-3 | sì |

L'ultima riga descrive l'impianto di {{colonia}}: gli acidi organici prodotti nella vasca sono i donatori di elettroni dei tre reattori, quindi la fermentazione spontanea è un passaggio utile invece di una perdita.

## Domande {#esercizi}

::: esercizio Il problema del NADH [base]
Perché il NADH prodotto dalla glicolisi va riossidato?
>>> soluzione
Perché la cellula dispone di una quantità limitata di NAD⁺: senza rigenerazione il trasportatore resta tutto in forma ridotta e la glicolisi si arresta.
:::

::: esercizio Rendimento e resa [medio]
Perché la fermentazione ha un rendimento di conservazione simile alla respirazione pur producendo quindici volte meno ATP?
>>> soluzione
Perché il rendimento misura la frazione conservata dell'energia estratta invece di quella contenuta nel glucosio. La fermentazione estrae soltanto 196 kilojoule per mole, lasciando il carbonio in lattato o etanolo, e di quei 196 ne conserva circa la metà.
:::

::: esercizio I protoni del FADH₂ [avanzato]
Perché il FADH₂ fa pompare meno protoni del NADH?
>>> soluzione
Perché cede i propri elettroni a un punto più a valle della catena di trasporto, saltando il primo complesso. Il salto di potenziale che gli elettroni compiono è quindi minore, e minore è l'energia disponibile per pompare protoni: sei invece di dieci per coppia di elettroni, con una differenza di quattro che corrisponde al contributo del complesso saltato.
:::
