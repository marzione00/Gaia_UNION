---
id: m02
titolo: Il serbatoio di ossigeno
sottotitolo: Sorgenti, pozzi, tempo di residenza e stato stazionario
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: serbatoio di ossigeno; sorgente e pozzo; tempo di residenza; stato stazionario; grande ossidazione; fotosintesi ossigenica
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §23.2; H. D. Holland, The oxygenation of the atmosphere and oceans, Philosophical Transactions B, 2006; Libro della galassia, capitolo «Ossigeno, endosimbiosi e cellule complesse», sezione Il serbatoio di ossigeno
c-gr: g/9.81
c-dayh: dayH
---

La base di controllo dei reattori occupa il modulo quattro, e il registro del ciclo vi riporta ogni giorno locale le tre grandezze del bilancio.

## Il bilancio {#bilancio}

| Grandezza | Significato |
|---|---|
| sorgente $S$ | ossigeno prodotto per unità di tempo |
| pozzo | ossigeno consumato per unità di tempo |
| serbatoio $O$ | ossigeno presente |
| tempo di residenza $\tau$ | tempo medio che una molecola resta nel serbatoio |

La quarta riga lega le altre tre: se il consumo è proporzionale alla quantità presente, il pozzo vale $O/\tau$, e il tempo di residenza misura quanto rapidamente il serbatoio si svuota in assenza di sorgente.

L'equazione del bilancio è

$$\frac{\mathrm dO}{\mathrm dt}=S-\frac O\tau$$

e la sua soluzione con serbatoio inizialmente vuoto vale

$$O(t)=S\tau\left(1-\mathrm e^{-t/\tau}\right)$$

| Tempo trascorso | Frazione del valore finale |
|---|---|
| $0{,}5\,\tau$ | 0,39 |
| $\tau$ | 0,63 |
| $2\,\tau$ | 0,86 |
| $3\,\tau$ | 0,95 |
| $5\,\tau$ | 0,99 |

La terza riga è il riferimento pratico: dopo due tempi di residenza il serbatoio ha raggiunto l'ottantasei per cento del proprio valore di equilibrio, e il quinto è già indistinguibile dal limite.

## Lo stato stazionario {#stazionario}

| Condizione | Conseguenza |
|---|---|
| $\mathrm dO/\mathrm dt=0$ | il serbatoio resta costante |
| sorgente uguale al pozzo | $S=O/\tau$ |
| valore di equilibrio | $O_\infty=S\tau$ |

La terza riga contiene il risultato principale del modello: la quantità di ossigeno all'equilibrio dipende dal prodotto fra la sorgente e il tempo di residenza, quindi raddoppiare la sorgente oppure raddoppiare il tempo di residenza produce lo stesso effetto.

| Variazione | Effetto sul serbatoio all'equilibrio |
|---|---|
| sorgente raddoppiata | raddoppia |
| tempo di residenza dimezzato | si dimezza |
| sorgente raddoppiata e residenza dimezzata | invariato |

La terza riga è il caso che il capitolo usa per spiegare il ritardo della grande ossidazione: la produzione poteva crescere senza che il serbatoio aumentasse, finché i pozzi crescevano nella stessa misura.

## I pozzi che hanno ritardato l'accumulo {#pozzi}

Quando una parte del consumo non dipende dalla quantità presente, il bilancio diventa

$$\frac{\mathrm dO}{\mathrm dt}=S-R-\frac O\tau$$

con $R$ pozzo indipendente dal serbatoio.

| Relazione fra $S$ e $R$ | Esito |
|---|---|
| $S<R$ | nessun accumulo, il serbatoio resta vuoto |
| $S=R$ | soglia |
| $S>R$ | accumulo fino a $O_\infty=(S-R)\tau$ |

La prima riga descrive la situazione della Terra prima di 2,45 miliardi di anni fa: la produzione esisteva e veniva assorbita per intero dai pozzi geologici, quindi il serbatoio restava sotto il millesimo del valore attuale.

| Pozzo | Grandezza che lo alimenta |
|---|---|
| ferro disciolto negli oceani | riserva iniziale, finita |
| gas vulcanici ridotti | attività del mantello, in calo lento |
| rocce ridotte esposte | superficie emersa, variabile |

