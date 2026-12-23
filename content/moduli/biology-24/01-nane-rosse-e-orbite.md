---
id: m01
titolo: Le nane rosse e le orbite dei loro pianeti
sottotitolo: Dal tipo spettrale alla zona abitabile e ai periodi di pochi giorni
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: nana rossa; tipo spettrale; massa stellare; luminosità; convezione completa; terza legge di Keplero; periodo orbitale; zona abitabile; tempo di permanenza in sequenza principale
fonti: I. Ribas et al., The habitability of Proxima Centauri b, Astronomy and Astrophysics, 2016; M. Gillon et al., Seven temperate terrestrial planets around the nearby ultracool dwarf star TRAPPIST-1, Nature, 2017; Libro della galassia, capitolo «Abitabilità attorno alle nane rosse», sezione Che cosa sono le nane rosse
c-gr: g/9.81
c-dayh: dayH
c-albp: 100*albedo
---

{{colonia}} tiene sotto osservazione ventinove nane rosse del settore, e il registro delle nane apre con le grandezze che questo modulo definisce.

## Che cosa sono le nane rosse {#nane}

| Grandezza | Intervallo |
|---|---|
| tipo spettrale | M, serie principale |
| massa | da 0,08 a 0,6 masse solari |
| temperatura superficiale | da 2 300 a 3 900 kelvin |
| luminosità | da un decimillesimo a qualche centesimo di quella solare |
| frazione delle stelle vicine | circa tre su quattro |

L'ultima riga è il motivo per cui il capitolo esiste, e il registro delle nane annota che nessuna nana rossa è visibile a occhio nudo nonostante siano la maggioranza assoluta delle stelle.

| Limite inferiore della massa | Conseguenza |
|---|---|
| sotto 0,08 masse solari | la fusione dell'idrogeno non si accende stabilmente |
| l'oggetto è una nana bruna | non una stella di sequenza principale |
| sopra 0,08 | fusione stabile, nana rossa |

La prima riga fissa il confine con le nane brune, e il programma lo usa come criterio di inclusione nel proprio censimento.

## Le due stelle di riferimento {#riferimento}

| Grandezza | Proxima Centauri | TRAPPIST-1 |
|---|---|---|
| massa | 0,12 masse solari | 0,090 |
| raggio | 0,14 raggi solari | 0,119 |
| temperatura superficiale | circa 3 000 kelvin | 2 566 |
| luminosità | 0,0016 luminosità solari | 0,00055 |
| distanza da noi | 4,2 anni luce | circa 40 |

La seconda riga mostra che TRAPPIST-1 ha un raggio poco maggiore di quello di Giove, e il registro delle nane la cita come esempio di stella al limite inferiore della massa stellare.

| Pianeti noti | Numero | Nella zona abitabile |
|---|---|---|
| Proxima Centauri | almeno 3 | 1, di massa simile alla terrestre |
| TRAPPIST-1 | 7 | 3 |

La seconda riga è il sistema che il programma osserva più spesso, perché sette pianeti di dimensioni terrestri attorno a una stella piccola producono transiti frequenti e profondi.

