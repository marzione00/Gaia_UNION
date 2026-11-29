---
id: m06
titolo: Lanciare su altri mondi
sottotitolo: Quanto lontano arriva un buon lancio e quanto in alto si salta sulla Terra, su questo pianeta e sulla Luna, stimato fra i camini di roccia con una sola formula
tipo: stima
livello: applica
minuti: 30
luogo: raro:camini
concetti: gittata; angolo di lancio e gittata massima; altezza massima; tempo di volo; resistenza dell'aria nelle traiettorie; limiti delle idealizzazioni cinematiche
fonti: Libro della galassia, capitolo «Traiettorie e lanci», paragrafi «Moto parabolico: due moti che avvengono insieme» e «Limiti delle idealizzazioni cinematiche»; NASA, trascrizioni e filmati della missione Apollo 14 (1971); A. Saunders, analisi delle immagini dei colpi di golf di Alan Shepard (2021); le stime per il pianeta usano i dati della sua scheda
c-re: 900/9.81
c-rp: 900/g
c-rm: 900/1.62
c-he: 9/(2*9.81)
c-hp: 9/(2*g)
c-hm: 9/(2*1.62)
c-te: 2*3/9.81
c-tm: 2*3/1.62
---
## Un sasso fra i camini {#camini}

Fra i camini di roccia sulla collina, colonne erose dal vento con un cappello di pietra più dura, i ragazzi della scuola fanno a gara a chi lancia un sasso più lontano. Il vincitore lo manda oltre l'ultimo camino, a più di cento metri. Uno dei ragazzi, arrivato da poco dalla Terra, giura che sulla Terra non sarebbe arrivato così lontano. Ha ragione? E sulla Luna, dove sono stati gli astronauti, fino a dove sarebbe arrivato?

Rispondere richiede una stima, più che un calcolo preciso. Basta la formula della gittata, $R = v_0^2\sin 2\theta/g$, e qualche ipotesi ragionevole.

## Le ipotesi {#ipotesi}

Prima ipotesi: un buon lanciatore dà a un sasso di qualche centinaio di grammi una velocità di circa 30 m/s, e lo lancia con un angolo vicino a quello della gittata massima. La velocità dipende dai muscoli e dalla tecnica, che restano gli stessi su qualunque pianeta. Seconda ipotesi: l'aria si può trascurare in prima approssimazione, e il sasso parte e arriva alla stessa quota. Terza ipotesi: cambiano soltanto le gravità, {{g|2}} m/s² sul pianeta, 9,81 sulla Terra, circa 1,62 sulla Luna.

## Le gittate {#gittate}

Con un lancio a 45 gradi la gittata vale $v_0^2/g$, cioè 900 divisi per la gravità:

| Mondo | Gravità (m/s²) | Gittata massima |
|---|---|---|
| Terra | 9,81 | circa {{re|0}} m |
| {{pianeta}} | {{g|2}} | circa {{rp|0}} m |
| Luna | 1,62 | circa {{rm|0}} m |

La gittata è inversamente proporzionale alla gravità: sul pianeta, con una gravità di circa l'85 per cento di quella terrestre, lo stesso lancio arriva circa il diciassette per cento più lontano. Il ragazzo arrivato dalla Terra ha ragione. Sulla Luna lo stesso sasso arriverebbe a più di mezzo chilometro, e resterebbe in aria per più di venticinque secondi.

## L'aria {#aria}

La seconda ipotesi è la più debole. Sulla Terra un sasso a 30 m/s risente della resistenza dell'aria, e la gittata reale è minore di quella calcolata, di qualche per cento o di più, a seconda della forma e della massa del sasso. Sul pianeta l'aria ha una pressione di poco più di mezza atmosfera e, a una temperatura simile, una densità minore; la resistenza è più piccola, e la gittata reale si avvicina di più a quella ideale. Il vantaggio del pianeta è quindi un poco più grande del diciassette per cento stimato. Sulla Luna, priva di aria, la formula ideale vale perfettamente.

Per un oggetto leggero e ampio, come una palla di carta o un volano, l'aria domina il moto su tutti i pianeti che ne hanno una, e la stima con la formula della gittata perde ogni senso.

## Un colpo di golf sulla Luna {#golf}

