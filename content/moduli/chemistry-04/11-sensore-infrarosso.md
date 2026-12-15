---
id: m11
titolo: Il sensore delle camere stagne
sottotitolo: Come un rivelatore a infrarosso misura l'anidride carbonica nelle camere stagne di {{colonia}}, perché vede quel gas e ignora l'azoto, e quali errori lo minacciano
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: livelli vibrazionali e spettroscopia infrarossa; spettroscopia di assorbimento e legge di Lambert-Beer; energia di una mole di fotoni; radiazione del corpo nero e legge di Wien
fonti: M. J. Swickrath, M. Anderson, S. McMillin, Application of commercial non-dispersive infrared spectroscopy sensors for sub-ambient carbon dioxide detection, NASA Johnson Space Center, 2012; D. C. Harris, Quantitative Chemical Analysis, 9ª edizione, W. H. Freeman, 2015, capitoli 18 e 20; Hamamatsu Photonics, NDIR gas sensing: improve your detector design, nota tecnica, 2024; Libro della galassia, capitolo «Livelli atomici e spettri», sezione «Livelli quantizzati anche nelle molecole»
c-co2p: 100*co2
c-pco2: co2*pBar
---
## A che cosa serve {#scopo}

Chi rientra a {{colonia}} da un'uscita all'aperto attraversa una camera stagna. Fuori l'aria ha una pressione di {{pBar|1}} bar e contiene il {{co2p|0}}% di anidride carbonica, cioè una pressione parziale di circa {{pco2|2}} bar di questo gas: respirarla per pochi minuti sarebbe mortale. Prima che la porta interna si apra, la camera viene svuotata e riempita più volte con aria della cupola, finché l'anidride carbonica scende sotto una soglia di sicurezza. A decidere quando la soglia è raggiunta è un piccolo strumento fissato alla parete, un sensore a infrarosso non dispersivo. All'avamposto meridionale, dove i tecnici ne riparano una dozzina all'anno, Hanne Sørli ne ha smontato uno per spiegarne il funzionamento.

## Perché l'anidride carbonica assorbe l'infrarosso {#perche}

Una molecola può vibrare, con gli atomi che oscillano attorno alle posizioni di equilibrio, e anche l'energia di vibrazione è quantizzata. Le distanze fra i livelli vibrazionali corrispondono a fotoni infrarossi. La molecola lineare di anidride carbonica ha due modi di vibrazione che interessano lo strumento: nel primo i due legami si allungano in modo asimmetrico, uno mentre l'altro si accorcia, e il salto al primo livello eccitato assorbe luce a circa 2349 per centimetro, cioè 4,26 micrometri; nel secondo la molecola si piega, e assorbe a circa 667 per centimetro, cioè 15 micrometri.

Perché una vibrazione assorba luce occorre che, vibrando, la molecola cambi la distribuzione delle sue cariche, cioè il suo momento di dipolo elettrico: soltanto così il campo elettrico dell'onda può scambiare energia con il moto degli atomi. Nell'anidride carbonica lo stiramento asimmetrico e il piegamento spostano le cariche, e assorbono. Le molecole di azoto e di ossigeno, formate da due atomi uguali, vibrano senza cambiare il loro dipolo, che resta nullo: sono trasparenti all'infrarosso termico. È la ragione per cui il sensore vede l'anidride carbonica e ignora l'azoto, il gas più abbondante nelle cupole.

## Com'è fatto {#struttura}

Lo strumento smontato da Hanne è un cilindro lungo pochi centimetri. A un'estremità c'è una piccola sorgente di infrarosso, un filamento scaldato a qualche centinaio di gradi, il cui spettro di corpo nero ha il massimo proprio intorno ai quattro micrometri. Il gas della camera entra nel cilindro attraverso una rete. All'estremità opposta ci sono due rivelatori termici, ciascuno coperto da un filtro che lascia passare una banda stretta: il primo è centrato a 4,26 micrometri, dove l'anidride carbonica assorbe; il secondo a 3,9 micrometri, dove nessun gas delle cupole assorbe. Il secondo canale serve da riferimento: se la sorgente invecchia o la finestra si sporca, i due segnali calano insieme e il loro rapporto resta lo stesso.

Lo strumento si dice non dispersivo perché non separa la luce in uno spettro con un reticolo, come lo spettrografo dell'osservatorio. Gli basta isolare una sola banda con un filtro, e questo lo rende piccolo, robusto ed economico.

