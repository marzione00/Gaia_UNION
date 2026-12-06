---
id: m13
titolo: Il serbatoio della Miniera Marora
sottotitolo: Un caso di decisione su come svuotare un serbatoio di acqua acida; la legge di Torricelli come equazione differenziale separabile, il livello che scende fino a zero in un tempo finito, il confronto fra due valvole, una pompa e una soluzione in due fasi con un limite di portata, e ciò che l'equazione non può dire sul passato
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: equazioni separabili, esistenza e unicità; equazioni differenziali del primo ordine; teorema fondamentale del calcolo; regole di derivazione e regola della catena
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «Quando l'incognita è una funzione del tempo» e «Il teorema fondamentale e le primitive»; legge di Torricelli per l'efflusso da un foro, con un coefficiente di efflusso di circa 0,6; drenaggio acido delle miniere di solfuri; il serbatoio e i suoi dati sono di fantasia
---
## Un serbatoio da svuotare {#serbatoio}

La Miniera Marora fu abbandonata trentadue anni fa, quando il filone di minerale ricco di zolfo si esaurì. Portare il minerale in orbita avrebbe richiesto di superare la velocità di fuga del pianeta, quasi nove chilometri al secondo, e la spesa aveva superato il valore del carico. Del cantiere restano serbatoi, container e macchinari immobili. In uno dei serbatoi si è raccolta in questi anni acqua piovana che ha attraversato i detriti di minerale: l'acqua a contatto con i solfuri diventa acida, e il serbatoio, corroso, comincia a perdere. Venanzio Ruggerini porta il caso alla classe di Gilberta Mazzocchi: il serbatoio va svuotato nel bacino di neutralizzazione della colonia {{colonia}}, che però può trattare al più 5 litri al secondo.

Il serbatoio è un cilindro verticale con un raggio di 2 m, pieno fino a un'altezza di 4 m: contiene circa 50 m³ d'acqua. Sul fondo c'è un raccordo a cui si può montare una valvola da 5 cm di diametro oppure una da 3,5 cm. Nella miniera c'è anche una vecchia pompa, che potrebbe estrarre l'acqua a portata costante, se funzionasse ancora.

## La legge di Torricelli {#torricelli}

Gilberta propone il modello. Secondo la legge di Torricelli l'acqua esce da un foro sul fondo con una velocità $\sqrt{2gh}$, dove $h$ è l'altezza dell'acqua sopra il foro: la stessa velocità di un corpo caduto da quell'altezza. La portata è il prodotto della velocità per l'area del foro, ridotta da un coefficiente di efflusso di circa 0,6, perché il getto si restringe uscendo. Se $A$ è l'area della base del serbatoio e $a$ quella del foro, la quantità d'acqua persa in un istante abbassa il livello, e
$$A\,h'(t)=-0{,}6\,a\sqrt{2g\,h(t)}.$$
È un'equazione differenziale separabile. Ninfa Bellagamba la risolve con Gilberta: dividendo per $\sqrt h$, dove $h$ è positivo, il primo membro diventa la derivata di $2\sqrt h$, e quindi $\sqrt h$ diminuisce a velocità costante. Detta $K=0{,}6\,(a/A)\sqrt{2g}$, si ha
$$\sqrt{h(t)}=\sqrt{h_0}-\frac K2\,t,$$
e il serbatoio si svuota esattamente nel tempo $T=2\sqrt{h_0}/K$. Ninfa osserva una differenza importante rispetto al campione di basalto: lì la temperatura si avvicinava all'equilibrio senza mai raggiungerlo, qui il livello arriva a zero in un tempo finito. La differenza viene dalla radice quadrata: quando il livello è basso, la velocità di discesa diminuisce come $\sqrt h$, più lentamente di $h$, troppo poco per fermare la discesa.

## Due valvole e una pompa {#opzioni}

Con la gravità del pianeta, circa 7,7 m/s², Ninfa calcola le grandezze delle tre opzioni. Con la valvola da 5 cm la portata iniziale è di circa 9,3 litri al secondo, quasi il doppio di quella che il bacino può trattare, e il serbatoio si svuota in circa 3,0 ore. Con la valvola da 3,5 cm, che ha un'area circa metà, la portata iniziale scende a circa 4,5 litri al secondo, entro il limite, ma lo svuotamento richiede circa 6,1 ore: il doppio, perché il tempo è inversamente proporzionale all'area del foro. La pompa, a 5 litri al secondo costanti, svuoterebbe il serbatoio in circa 2,8 ore.

Tarcisio Pignatelli osserva che la pompa, a parità di portata massima, è più rapida della valvola piccola. Gilberta spiega perché: con lo scarico per gravità la portata è massima all'inizio e poi diminuisce insieme al livello, e se la portata iniziale deve stare sotto il limite, per tutto il resto del tempo si scarica molto meno del possibile. La pompa, invece, lavora sempre al limite. Venanzio, però, è prudente: la pompa è ferma da trentadue anni, l'acqua è acida, e un guasto a metà lavoro lascerebbe il serbatoio aperto in un punto scomodo.

