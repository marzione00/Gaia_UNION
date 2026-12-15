---
id: m08
titolo: Portare più idrogeno o portare il separatore
sottotitolo: Un dialogo al campo di una spedizione di {{pianeta}} fra l'ingegnera dei recuperi e una tecnica che deve allestire l'unità mobile che ricava acqua dal minerale: la conversione per passaggio, l'idrogeno da caricare senza riciclo, la massa del separatore e il punto in cui la scelta si ribalta
tipo: dialogo
livello: applica
minuti: 40
luogo: sito:spedizione
concetti: riciclo e spurgo; conversione e selettività; bilanci di materia; resa teorica, effettiva e percentuale; ordini di grandezza
fonti: R. M. Felder, R. W. Rousseau, Elementary Principles of Chemical Processes, 3ª edizione, Wiley, 2005, capitolo 4; G. B. Sanders, W. E. Larson, Progress made in lunar in situ resource utilization under NASA's exploration technology and development program, Journal of Aerospace Engineering 26 (2013) 5-17; Libro della galassia, capitolo «Resa e bilanci di materia», sezione «Il riciclo»
---
## La scena {#scena}

Il campo della spedizione è una tenda rigida ancorata alla roccia, a tre giorni di rover da {{colonia}}. La squadra resterà fuori un mese per cartografare un giacimento, e l'acqua da bere la ricaverà sul posto, riducendo con idrogeno il minerale che scava. Yusra Baran, tecnica al primo incarico, deve decidere che cosa caricare sul rover, e Paloma Restrepo è in collegamento dalla sala controllo.

## Il dialogo {#dialogo}

**Yusra.** Ho il fabbisogno: quaranta chilogrammi d'acqua per il mese, fra bere, cucinare e lavare. L'unità mobile riduce l'ilmenite con idrogeno, come il forno grande. Quanto idrogeno carico?

**Paloma.** Comincia dalla stechiometria. La reazione è $\mathrm{FeTiO_3 + H_2 \rightarrow Fe + TiO_2 + H_2O}$. Quante moli d'acqua ti servono?

**Yusra.** Quarantamila grammi divisi per 18,02: circa 2220 moli. E quindi 2220 moli d'idrogeno, cioè $2220 \times 2{,}016$, circa 4,5 chilogrammi.

**Paloma.** Quello è il minimo teorico. Ora il punto: l'unità mobile converte circa il 25 per cento dell'idrogeno a ogni passaggio nel letto di minerale. Il resto esce dal fondo insieme al vapore.

**Yusra.** Allora, se lo butto via, devo caricarne quattro volte tanto: diciotto chilogrammi.

**Paloma.** Esatto. L'alternativa è montare il separatore: condensa il vapore, trattiene l'acqua e rimanda l'idrogeno all'ingresso. Con una separazione buona, l'idrogeno che carichi torna a essere quello stechiometrico, più un margine.

**Yusra.** Quanto pesa il separatore?

**Paloma.** Undici chilogrammi, compresa la pompa, e consuma circa cento watt. Fai il conto delle due scelte.

**Yusra.** Senza separatore: diciotto chilogrammi d'idrogeno, più le bombole. Con separatore: quattro e mezzo d'idrogeno più undici di apparato, cioè quindici e mezzo. Risparmio due chilogrammi e mezzo. Meno di quanto pensassi.

**Paloma.** Perché il mese è corto. Prova con una spedizione di tre mesi, con il triplo d'acqua.

**Yusra.** Senza separatore, cinquantaquattro chilogrammi d'idrogeno. Con separatore, tredici e mezzo più undici: ventiquattro e mezzo. Risparmio trenta chilogrammi. Il separatore conviene sempre di più man mano che la missione si allunga.

**Paloma.** È la regola generale: l'apparato di riciclo ha una massa fissa, mentre il reagente buttato via cresce con la durata. Esiste un punto in cui le due scelte si pareggiano. Dove sta, nel tuo caso?

**Yusra.** Il risparmio d'idrogeno è tre volte il fabbisogno stechiometrico, cioè tre volte 0,112 chilogrammi per ogni chilogrammo d'acqua. Perché pareggi gli undici chilogrammi del separatore servono... circa trentatré chilogrammi d'acqua, cioè venticinque giorni di missione.

**Paloma.** Giusto. Sotto i venticinque giorni porti idrogeno, sopra porti il separatore. E ricorda che c'è anche la potenza: cento watt per un mese sono settantadue kilowattora, che il generatore deve dare.

