---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dai codici della sala radio alle tempeste di un anno intero, con i minatori dei fondali, le cupole delle stromatoliti, un test sulle piantine delle serre, i dadi del cavaliere e il consumo d'acqua delle famiglie
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: principio del prodotto; disposizioni; permutazioni con ripetizione; combinazioni; binomio e triangolo di Tartaglia; probabilità classica; unione e complemento; probabilità condizionata; indipendenza; formula di Bayes; distribuzione binomiale; distribuzioni di frequenza e istogrammi; media, mediana e moda; varianza e deviazione standard; conclusioni proporzionate ai dati
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Ripasso e collegamenti» e «Quesiti a scelta multipla»; problemi originali scritti per questo pianeta
c-nd: year*24/dayH
c-ns: year*24/dayH*0.2
c-sd: sqrt(year*24/dayH*0.16)
---
## I dati {#dati}

I problemi sono ambientati a {{colonia}} e nei dintorni. Un giorno del pianeta dura {{dayH|2}} ore, un anno {{year|0}} giorni terrestri. Nella Miniera Tense lavorano undici persone, che estraggono minerale dai fondali costieri. Lungo la riva le Stromatoliti di Fenza formano quaranta cupole stratificate, alte fino a 1,7 m. La sala radio registra i messaggi del giorno e della notte, e le serre della colonia controllano le piantine prima di trapiantarle. I dati mancanti sono indicati nei testi.

## Come verificare un risultato {#verifica}

In un problema di conteggio conviene chiedersi subito se l'ordine conta e se le ripetizioni sono ammesse, e provare la formula su un caso abbastanza piccolo da elencarlo a mano. Una probabilità deve stare fra 0 e 1, e le probabilità di casi che si escludono a vicenda e coprono tutte le possibilità devono sommare a 1. Per una probabilità condizionata si scrive esplicitamente quale gruppo sta al denominatore. Una media va confrontata con i dati: deve cadere fra il valore minimo e il massimo, e una deviazione standard più grande dell'intervallo dei dati segnala un errore di calcolo.

## Livello base {#base}

::: esercizio Codici di quattro lettere [base]
La sala radio usa codici di quattro lettere scelte fra 26. Quanti codici si possono formare con le ripetizioni ammesse? E con quattro lettere tutte diverse?
>>> soluzione
Con le ripetizioni $26^4=456\,976$. Con lettere diverse $26\cdot25\cdot24\cdot23=358\,800$.
:::

::: esercizio Gli anagrammi di LAGUNA [base]
Quanti anagrammi, anche privi di senso, ha la parola LAGUNA?
>>> soluzione
Sei lettere con la A ripetuta due volte: $6!/2!=720/2=360$.
:::

::: esercizio Due dadi [base]
Si lanciano due dadi. Qual è la probabilità che la somma sia almeno 10?
>>> soluzione
Delle 36 coppie equiprobabili, tre danno 10, due danno 11 e una dà 12: probabilità $6/36=1/6$.
:::

::: esercizio Cinque cupole [base]
Cinque cupole delle stromatoliti sono alte 1,2, 0,8, 1,7, 0,9 e 1,4 m. Calcola la media e la mediana delle altezze.
>>> soluzione
Somma 6,0 m, media 1,2 m. In ordine 0,8, 0,9, 1,2, 1,4, 1,7: la mediana è 1,2 m.
:::

::: esercizio Tre stazioni d'allarme [base]
Tre stazioni d'allarme indipendenti segnalano una tempesta in arrivo ciascuna con probabilità 0,85. Qual è la probabilità che almeno una la segnali?
>>> soluzione
Per complemento: $1-0{,}15^3=1-0{,}003375\approx0{,}9966$.
:::

## Livello medio {#medio}

::: esercizio Un turno con il caposquadra [medio]
Fra gli undici minatori della Miniera Tense si forma un turno di quattro persone, una delle quali fa da caposquadra. In quanti modi? Verifica il risultato contando in due modi diversi.
>>> soluzione
Scegliendo prima il caposquadra e poi i tre compagni: $11\cdot\binom{10}3=11\cdot120=1320$. Scegliendo prima il gruppo e poi il caposquadra al suo interno: $\binom{11}4\cdot4=330\cdot4=1320$.
:::

::: esercizio Granelli grossi [medio]
In una duna un granello supera 0,3 mm con probabilità 0,2, indipendentemente dagli altri. Su sei granelli presi a caso, qual è la probabilità che esattamente due superino 0,3 mm? E che almeno uno li superi?
>>> soluzione
$\binom62\,0{,}2^2\,0{,}8^4=15\cdot0{,}04\cdot0{,}4096\approx0{,}246$. Almeno uno: $1-0{,}8^6\approx1-0{,}262=0{,}738$.
:::

