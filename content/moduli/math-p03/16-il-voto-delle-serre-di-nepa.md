---
id: m16
titolo: Il voto delle Domus vitreae Nepa
sottotitolo: Una decisione comune presa con il voto segreto; ogni scheda divisa in tre parti casuali modulo 11, tre scrutatori che sommano senza poter leggere nessun voto, il totale ricostruito dai tre resti, e ciò che il metodo garantisce e ciò che lascia alla fiducia fra le persone
tipo: societa
livello: base
minuti: 35
luogo: sito:serre
concetti: operazioni modulo n; condivisione di un segreto; congruenze e classi di resti; teorema cinese del resto
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Calcolare senza conservare tutti gli interi», «Un segreto recuperabile da tre persone» e «Perdite note, alterazioni e ipotesi della garanzia»; il metodo di divisione additiva dei voti e la votazione sono di fantasia
---
## Una decisione da prendere {#decisione}

Nelle Domus vitreae Nepa nove coltivatori producono cibo per la colonia {{colonia}}, sotto lampade a luce rossa e blu che integrano la luce debole della stella. Poco lontano sorgono le Domus vitreae Isto, abbandonate quindici anni fa dopo che un fungo parassita aveva distrutto tre raccolti di fila. Il consiglio della colonia propone di riaprirle con varietà più resistenti, ma la decisione spetta ai coltivatori, che dovrebbero dividersi fra due serre. Si vota: «sì» per riaprire, «no» per aspettare.

I coltivatori vogliono un voto segreto. In una colonia piccola tutti si conoscono, e una scheda riconoscibile, o uno scrutatore che vede i voti, potrebbe pesare sulle scelte e sui rapporti di lavoro per anni. Smeralda Ricciotti propone alla classe di progettare un metodo in cui nessuno, nemmeno chi conta i voti, possa leggere il voto di un altro.

## Una scheda in tre pezzi {#pezzi}

Il metodo usa tre scrutatori, A, B e C, scelti in modo che sia difficile metterli d'accordo: Gaudenzio Spadavecchia, Remigio Castagnoli e Ottavina Bartolozzi. Ogni voto è un numero: 1 per «sì», 0 per «no». Ciascun coltivatore sceglie a caso due numeri fra 0 e 10, li consegna in busta chiusa ad A e a B, e consegna a C un terzo numero calcolato in modo che la somma dei tre, modulo 11, sia il suo voto.

Il primo coltivatore vota «sì». Estrae i numeri 5 e 2, e a C consegna 5, perché $5+2+5=12\equiv1 \pmod{11}$. Il secondo vota «no»: estrae 6 e 10, e a C consegna 6, perché $6+10+6=22\equiv0$. Dalila Giacomazzi osserva che, guardando le buste, i due coltivatori hanno consegnato numeri dall'aspetto simile, e niente distingue un sì da un no.

## Tre somme e un totale {#somme}

Ogni scrutatore somma i numeri ricevuti dai nove coltivatori e annuncia soltanto il resto della somma diviso 11. Nel voto della classe, A ha ricevuto numeri che sommano a 34, B a 38 e C a 44; gli scrutatori annunciano quindi 1, 5 e 0. Il totale dei voti favorevoli è
$$1+5+0=6 \pmod{11}.$$
Poiché i coltivatori sono nove, il numero dei «sì» è compreso fra 0 e 9, e il resto modulo 11 lo individua senza ambiguità: sei voti favorevoli e tre contrari. Le Domus vitreae Isto saranno riaperte.

Smeralda spiega perché il conto funziona. Ogni voto è la somma dei suoi tre pezzi modulo 11, e la somma rispetta le congruenze: la somma di tutti i pezzi, raggruppati per scrutatore o per coltivatore, dà lo stesso resto. Gli scrutatori sommano senza sapere che cosa stanno sommando, e il risultato è la somma dei voti.

## Che cosa vede uno scrutatore {#segreto}

Dalila chiede che cosa sappia Gaudenzio, lo scrutatore A, dopo aver aperto le sue buste. Ha nove numeri scelti a caso, ugualmente probabili fra 0 e 10, che sarebbero stati gli stessi con qualunque voto: non sa nulla. Ottavina, che fa da scrutatore C, riceve numeri calcolati a partire dal voto, ma ciascuno di essi contiene il numero di B, scelto a caso, e si distribuisce anch'esso uniformemente fra 0 e 10. Anche lei non impara nulla.

