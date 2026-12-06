---
id: m06
titolo: I meteoroidi del cratere Darin
sottotitolo: Stima della probabilità che un meteoroide colpisca i moduli della colonia, a partire da un cratere recente, da un conteggio di crateri freschi e da un'ipotesi sul numero dei corpi piccoli; il valore atteso come somma di contributi, la probabilità di almeno un impatto, l'incertezza dei conteggi e il peso dell'ipotesi meno sicura
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: valore atteso e linearità; varianza e indipendenza; modelli di campionamento e simulazione
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Valore atteso e varianza come medie del modello» e «Una disuguaglianza che controlla le frequenze»; il conteggio dei crateri, la durata degli orli e la legge dei corpi piccoli sono di fantasia
---
## Un orlo ancora tagliente {#cratere}

Il cratere Darin si apre nella pianura a qualche chilometro dalla colonia {{colonia}}: misura 54 metri da un orlo all'altro e 5 metri di profondità, e il vento carico di sabbia non ne ha ancora smussato il bordo. Sull'orlo si trovano schegge di ferro e nichel, resti del corpo che lo ha scavato. Vitaliano Scognamiglio, che dirige la miniera Soldu, porta la classe sul bordo con una domanda pratica. L'atmosfera, con una pressione di {{pBar|3}} bar, frena pochissimo i corpi in arrivo, e un avamposto della colonia è già stato abbandonato dopo che uno sciame di meteoroidi ne aveva forato due moduli. Quanto è probabile che un meteoroide colpisca i moduli esposti della colonia nei prossimi anni?

Speranza Cavalcanti propone di procedere per stime, scrivendo ogni ipotesi in modo esplicito e controllando alla fine quale pesa di più sul risultato.

## Il corpo che ha scavato il cratere {#corpo}

Un cratere da impatto è largo circa venti volte il corpo che lo produce, quindi quello di Darin misurava intorno a 2,7 metri. Zelinda Rocchetti calcola il volume di una sfera di quel diametro, circa 10 metri cubi, e con la densità di un meteorite ferroso, circa 7800 chilogrammi per metro cubo, ottiene una massa di circa 80 tonnellate. Un corpo che arriva da lontano colpisce il pianeta almeno alla velocità di fuga, 12 chilometri al secondo, e ogni chilogrammo porta allora un'energia cinetica di $\frac12v^2=72$ megajoule. L'energia dell'impatto è dunque almeno di circa $5{,}8\cdot10^{12}$ joule, pari a circa 1,4 chilotoni di tritolo. Vitaliano osserva che un evento simile vicino alla colonia sarebbe una catastrofe, e chiede quanto spesso capiti.

## Contare i crateri freschi {#conteggio}

Gioconda Ferraresi mette a disposizione le immagini riprese dai droni dell'avamposto Seli su un'area di 2000 chilometri quadrati intorno alla colonia. Vi si contano 6 crateri di almeno 50 metri con l'orlo ancora tagliente. I geologi della colonia stimano che il vento smussi un orlo di quelle dimensioni in circa ventimila anni. Se gli impatti avvengono a un ritmo costante, il numero atteso di crateri freschi è il ritmo per unità di area e di tempo, moltiplicato per l'area e per la durata degli orli. Ne segue la stima
$$\lambda\approx\frac{6}{2000\ \text{km}^2\cdot20\,000\ \text{anni}}=1{,}5\cdot10^{-7}\ \text{impatti per km}^2\ \text{e per anno}.$$

Zelinda chiede quanto sia affidabile un numero ricavato da soli 6 crateri. Speranza spiega che, se gli impatti sono indipendenti e rari, il numero di crateri in un'area grande ha una varianza circa uguale alla sua media. Con una media vicina a 6, la deviazione standard è circa $\sqrt6\approx2{,}4$, cioè il 40 per cento del conteggio: un'altra area della stessa estensione avrebbe potuto mostrare 4 o 8 crateri senza nulla di strano. La durata degli orli, stimata dai geologi, è incerta almeno quanto il conteggio.

La colonia occupa circa 3 chilometri quadrati. Nei prossimi 26 anni, quanti ne sono passati dall'arrivo della prima spedizione, il numero atteso di impatti di quella taglia sul suo territorio è $3\cdot26\cdot1{,}5\cdot10^{-7}\approx1{,}2\cdot10^{-5}$. Per un numero $N$ di impatti, intero e non negativo, vale $P(N\ge1)\le E[N]$, perché ogni esito con almeno un impatto contribuisce alla media con almeno uno. La probabilità di un impatto come quello di Darin è quindi al massimo di poco più di un centomillesimo.

