---
id: m04
titolo: Il decadimento con i dadi
sottotitolo: Esperimento con seicento dadi per misurare un tempo di dimezzamento
tipo: esperimento
livello: base
minuti: 45
luogo: sito:serre
concetti: decadimento radioattivo; tempo di dimezzamento; costante di decadimento; nuclide padre; nuclide figlio
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §22.6; Libro della galassia, capitolo «Le prime tracce della vita e il tempo geologico», sezione Un'esperienza: decadimento con i dadi
c-gr: g/9.81
---

Le serre di {{colonia}} ospitano il tavolo lungo su cui Celestina Siniscalchi fa svolgere l'esperimento dei dadi prima di introdurre qualunque formula.

## Materiale e procedura {#procedura}

| Elemento | Quantità |
|---|---|
| dadi a sei facce | 600 |
| vassoi di raccolta | 2 |
| tabella per i conteggi | 1 |
| carta semilogaritmica | 1 foglio |

Ogni dado rappresenta un nucleo padre e ogni lancio un intervallo di tempo fisso; i dadi che mostrano la faccia scelta sono decaduti e passano nel secondo vassoio come nuclei figlio.

| Passo | Operazione |
|---|---|
| 1 | lanciare tutti i dadi del primo vassoio |
| 2 | togliere quelli che mostrano la faccia scelta |
| 3 | contarli e aggiungerli al secondo vassoio |
| 4 | annotare quanti restano |
| 5 | ripetere finché ne restano meno di venti |

Il secondo passo realizza la proprietà fondamentale del decadimento: ogni dado ha la stessa probabilità di uscire a ogni lancio, indipendentemente da quanti lanci ha già superato.

## I risultati attesi {#attesi}

| Lanci | Padre residuo atteso | Figlio accumulato |
|---|---|---|
| 0 | 600 | 0 |
| 1 | 500 | 100 |
| 2 | 417 | 183 |
| 3 | 347 | 253 |
| 4 | 289 | 311 |
| 6 | 201 | 399 |
| 8 | 140 | 460 |
| 10 | 97 | 503 |
| 15 | 39 | 561 |

La quinta riga contiene il momento in cui padre e figlio si eguagliano, quindi il tempo di dimezzamento cade poco prima di quattro lanci.

| Grandezza | Valore teorico |
|---|---|
| probabilità di decadimento per lancio | 1/6 |
| frazione residua per lancio | 5/6 |
| tempo di dimezzamento | $\ln 2/\ln(6/5)=3{,}80$ lanci |

La terza riga è il risultato che l'esperimento deve ritrovare, e la formula mostra che il tempo di dimezzamento si ricava dalla probabilità per lancio invece che dal numero di dadi.

## I risultati osservati {#osservati}

| Lanci | Prima sessione | Seconda sessione | Terza sessione |
|---|---|---|---|
| 1 | 494 | 512 | 503 |
| 2 | 409 | 428 | 419 |
| 3 | 338 | 357 | 346 |
| 4 | 284 | 297 | 291 |
| 6 | 195 | 208 | 203 |
| 8 | 138 | 144 | 139 |
| 10 | 94 | 101 | 95 |

Le tre colonne concordano entro il tre per cento con i valori attesi, e lo scarto cresce in proporzione relativa quando i dadi residui diminuiscono, come richiede la statistica dei conteggi.

| Grandezza ricavata dalle sessioni | Valore |
|---|---|
| tempo di dimezzamento, prima sessione | 3,75 lanci |
| seconda | 3,88 lanci |
| terza | 3,79 lanci |
| media | 3,81 lanci |

La quarta riga coincide con il valore teorico entro lo 0,3 per cento, e il quaderno delle età riporta l'esperimento come verifica del metodo invece che come dimostrazione.

## Che cosa l'esperimento mostra {#mostra}

| Proprietà | Come compare nell'esperimento |
|---|---|
| indipendenza dalla storia del nucleo | i dadi non ricordano i lanci precedenti |
| andamento esponenziale | retta su carta semilogaritmica |
| tempo di dimezzamento costante | ogni 3,8 lanci la metà residua si dimezza |
| imprevedibilità del singolo evento | nessuno sa quale dado uscirà |
| regolarità dell'insieme | il conteggio totale segue la curva |

Le ultime due righe sono la coppia su cui Siniscalchi insiste: il singolo dado è imprevedibile e l'insieme è prevedibile, e la datazione radiometrica poggia interamente sulla seconda proprietà.

