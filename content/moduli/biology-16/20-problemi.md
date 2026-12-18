---
id: m20
titolo: Problemi
sottotitolo: Esercizi su decadimento, isocrone, isotopi del carbonio e criteri di biogenicità
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: decadimento radioattivo; tempo di dimezzamento; costante di decadimento; nuclide padre; nuclide figlio; datazione radiometrica; isocrona; sistema chiuso; zircone; rapporto isotopico; frazionamento isotopico; delta carbonio tredici; processo abiotico; criterio di biogenicità; contesto geologico
fonti: G. Faure, T. M. Mensing, Isotopes: Principles and Applications, 3ª ed., esercizi dei capitoli 4-5; J. R. Morris et al., Biology: How Life Works, 2ª ed., §22.6; Libro della galassia, capitolo «Le prime tracce della vita e il tempo geologico», sezione Esercizi
c-gr: g/9.81
c-dayh: dayH
---

Il relitto del modulo di discesa, conservato a due chilometri da {{colonia}}, ospita la postazione in cui il programma fa svolgere gli esercizi di fine capitolo.

## I dati di riferimento {#dati}

| Sistema | Tempo di dimezzamento |
|---|---|
| carbonio-14 | 5 730 anni |
| uranio-torio, torio-230 | 75 400 anni |
| potassio-40 | 1,25 Ga |
| uranio-235 | 0,704 Ga |
| uranio-238 | 4,47 Ga |
| rubidio-87 | 49,6 Ga |

La prima riga e l'ultima differiscono di sette ordini di grandezza, e la scelta del sistema dipende per intero dall'intervallo da misurare.

| Formula | Espressione |
|---|---|
| decadimento | $P(t)=P_0\mathrm e^{-\lambda t}$ |
| dimezzamento | $t_{1/2}=\ln 2/\lambda$ |
| età da rapporto | $t=(t_{1/2}/\ln 2)\ln(1+D/P)$ |
| età da pendenza | $t=(t_{1/2}/\ln 2)\ln(1+m)$ |
| scostamento isotopico | $\delta^{13}\mathrm C=(R/R_\text{st}-1)\cdot 1000$ |

L'ultima riga usa come standard $R_\text{st}=0{,}011113$, lo stesso valore adottato dal quaderno delle età.

## Le tabelle degli esercizi {#tabelle}

| Campione | Sistema | Rapporto figlio su padre |
|---|---|---|
| A, colata | potassio-argon | 0,082 |
| B, zircone | uranio-238 e piombo-206 | 0,72 |
| C, zircone, stesso grano | uranio-235 e piombo-207 | 0,72 |
| D, crosta | uranio-torio | 0,65 |

Le righe B e C riguardano lo stesso cristallo misurato con i due sistemi dell'uranio, e il confronto fra le età che ne derivano è oggetto di uno degli esercizi.

| Minerale | Rubidio su stronzio-86 | Stronzio-87 su stronzio-86 |
|---|---|---|
| M1 | 0,15 | 0,70412 |
| M2 | 0,90 | 0,71552 |
| M3 | 1,75 | 0,72844 |
| M4 | 2,60 | 0,74136 |

I quattro punti definiscono un'isocrona, e gli esercizi chiedono di ricavarne pendenza, età e rapporto iniziale.

| Campione carbonioso | Rapporto isotopico misurato |
|---|---|
| E, grafite in frattura | 0,010801 |
| F, carbonio delle serre | 0,010805 |
| G, carbonato della riva | 0,011100 |

I campioni E ed F sono oggetto dell'esercizio sui criteri, perché la loro vicinanza di composizione è il dato da interpretare.

## Avvertenze {#avvertenze}

| Avvertenza | Contenuto |
|---|---|
| cifre significative | tre per le età, una decimale per gli scostamenti |
| unità delle età | anni terrestri, come nel quaderno |
| età oltre dieci dimezzamenti | da dichiarare come limite inferiore |
| ogni età richiede l'evento datato | da nominare nella risposta |

L'ultima riga è la regola che il programma applica anche negli esercizi, perché l'abitudine a nominare l'evento si acquisisce con la ripetizione.

| Controllo finale su ogni risultato | Domanda |
|---|---|
| ordine di grandezza | il valore è compatibile con il sistema usato |
| coerenza stratigrafica | l'ordine delle età rispetta la successione |
| limiti del metodo | il campione rientra nell'intervallo d'uso |

La terza riga è il controllo che gli esercizi fanno fallire più spesso, perché un'età calcolata correttamente con un sistema inadatto sembra un risultato valido.

## Come si presenta una risposta {#risposta}

| Elemento richiesto | Contenuto |
|---|---|
| valore con unità | età in anni terrestri, con tre cifre |
| evento datato | il fenomeno a cui l'età si riferisce |
| verifica di coerenza | compatibilità con l'intervallo del sistema |
| incertezza, dove ricavabile | dalla propagazione dei dati forniti |

La seconda riga è l'elemento che il programma considera parte della risposta: un numero senza l'evento resta incompleto, e negli esercizi vale come risposta parziale.

