---
id: m03
titolo: I limiti della zona abitabile
sottotitolo: Serra umida, serra massima e la posizione di {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: zona abitabile; limite interno; limite esterno; serra umida; serra massima; flusso efficace; tipo spettrale; tempo di permanenza in sequenza principale; acqua liquida
fonti: J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; R. K. Kopparapu et al., Habitable zones around main-sequence stars, The Astrophysical Journal, 2013; Libro della galassia, capitolo «La zona abitabile», sezione I limiti della zona abitabile
c-gr: g/9.81
c-fluxp: 100*flux
---

La seconda base radiometrica, sul versante meridionale, ospita il banco di calcolo dove il programma colloca i limiti della zona abitabile di {{stella}} e delle stelle vicine.

## I quattro limiti {#quattro}

| Limite | Meccanismo | Flusso efficace |
|---|---|---|
| Venere recente | nessun segno di acqua da circa un miliardo di anni | 1,776 |
| serra umida | il vapore raggiunge la stratosfera e l'acqua si perde | 1,107 |
| serra massima | l'anidride carbonica condensa e smette di scaldare | 0,356 |
| Marte primordiale | tracce di acqua liquida nel passato marziano | 0,320 |

Le righe prima e quarta sono limiti empirici, ricavati dalla storia di due pianeti del sistema solare, mentre la seconda e la terza discendono da modelli climatici: il quaderno della zona chiama le prime due il confine ottimistico e le altre due il confine conservativo.

| Confine | Flusso efficace interno | Esterno |
|---|---|---|
| conservativo | 1,107 | 0,356 |
| ottimistico | 1,776 | 0,320 |

La seconda riga è più larga della prima in entrambe le direzioni, e il programma riporta sempre entrambe le coppie perché la differenza misura l'incertezza del concetto invece di un dettaglio.

## La zona di {{stella}} {#zona}

| Limite | Flusso efficace | Distanza |
|---|---|---|
| Venere recente | 1,776 | 2,632 unità astronomiche |
| serra umida | 1,107 | 3,334 |
| serra massima | 0,356 | 5,879 |
| Marte primordiale | 0,320 | 6,200 |

Le distanze discendono dalla relazione $d=\sqrt{L/S_{eff}}$, con la luminosità di {{Lstar|2}} luminosità solari, e il quaderno della zona le riporta con tre cifre perché la luminosità è nota con quella precisione.

| Grandezza | Valore |
|---|---|
| orbita di {{pianeta}} | {{a|3}} unità astronomiche |
| limite interno ottimistico | 2,632 |
| rapporto | 0,889 |
| posizione | dentro il bordo interno |

La quarta riga è il risultato centrale del capitolo: il pianeta sta più vicino alla stella del limite più permissivo, quindi nessuna atmosfera gli consentirebbe oceani stabili alla superficie.

::: figura libro-tempo
{"w":800,"h":285,"items":[{"t":"poly","pts":[[70.0,216.5],[74.0,216.3],[78.0,216.1],[82.0,215.9],[86.0,215.8],[90.0,215.6],[94.0,215.4],[98.0,215.2],[102.0,215.0],[106.0,214.8],[110.0,214.6],[114.0,214.4],[118.0,214.2],[122.0,214.0],[126.0,213.8],[130.0,213.6],[134.0,213.4],[138.0,213.2],[142.0,213.0],[146.0,212.8],[150.0,212.6],[154.0,212.4],[158.0,212.2],[162.0,212.0],[166.0,211.8],[170.0,211.6],[174.0,211.4],[178.0,211.2],[182.0,211.0],[186.0,210.8],[190.0,210.6],[194.0,210.4],[198.0,210.1],[202.0,209.9],[206.0,209.7],[210.0,209.5],[214.0,209.3],[218.0,209.1],[222.0,208.8],[226.0,208.6],[230.0,208.4],[234.0,208.2],[238.0,207.9],[242.0,207.7],[246.0,207.5],[250.0,207.2],[254.0,207.0],[258.0,206.8],[262.0,206.5],[266.0,206.3],[270.0,206.1],[274.0,205.8],[278.0,205.6],[282.0,205.4],[286.0,205.1],[290.0,204.9],[294.0,204.6],[298.0,204.4],[302.0,204.1],[306.0,203.9],[310.0,203.6],[314.0,203.4],[318.0,203.1],[322.0,202.9],[326.0,202.6],[330.0,202.4],[334.0,202.1],[338.0,201.8],[342.0,201.6],[346.0,201.3],[350.0,201.1],[354.0,200.8],[358.0,200.5],[362.0,200.3],[366.0,200.0],[370.0,199.7],[374.0,199.4],[378.0,199.2],[382.0,198.9],[386.0,198.6],[390.0,198.3],[394.0,198.0],[398.0,197.7],[402.0,197.5],[406.0,197.2],[410.0,196.9],[414.0,196.6],[418.0,196.3],[422.0,196.0],[426.0,195.7],[430.0,195.4],[434.0,195.1],[438.0,194.8],[442.0,194.5],[446.0,194.2],[450.0,193.9],[454.0,193.5],[458.0,193.2],[462.0,192.9],[466.0,192.6],[470.0,192.3],[474.0,192.0],[478.0,191.6],[482.0,191.3],[486.0,191.0],[490.0,190.6],[494.0,190.3],[498.0,190.0],[502.0,189.6],[506.0,189.3],[510.0,188.9],[514.0,188.6],[518.0,188.2],[522.0,187.9],[526.0,187.5],[530.0,187.2],[534.0,186.8],[538.0,186.5],[542.0,186.1],[546.0,185.7],[550.0,185.4],[550.0,78.8],[546.0,79.4],[542.0,80.1],[538.0,80.7],[534.0,81.3],[530.0,81.9],[526.0,82.5],[522.0,83.2],[518.0,83.8],[514.0,84.4],[510.0,85.0],[506.0,85.5],[502.0,86.1],[498.0,86.7],[494.0,87.3],[490.0,87.9],[486.0,88.4],[482.0,89.0],[478.0,89.6],[474.0,90.1],[470.0,90.7],[466.0,91.2],[462.0,91.8],[458.0,92.3],[454.0,92.9],[450.0,93.4],[446.0,93.9],[442.0,94.5],[438.0,95.0],[434.0,95.5],[430.0,96.0],[426.0,96.5],[422.0,97.1],[418.0,97.6],[414.0,98.1],[410.0,98.6],[406.0,99.1],[402.0,99.6],[398.0,100.1],[394.0,100.6],[390.0,101.0],[386.0,101.5],[382.0,102.0],[378.0,102.5],[374.0,103.0],[370.0,103.4],[366.0,103.9],[362.0,104.4],[358.0,104.8],[354.0,105.3],[350.0,105.8],[346.0,106.2],[342.0,106.7],[338.0,107.1],[334.0,107.6],[330.0,108.0],[326.0,108.4],[322.0,108.9],[318.0,109.3],[314.0,109.8],[310.0,110.2],[306.0,110.6],[302.0,111.0],[298.0,111.5],[294.0,111.9],[290.0,112.3],[286.0,112.7],[282.0,113.1],[278.0,113.6],[274.0,114.0],[270.0,114.4],[266.0,114.8],[262.0,115.2],[258.0,115.6],[254.0,116.0],[250.0,116.4],[246.0,116.8],[242.0,117.2],[238.0,117.6],[234.0,117.9],[230.0,118.3],[226.0,118.7],[222.0,119.1],[218.0,119.5],[214.0,119.9],[210.0,120.2],[206.0,120.6],[202.0,121.0],[198.0,121.3],[194.0,121.7],[190.0,122.1],[186.0,122.4],[182.0,122.8],[178.0,123.2],[174.0,123.5],[170.0,123.9],[166.0,124.2],[162.0,124.6],[158.0,124.9],[154.0,125.3],[150.0,125.6],[146.0,126.0],[142.0,126.3],[138.0,126.7],[134.0,127.0],[130.0,127.4],[126.0,127.7],[122.0,128.0],[118.0,128.4],[114.0,128.7],[110.0,129.0],[106.0,129.4],[102.0,129.7],[98.0,130.0],[94.0,130.3],[90.0,130.7],[86.0,131.0],[82.0,131.3],[78.0,131.6],[74.0,131.9],[70.0,132.3]],"c":"muted","w":1,"close":true,"fill":true},{"t":"axes","o":[70,250],"x":[700,"età del Sole, miliardi di anni"],"y":[215,"distanza, UA"],"sx":80,"sy":140,"xt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"]],"yt":[[0.0,"0,6"],[0.4,"1,0"],[0.8,"1,4"],[1.2,"1,8"]]},{"t":"line","p":[70,232.8,550,232.8],"c":"force","w":1.6},{"t":"text","p":[558,236.8],"s":"Venere","c":"force","size":11,"a":"start"},{"t":"line","p":[70,194.0,550,194.0],"c":"force","w":1.6},{"t":"text","p":[558,198.0],"s":"Terra","c":"force","size":11,"a":"start"},{"t":"line","p":[70,120.6,550,120.6],"c":"force","w":1.6},{"t":"text","p":[558,124.6],"s":"Marte","c":"force","size":11,"a":"start"},{"t":"line","p":[435.6,250.0,435.6,54.0],"c":"ax","w":1,"dash":true},{"t":"text","p":[435.6,50.0],"s":"oggi","c":"ax","size":10},{"t":"text","p":[150.0,166.0],"s":"zona abitabile","c":"ax","size":11}]}
---
Bordi della zona abitabile del Sole nel tempo, calcolati con la luminosità di Gough e con i flussi efficaci conservativi $1{,}01$ e $0{,}34$, e orbite di Venere, della Terra e di Marte. La zona abitabile si allontana dal Sole; la Terra è vicina al bordo interno e, con questi limiti conservativi, lo attraverserà fra circa centocinquanta milioni di anni.
:::

