---
id: m01
titolo: La cucina a venti bar
sottotitolo: Capitolo di campo nella cucina della colonia, dove l'acqua arriva già calda dal serbatoio e per bollire deve salire sopra i duecento gradi, sulla differenza fra calore e temperatura, sul calore specifico, sulla capacità termica, sulle capacità molari dei gas e sui bilanci di calorimetria
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: calore e temperatura; calore specifico e capacità termica; capacità molari a volume e a pressione costanti; calorimetria e bilancio energetico
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafo «Capacità termica, calore specifico e cambiamenti di fase»
c-tb: round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10
c-qa: 4330*(round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10-Tc)/1000
c-ts: 4330*(round((1/(1/373.15-8.314/40660*ln(pPa/101325))-273.15)/10)*10-Tc)/2000/60
c-q12: 4250*(120-Tc)/1000
c-mix: (2*30+3*Tc)/5
c-cvhe: 1.5*8.314
c-cphe: 2.5*8.314
c-cvn: 2.5*8.314
c-cpn: 3.5*8.314
c-che: 2.5*8.314/0.004
c-cn: 3.5*8.314/0.028
c-tp: (Tc*12540+30*900)/13440
c-kh: 200*2.5e6*4.184/86400
---
## Una pentola che non bolle {#pentola}

La cucina di {{colonia}} è una stanza lunga, con le pareti di legno coltivato e un soffitto di pannelli di micelio, dove Arjun Pillai prepara ogni giorno da mangiare per duecento persone. Lukas Steiner, che vi passa il pomeriggio per aiutare, nota subito una stranezza. L'acqua che esce dal serbatoio esterno è già a {{Tc|0}} gradi, quasi quanto quella di una pentola terrestre sul punto di bollire; eppure, sul fornello, l'acqua continua a scaldarsi per un tempo lunghissimo senza fare una bolla.

Arjun gli spiega che la cucina, come tutta la colonia, è a pressione ambiente, circa {{pBar|1}} bar. A quella pressione l'acqua bolle soltanto a circa {{tb|0}} gradi. Per la pasta gli basta tenerla intorno ai 120 gradi, molto sotto l'ebollizione; se aspettasse le bolle, la cuocerebbe troppo in fretta e la ridurrebbe in poltiglia.

La domanda di Lukas è semplice: perché l'acqua impiega tanto a scaldarsi, mentre l'olio nella padella accanto sale di temperatura molto più in fretta? Per rispondere serve distinguere due grandezze che nel linguaggio quotidiano si confondono.

## Calore e temperatura {#distinzione}

La temperatura è una proprietà di un corpo, una variabile di stato che il termometro misura e che, come mostrano i moduli sui gas, misura l'energia media del moto disordinato delle molecole. Il calore è invece energia in transito: l'energia che passa da un corpo a un altro a causa di una differenza di temperatura. Un corpo possiede una temperatura e un'energia interna; il calore è il passaggio di energia da un corpo all'altro, come un bonifico rispetto al saldo di un conto.

La distinzione ha conseguenze pratiche. Due corpi alla stessa temperatura possono contenere energie molto diverse, e la stessa quantità di calore può alzare di molto la temperatura di un corpo e di poco quella di un altro. Il legame fra il calore ricevuto e l'aumento di temperatura dipende dalla sostanza e dalla quantità.

## Il calore specifico {#specifico}

Quando un corpo si scalda senza cambiare stato, il calore ricevuto è proporzionale alla massa e all'aumento di temperatura:

$$Q = m\,c\,\Delta T.$$

