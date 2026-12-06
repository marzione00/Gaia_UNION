---
id: m17
titolo: Le parole delle matrici e dei vincoli
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dalle unità alle scelte robuste, con la definizione di ciascun termine, un esempio tratto dai moduli e l'equivoco più frequente
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: grandezze, unità e scale; vettori e combinazioni lineari; basi e indipendenza lineare; eliminazione e matrici; determinante come fattore di area; nucleo e insieme delle soluzioni; rango; autovettori e autovalori; decomposizione ai valori singolari; componenti principali; regioni ammissibili e convessità; programmazione lineare e certificati; norme e distanze; mediana e media come scelte ottime; minimi quadrati e proiezione ortogonale; aritmetica degli intervalli e scelte robuste
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi da «Numeri, unità e coordinate» a «Una scelta che resiste all'incertezza»
---
A fine percorso Fosca Benvenuti aveva riempito un quaderno di termini, ciascuno con accanto l'unità di misura che lo accompagnava, perché questa era la sua domanda di sempre. Romilda Ferracuti l'ha aiutata a trasformarlo in trenta voci per la scuola della colonia {{colonia}}. Ogni voce dà una definizione, un esempio preso dai luoghi visitati e, quando serve, l'equivoco più comune.

## Come sono ordinate le voci {#ordine}

Le voci seguono l'ordine del percorso. Il primo gruppo riguarda le grandezze e i vettori, il secondo i sistemi e le trasformazioni, il terzo le direzioni che una trasformazione privilegia e gli strati di un'immagine. Il quarto gruppo raccoglie le parole dei vincoli e degli ottimi, il quinto quelle degli errori e dell'incertezza. In ogni gruppo si va dalle idee più generali alle più tecniche.

## Grandezze e vettori {#vettori}

**Grandezza.** Un numero accompagnato da un'unità, come 2 L o 50 g/L. Cambiando unità cambia il numero, mentre la grandezza resta la stessa. Prima di sommare due termini si controlla che abbiano la stessa unità.

**Scala.** La scelta dell'unità con cui si esprime una coordinata. Una distanza euclidea fra grandezze di tipo diverso dipende dalle scale: la stazione più vicina all'avamposto Vali cambiava passando dai pascal ai bar.

**Vettore.** Una colonna di numeri che descrive insieme più grandezze, come il contenuto di azoto, fosforo e potassio di un flacone. Si sommano coordinata per coordinata e si moltiplicano per un numero.

**Combinazione lineare.** Una somma di vettori moltiplicati ciascuno per un numero. Versare litri di tre flaconi forma una combinazione lineare dei loro vettori; un sistema lineare chiede quali coefficienti producano il termine noto.

**Indipendenza lineare.** La proprietà di una famiglia di vettori per cui l'unica combinazione che dà il vettore nullo ha tutti i coefficienti nulli. Due vettori del piano sono indipendenti quando non sono paralleli, cioè quando il loro determinante è diverso da zero.

**Base.** Una famiglia indipendente le cui combinazioni raggiungono tutti i vettori dello spazio. Ogni vettore ha allora una sola espressione nella base. Un reticolo cristallino ammette basi diverse, legate da matrici intere con determinante più o meno 1.

## Sistemi e trasformazioni {#sistemi}

**Matrice.** Una tabella rettangolare di numeri. Le sue colonne indicano dove la trasformazione manda i vettori di base, come le risposte della camera della stazione Marlo alle due lampade pure.

**Eliminazione.** Il procedimento che sottrae multipli di un'equazione dalle altre fino a lasciare una sola incognita, e poi risale. Ogni passaggio è reversibile, quindi l'insieme delle soluzioni resta lo stesso.

**Determinante.** Per una matrice con righe $(a,b)$ e $(c,d)$, il numero $ad-bc$. Il suo valore assoluto è il fattore con cui la trasformazione moltiplica le aree. Quando è vicino a zero, invertire la matrice amplifica gli errori.

**Trasformazione lineare.** Una regola che manda la somma di due vettori nella somma delle immagini e un multiplo nel multiplo dell'immagine, come l'ombra di un bastone sul suolo. È descritta da una matrice.

**Nucleo.** L'insieme dei vettori che la trasformazione manda nel vettore nullo, come i bastoni paralleli ai raggi o la ricetta «meno un litro di A e di C, più uno di D». Tutte le soluzioni di un sistema sono una soluzione particolare più un elemento del nucleo.

**Rango.** Il numero massimo di colonne indipendenti di una matrice. Con $n$ incognite e rango $r$, l'insieme delle soluzioni, quando esiste, ha $n-r$ direzioni libere.

## Direzioni e strati {#direzioni}

**Autovettore.** Un vettore non nullo che la trasformazione manda in un suo multiplo. Nella base degli autovettori una trasformazione agisce separatamente su ciascuna direzione. L'equivoco è dimenticare l'esclusione del vettore nullo.