La prima riga è quella che si esaurisce: una riserva finita viene consumata e non si rinnova, quindi l'accumulo comincia quando quel pozzo si chiude.

## I numeri del serbatoio terrestre {#numeri}

| Grandezza | Valore attuale |
|---|---|
| ossigeno in atmosfera | 1,2×10¹⁸ chilogrammi |
| produzione fotosintetica netta | 3×10¹⁴ chilogrammi all'anno |
| tempo di residenza che ne risulta | circa 4 000 anni |
| sepoltura di carbonio organico | 1×10¹¹ chilogrammi all'anno |

La terza riga discende dal rapporto fra le prime due, e il valore è breve rispetto ai tempi geologici: l'ossigeno dell'atmosfera viene rinnovato molte volte nel corso di un milione di anni.

| Conseguenza | Contenuto |
|---|---|
| il serbatoio è in stato stazionario | sì, su tempi geologici |
| la sua stabilità richiede un equilibrio fra flussi | sì |
| una variazione dei flussi si riflette in pochi millenni | sì |

La terza riga è il punto che il capitolo sottolinea: un serbatoio con tempo di residenza breve non conserva memoria del passato remoto, e la sua composizione attuale descrive i flussi attuali.

## Il serbatoio dei moduli {#moduli}

| Grandezza di {{colonia}} | Valore |
|---|---|
| ossigeno nell'aria dei nove moduli | 312 chilogrammi |
| produzione dei reattori | 18 chilogrammi al giorno locale |
| consumo complessivo | 16,8 chilogrammi al giorno locale |
| tempo di residenza | 18,6 giorni locali |

La quarta riga discende dal rapporto fra la prima e la terza, e il suo valore ha una conseguenza operativa: un guasto ai reattori si manifesta in giorni invece che in ore, e l'insediamento dispone di quel margine per intervenire.

| Confronto | Tempo di residenza |
|---|---|
| atmosfera terrestre | 4 000 anni |
| moduli di {{colonia}} | 18,6 giorni locali |
| rapporto | circa 80 000 |

L'ultima riga misura quanto il modello sia più verificabile qui: un esperimento che sulla Terra richiederebbe millenni si svolge nei moduli in poche settimane, e il registro del ciclo ne conserva quattro anni di misure.

Ljungberg annota che il valore didattico dei reattori sta in questa scala dei tempi, perché gli studenti possono vedere il serbatoio raggiungere il proprio equilibrio invece di dedurlo da una formula.

## La misura del tempo di residenza {#misura}

Il tempo di residenza si misura in due modi, e il registro del ciclo li riporta entrambi.

| Metodo | Procedura | Risultato |
|---|---|---|
| rapporto fra serbatoio e flusso | dividere l'ossigeno presente per il consumo | 18,6 giorni locali |
| decadimento con sorgente spenta | fermare i reattori e seguire la caduta | 18,2 giorni locali |

La seconda riga è stata eseguita una sola volta, durante una manutenzione programmata, e per sei ore invece che per l'intero transitorio, estrapolando poi la curva.

| Grandezza della prova | Valore |
|---|---|
| durata della prova | 6 ore |
| caduta osservata | 1,4 per cento del serbatoio |
| tempo di residenza estrapolato | 18,2 giorni locali |
| scarto dal primo metodo | 2 per cento |

L'ultima riga è il controllo che il registro considera sufficiente: due metodi indipendenti concordano entro il due per cento, quindi il modello a serbatoio singolo descrive adeguatamente l'insediamento.

## Quando un serbatoio solo non basta {#duecompartimenti}

| Situazione | Modello richiesto |
|---|---|
| aria dei moduli ben mescolata | un serbatoio |
| moduli isolabili con portelli chiusi | più serbatoi collegati |
| ossigeno disciolto nelle colture | serbatoio aggiuntivo |
| ossigeno nelle bombole | serbatoio separato, scambio manuale |

La seconda riga è la condizione che si presenta durante le manutenzioni, e in quel caso il bilancio va scritto per ciascun modulo con i flussi fra l'uno e l'altro.

