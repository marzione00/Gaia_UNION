---
id: m11
titolo: L'energia della stazione Dulo
sottotitolo: Un dialogo sul piano energetico di una stazione automatica, quando il consumo del riscaldatore è noto soltanto entro un intervallo; il piano nominale con il suo certificato, il piano ottimista che può scaricare la batteria, il piano protetto per ogni consumo ammesso e il prezzo, sorprendentemente piccolo, della sicurezza
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:stazione
concetti: aritmetica degli intervalli e scelte robuste; programmazione lineare e certificati; regioni ammissibili e convessità; grandezze, unità e scale
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Una regione costruita con semipiani», «Misure incerte e calcoli con intervalli» e «Una scelta che resiste all'incertezza», e problema AV-P02.07; il dialogo è di fantasia
---
## La scena {#scena}

La Stazione meteorologica Dulo vive di una batteria che ogni giorno può cedere al più 10 kWh. L'energia serve soprattutto a due cose: il riscaldatore che tiene in temperatura gli strumenti e la trasmissione dei dati verso la colonia {{colonia}}. Lamberto Lucchesini deve programmare la stazione per il prossimo inverno e ha portato i numeri nella sala della scuola, dove lo aspettano Romilda Ferracuti, Fosca Benvenuti e Agenore Mancinelli, che dalla miniera usa i dati della stazione per pianificare i turni all'aperto.

## Il dialogo {#dialogo}

**Lamberto.** Le variabili sono due: $x$, le ore di riscaldatore al giorno, e $y$, le ore di trasmissione. Ogni ora di trasmissione consuma 1 kWh. Le ore utili per le due attività insieme sono al più 7, perché nelle altre la stazione deve restare in attesa. A ogni ora di riscaldatore do un valore 4, perché protegge gli strumenti, e a ogni ora di trasmissione un valore 3.

**Fosca.** E quanto consuma il riscaldatore?

**Lamberto.** È il problema. Dipende dalla temperatura dell'aria, e d'inverno varia fra 1,5 e 2,5 kWh all'ora. Il valore medio è 2.

**Romilda.** Allora cominciamo dal piano nominale, con 2 kWh. I vincoli sono $x\ge0$, $y\ge0$, $x+y\le7$ e $2x+y\le10$. La regione ammessa ha i vertici $(0;0)$, $(5;0)$, $(3;4)$ e $(0;7)$.

**Agenore.** Il valore $4x+3y$ nei vertici fa 0, 20, 24 e 21. Il migliore è $(3;4)$: tre ore di riscaldatore e quattro di trasmissione, valore 24.

**Romilda.** E il certificato. Prendo due volte il vincolo delle ore e una volta quello dell'energia: $2\,(x+y)+(2x+y)=4x+3y\le2\cdot7+10=24$. Nessun piano ammesso supera 24.

**Fosca.** Ma il piano è ammesso soltanto se il riscaldatore consuma davvero 2. Con 2,5 kWh all'ora, tre ore di riscaldatore e quattro di trasmissione consumano $7{,}5+4=11{,}5$ kWh, più dei 10 disponibili.

**Lamberto.** E la batteria si scarica prima dell'alba. Gli strumenti restano al freddo per qualche ora.

**Agenore.** Allora prendiamo il consumo più basso, 1,5. Il vincolo diventa $1{,}5x+y\le10$, la regione si allarga, e il vertice migliore è $(6;1)$, con valore 27. Guadagniamo tre punti.

**Romilda.** Questo piano chiede che il vincolo valga per almeno un consumo ammesso, quello più favorevole. Fosca, che cosa succede se il consumo è 2,5?

**Fosca.** Sei ore di riscaldatore consumano 15 kWh, più l'ora di trasmissione: 16 su 10. È il piano peggiore di tutti, se l'inverno è freddo.

**Romilda.** La differenza sta in due parole. Chiedere che il vincolo valga per qualche consumo ammesso dà la regione più grande e le promesse più belle. Chiedere che valga per ogni consumo ammesso dà una regione più piccola, ma qualunque piano al suo interno funziona comunque vada.

**Lamberto.** E come si scrive «per ogni»? I valori ammessi sono infiniti.

**Romilda.** Poiché $x$ è positivo o nullo, il consumo $ax$ cresce con $a$. Il vincolo $ax+y\le10$ vale per ogni $a$ fra 1,5 e 2,5 esattamente quando vale per il valore più sfavorevole, $a=2{,}5$. Infiniti vincoli si riducono a uno solo: $2{,}5x+y\le10$.

**Fosca.** E se $x$ potesse essere negativo?

**Romilda.** Qui non può, sono ore. Ma in un problema in cui una variabile può avere entrambi i segni, il caso peggiore dipende dal segno: con $a$ fra $2-\delta$ e $2+\delta$, il vincolo per ogni $a$ diventa $2x+\delta|x|+y\le10$. Il valore assoluto sceglie da sé l'estremo sfavorevole.

