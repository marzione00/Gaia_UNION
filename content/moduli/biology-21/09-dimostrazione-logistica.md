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

::: figura libro-logistica
{"w":740,"h":285,"items":[{"t":"axes","o":[70,250],"x":[640,"tempo"],"y":[225,"popolazione N"],"sx":18,"sy":2.1,"xt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"],[30,"30"]],"yt":[[0,"0"],[25,"25"],[50,"50"],[75,"75"],[100,"100"]]},{"t":"line","p":[70,40.0,610,40.0],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[610,32.0],"s":"capacità portante K = 100","c":"muted","size":10,"a":"end"},{"t":"plot","o":[70,250],"sx":18,"sy":2.1,"pts":[[0.0,10.0],[0.2,10.1814455],[0.4,10.3658041],[0.6,10.5531087],[0.8,10.7433921],[1.0,10.936687],[1.2,11.1330259],[1.4,11.3324411],[1.6,11.5349645],[1.8,11.7406281],[2.0,11.9494632],[2.2,12.1615011],[2.4,12.3767726],[2.6,12.5953083],[2.8,12.8171382],[3.0,13.042292],[3.2,13.270799],[3.4,13.5026878],[3.6,13.7379868],[3.8,13.9767235],[4.0,14.2189251],[4.2,14.4646181],[4.4,14.7138283],[4.6,14.9665808],[4.8,15.2229001],[5.0,15.4828099],[5.2,15.746333],[5.4,16.0134916],[5.6,16.2843069],[5.8,16.5587991],[6.0,16.8369876],[6.2,17.1188909],[6.4,17.4045263],[6.6,17.6939102],[6.8,17.9870578],[7.0,18.2839833],[7.2,18.5846997],[7.4,18.8892186],[7.6,19.1975507],[7.8,19.5097051],[8.0,19.8256899],[8.2,20.1455115],[8.4,20.4691751],[8.6,20.7966846],[8.8,21.1280422],[9.0,21.4632487],[9.2,21.8023032],[9.4,22.1452036],[9.6,22.4919458],[9.8,22.8425242],[10.0,23.1969317],[10.2,23.5551592],[10.4,23.917196],[10.6,24.2830296],[10.8,24.6526459],[11.0,25.0260286],[11.2,25.4031599],[11.4,25.7840199],[11.6,26.1685868],[11.8,26.5568372],[12.0,26.9487452],[12.2,27.3442835],[12.4,27.7434225],[12.6,28.1461306],[12.8,28.5523743],[13.0,28.9621181],[13.2,29.3753245],[13.4,29.7919537],[13.6,30.2119642],[13.8,30.6353122],[14.0,31.0619522],[14.2,31.4918361],[14.4,31.9249144],[14.6,32.361135],[14.8,32.8004442],[15.0,33.2427862],[15.2,33.6881029],[15.4,34.1363347],[15.6,34.5874197],[15.8,35.0412941],[16.0,35.4978923],[16.2,35.9571468],[16.4,36.4189882],[16.6,36.8833452],[16.8,37.3501449],[17.0,37.8193125],[17.2,38.2907715],[17.4,38.7644437],[17.6,39.2402495],[17.8,39.7181075],[18.0,40.1979347],[18.2,40.6796469],[18.4,41.1631583],[18.6,41.6483818],[18.8,42.1352288],[19.0,42.6236098],[19.2,43.1134339],[19.4,43.6046091],[19.6,44.0970423],[19.8,44.5906396],[20.0,45.085306],[20.2,45.5809459],[20.4,46.0774625],[20.6,46.5747588],[20.8,47.0727369],[21.0,47.5712984],[21.2,48.0703445],[21.4,48.5697758],[21.6,49.069493],[21.8,49.5693962],[22.0,50.0693855],[22.2,50.569361],[22.4,51.0692225],[22.6,51.5688704],[22.8,52.0682048],[23.0,52.5671263],[23.2,53.0655358],[23.4,53.5633345],[23.6,54.0604242],[23.8,54.5567072],[24.0,55.0520865],[24.2,55.5464658],[24.4,56.0397495],[24.6,56.5318429],[24.8,57.0226524],[25.0,57.5120851],[25.2,58.0000495],[25.4,58.4864548],[25.6,58.9712119],[25.8,59.4542326],[26.0,59.9354302],[26.2,60.4147193],[26.4,60.8920159],[26.6,61.3672377],[26.8,61.8403036],[27.0,62.3111344],[27.2,62.7796524],[27.4,63.2457815],[27.6,63.7094476],[27.8,64.1705781],[28.0,64.6291022],[28.2,65.0849512],[28.4,65.5380579],[28.6,65.9883573],[28.8,66.4357861],[29.0,66.8802832],[29.2,67.3217891],[29.4,67.7602466],[29.6,68.1956005],[29.8,68.6277973],[30.0,69.0567858]],"c":"force","w":2.6},{"t":"plot","o":[70,250],"sx":18,"sy":2.1,"pts":[[0.0,10.0],[0.2,10.5531087],[0.4,11.1330259],[0.6,11.7406281],[0.8,12.3767726],[1.0,13.042292],[1.2,13.7379868],[1.4,14.4646181],[1.6,15.2229001],[1.8,16.0134916],[2.0,16.8369876],[2.2,17.6939102],[2.4,18.5846997],[2.6,19.5097051],[2.8,20.4691751],[3.0,21.4632487],[3.2,22.4919458],[3.4,23.5551592],[3.6,24.6526459],[3.8,25.7840199],[4.0,26.9487452],[4.2,28.1461306],[4.4,29.3753245],[4.6,30.6353122],[4.8,31.9249144],[5.0,33.2427862],[5.2,34.5874197],[5.4,35.9571468],[5.6,37.3501449],[5.8,38.7644437],[6.0,40.1979347],[6.2,41.6483818],[6.4,43.1134339],[6.6,44.5906396],[6.8,46.0774625],[7.0,47.5712984],[7.2,49.069493],[7.4,50.569361],[7.6,52.0682048],[7.8,53.5633345],[8.0,55.0520865],[8.2,56.5318429],[8.4,58.0000495],[8.6,59.4542326],[8.8,60.8920159],[9.0,62.3111344],[9.2,63.7094476],[9.4,65.0849512],[9.6,66.4357861],[9.8,67.7602466],[10.0,69.0567858],[10.2,70.3240193],[10.4,71.560728],[10.6,72.7658574],[10.8,73.9385171],[11.0,75.0779775],[11.2,76.1836658],[11.4,77.2551603],[11.6,78.2921844],[11.8,79.2945988],[12.0,80.2623937],[12.2,81.1956801],[12.4,82.0946812],[12.6,82.9597226],[12.8,83.7912236],[13.0,84.5896874],[13.2,85.3556922],[13.4,86.0898823],[13.6,86.7929592],[13.8,87.4656736],[14.0,88.1088172],[14.2,88.7232153],[14.4,89.3097201],[14.6,89.8692039],[14.8,90.4025533],[15.0,90.9106638],[15.2,91.3944344],[15.4,91.8547637],[15.6,92.2925457],[15.8,92.7086659],[16.0,93.1039988],[16.2,93.4794044],[16.4,93.8357268],[16.6,94.1737912],[16.8,94.4944031],[17.0,94.7983466],[17.2,95.0863829],[17.4,95.3592503],[17.6,95.617663],[17.8,95.8623108],[18.0,96.0938588],[18.2,96.3129476],[18.4,96.520193],[18.6,96.7161866],[18.8,96.9014956],[19.0,97.0766635],[19.2,97.2422105],[19.4,97.3986338],[19.6,97.5464086],[19.8,97.6859882],[20.0,97.8178051],[20.2,97.9422713],[20.4,98.059779],[20.6,98.1707018],[20.8,98.2753946],[21.0,98.374195],[21.2,98.4674234],[21.4,98.5553844],[21.6,98.6383668],[21.8,98.7166445],[22.0,98.7904773],[22.2,98.8601115],[22.4,98.9257804],[22.6,98.9877048],[22.8,99.0460939],[23.0,99.1011458],[23.2,99.1530476],[23.4,99.2019767],[23.6,99.2481005],[23.8,99.2915775],[24.0,99.3325575],[24.2,99.3711819],[24.4,99.4075845],[24.6,99.4418915],[24.8,99.4742224],[25.0,99.5046896],[25.2,99.5333996],[25.4,99.5604529],[25.6,99.5859441],[25.8,99.6099628],[26.0,99.6325934],[26.2,99.6539154],[26.4,99.6740041],[26.6,99.6929303],[26.8,99.710761],[27.0,99.727559],[27.2,99.7433841],[27.4,99.7582921],[27.6,99.772336],[27.8,99.7855657],[28.0,99.7980282],[28.2,99.8097677],[28.4,99.8208261],[28.6,99.8312428],[28.8,99.8410548],[29.0,99.8502972],[29.2,99.8590029],[29.4,99.8672031],[29.6,99.8749269],[29.8,99.882202],[30.0,99.8890544]],"c":"force2","w":2.6},{"t":"plot","o":[70,250],"sx":18,"sy":2.1,"pts":[[0.0,10.0],[0.2,11.1330259],[0.4,12.3767726],[0.6,13.7379868],[0.8,15.2229001],[1.0,16.8369876],[1.2,18.5846997],[1.4,20.4691751],[1.6,22.4919458],[1.8,24.6526459],[2.0,26.9487452],[2.2,29.3753245],[2.4,31.9249144],[2.6,34.5874197],[2.8,37.3501449],[3.0,40.1979347],[3.2,43.1134339],[3.4,46.0774625],[3.6,49.069493],[3.8,52.0682048],[4.0,55.0520865],[4.2,58.0000495],[4.4,60.8920159],[4.6,63.7094476],[4.8,66.4357861],[5.0,69.0567858],[5.2,71.560728],[5.4,73.9385171],[5.6,76.1836658],[5.8,78.2921844],[6.0,80.2623937],[6.2,82.0946812],[6.4,83.7912236],[6.6,85.3556922],[6.8,86.7929592],[7.0,88.1088172],[7.2,89.3097201],[7.4,90.4025533],[7.6,91.3944344],[7.8,92.2925457],[8.0,93.1039988],[8.2,93.8357268],[8.4,94.4944031],[8.6,95.0863829],[8.8,95.617663],[9.0,96.0938588],[9.2,96.520193],[9.4,96.9014956],[9.6,97.2422105],[9.8,97.5464086],[10.0,97.8178051],[10.2,98.059779],[10.4,98.2753946],[10.6,98.4674234],[10.8,98.6383668],[11.0,98.7904773],[11.2,98.9257804],[11.4,99.0460939],[11.6,99.1530476],[11.8,99.2481005],[12.0,99.3325575],[12.2,99.4075845],[12.4,99.4742224],[12.6,99.5333996],[12.8,99.5859441],[13.0,99.6325934],[13.2,99.6740041],[13.4,99.710761],[13.6,99.7433841],[13.8,99.772336],[14.0,99.7980282],[14.2,99.8208261],[14.4,99.8410548],[14.6,99.8590029],[14.8,99.8749269],[15.0,99.8890544],[15.2,99.9015877],[15.4,99.9127064],[15.6,99.9225699],[15.8,99.9313197],[16.0,99.9390813],[16.2,99.9459662],[16.4,99.9520734],[16.6,99.9574906],[16.8,99.9622957],[17.0,99.9665579],[17.2,99.9703384],[17.4,99.9736916],[17.6,99.9766659],[17.8,99.9793039],[18.0,99.9816438],[18.2,99.9837192],[18.4,99.9855599],[18.6,99.9871926],[18.8,99.9886407],[19.0,99.9899251],[19.2,99.9910642],[19.4,99.9920746],[19.6,99.9929708],[19.8,99.9937656],[20.0,99.9944705],[20.2,99.9950958],[20.4,99.9956503],[20.6,99.9961421],[20.8,99.9965784],[21.0,99.9969653],[21.2,99.9973084],[21.4,99.9976128],[21.6,99.9978827],[21.8,99.9981221],[22.0,99.9983345],[22.2,99.9985228],[22.4,99.9986899],[22.6,99.998838],[22.8,99.9989694],[23.0,99.9990859],[23.2,99.9991893],[23.4,99.999281],[23.6,99.9993623],[23.8,99.9994344],[24.0,99.9994984],[24.2,99.9995551],[24.4,99.9996054],[24.6,99.99965],[24.8,99.9996896],[25.0,99.9997247],[25.2,99.9997558],[25.4,99.9997834],[25.6,99.9998079],[25.8,99.9998296],[26.0,99.9998489],[26.2,99.999866],[26.4,99.9998811],[26.6,99.9998946],[26.8,99.9999065],[27.0,99.9999171],[27.2,99.9999265],[27.4,99.9999348],[27.6,99.9999421],[27.8,99.9999487],[28.0,99.9999545],[28.2,99.9999596],[28.4,99.9999642],[28.6,99.9999682],[28.8,99.9999718],[29.0,99.999975],[29.2,99.9999778],[29.4,99.9999804],[29.6,99.9999826],[29.8,99.9999845],[30.0,99.9999863]],"c":"force3","w":2.6},{"t":"text","p":[137.6,128.2],"s":"r = 0,6","c":"force3","size":11,"a":"end"},{"t":"text","p":[294,97.4],"s":"r = 0,3","c":"force2","size":11,"a":"start"},{"t":"text","p":[528,145.2],"s":"r = 0,1","c":"force","size":11,"a":"start"},{"t":"circle","p":[201.8,145.0,5],"c":"force2"},{"t":"text","p":[211.8,149.0],"s":"flesso, N = K/2","c":"ax","size":10,"a":"start"}]}
---
Crescita logistica con capacità portante $K=100$ e popolazione iniziale $N_0=10$, per tre valori del tasso intrinseco $r$, in unità di tempo arbitrarie. Il punto segna il flesso della curva con $r=0{,}3$, a metà della capacità, dove la crescita è più veloce.
:::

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
