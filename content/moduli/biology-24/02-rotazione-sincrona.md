---
id: m02
titolo: La rotazione sincrona e le maree
sottotitolo: Perché un pianeta vicino mostra sempre la stessa faccia
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: rotazione sincrona; forze di marea; tempo di sincronizzazione; periodo orbitale; terza legge di Keplero; zona abitabile
fonti: B. Gladman et al., Synchronous locking of tidally evolving satellites, Icarus, 1996; I. Ribas et al., The habitability of Proxima Centauri b, Astronomy and Astrophysics, 2016; Libro della galassia, capitolo «Abitabilità attorno alle nane rosse», sezione Una faccia sempre al Sole
c-gr: g/9.81
c-dayh: dayH
---

La base di calcolo accanto all'osservatorio ospita il banco dove il programma stima i tempi di sincronizzazione dei pianeti censiti, e questo modulo ne descrive il metodo.

## Il meccanismo delle maree {#meccanismo}

| Passo | Contenuto |
|---|---|
| 1 | la gravità della stella deforma il pianeta, allungandolo nella sua direzione |
| 2 | se il pianeta ruota più in fretta dell'orbita, il rigonfiamento viene trascinato avanti |
| 3 | la stella lo tira indietro, e l'attrito interno dissipa energia di rotazione |
| 4 | il processo continua finché il rigonfiamento resta fermo rispetto alla stella |
| 5 | la rotazione è allora sincrona con l'orbita |

Il terzo passo è quello che dissipa energia, e il registro delle nane annota che il processo richiede attrito interno, perché un pianeta perfettamente rigido resterebbe con la propria rotazione originale.

| Esempio noto | Contenuto |
|---|---|
| la Luna rispetto alla Terra | rotazione sincrona raggiunta |
| Mercurio rispetto al Sole | risonanza 3 a 2 invece di sincronia |
| la Terra rispetto al Sole | non sincronizzata dopo 4,5 miliardi di anni |

La seconda riga mostra che l'esito non è sempre la sincronia, e il modulo sui limiti riprende il caso delle risonanze.

## Il tempo di sincronizzazione {#tempo}

| Elemento | Contenuto |
|---|---|
| dipendenza dalla distanza | come la sesta potenza |
| dipendenza dalla massa stellare | come l'inverso del quadrato |
| forma complessiva | proporzionale ad $a^6/M^2$ |
| altri fattori | rigidità dell'interno, rotazione iniziale, dissipazione |

La terza riga è la proporzionalità che il programma usa per i confronti, e la quarta ricorda che il valore assoluto dipende da grandezze del pianeta che l'osservazione non fornisce.

| Pianeta | $a^6/M^2$ relativo alla Terra | Interpretazione |
|---|---|---|
| Terra attorno al Sole | 1 | riferimento |
| Proxima b | 8,7×10⁻⁷ | un milione di volte più rapido |
| TRAPPIST-1e | 7,7×10⁻⁸ | dieci milioni di volte più rapido |
| {{pianeta}} attorno a {{stella}} | 80,6 | ottanta volte più lento |

L'ultima riga mostra che {{pianeta}} non è sincronizzato, e infatti il suo giorno dura {{dayh|2}} ore contro i {{year|1}} giorni terrestri dell'anno.

