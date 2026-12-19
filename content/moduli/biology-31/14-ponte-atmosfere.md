---
id: m14
titolo: Dalla scoperta alla caratterizzazione
sottotitolo: Quali pianeti permettono di misurare un'atmosfera
tipo: ponte
livello: approfondisci
minuti: 55
luogo: minore:affioramento
concetti: profondità del transito; contrasto; preferenze di un metodo; zona abitabile
fonti: quaderno della specola di {{colonia}}, note di raccordo; Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Prossimi passi
c-albp: 100*albedo
c-gr: g/9.81
---

L'affioramento di basalto colonnare sul sentiero della specola segna il passaggio fra la zona delle nubi e quella del cielo aperto, e il programma vi tiene la sessione di raccordo.

## Che cosa il capitolo ha stabilito {#stabilito}

| Risultato | Contenuto |
|---|---|
| i pianeti si trovano con metodi indiretti | il contrasto rende l'osservazione diretta impraticabile per i pianeti piccoli |
| le velocità radiali danno massa minima e periodo | con una relazione che favorisce stelle leggere e orbite strette |
| i transiti danno raggio, periodo e inclinazione | con una probabilità geometrica che favorisce le orbite strette |
| insieme danno la densità media | quindi una composizione complessiva |
| i cataloghi riflettono i metodi | la statistica richiede una correzione esplicita |

Le cinque righe compongono il quadro da cui il capitolo successivo parte, perché la caratterizzazione di un'atmosfera richiede un pianeta già scoperto e ben misurato.

## Le condizioni per misurare un'atmosfera {#condizioni}

| Condizione | Ragione |
|---|---|
| il pianeta deve transitare | la luce stellare attraversa l'atmosfera soltanto durante il transito |
| la stella deve essere brillante | il rumore fotonico limita la precisione |
| la stella deve essere piccola | il segnale atmosferico cresce al diminuire del raggio stellare |
| l'atmosfera deve essere estesa | un'altezza di scala grande produce un segnale maggiore |
| i transiti devono essere numerosi | la somma riduce il rumore |

Le condizioni terza e quarta spiegano perché le nane rosse siano i bersagli privilegiati, e perché i pianeti con atmosfere leggere e calde diano i segnali migliori.

Il segnale atmosferico ha un'entità calcolabile. Durante il transito l'atmosfera aggiunge al disco del pianeta un anello di spessore pari a qualche altezza di scala, quindi la profondità aumenta di una quantità proporzionale al prodotto del raggio del pianeta per l'altezza di scala, diviso per il quadrato del raggio stellare. Per {{pianeta}}, con un'altezza di scala di 9,8 chilometri, l'anello di cinque altezze di scala aggiungerebbe circa 36,9 parti per milione alla profondità di 2 641, cioè una variazione dell'1,4 per cento del segnale di transito, misurabile soltanto sommando molti transiti.

| Grandezza | Valore per {{pianeta}} |
|---|---|
| altezza di scala dell'atmosfera | 9,8 chilometri |
| spessore dell'anello, cinque altezze di scala | 49 chilometri |
| variazione della profondità | circa 36,9 parti per milione |
| frazione della profondità di transito | 1,4 per cento |

L'ultima riga mostra perché le atmosfere dense e fredde siano bersagli difficili: l'altezza di scala piccola riduce il segnale.

## Il confronto fra bersagli {#bersagli}

| Pianeta | Altezza di scala | Raggio stellare | Segnale atmosferico relativo |
|---|---|---|---|
| gioviano caldo attorno a una stella simile al Sole | centinaia di chilometri | 1 raggio solare | elevato |
| {{pianeta}} attorno a {{stella}} | 9,8 chilometri | 0,196 | modesto |
| Terra attorno al Sole | 8,4 | 1 | minimo |

La prima riga descrive i bersagli su cui la tecnica è stata sviluppata, perché un'atmosfera calda e leggera di un pianeta grande produce segnali di centinaia di parti per milione.

## Che cosa cambia nel genere di lavoro {#lavoro}

La scoperta di un pianeta richiede la sorveglianza di molte stelle e l'analisi statistica di molti segnali deboli; la caratterizzazione di un'atmosfera richiede l'osservazione ripetuta di un singolo oggetto con lo strumento più grande disponibile. Il primo lavoro premia la copertura, il secondo la profondità, e i due usano telescopi diversi: i fotometri a grande campo per il primo, i telescopi spaziali con spettrografi per il secondo.