::: figura libro-keplero
{"w":760,"h":290,"items":[{"t":"axes","o":[80,255],"x":[660,"semiasse maggiore, UA"],"y":[230,"periodo, giorni"],"sx":210,"sy":75,"xt":[[0.1,"0,01"],[1.1,"0,1"],[2.1,"1"]],"yt":[[0,"1"],[1,"10"],[2,"100"],[3,"1000"]]},{"t":"plot","o":[80,255],"sx":210,"sy":75,"pts":[[0.0,-0.5874098],[0.02,-0.5574098],[0.04,-0.5274098],[0.06,-0.4974098],[0.08,-0.4674098],[0.1,-0.4374098],[0.12,-0.4074098],[0.14,-0.3774098],[0.16,-0.3474098],[0.18,-0.3174098],[0.2,-0.2874098],[0.22,-0.2574098],[0.24,-0.2274098],[0.26,-0.1974098],[0.28,-0.1674098],[0.3,-0.1374098],[0.32,-0.1074098],[0.34,-0.0774098],[0.36,-0.0474098],[0.38,-0.0174098],[0.4,0.0125902],[0.42,0.0425902],[0.44,0.0725902],[0.46,0.1025902],[0.48,0.1325902],[0.5,0.1625902],[0.52,0.1925902],[0.54,0.2225902],[0.56,0.2525902],[0.58,0.2825902],[0.6,0.3125902],[0.62,0.3425902],[0.64,0.3725902],[0.66,0.4025902],[0.68,0.4325902],[0.7,0.4625902],[0.72,0.4925902],[0.74,0.5225902],[0.76,0.5525902],[0.78,0.5825902],[0.8,0.6125902],[0.82,0.6425902],[0.84,0.6725902],[0.86,0.7025902],[0.88,0.7325902],[0.9,0.7625902],[0.92,0.7925902],[0.94,0.8225902],[0.96,0.8525902],[0.98,0.8825902],[1.0,0.9125902],[1.02,0.9425902],[1.04,0.9725902],[1.06,1.0025902],[1.08,1.0325902],[1.1,1.0625902],[1.12,1.0925902],[1.14,1.1225902],[1.16,1.1525902],[1.18,1.1825902],[1.2,1.2125902],[1.22,1.2425902],[1.24,1.2725902],[1.26,1.3025902],[1.28,1.3325902],[1.3,1.3625902],[1.32,1.3925902],[1.34,1.4225902],[1.36,1.4525902],[1.38,1.4825902],[1.4,1.5125902],[1.42,1.5425902],[1.44,1.5725902],[1.46,1.6025902],[1.48,1.6325902],[1.5,1.6625902],[1.52,1.6925902],[1.54,1.7225902],[1.56,1.7525902],[1.58,1.7825902],[1.6,1.8125902],[1.62,1.8425902],[1.64,1.8725902],[1.66,1.9025902],[1.68,1.9325902],[1.7,1.9625902],[1.72,1.9925902],[1.74,2.0225902],[1.76,2.0525902],[1.78,2.0825902],[1.8,2.1125902],[1.82,2.1425902],[1.84,2.1725902],[1.86,2.2025902],[1.88,2.2325902],[1.9,2.2625902],[1.92,2.2925902],[1.94,2.3225902],[1.96,2.3525902],[1.98,2.3825902],[2.0,2.4125902],[2.02,2.4425902],[2.04,2.4725902],[2.06,2.5025902],[2.08,2.5325902],[2.1,2.5625902],[2.12,2.5925902],[2.14,2.6225902],[2.16,2.6525902],[2.18,2.6825902],[2.2,2.7125902]],"c":"force2","w":1.6,"dash":true},{"t":"plot","o":[80,255],"sx":210,"sy":75,"pts":[[0.0,-0.1270004],[0.02,-0.0970004],[0.04,-0.0670004],[0.06,-0.0370004],[0.08,-0.0070004],[0.1,0.0229996],[0.12,0.0529996],[0.14,0.0829996],[0.16,0.1129996],[0.18,0.1429996],[0.2,0.1729996],[0.22,0.2029996],[0.24,0.2329996],[0.26,0.2629996],[0.28,0.2929996],[0.3,0.3229996],[0.32,0.3529996],[0.34,0.3829996],[0.36,0.4129996],[0.38,0.4429996],[0.4,0.4729996],[0.42,0.5029996],[0.44,0.5329996],[0.46,0.5629996],[0.48,0.5929996],[0.5,0.6229996],[0.52,0.6529996],[0.54,0.6829996],[0.56,0.7129996],[0.58,0.7429996],[0.6,0.7729996],[0.62,0.8029996],[0.64,0.8329996],[0.66,0.8629996],[0.68,0.8929996],[0.7,0.9229996],[0.72,0.9529996],[0.74,0.9829996],[0.76,1.0129996],[0.78,1.0429996],[0.8,1.0729996],[0.82,1.1029996],[0.84,1.1329996],[0.86,1.1629996],[0.88,1.1929996],[0.9,1.2229996],[0.92,1.2529996],[0.94,1.2829996],[0.96,1.3129996],[0.98,1.3429996],[1.0,1.3729996],[1.02,1.4029996],[1.04,1.4329996],[1.06,1.4629996],[1.08,1.4929996],[1.1,1.5229996],[1.12,1.5529996],[1.14,1.5829996],[1.16,1.6129996],[1.18,1.6429996],[1.2,1.6729996],[1.22,1.7029996],[1.24,1.7329996],[1.26,1.7629996],[1.28,1.7929996],[1.3,1.8229996],[1.32,1.8529996],[1.34,1.8829996],[1.36,1.9129996],[1.38,1.9429996],[1.4,1.9729996],[1.42,2.0029996],[1.44,2.0329996],[1.46,2.0629996],[1.48,2.0929996],[1.5,2.1229996],[1.52,2.1529996],[1.54,2.1829996],[1.56,2.2129996],[1.58,2.2429996],[1.6,2.2729996],[1.62,2.3029996],[1.64,2.3329996],[1.66,2.3629996],[1.68,2.3929996],[1.7,2.4229996],[1.72,2.4529996],[1.74,2.4829996],[1.76,2.5129996],[1.78,2.5429996],[1.8,2.5729996],[1.82,2.6029996],[1.84,2.6329996],[1.86,2.6629996],[1.88,2.6929996],[1.9,2.7229996],[1.92,2.7529996],[1.94,2.7829996],[1.96,2.8129996],[1.98,2.8429996],[2.0,2.8729996],[2.02,2.9029996],[2.04,2.9329996],[2.06,2.9629996],[2.08,2.9929996],[2.1,3.0229996]],"c":"force","w":1.6,"dash":true},{"t":"plot","o":[80,255],"sx":210,"sy":75,"pts":[[0.0,-0.064531],[0.02,-0.034531],[0.04,-0.004531],[0.06,0.025469],[0.08,0.055469],[0.1,0.085469],[0.12,0.115469],[0.14,0.145469],[0.16,0.175469],[0.18,0.205469],[0.2,0.235469],[0.22,0.265469],[0.24,0.295469],[0.26,0.325469],[0.28,0.355469],[0.3,0.385469],[0.32,0.415469],[0.34,0.445469],[0.36,0.475469],[0.38,0.505469],[0.4,0.535469],[0.42,0.565469],[0.44,0.595469],[0.46,0.625469],[0.48,0.655469],[0.5,0.685469],[0.52,0.715469],[0.54,0.745469],[0.56,0.775469],[0.58,0.805469],[0.6,0.835469],[0.62,0.865469],[0.64,0.895469],[0.66,0.925469],[0.68,0.955469],[0.7,0.985469],[0.72,1.015469],[0.74,1.045469],[0.76,1.075469],[0.78,1.105469],[0.8,1.135469],[0.82,1.165469],[0.84,1.195469],[0.86,1.225469],[0.88,1.255469],[0.9,1.285469],[0.92,1.315469],[0.94,1.345469],[0.96,1.375469],[0.98,1.405469],[1.0,1.435469],[1.02,1.465469],[1.04,1.495469],[1.06,1.525469],[1.08,1.555469],[1.1,1.585469],[1.12,1.615469],[1.14,1.645469],[1.16,1.675469],[1.18,1.705469],[1.2,1.735469],[1.22,1.765469],[1.24,1.795469],[1.26,1.825469],[1.28,1.855469],[1.3,1.885469],[1.32,1.915469],[1.34,1.945469],[1.36,1.975469],[1.38,2.005469],[1.4,2.035469],[1.42,2.065469],[1.44,2.095469],[1.46,2.125469],[1.48,2.155469],[1.5,2.185469],[1.52,2.215469],[1.54,2.245469],[1.56,2.275469],[1.58,2.305469],[1.6,2.335469],[1.62,2.365469],[1.64,2.395469],[1.66,2.425469],[1.68,2.455469],[1.7,2.485469],[1.72,2.515469],[1.74,2.545469],[1.76,2.575469],[1.78,2.605469],[1.8,2.635469],[1.82,2.665469],[1.84,2.695469],[1.86,2.725469],[1.88,2.755469],[1.9,2.785469],[1.92,2.815469],[1.94,2.845469],[1.96,2.875469],[1.98,2.905469],[2.0,2.935469],[2.02,2.965469],[2.04,2.995469],[2.06,3.025469]],"c":"force3","w":1.6,"dash":true},{"t":"text","p":[548.0,51.6],"s":"1 massa solare","c":"force2","size":10,"a":"start"},{"t":"text","p":[216.5,75.0],"s":"0,12 e 0,09 masse solari","c":"force","size":10,"a":"start"},{"t":"circle","p":[521.0,62.8,5],"c":"force2"},{"t":"text","p":[513.0,56.8],"s":"Terra","c":"force2","size":11,"a":"end"},{"t":"circle","p":[434.4,109.2,5],"c":"force2"},{"t":"text","p":[442.4,125.2],"s":"Mercurio","c":"force2","size":11,"a":"start"},{"t":"circle","p":[245.0,176.3,5],"c":"force"},{"t":"text","p":[253.0,190.3],"s":"Proxima b","c":"force","size":11,"a":"start"},{"t":"circle","p":[114.1,241.6,4],"c":"force3"},{"t":"circle","p":[142.7,226.2,4],"c":"force3"},{"t":"circle","p":[174.0,209.4,4],"c":"force3"},{"t":"circle","p":[198.9,196.1,4],"c":"force3"},{"t":"circle","p":[223.9,182.7,4],"c":"force3"},{"t":"circle","p":[241.8,173.1,4],"c":"force3"},{"t":"circle","p":[267.2,159.5,4],"c":"force3"},{"t":"text","p":[194.6,221.8],"s":"TRAPPIST-1 b-h","c":"force3","size":11,"a":"start"}]}
---
Periodo orbitale in funzione del semiasse maggiore, in scala logaritmica, per stelle di $1$, $0{,}12$ e $0{,}09$ masse solari, con la Terra e Mercurio, Proxima b e i sette pianeti di TRAPPIST-1. Ogni retta ha pendenza $3/2$, come prevede la terza legge di Keplero.
:::