La costante $c$ è il [calore specifico](unit:physics-19#s-6-4) della sostanza: il calore che serve per alzare di un kelvin un chilogrammo di quella sostanza. Si misura in joule per chilogrammo e per kelvin.

L'acqua liquida ha un calore specifico di circa 4180 J/(kg·K) a temperatura ambiente, uno dei più alti fra le sostanze comuni; alle temperature della cucina di Arjun sale un poco, verso i 4300. L'olio da cucina ne ha circa la metà, il ferro di una pentola circa 450, il basalto dell'altopiano intorno agli 840. A parità di massa e di calore ricevuto, l'olio sale di temperatura circa due volte più in fretta dell'acqua: è la risposta alla domanda di Lukas.

Per portare un litro d'acqua dal serbatoio, a {{Tc|0}} gradi, fino all'ebollizione, a circa {{tb|0}}, servono circa

$$Q = m\,c\,\Delta T \approx 1 \times 4330 \times ({{tb|0}} - {{Tc|0}}) \approx {{qa|0}}\ \text{kJ}.$$

Con un fornello che trasferisce all'acqua 2 kW, ci vogliono circa {{ts|1}} minuti. Per arrivare soltanto ai 120 gradi della pasta bastano circa {{q12|0}} kJ, perché il salto di temperatura è molto più piccolo.

## La capacità termica {#capacita}

Il prodotto $C = mc$ si chiama capacità termica del corpo: il calore che serve per alzarne di un kelvin la temperatura, in joule per kelvin. Una pentola d'acqua da dieci litri ha una capacità termica di oltre 40 000 J/K, e una volta calda resta calda a lungo; una padella di ferro da un chilo ne ha circa 450, e si scalda e si raffredda in fretta.

Per i gas si usano di solito le capacità termiche molari, riferite a una mole. Per un gas il valore dipende da come lo si scalda. A volume costante, tutto il calore va ad aumentare l'energia interna, e la capacità molare si indica con $C_{V,m}$. A pressione costante, il gas si dilata e compie un lavoro sull'ambiente, e serve più calore per lo stesso aumento di temperatura: la capacità $C_{P,m}$ è più grande. Per un gas ideale la differenza vale esattamente la costante dei gas, $C_{P,m} - C_{V,m} = R$.

## Elio e azoto {#gas}

Lukas trova i numeri dei due gas che contano di più nella colonia. L'elio, che i coloni respirano mescolato all'ossigeno, è un gas di atomi singoli: per l'equipartizione ha $C_{V,m} = \tfrac{3}{2}R \approx {{cvhe|1}}$ J/(mol·K) e $C_{P,m} = \tfrac{5}{2}R \approx {{cphe|1}}$ J/(mol·K). L'azoto dell'aria esterna, biatomico, ha $C_{V,m} = \tfrac{5}{2}R \approx {{cvn|1}}$ e $C_{P,m} = \tfrac{7}{2}R \approx {{cpn|1}}$ J/(mol·K).

Per mole, l'azoto ha una capacità termica più grande. Per chilogrammo, il confronto si rovescia: un chilogrammo d'elio contiene sette volte più moli di un chilogrammo d'azoto, e il suo calore specifico a pressione costante è di circa {{che|0}} J/(kg·K), contro circa {{cn|0}} dell'azoto. È uno dei motivi per cui l'elio porta via in fretta il calore dal corpo di chi lo respira, e per cui la colonia tiene i moduli intorno ai trenta gradi invece dei venti abituali.

## Il bilancio di calorimetria {#bilancio}

Quando due corpi a temperature diverse si mettono a contatto in un recipiente isolato, il calore ceduto dall'uno è uguale a quello ricevuto dall'altro. Con la convenzione che un calore ricevuto è positivo e uno ceduto è negativo, la somma di tutti i calori è nulla:

$$\sum_i Q_i = 0.$$

Arjun usa il bilancio ogni giorno. Per lavare le verdure gli serve acqua tiepida, e la ottiene mescolando acqua fredda del circuito di raffreddamento, a 30 gradi, con acqua del serbatoio esterno, a {{Tc|0}}. Con due chili della prima e tre della seconda, il bilancio dà

$$2\,c\,(T_f - 30) + 3\,c\,(T_f - {{Tc|0}}) = 0 \quad\Rightarrow\quad T_f = \frac{2 \times 30 + 3 \times {{Tc|0}}}{5} \approx {{mix|0}}\ {}^\circ\text{C}.$$

Il calore specifico si semplifica, perché le due masse sono della stessa sostanza. Se una delle due fosse olio o una pentola di ferro, il bilancio dovrebbe tenerne conto, e lo stesso vale per il recipiente, che assorbe o cede la sua parte di calore.

## La caloria {#caloria}

Sulle etichette dei sacchi di farina che arrivano con le navette, Lukas trova un'unità assente dai moduli di fisica, la caloria. È un'unità più antica del joule, nata quando il calore si misurava riscaldando acqua: una caloria è il calore che alza di un grado un grammo d'acqua, e oggi vale per definizione 4,184 joule. Il calore specifico dell'acqua, in queste unità, è semplicemente una caloria per grammo e per grado, e la scelta dell'unità rende i conti di calorimetria con l'acqua molto comodi.

Le calorie degli alimenti sono in realtà chilocalorie: le «2500 calorie» di una razione giornaliera sono 2500 kcal, circa dieci milioni di joule. Arjun le usa per bilanciare i pasti, e Lukas fa un conto curioso: l'energia chimica che una persona assume in un giorno basterebbe a scaldare da 20 a 100 gradi circa trenta litri d'acqua.

## Il calore che resta in cucina {#carico}

Wanjiru Kamau, l'ingegnera del raffreddamento, passa in cucina ogni sera per leggere i contatori. Tutta l'energia che entra nei fornelli, nei forni e nei frigoriferi finisce, prima o poi, come calore nell'aria dei moduli, insieme a quella che i coloni stessi producono digerendo il cibo. Duecento persone che mangiano 2500 kcal al giorno liberano in media circa {{kh|0}} watt, il calore di parecchie stufe elettriche accese senza sosta.

Sulla Terra quel calore uscirebbe da solo verso l'aria esterna più fredda. Su questo pianeta l'aria esterna è più calda dei moduli, e il calore va spinto fuori con le macchine frigorifere, contro il suo verso naturale. Ogni joule prodotto in cucina è un joule che Wanjiru deve pagare due volte: una per produrlo, una per buttarlo fuori.

## Riassunto {#riassunto}

La temperatura è una variabile di stato; il calore è energia trasferita a causa di una differenza di temperatura. Senza cambiamenti di fase, il calore ricevuto da un corpo vale $Q = mc\Delta T$, dove $c$ è il calore specifico della sostanza; l'acqua ne ha uno dei più alti, e per questo si scalda lentamente. La capacità termica di un corpo è $C = mc$. Per i gas si usano le capacità molari a volume e a pressione costanti, che per un gas ideale differiscono di $R$; l'elio, leggero, ha un calore specifico per chilogrammo molto alto. In un recipiente isolato la somma dei calori scambiati è nulla, e il bilancio permette di prevedere la temperatura finale di una miscela.

## Domande di controllo {#controllo}

::: esercizio Acqua e olio [base]
Un litro d'acqua e un litro d'olio, con una densità di 0,92 kg/L e un calore specifico di 2000 J/(kg·K), ricevono 50 kJ ciascuno. Di quanto si scalda ognuno?
>>> soluzione
Acqua: $\Delta T = 50\,000/(1 \times 4180) \approx 12$ K. Olio: $\Delta T = 50\,000/(0{,}92 \times 2000) \approx 27$ K.
:::

::: esercizio La pentola di ferro [base]
Una pentola di ferro da 2 kg contiene 5 litri d'acqua. Qual è la capacità termica dell'insieme?
>>> soluzione
$C = 2 \times 450 + 5 \times 4180 \approx 21\,800$ J/K; il ferro conta per circa il 4 per cento.
:::

::: esercizio Volume o pressione [medio]
Perché per scaldare di un kelvin una mole di gas a pressione costante serve più calore che a volume costante?
>>> soluzione
A pressione costante il gas si dilata e compie lavoro spingendo l'ambiente; una parte del calore se ne va in quel lavoro, e per lo stesso aumento d'energia interna serve un calore maggiore, di $R$ per mole e per kelvin nel caso ideale.
:::

::: esercizio Il bilancio con la pentola [medio]
Arjun versa 3 kg d'acqua a {{Tc|0}} °C in una pentola di ferro da 2 kg che si trova a 30 °C. Trascurando le dispersioni, quale temperatura raggiungono?
>>> soluzione
$3 \times 4180 \times (T - {{Tc|0}}) + 2 \times 450 \times (T - 30) = 0$, da cui $T \approx ({{Tc|0}} \times 12\,540 + 30 \times 900)/13\,440 \approx {{tp|1}}$ °C, pochi gradi sotto la temperatura iniziale dell'acqua.
:::
