---
id: m03
titolo: Il numero e e la crescita continua
sottotitolo: Dall'interesse composto alla pressione dell'aria sopra il monolite
tipo: capitolo
livello: approfondisci
minuti: 45
luogo: raro:inselberg, raro:cratere
concetti: numero e e crescita continua; logaritmo naturale; funzione esponenziale e suo grafico; atmosfera esponenziale e altezza di scala; legge di Beer e Lambert; tempo di dimezzamento
fonti: Matematica di base, dispensa del corso; J. Bernoulli, Quæstiones nonnullæ de usuris (1690), problema dell'interesse composto proposto nel 1683; L. Euler, Introductio in analysin infinitorum (1748); Libro della galassia, capitolo «Atmosfere planetarie» per la formula barometrica
c-n2: (1+1/2)^2
c-n12: (1+1/12)^12
c-n365: (1+1/365)^365
c-q: 1.3
c-k: ln(q)
c-kp: 100*k
c-Mm: 0.387*0.044+0.613*0.028
c-H: 8.314*T/(Mm*g)
c-h1: 350
c-p1: pPa*exp(-h1/H)
c-loss1: 100*(1-exp(-h1/H))
c-h2: 3000
c-p2: pPa*exp(-h2/H)
c-hhalf: H*ln(2)
c-HE: 8.314*288/(0.029*9.81)
c-t1: 100*exp(-1)
c-t2: 100*exp(-2)
c-t3: 100*exp(-3)
c-l1: 100*ln(1.01)
c-l10: 100*ln(1.1)
c-l30: 100*ln(1.3)
c-s6: 1+1+1/2+1/6+1/24+1/120+1/720
c-es6: exp(1)-s6
c-e365: exp(1)-n365
c-n1m: (1+1/1000000)^1000000
c-e1m: exp(1)-n1m
---
## Una domanda di interessi {#interessi}

La responsabile delle scorte della colonia, Amira Selassié, deve decidere come remunerare i coloni che prestano alla colonia le proprie quote di acqua e di energia accumulate. Il regolamento prevede un interesse del 100% all'anno, una cifra irrealistica scelta apposta per rendere evidenti gli effetti. Amira si pone una domanda che, sulla Terra, il matematico svizzero Jacob Bernoulli si pose nel 1683: che cosa cambia se l'interesse viene accreditato più spesso?

Con un unico accredito alla fine dell'anno, un prestito di 1 diventa 2. Con due accrediti, ciascuno del 50%, diventa $1{,}5^2 = {{n2|2}}$, perché nel secondo semestre l'interesse si calcola anche sull'interesse del primo. Con dodici accrediti mensili diventa $(1 + 1/12)^{12} \approx {{n12|4}}$; con un accredito al giorno, $(1 + 1/365)^{365} \approx {{n365|4}}$.

| Accrediti all'anno | Valore finale di un prestito di 1 |
|---|---|
| 1 | 2 |
| 2 | {{n2|4}} |
| 12 | {{n12|4}} |
| 365 | {{n365|4}} |
| infiniti | $e \approx 2{,}71828$ |

Il valore cresce con il numero degli accrediti, ma sempre più lentamente, e si avvicina a un limite. Bernoulli capì che il limite esiste ed è compreso fra 2 e 3; oggi lo si indica con la lettera $e$, introdotta da Leonhard Euler nel Settecento, e se ne conoscono miliardi di cifre:

$$e = \lim_{n\to\infty}\left(1 + \frac1n\right)^n = 2{,}718281828\ldots$$

Il numero $e$ è irrazionale, come $\pi$. Il suo significato, in questa prima lettura, è chiaro: è il fattore di crescita in un anno di una quantità che cresce in modo continuo, istante per istante, con un tasso del 100% annuo.

## La crescita continua {#continua}

Il ragionamento si estende a qualunque tasso. Una quantità che cresce in modo continuo con tasso $k$ per unità di tempo, cioè una quantità che in ogni brevissimo intervallo $\Delta t$ aumenta di una frazione $k\,\Delta t$ di sé stessa, dopo un tempo $t$ vale

$$N(t) = N_0\, e^{kt} .$$

È ancora una funzione esponenziale, con base $e^k$. Il confronto con la scrittura del primo capitolo, $N_0 q^t$, mostra che le due forme sono equivalenti con $q = e^k$, cioè $k = \ln q$. Per le alghe della serra, con un fattore giornaliero di {{q|1}}, il tasso continuo è $k = \ln {{q|1}} \approx {{k|4}}$ al giorno: un po' meno del 30%, perché una crescita continua del {{kp|1}}% al giorno, applicata istante per istante, produce alla fine della giornata lo stesso aumento del 30% applicato tutto insieme.