::: figura libro-flusso
{"w":760,"h":285,"items":[{"t":"poly","pts":[[152.5,50],[489.1,50],[489.1,250],[152.5,250]],"close":true,"c":"muted","w":1.2,"dash":true},{"t":"rect","p":[231.7,50,234.3,200],"c":"muted","r":0},{"t":"axes","o":[70,250],"x":[660,"distanza dal Sole, UA"],"y":[215,"flusso, in unità terrestri"],"sx":330,"sy":50,"xt":[[0.0,"0,5"],[0.5,"1,0"],[1.0,"1,5"],[1.5,"2,0"]],"yt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"]]},{"t":"plot","o":[70,250],"sx":330,"sy":50,"pts":[[0.0,4.0],[0.01,3.8446751],[0.02,3.6982249],[0.03,3.5599858],[0.04,3.4293553],[0.05,3.3057851],[0.06,3.1887755],[0.07,3.0778701],[0.08,2.9726516],[0.09,2.8727377],[0.1,2.7777778],[0.11,2.6874496],[0.12,2.6014568],[0.13,2.5195263],[0.14,2.4414062],[0.15,2.3668639],[0.16,2.2956841],[0.17,2.2276676],[0.18,2.1626298],[0.19,2.1003991],[0.2,2.0408163],[0.21,1.9837334],[0.22,1.9290123],[0.23,1.8765247],[0.24,1.8261505],[0.25,1.7777778],[0.26,1.7313019],[0.27,1.6866251],[0.28,1.6436555],[0.29,1.6023073],[0.3,1.5625],[0.31,1.5241579],[0.32,1.48721],[0.33,1.4515895],[0.34,1.4172336],[0.35,1.384083],[0.36,1.3520822],[0.37,1.3211785],[0.38,1.2913223],[0.39,1.2624669],[0.4,1.2345679],[0.41,1.2075836],[0.42,1.1814745],[0.43,1.156203],[0.44,1.1317338],[0.45,1.1080332],[0.46,1.0850694],[0.47,1.0628122],[0.48,1.0412328],[0.49,1.0203041],[0.5,1.0],[0.51,0.980296],[0.52,0.9611688],[0.53,0.9425959],[0.54,0.9245562],[0.55,0.9070295],[0.56,0.8899964],[0.57,0.8734387],[0.58,0.8573388],[0.59,0.84168],[0.6,0.8264463],[0.61,0.8116224],[0.62,0.7971939],[0.63,0.7831467],[0.64,0.7694675],[0.65,0.7561437],[0.66,0.7431629],[0.67,0.7305136],[0.68,0.7181844],[0.69,0.7061648],[0.7,0.6944444],[0.71,0.6830135],[0.72,0.6718624],[0.73,0.6609822],[0.74,0.6503642],[0.75,0.64],[0.76,0.6298816],[0.77,0.6200012],[0.78,0.6103516],[0.79,0.6009254],[0.8,0.591716],[0.81,0.5827166],[0.82,0.573921],[0.83,0.5653231],[0.84,0.5569169],[0.85,0.5486968],[0.86,0.5406574],[0.87,0.5327934],[0.88,0.5250998],[0.89,0.5175716],[0.9,0.5102041],[0.91,0.5029928],[0.92,0.4959333],[0.93,0.4890215],[0.94,0.4822531],[0.95,0.4756243],[0.96,0.4691312],[0.97,0.4627701],[0.98,0.4565376],[0.99,0.4504302],[1.0,0.4444444],[1.01,0.4385773],[1.02,0.4328255],[1.03,0.4271861],[1.04,0.4216563],[1.05,0.4162331],[1.06,0.4109139],[1.07,0.405696],[1.08,0.4005768],[1.09,0.395554],[1.1,0.390625],[1.11,0.3857876],[1.12,0.3810395],[1.13,0.3763785],[1.14,0.3718025],[1.15,0.3673095],[1.16,0.3628974],[1.17,0.3585643],[1.18,0.3543084],[1.19,0.3501278],[1.2,0.3460208],[1.21,0.3419856],[1.22,0.3380206],[1.23,0.3341241],[1.24,0.3302946],[1.25,0.3265306],[1.26,0.3228306],[1.27,0.3191931],[1.28,0.3156167],[1.29,0.3121001],[1.3,0.308642],[1.31,0.305241],[1.32,0.3018959],[1.33,0.2986055],[1.34,0.2953686],[1.35,0.2921841],[1.36,0.2890508],[1.37,0.2859676],[1.38,0.2829335],[1.39,0.2799474],[1.4,0.2770083],[1.41,0.2741153],[1.42,0.2712674],[1.43,0.2684636],[1.44,0.2657031],[1.45,0.2629849],[1.46,0.2603082],[1.47,0.2576722],[1.48,0.255076],[1.49,0.2525189],[1.5,0.25]],"c":"force2","w":2.6},{"t":"circle","p":[143.6,154.3,5],"c":"force"},{"t":"text","p":[151.6,142.3],"s":"Venere","c":"force","size":11,"a":"start"},{"t":"circle","p":[235.0,200.0,5],"c":"force"},{"t":"text","p":[243.0,188.0],"s":"Terra","c":"force","size":11,"a":"start"},{"t":"circle","p":[407.9,228.5,5],"c":"force"},{"t":"text","p":[415.9,216.5],"s":"Marte","c":"force","size":11,"a":"start"},{"t":"text","p":[348.8,62.5],"s":"zona conservativa","c":"ax","size":10},{"t":"text","p":[348.8,77.5],"s":"0,99-1,70 UA","c":"ax","size":10},{"t":"text","p":[499.0,100.0],"s":"zona ottimistica","c":"muted","size":10,"a":"start"},{"t":"text","p":[499.0,115.0],"s":"0,75-1,77 UA","c":"muted","size":10,"a":"start"}]}
---
Flusso ricevuto in funzione della distanza dal Sole, in unità del flusso terrestre, con Venere, la Terra e Marte. La fascia scura indica la zona abitabile conservativa calcolata nel 2013 da Ravi Kopparapu e collaboratori, fra $0{,}99$ e $1{,}70$ UA; quella chiara la zona ottimistica, fra $0{,}75$ e $1{,}77$ UA.
:::

