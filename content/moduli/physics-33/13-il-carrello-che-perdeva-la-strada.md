---
id: m13
titolo: Il carrello che perdeva la strada
sottotitolo: Caso nelle serre di Solis, dove un carrello automatico che si orienta con una bussola elettronica sbaglia direzione in un solo corridoio e soltanto nelle ore notturne, per capire come una linea in corrente continua posata sotto il pavimento può ingannare un magnetometro, perché i due conduttori di andata e di ritorno vanno tenuti vicini e come la legge del filo permette di trovare il colpevole con un metro e una calcolatrice
tipo: caso
livello: applica
minuti: 35
luogo: sito:serre
concetti: campo di un filo e di una spira; legge di Biot-Savart; forze fra correnti
fonti: Libro della galassia, capitolo «Correnti, dipoli e dinamo dei pianeti», paragrafi «Correnti che generano campi: la legge di Biot-Savart» e «Forze fra correnti»
---
## Il carrello contro i vasi {#vasi}

Le serre di Solis sono una fila di capannoni pressurizzati collegati a {{colonia}} da una galleria, dove crescono legumi e cereali sotto lampade che si accendono nelle lunghe notti del pianeta. Un carrello automatico percorre i corridoi fra i bancali, porta l'acqua e raccoglie i vassoi maturi. Si orienta con una bussola elettronica, un magnetometro a tre assi che misura la direzione del campo del pianeta, e con il conteggio dei giri delle ruote. Da una settimana Ilda Ferrarini, che dirige le serre, trova al mattino il carrello fermo contro i vasi del corridoio sette, con la memoria piena di messaggi di errore. Negli altri corridoi il carrello funziona. Ilda chiama Rosalba Fumagalli, che porta con sé Edoardo Caprioli.

## Gli indizi {#indizi}

Rosalba chiede tre cose: da quando succede, a che ora, e che cosa è cambiato nel corridoio sette. Ilda risponde che succede soltanto di notte, quando le lampade sono accese, e soltanto in un tratto di una decina di metri; di giorno il carrello attraversa lo stesso tratto senza problemi. La settimana prima, aggiunge, i tecnici hanno sostituito le lampade del capannone con un modello più potente, alimentato in corrente continua da una nuova linea. Edoardo collega subito i due fatti: di notte la linea porta corrente, di giorno no. Rosalba gli chiede di dimostrarlo con i numeri.

## La linea sotto il pavimento {#linea}

Dai disegni dell'impianto risulta che la nuova linea porta 250 ampere e corre sotto il pavimento del corridoio sette, in due canaline separate: il conduttore di andata a destra del corridoio, quello di ritorno sotto il bancale accanto, a un metro e mezzo di distanza. Il magnetometro del carrello sta a 30 centimetri dal pavimento. Quando il carrello passa sopra il conduttore di andata, il campo prodotto dal conduttore nella posizione del magnetometro vale

$$B = \frac{\mu_0 I}{2\pi r} = \frac{4\pi\times10^{-7}\times250}{2\pi\times0{,}30}\ \text{T} \approx 1{,}7\times10^{-4}\ \text{T},$$

circa 170 microtesla. Il conduttore di ritorno, a più di un metro e mezzo, aggiunge un campo di circa 33 microtesla, quasi verticale, che cambia poco la componente orizzontale. La componente orizzontale del campo del pianeta, quella che una bussola usa per trovare il nord, vale nelle serre circa 26 microtesla. Il campo della linea è cinque volte più intenso: il carrello misura la somma, e crede che il nord stia da un'altra parte.

## La conferma {#conferma}

Edoardo vuole una prova sperimentale. Con il magnetometro di un telefono misura il campo a 30 centimetri dal pavimento lungo una linea trasversale al corridoio, prima con le lampade spente e poi accese. Con le lampade spente il campo è quello del pianeta in ogni punto. Con le lampade accese, sopra la canalina di destra la componente orizzontale perpendicolare al corridoio cresce di circa 160 microtesla, mentre la componente verticale cambia segno passando da un lato all'altro della canalina, come previsto per un filo. Sopra la canalina del ritorno compare un picco più piccolo, di verso opposto. La forma della curva è quella del campo di due fili con correnti opposte, e la sua ampiezza concorda con il calcolo. Ilda osserva che il carrello, girando di notte in quel tratto, si dirigeva sempre verso i vasi dello stesso lato.

## Perché i conduttori vanno vicini {#vicini}

