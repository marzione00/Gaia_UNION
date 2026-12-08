---
id: m08
titolo: Sei errori nel registro di Ismar
sottotitolo: Nel quaderno di un avamposto abbandonato dopo una mareggiata, sei errori di probabilità e statistica: la tempesta che «tocca» dopo giorni calmi, la condizionata rovesciata, gli eventi incompatibili moltiplicati, l'ordine contato due volte, le somme di due dadi credute equiprobabili e la media presa per il valore tipico
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: indipendenza; probabilità condizionata; unione e complemento; combinazioni; probabilità classica; media, mediana e moda
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Ordine e ripetizione», «Modelli di probabilità», «Condizionamento e indipendenza», «Probabilità teorica e frequenza osservata» e «Scegliere una conclusione proporzionata ai dati»
---
## L'avamposto e la mareggiata {#mareggiata}

L'Excubitorium Ismar fu abbandonato ventiquattro anni fa, dopo che una mareggiata aveva allagato i piani bassi; la salsedine corrose gli impianti, e gli strumenti rimasti sono coperti di polvere. Fiorenza Malatesta, la ricercatrice dell'Excubitorium Riva, ha recuperato al piano alto il quaderno dei ricercatori, che studiavano le mareggiate e la frequenza delle tempeste sulla costa di {{colonia}}, e lo ha affidato ad Annunziata Varchi.

Le pagine sono scritte con cura, eppure vi si nascondono sei errori. Annunziata chiede alla classe di trovarli, spiegarli e indicare per ciascuno il controllo che li avrebbe rivelati. Ippolito Gualandi prende appunti.

## Primo errore: la tempesta che tocca {#giocatore}

Una pagina annota che in quella stagione una tempesta arrivava in media un giorno su cinque, e che dopo otto giorni calmi di fila la probabilità di una tempesta il giorno successivo «deve essere molto alta, perché la media va recuperata». Se i giorni fossero indipendenti, la probabilità resterebbe un quinto, qualunque sia la storia dei giorni precedenti: le prove indipendenti non hanno memoria, e la legge dei grandi numeri riguarda la frequenza su molti giorni, senza alcuna compensazione obbligata. Se invece i giorni non fossero indipendenti, servirebbero le probabilità condizionate ricavate dal registro, e niente garantisce che dopo una serie calma una tempesta diventi più probabile. Il controllo è chiedersi se il modello attribuisce una memoria alle prove.

## Secondo errore: la condizionata rovesciata {#rovesciata}

Il quaderno riporta che il 90% delle grandi mareggiate era stato preceduto da un calo rapido della pressione, e ne conclude che, quando la pressione cala rapidamente, la probabilità di una grande mareggiata è del 90%. Le due affermazioni sono probabilità condizionate in versi opposti: la prima è la probabilità del calo, sapendo che c'è stata una mareggiata; la seconda quella della mareggiata, sapendo che c'è stato un calo. Nel registro dello stesso quaderno i cali rapidi di pressione sono 40, le grandi mareggiate 10, e 9 mareggiate seguono un calo: la probabilità di una mareggiata dopo un calo è $9/40$, circa il 22%. Il controllo è scrivere i due eventi e chiedersi quale gruppo di riferimento sta al denominatore.

## Terzo errore: eventi incompatibili moltiplicati {#incompatibili}

Per calcolare la probabilità che una tempesta arrivi «di giorno oppure di notte», l'autore moltiplica le due probabilità, 0,6 e 0,4, e ottiene 0,24. Per l'unione di due eventi incompatibili le probabilità si sommano, e il risultato è 1, come deve essere, perché una tempesta arriva o di giorno o di notte. Il prodotto vale per l'intersezione di eventi indipendenti, e due eventi incompatibili con probabilità positiva risultano sempre dipendenti, perché la loro intersezione ha probabilità zero mentre il prodotto delle due probabilità è positivo. Il controllo è il buon senso sul risultato: un evento che comprende tutti i casi possibili ha probabilità 1.

## Quarto errore: l'ordine contato due volte {#ordine}