Scrivere le esponenziali con base $e$ ha un vantaggio pratico e uno teorico. Quello pratico è che il tasso $k$ si legge direttamente nella formula e ha un significato immediato: per tempi brevi la quantità cresce di circa $k$ per unità di tempo. Quello teorico riguarda la pendenza del grafico.

## Perché proprio e: la pendenza {#pendenza}

Fra tutte le funzioni esponenziali $a^x$, quella con base $e$ ha una proprietà che la rende speciale: in ogni punto la pendenza del suo grafico è uguale al valore della funzione. In particolare, nel punto $(0; 1)$ la tangente al grafico di $e^x$ ha pendenza esattamente 1. Per una base diversa la pendenza è proporzionale al valore, ma con un fattore diverso da 1: per $2^x$ il fattore è $\ln 2 \approx 0{,}693$, per $10^x$ è $\ln 10 \approx 2{,}303$.

Questa proprietà dà una seconda definizione di crescita esponenziale, forse la più importante nelle scienze: una grandezza cresce in modo esponenziale quando la sua velocità di variazione è proporzionale alla grandezza stessa. Le alghe si moltiplicano tanto più velocemente quante più ce ne sono; un campione radioattivo decade tanto più velocemente quanti più nuclei contiene; la pressione dell'atmosfera diminuisce salendo tanto più rapidamente quanto più è alta. In tutti questi casi vale una relazione del tipo «variazione uguale a una costante per la quantità», e la soluzione è $N_0 e^{kt}$, con $k$ positivo per la crescita e negativo per il decadimento.

## Il logaritmo naturale {#ln}

Il logaritmo in base $e$ si chiama logaritmo naturale e si scrive $\ln$. È la funzione inversa di $e^x$: $\ln(e^x) = x$ ed $e^{\ln x} = x$ per $x > 0$. Il suo grafico è il simmetrico di quello di $e^x$ rispetto alla bisettrice del primo quadrante, passa per $(1; 0)$ e ha in quel punto pendenza 1.

Da quest'ultima proprietà segue l'approssimazione usata nel secondo capitolo di campo per la regola del 70. Vicino a $x = 1$ il grafico di $\ln x$ è quasi indistinguibile dalla sua tangente, la retta $y = x - 1$. Ponendo $x = 1 + r$ si ottiene

$$\ln(1 + r) \approx r \qquad \text{per } r \text{ piccolo}.$$

La tabella mostra la qualità dell'approssimazione: $\ln 1{,}01 \approx {{l1|3}}$ centesimi, quasi esattamente 1; $\ln 1{,}1 \approx {{l10|2}}$ centesimi contro 10; $\ln 1{,}3 \approx {{l30|1}}$ centesimi contro 30. Per tassi di pochi punti percentuali l'errore è trascurabile; per tassi del 30% non lo è più.

## L'aria sopra il monolite {#atmosfera}

Il grande monolite della zona, un rilievo isolato di roccia che domina la pianura, offre un esempio di crescita continua al contrario. Salendo, la pressione dell'aria diminuisce, perché sopra di sé resta meno aria a premere. Il ragionamento, svolto nel capitolo del libro sulle atmosfere, è questo. Fra la quota $h$ e la quota $h + \Delta h$ la pressione diminuisce del peso dello strato d'aria per unità di superficie, $\rho g\,\Delta h$. La densità dell'aria, per un gas ideale, è proporzionale alla pressione: $\rho = pM/(RT)$, dove $M$ è la massa molare dell'aria e $R$ la costante dei gas. Quindi

$$\frac{\Delta p}{\Delta h} = -\frac{Mg}{RT}\,p = -\frac{p}{H}, \qquad H = \frac{RT}{Mg} .$$

La pressione diminuisce con una rapidità proporzionale alla pressione stessa: è la condizione della crescita esponenziale, con il segno meno. Se la temperatura è all'incirca costante con la quota, la soluzione è

$$p(h) = p_0\, e^{-h/H} .$$