E se due scrutatori si accordassero? A e B insieme vedono i due numeri casuali di ogni coltivatore, indipendenti dal voto. A e C vedono il primo numero e il terzo, che dipende dal voto e dal numero di B, ignoto ad entrambi: per ogni voto possibile c'è esattamente un numero di B che spiega ciò che vedono. Due scrutatori, anche d'accordo, restano all'oscuro. Soltanto tutti e tre insieme potrebbero ricomporre una scheda. È la stessa idea della condivisione di un segreto vista per la Stazione Rava, nella forma più semplice: un polinomio di grado zero diviso in pezzi che si sommano.

## Se uno scrutatore manca {#assente}

Remigio fa notare un punto debole: se uno dei tre scrutatori si ammala o perde le buste, il conto è impossibile, perché servono tutti e tre i resti. Dalila propone di usare la condivisione con un polinomio vista per la Stazione Rava: ogni coltivatore sceglie un polinomio di primo grado con termine noto uguale al proprio voto e consegna a ciascuno scrutatore il valore in un'ascissa diversa. Le somme degli scrutatori sono allora i valori, nelle stesse ascisse, della somma dei polinomi, e due scrutatori qualunque bastano a ricostruire il totale per interpolazione. Smeralda indica il prezzo: due scrutatori d'accordo potrebbero, nello stesso modo, ricostruire anche i singoli voti. Proteggersi da un'assenza e proteggersi da un accordo sono esigenze opposte, e la soglia decide il compromesso.

## Ciò che il metodo lascia alla fiducia {#fiducia}

Gaudenzio solleva un problema. Un coltivatore disonesto potrebbe consegnare pezzi che sommano a 5 invece che a 0 o a 1, e il suo voto conterebbe cinque volte. Nessuno scrutatore potrebbe accorgersene, perché nessuno vede i voti. Smeralda conferma: il metodo protegge il segreto e lascia aperta la correttezza dei singoli voti. Esistono costruzioni matematiche che permettono a un elettore di dimostrare che il suo voto vale 0 o 1 senza rivelare quale dei due, ma sono molto più complesse. Nella votazione delle serre la classe sceglie una soluzione semplice: se il totale supera il numero dei votanti, si ripete il voto con le schede di carta.

Ottavina aggiunge che il segreto dipende anche dai comportamenti. Se un coltivatore mostrasse a qualcuno i propri numeri, potrebbe essere costretto a votare in un certo modo e a provarlo. Le urne tradizionali proteggono da questo rischio perché nessuno può provare come ha votato. La matematica sposta la fiducia dalle persone che contano a quelle che custodiscono i pezzi, e la riduce senza eliminarla del tutto.

Dalila riassume il dibattito della classe. Il metodo garantisce che nessun gruppo di due scrutatori conosca un voto; che il totale sia esatto, se tutti seguono le regole; e che il conto si faccia con una somma per ciascuno. Lascia alle persone la scelta di scrutatori indipendenti, il controllo dei voti anomali e il rispetto del segreto da parte di chi vota.

## Che cosa resta {#bilancio}

Un voto si può dividere in tre pezzi casuali la cui somma, modulo un numero più grande del numero dei votanti, è il voto stesso. Ogni scrutatore somma i pezzi ricevuti e annuncia il resto; la somma dei tre resti dà il totale, perché la somma rispetta le congruenze. Uno o due scrutatori vedono soltanto numeri uniformemente distribuiti e indipendenti dai voti. Il metodo protegge il segreto, mentre la correttezza dei singoli voti e l'indipendenza degli scrutatori richiedono altri controlli e la fiducia fra le persone.

## Domande di controllo {#controllo}

::: esercizio Il terzo pezzo [base]
Un coltivatore vota «sì» ed estrae i numeri 8 e 1. Quale numero consegna a C?
>>> soluzione
Serve $8+1+x\equiv1 \pmod{11}$, cioè $x\equiv-8\equiv3$. Consegna 3: $8+1+3=12\equiv1$.
:::

::: esercizio Perché modulo 11 [base]
Che cosa succederebbe se si lavorasse modulo 5 con nove votanti?
>>> soluzione
Il numero dei «sì» va da 0 a 9, e modulo 5 i valori 1 e 6, per esempio, darebbero lo stesso resto: il totale sarebbe ambiguo. Il modulo deve superare il numero dei votanti.
:::

::: esercizio Un voto gonfiato [medio]
Nella votazione della classe un coltivatore consegna pezzi che sommano a 5 al posto del suo «no». Che cosa annunciano in totale gli scrutatori, e come si accorge la classe dell'anomalia?
>>> soluzione
Il totale diventa $6+5=11\equiv0 \pmod{11}$: sembrerebbe che nessuno abbia votato «sì», e il controllo sul totale resterebbe muto, perché 0 è un risultato possibile. Con pezzi che sommano a 4 il totale sarebbe 10, più dei nove votanti, e l'anomalia sarebbe evidente. Il controllo sul totale rivela alcuni imbrogli e ne lascia passare altri.
:::