| Variante | Modifica | Effetto |
|---|---|---|
| due facce invece di una | probabilità 1/3 per lancio | dimezzamento a 1,7 lanci |
| dadi a venti facce | probabilità 1/20 | dimezzamento a 13,5 lanci |
| mille dadi | numero maggiore | scarti relativi ridotti |

L'ultima riga illustra la ragione per cui gli spettrometri misurano quantità grandi di atomi: con un milione di miliardi di atomi lo scarto statistico scende sotto il milionesimo e l'incertezza dipende interamente dalla preparazione del campione.

## Dal grafico al tempo di dimezzamento {#grafico}

Il conteggio dei residui si riporta su carta semilogaritmica, dove un decadimento esponenziale diventa una retta.

| Operazione sul grafico | Risultato |
|---|---|
| riportare i residui in scala logaritmica | i punti si allineano |
| misurare la pendenza della retta | fornisce $-\lambda$ |
| leggere il lancio a cui i residui si dimezzano | fornisce $t_{1/2}$ |
| verificare l'allineamento | controlla l'ipotesi di probabilità costante |

La quarta riga è la parte dell'esercizio che Siniscalchi considera più istruttiva: se la probabilità per lancio cambiasse, i punti si incurverebbero, e la curvatura sarebbe visibile prima di qualunque calcolo.

| Variante con probabilità variabile | Effetto sul grafico |
|---|---|
| togliere due facce dal quinto lancio in poi | retta spezzata |
| aggiungere dadi nuovi a ogni lancio | curva che si appiattisce |
| togliere i dadi a caso in numero fisso | retta su scala lineare invece che logaritmica |

La terza riga produce un decadimento lineare, utile per mostrare che la forma esponenziale discende dalla proporzionalità fra decadimenti e nuclei presenti invece che dal fatto che qualcosa diminuisce.

| Conteggio dei nuclei figlio | Andamento |
|---|---|
| crescita complementare ai residui | sì |
| somma padre più figlio | costante, pari a 600 |
| rapporto figlio su padre | cresce senza limite |

L'ultima riga corrisponde alla grandezza usata nelle datazioni, e sul grafico cresce in modo sempre più ripido, il che spiega perché il metodo perda precisione quando il padre residuo diventa piccolo.

## Il seguito in aula {#seguito}

Dopo l'esperimento Siniscalchi fa ripetere il conto con i numeri di un sistema reale, perché il passaggio dalle unità arbitrarie agli anni è il punto in cui molti si fermano.

| Grandezza dell'esperimento | Corrispettivo nel carbonio-14 |
|---|---|
| un lancio | 5 730 anni diviso 3,80, cioè circa 1 500 anni |
| probabilità per lancio, 1/6 | probabilità di decadimento in 1 500 anni |
| 600 dadi | circa $3\times10^{10}$ atomi in un grammo di carbonio antico |
| conteggio dei residui | misura dell'attività o degli atomi |

La terza riga spiega perché nella realtà le curve siano lisce: con dieci miliardi di nuclei le fluttuazioni relative scendono sotto il centomillesimo, e la curva sperimentale coincide con quella teorica entro lo spessore della linea.

## Domande {#esercizi}

::: esercizio Il dado senza memoria [base]
Perché un dado che ha superato dieci lanci ha la stessa probabilità di uscire di uno al primo lancio?
>>> soluzione
Perché la probabilità dipende soltanto dal numero di facce e resta indipendente dai lanci precedenti; è la stessa proprietà per cui la probabilità di decadimento di un nucleo è indipendente dalla sua età.
:::

::: esercizio Dimezzamento con due facce [medio]
Calcola il tempo di dimezzamento se si tolgono i dadi che mostrano due facce su sei.
>>> soluzione
La frazione residua per lancio è 4/6, quindi $t_{1/2}=\ln 2/\ln(3/2)=1{,}71$ lanci.
:::

::: esercizio Scarti e numeri [avanzato]
Perché lo scarto relativo dai valori attesi cresce quando i dadi residui diminuiscono?
>>> soluzione
Perché il numero di decadimenti per lancio fluttua come la radice del numero atteso: su 600 dadi se ne attendono 100 con uno scarto tipico di nove, pari al nove per cento di quel conteggio, mentre su 40 dadi se ne attendono 6,7 con uno scarto di 2,4, pari al trentacinque per cento. L'incertezza assoluta diminuisce e quella relativa aumenta.
:::