| Attività | Risorsa critica |
|---|---|
| scoperta | tempo di sorveglianza su molte stelle |
| conferma | tempo su spettrografi di precisione |
| caratterizzazione atmosferica | tempo su telescopi grandi, molti transiti |

La terza riga descrive la risorsa più contesa, perché ogni spettro di trasmissione richiede decine di ore di osservazione su un singolo pianeta.

Ileana Scordato osserva che il passaggio cambia anche il criterio di scelta dei bersagli. Per la scoperta conviene osservare quante più stelle possibile, senza selezione; per la caratterizzazione conviene scegliere pochi sistemi con stelle brillanti e pianeti favorevoli, e la selezione precede l'osservazione. Le missioni recenti riflettono questa logica, perché TESS sorveglia stelle vicine e brillanti proprio per fornire bersagli adatti agli studi successivi.

## Perché il capitolo successivo cambia strumento {#strumento}

La scoperta di un pianeta si fa con fotometri a grande campo e con spettrografi di precisione; la misura di un'atmosfera richiede uno spettrografo a bordo di un telescopio grande, perché il segnale da misurare è la variazione della profondità del transito in funzione della lunghezza d'onda. La misura consiste nel confrontare lo spettro della stella durante il transito con quello fuori transito, e il rapporto fra i due fornisce la profondità in ciascuna banda: dove l'atmosfera del pianeta assorbe, il pianeta appare più grande e la profondità aumenta.

| Grandezza | Ordine di grandezza |
|---|---|
| profondità del transito di un gioviano caldo | uno per cento |
| variazione dovuta all'atmosfera | centinaia di parti per milione |
| profondità del transito di {{pianeta}} | 2 641 parti per milione |
| variazione dovuta alla sua atmosfera | circa 37 parti per milione |

Le righe seconda e quarta differiscono di un ordine di grandezza, e questa differenza decide quali bersagli siano praticabili.

La tecnica richiede inoltre una stabilità strumentale particolare. La variazione da misurare riguarda il confronto fra bande spettrali diverse osservate contemporaneamente, quindi gli errori comuni a tutte le bande si cancellano, mentre quelli dipendenti dalla lunghezza d'onda restano: la risposta del rivelatore, la trasmissione dell'ottica e, da terra, l'assorbimento dell'atmosfera terrestre. Da qui il vantaggio decisivo degli strumenti spaziali, che eliminano l'ultimo contributo.

| Fonte di errore | Si cancella nel confronto fra bande? |
|---|---|
| variazioni della luminosità stellare | sì, se simultanee in tutte le bande |
| macchie sulla superficie stellare | no, perché hanno colore diverso dalla fotosfera |
| risposta del rivelatore | no, va calibrata |
| atmosfera terrestre | no, varia con la lunghezza d'onda |

La seconda riga costituisce oggi il limite principale per le nane rosse, perché le loro macchie sono estese e la frazione di superficie coperta varia nel tempo.

## Domande {#esercizi}

::: esercizio Perché il transito serve [base]
Perché la misura di un'atmosfera richiede un pianeta che transita?
>>> soluzione
Perché soltanto durante il transito la luce della stella attraversa l'atmosfera del pianeta, imprimendovi le righe di assorbimento dei suoi componenti.
:::

::: esercizio L'altezza di scala [medio]
Perché un'atmosfera estesa produce un segnale maggiore?
>>> soluzione
Perché l'anello atmosferico che si aggiunge al disco del pianeta ha spessore pari a qualche altezza di scala: un'atmosfera calda e leggera, con altezza di scala grande, aggiunge più area e quindi più profondità al transito.
:::

::: esercizio Il segnale di {{pianeta}} [avanzato]
Perché l'atmosfera di {{pianeta}} sarebbe difficile da misurare malgrado il transito profondo?
>>> soluzione
Perché il segnale atmosferico dipende dall'altezza di scala invece che dal raggio del pianeta. L'atmosfera locale è fredda rispetto al proprio peso molecolare medio e sottoposta a una gravità di {{g|2}} metri al secondo quadrato, quindi la sua altezza di scala vale 9,8 chilometri: un anello di cinque altezze di scala misura 49 chilometri su un raggio di {{R|0}}, e aggiunge alla profondità del transito circa 36,9 parti per milione su 2 641, cioè l'1,4 per cento del segnale. Misurare una variazione di quell'ordine richiede la somma di molte decine di transiti con uno strumento spaziale, mentre un gioviano caldo, con altezza di scala di centinaia di chilometri, produce segnali di oltre un ordine di grandezza maggiori.
:::

## Fonti {#fonti}

Quaderno della specola di {{colonia}}, note di raccordo. Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Prossimi passi.