## La larghezza della zona {#larghezza}

| Confine | Estremo interno | Estremo esterno | Larghezza |
|---|---|---|---|
| conservativo | 3,334 unità astronomiche | 5,879 | 2,545 |
| ottimistico | 2,632 | 6,200 | 3,568 |

Le due righe mostrano una fascia larga in distanza, perché la luminosità elevata di {{stella}} la dilata di un fattore pari alla radice della luminosità, cioè 3,51 rispetto a quella solare.

| Stella | Luminosità | Zona conservativa |
|---|---|---|
| {{stella}}, classe A | {{Lstar|2}} | da 3,334 a 5,879 unità astronomiche |
| una stella come il Sole | 1,00 | da 0,950 a 1,676 |
| una nana arancione | 0,20 | da 0,425 a 0,750 |
| una nana rossa | 0,01 | da 0,095 a 0,168 |

Le quattro righe coprono due ordini di grandezza in luminosità e uno e mezzo in distanza, e il quaderno della zona annota che la fascia si sposta come la radice della luminosità invece che linearmente.

## Il tempo disponibile {#tempo}

| Grandezza | {{stella}} | Il Sole |
|---|---|---|
| massa | 1,88 masse solari | 1,00 |
| luminosità | {{Lstar|2}} | 1,00 |
| permanenza in sequenza principale | circa 1,53 miliardi di anni | circa 10 |
| rapporto | 0,153 | 1 |

