---
id: m12
titolo: Gli irrigatori delle serre
sottotitolo: Sette angoli, sette gittate misurate e il confronto con la formula ideale, che rivela dove e quanto l'aria accorcia i getti
tipo: dati
livello: applica
minuti: 35
luogo: sito:serre
concetti: gittata; angolo di lancio e gittata massima; resistenza dell'aria nelle traiettorie; tempo di volo; incertezza e sensibilità della gittata; limiti delle idealizzazioni cinematiche
fonti: Libro della galassia, capitolo «Traiettorie e lanci», paragrafi «Limiti delle idealizzazioni cinematiche» e «Misura, incertezza e validità del modello»; le misure sono di fantasia
c-ri: 64/g
---
## Un ugello e un goniometro {#ugello}

Nelle serre della colonia, Matteo Rinaldi deve sostituire gli irrigatori delle aiuole più grandi con ugelli a getto, che lanciano l'acqua in archi lunghi sopra le piante. Per scegliere l'inclinazione degli ugelli fa una prova: monta un ugello su un supporto girevole al livello del suolo, con un goniometro, e regola la pompa in modo che l'acqua esca sempre a 8,0 m/s, misurati con un flussimetro. Per sette inclinazioni diverse misura con un nastro la distanza a cui il centro del getto tocca terra.

## I dati {#dati}

Con l'ugello al livello del suolo, la formula ideale della gittata dà $R = v_0^2\sin 2\theta/g$, cioè circa {{ri|2}} metri moltiplicati per il seno del doppio dell'angolo.

| Angolo | Gittata ideale (m) | Gittata misurata (m) | Rapporto |
|---|---|---|---|
| 15° | 3,82 | 3,70 | 0,97 |
| 30° | 6,61 | 6,25 | 0,95 |
| 40° | 7,52 | 6,95 | 0,92 |
| 45° | 7,63 | 6,90 | 0,90 |
| 50° | 7,52 | 6,70 | 0,89 |
| 60° | 6,61 | 5,70 | 0,86 |
| 75° | 3,82 | 3,10 | 0,81 |

Ogni gittata misurata è la media di tre prove, con una dispersione di circa cinque centimetri.

## Che cosa si vede {#lettura}

La prima osservazione è che le gittate misurate sono tutte minori di quelle ideali. La differenza varia con l'angolo: il rapporto fra misura e teoria scende da 0,97 per il getto più basso a 0,81 per il più alto. Se l'unica causa fosse un errore di taratura della velocità, per esempio un flussimetro che segna il due per cento in più del vero, il rapporto sarebbe lo stesso per tutti gli angoli, perché la gittata è proporzionale al quadrato della velocità. Un rapporto che cambia con l'angolo indica una causa che dipende dalla traiettoria.

La seconda osservazione riguarda gli angoli gemelli. Secondo la formula ideale, 30 e 60 gradi danno la stessa gittata, come 40 e 50, e 15 e 75. Nei dati, invece, l'angolo più alto della coppia arriva sempre meno lontano: 5,70 m contro 6,25, 6,70 contro 6,95, 3,10 contro 3,70. La simmetria della parabola ideale è rotta.

La terza osservazione riguarda l'angolo migliore. La gittata misurata più lunga, 6,95 m, si ottiene a 40 gradi, prima dei 45. Con i dati a disposizione, l'angolo ottimale sta fra 40 e 45 gradi, probabilmente più vicino a 40.

## La causa {#causa}

Le tre osservazioni hanno una spiegazione comune: la resistenza dell'aria, che sottrae velocità al getto durante il volo. L'effetto cresce con la durata del volo, perché l'aria agisce tanto più a lungo quanto più il getto resta sospeso. Nella formula ideale il tempo di volo vale $2v_0\sin\theta/g$, e cresce con l'angolo: un getto a 75 gradi resta in aria più di tre volte e mezzo più a lungo di uno a 15 gradi. È proprio l'ordine in cui il rapporto fra misura e teoria peggiora.

L'aria spiega anche la rottura della simmetria. Due getti gemelli hanno la stessa gittata ideale, ma quello più alto vola più a lungo e perde più velocità; arriva quindi meno lontano. E sposta l'angolo ottimale verso il basso: conviene rinunciare a un poco della gittata ideale, che a 40 gradi è appena inferiore a quella a 45, per guadagnare un volo più breve e meno frenato.