## Una soluzione in due fasi {#fasi}

Ninfa propone di combinare le due valvole. Si comincia con la valvola piccola; quando il livello è sceso abbastanza da far stare anche la valvola grande sotto il limite, la si sostituisce. Con la valvola grande la portata vale circa $9{,}3\sqrt{h/4}$ litri al secondo, e resta sotto 5 quando $h\le4\,(5/9{,}3)^2\approx1{,}16$ m. Il tempo per scendere da 4 m a 1,16 m con la valvola piccola, per la legge della radice, è proporzionale a $\sqrt4-\sqrt{1{,}16}$, e vale circa 2,8 ore; il resto, con la valvola grande, richiede circa 1,6 ore. In tutto circa 4,5 ore, contro le 6,1 della sola valvola piccola, senza mai superare i 5 litri al secondo e senza usare la pompa.

Gilberta fa notare che l'equazione ha guidato la decisione in ogni passo: ha dato la portata in funzione del livello, il livello in funzione del tempo e il momento del cambio. Venanzio chiede quanto pesi la gravità debole del pianeta. Sulla Terra, con una gravità più forte, l'acqua uscirebbe più veloce, e lo svuotamento sarebbe più breve di circa l'11%, perché il tempo è inversamente proporzionale a $\sqrt g$; detto al contrario, qui serve circa il 13% di tempo in più che sulla Terra.

## La decisione {#decisione}

Il consiglio adotta lo svuotamento in due fasi. Il cambio di valvola avverrà quando il sensore di livello segnerà 1,2 m, con un piccolo margine rispetto al valore calcolato, e la pompa resterà pronta come riserva. Tarcisio aggiunge un controllo: ogni mezz'ora si confronterà il livello misurato con quello previsto, e una discrepanza segnalerà un intasamento della valvola o una perdita.

Ninfa propone di usare la prima ora di svuotamento per controllare il modello. Se la legge di Torricelli vale, la radice quadrata del livello deve scendere in modo lineare: con la valvola piccola, partendo da $\sqrt4=2$, dopo un'ora dovrebbe valere circa $2-0{,}33=1{,}67$, cioè un livello di circa 2,8 m. Se il livello misurato fosse più alto, la valvola sarebbe in parte intasata, o il coefficiente di efflusso più piccolo del previsto; se fosse più basso, il serbatoio perderebbe anche da qualche altra parte. Gilberta osserva che trasformare i dati, qui con una radice quadrata, come per il campione di basalto con un logaritmo, rende evidente se un modello regge: una retta si riconosce a occhio, una curva molto meno.

## Che cosa l'equazione non sa {#passato}

Prima di chiudere, Ninfa pone una domanda curiosa. Se si trovasse un serbatoio già vuoto con la valvola aperta, si potrebbe dire da quanto tempo è vuoto? Gilberta risponde che l'equazione non lo permette, e spiega perché. Il livello sempre nullo è una soluzione; ma anche ogni livello che scende secondo la legge della radice fino a zero in un istante qualunque del passato, e poi resta nullo, è una soluzione. Tutte arrivano allo stesso stato, il serbatoio vuoto. Andando indietro nel tempo, a partire da $h=0$, le soluzioni sono infinite. La ragione è la stessa dell'equazione $y'=2\sqrt{|y|}$: la radice quadrata cresce troppo in fretta vicino a zero, e il teorema di unicità non si applica proprio lì. Tarcisio commenta che anche questo è un dato utile: un serbatoio vuoto non porta con sé la data in cui si è svuotato.

## Domande di controllo {#controllo}

::: esercizio Il tempo di svuotamento [base]
Con la valvola da 5 cm, quanto tempo serve per far scendere il livello da 4 m a 1 m?
>>> soluzione
Il tempo è proporzionale a $\sqrt{h_0}-\sqrt{h}$: per svuotare tutto, cioè per $\sqrt4-0=2$, servono 3,0 ore; per $\sqrt4-\sqrt1=1$ serve metà del tempo, 1,5 ore.
:::

::: esercizio Il livello a metà tempo [base]
Dopo metà del tempo totale di svuotamento, a che altezza è l'acqua, partendo da 4 m?
>>> soluzione
$\sqrt h$ scende in modo lineare da 2 a 0, quindi a metà tempo vale 1: l'altezza è 1 m, un quarto di quella iniziale. Tre quarti dell'acqua sono già usciti.
:::

::: esercizio Un serbatoio più alto [medio]
Un serbatoio con la stessa base è pieno fino a 9 m. Di quanto aumentano la portata iniziale e il tempo di svuotamento con la valvola da 5 cm?
>>> soluzione
La portata iniziale è proporzionale a $\sqrt{h_0}$: cresce di $\sqrt{9/4}=1{,}5$ volte, circa 13,9 litri al secondo. Anche il tempo è proporzionale a $\sqrt{h_0}$: circa 4,5 ore invece di 3,0.
:::
