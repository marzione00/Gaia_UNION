---
id: m02
titolo: Il logaritmo, l'esponente che si cerca
sottotitolo: Definizione, proprietà, cambiamento di base ed equazioni esponenziali, con la domanda inversa delle serre e le stelle dell'osservatorio
tipo: capitolo
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: definizione di logaritmo; proprietà dei logaritmi; cambiamento di base; equazioni esponenziali; tempo di raddoppio; tempo di dimezzamento; regola del 70; scale logaritmiche (decibel, magnitudini, pH)
fonti: Matematica di base, dispensa del corso (capitolo su logaritmi ed equazioni esponenziali); N. R. Pogson, Magnitudes of thirty-six of the minor planets, Monthly Notices of the Royal Astronomical Society 17 (1856); IAU, valore nominale della magnitudine apparente del Sole
c-m0: 40
c-q: 1.3
c-target: 1000
c-ratio: target/m0
c-n: ln(ratio)/ln(q)
c-t2: ln(2)/ln(q)
c-r70: 70/30
c-t2s: ln(2)/ln(1.03)
c-r70s: 70/3
c-xb: ln(3)/(ln(3)-ln(2))
c-msun: -26.74-2.5*log10(flux)
c-pog: 100^(1/5)
c-lg2: log10(2)
c-lg3: log10(3)
c-lg6: log10(6)
---
## La domanda inversa {#inversa}

Il primo capitolo di campo di questo pianeta ha descritto la crescita delle alghe nella serra con la formula $m(n) = {{m0}} \cdot {{q|1}}^n$ grammi, dove $n$ è il numero di giorni. La formula risponde a domande del tipo: quanta massa ci sarà fra $n$ giorni? Lina Ostrova, l'agronoma della colonia, ha bisogno di rispondere anche alla domanda opposta: fra quanti giorni la vasca conterrà un chilogrammo di alghe, la quantità che serve per avviare una nuova coltura? Occorre risolvere

$${{m0}} \cdot {{q|1}}^n = {{target}} \qquad\text{cioè}\qquad {{q|1}}^n = {{ratio}} .$$

L'incognita sta all'esponente. Nessuna delle operazioni dell'aritmetica elementare la isola: non basta dividere, né estrarre una radice. Serve un'operazione nuova, che a partire dal risultato di una potenza e dalla sua base restituisca l'esponente. Questa operazione si chiama logaritmo, e il suo nome, coniato all'inizio del Seicento da John Napier, viene dal greco e significa più o meno «numero del rapporto».

## La definizione {#definizione}

::: definizione Logaritmo
Dati due numeri positivi $a$ e $b$, con $a \neq 1$, il logaritmo in base $a$ di $b$ è l'esponente $x$ a cui bisogna elevare $a$ per ottenere $b$:
$$\log_a b = x \quad\Longleftrightarrow\quad a^x = b .$$
:::

Alcuni esempi rendono concreta la definizione. $\log_2 8 = 3$, perché $2^3 = 8$. $\log_{10} 1000 = 3$, perché $10^3 = 1000$. $\log_{10} 0{,}01 = -2$, perché $10^{-2} = 0{,}01$. $\log_5 \sqrt5 = 1/2$, perché $5^{1/2} = \sqrt5$. Per qualunque base, $\log_a 1 = 0$ e $\log_a a = 1$.

Le condizioni sulla base e sull'argomento non sono arbitrarie. La base deve essere positiva perché le potenze con esponente reale sono definite solo per basi positive; deve essere diversa da 1 perché le potenze di 1 valgono sempre 1 e non permetterebbero di ottenere altri numeri. L'argomento $b$ deve essere positivo perché una potenza di base positiva è sempre positiva: non esiste alcun esponente che dia zero o un numero negativo. Il logaritmo di zero e quello di un numero negativo non esistono.

Le basi più usate sono due. Il logaritmo in base 10, o decimale, si scrive spesso $\log$ o $\mathrm{Lg}$ ed è adatto a contare gli ordini di grandezza. Il logaritmo in base $e$, un numero vicino a 2,718 che il terzo capitolo di campo presenta per intero, si chiama logaritmo naturale e si scrive $\ln$. Le calcolatrici hanno entrambi i tasti.

