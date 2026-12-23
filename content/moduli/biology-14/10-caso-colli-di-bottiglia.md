---
id: m10
titolo: I colli di bottiglia della miniera
sottotitolo: Sei anni di trasferimenti, e la dimensione che conta
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera
concetti: collo di bottiglia; media armonica; popolazione efficace; effetto del fondatore; eterozigosi; deriva genetica
fonti: Registro delle linee di {{colonia}}, stagioni 1-6; Libro della galassia, capitolo «Deriva genetica», sezione Fondatori e colli di bottiglia
c-gr: g/9.81
---

La miniera di solfati che la colonia sfrutta per i reagenti ospita, in una galleria laterale, l'impianto di riciclo dell'aria: quattro vasche da duemila litri ciascuna.

Il caso riguarda la differenza fra il numero di cellule che quelle vasche contengono e la dimensione che la deriva vede.

## L'impianto {#impianto}

| Grandezza | Valore |
|---|---|
| volume complessivo | 8 000 L |
| cellule per millilitro | 1,2×10⁸ |
| cellule totali | 9,6×10¹⁴ |
| generazioni al giorno | 9,0 |
| trasferimenti fra vasche | ogni 6,3 giorni locali |
| frazione trasferita | 1 su 2 000 |

La sesta riga è il punto del caso: a ogni trasferimento una vasca viene svuotata e riavviata con quattro litri prelevati da un'altra, quindi la popolazione passa per un collo di bottiglia periodico.

## Il calcolo ingenuo {#ingenuo}

| Previsione dalla dimensione censita | Valore |
|---|---|
| dimensione | 9,6×10¹⁴ |
| perdita di eterozigosi per generazione | 5,2×10⁻¹⁶ |
| generazioni per dimezzare l'eterozigosi | 1,3×10¹⁵ |
| 4Nμ, con μ = 1,4×10⁻⁹ | 5,4×10⁶ |
| eterozigosi attesa | prossima a uno |

L'ultima riga prevede una popolazione estremamente varia, con quasi ogni coppia di copie diversa, e il valore misurato è 0,71.

## Il calcolo corretto {#corretto}

La dimensione efficace di una popolazione che varia nel tempo vale la media armonica delle dimensioni successive.

::: legge Dimensione efficace con dimensioni variabili
$$\frac{1}{N_e} = \frac{1}{t}\sum_{k=1}^{t}\frac{1}{N_k}$$
La media armonica è dominata dai valori più piccoli della serie.
:::

| Fase del ciclo | Durata in generazioni | Dimensione |
|---|---|---|
| subito dopo il trasferimento | 1 | 4,8×10¹¹ |
| crescita | 10 | da 10¹² a 10¹⁴ |
| regime | 46 | 9,6×10¹⁴ |

Il ciclo dura cinquantasette generazioni, e la media armonica risulta dominata dalla prima riga.

| Calcolo | Valore |
|---|---|
| media degli inversi | 5,5×10⁻¹⁴ |
| media armonica | 1,8×10¹³ |
| rapporto con la dimensione massima | 1 a 53 |

Il risultato resta molto superiore a quello stimato dalle sequenze, pari a 4,4×10⁸, quindi il collo di bottiglia dei trasferimenti spiega soltanto una parte del divario.

## Che cosa spiega il resto {#resto}

| Fattore | Riduzione stimata |
|---|---|
| colli di bottiglia dei trasferimenti | fattore 53 |
| variazione del numero di discendenti | fattore 3 |
| struttura spaziale nelle vasche | fattore 20 |
| selezione su siti vicini | fattore 30 |

Il prodotto dei quattro fattori vale circa 95 000, e applicato alla dimensione censita dà 1,0×10¹⁰, ancora ventitré volte superiore alla stima dalle sequenze.

Il registro delle linee annota che il divario residuo resta inspiegato, e che il programma lo considera il problema aperto più importante: la dimensione efficace delle popolazioni microbiche risulta sistematicamente molto inferiore a quella censita, e il fenomeno è noto in letteratura senza avere una spiegazione quantitativa completa.

| Popolazione | Censita | Efficace | Rapporto |
|---|---|---|---|
| riciclo dell'aria | 9,6×10¹⁴ | 4,4×10⁸ | 2,2×10⁶ |
| laboratorio | 10⁹ | 1,1×10⁶ | 9×10² |
| linee sperimentali | 5,0×10³ | 50 | 100 |

La prima riga ha il rapporto maggiore e la terza il minore, per ragioni opposte: nelle linee sperimentali il collo di bottiglia è imposto di proposito e spiega tutto, nella vasca la causa resta in parte ignota.

## Che cosa il caso stabilisce {#stabilisce}

**Primo punto.** La dimensione efficace di una popolazione con colli di bottiglia periodici è vicina al valore minimo della serie invece che alla media.

**Secondo punto.** Nelle colture microbiche il rapporto fra dimensione censita ed efficace raggiunge il milione, e i fattori noti ne spiegano una parte.

