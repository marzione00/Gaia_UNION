---
id: m08
titolo: Il cavo spezzato
sottotitolo: Un traino in salita progettato dimenticando una componente del peso, e il metodo che avrebbe evitato la rottura
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: piano inclinato con attrito; diagramma di corpo libero; peso e massa; tensione di fili e funi; strategia per risolvere un problema di dinamica
fonti: Libro della galassia, capitolo «Forze e leggi di Newton», paragrafi «Il diagramma di corpo libero» e «Errori tipici da riconoscere»; registro dell'officina di {{colonia}}, voce sul recupero del trasportatore
c-pe: 1400*g
c-tst: 0.05*1400*g
c-par: 1400*g*sin(25*pi/180)
c-att: 0.05*1400*g*cos(25*pi/180)
c-tv: 1400*g*(sin(25*pi/180)+0.05*cos(25*pi/180))
c-rap: 1400*g*(sin(25*pi/180)+0.05*cos(25*pi/180))/(0.05*1400*g)
c-thmax: (asin((5000/(1400*g))/sqrt(1+0.0025))-atan(0.05))*180/pi
c-tsic: 2*1400*g*(sin(25*pi/180)+0.05*cos(25*pi/180))
---
## Il fatto {#fatto}

Il registro dell'officina di {{colonia}} conserva una voce breve, scritta di notte con una grafia frettolosa. Un trasportatore a ruote di 1400 chilogrammi, rimasto senza energia in fondo a un canalone, doveva essere riportato sulla pista, in cima a una rampa di ghiaia compatta inclinata di 25 gradi. La squadra di recupero ancorò un verricello a un masso sul bordo del canalone, agganciò il trasportatore con un cavo d'acciaio di carico di rottura pari a 5000 newton e mise in tensione. Il cavo si spezzò dopo pochi metri. Il trasportatore tornò in fondo al canalone, dove si trova ancora, ed è il relitto che oggi si vede dalla pista.

La voce del registro riporta anche il conto con cui il cavo era stato scelto. Il trasportatore ha le ruote libere, e su terreno compatto la resistenza al rotolamento vale circa il 5 per cento del peso. La squadra calcolò il peso, circa {{pe|0}} N, ne prese il 5 per cento e ottenne una tensione richiesta di circa {{tst|0}} N. Un cavo da 5000 N sembrava sovrabbondante di quasi otto volte.

## Dove sta l'errore {#errore}

Yusuf Demir ha ricostruito il conto con i ragazzi dell'officina, e il primo passo è stato il disegno che la squadra aveva saltato: il diagramma di corpo libero del trasportatore sulla rampa. Sul trasportatore agiscono quattro forze. Il peso, verticale, verso il basso. La forza normale del terreno, perpendicolare alla rampa. La resistenza al rotolamento, parallela alla rampa, opposta al moto, quindi diretta verso il basso della rampa. La tensione del cavo, parallela alla rampa, verso l'alto.

Il peso è l'unica forza obliqua rispetto alla rampa, e va scomposto lungo due direzioni: una parallela alla rampa, una perpendicolare. La componente parallela vale $m g \sin\theta$ e tira il trasportatore verso il fondo del canalone. La componente perpendicolare vale $m g \cos\theta$ ed è bilanciata dalla forza normale. La resistenza al rotolamento è proporzionale alla forza normale, quindi a $m g \cos\theta$, e il conto della squadra conteneva un secondo errore, più piccolo: il 5 per cento andava applicato alla forza normale invece che al peso intero.

L'errore grande, però, è un altro. La squadra aveva trattato la salita come una strada in piano, dimenticando del tutto la componente del peso lungo la rampa. Con i numeri del recupero:

- componente del peso lungo la rampa: $1400 \times {{g|2}} \times \sin 25^\circ \approx {{par|0}}$ N;
- resistenza al rotolamento: $0{,}05 \times 1400 \times {{g|2}} \times \cos 25^\circ \approx {{att|0}}$ N;
- tensione minima per salire a velocità costante: la somma, circa {{tv|0}} N.