## La legge di Lambert-Beer {#lambert-beer}

La frazione di luce trasmessa nella banda dell'anidride carbonica dipende dal numero di molecole che la luce incontra lungo il cammino. Per un gas con densità numerica $N$ di molecole assorbenti e un cammino ottico $L$ vale la legge di Lambert-Beer:

$$\frac{I}{I_0} = e^{-\sigma N L},$$

dove $\sigma$ è la sezione d'urto di assorbimento, una sorta di area efficace che ogni molecola oppone alla luce. In chimica analitica la stessa legge si scrive con l'assorbanza, $A = \varepsilon c \ell$, proporzionale alla concentrazione e al cammino. Lo strumento misura il rapporto fra i due canali, lo confronta con quello ottenuto in assenza di anidride carbonica e ne ricava la concentrazione.

La legge contiene un avvertimento. A concentrazioni alte la banda centrale diventa quasi opaca, e un aumento della concentrazione cambia poco il segnale: lo strumento perde sensibilità. I sensori delle camere stagne devono misurare sia l'aria esterna, ricchissima di anidride carbonica, sia l'aria quasi pulita della fine del lavaggio; per questo hanno un cammino ottico corto e una curva di taratura non lineare, ricavata con miscele di composizione nota.

## Pressione e temperatura {#pressione}

Il sensore conta molecole, cioè misura una densità numerica, mentre la soglia di sicurezza si esprime come frazione dell'aria. Le due grandezze coincidono soltanto alla pressione e alla temperatura della taratura. Se la pressione nella camera sale del venti per cento, un gas con la stessa frazione di anidride carbonica contiene il venti per cento di molecole in più per centimetro cubo, e il sensore senza correzione legge un valore più alto. A pressioni elevate, inoltre, gli urti fra le molecole allargano le righe della banda e ne cambiano la forma. Ogni sensore della colonia è quindi accoppiato a un manometro e a un termometro, e il programma corregge la lettura istante per istante, operazione indispensabile in una camera in cui la pressione cambia durante ogni ciclo.

## Taratura {#taratura}

La taratura si fa con due gas: azoto puro per lo zero e una miscela certificata per un punto alto. Molti sensori commerciali terrestri hanno anche una correzione automatica dello zero, che suppone che almeno una volta al giorno il sensore veda aria esterna pulita, con circa 420 parti per milione di anidride carbonica, e prende la lettura più bassa come riferimento. Sulla Terra la correzione funziona in un ufficio che di notte si svuota. A {{colonia}} sarebbe un disastro: l'aria esterna è tutt'altro che pulita, e una camera stagna non torna mai a quel valore. I tecnici dell'avamposto disattivano la funzione su ogni sensore nuovo, e lo annotano sull'etichetta.

## Un caso dal registro {#registro}

Il registro dell'avamposto riporta un episodio istruttivo. Una sera la porta interna di una camera rimase bloccata: il sensore segnava il due per cento di anidride carbonica dopo un lavaggio che di solito la porta a meno dello 0,2. Un secondo sensore portatile, introdotto nella camera, misurava invece valori normali. Il colpevole era il manometro di compensazione, che indicava una pressione molto più bassa di quella reale: il programma, credendo il gas più rarefatto, attribuiva il segnale a una frazione di anidride carbonica maggiore. Sostituito il manometro, la porta si aprì. L'episodio ricorda che uno strumento che misura con la luce dipende anche da grandezze che con la luce non hanno nulla a che fare.

## Domande {#esercizi}

::: esercizio Gas trasparenti [base]
Perché l'azoto e l'ossigeno sono trasparenti alla luce di 4,26 micrometri, mentre l'anidride carbonica la assorbe? Il monossido di carbonio, formato da due atomi diversi, assorbirebbe?
>>> soluzione
Le molecole formate da due atomi uguali vibrano senza cambiare il momento di dipolo, che resta nullo; il campo dell'onda non ha nulla a cui cedere energia. Il monossido di carbonio ha atomi diversi e un dipolo che cambia vibrando: assorbe, intorno a 4,7 micrometri.
:::

::: esercizio Il raddoppio [medio]
In una cella la luce trasmessa nella banda vale il 90 per cento con mille parti per milione di anidride carbonica. Quanto varrebbe con tremila parti per milione, se vale la legge di Lambert-Beer?
>>> soluzione
L'esponente triplica, e la trasmissione diventa $0{,}90^3 \approx 0{,}73$, cioè il 73 per cento.
:::