## La convezione completa {#convezione}

| Massa della stella | Struttura interna |
|---|---|
| sotto 0,35 masse solari | completamente convettiva |
| sopra 0,35 | nucleo radiativo e inviluppo convettivo |
| conseguenza per la prima | l'idrogeno viene rimescolato e bruciato quasi tutto |

La terza riga spiega la durata straordinaria di queste stelle, e il registro delle nane riporta che per una stella di un decimo di massa solare i modelli danno migliaia di miliardi di anni sulla sequenza principale.

| Stella | Permanenza in sequenza principale |
|---|---|
| nana rossa di 0,1 masse solari | migliaia di miliardi di anni |
| il Sole | circa 10 miliardi |
| {{stella}}, classe A5 | circa 1,53 miliardi |
| rapporto fra la prima e la terza | oltre 600 |

L'ultima riga è il confronto che il programma considera più istruttivo, perché {{colonia}} osserva da un sistema che durerà una frazione minima della vita delle stelle che studia.

## Le orbite {#orbite}

| Elemento | Contenuto |
|---|---|
| terza legge di Keplero | $P=365{,}25\sqrt{a^3/M}$ giorni, con $a$ in unità astronomiche e $M$ in masse solari |
| zona abitabile di una nana rossa | a pochi centesimi di unità astronomica |
| conseguenza sui periodi | pochi giorni |

