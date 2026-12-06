---
id: m08
titolo: I registri schiacciati dell'avamposto Isse
sottotitolo: Sei errori trovati nei registri di un avamposto abbandonato, ciascuno con la correzione; un logaritmo applicato a una grandezza con unità, un'assorbanza letta come percentuale, un ordine di reazione dedotto dai coefficienti, un dimezzamento creduto costante, un pH neutro che non tiene conto della temperatura e un periodo calcolato con la distanza sbagliata
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: dimensioni e omogeneità delle leggi; legge di Beer e Lambert e assorbanza; ordini di reazione e reazioni reversibili; cinetica del primo ordine e tempo di dimezzamento; pH ed equilibrio di un acido debole; energia orbitale, vis viva e legge dei periodi
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», paragrafi «Le dimensioni di una legge», «L'ordine della reazione non si legge dai coefficienti», «Una misura di luce diventa una concentrazione», «Logaritmi, acidità e potenziale elettrico» ed «Energia ed eccentricità»; i registri dell'avamposto sono di fantasia
---
## Moduli sotto il ghiaccio {#avamposto}

L'avamposto Isse fu lasciato diciassette anni fa, quando l'avanzata del ghiaccio schiacciò i moduli più esposti. Nei moduli rimasti in piedi gli strumenti sono ancora sui banchi, coperti dalla polvere fine che il vento solleva dai crepacci. Tecla Pedrazzini ha accompagnato la classe della colonia {{colonia}} a recuperare i registri dei ricercatori, che contengono calcoli di chimica, di fisica e di astronomia. Molti sono corretti; sei contengono errori che si ritrovano ancora oggi nei quaderni degli studenti, e la lezione consiste nel riconoscerli.

## Primo errore: il logaritmo di un litro {#logaritmo}

Una pagina studia il consumo di una sostanza in una vasca e scrive $\ln c=\ln(5\ \mathrm{mg/L})-kt$, poi calcola $\ln(5\ \mathrm{mg/L})\approx1{,}61$. Il numero dipende dall'unità scelta: con i grammi per litro sarebbe $\ln0{,}005\approx-5{,}30$. Un logaritmo, come un esponenziale, si può calcolare soltanto di un numero puro. La correzione scrive $\ln(c/c_0)=-kt$, con il rapporto fra due concentrazioni misurate nella stessa unità, oppure divide la concentrazione per un'unità di riferimento dichiarata, come fa la definizione del pH con la concentrazione standard di una mole per litro. Arcangelo Iacobelli nota che anche l'esponente $kt$ deve essere un numero puro: se $t$ è in ore, $k$ va espresso nell'inverso delle ore.

## Secondo errore: un'assorbanza letta come percentuale {#assorbanza}

Un'altra pagina confronta due campioni: il primo ha assorbanza 1, il secondo 2, e il ricercatore annota che il secondo «assorbe il doppio della luce». Un'assorbanza 1 significa una trasmittanza di un decimo: passa il dieci per cento della luce, ne viene assorbito il novanta. Un'assorbanza 2 significa una trasmittanza di un centesimo: viene assorbito il novantanove per cento. Il secondo campione contiene il doppio della sostanza, perché l'assorbanza è proporzionale alla concentrazione, ma la luce assorbita è passata dal 90 al 99 per cento, e quella trasmessa si è ridotta di dieci volte. La scala logaritmica trasforma i rapporti di trasmittanza in differenze di assorbanza.

## Terzo errore: l'ordine dai coefficienti {#ordine}

Una scheda di chimica considera la reazione dell'idrogeno con il bromo, $\mathrm H_2+\mathrm{Br}_2\to2\,\mathrm{HBr}$, e scrive la velocità come $k[\mathrm H_2][\mathrm{Br}_2]$, ricavando gli esponenti dai coefficienti dell'equazione. Per questa reazione le misure, già all'inizio del Novecento, diedero una legge molto diversa: all'inizio della reazione la velocità cresce con la radice quadrata della concentrazione del bromo, e il bromuro di idrogeno prodotto la rallenta. La reazione procede attraverso una catena di passaggi intermedi, e la legge cinetica riflette quei passaggi. I coefficienti stechiometrici dicono in che rapporto le sostanze si consumano e si formano; gli esponenti della legge di velocità si ricavano dagli esperimenti.

## Quarto errore: un dimezzamento creduto costante {#dimezzamento}