La tensione necessaria era circa {{rap|1}} volte quella stimata, e superava il carico di rottura del cavo. Il cavo ha retto i primi metri soltanto perché il verricello, all'avvio, aveva tirato piano e il trasportatore era rimasto quasi fermo, trattenuto in parte dalle ruote incastrate nella ghiaia. Appena il trasportatore ha cominciato a muoversi, la tensione richiesta ha superato i 5000 N.

## Perché l'errore è frequente {#perche}

L'errore nasce da un'abitudine. In piano, il peso è perpendicolare al moto e il suo lavoro è nullo: chi traina un carrello su una strada orizzontale deve vincere soltanto le resistenze, e una piccola forza basta. Questa esperienza quotidiana suggerisce che il peso conti poco per chi traina, e l'intuizione resta valida finché la strada è piana. Su una pendenza, una parte del peso diventa una forza lungo il moto, e su una rampa di 25 gradi questa parte è circa il 42 per cento del peso intero: molto più delle resistenze.

Hanna Kowalczyk, che segue i ragazzi dell'officina per la sicurezza del lavoro, aggiunge un'osservazione dal suo campo. Lo stesso errore si commette quando si spinge una carrozzina su una rampa d'accesso: una pendenza che sembra modesta, all'occhio, richiede una spinta molte volte superiore a quella in piano, e le norme sulle rampe per le carrozzine fissano pendenze massime basse proprio per questo motivo.

## Come lo si evita {#metodo}

Il metodo che avrebbe evitato la rottura è quello del capitolo sul secondo principio, applicato senza saltare passaggi.

1. Si disegna il diagramma di corpo libero, con tutte le forze che agiscono sul corpo e nessun'altra.
2. Si scelgono gli assi lungo la rampa e perpendicolari alla rampa, perché il moto avviene lungo la rampa.
3. Si scompongono le forze oblique, e sulla rampa l'unica forza obliqua è il peso.
4. Si scrive il secondo principio lungo ciascun asse e si risolve.
5. Si controlla il risultato con un caso limite: con un'inclinazione nulla, la formula deve restituire la tensione in piano, e con un'inclinazione di 90 gradi deve restituire il peso intero.

La formula ottenuta, $T = m g (\sin\theta + \mu \cos\theta)$, supera entrambi i controlli. Con $\theta = 0$ restituisce $\mu m g$, la resistenza in piano. Con $\theta = 90^\circ$ restituisce $m g$, il peso di un corpo sollevato in verticale.

Un ultimo passo è proprio della sicurezza. Il carico di rottura di un cavo è il valore al quale il cavo si spezza, e un cavo non deve mai lavorare vicino a quel valore, perché gli strappi all'avvio, l'usura e i nodi lo riducono. L'officina di {{colonia}}, dopo l'incidente, ha adottato una regola semplice: la tensione calcolata, moltiplicata per un fattore di sicurezza 2, deve restare sotto il carico di rottura. Per il recupero del trasportatore servirebbe un cavo da almeno {{tsic|0}} N.

## Esercizi {#esercizi}

::: esercizio Il conto giusto [base]
Ripeti il conto per una rampa inclinata di 10 gradi, con lo stesso trasportatore e la stessa resistenza al rotolamento. Il cavo da 5000 N avrebbe retto, applicando il fattore di sicurezza 2?
>>> soluzione
$T = 1400 \times {{g|2}} \times (\sin 10^\circ + 0{,}05 \cos 10^\circ) \approx 2858$ N. Con il fattore 2 servono circa 5716 N, più del carico di rottura: secondo la regola dell'officina, il cavo resta insufficiente anche se, senza strappi, si sarebbe probabilmente salvato.
:::

::: esercizio La pendenza limite [medio]
Qual è l'inclinazione massima della rampa per la quale un cavo da 5000 N regge il traino a velocità costante, senza fattore di sicurezza?
>>> soluzione
Si risolve $\sin\theta + 0{,}05\cos\theta = 5000/(1400 \times {{g|2}})$. Il risultato è circa {{thmax|1}} gradi.
:::

::: esercizio Il controllo a 90 gradi [base]
Perché, con $\theta = 90^\circ$, la resistenza al rotolamento scompare dalla formula?
>>> soluzione
Su una parete verticale la componente del peso perpendicolare alla parete è nulla, quindi è nulla la forza normale, e con essa la resistenza al rotolamento, che le è proporzionale.
:::
