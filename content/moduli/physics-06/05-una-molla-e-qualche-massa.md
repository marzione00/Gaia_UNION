---
id: m05
titolo: Una molla e qualche massa
sottotitolo: Un laboratorio rapido accanto al cippo della pista, per verificare la legge di Hooke e tarare un dinamometro con la gravità del pianeta
tipo: laboratorio
livello: base
minuti: 30
luogo: minore:cippo
concetti: forza elastica e legge di Hooke; peso e massa; forza come interazione; diagramma di corpo libero; secondo principio della dinamica
fonti: Libro della galassia, capitolo «Forze e leggi di Newton», paragrafo «Le forze che incontrerai più spesso»; R. Hooke, Lectures de Potentia Restitutiva, or of Spring (1678); le misure sono di fantasia
c-p1: 0.1*g
c-k1: 24.95
c-xe: 0.5*9.81/k1*100
c-xp: 0.5*g/k1*100
c-mm: k1*0.123/g
---
## La domanda {#domanda}

Lungo la pista che porta alla miniera, un cippo di pietre segna il punto in cui le squadre si fermano a controllare le slitte. Léo Marchand ci porta una scatola con una molla d'acciaio, un supporto, un righello e cinque masse da cento grammi, e un'idea: costruire un dinamometro tarato con la gravità del pianeta, perché quello dell'officina, comprato sulla Terra, segna forze in kilogrammi-forza terrestri. Per farlo deve prima verificare che la molla segua la legge di Hooke, cioè che l'allungamento sia proporzionale alla forza.

## La legge di Hooke {#hooke}

Nel 1678 l'inglese Robert Hooke pubblicò una legge che aveva annunciato due anni prima in forma di anagramma latino, per assicurarsene la priorità senza svelarla: ut tensio, sic vis, cioè come l'allungamento, così la forza. Una molla allungata di un tratto $x$ rispetto alla sua lunghezza a riposo esercita una forza di richiamo proporzionale all'allungamento:

$$ F = k\,x , $$

dove $k$, la costante elastica, si misura in newton al metro e caratterizza la singola molla. Una molla rigida ha una costante grande, una molla morbida una costante piccola. La legge vale per allungamenti non troppo grandi; oltre un certo limite la molla si deforma in modo permanente, e resta più lunga anche dopo che il carico è stato tolto.

## La procedura {#procedura}

1. Si appende la molla al supporto e si legge sul righello la posizione del suo estremo inferiore, senza masse.
2. Si appende una massa da 100 grammi e si aspetta che smetta di oscillare. Si legge di nuovo la posizione.
3. Si aggiungono le masse una alla volta, fino a cinque, leggendo ogni volta la posizione.
4. Si tolgono le masse una alla volta, controllando che la molla torni alle stesse posizioni.

Quando la massa appesa è ferma, il suo diagramma di corpo libero contiene due forze: il peso, verso il basso, e la forza della molla, verso l'alto. La massa è ferma, e le due forze si equilibrano: la forza della molla è uguale al peso, $kx = mg$. Con la gravità del pianeta, ogni massa da 100 grammi pesa circa {{p1|3}} N.

## I risultati {#risultati}

| Massa (kg) | Peso sul pianeta (N) | Allungamento (cm) |
|---|---|---|
| 0,10 | 0,916 | 3,7 |
| 0,20 | 1,832 | 7,3 |
| 0,30 | 2,748 | 11,0 |
| 0,40 | 3,664 | 14,6 |
| 0,50 | 4,580 | 18,4 |

Riportando la forza in funzione dell'allungamento, i cinque punti stanno su una retta che passa, entro le incertezze, per l'origine. La pendenza, cioè la costante elastica, vale circa {{k1|1}} N/m. Le letture fatte togliendo le masse coincidono con quelle fatte aggiungendole, entro un millimetro: la molla lavora nel suo campo elastico, e la legge di Hooke la descrive bene.

::: figura libro-molla
{"w":720,"h":310,"items":[
{"t":"line","p":[60,30,180,30],"c":"ax","w":3},
{"t":"spring","p":[120,30,120,160],"n":9,"amp":11,"c":"force2"},
{"t":"rect","p":[90,160,60,50],"c":"body","s":"m"},
{"t":"line","p":[70,110,175,110],"c":"muted","dash":true,"w":1.2},{"t":"text","p":[182,114],"s":"lunghezza naturale","c":"muted","size":12,"a":"start"},
{"t":"arrow","p":[200,110,200,160],"c":"force3","w":2,"head":9},{"t":"text","p":[210,142],"s":"x","c":"force3","a":"start","size":15},
{"t":"arrow","p":[60,185,60,125],"c":"force","s":"F","sub":"e","off":[-16,10]},
{"t":"axes","o":[350,270],"x":[340,"x (cm)"],"y":[230,"F (N)"],"sx":30,"sy":10,"xt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"]],"yt":[[5,"5"],[10,"10"],[15,"15"]]},
{"t":"plot","o":[350,270],"sx":30,"sy":10,"pts":[[0,0],[8,16]],"c":"force"},
{"t":"plot","o":[350,270],"sx":30,"sy":10,"pts":[[8,16],[9,17.2],[10,17.9],[10.6,18.2]],"c":"force4","dash":true,"s":"oltre il limite elastico","dx":-20,"dy":-14,"a":"end"},
{"t":"text","p":[470,150],"s":"pendenza k","c":"force","size":13}
]}
---
A sinistra una molla allungata di $x$ rispetto alla lunghezza naturale da una massa appesa; la forza elastica $\vect F_e$ è diretta verso l'alto. A destra il modulo della forza in funzione dell'allungamento: una retta di pendenza $k$ finché vale la legge di Hooke, poi una curva quando si supera il limite elastico.
:::

