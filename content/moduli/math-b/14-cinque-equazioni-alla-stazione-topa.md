---
id: m14
titolo: Cinque equazioni alla stazione Topa
sottotitolo: Accanto a una stazione meteorologica automatica, cinque equazioni davanti alle quali la bisezione si ferma o inganna; dati affetti da rumore, un minimo che tocca la soglia senza attraversarla, un termostato che salta, due incognite da trovare insieme e la lentezza di un metodo che guadagna una cifra binaria a ogni passo
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:stazione
concetti: continuità come ipotesi; esistenza di una radice; segno calcolato con valori arrotondati; separazione delle radici; confronto fra metodi; numero di passi necessari
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafi «Esistenza e unicità sono risultati distinti» e «Dalla soluzione esatta all'errore controllato», con il rinvio all'argomento avanzato «Iterazione, stabilità e precisione numerica» (P08), ed esercizio svolto B.03; i dati della stazione sono di fantasia
---
## La stazione {#stazione}

La Stazione meteorologica Topa lavora da sola. Registra temperatura, pressione e vento, e i tecnici della colonia {{colonia}} la visitano una volta al mese per pulire i sensori dalla polvere. La media annua al suolo è di {{Tc|0}} °C, la pressione di {{pBar|3}} bar. Durante l'ultima visita Nerina Orlandini ha portato la classe, con l'idea di cercare i casi in cui il metodo studiato nelle settimane precedenti smette di funzionare. Iacopo Testoni ne trova cinque.

## Primo limite: il rumore {#rumore}

All'alba la temperatura dell'aria sale di circa 2 °C all'ora. Un modello semplice, con il tempo in ore dall'alba, è $T(t)=-45+2t$: la soglia di $-40$ °C, sotto la quale il riscaldatore delle batterie resta acceso, viene superata a $t=2{,}5$. La stazione però conosce la temperatura soltanto attraverso il sensore, che ha un rumore di $\pm0{,}1$ °C: due letture nello stesso istante possono differire di due decimi.

Applicata alle letture, la bisezione funziona finché $|T(t)+40|$ supera 0,1 °C, perché lì il segno è certo. Quando l'intervallo arriva dentro la fascia in cui $|2t-5|<0{,}1$, cioè fra 2,45 e 2,55 ore, i segni misurati diventano casuali: la procedura conserva una metà o l'altra a caso, e l'intervallo finale cade in un punto qualsiasi della fascia. L'istante di superamento è noto con un'incertezza di tre minuti, e nessun numero di passi la riduce.

La garanzia della bisezione riguarda la funzione che si calcola. Se quella funzione è una misura rumorosa, la garanzia vale per la misura, e l'errore vero comprende la larghezza della fascia, pari al rumore diviso per la pendenza. Iacopo propone una cura parziale: mediando quattro letture il rumore si dimezza e la fascia si restringe a un minuto e mezzo per parte.

## Secondo limite: la soglia toccata {#doppia}

Una notte serena la temperatura scende fino a un minimo e poi risale. Un modello è $T(t)=-40+0{,}5\,(t-4)^2$, con $t$ in ore dalla mezzanotte: alle quattro la temperatura tocca esattamente $-40$ °C, senza scendere oltre. L'equazione $T(t)=-40$ ha una radice doppia, e $T(t)+40$ è positiva prima e dopo. Una tabella dei valori trova numeri positivi ovunque, e la bisezione manca di un intervallo da cui partire.

Con il rumore del sensore la situazione peggiora: vicino alle quattro qualche lettura può scendere sotto $-40$, creando due cambi di segno fittizi a pochi minuti di distanza, oppure restare sopra e farne scomparire ogni traccia. La domanda «la temperatura ha raggiunto $-40$?» diventa una domanda sul minimo di $T$, e il minimo si cerca con altri strumenti, per esempio cercando dove le differenze fra letture successive cambiano segno.

Un caso estremo dello stesso limite è l'equazione priva di radici reali. L'albero dell'anemometro, colpito da una raffica, oscilla e si smorza, e il suo moto dipende dalle radici di un'equazione come $x^2+0{,}2x+1=0$. Il discriminante è negativo, e $x^2+0{,}2x+1=(x+0{,}1)^2+0{,}99$ è sempre positiva: nessun cambio di segno, su nessun intervallo. Le radici esistono fra i numeri complessi, $-0{,}1\pm i\,\sqrt{0{,}99}$, e la bisezione, che lavora sui numeri reali ordinati, resta senza appigli.

## Terzo limite: il termostato {#termostato}

