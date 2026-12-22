---
id: m03
titolo: Retroazioni, sensibilità climatica ed equilibri multipli
sottotitolo: Perché un pianeta nella zona abitabile può restare ghiacciato
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: retroazione del ghiaccio e dell'albedo; retroazione del vapore acqueo; sensibilità climatica; equilibri multipli; albedo; temperatura di equilibrio; ciclo dei carbonati e dei silicati; zona abitabile
fonti: J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; quaderno del clima di {{colonia}}; Libro della galassia, capitolo «Atmosfere, effetto serra e clima», sezione Retroazioni e sensibilità climatica
c-gr: g/9.81
c-albp: 100*albedo
c-fluxp: 100*flux
---

La seconda base, sul bordo meridionale della piana, ospita il banco di calcolo dove il programma costruisce i bilanci a più equilibri descritti in questo modulo.

## Che cos'è una retroazione {#retroazione}

| Tipo | Effetto di un riscaldamento iniziale | Esito |
|---|---|---|
| positiva | produce un ulteriore riscaldamento | amplifica |
| negativa | produce un raffreddamento | attenua |
| nulla | nessun effetto | il riscaldamento resta quello iniziale |

La prima riga descrive il meccanismo che tiene {{pianeta}} dove si trova, perché funziona anche al contrario: un raffreddamento iniziale ne produce altro.

| Retroazione | Segno | Presente su {{pianeta}} |
|---|---|---|
| ghiaccio e albedo | positiva | sì, dominante |
| vapore acqueo | positiva | no, l'atmosfera è troppo fredda |
| nubi | incerto | no, nessuna nube |
| emissione di corpo nero | negativa | sì, sempre |
| ciclo dei carbonati e dei silicati | negativa | no, richiede acqua liquida |

La quarta riga è l'unica retroazione negativa attiva su {{pianeta}}, e da sola stabilizza il clima senza riportarlo sopra il punto di fusione.

## La retroazione del ghiaccio {#ghiaccio}

| Passo | Contenuto |
|---|---|
| 1 | un raffreddamento estende la copertura di ghiaccio |
| 2 | il ghiaccio riflette più della roccia e dell'acqua |
| 3 | l'albedo cresce e il pianeta assorbe meno |
| 4 | la temperatura scende ulteriormente |

Il terzo passo è quello che rende la retroazione positiva, e la sua entità dipende dalla differenza di albedo fra le superfici coperte e quelle scoperte.

| Superficie | Albedo |
|---|---|
| oceano libero | 0,06 |
| roccia scura | 0,10 |
| roccia chiara e polvere | 0,30 |
| ghiaccio marino | 0,60 |
| neve fresca | 0,85 |

La differenza fra la prima riga e la quarta vale un fattore dieci, e il quaderno del clima la indica come la ragione per cui la retroazione del ghiaccio è la più forte fra quelle note.

## Gli equilibri multipli {#equilibri}

| Stato | Albedo | Temperatura di equilibrio | Temperatura superficiale |
|---|---|---|---|
| ghiacciato, attuale | {{albp|0}} per cento | {{Teq|2}} kelvin | {{T|2}} kelvin |
| parzialmente ghiacciato | 0,38 | 236,6 | 245,3 |
| libero dal ghiaccio | 0,22 | 250,6 | 259,8 |
| libero con atmosfera densa | 0,22 | 250,6 | oltre 290 |

Le prime tre righe descrivono tre stati compatibili con lo stesso flusso, e il quaderno del clima annota che solo il primo e il terzo sono stabili: lo stato intermedio si sposta verso l'uno o verso l'altro al minimo scostamento.

| Stato | Stabile | Perché |
|---|---|---|
| ghiacciato | sì | un riscaldamento scioglie poco ghiaccio e l'albedo cambia poco |
| parzialmente ghiacciato | no | ogni scostamento si amplifica |
| libero dal ghiaccio | sì | un raffreddamento forma poco ghiaccio alle alte latitudini |

La seconda riga descrive un equilibrio instabile, e la sua esistenza è ciò che separa i due stati stabili: per passare dall'uno all'altro occorre attraversarlo.

## Che cosa servirebbe per uscirne {#uscirne}

| Intervento | Grandezza richiesta | Valutazione |
|---|---|---|
| aumentare l'anidride carbonica | profondità ottica da 0,207 a 2,0 | atmosfera di circa 1,4 bar |
| ridurre l'albedo | da 0,56 a 0,22 | copertura scura su metà superficie |
| aumentare il flusso | del 117 per cento | nessun meccanismo |
| combinare i primi due | profondità ottica 0,73 con albedo 0,29 | atmosfera di circa 0,19 bar |