La terza riga discende dal rapporto fra massa e luminosità, perché una stella consuma il proprio combustibile tanto più in fretta quanto più brilla, e il quaderno della zona la considera il dato astrobiologico più importante di questo sistema.

| Confronto con la storia terrestre | Tempo |
|---|---|
| prime tracce di vita sulla Terra | circa 3,5 miliardi di anni fa |
| comparsa dell'ossigeno atmosferico | circa 2,4 |
| cellule complesse | circa 1,8 |
| permanenza totale di {{stella}} in sequenza principale | 1,53 |

L'ultima riga è inferiore a tutte le precedenti, e la conseguenza è che attorno a una stella di classe A una biosfera come quella terrestre non avrebbe il tempo di svilupparsi, anche con un pianeta nella posizione giusta.

## I limiti del concetto {#limiti}

| Limite del concetto | Contenuto |
|---|---|
| vale per un pianeta roccioso con atmosfera di anidride carbonica, acqua e azoto | altre composizioni danno altri limiti |
| riguarda l'acqua liquida alla superficie | gli oceani sotto il ghiaccio ne restano fuori |
| indica la possibilità | nessuna conclusione sulla presenza di acqua |
| dipende da modelli climatici | i limiti cambiano con i modelli |

La seconda riga esclude dalla zona abitabile i corpi su cui il programma considera più probabile trovare acqua liquida nel sistema solare, e il capitolo lo segnala come il fraintendimento più frequente.

