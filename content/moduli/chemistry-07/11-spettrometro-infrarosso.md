---
id: m11
titolo: Lo spettrometro infrarosso
sottotitolo: Come lo strumento dell'osservatorio di {{pianeta}} riconosce i legami di una molecola dalle loro vibrazioni, e come sorveglia l'invecchiamento dei pannelli di plastica delle cupole
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: funzione di Morse e vibrazione molecolare; legami multipli e ordine di legame; legame covalente polare e momento dipolare; ordini di grandezza
fonti: P. R. Griffiths, J. A. de Haseth, Fourier Transform Infrared Spectrometry, 2ª edizione, Wiley, 2007, capitoli 1 e 2; R. M. Silverstein, F. X. Webster, D. J. Kiemle, Spectrometric Identification of Organic Compounds, 7ª edizione, Wiley, 2005, capitolo 2; J. V. Gulmine e altri, Degradation profile of polyethylene after artificial accelerated weathering, Polymer Degradation and Stability 79 (2003) 385-397; Libro della galassia, capitolo «Legame covalente ed energia di legame», riquadro «La funzione di Morse»
---
## A che cosa serve {#scopo}

All'osservatorio di {{pianeta}}, accanto agli strumenti per la stella, Kaisa Lindholm usa ogni giorno uno spettrometro infrarosso a trasformata di Fourier, uno strumento grande come una valigia. Lo usa per riconoscere le sostanze che arrivano dalla colonia: un residuo sconosciuto trovato in un filtro, un solvente di cui si è persa l'etichetta, un frammento di pannello delle cupole. In pochi secondi lo strumento registra quali frequenze di luce infrarossa il campione assorbe, e quelle frequenze dicono quali legami contiene la molecola.

## Perché i legami assorbono l'infrarosso {#principio}

Un legame si comporta, vicino al fondo della sua buca di energia, come una molla che unisce due masse. La sua frequenza di vibrazione dipende dalla rigidità della molla, cioè dalla costante elastica $k$, e dalla massa ridotta $m_r$ dei due atomi:

$$\tilde\nu = \frac{1}{2\pi c}\sqrt{\frac{k}{m_r}}.$$

Le vibrazioni dei legami cadono nell'infrarosso, fra qualche centinaio e qualche migliaio di numeri d'onda. Una vibrazione assorbe luce soltanto se, vibrando, cambia il momento dipolare della molecola: i legami polari, come quelli fra carbonio e ossigeno o fra ossigeno e idrogeno, assorbono intensamente, mentre il legame dell'azoto o quello del cloro, fra due atomi uguali, restano invisibili.

La formula spiega le posizioni delle bande principali. Un legame fra carbonio e idrogeno, con una costante di circa 500 newton per metro e una massa ridotta piccola, vibra intorno a 3000 per centimetro; lo stesso legame con il deuterio, più pesante, intorno a 2200. Un doppio legame fra carbonio e ossigeno, con una costante di circa 1200, vibra intorno a 1720; il legame semplice corrispondente, più debole, intorno a 1100. I tripli legami fra carbonio e azoto cadono intorno a 2250.

## Le bande da riconoscere {#bande}

| Legame | Numero d'onda (cm⁻¹) | Aspetto della banda |
|---|---|---|
| O–H | 3200-3600 | larga e intensa |
| N–H | 3300-3500 | media, a volte doppia |
| C–H | 2850-3000 | intensa, stretta |
| C≡N | 2210-2260 | media, stretta |
| C=O | 1650-1750 | molto intensa |
| C=C | 1620-1680 | da debole a media |
| C–O | 1000-1300 | intensa |

Sotto i 1500 per centimetro le molecole complesse mostrano un insieme fitto di bande dovute a vibrazioni che coinvolgono molti atomi insieme: è la regione dell'impronta digitale, diversa per ogni molecola, che si confronta con le librerie di spettri.

## Com'è fatto {#struttura}

La sorgente è un bastoncino di carburo di silicio scaldato a più di mille gradi, che emette un ampio spettro infrarosso. La luce attraversa un interferometro di Michelson: uno specchio semiriflettente la divide in due fasci, uno dei quali percorre un cammino di lunghezza variabile grazie a uno specchio mobile, e poi i due fasci si ricombinano. Il rivelatore registra l'intensità in funzione della posizione dello specchio, un segnale chiamato interferogramma. Un calcolo matematico, la trasformata di Fourier, lo traduce nello spettro, cioè nell'intensità in funzione del numero d'onda. Il vantaggio rispetto agli strumenti più antichi, che separavano le frequenze con un prisma o un reticolo e le misuravano una alla volta, è che tutte le frequenze vengono misurate insieme, in un secondo.

