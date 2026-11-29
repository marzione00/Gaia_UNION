---
id: m05
titolo: La gara nel cratere
sottotitolo: Un esperimento sulla parete interna di un cratere da impatto, dove sei corpi rotolano lungo la stessa asse inclinata, per verificare che vince la forma e che la massa e il raggio non contano, con una sorpresa portata da un barattolo di salamoia
tipo: esperimento
livello: applica
minuti: 45
luogo: raro:cratere
concetti: rotolamento senza strisciamento; energia nel rotolamento; momenti d'inerzia notevoli; momento d'inerzia; energia cinetica di rotazione
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafo «Energia di rotazione e rotolamento»; misure di Ravi Menon e Amani Njoroge nel cratere, dati di fantasia costruiti per l'esercizio
c-gs: g*sin(8*pi/180)
c-ps: sqrt(6/(g*sin(8*pi/180)/1.4))
c-pc: sqrt(6/(g*sin(8*pi/180)/1.5))
c-pg: sqrt(6/(g*sin(8*pi/180)/(5/3)))
c-pa: sqrt(6/(g*sin(8*pi/180)/2))
c-pb: sqrt(6/(g*sin(8*pi/180)/1.1))
c-pz: sqrt(6/(g*sin(8*pi/180)))
---
## La pista {#pista}

Il cratere a sud di {{colonia}} è largo poco meno di un chilometro, e la sua parete interna scende verso il fondo con una pendenza dolce e regolare, coperta di sabbia compatta. Ravi Menon e Amani Njoroge vi portano un'asse di legno piallato lunga tre metri e la appoggiano sulla parete, controllando con un inclinometro che formi un angolo di otto gradi con l'orizzontale. Lungo l'asse fissano due listelli che fanno da binario, perché i corpi scendano diritti.

La domanda dell'esperimento viene dal libro della galassia: un corpo che rotola senza strisciare lungo un piano inclinato arriva in fondo con una velocità che dipende soltanto dal rapporto fra il suo momento d'inerzia e il prodotto della massa per il quadrato del raggio. Ravi vuole vederlo con i propri occhi, e vuole vedere che cosa succede con un corpo che il libro non considera.

## La previsione {#previsione}

Per un corpo che rotola lungo un piano inclinato di un angolo $\theta$, la seconda legge applicata alla traslazione e alla rotazione dà un'accelerazione costante,

$$ a = \frac{g \sin\theta}{1 + I_\text{cm}/(M R^2)} , $$

e il tempo per percorrere una lunghezza $L$ partendo da fermo è $t = \sqrt{2L/a}$. Sulla parete del cratere, con la gravità del pianeta, il numeratore vale circa {{gs|3}} m/s². Ravi prepara la tabella delle previsioni per tre metri di discesa: una sfera piena dovrebbe impiegare circa {{ps|2}} s, un cilindro pieno circa {{pc|2}} s, un guscio sferico sottile circa {{pg|2}} s, un anello circa {{pa|2}} s. Un blocco che scivolasse senza attrito impiegherebbe circa {{pz|2}} s.

## I corpi {#corpi}

I concorrenti sono sei. Una biglia d'acciaio di due centimetri di diametro e una boccia d'acciaio di dieci centimetri, per verificare che il raggio e la massa non contino. Un cilindro pieno di alluminio. Una sfera cava d'acciaio a parete sottile, ricavata da un galleggiante. Un anello tagliato da un tubo d'acciaio. E due barattoli di latta identici, pieni fino all'orlo: uno contiene acqua salata congelata, solida; l'altro salamoia, che al freddo del cratere resta liquida.

## Il metodo {#metodo}

Amani tiene ciascun corpo fermo in cima con una stecca e lo libera sollevandola di colpo, perché parta senza spinta. Ravi, in fondo, ferma il cronometro quando il corpo supera la linea d'arrivo. Per ridurre l'errore dei riflessi, ogni corpo scende cinque volte, e Ravi prende la media. Le prove con tempi molto diversi dagli altri, dovute a una partenza storta o a un urto contro il listello, vengono ripetute.

## I dati {#dati}

| corpo | previsione (s) | tempo medio misurato (s) | scarto |
|---|---:|---:|---:|
| biglia piccola | {{ps|2}} | 2,55 | +1,4 % |
| boccia grande | {{ps|2}} | 2,54 | +1,0 % |
| cilindro pieno | {{pc|2}} | 2,64 | +1,5 % |
| sfera cava | {{pg|2}} | 2,79 | +1,7 % |
| anello | {{pa|2}} | 3,07 | +2,2 % |
| barattolo di ghiaccio | {{pc|2}} | 2,65 | +1,8 % |
| barattolo di salamoia | | 2,31 | |

## Il confronto {#confronto}

