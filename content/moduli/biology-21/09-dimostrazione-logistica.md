---
id: m09
titolo: Dalla legge logistica alla curva a esse
sottotitolo: Derivazione della soluzione, del flesso e della velocità massima
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:arco
concetti: crescita logistica; capacità portante; punto di flesso; tasso specifico di crescita; crescita esponenziale
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §46.2; registro delle colture di {{colonia}}; Libro della galassia, capitolo «Crescita delle popolazioni microbiche», sezione Risorse limitate
c-gr: g/9.81
---

L'arco di roccia sul margine del cratere offre il punto da cui si osserva l'intero pianoro, e il programma vi tiene le esercitazioni di calcolo all'aperto, in tuta.

## Il punto di partenza {#partenza}

| Elemento | Espressione |
|---|---|
| equazione | $\mathrm dN/\mathrm dt=rN(1-N/K)$ |
| condizione iniziale | $N(0)=N_0$ |
| parametri | $r>0$, $K>0$, $0<N_0<K$ |
| incognita | $N(t)$ |

La prima riga differisce dalla legge esponenziale per il solo fattore fra parentesi, e tutta la dimostrazione consiste nel ricavare la conseguenza di quel fattore.

## La separazione delle variabili {#separazione}

| Passo | Risultato |
|---|---|
| separazione | $\mathrm dN/[N(1-N/K)]=r\,\mathrm dt$ |
| scomposizione in fratti semplici | $1/N+1/(K-N)$ |
| integrazione del primo membro | $\ln N-\ln(K-N)$ |
| integrazione del secondo | $rt+c$ |

La seconda riga è il passaggio chiave, perché la frazione iniziale si scompone nella somma di due termini integrabili separatamente.

| Verifica della scomposizione | Contenuto |
|---|---|
| somma dei due termini | $(K-N+N)/[N(K-N)]=K/[N(K-N)]$ |
| termine di partenza | $K/[N(K-N)]$ |
| coincidenza | verificata |

La terza riga chiude la verifica, e il registro delle colture richiede di eseguirla sempre, perché una scomposizione errata produce una soluzione plausibile e sbagliata.

## La soluzione {#soluzione}

| Passo | Risultato |
|---|---|
| esponenziazione | $N/(K-N)=Ae^{rt}$ |
| determinazione della costante | $A=N_0/(K-N_0)$ |
| soluzione esplicita | $N(t)=K/[1+(K/N_0-1)e^{-rt}]$ |
| limite per tempo grande | $N\to K$ |

L'ultima riga conferma che la capacità portante è il valore asintotico, raggiunto dall'esponenziale negativo che tende a zero.

| Verifica ai tempi piccoli | Contenuto |
|---|---|
| sviluppo per $N\ll K$ | $N\approx N_0e^{rt}$ |
| interpretazione | la crescita parte esponenziale |
| coerenza con il modello precedente | verificata |

La seconda riga mostra la relazione fra i due modelli: il logistico contiene l'esponenziale come caso limite per popolazioni piccole rispetto alla capacità.

## Il flesso e la velocità massima {#flesso}

| Passo | Risultato |
|---|---|
| velocità in funzione di $N$ | $rN(1-N/K)$, parabola in $N$ |
| annullamento | per $N=0$ e $N=K$ |
| massimo | nel vertice, $N=K/2$ |
| valore del massimo | $rK/4$ |

La terza riga individua il flesso della curva a esse, perché la velocità è massima quando la popolazione vale metà della capacità, e da lì in poi diminuisce.

| Passo | Risultato |
|---|---|
| condizione $N(t^*)=K/2$ | $1+(K/N_0-1)e^{-rt^*}=2$ |
| soluzione | $e^{rt^*}=K/N_0-1$ |
| tempo del flesso | $t^*=\ln(K/N_0-1)/r$ |

La terza riga mostra che il tempo del flesso dipende dal logaritmo del rapporto fra capacità e popolazione iniziale, quindi un inoculo dieci volte maggiore lo anticipa di $\ln 10/r$, cioè di 6,6 ore con il tasso dei reattori.

## Verifica numerica {#verifica}

| Grandezza | Valore calcolato | Valore misurato nel reattore |
|---|---|---|
| tempo del flesso | 32,9 ore | 34,1 |
| popolazione al flesso | 5,00×10⁸ | 5,2×10⁸ |
| velocità massima | 8,75×10⁷ all'ora | 8,1×10⁷ |
| popolazione a 40 ore | 9,23×10⁸ | 9,2×10⁸ |

Le quattro righe mostrano un accordo entro il dieci per cento, e lo scarto maggiore riguarda la velocità massima, che si ricava da una differenza fra conteggi successivi e ne amplifica l'incertezza.