## Le proprietà {#proprieta}

Poiché il logaritmo è un esponente, le sue proprietà sono le proprietà delle potenze lette al contrario. Se $x = a^u$ e $y = a^v$, il prodotto $xy = a^{u+v}$ ha come esponente la somma degli esponenti. In termini di logaritmi:

::: legge Proprietà dei logaritmi
Per $x, y > 0$, base $a > 0$ diversa da 1 e qualunque numero reale $k$:
$$\log_a(xy) = \log_a x + \log_a y, \qquad \log_a\frac{x}{y} = \log_a x - \log_a y, \qquad \log_a x^k = k\log_a x .$$
:::

La prima proprietà è quella che rese celebri i logaritmi. Trasforma una moltiplicazione in un'addizione: per moltiplicare due numeri grandi basta sommare i loro logaritmi, letti su una tavola, e cercare nella tavola il numero che ha come logaritmo la somma. Per quasi tre secoli astronomi, navigatori e ingegneri hanno moltiplicato così; il modulo sulla storia dei logaritmi e quello sul regolo calcolatore raccontano come.

La terza proprietà permette di portare un esponente fuori dal logaritmo, ed è quella che serve per risolvere le equazioni con l'incognita all'esponente. Il modulo «Dimostrazione» di questo pianeta ricava le tre proprietà con tutti i passaggi.

::: errore Il logaritmo di una somma
Non esiste una regola semplice per $\log_a(x + y)$. In particolare $\log_a(x + y) \neq \log_a x + \log_a y$: per esempio $\log_{10}(10 + 10) = \log_{10} 20 \approx 1{,}30$, mentre $\log_{10} 10 + \log_{10} 10 = 2$. Il logaritmo trasforma prodotti in somme, mai somme in prodotti.
:::

## Cambiare base {#base}

Le calcolatrici danno i logaritmi in base 10 e in base $e$. Per calcolare un logaritmo in un'altra base si usa la formula del cambiamento di base:

$$\log_a b = \frac{\log_c b}{\log_c a},$$

valida per qualunque base $c$ ammissibile. La formula si ricava dalla terza proprietà: se $x = \log_a b$, allora $a^x = b$; applicando $\log_c$ a entrambi i membri si ha $x\log_c a = \log_c b$, e dividendo si ottiene la formula. Per esempio $\log_2 10 = \log_{10} 10/\log_{10} 2 = 1/{{lg2|4}} \approx 3{,}32$: servono circa 3,32 raddoppi per moltiplicare per dieci.

La formula mostra anche che i logaritmi in basi diverse sono proporzionali fra loro: cambiare base equivale a moltiplicare tutti i logaritmi per la stessa costante. Per questo la scelta della base è una questione di comodità, come la scelta di un'unità di misura.

## Risolvere le equazioni esponenziali {#equazioni}

Torniamo alla vasca. L'equazione ${{q|1}}^n = {{ratio}}$ si risolve applicando un logaritmo, in qualunque base, a entrambi i membri:

$$n\,\ln {{q|1}} = \ln {{ratio}} \qquad\Longrightarrow\qquad n = \frac{\ln {{ratio}}}{\ln {{q|1}}} \approx {{n|2}} .$$

La vasca conterrà un chilogrammo di alghe dopo poco più di dodici giorni, se la crescita mantiene il ritmo. Lo stesso metodo risolve ogni equazione in cui l'incognita compare in un solo esponente. Quando l'incognita compare in più esponenti con basi diverse, come in $2^x = 3^{x-1}$, si applica il logaritmo e si ottiene un'equazione di primo grado:

$$x\ln 2 = (x - 1)\ln 3 \qquad\Longrightarrow\qquad x = \frac{\ln 3}{\ln 3 - \ln 2} \approx {{xb|3}} .$$

Alcune equazioni si risolvono senza calcolatrice, riscrivendo i due membri come potenze della stessa base. Per esempio $3^{x-1} = 27$ diventa $3^{x-1} = 3^3$, e uguagliando gli esponenti $x = 4$. Il metodo funziona perché la funzione esponenziale è iniettiva: due potenze della stessa base sono uguali soltanto se lo sono gli esponenti.