::: figura libro-marea
{"w":860,"h":300,"items":[{"t":"line","p":[250,40,250,250],"c":"ax","w":1.4},{"t":"text","p":[238,60],"s":"Terra, 1 UA dal Sole","c":"ax","size":11,"a":"end"},{"t":"text","p":[258.0,60],"s":"1","c":"force2","size":11,"a":"start"},{"t":"text","p":[238,100],"s":"Mercurio, 0,387 UA","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,87,123.7,16],"c":"force2","r":2},{"t":"text","p":[381.7,100],"s":"3·10⁻³","c":"force2","size":11,"a":"start"},{"t":"text","p":[238,140],"s":"Proxima b","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,127,302.9,16],"c":"force2","r":2},{"t":"text","p":[560.9,140],"s":"9·10⁻⁷","c":"force2","size":11,"a":"start"},{"t":"text","p":[238,180],"s":"TRAPPIST-1e","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,167,355.5,16],"c":"force2","r":2},{"t":"text","p":[613.5,180],"s":"8·10⁻⁸","c":"force2","size":11,"a":"start"},{"t":"text","p":[238,220],"s":"TRAPPIST-1b","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,207,476.7,16],"c":"force2","r":2},{"t":"text","p":[734.7,220],"s":"3·10⁻¹⁰","c":"force2","size":11,"a":"start"},{"t":"line","p":[250,250,250,255],"c":"muted","w":1},{"t":"text","p":[250,270],"s":"1","c":"muted","size":10},{"t":"line","p":[350,250,350,255],"c":"muted","w":1},{"t":"text","p":[350,270],"s":"10⁻²","c":"muted","size":10},{"t":"line","p":[450,250,450,255],"c":"muted","w":1},{"t":"text","p":[450,270],"s":"10⁻⁴","c":"muted","size":10},{"t":"line","p":[550,250,550,255],"c":"muted","w":1},{"t":"text","p":[550,270],"s":"10⁻⁶","c":"muted","size":10},{"t":"line","p":[650,250,650,255],"c":"muted","w":1},{"t":"text","p":[650,270],"s":"10⁻⁸","c":"muted","size":10},{"t":"line","p":[750,250,750,255],"c":"muted","w":1},{"t":"text","p":[750,270],"s":"10⁻¹⁰","c":"muted","size":10},{"t":"text","p":[500,290],"s":"tempo di sincronizzazione relativo alla Terra","c":"muted","size":10}]}
---
Tempo necessario per raggiungere la rotazione sincrona, relativo a quello di un pianeta uguale alla Terra a $1$ UA dal Sole, calcolato con la proporzionalità ad $a^6/M^2$ a parità di proprietà del pianeta. Per Proxima b e TRAPPIST-1e il tempo è da un milione a dieci milioni di volte più breve.
:::

## Che cosa comporta la sincronia {#comporta}

| Conseguenza | Contenuto |
|---|---|
| una faccia sempre illuminata | giorno perpetuo |
| una faccia sempre al buio | notte perpetua |
| una fascia di confine | il terminatore, con la stella all'orizzonte |
| differenza di temperatura | fino a centinaia di gradi senza atmosfera |

La quarta riga è il problema centrale, e la sua entità dipende dalla presenza di un'atmosfera o di un oceano che ridistribuisca il calore.

| Condizione | Differenza fra faccia illuminata e faccia buia |
|---|---|
| nessuna atmosfera | oltre 200 kelvin |
| atmosfera di 0,1 bar | circa 100 kelvin |
| atmosfera di 1 bar | da 30 a 60 kelvin |
| atmosfera densa con oceano | sotto 20 kelvin |

L'ultima riga descrive la condizione in cui un pianeta sincrono resterebbe abitabile su gran parte della superficie, e il registro delle nane annota che richiede proprio l'atmosfera che l'attività stellare tende a rimuovere.

## Il collasso dell'atmosfera {#collasso}

| Rischio | Contenuto |
|---|---|
| la faccia buia è molto fredda | sotto il punto di condensazione dei gas |
| l'atmosfera condensa lì | come ghiaccio secco o ghiaccio d'acqua |
| la pressione cala | il trasporto verso il lato buio continua |
| esito | collasso completo dell'atmosfera |

La quarta riga descrive un processo irreversibile, e il registro delle nane annota che la soglia dipende dalla pressione iniziale.

| Pressione iniziale | Esito per un pianeta sincrono |
|---|---|
| sotto 0,01 bar | collasso rapido |
| da 0,01 a 0,1 | collasso probabile |
| da 0,1 a 1 | trasporto sufficiente a evitarlo, secondo i modelli |
| sopra 1 | nessun collasso |

La terza riga è la soglia che i modelli collocano intorno a un decimo di bar, e il programma la usa come criterio nel valutare i pianeti censiti.

## Il caso di {{pianeta}} {#caso}