| Grandezza nei due compartimenti | Valore |
|---|---|
| ossigeno nei moduli abitati | 198 chilogrammi |
| ossigeno nei moduli tecnici | 114 chilogrammi |
| portata di ricircolo fra i due | 41 chilogrammi al giorno locale |
| tempo di equilibrazione | 3,5 giorni locali |

L'ultima riga è breve rispetto al tempo di residenza complessivo, quindi il modello a serbatoio singolo resta valido per le previsioni su scale di settimane, e il registro passa ai due compartimenti soltanto per le manovre di emergenza.

## Il transitorio della grande ossidazione {#transitorio}

Il modello permette di stimare quanto sia durata la transizione, una volta che il pozzo del ferro si è chiuso.

| Grandezza | Valore stimato |
|---|---|
| sorgente netta dopo la chiusura del pozzo | 10¹¹ chilogrammi all'anno |
| tempo di residenza dell'epoca | fra 10³ e 10⁴ anni |
| serbatoio di equilibrio corrispondente | fra 10¹⁴ e 10¹⁵ chilogrammi |
| frazione dell'ossigeno attuale | fra lo 0,01 e lo 0,1 per cento |

La quarta riga concorda con i valori ricavati dagli indicatori geologici per il periodo immediatamente successivo alla grande ossidazione, e la concordanza fra un modello semplice e le prove nelle rocce è ciò che il capitolo intende mostrare.

| Durata del transitorio | Valore |
|---|---|
| in tempi di residenza | 3-5 |
| in anni | da poche migliaia a cinquantamila |
| rispetto alla scala geologica | istantanea |

La terza riga contiene il punto: una transizione che richiede qualche decina di migliaia di anni risulta istantanea in un registro geologico con risoluzione di milioni di anni, e per questo le rocce la mostrano come un salto invece che come una rampa.

## Che cosa il modello non descrive {#limiti}

| Semplificazione del modello | Effetto |
|---|---|
| pozzo proporzionale al serbatoio | vero per la respirazione, falso per l'ossidazione del ferro |
| sorgente costante | la produzione dipende da nutrienti e luce |
| serbatoio unico e mescolato | gli oceani si stratificano |
| nessun ritardo nei flussi | la sepoltura del carbonio ha tempi propri |

La terza riga è la semplificazione più grave nel caso planetario: gli oceani profondi e quelli superficiali hanno avuto per un miliardo di anni composizioni diverse, e un modello a serbatoio unico non può rappresentarli.

Il registro del ciclo riporta il modello come primo strumento invece che come descrizione completa: fornisce gli ordini di grandezza e indica quali flussi vadano misurati, e la sua insufficienza diventa evidente appena i dati bastano a distinguere due compartimenti. Nei moduli quel momento è arrivato alla terza stagione, quando le misure separate nei due gruppi di moduli hanno mostrato differenze stabili di concentrazione, pari al tre per cento fra i moduli abitati e quelli tecnici. Da allora il bilancio giornaliero viene scritto per i due gruppi separatamente, e il valore complessivo resta come controllo.

## Domande {#esercizi}

::: esercizio Il valore di equilibrio [base]
Da che cosa dipende la quantità di ossigeno all'equilibrio?
>>> soluzione
Dal prodotto fra la sorgente e il tempo di residenza, $O_\infty=S\tau$: raddoppiare l'una o l'altro produce lo stesso effetto.
:::

::: esercizio Produzione senza accumulo [medio]
Come può la produzione crescere senza che il serbatoio aumenti?
>>> soluzione
Se i pozzi crescono nella stessa misura: con un pozzo indipendente $R$ che eguaglia la sorgente, tutto l'ossigeno prodotto viene consumato e il serbatoio resta vuoto, come sulla Terra prima di 2,45 miliardi di anni fa.
:::

::: esercizio Memoria breve [avanzato]
Perché un tempo di residenza di quattromila anni implica che l'atmosfera non conservi memoria del passato remoto?
>>> soluzione
Perché il serbatoio si riequilibra in pochi tempi di residenza: dopo cinque, cioè ventimila anni, la composizione dipende dal novantanove per cento dai flussi di quel momento. Su scala geologica l'atmosfera descrive quindi i flussi attuali, e per ricostruire quelli antichi servono le rocce invece dell'aria.
:::
