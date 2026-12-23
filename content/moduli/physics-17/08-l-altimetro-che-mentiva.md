---
id: m08
titolo: L'altimetro che mentiva
sottotitolo: Il relitto di un drone da ricognizione, precipitato contro una lama di ghiaccio perché il suo altimetro a ultrasuoni usava la velocità del suono della Terra, diventa lo studio di un errore sulle onde, trattare una proprietà del mezzo come una costante universale, e degli errori che le somigliano
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: velocità del suono; lunghezza d'onda, frequenza e velocità; riflessione; onda meccanica
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», paragrafo «Suono: velocità, intensità, risonanza e Doppler»; il racconto del drone è di fantasia
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-te: 2*3/343*1000
c-hr: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))*3/343
c-er: 100*(1-sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/343)
c-tv: sqrt(1.35*8.314*(T-15)/(co2*0.044+(1-co2)*0.028))
c-lu: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/40000*1000
---
## Il relitto {#relitto}

In un campo di lame di ghiaccio a est di {{colonia}}, dove il sole ha scolpito la neve in file di creste affilate alte fino a due metri e mezzo, giace il relitto di un drone da ricognizione, con un'elica spezzata e il muso schiacciato contro una lama. Il drone doveva sorvolare il campo a bassa quota per fotografarlo, mantenendosi sempre a tre metri dal suolo. Freya Halvorsen, che ha partecipato all'indagine sull'incidente, vi accompagna Davi Brandão.

## Che cosa accadde {#accadde}

Il drone era stato costruito su un altro pianeta e portato alla colonia con un carico di materiali. Per mantenere la quota sopra il terreno irregolare, usava un altimetro a ultrasuoni: un piccolo altoparlante, sotto la pancia del drone, emetteva brevi impulsi di suono a 40 000 hertz, e un microfono accanto registrava l'eco riflessa dal suolo. Il computer di bordo misurava il tempo fra l'impulso e l'eco, lo moltiplicava per la velocità del suono e lo divideva per due, perché il suono fa il viaggio di andata e ritorno, e otteneva la distanza dal suolo.

Al primo volo il drone partì regolarmente, raggiunse il campo di lame, scese alla quota impostata e cominciò a seguire il terreno. Dopo pochi minuti, passando sopra una fila di lame più alte delle altre, ne urtò una con il muso e cadde.

## Il ragionamento del costruttore {#ragionamento}

Il registro del drone mostrava che l'altimetro aveva funzionato. Il microfono riceveva le eco, e il computer calcolava una quota di tre metri, stabile. Il programma era stato scritto con un valore fisso della velocità del suono: 343 metri al secondo, il valore dell'aria della Terra a una ventina di gradi. Per il costruttore, la velocità del suono era una costante, come la velocità della luce, e misurarla gli sembrava superfluo.

## L'errore {#errore}

La velocità del suono è una proprietà del mezzo, e dipende dalla temperatura e dalla massa molare del gas. Nell'aria del pianeta, fredda e ricca di anidride carbonica, il suono viaggia a circa {{cs|0}} metri al secondo. Un'eco che, nell'aria terrestre, sarebbe tornata dopo circa {{te|1}} millisecondi da un suolo a tre metri, nell'aria del pianeta tornava dopo lo stesso tempo da un suolo molto più vicino:

$$h_\text{vera} = \frac{c_\text{pianeta}\,t}{2} = 3\ \text{m} \times \frac{ {{cs|0}} }{343} \approx {{hr|2}}\ \text{m}.$$

Il drone credeva di volare a tre metri e volava a poco più di due: l'altimetro sovrastimava la quota di circa un terzo, e il margine sopra il terreno si era ridotto di circa il {{er|0}} per cento. Sopra le lame più alte, alte quasi due metri e mezzo, il margine era sparito.

L'errore è insidioso perché la misura sembra perfetta. Le eco arrivano, i numeri sono stabili, il drone vola senza oscillazioni; soltanto la scala è sbagliata. Un altimetro a ultrasuoni misura un tempo, e la distanza è il prodotto di quel tempo per una velocità che appartiene all'aria, e che va misurata nell'aria in cui il drone vola.

## La correzione {#correzione}