Nel febbraio del 1971, al termine dell'ultima uscita della missione Apollo 14, l'astronauta Alan Shepard estrasse una testa di mazza da golf che aveva portato di nascosto, la montò sul manico di uno strumento per raccogliere campioni e colpì due palline. Disse alla radio che la seconda era andata lontanissimo. Con la tuta spaziale rigida, che impediva di girare il busto, i colpi furono in realtà goffi. Un'analisi delle immagini pubblicata nel 2021 ha stimato che la pallina più lunga percorse qualche decina di metri, meno di quanto farebbe un colpo modesto sulla Terra.

L'episodio mostra il limite della terza ipotesi. La gravità decide la gittata a parità di velocità di lancio, ma la velocità di lancio dipende dal corpo e dalle condizioni in cui si muove: una tuta pressurizzata, un terreno scivoloso o un corpo non ancora adattato a una gravità diversa possono cambiarla molto più della gravità stessa.

## Saltare {#saltare}

La stessa stima vale per i salti. Una persona che salta verso l'alto stacca i piedi da terra con una velocità di circa 3 m/s, che dipende dalla forza delle gambe. L'altezza a cui sale il suo baricentro vale $v_0^2/(2g)$: circa {{he|2}} m sulla Terra, {{hp|2}} m sul pianeta, {{hm|1}} m sulla Luna. Il tempo in aria vale $2v_0/g$: circa {{te|2}} s sulla Terra, più di {{tm|1}} s sulla Luna. Gli astronauti che camminavano sulla Luna non facevano salti di quasi tre metri, per la stessa ragione dei colpi di golf: la tuta e lo zaino aggiungevano massa e impedivano movimenti ampi, e si muovevano a piccoli balzi.

## Un mondo dove il sasso non torna {#asteroide}

La formula della gittata ha un limite che sulla Luna resta lontano e su un piccolo asteroide viene superato. Su un asteroide roccioso di cinque chilometri di raggio, la gravità alla superficie è di qualche millesimo di metro al secondo quadrato, migliaia di volte meno di quella terrestre. La formula darebbe, per un lancio a 30 m/s, una gittata di centinaia di chilometri, molto più della circonferenza dell'asteroide stesso.

Il risultato è assurdo perché la formula suppone un suolo piano e una gravità uniforme, ipotesi che su un corpo così piccolo cadono del tutto. Un sasso lanciato a 30 m/s da un asteroide di quelle dimensioni supererebbe la velocità di fuga, che è di pochi metri al secondo, e si allontanerebbe per sempre. Anche un lancio più lento, ma superiore alla velocità dell'orbita radente, metterebbe il sasso in orbita intorno all'asteroide. Gli astronauti di una futura missione su un asteroide dovranno muoversi con grande cautela: un salto troppo vigoroso li porterebbe via. La stima per ordini di grandezza, applicata fuori dal dominio della formula, segnala da sola il proprio fallimento, con un numero che non ha senso.

## Che cosa dice la stima {#conclusione}

La scala delle gittate è semplice: a parità di velocità di lancio, la gittata e l'altezza di un salto sono inversamente proporzionali alla gravità, e il tempo di volo anche. La stima ha un'incertezza di qualche decina per cento sulla velocità di lancio, che però si cancella nei confronti fra mondi diversi, purché si supponga la stessa velocità. Le correzioni dovute all'aria spingono nella direzione del pianeta, la cui aria è più sottile di quella terrestre. Il record di lancio dei camini, conclude il gruppo, va confrontato con quelli terrestri soltanto dopo averlo corretto per la gravità: un tema che un altro modulo di questo pianeta, dedicato allo sport, discute per intero.

## Domande di controllo {#controllo}

::: esercizio Il lancio del peso [medio]
Un atleta lancia il peso a 13 m/s con un angolo di 40°, partendo e arrivando idealmente alla stessa quota. Stima la gittata sulla Terra e sul pianeta, trascurando l'aria.
>>> soluzione
$R = 13^2\sin 80^\circ/g$: sulla Terra circa $169 \times 0{,}985/9{,}81 \approx 17{,}0$ m, sul pianeta circa $166{,}4/{{g|2}} \approx 19{,}8$ m.
:::

::: esercizio Un salto a ostacoli [base]
Un ragazzo salta un ostacolo staccando con 3 m/s in verticale. Per quanto tempo resta in aria su {{pianeta}}? Di quanto più a lungo che sulla Terra?
>>> soluzione
$2 \times 3/{{g|2}} \approx 0{,}72$ s sul pianeta, contro circa {{te|2}} s sulla Terra: circa 0,1 s in più.
:::
