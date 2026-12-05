---
id: m16
titolo: Quanti visitatori per i penitenti
sottotitolo: Le lame di neve dei Penitenti di Veller sono fragili e attirano visitatori e ricercatori; la colonia scrive le regole di accesso come disequazioni, scopre che ogni soglia ha un costo per chi resta escluso e che la scelta dei numeri è una decisione condivisa
tipo: societa
livello: base
minuti: 25
luogo: raro:penitenti
concetti: sistemi di disequazioni; quantità discrete e soluzioni intere; regioni del piano e vincoli lineari; disequazioni lineari; intervalli, intersezione e unione
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Vincoli geometrici e quantità discrete» e «Ripasso e collegamenti»
---
## Le lame di neve {#lame}

I Penitenti di Veller sono lame di neve e ghiaccio alte fino a 4,5 metri, disposte in file da est a ovest e inclinate verso la stella di mezzogiorno, alta 68 gradi sull'orizzonte verso nord. Si formano dove l'aria è fredda e secca, qui in media {{Tc|0}} gradi: il ghiaccio passa direttamente a vapore, e nelle cavità fra le lame la luce riflessa si concentra e scava più in fretta che sulle creste. Sulla Terra i penitenti crescono sulle Ande sopra i 4000 metri; le immagini della sonda New Horizons fanno pensare a lame simili, alte centinaia di metri, su Plutone.

A {{colonia}} i penitenti sono la meta preferita delle uscite, e il luogo di studio dei glaciologi. Ma ogni visita lascia tracce: le tute scaldano l'aria, i passi rompono le lame più sottili, i rover sollevano polvere scura che assorbe luce e accelera la sublimazione. Il consiglio della colonia ha chiesto alla scuola di aiutare a scrivere un regolamento, e Sveva Chiaramonti ne fa una lezione con Galeazzo Malaspina e la classe.

## Le prime soglie {#soglie}

Vanni Brancaleoni, il glaciologo, ha stimato che i penitenti sopportano al più 30 visitatori al giorno senza danni misurabili, se ciascuno resta a una distanza di almeno 2 metri dalle lame e se nessun gruppo supera le 6 persone. Galeazzo traduce le tre condizioni. Con $v$ il numero di visitatori in un giorno, $d$ la distanza dalle lame in metri e $g$ il numero di persone in un gruppo:
$$v\le30,\qquad d\ge2,\qquad g\le6.$$
Sono disequazioni semplici, ma subito ne nasce una quarta. Se i gruppi sono di 6 persone e ogni giorno ne partono $n$, deve valere $6n\le30$, cioè $n\le5$. Le grandezze sono intere: non esiste un sesto di gruppo, e la soluzione è $n\in\{0,1,2,3,4,5\}$.

## Chi entra {#chi}

La discussione si accende quando si tratta di dividere i 30 posti. I glaciologi chiedono almeno 10 posti al giorno per le misure; i coloni chiedono che almeno 12 posti restino aperti a tutti, perché i penitenti sono un bene comune. Con $r$ i posti per la ricerca e $p$ quelli per il pubblico, il regolamento deve rispettare il sistema
$$r+p\le30,\qquad r\ge10,\qquad p\ge12.$$
Galeazzo disegna la regione sul piano, con $r$ in ascissa e $p$ in ordinata: un triangolo con i vertici in $(10,12)$, $(18,12)$ e $(10,20)$. Ogni punto a coordinate intere del triangolo è una divisione ammessa. I vincoli lasciano 8 posti da assegnare oltre i minimi, e il sistema da solo non dice a chi.

Sveva chiede alla classe quali criteri si potrebbero usare. Una proposta divide gli 8 posti a metà: 14 alla ricerca e 16 al pubblico. Un'altra li assegna tutti al pubblico nei giorni festivi e tutti alla ricerca negli altri. Una terza lascia che i posti non prenotati entro la sera precedente passino all'altro gruppo. Tutte rispettano il sistema; ciascuna esprime un'idea diversa di equilibrio.

Galeazzo calcola anche quante divisioni intere ammette il sistema dei giorni normali. Per $r=10$, $p$ va da 12 a 20, nove possibilità; per $r=11$, otto; e così via fino a $r=18$, dove resta soltanto $p=12$. In tutto $9+8+\dots+1=45$ divisioni. Il consiglio ne sceglierà una sola, e il numero mostra quanto spazio lasciano i vincoli alla discussione.

## Il costo di una soglia {#costo}