| Grandezza | Valore |
|---|---|
| durata del giorno | {{dayh|2}} ore |
| durata dell'anno | {{year|1}} giorni terrestri |
| rapporto | 1 692 |
| tempo di sincronizzazione relativo alla Terra | 80,6 |

L'ultima riga spiega la terza: a {{a|3}} unità astronomiche da una stella di 1,88 masse solari il pianeta impiegherebbe molto più dell'età del sistema a sincronizzarsi, quindi conserva la rotazione originale.

| Confronto | {{pianeta}} | Un pianeta nella zona abitabile di TRAPPIST-1 |
|---|---|---|
| distanza dalla stella | {{a|3}} unità astronomiche | 0,029 |
| rapporto fra giorno e anno | 1 692 | 1 |
| differenza fra le due facce | nessuna, il pianeta ruota | fino a 200 kelvin senza atmosfera |

L'ultima riga descrive la differenza pratica più evidente fra i due casi, e Hirschfeld annota nel registro delle nane che {{pianeta}}, pur essendo inabitabile, conserva il ciclo giorno e notte che un pianeta abitabile di nana rossa non avrebbe.

## I pianeti censiti e la sincronia {#censiti}

| Classe della stella | Pianeti nella zona abitabile | Tempo di sincronizzazione relativo alla Terra |
|---|---|---|
| da M5 a M8 | 4 | da 10⁻⁸ a 10⁻⁷ |
| da M2 a M4 | 2 | da 10⁻⁷ a 10⁻⁶ |
| M0 e M1 | 1 | circa 10⁻⁵ |

Le tre righe mostrano che tutti e sette i pianeti nella zona abitabile hanno tempi di sincronizzazione almeno centomila volte inferiori a quello terrestre, e il registro delle nane li considera tutti sincroni.

| Eccezione possibile | Contenuto |
|---|---|
| risonanza invece di sincronia | come Mercurio, con rapporto 3 a 2 |
| condizione che la favorisce | orbita eccentrica |
| eccentricità dei pianeti censiti | sotto 0,01 per sei su sette |
| conseguenza | la risonanza è improbabile |

La terza riga è la misura che esclude quasi ovunque l'alternativa, e il programma la ricava dalla variazione dei tempi di transito.

## Il terminatore {#terminatore}

| Elemento | Contenuto |
|---|---|
| definizione | fascia in cui la stella sta all'orizzonte |
| larghezza senza atmosfera | nulla, una linea netta |
| larghezza con atmosfera | fino a qualche centinaio di chilometri |
| condizioni di temperatura | intermedie fra le due facce |

La quarta riga è la ragione per cui il terminatore interessa l'astrobiologia, e i modelli climatici vi collocano le condizioni più favorevoli su un pianeta sincrono.

| Grandezza su un pianeta sincrono con atmosfera di un bar | Valore |
|---|---|
| temperatura al punto subsolare | circa 320 kelvin |
| temperatura al terminatore | circa 270 |
| temperatura al punto antisolare | circa 250 |
| larghezza della fascia abitabile | circa un quarto della superficie |

L'ultima riga è il risultato che i modelli danno per un pianeta con atmosfera densa, e il registro delle nane annota che senza atmosfera la stessa fascia si riduce a una linea.

## La misura della sincronia {#misura}

| Metodo | Grandezza osservabile | Applicabile ai pianeti censiti |
|---|---|---|
| curva di fase in infrarosso | differenza di temperatura fra le due facce | sì, per i più vicini |
| spostamento del massimo della curva | trasporto atmosferico | sì, indirettamente |
| variazione della profondità del transito | nessuna informazione sulla rotazione | non applicabile |
| modellazione del tempo di sincronizzazione | una previsione invece di una misura | sì |

La prima riga è l'unica misura diretta disponibile, e il programma l'ha tentata su tre pianeti ottenendo un risultato solo per il più interno di TRAPPIST-1.

| Grandezza misurata sul pianeta b di TRAPPIST-1 | Valore |
|---|---|
| differenza fra faccia illuminata e faccia buia | oltre 200 kelvin |
| spostamento del massimo della curva di fase | nessuno misurabile |
| interpretazione | nessun trasporto, quindi nessuna atmosfera |