**Agenore.** Torniamo alla stazione. Con $2{,}5x+y\le10$ e $x+y\le7$ i vertici sono $(0;0)$, $(4;0)$, $(2;5)$ e $(0;7)$. I valori fanno 0, 16, 23 e 21.

**Lamberto.** Il piano protetto è $(2;5)$: due ore di riscaldatore e cinque di trasmissione, valore 23. Con il consumo massimo usa $5+5=10$ kWh, esattamente la batteria. Con consumi minori avanza energia.

**Romilda.** Anche questo ha il suo certificato. Cerco moltiplicatori $u$ per le ore e $v$ per l'energia con $u+2{,}5v=4$ e $u+v=3$: viene $v=\tfrac23$ e $u=\tfrac73$. Il limite è $\tfrac73\cdot7+\tfrac23\cdot10=\tfrac{69}{3}=23$. Nessun piano protetto fa meglio.

**Fosca.** Quindi la sicurezza costa un punto su 24. Mi aspettavo molto di più.

**Agenore.** Dipende dai numeri. Qui il vincolo delle ore limita già molto, e il piano protetto sposta soltanto un'ora dal riscaldatore alla trasmissione.

**Romilda.** Ed è un caso fortunato. Se il consumo variasse molto di più, o se il riscaldatore avesse un valore molto più alto della trasmissione, il prezzo crescerebbe. Il punto è che il prezzo si calcola: si risolve il problema nominale, si risolve quello protetto, e si confrontano i due certificati.

**Lamberto.** Resta un dubbio. Se l'inverno è mite, il piano protetto spreca energia.

**Romilda.** Spreca la differenza fra il caso peggiore e il caso reale, e la stazione può usare l'avanzo il giorno dopo. Un piano che rischia di lasciare gli strumenti al freddo, invece, perde dati che nessuno potrà recuperare. La scelta fra i due criteri dipende da quanto costa un errore in ciascuna direzione, e va dichiarata.

**Fosca.** E l'intervallo da 1,5 a 2,5, chi l'ha deciso?

**Lamberto.** Le misure degli ultimi tre inverni, con un margine. Se l'intervallo fosse sbagliato, anche il piano protetto lo sarebbe. La robustezza vale dentro l'incertezza che abbiamo dichiarato.

**Agenore.** Un'ultima cosa. Se il prossimo inverno fosse eccezionale e il consumo superasse 2,5?

**Romilda.** Allora il piano protetto potrebbe non bastare, e la stazione dovrebbe ridurre le ore di riscaldatore. Conviene prevederlo nel programma: se la batteria scende sotto una soglia, la trasmissione si riduce per prima.

**Lamberto.** Lo scrivo come regola, accanto all'intervallo dichiarato.

## Che cosa resta {#bilancio}

Quando un coefficiente è noto soltanto entro un intervallo, la regione ammessa dipende da come si legge il vincolo: per qualche valore ammesso oppure per ogni valore ammesso. La prima lettura promette di più e può fallire; la seconda è più prudente e funziona in ogni caso previsto. Con variabili non negative il vincolo per ogni valore si riduce al valore più sfavorevole; con variabili di segno qualsiasi compare un valore assoluto. Il piano nominale e quello protetto si risolvono con gli stessi strumenti, e i loro certificati misurano il prezzo della sicurezza, che va confrontato con il costo di un errore. Lamberto programma la stazione con il piano protetto.

## Domande di controllo {#controllo}

::: esercizio Un intervallo più largo [avanzato]
Se il consumo del riscaldatore variasse fra 1,5 e 3 kWh all'ora, quale sarebbe il piano protetto e il suo valore?
>>> soluzione
Con $3x+y\le10$ e $x+y\le7$: l'intersezione è $x=1{,}5$, $y=5{,}5$, valore $6+16{,}5=22{,}5$. Gli altri vertici, $(\tfrac{10}3;0)$ e $(0;7)$, danno circa 13,3 e 21. Il piano protetto è $(1{,}5;5{,}5)$.
:::

::: esercizio Il caso del segno qualsiasi [avanzato]
Con $a$ fra $2-\delta$ e $2+\delta$, verifica che $ax+y\le10$ per ogni $a$ ammesso equivale a $2x+\delta|x|+y\le10$, distinguendo i casi $x\ge0$ e $x<0$.
>>> soluzione
Per $x\ge0$ il massimo di $ax$ si ha con $a=2+\delta$: $2x+\delta x=2x+\delta|x|$. Per $x<0$ si ha con $a=2-\delta$: $2x-\delta x=2x+\delta|x|$. In entrambi i casi il vincolo più severo è $2x+\delta|x|+y\le10$.
:::

::: esercizio Il certificato nominale [avanzato]
Nel piano nominale, verifica che i moltiplicatori 2 e 1 soddisfano le condizioni del certificato e che i vincoli corrispondenti sono attivi nel vertice ottimo.
>>> soluzione
Coefficienti: $2\cdot1+1\cdot2=4$ per $x$ e $2\cdot1+1\cdot1=3$ per $y$, uguali a quelli del valore. Nel vertice $(3;4)$: $3+4=7$ e $6+4=10$, entrambi attivi.
:::