**Terzo punto.** Ogni calcolo di deriva richiede la dimensione efficace stimata invece di quella contata, e le due differiscono di ordini di grandezza.

Il terzo punto è la ragione per cui il programma dedica tre metodi indipendenti alla stima della dimensione efficace, descritti nel modulo sullo strumento.

## Che cosa la colonia ha cambiato {#cambiato}

Il caso ha prodotto tre modifiche alla gestione dell'impianto, che il registro delle linee di {{colonia}} riporta con i rispettivi costi.

| Modifica | Costo | Effetto sulla dimensione efficace |
|---|---|---|
| trasferire 40 litri invece di 4 | 10 volte il terreno | fattore 10 |
| ridurre la frequenza dei trasferimenti | nessuno, se la vasca regge | fattore 2 |
| mescolare le vasche prima del prelievo | 20 min per trasferimento | fattore 3 |

La prima riga ha il costo maggiore e l'effetto maggiore, e la colonia l'ha adottata soltanto in parte, portando il prelievo a sedici litri.

| Grandezza | Prima | Dopo |
|---|---|---|
| volume trasferito | 4,0 L | 16,0 L |
| cellule trasferite | 4,8×10¹¹ | 1,9×10¹² |
| dimensione efficace stimata | 4,4×10⁸ | 1,1×10⁹ |
| consumo di terreno per trasferimento | 8 000 L | 8 000 L |

La quarta riga non cambia, perché il terreno serve a riempire la vasca invece che a trasportare l'inoculo, e questa è la ragione per cui la modifica è risultata meno costosa del previsto.

| Beneficio atteso | Valore |
|---|---|
| perdita di eterozigosi per anno locale, prima | 8,3×10⁻⁵ % |
| dopo | 3,3×10⁻⁵ % |
| differenza in termini pratici | trascurabile |

L'ultima riga è quella che il registro riporta con una nota di onestà: la modifica migliora un parametro che era già irrilevante, e la colonia l'ha adottata perché il costo era basso e perché rende la vasca un controllo migliore per il programma, invece che per un beneficio sull'impianto.

## Il confronto con le linee sperimentali {#confronto}

Il caso della vasca si confronta con le linee del programma, dove il collo di bottiglia è imposto di proposito.

| Grandezza | Vasca di riciclo | Linea sperimentale |
|---|---|---|
| dimensione minima della serie | 4,8×10¹¹ | 50 |
| dimensione massima | 9,6×10¹⁴ | 5,0×10³ |
| rapporto fra le due | 2 000 | 100 |
| dimensione efficace stimata | 4,4×10⁸ | 50 |
| rapporto con il minimo | 1 a 1 100 | 1 a 1 |

L'ultima riga contiene la differenza: nelle linee la dimensione efficace coincide con il minimo della serie, nella vasca lo è mille volte meno.

La ragione è il numero di generazioni fra due colli di bottiglia.

| Generazioni fra due colli | Effetto |
|---|---|
| 6,4, linee sperimentali | il collo domina completamente |
| 57, vasca | il collo domina in parte |
| oltre 200 | il collo diventa trascurabile |

La prima riga spiega perché le linee si comportino come popolazioni da cinquanta: fra un trasferimento e il successivo passano poche generazioni, quindi la popolazione resta vicina al proprio minimo per gran parte del tempo.

| Grandezza | Linee | Vasca |
|---|---|---|
| frazione del tempo entro 10 volte il minimo | 0,52 | 0,07 |
| contributo del collo alla media armonica | 94 % | 42 % |

La seconda riga quantifica la differenza, e il registro delle linee annota che questo confronto è stato il modo con cui il programma ha capito perché la formula della media armonica funzionasse bene per le linee e male per la vasca.

## Domande {#esercizi}

::: esercizio La media armonica [base]
Tre generazioni con dimensioni 1 000, 10 e 1 000. Quale dimensione efficace?
>>> soluzione
$N_e = 3/(1/1\,000 + 1/10 + 1/1\,000) = 3/0{,}102 = 29$, cioè vicina al valore minimo invece che alla media aritmetica di 670.
:::

::: esercizio Il collo di bottiglia dei trasferimenti [medio]
Perché un trasferimento di 1 parte su 2 000 riduce la dimensione efficace?
>>> soluzione
Perché l'intera popolazione successiva discende dalle cellule trasferite, quindi per una generazione la dimensione è quella del campione prelevato, e la media armonica è dominata da quel valore basso.
:::

::: esercizio Il divario residuo [avanzato]
Perché il prodotto dei quattro fattori non basta a spiegare la dimensione efficace osservata?
>>> soluzione
Perché i quattro fattori riducono la dimensione censita di circa novantacinquemila volte, portandola a dieci miliardi, mentre la stima dalle sequenze ne dà quattrocentoquaranta milioni, cioè ventitré volte meno. Il divario residuo richiede altri meccanismi, e i candidati discussi in letteratura sono la selezione su siti collegati, che rimuove la variabilità in intere regioni, e le fluttuazioni demografiche non registrate.
:::