**Autovalore.** Il fattore $\lambda$ per cui $Av=\lambda v$. Nella media ripetuta delle letture l'autovalore 1 spiegava il limite, quello uguale a $-\tfrac12$ l'oscillazione che si smorzava.

**Matrice simmetrica.** Una matrice uguale alla sua trasposta. I suoi autovettori relativi ad autovalori diversi sono perpendicolari, e la matrice $X^{T}X$ di una nuvola di dati è sempre simmetrica.

**Valori singolari.** I numeri positivi $\sigma_1\ge\sigma_2\ge\dots$ che misurano l'importanza degli strati di rango 1 in cui si decompone una matrice. Sono sempre positivi: un segno negativo si sposta in uno dei profili.

**Approssimazione di rango $k$.** La somma dei primi $k$ strati della decomposizione ai valori singolari. È la migliore matrice di rango $k$ nella norma di Frobenius, con errore uguale alla radice della somma dei quadrati dei valori singolari scartati.

**Componenti principali.** Le direzioni di massima dispersione di una nuvola di dati centrata, date dagli autovettori di $X^{T}X$. Dipendono dalle unità: la scia del relitto Caora puntava verso nord se una coordinata era scritta in decimetri.

## Vincoli e ottimi {#vincoli}

**Semipiano.** L'insieme dei punti che soddisfano una disuguaglianza lineare, come $2x+y\le10$. È la parte del piano da un lato di una retta, retta compresa.

**Regione ammissibile.** L'intersezione dei semipiani definiti dai vincoli: l'insieme delle scelte possibili. Nelle serre di Ismo era un poligono con cinque vertici.

**Convessità.** La proprietà di un insieme che contiene il segmento fra due suoi punti qualsiasi. Ogni semipiano è convesso, e lo è ogni intersezione di insiemi convessi; un costo fisso, invece, può rompere la convessità delle scelte convenienti.

**Vertice ottimo.** Il vertice della regione ammissibile in cui un obiettivo lineare raggiunge il massimo o il minimo. Le rette di livello dell'obiettivo toccano la regione per l'ultima volta in un vertice.

**Certificato.** Una combinazione dei vincoli con moltiplicatori non negativi che dà un limite all'obiettivo valido per ogni scelta ammessa. Quando il limite coincide con il valore di una scelta, ne dimostra l'ottimalità; si controlla con poche moltiplicazioni.

**Prezzo marginale.** Il moltiplicatore di un vincolo nel certificato migliore: dice di quanto cambierebbe l'ottimo se la risorsa aumentasse di un'unità. Nella miniera Marora un metro cubo d'acqua in più costava 2,4 unità.

## Errori e incertezza {#errori}

**Norma.** Una misura della lunghezza di un vettore, positiva, proporzionale e con la disuguaglianza triangolare. La norma euclidea, quella della somma dei valori assoluti e quella del massimo rispondono a movimenti diversi.

**Mediana.** Il valore centrale dei dati ordinati, oppure ogni punto fra i due centrali se i dati sono in numero pari. Rende minima la somma delle distanze e resiste ai dati anomali.

**Minimi quadrati.** Il criterio che sceglie i parametri di un modello rendendo minima la somma dei quadrati degli scarti. La previsione migliore è la proiezione perpendicolare delle misure sull'insieme delle previsioni del modello.

**Residuo.** Il vettore degli scarti fra misure e previsioni. Nei minimi quadrati è perpendicolare alle colonne del modello; un andamento sistematico dei suoi segni indica un modello sbagliato.

**Intervallo di incertezza.** Un intervallo che contiene sicuramente il valore vero di una misura, senza attribuire probabilità ai suoi punti. Somme e prodotti si calcolano dagli estremi; una grandezza ripetuta allarga il risultato.

**Scelta robusta.** Una decisione che rispetta i vincoli per ogni valore ammesso dei dati incerti, cioè nel caso peggiore. Il piano protetto della stazione Dulo costava un punto su 24 rispetto a quello nominale.

## Per verificare le voci {#verifica}

::: esercizio Due voci a confronto [base]
Spiega con un esempio la differenza fra un certificato e un vertice ottimo.
>>> soluzione
Nelle serre di Ismo il vertice ottimo era $(1{,}5;5{,}5)$, con valore 26,5: è la scelta. Il certificato, 2,5 volte il vincolo della superficie più 0,5 volte quello del lavoro, dimostra che nessuna scelta supera 26,5: è la prova.
:::

::: esercizio Quale voce spiega [base]
Un sistema con determinante 0,01 dà soluzioni che cambiano molto per piccoli errori nei dati. Quali voci del glossario spiegano il fenomeno?
>>> soluzione
«Determinante», che misura il fattore di area e diventa piccolo per colonne quasi parallele, e «Indipendenza lineare», perché le colonne sono quasi dipendenti.
:::
