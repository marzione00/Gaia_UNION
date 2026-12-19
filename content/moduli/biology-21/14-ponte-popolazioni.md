---
id: m14
titolo: Dalle colture microbiche alle popolazioni in generale
sottotitolo: Che cosa il modello logistico descrive al di fuori della microbiologia
tipo: ponte
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: crescita logistica; capacità portante; crescita esponenziale; punto di flesso; tasso specifico di crescita
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §46.2; R. M. May, Simple mathematical models with very complicated dynamics, Nature, 1976; Libro della galassia, capitolo «Crescita delle popolazioni microbiche», sezione Risorse limitate
c-gr: g/9.81
---

L'inselberg isolato al centro della pianura offre il punto di osservazione da cui si misura l'estensione del deposito eolico, e il programma vi conduce il confronto fra scale descritto in questo modulo.

## La stessa equazione, scale diverse {#scale}

| Sistema | Grandezza che cresce | Tempo caratteristico |
|---|---|---|
| coltura batterica | cellule per millilitro | ore |
| popolazione di insetti | individui | settimane |
| popolazione di mammiferi | individui | anni |
| diffusione di una tecnologia | utilizzatori | anni |
| reazione autocatalitica | concentrazione del prodotto | secondi o minuti |

Le cinque righe condividono la stessa equazione differenziale, perché in tutti i casi l'aumento è proporzionale alla quantità presente e al margine ancora disponibile.

| Elemento del modello | Significato microbiologico | Significato generale |
|---|---|---|
| tasso intrinseco | divisioni per cellula per ora | aumento relativo in assenza di limiti |
| capacità portante | biomassa che il nutrimento sostiene | massimo che l'ambiente sostiene |
| fattore limitante | frazione di nutrimento disponibile | frazione di capacità inutilizzata |

La terza riga mostra l'astrazione comune, e il registro delle colture annota che la traduzione funziona purché il limite agisca in proporzione alla quantità già presente.

## Dove il modello cambia significato {#cambia}

| Sistema | Meccanismo del limite |
|---|---|
| coltura batterica | esaurimento del nutrimento |
| popolazione animale | competizione, predazione, territorio |
| diffusione di una tecnologia | esaurimento dei potenziali utilizzatori |
| reazione autocatalitica | esaurimento del reagente |

Le quattro righe hanno in comune la forma e non il meccanismo, e questo comporta che i parametri ricavati da un sistema non abbiano interpretazione nell'altro.

| Grandezza | Coltura | Popolazione animale |
|---|---|---|
| capacità portante dopo l'arresto | diminuisce, per esaurimento | può restare costante per anni |
| recupero dopo un prelievo | immediato se resta nutrimento | lento, dipende dalla riproduzione |
| superamento transitorio | fino al nove per cento | talora molto maggiore, con collasso |

L'ultima riga descrive una differenza di comportamento rilevante, perché una popolazione animale che eccede la capacità portante può distruggere la risorsa e collassare sotto il livello iniziale.

## La versione a tempi discreti {#discreti}

| Elemento | Contenuto |
|---|---|
| forma | la popolazione di una generazione determina quella successiva |
| applicabilità | specie con generazioni separate |
| comportamento per tassi piccoli | convergenza alla capacità portante |
| comportamento per tassi grandi | oscillazioni, poi andamento irregolare |

La quarta riga descrive un risultato che il modello continuo non mostra, e la letteratura lo riporta come esempio di comportamento complesso generato da una regola semplice.

| Tasso nella versione discreta | Comportamento |
|---|---|
| sotto 2 | convergenza regolare |
| da 2 a 2,45 | oscillazione fra due valori |
| da 2,45 a 2,57 | raddoppi successivi del periodo |
| sopra 2,57 | andamento irregolare |

Le quattro righe descrivono il percorso verso il comportamento caotico, e il registro delle colture annota che nelle colture batteriche il caso non si presenta, perché le divisioni non sono sincrone.

## Perché le colture restano regolari {#regolari}

| Condizione | Nelle colture | Nelle popolazioni a generazioni separate |
|---|---|---|
| divisioni sincrone | assenti | presenti |
| risposta immediata alla densità | approssimativamente | con ritardo di una generazione |
| sovrapposizione fra generazioni | completa | assente |

