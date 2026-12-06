---
id: m12
titolo: Il pennone della stazione Isse
sottotitolo: L'analisi della registrazione delle oscillazioni libere del pennone di una stazione meteorologica dopo una raffica; il decremento logaritmico, la retta dei logaritmi delle ampiezze, il rapporto di smorzamento, il fattore di qualità, la larghezza prevista del picco di risonanza e i dubbi che i dati lasciano aperti
tipo: dati
livello: applica
minuti: 40
luogo: sito:stazione
concetti: smorzamento e risposta libera; larghezza del picco e fattore di qualità
fonti: Matematica di base, dispensa del corso, argomento avanzato P12 «Oscillazioni, molecole e quantizzazione», paragrafi «Smorzamento e forza periodica» e «La larghezza del massimo»; la registrazione del pennone è di fantasia
---
## La registrazione {#registrazione}

La stazione meteorologica Isse è automatica, e i tecnici della colonia {{colonia}} la visitano una volta al mese. I suoi anemometri stanno in cima a un pennone d'acciaio alto una dozzina di metri, e un accelerometro alla sommità ne registra le vibrazioni. Dopo una raffica isolata la registrazione mostra un'oscillazione che si spegne lentamente, con un periodo costante di 0,417 secondi, cioè una frequenza di 2,40 hertz. Filiberto Ferrigno, che cura le strutture della colonia, ha estratto lo spostamento della sommità nei massimi successivi, uno ogni cinque oscillazioni, e lo ha consegnato alla classe con una domanda: quanto è smorzato il pennone, e come risponderebbe a un vento che lo spingesse con una frequenza vicina alla sua?

| oscillazione | tempo (s) | ampiezza (mm) | logaritmo naturale dell'ampiezza |
|---|---|---|---|
| 0 | 0,00 | 30,2 | 3,408 |
| 5 | 2,08 | 20,5 | 3,020 |
| 10 | 4,17 | 14,1 | 2,646 |
| 15 | 6,25 | 9,7 | 2,272 |
| 20 | 8,33 | 6,5 | 1,872 |
| 25 | 10,42 | 4,6 | 1,526 |
| 30 | 12,50 | 3,1 | 1,131 |
| 35 | 14,58 | 1,9 | 0,642 |
| 40 | 16,67 | 1,6 | 0,470 |

Le ampiezze sono lette con una risoluzione di circa un decimo di millimetro. Filiberto ha scelto un massimo ogni cinque per tenere la tabella breve; la registrazione completa contiene tutti i massimi, e l'analisi con tutti i punti darebbe una retta un poco più precisa, con la stessa pendenza entro l'incertezza.

## Il modello e la retta {#retta}

Per un oscillatore sottosmorzato le ampiezze dei massimi decrescono secondo l'inviluppo $e^{-\gamma t}$. Fra due massimi consecutivi passa un periodo $T_d$, e il rapporto fra le ampiezze è costante:
$$\frac{x_n}{x_{n+1}}=e^{\gamma T_d},\qquad \delta=\ln\frac{x_n}{x_{n+1}}=\gamma T_d.$$
La quantità $\delta$ si chiama decremento logaritmico. Prendendo il logaritmo delle ampiezze, $\ln x_n=\ln x_0-\delta n$: i punti devono stare su una retta con pendenza $-\delta$. Rosolino Landolfi riporta in un grafico la quarta colonna in funzione del numero dell'oscillazione, e i punti si allineano bene, con qualche scostamento negli ultimi.

La retta dei minimi quadrati ha pendenza di circa $-0{,}0755$ e intercetta 3,398, corrispondente a un'ampiezza iniziale di 29,9 millimetri. Il decremento logaritmico è quindi $\delta\approx0{,}0755$: a ogni oscillazione l'ampiezza perde circa il 7,3 per cento.

## Il calcolo della pendenza {#minimi}

Rosolino vuole sapere da dove venga il numero. Per una retta $y=a+mn$ adattata a punti $(n_i,y_i)$ con il metodo dei minimi quadrati, la pendenza è
$$m=\frac{\sum_i(n_i-\bar n)(y_i-\bar y)}{\sum_i(n_i-\bar n)^2},\qquad a=\bar y-m\bar n.$$
Qui i numeri delle oscillazioni vanno da 0 a 40 a passi di cinque, con media 20. Gli scarti dalla media sono multipli di cinque, e la somma dei loro quadrati vale $25\,(16+9+4+1+0+1+4+9+16)=1500$. La media dei logaritmi è circa 1,887. Poiché gli scarti di $n$ sommano a zero, il numeratore si calcola anche come $\sum(n_i-20)\,y_i$: i quattro termini negativi danno circa $-151{,}3$, i quattro positivi circa $38{,}0$, e il totale $-113{,}3$. Dividendo per 1500 si ottiene la pendenza $-0{,}0755$, e l'intercetta risulta $1{,}887+0{,}0755\cdot20\approx3{,}398$.

Clementina fa notare la scelta implicita nel metodo: sommare i quadrati degli scarti sui logaritmi dà lo stesso peso a ogni punto, mentre gli ultimi, come si vedrà, sono i meno precisi.

