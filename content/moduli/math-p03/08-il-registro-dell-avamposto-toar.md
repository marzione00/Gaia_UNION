---
id: m08
titolo: Il registro dell'Excubitorium Toar
sottotitolo: Sei errori trovati nel registro di calcolo di un avamposto abbandonato; una congruenza divisa senza cambiare il modulo, una cancellazione modulo un numero composto, una prova di Fermat presa per una certificazione, il segno dimenticato di i al quadrato, due radici perdute e blocchi troppo grandi per il modulo
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: inversi modulari e divisori dello zero; identità di Bézout ed equazioni diofantee lineari; teorema di Eulero e piccolo teorema di Fermat; numeri complessi e piano complesso; radici n-esime e radici dell'unità; RSA: correttezza e limiti
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Divisori dello zero e perdita della cancellazione», «Una congruenza lineare con più soluzioni», «Un ritorno delle potenze non certifica la primalità», «Un numero con due coordinate», «Potenze, radici e poligoni regolari» e «Dalle lettere agli interi: una convenzione da conservare»; il registro dell'avamposto è di fantasia
---
## Un registro rimasto sotto la polvere {#registro}

L'Excubitorium Toar fu lasciato tredici anni fa. Sotto il suolo del sito c'era uno strato di ghiaccio, l'unica riserva d'acqua del luogo, e quando si esaurì l'acqua avrebbe dovuto arrivare ogni volta dalla colonia {{colonia}}, con un costo che nessuno poteva sostenere. Gli strumenti sono rimasti dov'erano, sotto uno strato di polvere di regolite. Remigio Castagnoli ha recuperato il calcolatore dell'avamposto e vi ha trovato un registro di calcoli, scritto dal personale negli ultimi anni di attività. Smeralda Ricciotti ne ha scelti sei, ciascuno con un errore, e li propone alla classe. La consegna è trovare l'errore, correggerlo e dire quale regola lo avrebbe evitato.

## Primo calcolo: una congruenza divisa a metà {#divisione}

Per sincronizzare due strumenti, il registro risolve $6x\equiv9 \pmod{15}$. Divide entrambi i membri per 3 e scrive $2x\equiv3 \pmod{15}$; poi, poiché l'inverso di 2 modulo 15 è 8, trova $x\equiv24\equiv9$, e dichiara che 9 è l'unica soluzione.

Dalila Giacomazzi controlla con 4: $6\cdot4=24$, che lascia resto 9 diviso per 15. Anche 4 è una soluzione, e il registro l'ha persa. L'errore è aver diviso i coefficienti per 3 lasciando il modulo com'era. L'equazione $6x\equiv9 \pmod{15}$ significa $6x+15y=9$ per qualche intero $y$, e dividendo tutto per 3 si ottiene $2x+5y=3$, cioè $2x\equiv3 \pmod 5$. L'inverso di 2 modulo 5 è 3, quindi $x\equiv9\equiv4 \pmod 5$, e modulo 15 le soluzioni sono tre: 4, 9 e 14. In generale, se $g=\gcd(a,n)$ divide $b$, la congruenza $ax\equiv b \pmod n$ ha esattamente $g$ soluzioni modulo $n$, e dividere per $g$ richiede di dividere anche il modulo.

## Secondo calcolo: una cancellazione vietata {#cancellazione}

Il registro confronta due letture di un contatore che lavora modulo 6. Da $4x\equiv4y \pmod 6$ conclude $x\equiv y$, cancellando il 4. Ma con $x=1$ e $y=4$ si ha $4\equiv16 \pmod 6$, e le due classi $[1]$ e $[4]$ sono diverse. La cancellazione richiede che il fattore cancellato abbia un inverso, mentre 4 e 6 hanno in comune il fattore 2, e modulo 6 la moltiplicazione per 4 raccoglie le classi a coppie e perde informazione. Dall'uguaglianza si può dedurre soltanto $x\equiv y \pmod 3$, cioè modulo 6 diviso il massimo comun divisore di 4 e 6.

## Terzo calcolo: un primo che primo non era {#fermat}

Per una chiave sperimentale il registro cerca un primo vicino a 340. Prova il numero 341 con la verifica di Fermat in base 2: calcola $2^{340}$ modulo 341, trova 1, e annota «341 è primo». Smeralda invita la classe a dividere 341 per 11: il risultato è esattamente 31.

Il conto del registro è giusto, perché $2^{10}=1024=3\cdot341+1$ e quindi $2^{340}=\bigl(2^{10}\bigr)^{34}\equiv1$. L'errore è logico. Il piccolo teorema di Fermat afferma che, se $p$ è primo, allora $a^{p-1}\equiv1$; il registro ha usato l'implicazione al contrario. La verifica può dimostrare che un numero è composto, quando fallisce, e un suo successo resta un indizio. Per certificare un primo servono procedure più forti.

## Quarto calcolo: il quadrato di i {#segno}

Per ruotare le coordinate di un'immagine, il registro moltiplica $(2+i)(1-3i)$ e scrive $2-6i+i-3=-1-5i$. Dalila trova subito il punto: il termine $i\cdot(-3i)$ vale $-3i^2=+3$, perché $i^2=-1$. Il prodotto corretto è $5-5i$. Un controllo rapido usa i moduli, che si moltiplicano: $|2+i|\cdot|1-3i|=\sqrt5\cdot\sqrt{10}=\sqrt{50}$. Il risultato giusto ha modulo $\sqrt{25+25}=\sqrt{50}$, quello del registro $\sqrt{1+25}=\sqrt{26}$, e il controllo lo avrebbe smascherato.