L'ultima riga è l'opzione meno irrealistica, e il quaderno del clima annota che richiede comunque di moltiplicare per dodici la massa atmosferica.

| Grandezza | Attuale | Richiesta per il punto di fusione |
|---|---|---|
| massa atmosferica per unità di area | 134 chilogrammi al metro quadrato | circa 12 500, con albedo invariato |
| profondità ottica | 0,207 | 2,0 |
| albedo | {{albp|0}} per cento | invariato in questa ipotesi |

La prima riga mostra un fattore novantatré, e il programma ha verificato che il carbonio immagazzinato nelle rocce del pianeta basterebbe appena a produrne un terzo.

## Il termostato mancante {#termostato}

| Elemento del ciclo dei carbonati e dei silicati | Richiede |
|---|---|
| alterazione dei silicati da parte dell'acqua e dell'anidride carbonica | acqua liquida |
| deposizione dei carbonati in mare | oceani |
| ritorno dell'anidride carbonica dai vulcani | tettonica attiva |
| retroazione negativa sul clima | tutti e tre |

La prima riga è la condizione che {{pianeta}} non soddisfa, e la sua assenza spiega perché il clima locale manchi del termostato che sulla Terra regola l'anidride carbonica su tempi geologici.

| Conseguenza | Contenuto |
|---|---|
| l'anidride carbonica emessa dai vulcani si accumula | sì, nessun pozzo attivo |
| l'accumulo potrebbe uscire dallo stato ghiacciato | in linea di principio |
| il tasso di emissione misurato | troppo basso |
| tempo necessario con il tasso attuale | oltre quattro miliardi di anni |

L'ultima riga eccede la permanenza di {{stella}} in sequenza principale, pari a 1,53 miliardi di anni, e Brattvåg annota nel quaderno del clima che il pianeta resterà ghiacciato finché la sua stella esisterà.