La grandezza $H$, con le dimensioni di una lunghezza, si chiama altezza di scala: salendo di $H$ la pressione si riduce del fattore $1/e$, circa il 37% del valore di partenza. Per l'atmosfera di {{pianeta}}, ricca di anidride carbonica, con una massa molare media di circa {{Mm|4}} kg/mol, una temperatura di {{T|0}} K e una gravità di {{g|2}} m/s², l'altezza di scala è circa {{H|0}} m. Sulla Terra è di circa {{HE|0}} m.

La cima del monolite si trova circa {{h1}} metri sopra la pianura. Lassù la pressione è $p_0 e^{-{{h1}}/H} \approx {{p1|0}}$ Pa, contro {{pPa|0}} Pa in basso: una diminuzione del {{loss1|1}}%. Un esploratore che salisse su un rilievo alto {{h2}} m troverebbe {{p2|0}} Pa. La pressione si dimezza ogni $H\ln 2 \approx {{hhalf|0}}$ metri di salita, un'altezza di dimezzamento analoga al tempo di dimezzamento di un decadimento.

## La luce nella polvere {#polvere}

Nelle tempeste di polvere del pianeta la luce della stella si attenua attraversando l'aria carica di particelle. Ogni strato sottile di polvere assorbe o devia una frazione fissa della luce che lo raggiunge, e quindi l'intensità diminuisce con una rapidità proporzionale all'intensità stessa. Ancora una volta la soluzione è esponenziale: è la legge di Beer e Lambert,

$$I = I_0\, e^{-\tau},$$

dove $\tau$, lo spessore ottico, è un numero puro che misura quanta polvere c'è lungo il cammino della luce. Con $\tau = 1$ arriva al suolo il {{t1|0}}% della luce; con $\tau = 2$ il {{t2|0}}%; con $\tau = 3$ appena il {{t3|0}}%. La legge vale anche in chimica, dove si usa per misurare la concentrazione di una sostanza in soluzione dalla luce che assorbe, e nella biologia degli ambienti acquatici, dove fissa la profondità a cui arriva la luce utile alla fotosintesi.

## Un'esponenziale che si spegne: il raffreddamento {#raffreddamento}

Il modello della crescita continua descrive anche il modo in cui un corpo caldo si porta alla temperatura dell'ambiente. Nella mensa della colonia l'aria è mantenuta a 20 gradi; una tazza di tè preparata a 80 gradi si raffredda, e la rapidità con cui perde calore è proporzionale alla differenza fra la sua temperatura e quella dell'aria. È la legge del raffreddamento formulata da Newton all'inizio del Settecento, valida con buona approssimazione quando la differenza di temperatura non è troppo grande. La differenza $D$ fra la temperatura del tè e quella dell'aria segue allora

$$D(t) = D_0\, e^{-t/\tau},$$

dove $\tau$, il tempo caratteristico, dipende dalla forma della tazza, dal materiale e dal movimento dell'aria. Se la differenza iniziale di 60 gradi si riduce a 30 in un quarto d'ora, il tempo di dimezzamento della differenza è di quindici minuti: dopo mezz'ora la differenza è di 15 gradi e il tè è a 35 gradi, dopo tre quarti d'ora a 27,5. La temperatura si avvicina a quella dell'aria senza mai raggiungerla in un tempo finito, come ogni decadimento esponenziale.

Lo stesso ragionamento serve agli ingegneri della colonia per un problema meno quotidiano: se il riscaldamento di un modulo abitativo si guasta durante la notte, quanto tempo resta prima che l'interno raggiunga una temperatura pericolosa? La risposta richiede la temperatura esterna, che sul pianeta di giorno supera in media i {{Tc|0}} gradi e di notte scende molto, e il tempo caratteristico del modulo, che si misura spegnendo il riscaldamento per un'ora in condizioni controllate e osservando come cambia la differenza di temperatura.

## Calcolare e cifra per cifra {#cifre}

Il limite $(1 + 1/n)^n$ definisce $e$, ma è un modo lento di calcolarlo. Con $n = 365$ si ottiene {{n365|5}}, che differisce dal valore vero di circa {{e365|4}}; con un milione di periodi, {{n1m|7}}, l'errore è ancora di circa una unità sulla sesta cifra decimale. Per ogni cifra corretta in più bisogna moltiplicare $n$ per circa dieci.

Eulero, nell'*Introductio in analysin infinitorum* del 1748, scrisse $e$ come somma di una serie:

$$e = 1 + \frac{1}{1} + \frac{1}{1 \cdot 2} + \frac{1}{1 \cdot 2 \cdot 3} + \frac{1}{1 \cdot 2 \cdot 3 \cdot 4} + \cdots$$