La terza riga è la proprietà che rende questi pianeti osservabili, perché un transito ogni pochi giorni si ripete molte volte in una stagione di osservazione.

| Stella | Zona abitabile conservativa | Periodo al bordo interno | Al bordo esterno |
|---|---|---|---|
| Proxima Centauri | da 0,038 a 0,067 unità astronomiche | 7,7 giorni | 18,3 |
| TRAPPIST-1 | da 0,0223 a 0,0393 | 4,1 | 9,5 |
| {{stella}} | da 3,334 a 5,879 | 1 622 | 3 797 |

L'ultima riga differisce dalle prime due di tre ordini di grandezza, e il registro delle nane la riporta per fissare la scala: attorno a {{stella}} un pianeta abitabile impiegherebbe quattro anni terrestri a compiere un'orbita, attorno a TRAPPIST-1 quattro giorni.

## Perché sono i più facili da studiare {#facili}

| Vantaggio osservativo | Causa |
|---|---|
| transiti frequenti | periodo di pochi giorni |
| transiti profondi | la stella è piccola, il pianeta ne oscura una frazione grande |
| oscillazione radiale misurabile | la stella è leggera e il pianeta vicino |
| atmosfere accessibili per spettroscopia | il rapporto fra superficie dell'atmosfera e disco stellare è favorevole |

La seconda riga è il vantaggio decisivo, e il registro delle nane riporta il confronto con un pianeta terrestre attorno a una stella simile al Sole.

| Grandezza | Pianeta terrestre attorno a una stella come il Sole | Attorno a TRAPPIST-1 |
|---|---|---|
| profondità del transito | 0,0084 per cento | 0,59 |
| rapporto | 1 | 71 |
| transiti in un anno terrestre | 1 | 60 |

Le tre righe insieme mostrano un vantaggio di oltre cinquecento nel rapporto fra segnale e rumore accumulato in una stagione, e Mazzaferro annota nel registro che questa è la ragione per cui ogni telescopio del settore punta nane rosse.

## Il censimento del programma {#censimento}

| Classe spettrale | Stelle censite entro quaranta anni luce | Pianeti noti |
|---|---|---|
| M0 e M1 | 6 | 9 |
| da M2 a M4 | 14 | 21 |
| da M5 a M8 | 9 | 14 |
| complessivo | 29 | 44 |

