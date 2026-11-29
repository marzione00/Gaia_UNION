---
id: m05
titolo: Rimbalzi sul travertino
sottotitolo: Un esperimento sulle terrazze calcaree per misurare il coefficiente di restituzione di due palle ascoltando il ritmo dei loro rimbalzi, e per confrontare il metodo dell'orecchio con quello delle altezze
tipo: esperimento
livello: applica
minuti: 40
luogo: raro:travertino
concetti: coefficiente di restituzione; urti anelastici; energia cinetica negli urti; quantità di moto; impulso di una forza
fonti: Libro della galassia, capitolo «Quantità di moto e urti», paragrafo «Quantità di moto e impulso»; quaderno di laboratorio di Yara Costa, dati di fantasia costruiti per l'esercizio; R. Cross, Physics of Baseball and Softball (Springer, 2011), capitolo 7
c-t0: sqrt(2/g)
c-v0: sqrt(2*g)
c-tot: sqrt(2/g)*(1+0.8)/(1-0.8)
c-tw: sqrt(2/g)*(1+0.55)/(1-0.55)
c-te: sqrt(2/9.80665)
c-fi: 0.06*sqrt(2*g)*1.8/0.004
---
## Le terrazze {#terrazze}

Le terrazze di travertino, a monte del porto, sono gradoni di calcare depositato dalle acque calde di una sorgente, con superfici dure, piatte e lisce come un pavimento. Yara Costa le sceglie per un esperimento sugli urti che si fa senza strumenti costosi: lasciar cadere due palle da un metro d'altezza e misurarne i rimbalzi. Una è una palla di gomma piena, l'altra una palla di legno duro della stessa dimensione. La grandezza da misurare è il coefficiente di restituzione di ciascuna palla sul travertino.

## Due metodi {#metodi}

Il metodo più ovvio misura le altezze. Il rapporto fra l'altezza del rimbalzo e l'altezza di partenza è il quadrato del coefficiente di restituzione, e basta una fotografia, o meglio un video, con un'asta graduata sullo sfondo. Il metodo ha però un difetto: il punto più alto di un rimbalzo dura un istante, e leggere l'altezza al centimetro richiede una telecamera veloce.

Il secondo metodo usa l'orecchio, o meglio un registratore. Ogni rimbalzo produce un colpo secco, e un telefono appoggiato sulla terrazza lo registra. Il tempo fra due colpi successivi è il tempo di volo del rimbalzo: la palla sale e ricade con una velocità iniziale $v$, e torna al suolo dopo $2v/g$. Il rapporto fra due intervalli successivi è quindi il rapporto fra due velocità di rimbalzo successive, cioè il coefficiente di restituzione. I tempi si leggono sul grafico del suono con una precisione di un millesimo di secondo, molto meglio di quanto l'occhio legga un'altezza.

## I dati {#dati}

Yara lascia cadere ciascuna palla dieci volte da un metro, e registra il suono. La tabella riporta, per una prova tipica di ciascuna palla, gli istanti dei primi sei colpi, misurati dall'istante in cui la palla viene lasciata.

| colpo | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|
| gomma (s) | 0,413 | 1,074 | 1,603 | 2,026 | 2,364 | 2,635 |
| legno (s) | 0,413 | 0,868 | 1,117 | 1,255 | 1,331 | 1,372 |

Il primo colpo arriva per entrambe le palle allo stesso istante, circa {{t0|3}} s dopo il rilascio: il tempo di caduta da un metro su {{pianeta}}, uguale per tutti i corpi quando la resistenza dell'aria è trascurabile. Sulla Terra lo stesso tempo sarebbe di circa {{te|3}} s.

## L'analisi {#analisi}

Gli intervalli fra colpi successivi, per la palla di gomma, valgono circa 0,661, 0,529, 0,423, 0,338 e 0,271 secondi. Ogni intervallo è circa l'ottanta per cento del precedente: i rapporti valgono 0,800, 0,800, 0,799 e 0,802. Il coefficiente di restituzione della gomma sul travertino è quindi circa 0,80, costante da un rimbalzo all'altro. Per il legno gli intervalli valgono 0,455, 0,249, 0,138, 0,076 e 0,041 secondi, con rapporti intorno a 0,55: il coefficiente è circa 0,55.