I denominatori sono i fattoriali, $k! = 1 \cdot 2 \cdots k$, che crescono molto in fretta, e ogni termine è molto più piccolo del precedente. Sommando soltanto i primi sette termini, fino a $1/6! = 1/720$, si ottiene {{s6|6}}, con un errore di circa {{es6}}: sette frazioni semplici danno un risultato sedici volte più preciso del limite con 365 periodi. Con undici termini l'errore scende sotto un decimilionesimo, cinquanta volte meno di quello che il limite lascia con un milione di periodi. Con questa serie Eulero calcolò $e$ con ventitré cifre decimali, un lavoro paziente fatto interamente a mano.

La serie ha anche un significato che si collega al resto del capitolo. La funzione $e^x$ si scrive allo stesso modo, $1 + x + x^2/2! + x^3/3! + \cdots$, e derivando ogni termine si ottiene il termine precedente: la serie riproduce se stessa, come la funzione $e^x$ coincide con la propria pendenza. Per i coloni di {{pianeta}} la serie ha un uso pratico. Un calcolatore portatile con le batterie scariche lascia soltanto carta e matita, e per tassi piccoli i primi due o tre termini bastano: $e^{0{,}05} \approx 1 + 0{,}05 + 0{,}00125 = 1{,}05125$, contro il valore vero di 1,05127.

## Il filo comune {#filo}

L'interesse composto, la crescita delle alghe, la pressione dell'aria e la luce nella polvere sono fenomeni lontanissimi. Il numero $e$ li unisce perché tutti obbediscono alla stessa regola: la variazione è proporzionale alla quantità presente. Quando si riconosce questa regola, la funzione esponenziale con base $e$ e il logaritmo naturale sono gli strumenti con cui scrivere e risolvere il problema. Il modulo «Ponte fra discipline» di questo pianeta raccoglie altri esempi, dalla datazione delle rocce al pH delle soluzioni.

::: sintesi Che cosa portarsi via
- $e = \lim (1 + 1/n)^n \approx 2{,}718$ è il fattore di crescita di una crescita continua con tasso 100%.
- Una crescita continua con tasso $k$ si scrive $N_0 e^{kt}$; equivale a $N_0 q^t$ con $q = e^k$, $k = \ln q$.
- La funzione $e^x$ ha pendenza uguale al proprio valore; una grandezza la cui variazione è proporzionale a sé stessa cresce o decresce in modo esponenziale.
- Per $r$ piccolo, $\ln(1 + r) \approx r$.
- La pressione di un'atmosfera isoterma segue $p_0 e^{-h/H}$ con $H = RT/(Mg)$; la luce nella polvere segue $I_0 e^{-\tau}$.
:::

## Domande di controllo {#controllo}

::: esercizio Il tasso continuo [medio]
Una popolazione cresce in modo continuo con tasso $k = 0{,}05$ all'anno. Di quale percentuale cresce in un anno? E in quanto tempo raddoppia?
>>> soluzione
In un anno è moltiplicata per $e^{0{,}05} \approx 1{,}0513$, cioè cresce del 5,13%, poco più del 5%. Raddoppia quando $e^{0{,}05\,t} = 2$, cioè dopo $t = \ln 2/0{,}05 \approx 13{,}9$ anni.
:::

::: esercizio L'altezza di scala [medio]
Perché l'altezza di scala dell'atmosfera di {{pianeta}} è simile a quella terrestre, anche se l'aria è cento volte più rarefatta?
>>> soluzione
L'altezza di scala $H = RT/(Mg)$ dipende dalla temperatura, dalla massa molare e dalla gravità, e la pressione alla superficie è ininfluente. La pressione di superficie fissa il valore di partenza $p_0$, mentre la rapidità con cui la pressione diminuisce salendo dipende solo da $H$.
:::

::: esercizio Due tempeste [avanzato]
In una tempesta di polvere lo spessore ottico è 2; in una seconda tempesta la polvere è doppia. Quale frazione della luce arriva al suolo nella seconda, e perché non è la metà della prima?
>>> soluzione
Con polvere doppia lo spessore ottico raddoppia, $\tau = 4$, e arriva $e^{-4} \approx 1{,}8\%$ della luce, contro il {{t2|1}}% della prima tempesta. Il rapporto fra le due è $e^{-2}$, circa 0,14: ogni strato di polvere toglie una frazione di ciò che resta, e gli effetti si moltiplicano invece di sommarsi.
:::