Il campione si appoggia su un piccolo cristallo di diamante. La luce entra nel cristallo e si riflette sulla sua superficie interna, penetrando nel campione per pochi micrometri. Il metodo, chiamato riflettanza totale attenuata, permette di analizzare liquidi, polveri e frammenti solidi senza alcuna preparazione.

## I pannelli delle cupole {#pannelli}

L'uso più frequente dello strumento, all'osservatorio, è il controllo dei pannelli di plastica trasparente delle serre e dei corridoi. Ogni mese Kaisa preleva un frammento da un pannello campione esposto alla luce della stella. Lo spettro di un polimero nuovo mostra le bande dei legami fra carbonio e idrogeno e quasi nulla intorno a 1715. Con il passare dei mesi, e soprattutto dopo i brillamenti, cresce una banda proprio lì: è il segno della formazione di gruppi carbonilici, legami doppi fra carbonio e ossigeno nati dalla reazione del polimero con l'ossigeno, avviata dalla luce ultravioletta. Il rapporto fra l'area della banda dei carbonili e quella di una banda di riferimento del polimero, detto indice di carbonile, misura quanto il materiale è invecchiato. Quando supera una soglia fissata, il pannello va sostituito prima che diventi fragile.

## Uno spettro come contabilità dei legami {#contabilita}

Kaisa usa lo spettrometro anche per una verifica che collega lo strumento alla chimica dell'impianto dell'ossigeno. Il diario dell'impianto registra la purezza dell'acqua condensata dal forno dell'ilmenite, che deve essere priva di composti organici prima di entrare nella cella di elettrolisi. Una goccia d'acqua sul cristallo di diamante dà uno spettro dominato dalla larghissima banda dei legami fra ossigeno e idrogeno, intorno a 3400, e da una banda di piegamento a circa 1640. Un'eventuale contaminazione con oli delle pompe comparirebbe come un gruppo di bande strette intorno a 2900, dove l'acqua pura è quasi trasparente. Lo spettro, in altre parole, è un inventario dei tipi di legame presenti nel campione: ogni banda conta una famiglia di legami, e la sua intensità ne indica, con una taratura, la quantità.

## Cautele {#cautele}

Lo spettro registra anche ciò che sta fra la sorgente e il rivelatore. Nelle cupole l'aria contiene vapore acqueo e un po' di anidride carbonica, che aggiungono righe fitte intorno a 3700 e a 1600 per centimetro e una banda a 2350. Per eliminarle si registra prima lo spettro di fondo, senza campione, e lo si sottrae. Il cristallo di diamante va pulito con cura fra una misura e l'altra, perché una traccia del campione precedente comparirebbe nello spettro successivo. Infine lo strumento riconosce con sicurezza i gruppi di atomi, e soltanto a volte la molecola intera; per identificare una sostanza sconosciuta conviene confrontare lo spettro con una libreria e, se serve, completare l'analisi con altre tecniche.

## Domande {#esercizi}

::: esercizio Una banda sconosciuta [base]
Lo spettro di un solvente senza etichetta mostra una banda molto intensa a 1715 per centimetro, bande a 2950 e nessuna banda larga sopra 3200. Quali legami contiene la molecola, e quali mancano?
>>> soluzione
Contiene un doppio legame fra carbonio e ossigeno e legami fra carbonio e idrogeno; mancano i gruppi O–H e N–H. Potrebbe essere un chetone, come l'acetone.
:::

::: esercizio La massa ridotta [medio]
Usa la formula del modulo per stimare il numero d'onda di vibrazione del legame fra ossigeno e idrogeno, con una costante elastica di circa 770 newton per metro.
>>> soluzione
La massa ridotta vale $16 \times 1/17 \approx 0{,}941$ unità di massa atomica, cioè $1{,}56\cdot10^{-27}$ chilogrammi; $\tilde\nu = \sqrt{770/1{,}56\cdot10^{-27}}/(2\pi \times 3\cdot10^{10}) \approx 3730$ per centimetro.
:::