## Quinto calcolo: radici perdute {#radici}

Per disporre tre antenne su un cerchio di raggio 2 m, il registro risolve $z^3=8$ e trova soltanto $z=2$, abituato alle equazioni reali, in cui la radice cubica di 8 è unica. Fra i complessi l'equazione ha tre soluzioni, con modulo 2 e angoli 0°, 120° e 240°: $2$, $-1+i\sqrt3$ e $-1-i\sqrt3$. Le tre antenne vanno ai vertici di un triangolo equilatero, e l'avamposto aveva montato le altre due a occhio. Un'equazione di grado $n$ ha fra i complessi $n$ soluzioni, contate con la loro molteplicità, e quelle di $z^n=w$ formano un poligono regolare.

## Sesto calcolo: blocchi troppo grandi {#blocchi}

L'ultimo calcolo prova una cifratura RSA con il modulo $n=187$. Il registro codifica le ventisei lettere a coppie con $m=26a+b$, e riduce modulo 187 i blocchi più grandi prima di cifrarli. Il blocco più grande vale $26\cdot25+25=675$. Ridotto modulo 187 diventa $675-3\cdot187=114$, lo stesso numero di un altro blocco, la coppia $(4;10)$. Dopo la riduzione, due messaggi diversi hanno la stessa rappresentazione, e la decifratura, per quanto corretta, restituisce un solo numero. L'informazione è stata cancellata prima ancora di cifrare. La codifica deve essere iniettiva: ogni blocco ammesso deve corrispondere a un numero diverso minore di $n$, scegliendo blocchi più corti o un modulo più grande.

## Da dove vengono gli errori {#origine}

Smeralda raggruppa i sei errori. Il primo e il secondo trattano una congruenza come un'uguaglianza fra numeri, dimenticando che dividere richiede un inverso. Il terzo inverte un'implicazione. Il quarto applica alla lettera $i$ le regole dei reali. Il quinto cerca le soluzioni nell'insieme sbagliato. Il sesto confonde la correttezza di una trasformazione con la reversibilità della codifica che la precede. Dalila osserva che cinque errori su sei nascono dall'aver dimenticato in quale insieme di numeri si stava lavorando.

Smeralda chiede alla classe di trasformare gli errori in abitudini di controllo. Dalila ne propone tre. Prima di dividere una congruenza si calcola il massimo comun divisore fra il coefficiente e il modulo, e se è diverso da 1 si divide anche il modulo. Dopo ogni calcolo con i complessi si confrontano i moduli, che si moltiplicano nel prodotto. Prima di cifrare si controlla che il blocco più grande della codifica sia minore del modulo. Remigio Castagnoli aggiunge una quarta abitudine, valida per tutti i calcoli dell'avamposto: ogni risultato che serve a una decisione va ottenuto per due strade, e una discordanza ferma il lavoro finché non se ne trova la causa. Nel registro di Toar ogni calcolo portava una sola firma e nessun controllo.

## Domande di controllo {#controllo}

::: esercizio Un'altra congruenza [base]
Risolvi $4x\equiv6 \pmod{10}$ indicando tutte le soluzioni modulo 10.
>>> soluzione
$\gcd(4,10)=2$ divide 6. Dividendo tutto per 2: $2x\equiv3 \pmod 5$, quindi $x\equiv3\cdot3=9\equiv4 \pmod 5$. Modulo 10 le soluzioni sono 4 e 9: $16\equiv6$ e $36\equiv6$.
:::

::: esercizio Un controllo con i moduli [base]
Uno studente scrive $(1+2i)(3-i)=1+5i$. Usa i moduli per decidere se il risultato può essere giusto.
>>> soluzione
$|1+2i|\cdot|3-i|=\sqrt5\cdot\sqrt{10}=\sqrt{50}$, mentre $|1+5i|=\sqrt{26}$: il risultato è sbagliato. Il prodotto corretto è $3-i+6i-2i^2=5+5i$, di modulo $\sqrt{50}$.
:::

::: esercizio Un altro falso primo [medio]
Verifica che $2^{560}\equiv1 \pmod{561}$, sapendo che $561=3\cdot11\cdot17$ e che $2^2\equiv1 \pmod 3$, $2^{10}\equiv1 \pmod{11}$, $2^{16}\equiv1 \pmod{17}$.
>>> soluzione
560 è multiplo di 2, di 10 e di 16, quindi $2^{560}\equiv1$ modulo 3, 11 e 17. I tre primi sono distinti, e $2^{560}-1$ è divisibile per il loro prodotto 561. Eppure 561 è composto.
:::

::: esercizio Il quinto errore modulo 7 [medio]
Un registro risolve $x^2\equiv2 \pmod 7$ e trova soltanto $x\equiv3$. Trova tutte le soluzioni e spiega quale regola è stata dimenticata.
>>> soluzione
$3^2=9\equiv2$ e $4^2=16\equiv2$: le soluzioni sono 3 e 4, cioè $3$ e $-3$. Come fra i reali, se $x$ è una soluzione lo è anche $-x$, e modulo un primo un'equazione di secondo grado ha al più due soluzioni.
:::