## Il grafico del logaritmo {#grafico}

Poiché il logaritmo in base $a$ è la funzione inversa dell'esponenziale in base $a$, il suo grafico si ottiene da quello di $a^x$ scambiando i ruoli degli assi, cioè per simmetria rispetto alla bisettrice del primo e del terzo quadrante. Le proprietà dell'esponenziale si traducono una a una. L'esponenziale passa per $(0; 1)$, il logaritmo per $(1; 0)$. L'esponenziale è definita per ogni numero reale e assume solo valori positivi; il logaritmo è definito solo per numeri positivi e assume ogni valore reale. L'esponenziale con base maggiore di 1 ha l'asse delle ascisse come asintoto verso sinistra; il logaritmo ha l'asse delle ordinate come asintoto verso il basso, perché quando l'argomento si avvicina a zero il logaritmo diventa negativo e grande in valore assoluto.

La differenza più importante riguarda la rapidità di crescita. L'esponenziale cresce più in fretta di qualunque potenza; il logaritmo cresce più lentamente di qualunque potenza, per quanto piccolo sia l'esponente. Passando da mille a un milione, il logaritmo decimale passa soltanto da 3 a 6. Questa lentezza è il motivo per cui le scale logaritmiche comprimono intervalli enormi in pochi numeri maneggevoli: la stessa proprietà che le rende utili le rende anche ingannevoli, come discute il dialogo di questo pianeta.

## Logaritmi e informazione {#informazione}

Il logaritmo in base 2 ha un significato che riguarda da vicino le comunicazioni della colonia. Per individuare un oggetto fra $N$ possibili con domande a cui si risponde sì o no, ciascuna delle quali dimezza le possibilità, servono circa $\log_2 N$ domande. Per scegliere un messaggio fra 1024 possibili bastano 10 risposte binarie, perché $2^{10} = 1024$; per un messaggio fra un milione ne servono circa 20. Il numero $\log_2 N$ è la quantità di informazione, misurata in bit, contenuta nella scelta di uno fra $N$ messaggi ugualmente probabili.

La stazione della colonia trasmette ogni giorno alla nave in orbita i dati dei sensori. Se un sensore può dare 4096 letture diverse, ogni misura porta $\log_2 4096 = 12$ bit di informazione. Raddoppiare la precisione del sensore, cioè il numero di letture distinguibili, aggiunge soltanto un bit per misura: un altro esempio di come il logaritmo trasforma le moltiplicazioni in addizioni.

## Tempi di raddoppio, di dimezzamento e la regola del 70 {#tempi}

Il tempo di raddoppio di una crescita con fattore $q$ per periodo è la soluzione di $q^{t} = 2$:

$$t_2 = \frac{\ln 2}{\ln q} .$$

Per le alghe, con $q = {{q|1}}$, si ottiene $t_2 \approx {{t2|2}}$ giorni. Analogamente il tempo di dimezzamento di un decadimento con fattore $q < 1$ è $\ln(1/2)/\ln q = \ln 2/\ln(1/q)$.

Per tassi piccoli esiste una scorciatoia molto usata. Se il fattore è $q = 1 + r$ con $r$ piccolo, vale l'approssimazione $\ln(1 + r) \approx r$, che il terzo capitolo di campo giustifica. Quindi $t_2 \approx \ln 2/r \approx 0{,}693/r$. Esprimendo il tasso in percento, il tempo di raddoppio è circa 70 diviso il tasso percentuale: è la regola del 70. Con un tasso del 3% annuo il tempo di raddoppio esatto è {{t2s|2}} anni e la regola dà {{r70s|2}}: ottima approssimazione. Con il 30% al giorno delle alghe la regola darebbe {{r70|2}} giorni, contro {{t2|2}} esatti: per tassi grandi la regola sottostima il tempo di raddoppio, perché l'approssimazione $\ln(1 + r) \approx r$ peggiora.

## Il logaritmo come misura degli ordini di grandezza {#ordini}

