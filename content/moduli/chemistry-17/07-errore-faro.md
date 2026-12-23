---
id: m07
titolo: Gli esponenti presi dall'equazione
sottotitolo: Un errore annotato nel registro del faro di {{pianeta}}: una previsione sul tempo di una reazione fatta leggendo gli ordini nei coefficienti dell'equazione bilanciata, una scorta consumata in metà del tempo previsto e la misura che ha rimesso le cose a posto
tipo: errore
livello: base
minuti: 35
luogo: sito:faro
concetti: legge cinetica; ordine di reazione; costante di velocità; metodo delle velocità iniziali; passaggi elementari e meccanismo
fonti: K. J. Laidler, Chemical Kinetics, 3ª edizione, Harper and Row, 1987, capitolo 2; IUPAC, Compendium of Chemical Terminology (Gold Book), voci «order of reaction» e «elementary reaction»; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17B; Libro della galassia, capitolo «Velocità di reazione», sezione «Errori frequenti»
---
## L'annotazione {#annotazione}

Il faro che segna l'imbocco della valle di {{pianeta}} ha un generatore chimico di riserva, che produce calore facendo reagire due soluzioni conservate in serbatoi separati. Il registro riporta, con la data di due mesi fa, questa annotazione del custode di turno: «Caricato il serbatoio di A al doppio della concentrazione per avere il quadruplo di calore e il doppio di autonomia, come dalla legge cinetica. Autonomia effettiva: metà di quella prevista, e calore soltanto raddoppiato. Rivedere il calcolo.»

Rasmus Thorvald porta la pagina in classe insieme al foglio dei conti.

## Il ragionamento del custode {#ragionamento}

L'equazione della reazione è

$$\mathrm{2\,A + B \longrightarrow prodotti} ,$$

e il custode aveva scritto la legge cinetica leggendo gli esponenti nei coefficienti:

$$v = k\,[\mathrm{A}]^2[\mathrm{B}] .$$

Con quella legge, raddoppiando la concentrazione di A la velocità diventa quattro volte maggiore, e il custode ne aveva dedotto che il generatore avrebbe consumato il reagente quattro volte più in fretta, dando però il quadruplo di calore al secondo e, per via delle moli raddoppiate, il doppio di autonomia.

## Dove sta l'errore {#errore}

Anjali Raghunathan, chiamata in classe, indica il punto esatto. Gli ordini di reazione si determinano sperimentalmente, e coincidono con i coefficienti soltanto se l'equazione descrive un passaggio elementare, cioè una reazione che avviene in un solo urto. Un urto simultaneo fra tre molecole, due di A e una di B, è un evento raro; quasi sempre un'equazione con coefficienti così nasconde più passaggi.

La misura al banco, fatta con il metodo delle velocità iniziali, ha dato per questa reazione

$$v = k\,[\mathrm{A}][\mathrm{B}] ,$$

cioè ordine uno rispetto ad A. Raddoppiando A la velocità raddoppia soltanto, e il generatore consuma il reagente a un ritmo doppio invece che quadruplo. Da lì la discrepanza nel calore prodotto.

## Il meccanismo {#meccanismo}

La spiegazione sta nei passaggi. Il meccanismo proposto è

$$\mathrm{A + B \longrightarrow I} \qquad\text{(lento)}$$

$$\mathrm{I + A \longrightarrow prodotti} \qquad\text{(veloce)}$$

dove I è un intermedio. Il primo passaggio, che è lo stadio determinante, coinvolge una molecola di A e una di B, e detta la legge cinetica. La seconda molecola di A, che pure compare nell'equazione complessiva, entra in un passaggio veloce, e la velocità complessiva la ignora.

Gli studenti notano che l'equazione bilanciata resta corretta: due moli di A si consumano per ogni mole di B, e la stechiometria dell'autonomia resta quella. Sono gli esponenti a non derivare dai coefficienti.

## Il conto corretto {#conto}

Con la legge giusta il conto dell'autonomia si rifà in due righe. L'energia disponibile è proporzionale alle moli caricate, che raddoppiano con la concentrazione; la potenza è proporzionale alla velocità, che pure raddoppia. L'autonomia, cioè energia divisa potenza, resta quindi la stessa, mentre la potenza raddoppia.

Era proprio quello che serviva al faro in una notte fredda, e il custode l'aveva ottenuto; il suo errore stava nell'aspettarsi in più un'autonomia maggiore. Con la legge che aveva immaginato lui, invece, l'autonomia sarebbe stata la metà: il quadruplo di potenza e il doppio di energia.

## La regola nel registro {#regola}

Il registro ha ora una riga nuova, che Rasmus fa copiare alla classe: gli ordini si misurano, i coefficienti si bilanciano, e soltanto nei passaggi elementari i due numeri coincidono. Sotto, il custode successivo ha aggiunto la tabella delle tre leggi cinetiche misurate sui tre generatori chimici della colonia, con la data della misura e il nome di chi l'ha eseguita.

Anjali approva, e aggiunge l'osservazione che tiene per ultima nei suoi corsi: quando una previsione cinetica sbaglia di un fattore due o quattro, la prima cosa da sospettare sono gli esponenti.

## Perché l'errore è tanto comune {#comune}

Anjali spiega alla classe perché questo errore ricorre in ogni corso e in molti laboratori. La causa è una somiglianza di forma: l'equazione bilanciata e la legge cinetica contengono le stesse sostanze e dei numeri, e la tentazione di leggerli come se fossero gli stessi numeri è forte.

La differenza, però, è di natura. L'equazione bilanciata è una contabilità degli atomi, e i coefficienti dicono in quali proporzioni le sostanze si consumano e si formano; la legge cinetica è una descrizione sperimentale del ritmo, e gli esponenti dicono quanto la velocità risente di ciascuna concentrazione. Una contabilità e un ritmo sono cose diverse, e nessuna regola generale lega le une agli altri.

C'è un solo caso in cui coincidono, ed è quello di un passaggio elementare, perché lì il numero di molecole che devono incontrarsi è anche il numero di molecole che l'equazione conta. Anjali suggerisce un controllo rapido per riconoscere le equazioni troppo affollate per essere elementari. Se la somma dei coefficienti dei reagenti supera tre, l'evento richiederebbe l'urto simultaneo di quattro o più particelle, che è praticamente impossibile.

Il registro del faro, da allora, porta l'avvertimento in testa alla pagina dei generatori chimici: gli esponenti si misurano.

## Domande {#esercizi}

::: esercizio La previsione giusta [base]
Con $v = k[\mathrm{A}][\mathrm{B}]$, che cosa succede alla velocità se si raddoppiano tutte e due le concentrazioni? E con $v = k[\mathrm{A}]^2[\mathrm{B}]$?
>>> soluzione
Nel primo caso la velocità quadruplica; nel secondo diventa otto volte maggiore.
:::

::: esercizio L'ordine dal meccanismo [base]
Se lo stadio lento fosse $\mathrm{A + A \rightarrow I}$, quale legge cinetica si osserverebbe?
>>> soluzione
$v = k[\mathrm{A}]^2$, con ordine zero rispetto a B, perché B non partecipa allo stadio determinante.
:::

::: esercizio Il controllo dei coefficienti [base]
Quali di queste equazioni potrebbero descrivere un passaggio elementare: $\mathrm{A \rightarrow B + C}$, $\mathrm{2\,A + 2\,B \rightarrow P}$, $\mathrm{A + B \rightarrow P}$?
>>> soluzione
La prima, unimolecolare, e la terza, bimolecolare. La seconda richiederebbe l'urto simultaneo di quattro particelle, che è praticamente impossibile.
:::