::: figura libro-carbonati
{"w":760,"h":280,"items":[{"t":"poly","pts":[[280,20],[480,20],[480,68],[280,68]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[380.0,40],"s":"atmosfera","c":"force2","size":12},{"t":"text","p":[380.0,57],"s":"anidride carbonica","c":"muted","size":10},{"t":"poly","pts":[[540,120],[730,120],[730,168],[540,168]],"close":true,"c":"force3","w":1.8},{"t":"text","p":[635.0,140],"s":"oceano","c":"force3","size":12},{"t":"text","p":[635.0,157],"s":"bicarbonato e calcio","c":"muted","size":10},{"t":"poly","pts":[[280,215],[480,215],[480,263],[280,263]],"close":true,"c":"force","w":1.8},{"t":"text","p":[380.0,235],"s":"sedimenti","c":"force","size":12},{"t":"text","p":[380.0,252],"s":"carbonati sul fondale","c":"muted","size":10},{"t":"poly","pts":[[20,120],[210,120],[210,168],[20,168]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[115.0,140],"s":"mantello","c":"force4","size":12},{"t":"text","p":[115.0,157],"s":"carbonio subdotto","c":"muted","size":10},{"t":"arrow","p":[480,50,600,118],"c":"force3","w":2,"head":8},{"t":"text","p":[585,70],"s":"pioggia e alterazione","c":"ax","size":10,"a":"start"},{"t":"text","p":[585,84],"s":"dei silicati","c":"ax","size":10,"a":"start"},{"t":"arrow","p":[600,170,480,232],"c":"force","w":2,"head":8},{"t":"text","p":[585,216],"s":"organismi calcarei","c":"ax","size":10,"a":"start"},{"t":"arrow","p":[280,240,150,170],"c":"force4","w":2,"head":8},{"t":"text","p":[170,232],"s":"subduzione","c":"ax","size":10,"a":"end"},{"t":"arrow","p":[150,118,280,50],"c":"force2","w":2,"head":8},{"t":"text","p":[170,72],"s":"vulcani","c":"ax","size":10,"a":"end"}]}
---
Il ciclo dei carbonati e dei silicati. L'alterazione delle rocce silicatiche sottrae anidride carbonica all'atmosfera e la porta negli oceani; i carbonati si depositano sul fondale, vengono trascinati nel mantello dalla subduzione e restituiscono anidride carbonica attraverso i vulcani.
:::

## La sensibilità climatica {#sensibilita}

| Definizione | Contenuto |
|---|---|
| sensibilità climatica | variazione di temperatura per un raddoppio dell'anidride carbonica |
| valore senza retroazioni | dal solo effetto radiativo |
| valore con retroazioni | moltiplicato dal fattore di amplificazione |
| fattore di amplificazione | rapporto fra i due |

La quarta riga è la grandezza che distingue i pianeti, e su {{pianeta}} vale poco più di uno perché l'unica retroazione positiva disponibile, quella del ghiaccio, agisce solo se il ghiaccio comincia a sciogliersi.

| Grandezza | {{pianeta}} | Terra |
|---|---|---|
| sensibilità senza retroazioni | 3,1 gradi | 1,2 |
| fattore di amplificazione | 1,1 | da 2 a 4 |
| sensibilità con retroazioni | 3,4 gradi | da 2,4 a 4,8 |

La prima riga eccede quella terrestre perché la profondità ottica di partenza è minore, quindi un raddoppio produce un effetto relativo maggiore; la seconda riga la riporta sotto, perché le retroazioni mancano.

| Retroazione | Contributo su {{pianeta}} | Sulla Terra |
|---|---|---|
| vapore acqueo | nullo, atmosfera troppo fredda | circa metà dell'amplificazione |
| ghiaccio e albedo | piccolo, il ghiaccio non si scioglie | apprezzabile |
| nubi | nullo | incerto, il maggiore contributo all'incertezza |

L'ultima riga è la fonte principale di incertezza nei modelli climatici terrestri, e su {{pianeta}} scompare: il quaderno del clima annota che questa è la ragione per cui la sensibilità locale è nota meglio di quella terrestre.

## Come il pianeta vi è arrivato {#arrivato}

| Ipotesi | Contenuto | Verifica |
|---|---|---|
| è sempre stato ghiacciato | nessuna epoca con acqua liquida | contraddetta dai depositi |
| ha perduto un'atmosfera più densa | passaggio allo stato ghiacciato | compatibile |
| è stato ghiacciato da un evento esterno | impatto o eruzione | nessuna prova |
| oscilla fra i due stati | cicli lunghi | nessuna prova |

La seconda riga è l'ipotesi che il programma considera più probabile, e la scoperta descritta nel modulo sui depositi la sostiene.

| Grandezza | Valore richiesto in passato | Attuale |
|---|---|---|
| pressione atmosferica | almeno 0,2 bar | {{pBar|4}} |
| albedo | sotto 0,30 | {{albedo|2}} |
| temperatura superficiale | sopra 273 kelvin | {{T|2}} |

La prima riga richiede tredici volte l'atmosfera attuale, e il quaderno del clima annota che una perdita di questa entità su un pianeta di {{MRel|2}} masse terrestri richiede un processo prolungato invece di un evento singolo.

| Meccanismo di perdita | Efficacia su {{pianeta}} |
|---|---|
| fuga termica | bassa, velocità di fuga {{vesc|2}} chilometri al secondo |
| erosione dal vento stellare | elevata, nessun campo magnetico |
| impatti di grandi corpi | episodica |
| sequestro nei carbonati | nullo una volta ghiacciato |

La seconda riga è il meccanismo che il programma considera dominante, perché {{stella}} emette un vento intenso e il pianeta non ha magnetosfera.

## Che cosa il pianeta insegna sulla zona abitabile {#insegna}

| Affermazione | Vera |
|---|---|
| un pianeta dentro la zona abitabile ha acqua liquida | no, {{pianeta}} lo smentisce |
| un pianeta dentro la zona può averla | sì |
| la posizione determina il clima | no, dipende anche dallo stato in cui si trova |
| il clima è una funzione del flusso | no, è una fra più soluzioni |

L'ultima riga è la formulazione che il quaderno del clima preferisce, perché mette in evidenza la molteplicità degli equilibri invece della sola posizione.

| Grandezza | {{pianeta}} | Un pianeta identico nello stato libero dal ghiaccio |
|---|---|---|
| flusso | {{S|0}} watt al metro quadrato | lo stesso |
| orbita | {{a|3}} unità astronomiche | la stessa |
| albedo | {{albedo|2}} | 0,22 |
| temperatura superficiale | {{T|2}} kelvin | 259,8 |
| acqua liquida | assente | possibile alle basse latitudini |

Le prime due righe sono identiche e le altre tre no, e Brattvåg annota che nessuna osservazione dall'esterno del sistema distinguerebbe i due casi senza misurare l'albedo.

## Il diagramma dei due bilanci {#diagramma}

| Curva | Che cosa lega | Andamento |
|---|---|---|
| bilancio radiativo | temperatura all'albedo | decrescente, più albedo dà meno temperatura |
| copertura di ghiaccio | albedo alla temperatura | decrescente, più temperatura dà meno albedo |
| soluzioni | intersezioni delle due curve | tre |

La terza riga è il risultato geometrico del capitolo, e il quaderno del clima annota che il numero di intersezioni dipende dalla ripidità della seconda curva.

| Ripidità della curva dell'albedo | Numero di soluzioni |
|---|---|
| bassa, albedo poco sensibile alla temperatura | una |
| intermedia | una |
| elevata, albedo molto sensibile | tre |

La terza riga è il caso di {{pianeta}}, e la ripidità misurata vale 0,0094 in albedo per kelvin nella fascia equatoriale.

| Fascia | Variazione dell'albedo per kelvin | Contributo alla ripidità complessiva |
|---|---|---|
| da 0 a 20 gradi | 0,0094 | 0,0032 |
| da 20 a 45 | 0,0061 | 0,0023 |
| da 45 a 70 | 0,0028 | 0,0007 |
| oltre 70 | 0,0009 | 0,0000 |

La somma dell'ultima colonna vale 0,0062, e il quaderno del clima annota che la soglia per avere tre soluzioni, calcolata dal modello, sta a 0,0041: il pianeta la supera di una volta e mezzo.

## Che cosa misura la ripidità {#ripidita}

| Grandezza | Definizione | Valore locale |
|---|---|---|
| ripidità della curva dell'albedo | variazione dell'albedo per kelvin | 0,0062 |
| soglia per tre soluzioni | dal modello a fasce | 0,0041 |
| rapporto | non applicabile | 1,51 |
| conseguenza | il pianeta ha tre soluzioni | due stabili e una instabile |

La terza riga è il margine con cui il pianeta soddisfa la condizione, e il quaderno del clima annota che un valore sotto la soglia renderebbe la temperatura una funzione del flusso come nel capitolo precedente.

| Fattore che aumenta la ripidità | Presente su {{pianeta}} |
|---|---|
| grande differenza di albedo fra ghiaccio e substrato | sì, da 0,10 a 0,71 |
| copertura che cambia rapidamente con la temperatura | sì, il ghiaccio è vicino al punto di fusione alle basse latitudini |
| assenza di nubi, che attenuerebbero il contrasto | sì |
| trasporto meridionale debole, che non uniforma le fasce | sì |

Le quattro righe sono tutte soddisfatte, e il quaderno del clima annota che {{pianeta}} riunisce le condizioni che rendono la retroazione del ghiaccio più forte di quanto sia sulla Terra.

## Domande {#esercizi}

::: esercizio La retroazione dominante [base]
Quale retroazione tiene {{pianeta}} nello stato ghiacciato?
>>> soluzione
Quella del ghiaccio e dell'albedo: il ghiaccio riflette il sessanta per cento della radiazione contro il dieci della roccia, quindi ogni raffreddamento ne estende la copertura e ne produce altro.
:::

::: esercizio Lo stato instabile [medio]
Perché lo stato parzialmente ghiacciato non è stabile?
>>> soluzione
Perché a copertura intermedia ogni variazione di temperatura modifica molto l'albedo: un riscaldamento scopre superficie scura e ne produce altro, un raffreddamento estende il ghiaccio e ne produce altro. Lo stato si sposta quindi verso uno dei due estremi.
:::

::: esercizio Il termostato che manca [avanzato]
Perché l'assenza di acqua liquida impedisce al clima di autoregolarsi?
>>> soluzione
Perché il ciclo dei carbonati e dei silicati, che sulla Terra regola l'anidride carbonica su tempi geologici, richiede acqua liquida in tutti i suoi anelli. L'alterazione dei silicati avviene per reazione con acqua e anidride carbonica disciolta; il trasporto e la deposizione dei carbonati richiedono oceani; solo il ritorno vulcanico ne fa a meno. Su un pianeta ghiacciato l'anidride carbonica emessa dai vulcani si accumula senza pozzo, e questo in linea di principio consentirebbe l'uscita dallo stato ghiacciato. Il tasso di emissione misurato su {{pianeta}} richiederebbe però oltre quattro miliardi di anni per accumulare l'atmosfera di un bar e mezzo necessaria, cioè più di quanto {{stella}} resterà in sequenza principale.
:::
