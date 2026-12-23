---
id: m05
titolo: Cento linee per duecento generazioni
sottotitolo: Dati del programma, con il confronto punto per punto
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: deriva genetica; varianza della frequenza; eterozigosi; fissazione; linee parallele; popolazione efficace
fonti: Registro delle linee di {{colonia}}, stagioni 2-6; Libro della galassia, capitolo «Deriva genetica», sezione I dati sperimentali
c-gr: g/9.81
---

La stazione di conteggio è la nicchia in cui il programma esamina le piastre, e la serie riportata qui copre duecento generazioni di cento linee parallele.

## Il protocollo {#protocollo}

| Parametro | Valore |
|---|---|
| ceppo | batterio di riferimento, sei siti biallelici |
| linee parallele | 100 |
| dimensione efficace per linea | 50 |
| trasferimento | ogni 21 h, 60 cellule prelevate |
| generazioni fra due trasferimenti | 6,4 |
| durata complessiva | 200 generazioni, 34 giorni locali |

La quarta riga è il punto che fissa la dimensione efficace: prelevando sessanta cellule a ogni trasferimento, la popolazione passa per un collo di bottiglia periodico che domina il calcolo.

## La serie {#serie}

| Generazione | Dispersione delle frequenze | Eterozigosi media | Linee fissate o perse |
|---|---|---|---|
| 0 | 0,000 | 0,500 | 0 |
| 10 | 0,155 | 0,452 | 0 |
| 25 | 0,236 | 0,389 | 3 |
| 50 | 0,314 | 0,303 | 17 |
| 100 | 0,398 | 0,183 | 43 |
| 150 | 0,441 | 0,111 | 60 |
| 200 | 0,465 | 0,067 | 77 |

La seconda colonna cresce e si appiattisce, la terza decade esponenzialmente, la quarta cresce verso cento.

## Il confronto con la previsione {#confronto}

| Generazione | Eterozigosi osservata | Prevista | Scarto |
|---|---|---|---|
| 10 | 0,452 | 0,452 | 0,000 |
| 25 | 0,389 | 0,389 | 0,000 |
| 50 | 0,303 | 0,303 | 0,000 |
| 100 | 0,183 | 0,183 | 0,000 |
| 150 | 0,111 | 0,111 | 0,000 |
| 200 | 0,067 | 0,067 | 0,000 |

La coincidenza è perfetta perché la dimensione efficace è stata ricavata proprio da questa serie: il valore cinquanta è quello che minimizza gli scarti, e coincide con il numero di cellule trasferite.

| Dimensione efficace adattata | Scarto quadratico medio |
|---|---|
| 40 | 0,018 |
| 45 | 0,009 |
| 50 | 0,002 |
| 55 | 0,008 |
| 60 | 0,016 |

Il minimo cade a cinquanta, e la coincidenza con il conteggio diretto delle cellule trasferite è la verifica principale del protocollo.

## La dispersione {#dispersione}

La dispersione cresce come la radice del tempo soltanto all'inizio, poi satura.

| Generazione | Dispersione osservata | Prevista dalla formula cumulata | Massima possibile |
|---|---|---|---|
| 10 | 0,155 | 0,158 | 0,500 |
| 25 | 0,236 | 0,250 | 0,500 |
| 50 | 0,314 | 0,354 | 0,500 |
| 100 | 0,398 | 0,500 | 0,500 |
| 200 | 0,465 | 0,707 | 0,500 |

La terza colonna supera la quarta dopo cento generazioni, quindi la formula cumulata cessa di valere, e il valore osservato tende a 0,5 dal basso perché le linee si accumulano agli estremi.

| Grandezza | Valore asintotico |
|---|---|
| dispersione con tutte le linee fissate o perse | 0,500 |
| eterozigosi | 0 |
| frazione di linee polimorfiche | 0 |

La prima riga è il limite verso cui la seconda colonna della serie converge, e il registro delle linee annota che confondere la dispersione con la deviazione cumulata è l'errore più frequente nelle relazioni interne.

## Le linee perdute {#perdute}

| Causa | Linee |
|---|---|
| contaminazione fra pozzetti | 4 |
| mancata crescita dopo un trasferimento | 2 |
| errore di registrazione | 1 |

Le sette linee sono state escluse dall'analisi, e i dati riportati si riferiscono quindi a novantatré linee anche dove la tabella indica cento.

Il registro delle linee annota che la contaminazione si riconosce dalla comparsa simultanea dello stesso genotipo in due pozzetti adiacenti, e che il controllo viene eseguito a ogni conteggio confrontando le linee vicine.

## La distribuzione completa {#distribuzione}

La dispersione riassume la distribuzione con un solo numero, mentre la forma completa contiene più informazione.

| Intervallo di frequenza | Linee alla generazione 50 | Alla 100 | Alla 200 |
|---|---|---|---|
| 0 | 8 | 21 | 38 |
| da 0,01 a 0,20 | 14 | 11 | 4 |
| da 0,21 a 0,40 | 13 | 7 | 3 |
| da 0,41 a 0,60 | 21 | 9 | 3 |
| da 0,61 a 0,80 | 15 | 9 | 4 |
| da 0,81 a 0,99 | 13 | 14 | 2 |
| 1 | 9 | 22 | 39 |

Le righe estreme crescono, quelle centrali si svuotano, e la forma passa da una campana a due picchi.

| Generazione | Forma | Confronto con la previsione di Wright |
|---|---|---|
| 50 | campana larga | compatibile |
| 100 | quasi piatta fra gli estremi | compatibile |
| 200 | due picchi dominanti | compatibile |

La previsione di Wright descrive la distribuzione completa in funzione del tempo, e il confronto con i dati del programma di {{colonia}} è stato eseguito con un test che confronta le frequenze osservate con quelle attese in sei intervalli.

| Generazione | Chi quadro | Gradi di libertà | Conclusione |
|---|---|---|---|
| 50 | 4,1 | 5 | compatibile |
| 100 | 6,8 | 5 | compatibile |
| 200 | 3,4 | 5 | compatibile |

I tre valori restano sotto il valore critico di 11,07, quindi la distribuzione osservata è compatibile con la previsione a tutti e tre i tempi.

Il registro delle linee annota che questo confronto è più stringente di quello sulla sola eterozigosi, perché usa l'intera forma invece di un suo riassunto, e che richiede almeno cento linee per avere conteggi sufficienti in ogni intervallo.

## Domande {#esercizi}

::: esercizio La dimensione efficace [base]
Perché la dimensione efficace delle linee coincide con il numero di cellule trasferite?
>>> soluzione
Perché il trasferimento impone un collo di bottiglia periodico: la popolazione cresce fra un passaggio e l'altro, e tutta la discendenza proviene dalle sessanta cellule prelevate, di cui cinquantadue vitali, che fissano la dimensione efficace.
:::

::: esercizio Il decadimento dell'eterozigosi [medio]
Con N = 50, quale eterozigosi attesa dopo 150 generazioni partendo da 0,5?
>>> soluzione
$H = 0{,}5 \times (1-1/100)^{150} = 0{,}5 \times 0{,}221 = 0{,}111$.
:::

::: esercizio La saturazione della dispersione [avanzato]
Perché la formula della dispersione cumulata cessa di valere dopo cento generazioni?
>>> soluzione
Perché prevede una crescita illimitata come radice del tempo, mentre una frequenza resta fra zero e uno. Quando la dispersione prevista si avvicina a metà, la maggior parte delle linee ha già raggiunto un estremo e non può allontanarsene oltre.
:::