L'ultima riga concorda con l'esclusione dell'atmosfera ottenuta per via spettroscopica, e il registro delle nane la cita come esempio di due metodi indipendenti che convergono.

## Perché la sincronia non è certa {#incerta}

| Fattore che la ostacola | Contenuto |
|---|---|
| eccentricità dell'orbita | favorisce le risonanze invece della sincronia |
| atmosfera densa | le maree termiche possono mantenere una rotazione |
| rotazione iniziale molto rapida | allunga il tempo |
| interno rigido | riduce la dissipazione |

La seconda riga è il meccanismo che mantiene Venere in rotazione lentissima e retrograda invece che sincrona con il Sole, e il registro delle nane annota che richiede un'atmosfera molto densa.

| Pianeta | Rotazione | Causa |
|---|---|---|
| la Luna | sincrona con la Terra | maree, tempo breve |
| Mercurio | risonanza 3 a 2 | eccentricità |
| Venere | retrograda in 243 giorni | maree termiche atmosferiche |
| {{pianeta}} | {{dayH|2}} ore | tempo di sincronizzazione lungo |

Le quattro righe mostrano quattro esiti diversi dello stesso processo, e il registro annota che la sincronia è il caso più frequente invece dell'unico possibile.

## Il tempo di sincronizzazione dei pianeti censiti {#tempi}

| Pianeta | Semiasse | Massa stellare | Rapporto $a^6/M^2$ relativo alla Terra |
|---|---|---|---|
| Proxima b | 0,0485 unità astronomiche | 0,122 masse solari | 8,7×10⁻⁷ |
| pianeta e di TRAPPIST-1 | 0,02925 | 0,090 | 7,7×10⁻⁸ |
| Terra | 1 | 1 | 1 |
| {{pianeta}} | {{a|4}} | 1,88 | 80,6 |

L'ultima riga è ottanta volte il valore terrestre, e poiché la Terra non è sincronizzata in quattro miliardi e mezzo di anni, {{pianeta}} non lo sarà mai.

| Grandezza | Proxima b | {{pianeta}} | Rapporto |
|---|---|---|---|
| rapporto relativo alla Terra | 8,7×10⁻⁷ | 80,6 | 9,3×10⁷ |
| esito atteso | sincronia raggiunta | rotazione primordiale conservata |  non applicabile |
| rotazione osservata o prevista | sincrona | {{dayH|2}} ore | non applicabile |

La prima riga copre otto ordini di grandezza, e il registro delle nane annota che la sesta potenza del semiasse basta da sola a spiegarli.

## Domande {#esercizi}

::: esercizio Il ruolo dell'attrito [base]
Perché un pianeta perfettamente rigido non si sincronizzerebbe?
>>> soluzione
Perché la sincronizzazione avviene dissipando energia di rotazione attraverso l'attrito interno del rigonfiamento di marea: senza dissipazione la rotazione resterebbe invariata.
:::

::: esercizio La sesta potenza [medio]
Perché la distanza pesa così tanto sul tempo di sincronizzazione?
>>> soluzione
Perché il tempo è proporzionale ad $a^6$: dimezzando la distanza il tempo si riduce di un fattore sessantaquattro. Fra la Terra a una unità astronomica e Proxima b a 0,0485 il rapporto delle sole distanze vale venti, e la sesta potenza lo porta a settantasette milioni.
:::

::: esercizio Il collasso dell'atmosfera [avanzato]
Perché un pianeta sincrono con atmosfera sottile la perde?
>>> soluzione
Perché la faccia sempre al buio raggiunge temperature inferiori al punto di condensazione dei gas atmosferici. Il gas che vi arriva condensa al suolo, la pressione complessiva cala, e il gradiente di pressione continua a spingere altro gas dalla faccia illuminata verso quella buia. Il processo si autoalimenta finché l'atmosfera è interamente depositata sul lato freddo. Un'atmosfera abbastanza densa lo evita, perché il trasporto di calore verso la faccia buia ne alza la temperatura sopra il punto di condensazione: i modelli collocano la soglia intorno a un decimo di bar.
:::