La terza riga è la condizione che garantisce la regolarità, perché la sovrapposizione delle generazioni media le fluttuazioni e impedisce le oscillazioni.

| Esperimento concepibile | Esito atteso |
|---|---|
| coltura sincronizzata con generazioni separate | oscillazioni possibili |
| coltura ordinaria | convergenza regolare |
| coltura con ritardo artificiale nella risposta | oscillazioni possibili |

La terza riga descrive una prova che il programma ha eseguito su scala ridotta, introducendo un ritardo di sei ore nella regolazione del flusso in ingresso, e la popolazione ha oscillato per quattro cicli prima di assestarsi.

## Il caso delle reazioni autocatalitiche {#autocatalisi}

| Elemento | Reazione autocatalitica | Popolazione microbica |
|---|---|---|
| grandezza che cresce | concentrazione del prodotto | numero di cellule |
| meccanismo | il prodotto catalizza la propria formazione | la cellula produce cellule |
| limite | esaurimento del reagente | esaurimento del nutrimento |
| forma della curva | a esse | a esse |

Le quattro righe mostrano la corrispondenza più stretta fra tutti i casi considerati, perché in entrambi il prodotto della trasformazione è anche il suo agente.

| Grandezza | Reazione | Coltura |
|---|---|---|
| tempo caratteristico | secondi o minuti | ore |
| riproducibilità del profilo | elevata | elevata |
| dipendenza dalla temperatura | legge di Arrhenius | massimo a un ottimo |

L'ultima riga contiene la differenza, perché una reazione chimica accelera con la temperatura senza limite superiore, mentre un organismo ha un ottimo oltre il quale le proteine si denaturano.

## Che cosa non si trasferisce {#nontrasferisce}

| Grandezza | Trasferibile da un sistema all'altro |
|---|---|
| forma dell'equazione | sì |
| posizione del flesso | sì, a metà della capacità |
| valore del tasso intrinseco | no |
| valore della capacità portante | no |
| interpretazione del meccanismo limitante | no |

Le tre righe negative hanno la stessa causa: dipendono dalle proprietà del sistema particolare invece che dalla struttura della legge.

| Errore di trasferimento | Esempio |
|---|---|
| attribuire a una popolazione animale il recupero rapido di una coltura | il nutrimento non si reintegra allo stesso modo |
| attribuire a una coltura il collasso di una popolazione animale | il ritardo nella risposta è molto minore |
| dedurre la capacità portante dalla forma della curva | serve una misura del nutrimento |

L'ultima riga è l'errore che il programma di {{colonia}} ha commesso nella prima campagna, deducendo una capacità portante dalla forma dell'andamento invece che dall'analisi del carbonio disponibile.

## Domande {#esercizi}

::: esercizio La forma comune [base]
Che cosa accomuna una coltura batterica e la diffusione di una tecnologia?
>>> soluzione
La forma della legge: l'aumento è proporzionale alla quantità già presente e al margine ancora disponibile, quindi entrambe seguono una curva a esse.
:::

::: esercizio Il superamento della capacità [medio]
Perché una popolazione animale può superare la capacità portante molto più di una coltura?
>>> soluzione
Perché la risposta alla densità arriva con ritardo: gli individui nati prima dell'esaurimento della risorsa continuano a vivere e a consumarla. In una coltura il ritardo è di minuti e il superamento resta sotto il dieci per cento, mentre una popolazione animale può eccedere la capacità al punto da distruggere la risorsa e collassare.
:::

::: esercizio Perché le colture non oscillano [avanzato]
Perché il comportamento irregolare della versione discreta non si osserva nelle colture?
>>> soluzione
Perché quel comportamento richiede generazioni separate e una risposta ritardata di una generazione intera. In una coltura le cellule si dividono in momenti diversi, quindi le generazioni si sovrappongono e ogni fluttuazione viene mediata su una popolazione che contiene cellule in ogni stadio del ciclo. La risposta alla densità arriva inoltre entro minuti. Introducendo artificialmente un ritardo di sei ore nella regolazione del flusso, la popolazione ha mostrato oscillazioni per quattro cicli, e questo conferma che la causa è il ritardo invece della natura dell'organismo.
:::