Dentro la stazione, una scatola isolata protegge l'elettronica. Un riscaldatore da 20 W si accende quando la temperatura della scatola scende sotto $-45$ °C e si spegne sopra. La scatola perde calore verso l'esterno con un coefficiente di 0,5 W per grado. Con l'aria a $-50$ °C, l'equilibrio richiede che la potenza del riscaldatore sia uguale alla perdita:
$$g(T)=P(T)-0{,}5\,(T+50)=0,$$
con $P(T)=20$ sotto $-45$ e $P(T)=0$ sopra. Agli estremi di $[-50;-40]$ si ha $g(-50)=20$ e $g(-40)=-5$: segni opposti. La bisezione converge a $-45$.

Eppure $-45$ è privo di significato come equilibrio. Appena sotto quella temperatura $g$ vale circa 17,5, appena sopra circa $-2{,}5$, e lo zero manca: la funzione salta. Con il riscaldatore acceso la scatola tenderebbe a $-10$ °C, con il riscaldatore spento a $-50$ °C, e nessuna delle due temperature è compatibile con lo stato del termostato. La scatola oscilla attorno a $-45$, accendendo e spegnendo. La bisezione ha trovato il punto in cui la funzione cambia segno, e qui quel punto è un salto. Senza la continuità il cambio di segno perde il suo significato.

## Quarto limite: due incognite {#due}

Per localizzare la stazione rispetto ai due fari radio crollati della prima spedizione servono due numeri, le coordinate sul terreno, e due equazioni, una per ciascuna distanza. La bisezione lavora su una retta, dove ogni punto divide l'intervallo in due parti ordinate. Nel piano un punto lascia attorno a sé infinite direzioni, e il segno di due funzioni in quattro angoli di un rettangolo dice poco su dove si annullino insieme.

Iacopo ricorda la vasca delle serre di Arto, dove un sistema di due equazioni era diventato un'equazione in una sola incognita eliminando l'altra. Quando l'eliminazione è possibile, la bisezione torna utilizzabile; quando le equazioni sono troppo intrecciate, servono metodi diversi, che lavorano in più dimensioni.

## Quinto limite: la lentezza {#lentezza}

Ogni passo dimezza l'intervallo e aggiunge una cifra binaria. Per passare da un intervallo lungo 1 a un errore di $10^{-15}$, il limite dei numeri con cui lavora un calcolatore comune, servono circa cinquanta passi. Per la stazione è un costo trascurabile; per un programma che risolve milioni di equazioni al secondo, o per una funzione la cui valutazione richiede ore, è troppo. I metodi che usano la pendenza della curva vicino alla radice possono raddoppiare il numero di cifre corrette a ogni passo, ma soltanto se partono abbastanza vicino, e senza la garanzia dell'intervallo. La dispensa li tratta nell'argomento avanzato su iterazione, stabilità e precisione numerica. Nella pratica si combinano: la bisezione restringe con sicurezza, poi un metodo rapido rifinisce, e alla fine due segni opposti certificano.

## Che cosa resta {#bilancio}

La bisezione chiede tre cose: una funzione continua, un intervallo con estremi di segno opposto e valori calcolati con un segno affidabile. Il rumore toglie l'affidabilità dei segni vicino alla radice; una radice doppia toglie il cambio di segno; una discontinuità toglie il significato del cambio di segno; più incognite tolgono l'ordine della retta; e la richiesta di molte cifre a costo minimo mette in luce la lentezza. In ciascun caso il metodo segnala qualcosa a chi guarda i numeri: segni casuali, valori dello stesso segno ovunque, valori che non si avvicinano a zero.

## Domande di controllo {#controllo}

::: esercizio La fascia del rumore [avanzato]
Se la temperatura salisse di 0,5 °C all'ora invece che di 2, con lo stesso rumore di 0,1 °C, quanto sarebbe larga la fascia di incertezza sull'istante di superamento?
>>> soluzione
La fascia è dove $|0{,}5\,(t-t^*)|<0{,}1$, cioè $|t-t^*|<0{,}2$ ore: 24 minuti in tutto. Una pendenza minore allarga la fascia in proporzione.
:::

::: esercizio Il termostato più potente [avanzato]
Con un riscaldatore da 2 W invece che da 20 W, ripeti l'analisi del terzo limite. Esiste ora un equilibrio?
>>> soluzione
Con il riscaldatore acceso l'equilibrio sarebbe $T=-50+2/0{,}5=-46$ °C, sotto $-45$, quindi compatibile con il termostato acceso. $g(T)=2-0{,}5\,(T+50)$ si annulla in $-46$: c'è un equilibrio vero, dove $g$ è continua.
:::

::: esercizio Cinquanta passi [avanzato]
Verifica che cinquanta passi di bisezione portano un intervallo lungo 1 a un errore del punto medio inferiore a $10^{-15}$, usando $2^{10}\approx10^3$.
>>> soluzione
Dopo 50 passi l'errore è al più $1/2^{51}$. Poiché $2^{50}=(2^{10})^5\approx10^{15}$, si ha $1/2^{51}\approx0{,}5\cdot10^{-15}$, appena sotto $10^{-15}$.
:::