## Dal decremento al fattore di qualità {#qualita}

Il rapporto di smorzamento $\zeta=\gamma/\omega_0$ si ricava dal decremento con
$$\zeta=\frac{\delta}{\sqrt{4\pi^2+\delta^2}}\approx\frac{\delta}{2\pi}\approx0{,}0120.$$
Per smorzamenti così piccoli il fattore di qualità vale circa $1/(2\zeta)$, cioè circa 42, e la differenza fra la pulsazione libera smorzata e quella naturale è di meno di un decimillesimo, invisibile nella misura del periodo. Il tempo caratteristico dell'inviluppo, $1/\gamma$, è di circa 5,5 secondi: in quel tempo l'ampiezza si riduce di un fattore $e$, e il pennone compie circa tredici oscillazioni, cioè $Q/\pi$.

Clementina Bertolini propone un confronto con un metodo più rozzo, che usa soltanto il primo e l'ultimo punto: $\ln(30{,}2/1{,}6)/40\approx0{,}0734$. Il risultato differisce di circa il tre per cento da quello della retta. Il metodo dei due punti è sensibile all'errore sull'ultima ampiezza, la più piccola, mentre la retta usa tutti i dati.

## La risonanza prevista {#risonanza}

Con il fattore di qualità si può prevedere la risposta a una forza periodica. Un vento che spingesse il pennone esattamente alla sua frequenza produrrebbe uno spostamento circa 42 volte maggiore di quello che la stessa forza, applicata lentamente, produrrebbe in modo statico. Il picco di risonanza avrebbe una larghezza di circa $2{,}40/42\approx0{,}058$ hertz: forze con frequenze lontane più di qualche centesimo di hertz da 2,40 verrebbero amplificate molto meno. Filiberto aggiunge un'informazione pratica: le raffiche turbolente portano la maggior parte della loro energia a frequenze molto più basse di quella del pennone, quindi il pennone risponde in prevalenza con oscillazioni libere come quella registrata.

## Da dove viene lo smorzamento {#origine}

Il pennone dissipa energia in più modi. Una parte si perde nel materiale, che a ogni flessione trasforma in calore una piccola frazione dell'energia elastica; una parte nei giunti e nei bulloni che lo fissano alla base; una parte nell'aria, che il pennone sposta muovendosi. Il modello con un solo coefficiente $b$ riassume tutti questi effetti in un numero, ed è adeguato finché ciascuno di essi produce una forza circa proporzionale alla velocità. Con vento forte il contributo dell'aria può cambiare, e lo smorzamento misurato in una giornata calma va usato con prudenza nelle giornate di tempesta.

## I dubbi che restano {#dubbi}

Gli ultimi due punti si scostano dalla retta in versi opposti, e Rosolino si chiede se lo smorzamento cambi con l'ampiezza. Clementina suggerisce due controlli. Il primo riguarda l'errore. Una risoluzione di un decimo di millimetro pesa per lo 0,3 per cento sulla prima ampiezza e per oltre il 5 per cento sulla penultima, e sui logaritmi gli errori delle ampiezze piccole diventano grandi. Gli scostamenti osservati, di uno o due decimi di millimetro, sono dello stesso ordine della risoluzione.

Il secondo controllo divide i dati in due metà. Le rette delle prime cinque ampiezze e delle ultime cinque danno pendenze di circa $-0{,}076$ e $-0{,}074$: una differenza di tre per cento, dello stesso ordine dell'incertezza. Con questi dati non c'è prova di uno smorzamento che dipenda dall'ampiezza. Per cercarlo servirebbero ampiezze iniziali più grandi o una risoluzione migliore. La conclusione ragionevole è un pennone poco smorzato, con un fattore di qualità attorno a quaranta, che conviene tenere lontano da forze periodiche vicine a 2,4 hertz.

::: esercizio Il decremento da due massimi consecutivi [base]
Due massimi consecutivi di un'oscillazione libera valgono 12,0 e 11,1 millimetri. Trova il decremento logaritmico, il rapporto di smorzamento e il fattore di qualità.
>>> soluzione
$\delta=\ln(12{,}0/11{,}1)\approx0{,}078$, $\zeta\approx0{,}078/(2\pi)\approx0{,}0124$, $Q\approx1/(2\zeta)\approx40$.
:::

::: esercizio Quante oscillazioni [base]
Un oscillatore ha $\delta=0{,}05$. Dopo quante oscillazioni l'ampiezza si riduce a un decimo?
>>> soluzione
$n=\ln10/0{,}05\approx46$ oscillazioni.
:::

::: esercizio Il tempo dell'inviluppo [medio]
Per il pennone, con $\delta\approx0{,}0755$ e periodo 0,417 secondi, calcola $\gamma$ e il tempo dopo il quale l'ampiezza è un centesimo di quella iniziale.
>>> soluzione
$\gamma=\delta/T_d\approx0{,}181$ al secondo; $t=\ln100/\gamma\approx25$ secondi, circa sessanta oscillazioni.
:::