::: esercizio Messaggi sbagliati [medio]
In una settimana la sala radio ha ricevuto 200 messaggi, 120 di giorno e 80 di notte; 6 messaggi del giorno e 10 della notte contenevano errori. Calcola la probabilità che un messaggio della notte contenga errori e quella che un messaggio con errori sia arrivato di notte.
>>> soluzione
$P(\text{errore}\mid\text{notte})=10/80=0{,}125$. $P(\text{notte}\mid\text{errore})=10/16=0{,}625$. I denominatori sono gruppi diversi: i messaggi della notte e i messaggi con errori.
:::

::: esercizio Varianza di cinque dati [medio]
Calcola la varianza e la deviazione standard dei valori 4, 6, 6, 8, 11.
>>> soluzione
Media $35/5=7$. Scarti $-3$, $-1$, $-1$, 1, 4, con quadrati che sommano a 28. Varianza $28/5=5{,}6$, deviazione standard $\sqrt{5{,}6}\approx2{,}37$.
:::

::: esercizio Un coefficiente del binomio [medio]
Trova il coefficiente di $x^3$ nello sviluppo di $(1+2x)^5$.
>>> soluzione
Il termine è $\binom53(2x)^3=10\cdot8\,x^3$: il coefficiente è 80.
:::

## Livello avanzato {#avanzato}

::: esercizio Il test delle piantine [avanzato]
Nelle serre un fungo colpisce il 2% delle piantine. Un test lo rivela nel 95% delle piantine malate, e dà un falso positivo nel 4% di quelle sane. Una piantina risulta positiva: qual è la probabilità che sia malata?
>>> soluzione
$P(+)=0{,}02\cdot0{,}95+0{,}98\cdot0{,}04=0{,}019+0{,}0392=0{,}0582$. Per la formula di Bayes $P(\text{malata}\mid+)=0{,}019/0{,}0582\approx0{,}33$. Due positivi su tre sono falsi, perché le piantine sane sono molte di più.
:::

::: esercizio I dadi del cavaliere, rovesciati [avanzato]
Quanti lanci di due dadi servono, al minimo, perché la probabilità di ottenere almeno un doppio sei superi un mezzo?
>>> soluzione
Serve $1-(35/36)^n>\tfrac12$, cioè $(35/36)^n<\tfrac12$, cioè $n>\dfrac{\ln2}{\ln(36/35)}\approx\dfrac{0{,}6931}{0{,}02817}\approx24{,}6$. Servono 25 lanci: con 24 la probabilità è circa 0,491, con 25 circa 0,506.
:::

::: esercizio Sedici passi [avanzato]
Una molecola compie un cammino a caso di sedici passi in una dimensione, in su o in giù con la stessa probabilità. Qual è la probabilità che torni alla quota di partenza? E che si allontani di almeno otto passi?
>>> soluzione
Ritorno: $\binom{16}8/2^{16}=12\,870/65\,536\approx0{,}196$. Almeno otto passi di distanza significa al più quattro passi in una direzione: $2\,(1+16+120+560+1820)/65\,536=5034/65\,536\approx0{,}077$.
:::

::: esercizio Le tempeste di un anno [avanzato]
In una stagione lunga, una tempesta arriva in media un giorno del pianeta su cinque, e supponi i giorni indipendenti. Quanti giorni del pianeta ha un anno? Quante tempeste ci si aspetta in un anno, e con quale deviazione standard? È sorprendente un anno con 240 tempeste?
>>> soluzione
Un anno contiene ${{year|1}}\cdot24/{{dayH|2}}\approx{{nd|0}}$ giorni del pianeta. Il numero di tempeste segue la binomiale con $p=0{,}2$: valore atteso circa {{ns|0}}, deviazione standard $\sqrt{np(1-p)}\approx{{sd|1}}$. Un anno con 240 tempeste si allontana dal valore atteso di più di due deviazioni standard e mezza: con giorni indipendenti sarebbe raro, e suggerirebbe piuttosto che le tempeste arrivano a gruppi o che la probabilità cambia con le stagioni.
:::

::: esercizio Il consumo d'acqua [avanzato]
Cinquanta famiglie della colonia dichiarano il consumo d'acqua giornaliero: 8 fra 0 e 100 litri, 22 fra 100 e 200, 15 fra 200 e 300, 5 fra 300 e 500. Stima la media con i valori centrali delle classi, trova la classe che contiene la mediana e stima la mediana. Quale altezza va data al rettangolo dell'ultima classe in un istogramma?
>>> soluzione
Media stimata $(50\cdot8+150\cdot22+250\cdot15+400\cdot5)/50=9450/50=189$ litri. La mediana cade fra la venticinquesima e la ventiseiesima famiglia, nella classe 100–200, che parte dopo le prime 8; interpolando, circa $100+\dfrac{25-8}{22}\cdot100\approx177$ litri. L'ultima classe è larga 200 litri: la sua altezza è la densità $5/200=0{,}025$ famiglie per litro, contro $22/100=0{,}22$ della classe più popolata. Usare l'altezza 5 farebbe sembrare l'ultima classe più affollata di quanto sia.
:::