Un registro descrive una reazione del secondo ordine, con $1/c$ che cresce linearmente nel tempo, e il primo dimezzamento richiede due ore. Il ricercatore conclude che dopo sei ore resterà un ottavo della concentrazione iniziale, come se ogni due ore se ne perdesse metà. Il tempo di dimezzamento costante è una proprietà del primo ordine. Nel secondo ordine $c=c_0/(1+kc_0t)$, e il primo dimezzamento impone $kc_0=1/2$ per ora. Dopo sei ore $kc_0t=3$, e resta un quarto della concentrazione iniziale: il doppio di quanto previsto. Ogni dimezzamento successivo dura il doppio del precedente, due ore, poi quattro, poi otto.

## Quinto errore: il pH neutro a ogni temperatura {#neutro}

Una pagina riporta il pH dell'acqua di fusione appena prodotta, a zero gradi: 7,47, con il commento «leggermente basica». Il valore 7 corrisponde all'acqua neutra soltanto intorno ai 25 gradi. L'acqua pura contiene ioni idrogeno e ioni ossidrile in quantità uguali, e il loro prodotto, il prodotto ionico dell'acqua, cambia con la temperatura: a zero gradi il suo logaritmo cambiato di segno vale circa 14,94, e il pH neutro è la metà, circa 7,47. L'acqua del registro era dunque neutra. Tecla aggiunge che anche la convenzione per cui il pH va da 0 a 14 è un riferimento comodo per le soluzioni diluite a temperatura ambiente, privo di valore matematico universale.

## Sesto errore: il periodo con la distanza minima {#periodo}

L'ultima pagina riguarda una cometa con distanza minima dalla stella di 0,5 unità astronomiche e distanza massima di 4,5. Il ricercatore applica la terza legge di Keplero alla distanza minima e trova un periodo di $\sqrt{0{,}5^3}\approx0{,}35$ anni, circa quattro mesi. La legge dei periodi usa il semiasse maggiore, la semisomma delle distanze estreme, che qui vale 2,5 unità astronomiche: il periodo è $\sqrt{2{,}5^3}\approx3{,}95$ anni. Gregorio Cavazzuti, che rilegge la pagina con la classe, osserva che un controllo semplice avrebbe rivelato l'errore: in quattro mesi la cometa avrebbe dovuto percorrere un'orbita che si spinge a 4,5 unità astronomiche dalla stella, poco meno della distanza di Giove dal Sole, con velocità molto maggiori di quelle misurate.

## Che cosa hanno in comune {#comune}

Tecla chiede alla classe di trovare un filo comune. Ciascun errore ha usato una regola fuori dal suo campo: il logaritmo per una grandezza con unità, la proporzionalità per una scala logaritmica, la stechiometria per la cinetica, una proprietà del primo ordine per il secondo, un valore valido a 25 gradi per un'altra temperatura, una distanza qualunque al posto del semiasse maggiore. Per ciascuno esiste un controllo rapido: le unità di misura, il calcolo inverso della trasmittanza, il confronto con i dati, un secondo dimezzamento, il prodotto ionico alla temperatura giusta, l'ordine di grandezza della velocità.

## Per esercitarsi a trovare errori {#esercizi}

::: esercizio La luce di un'assorbanza mezza [base]
Un campione ha assorbanza 0,5. Quale percentuale della luce viene trasmessa e quale assorbita?
>>> soluzione
La trasmittanza è $10^{-0{,}5}\approx0{,}316$: passa il 31,6 per cento della luce e ne viene assorbito il 68,4 per cento.
:::

::: esercizio Due dimezzamenti del secondo ordine [base]
Correggi la frase: «Dopo un tempo pari a due volte il primo dimezzamento, una reazione del secondo ordine ha consumato tre quarti del reagente».
>>> soluzione
Con $c=c_0/(1+kc_0t)$ e $kc_0t_{1/2}=1$, al tempo $2t_{1/2}$ si ha $c=c_0/3$: è stato consumato due terzi del reagente. Tre quarti verrebbero consumati soltanto al tempo $3t_{1/2}$.
:::

::: esercizio L'acqua neutra a 60 gradi [medio]
A 60 gradi il prodotto ionico dell'acqua ha logaritmo cambiato di segno uguale a circa 13,02. Qual è il pH dell'acqua pura a quella temperatura? Un campione con pH 6,8 a 60 gradi è acido o basico?
>>> soluzione
Nell'acqua pura le concentrazioni di ioni idrogeno e ossidrile sono uguali, quindi il pH neutro è $13{,}02/2=6{,}51$. Un campione con pH 6,8 ha meno ioni idrogeno dell'acqua neutra a quella temperatura: è leggermente basico.
:::