Rosalba spiega l'errore di posa. In un circuito la corrente di andata e quella di ritorno sono uguali e opposte. Se i due conduttori corrono vicini, a una distanza $d$ piccola rispetto alla distanza $r$ a cui si misura, i loro campi quasi si annullano e il campo che resta vale circa

$$B \approx \frac{\mu_0 I d}{2\pi r^2}.$$

Con i due conduttori affiancati in un unico cavo, a 2 centimetri l'uno dall'altro, a 30 centimetri il campo scenderebbe a circa 11 microtesla, ancora troppo per una bussola precisa; con il cavo posato a un metro di profondità, a circa un microtesla, pari a un errore di direzione di un paio di gradi, che il carrello corregge con le ruote. Un cavo con i due conduttori attorcigliati fa ancora meglio, perché i campi dei tratti successivi si compensano a vicenda e il campo residuo cala molto più in fretta con la distanza.

## Le forze, un altro motivo {#forze}

Edoardo chiede se non convenga allora tenere i conduttori lontani dal carrello, in un altro corridoio. Rosalba risponde che i conduttori di una stessa linea si tengono vicini anche per un altro motivo. Due conduttori con correnti opposte si respingono con una forza per metro $\mu_0 I^2/(2\pi d)$. Con 250 ampere e 2 centimetri la forza è di circa 0,6 newton per metro, che un cavo sopporta senza problemi; in caso di corto circuito, con una corrente cento volte maggiore, diventa diecimila volte maggiore, e il cavo va fissato bene. La vicinanza dei conduttori riduce anche l'induttanza della linea, cioè la sua tendenza a opporsi alle variazioni di corrente, un argomento che si studierà con l'induzione.

## I rimedi {#rimedi}

Il consiglio delle serre sceglie due interventi. Il primo è rifare la posa: i due conduttori della linea saranno sostituiti da un cavo bipolare con i conduttori attorcigliati, posato in una sola canalina al centro del corridoio, a 60 centimetri di profondità. Il secondo, in attesa dei lavori, è un aggiornamento del programma del carrello: nel tratto di dieci metri il carrello ignorerà la bussola e si guiderà con il conteggio dei giri delle ruote e con i segni dipinti sul pavimento. Ilda chiede di applicare la stessa regola a tutte le linee nuove delle serre, e Rosalba la trascrive nel regolamento degli impianti: andata e ritorno sempre insieme.

## Riassunto {#riassunto}

Un conduttore percorso da 250 ampere produce a 30 centimetri un campo di circa 170 microtesla, molto più intenso della componente orizzontale del campo del pianeta, e inganna un magnetometro usato come bussola. Il campo di due conduttori con correnti opposte, vicini fra loro, cala come $\mu_0 Id/(2\pi r^2)$ e si riduce di molto; attorcigliandoli si riduce ancora. Il caso si risolve con gli indizi, l'errore soltanto di notte e in un solo tratto, con il calcolo del campo di un filo e con una misura lungo il corridoio che mostra la forma prevista. I conduttori di una linea vanno posati insieme anche per contenere le forze fra le correnti e l'induttanza.

## Domande di controllo {#controllo}

::: esercizio Il campo sopra la canalina [base]
Quale campo produce un conduttore con 250 A a 50 cm di distanza?
>>> soluzione
$B = 2\times10^{-7}\times250/0{,}50 = 1{,}0\times10^{-4}$ T, cioè 100 µT.
:::

::: esercizio L'errore della bussola [medio]
Sopra il cavo bipolare posato a 1,0 m di profondità, con 250 A e conduttori a 2,0 cm, il campo vale circa 1 µT, perpendicolare alla componente orizzontale del pianeta, 26 µT. Di quanti gradi sbaglia la bussola?
>>> soluzione
$B \approx 2\times10^{-7}\times250\times0{,}020/1{,}0^2 = 1{,}0\times10^{-6}$ T, e l'errore vale $\arctan(1{,}0/26) \approx 2{,}2°$.
:::

::: esercizio La forza nel corto circuito [avanzato]
Con i conduttori a 2,0 cm, quale forza per metro si esercitano con 250 A e con una corrente di corto circuito di 25 kA?
>>> soluzione
Con 250 A: $2\times10^{-7}\times250^2/0{,}020 \approx 0{,}63$ N/m. Con 25 kA la forza cresce di $100^2$ volte, circa 6300 N/m, e i fissaggi del cavo devono sopportarla.
:::