| Errore ricorrente negli esercizi | Frequenza su 64 svolgimenti |
|---|---|
| evento datato omesso | 38 |
| sistema fuori intervallo usato comunque | 21 |
| confusione fra limite superiore e età | 17 |
| cifre significative eccessive | 29 |

La prima riga è la più frequente, e il quaderno la attribuisce all'abitudine, acquisita altrove, di considerare la datazione un risultato del laboratorio invece che un'affermazione sulla storia della roccia.

## Problemi {#esercizi}

::: esercizio Età di una colata [base]
Calcola l'età del campione A.
>>> soluzione
$t=(1{,}25/\ln 2)\ln(1{,}082)=1{,}803\cdot 0{,}0788=0{,}142$ Ga, cioè 142 milioni di anni; l'evento datato è il raffreddamento della colata.
:::

::: esercizio I due sistemi dell'uranio [medio]
Calcola le età dei campioni B e C e commenta.
>>> soluzione
Per B: $(4{,}47/\ln 2)\ln(1{,}72)=3{,}50$ Ga. Per C: $(0{,}704/\ln 2)\ln(1{,}72)=0{,}551$ Ga. Le due età discordano, quindi il cristallo ha perso piombo.
:::

::: esercizio La crosta con uranio e torio [medio]
Calcola l'età del campione D.
>>> soluzione
$t=(75\,400/\ln 2)\ln(1{,}65)=108\,800\cdot 0{,}5008=54\,500$ anni; l'evento datato è la precipitazione del carbonato.
:::

::: esercizio Pendenza dell'isocrona [medio]
Ricava la pendenza dai minerali M1 e M4.
>>> soluzione
$m=(0{,}74136-0{,}70412)/(2{,}60-0{,}15)=0{,}03724/2{,}45=0{,}015200$.
:::

::: esercizio Età dall'isocrona [medio]
Calcola l'età corrispondente a quella pendenza.
>>> soluzione
$t=(49{,}6/\ln 2)\ln(1{,}0152)=71{,}55\cdot 0{,}015086=1{,}08$ Ga; l'evento datato è la cristallizzazione della roccia.
:::

::: esercizio Il rapporto iniziale [base]
Ricava il rapporto iniziale dello stronzio dall'isocrona.
>>> soluzione
Estrapolando a ascissa nulla: $0{,}70412-0{,}015200\cdot 0{,}15=0{,}70184$.
:::

::: esercizio Verifica dell'allineamento [medio]
Verifica che M2 giaccia sulla retta definita da M1 e M4.
>>> soluzione
La retta dà $0{,}70184+0{,}015200\cdot 0{,}90=0{,}71552$, che coincide con il valore misurato.
:::

::: esercizio Scostamento isotopico [base]
Calcola $\delta^{13}\mathrm C$ per il campione E.
>>> soluzione
$(0{,}010801/0{,}011113-1)\cdot 1000=-28{,}1$ ‰.
:::

::: esercizio Grafite e serre [avanzato]
Confronta i campioni E ed F e indica la conclusione.
>>> soluzione
F dà $-27{,}7$ ‰ contro i $-28{,}1$ ‰ di E: i due valori coincidono entro l'incertezza tipica di 0,3 ‰, quindi la grafite in frattura è compatibile con una contaminazione dal materiale delle serre, tanto più che si trova lungo una via d'ingresso.
:::

::: esercizio Il carbonato della riva [base]
Calcola $\delta^{13}\mathrm C$ per il campione G e commenta.
>>> soluzione
$(0{,}011100/0{,}011113-1)\cdot 1000=-1{,}2$ ‰, valore tipico di un carbonato inorganico.
:::

::: esercizio Sistema inadatto [medio]
Un campione di 240 000 anni viene datato al carbonio-14. Che cosa si ottiene?
>>> soluzione
Un'età apparente vicina al limite del metodo, intorno a 45 000 anni, perché il padre residuo è sotto la soglia di misura e il risultato riflette il fondo strumentale.
:::

::: esercizio Dieci dimezzamenti [medio]
Dopo quanti anni il carbonio-14 scende a un millesimo del valore iniziale?
>>> soluzione
Servono circa dieci dimezzamenti, cioè $10\cdot 5\,730=57\,300$ anni, oltre il limite pratico del metodo.
:::

::: esercizio Coerenza stratigrafica [avanzato]
Una colata datata 180 Ma copre un'arenaria i cui zirconi danno 2,9 Ga. C'è contraddizione?
>>> soluzione
No. Gli zirconi datano il magma da cui provengono invece della deposizione dell'arenaria, quindi la loro età fornisce un limite superiore: l'arenaria può essersi depositata in qualunque momento fra 2,9 Ga e 180 Ma.
:::

::: esercizio Giudicare una traccia [avanzato]
Una struttura laminata contiene carbonio a $-26$ ‰ lungo fratture passanti. Che cosa concludi?
>>> soluzione
Che la sinngenicità resta da accertare. La posizione lungo fratture che raggiungono la superficie fornisce una via d'ingresso successiva alla formazione della roccia, e il valore isotopico è compatibile sia con materia organica antica sia con contaminazione recente. La traccia va scartata finché non se ne trovi di analoga in materiale intatto.
:::