| Corpo | Dentro la zona abitabile | Acqua liquida |
|---|---|---|
| Venere | al bordo interno | nessuna in superficie |
| Terra | sì | sì |
| Marte | al bordo esterno | nessuna stabile in superficie |
| Europa | no, molto fuori | oceano sotto il ghiaccio |
| Encelado | no, molto fuori | oceano sotto il ghiaccio |
| {{pianeta}} | no, dentro il bordo interno | soltanto nei contenitori della colonia |

Le ultime tre righe mostrano che la corrispondenza fra zona abitabile e acqua liquida si rompe in entrambe le direzioni, e Thalberg annota nel quaderno della zona che questo rende il concetto uno strumento di selezione invece di un criterio di presenza.

## Il flusso efficace {#efficace}

| Grandezza | Definizione |
|---|---|
| flusso efficace | flusso in unità terrestri al limite considerato |
| perché serve | consente di trasferire i limiti da una stella all'altra |
| dipendenza dal tipo spettrale | debole, attraverso lo spettro assorbito |
| uso | $d=\sqrt{L/S_{eff}}$ |

La terza riga è una correzione che i modelli più recenti includono, perché una stella fredda emette nell'infrarosso vicino, dove il ghiaccio e il vapore assorbono più che nel visibile.

| Tipo spettrale | Correzione del limite interno | Direzione |
|---|---|---|
| stella bianca di classe A | il limite si allontana leggermente | albedo del ghiaccio più alto nel visibile |
| stella come il Sole | riferimento | non applicabile |
| nana rossa | il limite si avvicina leggermente | assorbimento nell'infrarosso vicino |