## Il controllo dei pannelli {#pannelli}

**Yusra.** Una cosa non mi torna. Se l'idrogeno gira in circolo, a ogni passaggio raccoglie qualcosa dal letto di minerale. Polvere, forse zolfo.

**Paloma.** Ottima domanda, ed è il motivo per cui il separatore ha un rubinetto di spurgo. Lo zolfo dei solfuri del minerale forma idrogeno solforato, che non si condensa con l'acqua e resta nel circuito. Se non lo togli, dopo due settimane il letto è avvelenato e la conversione crolla.

**Yusra.** Quanto spurgo?

**Paloma.** Dipende da quanto zolfo c'è nel minerale. Misuralo sul posto nei primi giorni, poi regola il rubinetto in modo che esca tanto zolfo quanto ne entra. In regime stazionario è l'unica condizione che conta.

**Yusra.** E con lo spurgo perdo anche idrogeno.

**Paloma.** Sì, una piccola frazione. Caricane mezzo chilogrammo in più e tieni il conto di quanto ne resta nelle bombole: è il tuo bilancio di materia da campo.

## Il carico finale {#carico}

| Voce | Senza separatore | Con separatore |
|---|---|---|
| idrogeno | 18,0 kg | 5,0 kg |
| apparato | 0 | 11,0 kg |
| totale | 18,0 kg | 16,0 kg |
| potenza aggiuntiva | 0 | 100 W |

Yusra sceglie il separatore, perché la squadra potrebbe prolungare la permanenza di due settimane, e con il separatore basterebbe scavare più minerale invece di tornare indietro a prendere le bombole. Annota la decisione nel quaderno di marcia con la riga che Paloma le ha suggerito: la massa del riciclo è fissa, quella dello spreco cresce con il tempo.

## Il margine della conversione {#margine}

**Yusra.** Una domanda ancora. Il 25 per cento per passaggio è il valore del collaudo. Sul campo la polvere entra nel letto e il minerale varia. Se la conversione scende al 15, che cosa cambia?

**Paloma.** Con il separatore, poco: l'idrogeno non trasformato torna indietro, e tu produci la stessa acqua facendo girare di più il gas. Cambia la portata della pompa, che passa da quattro a quasi sette volte l'alimentazione fresca, e quindi i consumi elettrici.

**Yusra.** E senza separatore?

**Paloma.** Senza separatore la conversione è la resa. Al 15 per cento dovresti caricare trenta chilogrammi d'idrogeno invece di diciotto, e se te ne accorgi solo sul posto la missione si accorcia. È l'argomento decisivo: il riciclo rende il carico indipendente dalla conversione, e quindi insensibile a una sorpresa.

**Yusra.** Quindi il separatore compra prevedibilità, prima ancora che massa.

**Paloma.** Esattamente. Scrivilo così nel rapporto, perché è la ragione per cui la colonia ha costruito il riciclo anche dove i conti erano in pareggio.

## Domande {#esercizi}

::: esercizio Il pareggio [medio]
Con un separatore da sedici chilogrammi e una conversione del 20 per cento per passaggio, quanti chilogrammi d'acqua rendono conveniente il separatore?
>>> soluzione
Il risparmio è quattro volte lo stechiometrico, cioè $4 \times 0{,}112 = 0{,}448$ chilogrammi d'idrogeno per chilogrammo d'acqua. Il pareggio è a $16/0{,}448 \approx 36$ chilogrammi d'acqua.
:::

::: esercizio Lo spurgo dello zolfo [medio]
Il minerale introduce nel circuito 20 grammi di zolfo al giorno come idrogeno solforato. Se nella corrente spurgata l'idrogeno solforato è il 2 per cento in massa, quanta corrente va spurgata ogni giorno?
>>> soluzione
Venti grammi di zolfo corrispondono a circa 21 grammi d'idrogeno solforato; la corrente spurgata è $21/0{,}02 \approx 1{,}1$ chilogrammi al giorno.
:::

::: esercizio Il carico insensibile [medio]
Con il separatore, quanto idrogeno serve per quaranta chilogrammi d'acqua se la conversione scende dal 25 al 15 per cento? E senza separatore?
>>> soluzione
Con il separatore resta il valore stechiometrico, 4,5 chilogrammi più il margine. Senza separatore servono $4{,}5/0{,}15 \approx 30$ chilogrammi.
:::
