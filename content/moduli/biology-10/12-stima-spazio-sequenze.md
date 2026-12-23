---
id: m12
titolo: Quante sequenze bisogna provare
sottotitolo: Stimare la densità delle molecole funzionali nello spazio delle sequenze
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: spazio delle sequenze; aptamero; evoluzione in provetta; ribozima polimerasi
fonti: D. S. Wilson, J. W. Szostak, Annual Review of Biochemistry 68, 611 (1999); J. Attwater et al., Nature Chemistry 5, 1011 (2013); Libro della galassia, capitolo «Il mondo a RNA», sezione L'evoluzione in provetta
c-gr: g/9.81
---

Il frammento di meteorite ferroso esposto accanto all'ingresso del laboratorio pesa quattrocento chilogrammi, e Lena Vogt lo usa come unità di confronto nelle stime di massa che aprono questo modulo.

## Il problema {#problema}

Una libreria di selezione contiene al massimo $10^{15}$ molecole, mentre lo spazio delle sequenze di lunghezza cento contiene $4^{100}$ possibilità.

Il rapporto fra i due numeri è talmente piccolo che la selezione sembrerebbe impossibile, eppure funziona regolarmente.

La stima che segue spiega perché.

## Prima stima: la massa dello spazio {#massa}

Una molecola di RNA di cento nucleotidi ha massa molare di circa 32 000 g/mol, cioè $5{,}3\times10^{-20}$ grammi.

Per avere una copia di ciascuna delle $4^{100} = 1{,}6\times10^{60}$ sequenze servirebbe una massa di

$$m = 1{,}6\times10^{60} \times 5{,}3\times10^{-20}\ \text{g} = 8{,}5\times10^{40}\ \text{g} = 8{,}5\times10^{37}\ \text{kg}$$

| Confronto | Massa |
|---|---|
| libreria completa di 100-meri | 8,5×10³⁷ kg |
| {{pianeta}} | 1,1×10²⁵ kg |
| Sole | 2,0×10³⁰ kg |
| Via Lattea in stelle | 2,4×10⁴¹ kg |

La prima riga vale più di quaranta milioni di Soli, cioè un terzo di millesimo della massa stellare della Galassia, quindi un campionamento completo è fuori discussione per qualunque lunghezza interessante.

Il frammento di meteorite, in questo confronto, corrisponde a $7{,}5\times10^{24}$ molecole di RNA, cioè a una libreria venticinque miliardi di volte più grande di quella del laboratorio e comunque infinitesima rispetto allo spazio.

## Seconda stima: la densità dei funzionali {#densita}

La domanda utile è un'altra: quante sequenze, fra tutte, hanno la funzione cercata.

Il metodo sperimentale consiste nel selezionare da librerie di dimensione crescente e contare quante molecole funzionali emergono.

| Dimensione della libreria | Aptameri trovati per l'ATP | Frequenza stimata |
|---|---|---|
| 10¹¹ | 0 | minore di 10⁻¹¹ |
| 10¹³ | 2 | 2×10⁻¹³ |
| 10¹⁴ | 17 | 1,7×10⁻¹³ |
| 10¹⁵ | 160 | 1,6×10⁻¹³ |

Le ultime tre righe concordano su una frequenza di circa due su dieci alla tredici, cioè una sequenza funzionale ogni cinquemila miliardi.

| Funzione cercata | Frequenza misurata |
|---|---|
| aptamero per ATP | 2×10⁻¹³ |
| aptamero per un colorante | 10⁻¹⁰ |
| ligasi di RNA | 10⁻¹³ |
| polimerasi di RNA rudimentale | minore di 10⁻¹⁵ |

La frequenza dipende da quanto la funzione è esigente: legare una molecola piccola è facile, catalizzare una reazione è difficile, copiare una catena è difficilissimo.

## Terza stima: perché la selezione funziona {#funziona}

Con frequenza $f$ e libreria di $N$ molecole, il numero atteso di funzionali vale $fN$.

$$f N = 2\times10^{-13} \times 3\times10^{14} = 60$$

Sessanta molecole funzionali su trecentomila miliardi: pochissime, e abbastanza perché la selezione le trovi, perché la colonna di affinità trattiene quelle e lascia andare le altre.

Il punto concettuale è che lo spazio delle sequenze contiene isole funzionali numerose invece di un unico picco: non serve trovare la sequenza migliore, basta trovarne una qualunque fra molte equivalenti.

| Immagine dello spazio | Conseguenza per la selezione |
|---|---|
| un solo picco in un deserto | selezione impossibile |
| molte isole sparse | selezione possibile con librerie grandi |
| isole connesse da creste | miglioramento graduale possibile |

