---
id: m06
titolo: Quanti abitanti sulle stromatoliti
sottotitolo: Stima del numero di piccoli animali che brucano i tappeti microbici delle cupole di una riva, a partire da sei quadrati di campionamento; la media dei conteggi, la superficie stimata delle cupole, la dispersione che decide il margine della stima e la scelta casuale dei quadrati che evita un campione distorto
tipo: stima
livello: applica
minuti: 35
luogo: raro:stromatoliti
concetti: media, mediana e moda; varianza e deviazione standard; conclusioni proporzionate ai dati; probabilità classica
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Raccolta e rappresentazione dei dati», «Centro e dispersione» e «Scegliere una conclusione proporzionata ai dati»; i conteggi sono di fantasia
---
## Le cupole e i loro abitanti {#cupole}

Le Stromatoliti di Fenza sono quaranta cupole stratificate, alte fino a 1,7 metri, lungo la riva e in parte sommerse. Le costruiscono tappeti di microrganismi fotosintetici, che crescono verso la luce, intrappolano granuli di sedimento e fanno precipitare carbonato, uno strato dopo l'altro. Sulle cupole emerse vivono piccoli animali a guscio, lunghi pochi millimetri, che brucano i tappeti microbici. Fiorenza Malatesta, la ricercatrice dell'Avamposto Riva di {{colonia}}, vuole sapere quanti sono, per capire se stiano consumando i tappeti più in fretta di quanto crescano.

Contarli tutti è impossibile: sono troppi, piccoli e sparsi su una superficie irregolare. Annunziata Varchi porta la classe a preparare una stima per campionamento.

## I quadrati di campionamento {#quadrati}

Il metodo è semplice. Si appoggia sulla superficie di una cupola un telaio quadrato di 20 centimetri di lato, si contano gli animali dentro il telaio, si ripete in altri punti, e si estende il risultato a tutta la superficie. Ogni quadrato copre $0{,}2\cdot0{,}2=0{,}04$ metri quadrati.

Ippolito Gualandi propone di mettere i quadrati sulle cupole più vicine alla passerella, dove si lavora comodi. Fiorenza lo ferma: le cupole vicine alla passerella sono le più calpestate e le più esposte, e potrebbero ospitare meno animali delle altre. Un campione scelto per comodità rischia di essere distorto, e aumentare il numero dei quadrati nello stesso posto non corregge il difetto. La classe numera le quaranta cupole emerse e parzialmente emerse, estrae a sorte sei numeri, e su ciascuna cupola estratta sceglie a sorte anche la posizione del telaio, lanciando un dado per il settore. Ogni punto delle cupole ha così la stessa probabilità di essere scelto.

## I conteggi {#conteggi}

Nei sei quadrati la classe conta 12, 8, 15, 10, 9 e 14 animali. La media è $68/6\approx11{,}3$ animali per quadrato, cioè circa $11{,}3/0{,}04\approx283$ animali per metro quadrato.

Per la superficie delle cupole Fiorenza usa un modello semplice. Le cupole assomigliano a mezze sfere, e per la loro grandezza tipica un raggio di 0,8 metri è una buona media. La superficie di una mezza sfera è $2\pi r^2$, circa 4 metri quadrati per cupola, e per quaranta cupole circa 160 metri quadrati. La stima è
$$283\cdot160\approx45\,000\ \text{animali}.$$

## Quanto è affidabile {#affidabilita}

Annunziata chiede alla classe di guardare la dispersione dei conteggi. I valori vanno da 8 a 15, con una deviazione standard di circa 2,6 animali per quadrato, quasi un quarto della media. Se i sei quadrati fossero capitati tutti nei punti più poveri, la stima sarebbe scesa verso 32 000; nei punti più ricchi sarebbe salita verso 60 000. Sono casi estremi e poco probabili, perché la media di sei conteggi varia molto meno di un conteggio singolo, ma mostrano che la cifra 45 000 va accompagnata da un margine. Con gli strumenti della statistica inferenziale, che la classe incontrerà più avanti, il margine si calcola con precisione; per ora Fiorenza scrive «fra 40 000 e 50 000 circa».

Ippolito chiede quale parte della stima sia più incerta. Fiorenza indica la superficie: il raggio medio di 0,8 metri è una valutazione a occhio, e un errore del 10% sul raggio diventa un errore del 21% sulla superficie, perché la superficie dipende dal quadrato del raggio. Le cupole, inoltre, si discostano dalla mezza sfera, e le parti sommerse ospitano forse altri animali, o nessuno. L'incertezza sul modello della superficie pesa quanto quella dei conteggi.