Per formare una squadra di tre persone fra nove ricercatori, il quaderno conta $9\cdot8\cdot7=504$ squadre. Il prodotto conta le terne ordinate: ogni squadra compare $3!=6$ volte, una per ogni ordine in cui si possono elencare i suoi membri. Le squadre sono $504/6=84=\binom93$. Il controllo è un elenco ridotto: con tre ricercatori, Aldo, Benno e Carla, la formula del quaderno darebbe $3\cdot2\cdot1=6$ squadre di tre persone, mentre la squadra possibile è una sola.

## Quinto errore: somme credute equiprobabili {#dadi}

Per un gioco della sera, l'autore calcola la probabilità che due dadi diano somma 12: le somme possibili vanno da 2 a 12, sono undici, e la probabilità sarebbe $1/11$. Le undici somme non sono equiprobabili. I risultati equiprobabili sono le 36 coppie ordinate, e la somma 12 nasce dalla sola coppia $(6,6)$: probabilità $1/36$. Il controllo è disegnare la tabella delle 36 coppie e contare le caselle di ciascuna somma: il 7 ne occupa sei, il 2 e il 12 una sola.

## Sesto errore: la media come valore tipico {#media}

L'ultima pagina riassume l'altezza delle mareggiate di dieci anni: dieci valori annuali massimi, 1,2, 1,1, 1,3, 1,0, 1,2, 1,4, 1,1, 1,3, 1,2 e 4,8 metri, l'ultimo nell'anno della grande mareggiata che fece abbandonare l'avamposto. L'autore scrive che «la mareggiata tipica raggiunge 1,6 metri», la media. Nove anni su dieci il massimo è rimasto fra 1,0 e 1,4 metri, e nessun anno si è avvicinato a 1,6: la media è stata trascinata in alto dal valore eccezionale. La mediana, 1,2 metri, descrive meglio l'anno tipico, e il valore di 4,8 metri va riportato a parte, come evento raro. Il controllo è confrontare media e mediana: quando differiscono molto, la distribuzione è asimmetrica, e un solo numero non basta.

## Da dove vengono gli errori {#origine}

Annunziata raggruppa gli errori in tre famiglie. Il primo e il secondo riguardano il condizionamento: attribuire memoria a prove indipendenti, scambiare i due versi di una condizionata. Il terzo e il quinto riguardano il modello: usare la regola sbagliata per combinare eventi, credere equiprobabili risultati che non lo sono. Il quarto e il sesto riguardano il conteggio e il riassunto dei dati: contare l'ordine dove non conta, ridurre una distribuzione asimmetrica alla sua media. In tutti i casi il controllo è lo stesso: scrivere il modello, provare un caso piccolo, chiedersi se il risultato ha senso.

## Che cosa resta {#bilancio}

Le prove indipendenti non hanno memoria. Una probabilità condizionata e la sua inversa hanno denominatori diversi, e possono essere molto lontane. Le probabilità di eventi incompatibili si sommano, quelle di eventi indipendenti si moltiplicano per l'intersezione. Nei conteggi di gruppi l'ordine va diviso via. La formula dei casi favorevoli sui possibili richiede casi equiprobabili. In una distribuzione asimmetrica la media si allontana dal valore tipico, e la mediana lo descrive meglio. Fiorenza riporta il quaderno all'archivio della colonia, con le correzioni della classe allegate.

## Domande di controllo {#controllo}

::: esercizio Una condizionata dal registro [base]
Con i dati del secondo errore, qual è la probabilità di un calo rapido di pressione prima di una mareggiata? E la probabilità di una mareggiata senza calo, fra tutte le mareggiate?
>>> soluzione
$P(\text{calo}\mid\text{mareggiata})=9/10=90\%$. Mareggiate senza calo: $1/10=10\%$.
:::

::: esercizio Squadre di quattro [base]
Quante squadre di quattro persone si possono formare fra nove ricercatori?
>>> soluzione
$\binom94=\dfrac{9\cdot8\cdot7\cdot6}{4!}=\dfrac{3024}{24}=126$.
:::

::: esercizio Media e mediana [base]
Calcola media e mediana dei dieci massimi annuali del sesto errore, senza il valore di 4,8 metri.
>>> soluzione
I nove valori sommano a 10,8: media 1,2 metri. Ordinati, il quinto valore è 1,2: anche la mediana è 1,2 metri.
:::