Galeazzo osserva un effetto che lo colpisce. Con il limite di 30, il trentesimo visitatore entra e il trentunesimo resta fuori, anche se la differenza fra 30 e 31 visite è, per le lame, impercettibile. Ogni soglia netta crea un confine fra chi sta dentro e chi sta fuori, e chi resta appena fuori sente l'esclusione come arbitraria. Vanni risponde che la soglia afferma una cosa più modesta: oltre un certo numero di visite il danno cresce, e da qualche parte bisogna fissare il limite, anche se fra 30 e 31 la differenza per le lame è minima.

La classe discute alternative alla soglia netta. Una è un limite più basso nei giorni caldi, quando la sublimazione è più rapida: una soglia che dipende da un parametro, come nelle disequazioni discusse a lezione. Un'altra è un sorteggio fra le richieste in eccesso, che lascia l'esclusione e la rende uguale per tutti. Una terza è un contributo in ore di lavoro per la manutenzione delle piste, che fa pagare l'accesso a chi lo usa di più.

## Proprietà di un buon regolamento {#proprieta}

Sveva chiede alla classe di elencare le proprietà che un regolamento di accesso dovrebbe avere, indipendentemente dai numeri. La prima è la coerenza: le condizioni devono poter valere insieme, almeno nei giorni normali, e il sistema non deve essere impossibile. La seconda è la monotonia: se il limite totale cresce, nessun gruppo deve ricevere meno posti di prima. La terza è la trasparenza: chi resta escluso deve poter controllare perché, e le soglie scritte come disequazioni rendono il controllo immediato. La quarta è la revisione: i numeri vengono da stime, e il regolamento deve prevedere quando e come cambiarli, per esempio dopo un anno di misure sui penitenti. Galeazzo osserva che le prime due proprietà si verificano con la matematica, le ultime due no: riguardano il modo in cui una comunità prende e rivede le sue decisioni.

## La decisione {#decisione}

Il consiglio approva un regolamento con un limite di 30 visitatori nei giorni normali e di 20 nei giorni in cui la stazione meteorologica prevede una sublimazione rapida; almeno 10 posti per la ricerca e almeno 12 per il pubblico nei giorni normali, con i posti liberi assegnati la sera prima a chi li chiede. Nei giorni di limite ridotto, il sistema $r+p\le20$, $r\ge10$, $p\ge12$ è impossibile, perché $10+12=22$ supera 20; il consiglio allora riduce i minimi a 8 e 10. Galeazzo nota che il sistema impossibile ha costretto a una nuova decisione: i numeri hanno mostrato che due richieste ragionevoli non potevano essere soddisfatte insieme.

Mirella, che ha partecipato alla discussione per conto delle serre, propone di pubblicare ogni mese il numero di visite effettive accanto al limite, in modo che chiunque possa controllare che la disequazione sia stata rispettata. Il consiglio accoglie la proposta.

## Che cosa resta {#bilancio}

Un regolamento è un sistema di disequazioni, e spesso con grandezze intere. La matematica mostra quali divisioni sono ammesse, quante, e quando le richieste sono incompatibili. La scelta all'interno della regione ammessa, e la scelta delle soglie stesse, restano decisioni della comunità, che pesano la protezione dei penitenti, il lavoro dei ricercatori e il diritto di tutti a vedere le lame di neve.

## Domande di controllo {#controllo}

::: esercizio Gruppi più piccoli [base]
Se i gruppi non potessero superare le 4 persone, quanti gruppi al giorno si potrebbero accogliere con un limite di 30 visitatori?
>>> soluzione
Serve $4n\le30$, cioè $n\le7{,}5$. Con gruppi interi, al più 7 gruppi, per 28 visitatori. Due posti resterebbero liberi, a meno di formare un gruppo più piccolo.
:::

::: esercizio Una divisione ammessa? [base]
Le divisioni $(r,p)=(12,15)$, $(9,20)$ e $(15,16)$ rispettano il sistema dei giorni normali?
>>> soluzione
$(12,15)$: $27\le30$, $12\ge10$, $15\ge12$: ammessa. $(9,20)$: viola $r\ge10$. $(15,16)$: $31>30$, viola il limite totale. Soltanto la prima è ammessa.
:::

::: esercizio Un sistema impossibile [base]
Perché il sistema $r+p\le20$, $r\ge10$, $p\ge12$ è impossibile? Proponi due modifiche dei minimi che lo rendano possibile.
>>> soluzione
Dalle ultime due condizioni segue $r+p\ge22$, incompatibile con $r+p\le20$. Bastano minimi con somma al più 20, per esempio 8 e 12, oppure 10 e 10.
:::