## I corpi piccoli {#piccoli}

Per forare un modulo basta un corpo di un centimetro, e i corpi piccoli sono molto più numerosi. Gioconda propone un'ipotesi di lavoro: il numero di corpi più grandi di un diametro $D$ cresce come $D^{-2{,}5}$ quando $D$ diminuisce. Passando da 2,7 metri a un centimetro il diametro si riduce di 270 volte, e il numero di corpi aumenta di $270^{2{,}5}\approx1{,}2\cdot10^6$ volte. Il ritmo dei corpi di almeno un centimetro diventa
$$1{,}5\cdot10^{-7}\cdot1{,}2\cdot10^6\approx0{,}18\ \text{per km}^2\ \text{e per anno}.$$

Vitaliano conta le superfici esposte: cupole, torri di moduli, serre e radiatori occupano in tutto circa un centesimo di chilometro quadrato, mentre i moduli sotto la regolite sono protetti. Il numero atteso di perforazioni in 26 anni è $0{,}18\cdot0{,}01\cdot26\approx0{,}047$. Zelinda osserva che il conto somma i contributi di molte superfici diverse e di molti anni, e Speranza conferma che è la linearità del valore atteso: la media di una somma è la somma delle medie, qualunque sia la dipendenza fra gli addendi. Se gli impatti sono indipendenti, la probabilità di almeno una perforazione è $1-e^{-0{,}047}\approx0{,}046$, appena sotto il numero atteso, come deve essere.

## Quale ipotesi pesa di più {#incertezza}

Speranza chiede di variare ogni ipotesi entro limiti ragionevoli. Il conteggio dei crateri può cambiare il risultato del 40 per cento, la durata degli orli forse di un fattore due. L'esponente della legge dei corpi piccoli pesa molto di più: con 2,2 il numero di corpi di un centimetro si riduce di circa cinque volte, con 2,8 aumenta di circa cinque volte. La probabilità di almeno una perforazione in 26 anni va allora da meno di un centesimo a circa un quinto. La classe conclude che la stima dipende soprattutto dall'esponente, e che conviene spendere il lavoro per misurarlo, per esempio contando i crateri più piccoli sulle superfici di metallo abbandonate, invece di rifinire il conteggio dei crateri grandi.

Vitaliano ricorda lo sciame che colpì l'avamposto abbandonato. Speranza spiega che gli sciami arrivano in gruppi: il numero atteso di perforazioni resta lo stesso, perché la linearità non richiede l'indipendenza, mentre la varianza cresce molto. Molti anni passano senza impatti, poi un solo sciame produce diversi fori nello stesso giorno. La probabilità di almeno una perforazione diminuisce rispetto al caso indipendente, mentre il danno di un singolo evento aumenta.

## Che cosa resta {#bilancio}

La stima parte da un fatto osservato, il cratere, e da un conteggio, e arriva alla colonia attraverso ipotesi dichiarate. Il valore atteso si costruisce sommando contributi, e la disuguaglianza $P(N\ge1)\le E[N]$ trasforma una media piccola in un limite per la probabilità. La varianza di un conteggio indica quanto i dati possano oscillare per caso, e il confronto fra le ipotesi mostra dove l'incertezza si concentra.

## Domande di controllo {#controllo}

::: esercizio L'energia del corpo [base]
Quale energia cinetica porta un meteoroide di 2 chilogrammi che colpisce il suolo a 12 chilometri al secondo?
>>> soluzione
$\frac12\cdot2\cdot(12\,000)^2=1{,}44\cdot10^8$ joule, cioè 144 megajoule.
:::

::: esercizio Un'area più grande [base]
Con il ritmo $\lambda=1{,}5\cdot10^{-7}$ per chilometro quadrato e per anno, quanti crateri freschi di almeno 50 metri ci si attende in un'area di 5000 chilometri quadrati, se gli orli restano taglienti per ventimila anni?
>>> soluzione
$1{,}5\cdot10^{-7}\cdot5000\cdot20\,000=15$ crateri.
:::

::: esercizio Corpi di cinque millimetri [medio]
Con l'esponente 2,5, di quanto aumenta il ritmo delle perforazioni se bastano corpi di 5 millimetri invece che di un centimetro?
>>> soluzione
Il diametro si dimezza, e il numero di corpi aumenta di $2^{2{,}5}\approx5{,}7$ volte: il numero atteso in 26 anni diventa circa $0{,}047\cdot5{,}7\approx0{,}27$.
:::