Il primo intervallo permette un controllo. Una palla che rimbalza con velocità $e\,v_0$, dove $v_0$ è la velocità di arrivo dopo un metro di caduta, circa {{v0|2}} m/s, resta in volo per $2 e v_0/g$. Per la gomma il calcolo dà 0,661 s, esattamente il valore misurato. La coerenza fra il tempo di caduta, il primo intervallo e i rapporti successivi mostra che il modello, un coefficiente costante e nessuna resistenza dell'aria, descrive bene i rimbalzi.

Dal coefficiente si ricava anche l'altezza dei rimbalzi: per la gomma, 64 centimetri al primo, 41 al secondo, 26 al terzo; per il legno, 30 centimetri al primo e 9 al secondo. Il video conferma questi valori entro due o tre centimetri, l'incertezza della lettura a occhio.

## Quanto dura il rimbalzare {#durata}

Gli intervalli formano una progressione geometrica, e la loro somma è finita anche se i rimbalzi, in teoria, sono infiniti. Il tempo totale, dal rilascio all'arresto, vale il tempo della prima caduta moltiplicato per $(1 + e)/(1 - e)$: per la gomma circa {{tot|2}} s, per il legno circa {{tw|2}} s. Nella realtà, quando i rimbalzi diventano più bassi di un millimetro, la palla smette di saltare e comincia a vibrare sul posto, e l'ultimo tratto della serie si confonde in un ronzio. Il registratore di Yara ne cattura una ventina di colpi prima che il suono si spenga.

## Dove va l'energia {#energia}

A ogni rimbalzo la palla di gomma conserva il 64 per cento della sua energia cinetica, quella di legno circa il 30 per cento. Il resto va nella deformazione della palla e del travertino, in vibrazioni che si smorzano in calore e nel suono che il registratore ascolta. La quantità di moto della palla, nel rimbalzo, cambia di verso: il pavimento le imprime un impulso pari alla somma della quantità di moto di arrivo e di quella di partenza. Per una palla di sessanta grammi, alla prima collisione, l'impulso vale circa $0{,}06 \times {{v0|2}} \times 1{,}8$ newton per secondo, e se il contatto dura quattro millesimi di secondo la forza media è di circa {{fi|0}} N, quasi duecento volte il peso della palla.

## Le cautele {#cautele}

La misura ha tre limiti. Il coefficiente di restituzione dipende dalla velocità d'urto, e per molte palle diminuisce un poco quando la velocità cresce; nelle misure di Yara, con velocità fra un mezzo e cinque metri al secondo, le differenze restano sotto l'incertezza. Dipende anche dalla temperatura: la gomma calda rimbalza meglio di quella fredda, e le misure vanno fatte nella stessa ora del giorno. Infine dipende dal pavimento: lo stesso esperimento sul legno del molo darebbe coefficienti più bassi, perché il legno, più cedevole, assorbe una parte maggiore dell'energia.

## Un confronto con la Terra {#terra}

Yara conclude il quaderno con un confronto. Sulla Terra lo stesso esperimento, con le stesse palle e lo stesso travertino, avrebbe dato gli stessi coefficienti di restituzione, perché dipendono dai materiali e non dalla gravità. Gli intervalli fra i colpi, invece, sarebbero stati più lunghi di circa il nove per cento, perché su un pianeta con una gravità minore la palla resta in volo più a lungo a parità di velocità di rimbalzo. Il metodo dell'orecchio, che misura tempi, è quindi sensibile alla gravità del luogo; il rapporto fra due intervalli successivi, invece, ne è indipendente, ed è proprio la grandezza che serve. Un buon metodo di misura sceglie, quando può, grandezze che dipendono soltanto da ciò che si vuole misurare.

## Esercizi {#esercizi}

::: esercizio Il quarto rimbalzo [base]
A quale altezza arriva la palla di gomma al quarto rimbalzo, partendo da un metro?
>>> soluzione
$0{,}80^8 \approx 0{,}17$ m, cioè circa 17 cm.
:::

::: esercizio Lo stesso esperimento sulla Terra [medio]
Sulla Terra, con la stessa palla di gomma e lo stesso pavimento, cambierebbero i rapporti fra gli intervalli? E la durata totale?
>>> soluzione
I rapporti restano 0,80, perché il coefficiente di restituzione dipende dai materiali. La durata totale cresce in proporzione a $1/\sqrt{g}$: sulla Terra sarebbe circa il 9 per cento più lunga.
:::