Il quaderno della zona applica le correzioni senza discuterle in dettaglio, e annota che per {{stella}} valgono meno del tre per cento sulla distanza, quindi non cambiano la conclusione su {{pianeta}}.

## Che cosa cambierebbe la risposta {#cambierebbe}

| Condizione | Effetto sulla posizione del pianeta |
|---|---|
| albedo portato da 0,24 a 0,70, con nubi dense | temperatura di equilibrio a meno 21 gradi |
| orbita più esterna di un fattore 1,13 | il pianeta entrerebbe nel confine ottimistico |
| luminosità minore del venti per cento | lo stesso effetto |
| pressione atmosferica maggiore | peggiorerebbe la condizione, aumentando la serra |

La prima riga descrive l'unico intervento concepibile su un pianeta già collocato, e il quaderno della zona annota che un albedo di 0,70 richiede una copertura nuvolosa permanente, quindi un'atmosfera che {{pianeta}} non ha.

| Albedo | Temperatura di equilibrio | In gradi |
|---|---|---|
| 0,24 | 318,2 kelvin | 45,0 |
| 0,40 | 299,9 | 26,7 |
| 0,55 | 279,1 | 5,9 |
| 0,70 | 252,2 | meno 21,0 |

Le quattro righe mostrano che l'albedo può da solo portare il pianeta dall'una all'altra parte dell'intervallo dell'acqua liquida, e questo è il motivo per cui i modelli di zona abitabile lo trattano come la grandezza più incerta.

## La zona che si sposta {#sposta}

| Grandezza | Contenuto |
|---|---|
| luminosità di una stella in sequenza principale | cresce lentamente con il tempo |
| conseguenza sulla zona abitabile | si sposta verso l'esterno |
| zona continuamente abitabile | la parte che resta dentro per tutta la durata |
| larghezza relativa | sempre minore della zona istantanea |

La terza riga è il concetto che interessa all'astrobiologia, perché un pianeta deve restare dentro la zona abbastanza a lungo perché una biosfera si sviluppi.

| Fase di {{stella}} | Luminosità | Limite interno conservativo |
|---|---|---|
| inizio della sequenza principale | 10,1 luminosità solari | 3,02 unità astronomiche |
| oggi | {{Lstar|2}} | 3,33 |
| fine della sequenza principale | circa 18,5 | 4,09 |

L'ultima riga mostra uno spostamento di oltre un'unità astronomica, e la zona continuamente abitabile di {{stella}} si riduce di conseguenza alla fascia compresa fra 4,09 e il limite esterno iniziale.

| Grandezza | Valore |
|---|---|
| zona conservativa istantanea, oggi | da 3,33 a 5,88 unità astronomiche |
| zona continuamente abitabile per l'intera sequenza principale | da 4,09 a 5,33 |
| riduzione della larghezza | dal 2,55 all'1,24, cioè del 51 per cento |

L'ultima riga misura il costo dello spostamento, e il quaderno della zona annota che su una stella di classe A la riduzione si somma alla brevità della sequenza principale.

## Il confronto fra i tipi stellari {#tipi}

| Tipo | Massa | Luminosità | Permanenza | Zona conservativa |
|---|---|---|---|---|
| A5, come {{stella}} | 1,88 masse solari | {{Lstar|2}} | 1,53 miliardi di anni | da 3,33 a 5,88 unità astronomiche |
| G2, come il Sole | 1,00 | 1,00 | 10 | da 0,95 a 1,68 |
| K5 | 0,67 | 0,15 | 45 | da 0,37 a 0,65 |
| M3 | 0,35 | 0,013 | oltre 200 | da 0,11 a 0,19 |

Le quattro righe mostrano un compromesso: le stelle luminose offrono zone larghe e tempo breve, quelle fioche offrono tempo lunghissimo e zone strettissime, molto vicine alla stella.

| Conseguenza per le nane rosse | Contenuto |
|---|---|
| zona vicina alla stella | rotazione sincrona probabile |
| brillamenti frequenti | atmosfere a rischio |
| tempo disponibile | enorme |