La terza riga descrive la situazione reale: una volta trovata un'isola, mutazioni successive permettono di salire verso la cima, e questo è il motivo per cui i cicli di selezione con errore funzionano.

## Quarta stima: il tempo prebiotico {#tempo}

La stessa aritmetica si applica a uno stagno.

| Grandezza | Valore stimato |
|---|---|
| volume di uno stagno | 10⁶ L |
| concentrazione di RNA | 10⁻⁶ mol/L |
| molecole di RNA presenti | 6×10²³ |
| frequenza di una ligasi | 10⁻¹³ |
| ligasi attese nello stagno | 6×10¹⁰ |

L'ultima riga mostra che uno stagno con RNA a concentrazione micromolare conterrebbe decine di miliardi di ligasi, cioè molte più di quante ne serviranno.

Il collo di bottiglia prebiotico sta quindi altrove, nella sintesi dell'RNA a quella concentrazione, e il modulo sui limiti vi ritorna.

## Il bilancio di uno stagno {#bilancio}

La stima precedente mostra che le sequenze funzionali sarebbero numerose in uno stagno con RNA a concentrazione micromolare, e lascia aperta la domanda se quella concentrazione sia raggiungibile.

| Grandezza | Valore assunto |
|---|---|
| volume dello stagno | 10⁶ L, cioè 1 000 m³ |
| superficie, con un metro di profondità | 1 000 m² |
| concentrazione obiettivo di 100-meri | 10⁻⁶ mol/L |
| molecole corrispondenti | 6,0×10²³, cioè una mole |
| nucleotidi necessari | 100 mol |
| massa di RNA corrispondente | 32 kg |

L'ultima riga è un numero sorprendentemente piccolo: trentadue chilogrammi di RNA in mille metri cubi d'acqua bastano a rendere probabile la presenza di decine di miliardi di ribozimi.

Il problema è il tempo necessario ad accumularli.

| Grandezza | Valore assunto |
|---|---|
| arrivo di precursori dall'atmosfera | 10⁻³ mol per metro quadrato all'anno |
| apporto totale allo stagno | 1 mol di nucleotidi all'anno |
| tempo per accumulare 100 mol | 100 anni |
| tempo di dimezzamento dell'RNA a 0 °C | 4 anni |
| vita media corrispondente | 5,8 anni |

Le ultime due righe cambiano il risultato, perché l'RNA si degrada mentre si accumula.

In regime stazionario la quantità presente vale l'apporto annuo moltiplicato per la vita media, cioè

$$n = 1\ \text{mol/anno} \times 5{,}8\ \text{anni} = 5{,}8\ \text{mol}$$

Il valore è il cinque e otto per cento dell'obiettivo, quindi uno stagno alimentato soltanto dall'atmosfera resterebbe diciassette volte sotto la concentrazione richiesta.

La via d'uscita è l'evaporazione: ridurre il volume di diciassette volte porta la concentrazione al valore voluto, e per uno stagno poco profondo in un clima secco quel fattore si raggiunge in una stagione.

Lena Vogt osserva che la stima inverte la gerarchia abituale dei problemi: la rarità delle sequenze funzionali, che sembra l'ostacolo più grande, si rivela secondaria, mentre la degradazione dell'RNA, che sembra un dettaglio chimico, fissa da sola la concentrazione raggiungibile.

## Domande {#esercizi}

::: esercizio La libreria completa [base]
Quante molecole servirebbero per avere una copia di ogni sequenza di 40 nucleotidi?
>>> soluzione
$4^{40} = 1{,}2\times10^{24}$ molecole, cioè circa due moli, con una massa di circa ventisei chilogrammi: fattibile in linea di principio, su scala industriale.
:::

::: esercizio I funzionali attesi [medio]
Con frequenza 10⁻¹³ e libreria di 10¹⁴ molecole, quante molecole funzionali ci si attende, e che cosa cambia con 10¹² molecole?
>>> soluzione
Con 10¹⁴ se ne attendono 10, un numero sufficiente perché la selezione riesca. Con 10¹² se ne attende 0,1, quindi nove esperimenti su dieci non troverebbero nulla.
:::

::: esercizio Isole e creste [avanzato]
Perché la struttura dello spazio delle sequenze decide se la selezione possa migliorare una molecola trovata?
>>> soluzione
Perché il miglioramento procede per mutazioni singole, quindi richiede che esistano sequenze migliori a distanza di una o due sostituzioni da quella trovata. Se le sequenze funzionali fossero isolate, ogni mutante di una molecola attiva sarebbe inattivo, e la selezione con errore distruggerebbe l'attività invece di migliorarla: l'unica strategia sarebbe campionare librerie sempre più grandi.
:::