Dopo l'incidente, i tecnici della colonia corressero il programma dei droni in due modi. Il primo fu ovvio: sostituire 343 con la velocità del suono del pianeta. Ma la velocità del suono dipende dalla temperatura, e sul pianeta la temperatura cambia molto fra il giorno e la notte: con quindici gradi in meno, il suono rallenta fino a circa {{tv|0}} m/s. Il secondo fu più robusto: un termometro a bordo, e una formula che calcola la velocità del suono dalla temperatura misurata, come fanno da tempo gli altimetri e i sensori di parcheggio terrestri di buona qualità.

Freya aggiunse una terza correzione, per prudenza: un confronto continuo con l'altimetro barometrico e con il ricevitore di navigazione, in modo che una discrepanza fra strumenti indipendenti faccia scattare un allarme. È la stessa lezione dei tubi di Pitot degli aerei: un singolo strumento, con un singolo valore memorizzato, è un punto debole.

## L'eco che si perde {#eco}

L'indagine trovò un secondo problema, che con la velocità del suono aveva poco a che fare. Nell'aria sottile l'impulso dell'altimetro partiva debole, perché l'altoparlante sotto la pancia del drone, a parità di vibrazione, irradiava molta meno potenza che sulla Terra, e tornava ancora più debole, perché l'aria assorbe molto gli ultrasuoni. Sopra i quattro o cinque metri di quota il microfono non riceveva più l'eco del suolo, e l'altimetro segnava «fuori portata». Il programma, in questo caso, manteneva l'ultima quota valida. Per il drone dell'incidente, che volava basso, il difetto non fu decisivo; ma in un decollo sopra un dirupo avrebbe potuto esserlo.

Freya ne trae una regola per tutti gli strumenti che usano le onde per misurare distanze: prima di fidarsi di un'eco, bisogna sapere quanto è forte, e che cosa fa lo strumento quando l'eco manca. Gli altimetri dei droni della colonia, dopo l'incidente, usano impulsi a frequenza più bassa, meno assorbiti, e un altimetro laser di riserva, che misura il tempo di volo della luce invece di quello del suono.

## Errori della stessa famiglia {#famiglia}

Freya racconta a Davi altri errori della stessa radice, che ha visto commettere.

Pensare che un suono cambi frequenza quando passa dall'aria all'acqua o al ghiaccio. Cambiano la velocità e la lunghezza d'onda; la frequenza resta quella della sorgente, perché ogni strato del mezzo vibra al ritmo dello strato che lo spinge.

Credere che un suono più forte viaggi più veloce. Per i suoni ordinari la velocità dipende soltanto dal mezzo: una voce e un'esplosione lontana viaggiano alla stessa velocità, e soltanto le onde d'urto delle esplosioni molto vicine sono un poco più rapide.

Usare la lunghezza d'onda di un ultrasuono terrestre per progettare un sensore sul pianeta. A 40 000 hertz, nell'aria del pianeta, la lunghezza d'onda è di circa {{lu|1}} millimetri, più corta che sulla Terra, e cambia le dimensioni dei dettagli che il sensore riesce a vedere.

In tutti questi casi l'errore è lo stesso: attribuire all'onda una proprietà che appartiene al mezzo in cui viaggia.

## Domande di controllo {#controllo}

::: esercizio L'eco del pozzo [base]
Un colono lascia cadere un sasso in un pozzo profondo 30 metri e ne sente il tonfo. Perché il tempo totale è un poco più lungo di quello della caduta?
>>> soluzione
Perché il suono del tonfo deve risalire il pozzo, e impiega circa $30/260 \approx 0{,}12$ s nell'aria del pianeta.
:::

::: esercizio Il sensore tarato sul pianeta [medio]
Un sensore a ultrasuoni tarato con la velocità del suono del pianeta viene usato dentro un blocco, dove il suono viaggia a 343 m/s. Sovrastima o sottostima le distanze, e di quanto?
>>> soluzione
Le sottostima: le eco tornano più in fretta, e il sensore, che usa una velocità minore di quella vera, calcola distanze più corte di circa un quarto.
:::

::: esercizio Il laser al posto del suono [medio]
Un altimetro laser misura il tempo di andata e ritorno della luce, a 300 000 km/s. Quanto vale quel tempo per un suolo a tre metri, e perché la temperatura dell'aria è irrilevante per la misura?
>>> soluzione
$2 \times 3/(3 \times 10^8) = 2 \times 10^{-8}$ s, venti nanosecondi. La velocità della luce nell'aria del pianeta differisce da quella nel vuoto di meno di un decimillesimo, e la temperatura dell'aria la cambia ancora meno.
:::