## Un secondo metodo: marcare e ricatturare {#ricattura}

Per controllare la stima la classe propone un metodo che i biologi usano per le popolazioni animali. Si catturano alcuni animali, li si marca con un segno innocuo e li si libera; dopo qualche giorno se ne cattura un secondo gruppo e si contano quelli marcati. Se gli animali marcati si sono mescolati agli altri, la loro frazione nel secondo gruppo dovrebbe essere vicina alla loro frazione nella popolazione intera. Detti $M$ i marcati, $C$ i catturati la seconda volta e $R$ i marcati ritrovati fra questi, la stima della popolazione è
$$N\approx\frac{M\,C}{R}.$$
Fiorenza fa una prova: marca 900 animali su cupole diverse, e una settimana dopo ne raccoglie 1000, fra cui 20 marcati. La stima è $900\cdot1000/20=45\,000$, vicina a quella dei quadrati. Con 15 o 25 marcati ritrovati la stima sarebbe stata 60 000 o 36 000: il metodo è molto sensibile al piccolo numero $R$. Funziona se nessun animale nasce, muore o si sposta fra le due catture, se i segni restano visibili e se gli animali marcati si lasciano catturare come gli altri. Due metodi con ipotesi diverse che danno risultati simili rendono la stima più credibile di ciascuno dei due preso da solo.

## Una stima da confrontare {#confronto}

La stima diventa utile quando la si confronta con un'altra quantità. Fiorenza ha misurato in laboratorio che un animale bruca in media circa due millimetri quadrati di tappeto microbico al giorno. Quarantacinquemila animali consumano allora circa $45\,000\cdot2=90\,000$ millimetri quadrati al giorno, cioè 0,09 metri quadrati, su 160 metri quadrati di superficie: meno di un millesimo al giorno. I tappeti microbici ricrescono in qualche settimana, e il consumo è sostenibile anche se la stima fosse sbagliata del doppio.

Annunziata sottolinea la forma della conclusione. Fiorenza evita di affermare che gli animali siano esattamente 45 000, o che il loro numero resterà lo stesso, e sostiene soltanto che, con i dati raccolti e con un margine ampio, il loro consumo è molto inferiore alla crescita dei tappeti. La conclusione è proporzionata ai dati, e resterebbe valida anche con un errore grande sulla stima.

## Che cosa resta {#bilancio}

Una stima per campionamento conta in alcuni quadrati e estende il risultato alla superficie totale; i quadrati vanno scelti a caso, perché un campione scelto per comodità può essere distorto, e aumentare le misure nello stesso posto non corregge la distorsione. La media dei conteggi dà la densità, la deviazione standard indica quanto i conteggi variano, e quindi quanto è incerta la stima. Anche il modello della superficie porta incertezza, amplificata quando una grandezza entra al quadrato. Una conclusione proporzionata ai dati confronta la stima con un'altra quantità e regge anche se la stima è imprecisa. Fiorenza ripeterà il campionamento fra sei mesi, con sei nuovi quadrati estratti a sorte.

## Domande di controllo {#controllo}

::: esercizio Una densità diversa [medio]
Se i sei quadrati avessero dato 6, 9, 7, 8, 5 e 7 animali, quale sarebbe la stima del totale con la stessa superficie?
>>> soluzione
Media $42/6=7$ per quadrato, cioè $7/0{,}04=175$ per metro quadrato; totale circa $175\cdot160=28\,000$.
:::

::: esercizio Il raggio delle cupole [medio]
Se il raggio medio delle cupole fosse 0,9 metri al posto di 0,8, di quanto cambierebbe la superficie stimata?
>>> soluzione
La superficie cresce come il quadrato del raggio: $(0{,}9/0{,}8)^2\approx1{,}27$, cioè circa il 27% in più, circa 204 metri quadrati.
:::

::: esercizio Un campione per sorteggio [medio]
Si estraggono a sorte 6 cupole su 40. Qual è la probabilità che una cupola fissata, quella vicina alla passerella, sia fra le estratte?
>>> soluzione
I gruppi di 6 che la contengono sono $\binom{39}5$, tutti i gruppi $\binom{40}6$. Il rapporto è $6/40=0{,}15$: ogni cupola ha la stessa probabilità di essere scelta.
:::