Matteo osserva un dettaglio che conferma la spiegazione. I getti ad angolo alto, durante il volo, si rompono in gocce prima di quelli bassi: le gocce, più piccole del getto compatto, sono frenate molto di più dall'aria, e cadono prima. Le misure andrebbero ripetute con un getto più compatto, o con ugelli diversi, per separare l'effetto del getto che si frammenta da quello dell'aria sul getto intero.

## Dalla prova alla scelta {#scelta}

Per le aiuole più grandi, larghe quattordici metri, Matteo vuole due file di ugelli, una per lato, con getti che arrivino al centro dell'aiuola, a sette metri. Con 8,0 m/s, la tabella dice che soltanto gli angoli fra 40 e 45 gradi arrivano quasi a sette metri, senza alcun margine. Matteo sceglie di montare gli ugelli a 40 gradi e di aumentare un poco la pressione della pompa, in modo che la velocità di uscita salga a circa 8,3 m/s: con la gittata proporzionale al quadrato della velocità, il getto guadagna quasi l'otto per cento, e arriva al centro con un margine di qualche decimetro.

La prova illustra un uso tipico dei modelli ideali. La formula della gittata dà l'ordine di grandezza e le dipendenze principali, dal quadrato della velocità e dal seno del doppio dell'angolo. Le misure dicono di quanto la realtà se ne discosta, e in quale direzione. La scelta finale si fa con entrambi.

## Bagnare un'aiuola intera {#aiuola}

Un getto con un solo angolo e una sola velocità bagna una striscia stretta intorno al punto di arrivo. Le piante, invece, crescono su tutta l'aiuola. Gli irrigatori veri risolvono il problema in due modi, e Matteo li conosce entrambi. Il primo è far ruotare l'ugello intorno a un asse verticale: il getto descrive allora un cerchio intorno all'irrigatore, alla distanza della gittata. Il secondo è variare continuamente l'angolo o la velocità di uscita, in modo che il punto di arrivo si sposti avanti e indietro fra l'irrigatore e la gittata massima.

La fisica dei lanci dice dove si concentra l'acqua in questo secondo caso. Se l'angolo varia in modo uniforme fra 0 e 45 gradi, la gittata cresce rapidamente per gli angoli bassi e lentamente vicino a 45, dove la curva della gittata è piatta. Gli angoli vicini a 45 gradi mandano quindi l'acqua quasi tutti nello stesso posto, vicino alla gittata massima, e il bordo esterno dell'area bagnata riceve più acqua del centro. Gli irrigatori ben progettati compensano l'effetto passando meno tempo vicino all'angolo della gittata massima. Matteo osserva che la stessa piattezza della curva, che rende il lanciasagole del faro poco sensibile agli errori di mira, qui diventa un difetto da correggere.

## Domande di controllo {#controllo}

::: esercizio Il rapporto costante [base]
Se il flussimetro segnasse 8,0 m/s mentre la velocità vera fosse 7,8 m/s, in assenza d'aria, quale rapporto fra gittata misurata e ideale si troverebbe per tutti gli angoli?
>>> soluzione
$(7{,}8/8{,}0)^2 \approx 0{,}95$, uguale per tutti gli angoli, perché la gittata è proporzionale al quadrato della velocità.
:::

::: esercizio La nuova pressione [medio]
Con l'ugello a 40° e la velocità aumentata a 8,3 m/s, stima la gittata reale, supponendo che il rapporto fra gittata misurata e ideale resti circa 0,92.
>>> soluzione
La gittata ideale vale $8{,}3^2\sin 80^\circ/{{g|2}} \approx 8{,}09$ m; con il rapporto 0,92, la gittata reale vale circa 7,4 m, oltre i sette metri richiesti.
:::

::: esercizio Gli angoli gemelli nei dati [medio]
Con i dati della tabella, calcola la differenza percentuale fra le gittate misurate a 30° e a 60°. Che cosa prevede la formula ideale?
>>> soluzione
$(6{,}25 - 5{,}70)/6{,}25 \approx 8{,}8$ per cento. La formula ideale prevede una differenza nulla, perché $\sin 60^\circ = \sin 120^\circ$: la differenza misurata è un effetto dell'aria.
:::
