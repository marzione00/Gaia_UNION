---
id: m17
titolo: L'ordine di una reazione, determinato due volte
sottotitolo: La relazione di laboratorio di una classe di {{colonia}}, scritta nel vecchio laboratorio della miniera abbandonata di {{pianeta}}: la stessa reazione studiata con il metodo delle velocità iniziali e con il metodo dei grafici, due strade che devono dare lo stesso ordine, e il confronto fra le costanti che ne escono
tipo: relazione
livello: applica
minuti: 50
luogo: sito:miniera-abbandonata
concetti: metodo delle velocità iniziali; riconoscere l'ordine dai grafici; reazioni del primo ordine; costante di velocità; misura della velocità; legge cinetica
fonti: A. I. Vogel, Vogel's Textbook of Quantitative Chemical Analysis, 6ª edizione, Prentice Hall, 2000, capitolo 15; D. C. Harris, Quantitative Chemical Analysis, 9ª edizione, Freeman, 2015, capitolo 4; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17B; Libro della galassia, capitolo «Velocità di reazione», sezione «Riconoscere l'ordine dai dati»
---
## Scopo {#scopo}

Il vecchio laboratorio della miniera abbandonata di {{pianeta}} ha ancora i banchi, una cappa e uno spettrofotometro di riserva, e la classe di Rasmus Thorvald lo usa per le misure lunghe. L'obiettivo di oggi è determinare l'ordine e la costante di velocità della decomposizione di un colorante in ambiente basico, con due metodi indipendenti, e confrontare i risultati.

Il colorante assorbe a 610 nanometri, e la reazione lo scolorisce. L'assorbanza è proporzionale alla concentrazione, e serve quindi da misura diretta.

## Apparato {#apparato}

Spettrofotometro con cella termostatata a 25,0 gradi; cuvette da un centimetro; soluzione madre di colorante $2{,}00 \times 10^{-4}$ molare; idrossido di sodio 0,100, 0,200 e 0,400 molare; cronometro; pipette tarate. La cella termostatata è indispensabile, perché un grado di differenza cambia la costante di qualche per cento.

## Primo metodo: le velocità iniziali {#iniziali}

Si mescolano in cuvetta volumi uguali di colorante e di base, e si registra l'assorbanza ogni cinque secondi per il primo minuto. La velocità iniziale si ricava dalla pendenza dei primi punti.

| Prova | $[\mathrm{colorante}]_0$ | $[\mathrm{OH^-}]_0$ | $v_0$ (unità di assorbanza al secondo) |
|---|---|---|---|
| 1 | $1{,}00 \times 10^{-4}$ | 0,0500 | $1{,}79 \times 10^{-3}$ |
| 2 | $0{,}50 \times 10^{-4}$ | 0,0500 | $0{,}88 \times 10^{-3}$ |
| 3 | $1{,}00 \times 10^{-4}$ | 0,100 | $3{,}52 \times 10^{-3}$ |
| 4 | $1{,}00 \times 10^{-4}$ | 0,200 | $6{,}95 \times 10^{-3}$ |

Il confronto fra la prima e la seconda prova dà l'ordine rispetto al colorante: dimezzando la concentrazione la velocità si dimezza, quindi l'ordine è uno. Il confronto fra la prima, la terza e la quarta dà l'ordine rispetto agli ioni idrossido: raddoppiando la base la velocità raddoppia, quindi anche questo ordine è uno. La legge cinetica è

$$v = k\,[\mathrm{colorante}][\mathrm{OH^-}] ,$$

di ordine complessivo due.

## Secondo metodo: i grafici {#grafici}

La seconda parte segue una singola prova fino alla fine, con la base in grande eccesso, 0,100 molare contro $1{,}00 \times 10^{-4}$ di colorante: in queste condizioni la concentrazione della base resta praticamente costante, e la legge si riduce a quella di pseudo primo ordine.

| Tempo (s) | Assorbanza | $\ln A$ |
|---|---|---|
| 0 | 0,550 | −0,598 |
| 60 | 0,374 | −0,983 |
| 120 | 0,254 | −1,370 |
| 180 | 0,173 | −1,755 |
| 240 | 0,118 | −2,137 |
| 300 | 0,080 | −2,526 |

Il grafico del logaritmo contro il tempo è una retta: il logaritmo cala di 0,385 ogni sessanta secondi, e la costante di pseudo primo ordine vale

$$k' = \frac{0{,}385}{60} = 6{,}4 \times 10^{-3}\ \text{al secondo}.$$

## Il confronto {#confronto}

I due metodi devono accordarsi. Dalla costante di pseudo primo ordine si ricava quella vera dividendo per la concentrazione della base:

$$k = \frac{k'}{[\mathrm{OH^-}]} = \frac{6{,}4 \times 10^{-3}}{0{,}100} = 6{,}4 \times 10^{-2}\ \text{litri per mole al secondo}.$$

Dal primo metodo, usando la prima prova e l'assorbanza iniziale di 0,550 per convertire la velocità in unità di concentrazione, si ottiene $v_0 = 3{,}25 \times 10^{-7}$ moli per litro al secondo e quindi una costante di $6{,}5 \times 10^{-2}$ litri per mole al secondo. I due valori concordano entro il due per cento.

## Perché farlo due volte {#due}

La classe discute il senso della doppia determinazione. Il metodo delle velocità iniziali è immune all'effetto dei prodotti e dà gli ordini rispetto a tutti i reagenti, ma richiede molte prove e misura una pendenza su pochi punti, dove l'errore è maggiore. Il metodo dei grafici usa una prova sola, sfrutta tutti i punti e dà una costante precisa, ma dà l'ordine rispetto a una sola specie e può essere falsato da un prodotto che rallenta la reazione.

I due metodi, usati insieme, si coprono i difetti a vicenda, ed è la ragione per cui le relazioni serie li riportano entrambi.

## Fonti di errore {#errori}

La temperatura è la prima: con un'energia di attivazione tipica, un grado cambia la costante di circa l'otto per cento, e la cella termostatata vale più di qualunque cura sulle concentrazioni. La seconda è il tempo morto fra la miscelazione e la prima lettura, che per questa reazione è di quattro o cinque secondi: sposta l'origine dei tempi e abbassa un poco l'assorbanza iniziale, senza cambiare la pendenza. La terza è la taratura del volume delle pipette, che entra direttamente nelle concentrazioni. La quarta è la linearità dello strumento alle assorbanze alte: l'ultimo punto utile è quello che scende sotto 0,10, e oltre si lavora nel rumore.

## Conclusioni {#conclusioni}

La reazione è del primo ordine rispetto al colorante e del primo rispetto agli ioni idrossido, con ordine complessivo due e costante di $6{,}4 \times 10^{-2}$ litri per mole al secondo a 25,0 gradi. I due metodi concordano entro il due per cento.

La relazione si chiude con la frase che Rasmus fa scrivere a tutti: un ordine determinato con un metodo solo è un'ipotesi, un ordine confermato da due metodi diversi è una misura.

## Una verifica in più: la prova con il prodotto {#prodotto}

Prima di chiudere, la classe esegue il controllo suggerito dal secondo capitolo. Si ripete la prova con base 0,100 molare aggiungendo fin dall'inizio una quantità del prodotto scolorito, pari a quella che si formerebbe a metà reazione.

La velocità iniziale misurata è $3{,}48 \times 10^{-3}$ unità di assorbanza al secondo, contro i $3{,}52 \times 10^{-3}$ della prova senza prodotto: la differenza è dell'uno per cento, dentro l'errore della misura. Il prodotto, quindi, lascia la velocità immutata, e la legge cinetica ricavata vale per tutta la reazione invece che per i soli primi istanti.

Il controllo spiega anche perché i due metodi abbiano dato lo stesso risultato. Se il prodotto avesse rallentato la reazione, il metodo dei grafici avrebbe dato una costante minore di quella delle velocità iniziali, e la discrepanza sarebbe cresciuta con la durata della prova. L'accordo entro il due per cento è quindi, a sua volta, una prova indiretta che nessun prodotto interferisce.

Rasmus fa notare alla classe la struttura del ragionamento: due metodi che concordano confermano la legge; se avessero discordato, la direzione della discrepanza avrebbe indicato la causa. Un disaccordo, in laboratorio, è informativo quanto un accordo.

## Domande {#esercizi}

::: esercizio La costante a un'altra concentrazione [medio]
Con base 0,200 molare, quale costante di pseudo primo ordine ci si aspetta, e quale tempo di dimezzamento?
>>> soluzione
$k' = 6{,}4 \times 10^{-2} \times 0{,}200 = 1{,}28 \times 10^{-2}$ al secondo; $t_{1/2} = 0{,}693/1{,}28 \times 10^{-2} \approx 54$ secondi.
:::

::: esercizio Il tempo morto [medio]
Se la prima lettura avviene cinque secondi dopo la miscelazione, l'errore riguarda la pendenza o l'intercetta?
>>> soluzione
L'intercetta: la pendenza, cioè la costante, resta corretta, mentre l'assorbanza letta al tempo zero è già un poco scesa.
:::