| Fonte dello scarto | Contributo |
|---|---|
| latenza iniziale non inclusa nel modello | ritardo di circa 45 minuti |
| risposta ritardata alla densità | ritardo di circa 20 minuti |
| incertezza dei conteggi | 15 per cento sulla velocità |

La prima riga spiega gran parte della differenza nel tempo del flesso, e il registro delle colture prescrive di confrontare i dati con il modello traslando l'origine dei tempi alla fine della latenza.

## Le proprietà della curva {#proprieta}

| Proprietà | Contenuto |
|---|---|
| monotonia | crescente per ogni tempo, se $0<N_0<K$ |
| asintoti | zero per tempi molto negativi, capacità portante per tempi grandi |
| simmetria | la curva è simmetrica rispetto al flesso |
| derivata seconda | positiva prima del flesso, negativa dopo |

La terza riga è una proprietà che distingue il modello logistico da altre curve a esse usate in biologia, perché molte crescono e saturano senza essere simmetriche.

| Confronto fra modelli a esse | Simmetrico rispetto al flesso | Flesso |
|---|---|---|
| logistico | sì | a metà della capacità |
| di Gompertz | no | a circa il 37 per cento |
| esponenziale saturante | nessun flesso | non applicabile |

La seconda riga descrive il modello che la letteratura microbiologica preferisce per le curve di crescita reali, e il registro delle colture annota che la scelta fra i due si decide sulla posizione del flesso misurata invece che sulla comodità algebrica.

## Dalla curva ai parametri {#parametri}

| Grandezza da ricavare | Metodo |
|---|---|
| capacità portante | plateau della curva |
| tasso intrinseco | pendenza del tratto iniziale in scala logaritmica |
| popolazione iniziale | intercetta dello stesso tratto |
| tempo del flesso | punto di massima pendenza sulla curva lineare |

La quarta riga offre un controllo indipendente, perché il tempo del flesso calcolato dai primi tre parametri deve coincidere con quello letto sul grafico.

| Parametro nel ciclo 66 | Dal tratto iniziale | Dal flesso osservato |
|---|---|---|
| tasso intrinseco | 0,35 all'ora | 0,34 |
| capacità portante | 1,01×10⁹ | 1,04×10⁹ |

Le due righe mostrano un accordo entro il tre per cento, e questo è il criterio con cui il programma accetta un ciclo come descritto dal modello logistico.

## L'applicazione ai dati di {{colonia}} {#applicazione}

| Ciclo | Capacità portante | Tasso | Flesso calcolato | Flesso osservato |
|---|---|---|---|---|
| 63 | 8,2×10⁸ | 0,34 all'ora | 33,5 ore | 34,8 |
| 64 | 1,04×10⁹ | 0,36 | 32,1 | 33,2 |
| 66 | 1,01×10⁹ | 0,35 | 32,9 | 34,1 |

Le tre righe mostrano uno scarto costante di poco più di un'ora, pari alla latenza di ciascun ciclo, e questo conferma che la traslazione dell'origine dei tempi è la correzione corretta.

| Grandezza | Prima della traslazione | Dopo |
|---|---|---|
| scarto medio sul flesso | 1,2 ore | 0,1 |
| scarto medio sulla capacità portante | 3 per cento | 3 |
| scarto sulla velocità massima | 8 per cento | 8 |

Le ultime due righe restano invariate, perché la traslazione agisce sui tempi invece che sulle ampiezze, e gli scarti residui hanno origine nell'incertezza dei conteggi.

## Domande {#esercizi}

::: esercizio Il caso limite [base]
Che cosa diventa la legge logistica per popolazioni molto minori della capacità portante?
>>> soluzione
La legge esponenziale: il fattore $1-N/K$ vale quasi uno e l'equazione si riduce a $\mathrm dN/\mathrm dt=rN$, con soluzione $N\approx N_0e^{rt}$.
:::

::: esercizio L'inoculo e il flesso [medio]
Di quanto si anticipa il flesso decuplicando l'inoculo?
>>> soluzione
Di $\ln 10/r$: con $r=0{,}35$ all'ora il flesso si anticipa di 6,6 ore, perché il tempo del flesso dipende dal logaritmo del rapporto fra capacità portante e popolazione iniziale.
:::

::: esercizio La verifica della scomposizione [avanzato]
Perché il registro delle colture richiede di verificare sempre la scomposizione in fratti semplici?
>>> soluzione
Perché un errore in quel passaggio produce una soluzione dalla forma corretta e dai parametri sbagliati. La curva risultante resta crescente, limitata e a esse, quindi non appare anomala al confronto con i dati, e lo scarto si attribuisce facilmente a cause sperimentali. La verifica consiste nel risommare i due termini e confrontarli con la frazione di partenza, e richiede un solo passaggio algebrico.
:::