L'ordine d'arrivo è quello previsto: le due sfere piene arrivano per prime, appaiate, poi il cilindro e il barattolo ghiacciato, poi la sfera cava, ultimo l'anello. Le due sfere, con raggi che stanno fra loro come uno a cinque e masse come uno a centoventicinque, arrivano con una differenza di un centesimo di secondo, molto più piccola dell'incertezza del cronometro. La massa e il raggio sono davvero scomparsi dalla fisica della gara.

Tutti i tempi misurati superano le previsioni di un paio di punti percentuali. Lo scarto, sempre nello stesso verso, indica un effetto sistematico: la resistenza al rotolamento, dovuta alla piccola deformazione del legno sotto il corpo, e l'aria, che sul pianeta è sottile e conta poco a queste velocità. L'anello, che oscilla un poco fra i listelli, ha lo scarto maggiore.

## Dove va l'energia {#energia}

Amani chiede perché la sfera vince, e Ravi risponde con un conto sull'energia. Tutti i corpi partono con la stessa energia potenziale per chilogrammo, e la trasformano in energia cinetica. Una parte va nella traslazione del centro, che decide quanto in fretta il corpo arriva; il resto va nella rotazione, che decide soltanto quanto in fretta il corpo gira. La frazione destinata alla rotazione vale $c/(1+c)$, dove $c$ è il rapporto $I_\text{cm}/(MR^2)$: due settimi per la sfera piena, un terzo per il cilindro, due quinti per la sfera cava, la metà per l'anello. Il corpo che destina meno energia alla rotazione ne conserva di più per scendere, e vince.

Il barattolo di salamoia porta il ragionamento all'estremo: quasi tutta la sua energia va nella traslazione, perché il liquido, che è la maggior parte della massa, gira poco. In una gara fra un barattolo di salamoia e un blocco che scivola senza attrito, il blocco vincerebbe comunque, perché non deve dare nulla alla rotazione.

## La sorpresa {#sorpresa}

Il barattolo di salamoia batte tutti, anche la biglia. Il barattolo ghiacciato, invece, si comporta come il cilindro pieno, come previsto. La spiegazione sta nel liquido. Quando il barattolo comincia a rotolare, la latta gira, ma il liquido all'interno, libero di scorrere rispetto alle pareti, resta in gran parte senza ruotare: scivola lungo la parete interna e trasla insieme al barattolo. Quasi tutta l'energia va nella traslazione, e il barattolo si comporta come un corpo con un rapporto $I_\text{cm}/(MR^2)$ molto piccolo, dato quasi soltanto dalla latta. Se la latta fosse un decimo della massa totale e il liquido non ruotasse affatto, il barattolo impiegherebbe circa {{pb|2}} s; il valore misurato è un poco più lungo, perché la viscosità della salamoia trascina in rotazione una parte del liquido.

Amani ne trae una regola pratica che usa nel suo lavoro: per capire come rotola qualcosa conta il momento d'inerzia della parte che ruota davvero. Ravi annota anche una conseguenza curiosa. Lanciando su un tavolo i due barattoli a rotolare con la stessa velocità, quello di salamoia si ferma prima, perché l'attrito interno del liquido dissipa la sua energia.

## Che cosa resta da fare {#resta}

L'esperimento lascia due domande. La prima riguarda l'angolo: a otto gradi tutti i corpi rotolano senza strisciare, ma a pendenze molto più ripide l'attrito statico richiesto supera quello disponibile, e i corpi cominciano a slittare; Ravi vuole cercare l'angolo a cui succede per ciascun corpo. La seconda riguarda il barattolo di salamoia su percorsi più lunghi, dove la viscosità ha più tempo per mettere in rotazione il liquido.

## Domande di controllo {#controllo}

::: esercizio Lo scarto [base]
Con i dati della tabella, calcola lo scarto relativo del cilindro pieno rispetto alla previsione e confrontalo con quello della sfera cava.
>>> soluzione
Il cilindro supera la previsione di circa l'1,5 %, la sfera cava dell'1,7 %. Gli scarti sono simili e dello stesso segno, come ci si aspetta da un effetto sistematico comune.
:::

::: esercizio Il rapporto misurato [medio]
Dal tempo misurato per l'anello, ricava il rapporto $I_\text{cm}/(MR^2)$ che i dati suggeriscono, usando $a = 2L/t^2$ e la formula della previsione.
>>> soluzione
$a = 6/3{,}07^2 \approx 0{,}637$ m/s². Il rapporto vale $g\sin\theta/a - 1$, cioè circa $1{,}33/0{,}637 - 1 \approx 1{,}09$, poco più dell'unità prevista: l'eccesso misura le perdite.
:::

::: esercizio Su un altro pianeta [avanzato]
Su un pianeta con gravità doppia, l'ordine d'arrivo cambierebbe? E i tempi?
>>> soluzione
L'ordine resta lo stesso, perché dipende soltanto dal rapporto $I_\text{cm}/(MR^2)$. Tutti i tempi si ridurrebbero dello stesso fattore, $1/\sqrt2$, perché l'accelerazione è proporzionale a $g$.
:::