La terza riga comprende le stelle più fredde e piccole, e il registro delle nane annota che sono anche quelle con i pianeti più facili da rilevare e le atmosfere meno probabili.

| Grandezza | Valore |
|---|---|
| pianeti dentro la zona abitabile conservativa | 7 |
| pianeti dentro quella ottimistica | 12 |
| pianeti con atmosfera rilevata | 2 |
| pianeti con atmosfera esclusa dalle osservazioni | 9 |

Le ultime due righe sono il risultato che il programma considera più significativo, perché su undici pianeti con misura disponibile soltanto due hanno conservato un'atmosfera.

## La luce delle nane rosse {#luce}

| Stella | Temperatura efficace | Massimo di emissione |
|---|---|---|
| TRAPPIST-1 | 2 566 kelvin | 1 129 nanometri |
| Proxima Centauri | circa 3 000 | 966 |
| il Sole | 5 772 | 502 |
| {{stella}} | {{teff|0}} | 358 |

Le prime due righe cadono nell'infrarosso vicino, oltre il limite della fotosintesi ossigenica terrestre, e il registro delle nane rimanda al capitolo sulla fotosintesi per le conseguenze biologiche.

| Banda | Frazione dell'emissione di TRAPPIST-1 | Del Sole |
|---|---|---|
| visibile, da 400 a 700 nanometri | 0,06 | 0,37 |
| infrarosso vicino, da 700 a 2 500 | 0,78 | 0,52 |
| ultravioletto, sotto 400 | sotto 0,001 in quiescenza | 0,08 |

L'ultima riga vale soltanto in quiescenza, e il modulo sull'attività stellare mostra che durante un brillamento la stessa frazione cresce di ordini di grandezza.

## Perché l'osservatorio sta qui {#osservatorio}

| Caratteristica di {{pianeta}} | Vantaggio per l'osservazione |
|---|---|
| nessuna atmosfera | nessun assorbimento né turbolenza, dall'ultravioletto all'infrarosso |
| giorno di {{dayh|2}} ore | ogni bersaglio torna visibile più volte in pochi giorni |
| albedo {{albp|2}} per cento | poca luce diffusa dal suolo verso i telescopi |
| nessuna nube | nessuna interruzione delle serie |

La prima riga è il vantaggio decisivo, perché l'ultravioletto estremo e i raggi X che interessano il programma non attraverserebbero alcuna atmosfera.

| Banda osservabile | Da {{pianeta}} | Dalla superficie terrestre |
|---|---|---|
| raggi X | sì | no |
| ultravioletto estremo | sì | no |
| ultravioletto vicino | sì | in parte |
| visibile | sì | sì |
| infrarosso | sì | a finestre |

Le prime due righe sono le bande in cui si misura l'attività stellare, e il registro delle nane annota che la loro accessibilità è il motivo per cui il programma ha scelto un pianeta senz'aria invece di uno abitabile.

## Le nane rosse del censimento {#elenco}

| Classe | Massa media | Luminosità media | Zona conservativa media |
|---|---|---|---|
| M0 e M1 | 0,52 masse solari | 0,047 luminosità solari | da 0,206 a 0,363 unità astronomiche |
| da M2 a M4 | 0,31 | 0,0087 | da 0,089 a 0,156 |
| da M5 a M8 | 0,12 | 0,0012 | da 0,033 a 0,058 |

Le tre righe mostrano che la zona abitabile si avvicina alla stella di un fattore sei passando dall'una all'altra estremità del campione.

| Grandezza | M0 e M1 | Da M5 a M8 | Rapporto |
|---|---|---|---|
| distanza del bordo interno | 0,206 unità astronomiche | 0,033 | 6,2 |
| periodo al bordo interno | 47,3 giorni | 6,3 | 7,5 |
| flusso ultravioletto estremo rispetto alla Terra | circa 8 | circa 60 | 0,13 |

L'ultima riga mostra che i pianeti delle stelle più piccole ricevono quasi otto volte più ultravioletto estremo, e il registro delle nane la riporta come la ragione per cui la classe da M5 a M8 è quella con meno atmosfere attese.

## Il confronto con {{stella}} {#confronto}