Il logaritmo decimale di un numero dice, in sostanza, quante cifre ha. Un numero fra 1000 e 9999 ha logaritmo fra 3 e 4; un numero fra 0,01 e 0,1 ha logaritmo fra $-2$ e $-1$. Per questo, quando una grandezza varia su molti ordini di grandezza, conviene rappresentarla con il suo logaritmo: si ottiene una scala in cui ogni passo corrisponde a una moltiplicazione per un fattore fisso.

L'osservatorio della zona usa una scala di questo tipo, la magnitudine delle stelle. Nel 1856 l'astronomo inglese Norman Pogson propose di definire la differenza di magnitudine fra due stelle in modo che una differenza di cinque magnitudini corrispondesse esattamente a un rapporto di 100 nei flussi luminosi. Una magnitudine corrisponde quindi a un rapporto di $100^{1/5} \approx {{pog|3}}$, e la relazione fra magnitudini e flussi è

$$m_1 - m_2 = -2{,}5\,\log_{10}\frac{F_1}{F_2} .$$

Il segno meno riflette una convenzione antica: le stelle più brillanti hanno magnitudine più piccola. Dalla Terra il Sole ha magnitudine apparente di circa $-26{,}74$. La stella di {{pianeta}} invia sul pianeta un flusso {{flux|2}} volte quello che il Sole invia sulla Terra, quindi vista dal pianeta ha magnitudine $-26{,}74 - 2{,}5\log_{10}{{flux|2}} \approx {{msun|2}}$: è più brillante del Sole visto dalla Terra, perché il pianeta le orbita molto vicino.

Altre scale logaritmiche si incontrano in tutte le scienze: i decibel per l'intensità dei suoni, il pH per l'acidità, la magnitudine dei terremoti. Il modulo «Dialogo» di questo pianeta ne discute vantaggi e trappole.

::: sintesi Che cosa portarsi via
- $\log_a b$ è l'esponente da dare ad $a$ per ottenere $b$; esiste solo per $b > 0$, $a > 0$, $a \neq 1$.
- Il logaritmo trasforma prodotti in somme, quozienti in differenze, potenze in prodotti; per le somme non c'è regola.
- $\log_a b = \log_c b/\log_c a$: le basi diverse differiscono per un fattore costante.
- Un'equazione con l'incognita all'esponente si risolve applicando un logaritmo a entrambi i membri; il tempo di raddoppio è $\ln 2/\ln q$, circa 70 diviso il tasso percentuale per tassi piccoli.
:::

## Domande di controllo {#controllo}

::: esercizio Logaritmi a mente [base]
Calcola senza calcolatrice $\log_3 81$, $\log_{10} 0{,}001$, $\log_4 2$ e $\log_2 \frac18$.
>>> soluzione
$\log_3 81 = 4$, perché $3^4 = 81$; $\log_{10} 0{,}001 = -3$; $\log_4 2 = 1/2$, perché $4^{1/2} = 2$; $\log_2 \frac18 = -3$, perché $2^{-3} = \frac18$. In ogni caso conviene chiedersi a quale esponente elevare la base.
:::

::: esercizio Il prodotto con le tavole [medio]
Sapendo che $\log_{10} 2 \approx {{lg2|4}}$ e $\log_{10} 3 \approx {{lg3|4}}$, calcola $\log_{10} 6$, $\log_{10} 1{,}5$ e $\log_{10} 8$ senza calcolatrice.
>>> soluzione
$\log_{10} 6 = \log_{10} 2 + \log_{10} 3 \approx {{lg6|4}}$; $\log_{10} 1{,}5 = \log_{10} 3 - \log_{10} 2 \approx 0{,}1761$; $\log_{10} 8 = 3\log_{10} 2 \approx 0{,}9031$. Sono esattamente i conti che facevano gli utenti delle tavole.
:::

::: esercizio La stella più debole [medio]
Una stella ha magnitudine 6 e un'altra magnitudine 1. Quante volte è più brillante la seconda? E se la differenza fosse di 7,5 magnitudini?
>>> soluzione
Cinque magnitudini corrispondono per definizione a un rapporto di 100. Con 7,5 magnitudini il rapporto è $100^{7{,}5/5} = 100^{1{,}5} = 1000$.
:::