L'ultima riga è il motivo per cui le nane rosse restano il bersaglio principale della ricerca di pianeti abitabili, e il capitolo successivo del libro vi è dedicato.

## Che cosa resta valido altrove {#altrove}

| Elemento | Dipende dalla stella |
|---|---|
| legge dell'inverso del quadrato | no |
| formula della temperatura di equilibrio | no |
| meccanismo della serra umida | no |
| meccanismo della serra massima | no |
| valore dei flussi efficaci | debolmente, attraverso lo spettro |
| posizione in unità astronomiche | sì, come radice della luminosità |

Le prime quattro righe sono il nucleo trasferibile del capitolo, e il quaderno della zona le riporta come le proprietà che valgono attorno a qualunque stella.

| Grandezza | Espressione |
|---|---|
| flusso | $S/S_\oplus=L/d^2$ |
| temperatura di equilibrio | $T_{eq}=[(1-A)S/(4\sigma)]^{1/4}$ |
| distanza di un limite | $d=\sqrt{L/S_{eff}}$ |
| temperatura superficiale a uno strato | $T_s=T_{eq}[2/(2-\varepsilon)]^{1/4}$ |

Le quattro righe insieme bastano a collocare la zona abitabile di una stella qualunque e a stimare la temperatura di un pianeta che vi orbiti, e il programma le usa per ogni voce nuova dell'archivio del settore.

## Le stelle vicine {#vicine}

| Stella del settore | Luminosità | Zona conservativa | Pianeti noti |
|---|---|---|---|
| prima vicina, classe G8 | 0,61 | da 0,74 a 1,31 unità astronomiche | 4 |
| seconda, classe K2 | 0,29 | da 0,51 a 0,90 | 6 |
| terza, classe M1 | 0,035 | da 0,18 a 0,31 | 3 |
| quarta, classe F5 | 3,63 | da 1,81 a 3,19 | 5 |

Le quattro righe compongono la parte del catalogo che il programma aggiorna con le proprie misure, e il quaderno della zona annota che due dei diciotto pianeti schedati cadono dentro la rispettiva zona conservativa.

| Esito del censimento | Numero |
|---|---|
| pianeti schedati nelle stelle vicine | 18 |
| dentro la zona conservativa | 2 |
| dentro quella ottimistica | 5 |
| dentro il bordo interno, come {{pianeta}} | 7 |
| oltre il bordo esterno | 6 |

Le ultime due righe comprendono insieme i due terzi del campione, e il programma le riporta come promemoria che la posizione favorevole resta l'eccezione.

## Domande {#esercizi}

::: esercizio La posizione del pianeta [base]
Dove si colloca {{pianeta}} rispetto alla zona abitabile di {{stella}}?
>>> soluzione
Dentro il bordo interno: l'orbita sta a {{a|3}} unità astronomiche contro le 2,632 del limite di Venere recente, cioè allo 0,889 di quella distanza.
:::

::: esercizio La radice della luminosità [medio]
Perché la zona abitabile si sposta come la radice della luminosità?
>>> soluzione
Perché il flusso cade con il quadrato della distanza: imponendo $L/d^2=S_{eff}$ si ricava $d=\sqrt{L/S_{eff}}$. Una stella dodici volte più luminosa del Sole ha quindi la zona a 3,51 volte la distanza invece che a dodici.
:::

::: esercizio Il tempo e la posizione [avanzato]
Perché una stella di classe A rende improbabile una biosfera anche con un pianeta nella posizione giusta?
>>> soluzione
Perché il tempo disponibile è più corto della storia che conosciamo. La permanenza in sequenza principale scala come il rapporto fra massa e luminosità, e per 1,88 masse solari con {{Lstar|2}} luminosità dà circa 1,53 miliardi di anni. Sulla Terra le prime tracce di vita risalgono a circa 3,5 miliardi di anni fa e le cellule complesse a 1,8, quindi l'intera esistenza di {{stella}} come stella di sequenza principale è più breve dell'intervallo che sulla Terra ha preceduto le cellule complesse. La zona abitabile inoltre si sposta verso l'esterno mentre la stella brilla sempre di più, quindi un pianeta vi resta dentro per una frazione ancora minore di quel tempo.
:::