## Il dinamometro {#dinamometro}

Con la costante nota, la molla diventa uno strumento per misurare forze. Léo incolla accanto al righello una scala in newton: ogni centimetro di allungamento corrisponde a circa 0,25 N. Il dinamometro così tarato misura forze su qualunque pianeta, perché la legge di Hooke dipende soltanto dalla molla. Se Léo vuole usarlo per misurare masse, invece, deve dividere la forza per la gravità del luogo: tarato in chilogrammi con la gravità del pianeta, segnerebbe valori sbagliati sulla Terra.

Il dinamometro dell'officina, tarato sulla Terra, mostra bene il problema. Con la massa da mezzo chilogrammo appesa, sulla Terra la molla di Léo si allungherebbe di circa {{xe|1}} cm; sul pianeta si allunga di circa {{xp|1}} cm. Un dinamometro con una scala in chilogrammi tarata sulla Terra segnerebbe qui circa 467 grammi invece di 500. La forza misurata è giusta; la sua traduzione in massa no.

## Due molle insieme {#combinazioni}

Léo prova anche a combinare due molle uguali, ciascuna con la costante misurata. Appese una sotto l'altra, in serie, le due molle reggono la stessa massa e sono tese dalla stessa forza, il peso della massa: ciascuna si allunga quanto si allungherebbe da sola, e l'allungamento totale raddoppia. La coppia in serie si comporta come una sola molla con costante dimezzata. Affiancate, in parallelo, le due molle si dividono il carico: ciascuna regge metà del peso, si allunga della metà, e la coppia si comporta come una molla con costante doppia.

Le due regole valgono anche per molle diverse. In parallelo le costanti si sommano, $k = k_1 + k_2$, perché le forze si sommano a parità di allungamento. In serie si sommano gli inversi, $1/k = 1/k_1 + 1/k_2$, perché gli allungamenti si sommano a parità di forza. La molla più morbida domina la serie, e la più rigida domina il parallelo.

Le sospensioni dei rover dell'officina usano entrambe le combinazioni. Le quattro molle delle ruote lavorano in parallelo, e reggono insieme il peso del rover; lo pneumatico di ogni ruota, che a sua volta si comprime come una molla, lavora in serie con la molla della sospensione. Yusuf usa le due regole per scegliere le molle di ricambio: un rover più carico, con la stessa altezza da terra, ha bisogno di molle più rigide in proporzione al carico.

## Che cosa può andare storto {#errori}

Tre errori sono frequenti. Il primo è leggere la posizione mentre la massa oscilla ancora: la molla passa allora per posizioni più alte e più basse di quella di equilibrio. Conviene aspettare che si fermi, o leggere la posizione media delle oscillazioni. Il secondo è dimenticare il peso della molla stessa e del gancio, che allunga la molla già prima di appendere le masse: per questo si misura l'allungamento rispetto alla posizione iniziale, senza masse, invece che rispetto alla lunghezza della molla posata sul tavolo. Il terzo è caricare troppo la molla. Léo, curioso, appende una massa da un chilogrammo: la molla si allunga di quasi quaranta centimetri e, tolta la massa, resta più lunga di mezzo centimetro. Ha superato il limite elastico, e la molla, per le misure future, va tarata di nuovo.

## Domande di controllo {#controllo}

::: esercizio Una massa sconosciuta [base]
Con la molla di costante {{k1|1}} N/m, una pietra appesa produce un allungamento di 12,3 cm sul pianeta. Quanto vale la sua massa?
>>> soluzione
La forza vale $24{,}95 \times 0{,}123 \approx 3{,}07$ N; la massa vale $3{,}07/{{g|2}} \approx {{mm|3}}$ kg.
:::

::: esercizio Due molle [medio]
Due molle uguali, ciascuna di costante 25 N/m, sostengono insieme una massa, una accanto all'altra. Quanto vale la costante del sistema? E se fossero appese una sotto l'altra?
>>> soluzione
Affiancate, ciascuna porta metà del peso con lo stesso allungamento: la costante complessiva vale 50 N/m. Una sotto l'altra, ciascuna porta tutto il peso e si allunga come se fosse sola, e l'allungamento totale raddoppia: la costante complessiva vale 12,5 N/m.
:::