| Grandezza | {{stella}} | Una nana rossa M5 | Rapporto |
|---|---|---|---|
| massa | 1,88 masse solari | 0,12 | 15,7 |
| luminosità | {{Lstar|2}} luminosità solari | 0,0012 | 10 252 |
| temperatura efficace | {{teff|0}} kelvin | 3 000 | 2,7 |
| raggio | 1,785 raggi solari | 0,15 | 11,9 |
| permanenza in sequenza principale | 1,53 miliardi di anni | migliaia di miliardi | oltre 10⁻³ |

La seconda riga mostra una differenza di quattro ordini di grandezza in luminosità a fronte di un fattore sedici in massa, e il registro delle nane annota che la luminosità cresce molto più rapidamente della massa.

| Relazione fra massa e luminosità | Esponente |
|---|---|
| per le stelle piccole, sotto mezza massa solare | circa 2,5 |
| per le stelle simili al Sole | circa 4 |
| per le stelle massicce, come {{stella}} | circa 3,5 |

La terza riga applicata a 1,88 masse solari dà una luminosità di 9,1 volte quella solare, contro le {{Lstar|2}} misurate, e il registro annota che la relazione vale come ordine di grandezza invece che come legge esatta.

## Perché le nane rosse sono fioche {#fioche}

| Causa | Contenuto |
|---|---|
| nucleo meno denso e meno caldo | la fusione procede più lentamente |
| dipendenza della fusione dalla temperatura | molto ripida, come la quarta potenza o più |
| raggio minore | superficie emittente ridotta |
| temperatura superficiale minore | emissione per unità di superficie ridotta |

Le ultime due righe insieme spiegano il fattore diecimila, perché la superficie è centoquarantadue volte minore e l'emissione per unità di superficie cinquantatré volte minore.

| Grandezza | {{stella}} | Nana rossa M5 | Rapporto |
|---|---|---|---|
| superficie | 1,785 raggi solari al quadrato | 0,15 al quadrato | 142 |
| emissione per unità di superficie | come la quarta potenza di {{teff|0}} | come quella di 3 000 | 53 |
| prodotto | non applicabile | non applicabile | 7 500 |

L'ultima riga si avvicina al rapporto fra le luminosità, e la differenza residua deriva dall'arrotondamento dei raggi e delle temperature.

## Le ventinove stelle del censimento {#ventinove}

| Classe | Numero di stelle | Distanza mediana |
|---|---|---|
| M0 e M1 | 7 | 28 anni luce |
| da M2 a M4 | 14 | 31 |
| da M5 a M8 | 8 | 19 |

L'ultima riga ha la distanza mediana minore perché le stelle più piccole si rilevano solo da vicino, e il registro delle nane annota che il campione resta incompleto proprio per la classe più numerosa nella galassia.

| Grandezza | Valore nel censimento |
|---|---|
| raggio del volume censito | 40 anni luce |
| stelle di ogni tipo nel volume | 68 |
| nane rosse attese dalla funzione di massa | circa 51 |
| nane rosse incluse nel censimento | 29 |
| frazione inclusa | 0,57 |

L'ultima riga è il limite che la relazione della sesta stagione dichiara apertamente, e il programma la corregge statisticamente invece di ignorarla.

## Domande {#esercizi}

::: esercizio Il periodo al bordo interno [base]
Calcola il periodo orbitale al bordo interno della zona abitabile di TRAPPIST-1.
>>> soluzione
$P=365{,}25\sqrt{0{,}0223^3/0{,}090}=365{,}25\sqrt{1{,}232\times10^{-4}}=4{,}1$ giorni.
:::

::: esercizio La convezione completa [medio]
Perché le nane rosse più piccole durano tanto a lungo?
>>> soluzione
Perché sono completamente convettive: il rimescolamento porta al nucleo quasi tutto l'idrogeno della stella, quindi il combustibile disponibile è l'intera massa invece del solo nucleo, e la luminosità bassissima lo consuma lentamente.
:::

::: esercizio Il vantaggio osservativo [avanzato]
Perché un pianeta terrestre attorno a TRAPPIST-1 produce un segnale molto maggiore?
>>> soluzione
Perché due fattori si moltiplicano. La profondità del transito è il rapporto fra l'area del pianeta e quella del disco stellare: con un raggio stellare di 0,119 raggi solari invece di uno, l'area del disco è settantuno volte minore e il transito settantuno volte più profondo. Il periodo di pochi giorni produce inoltre una sessantina di transiti all'anno invece di uno, e il rapporto fra segnale e rumore cresce con la radice del numero di transiti. Il prodotto dei due vantaggi supera quindi il fattore cinquecento in una sola stagione di osservazione.
:::
