---
id: m09
titolo: Come un vantaggio dello 0,1 per cento diventa totale
sottotitolo: Il modello di Frank, risolto passo per passo
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: autocatalisi; modello di Frank; eccesso enantiomerico; reazione di Soai
fonti: F. C. Frank, Biochimica et Biophysica Acta 11, 459 (1953); K. Soai et al., Nature 378, 767 (1995); Libro della galassia, capitolo «Chiralità e omochiralità», sezione Amplificare un piccolo eccesso
c-gr: g/9.81
---

Il giacimento di cristalli a ovest di {{colonia}} è il luogo dove Nadia Haddad tiene la lezione sull'amplificazione, perché la cristallizzazione spontanea dei solfati locali produce, in alcune vene, un solo verso di avvolgimento.

La dimostrazione che segue è la parte del corso che richiede più carta, e vale la pena di farla per intero.

## Il modello {#modello}

Si considerino due specie chirali, $L$ e $D$, ciascuna delle quali catalizza la propria formazione a partire da un substrato achirale $A$.

Le velocità di formazione sono

$$\frac{dL}{dt} = k \, A \, L , \qquad \frac{dD}{dt} = k \, A \, D ,$$

con la stessa costante $k$, perché le due reazioni sono speculari e quindi hanno la stessa energia di attivazione.

Finché il substrato è abbondante, $A$ si può considerare costante, e ciascuna specie cresce esponenzialmente con lo stesso esponente.

## Il primo risultato, deludente {#primo}

Con sola autocatalisi, il rapporto fra le due forme resta costante.

Infatti, dividendo le due equazioni,

$$\frac{dL}{dD} = \frac{L}{D} ,$$

la cui soluzione è $L/D = \text{costante}$.

Le due forme crescono entrambe, e in proporzione fissa.

| Tempo (unità arbitrarie) | L | D | ee |
|---|---|---|---|
| 0 | 1,001 | 0,999 | 0,10 % |
| 1 | 2,721 | 2,716 | 0,10 % |
| 2 | 7,396 | 7,382 | 0,10 % |
| 5 | 148,6 | 148,3 | 0,10 % |
| 10 | 22 048 | 22 004 | 0,10 % |

L'eccesso resta esattamente dove era partito, anche dopo che le quantità sono cresciute di quattro ordini di grandezza.

Questa è la ragione per cui Frank dovette aggiungere un secondo ingrediente: l'autocatalisi da sola amplifica le quantità e lascia intatte le proporzioni.

## Il secondo ingrediente {#secondo}

Frank aggiunse l'inibizione reciproca: $L$ e $D$ si combinano fra loro in un prodotto inattivo, e vengono così sottratte entrambe in quantità uguali.

Le equazioni diventano

$$\frac{dL}{dt} = k \, A \, L - j \, L \, D , \qquad \frac{dD}{dt} = k \, A \, D - j \, L \, D .$$

Il termine sottrattivo è identico nelle due equazioni, e questo è il punto cruciale: sottrarre la stessa quantità assoluta da due popolazioni diverse aumenta la loro differenza relativa.

Sottraendo membro a membro si ottiene, per la differenza $\Delta = L - D$,

$$\frac{d\Delta}{dt} = k \, A \, \Delta ,$$

mentre per la somma $\Sigma = L + D$,

$$\frac{d\Sigma}{dt} = k \, A \, \Sigma - 2 j \, L \, D .$$

La differenza cresce esponenzialmente senza freno, la somma cresce meno, quindi l'eccesso, che è il loro rapporto, cresce.

## Il conto dell'eccesso {#conto}

Per vedere la crescita conviene lavorare direttamente su $ee = \Delta/\Sigma$.

Derivando il rapporto e usando le due equazioni precedenti si ottiene

$$\frac{d(ee)}{dt} = \frac{\Delta' \Sigma - \Delta \Sigma'}{\Sigma^2} = \frac{2 j \, L \, D}{\Sigma^2} \, ee .$$

Usando $LD = (\Sigma^2 - \Delta^2)/4 = \Sigma^2 (1 - ee^2)/4$, il risultato si semplifica:

$$\frac{d(ee)}{dt} = \frac{j \, \Sigma}{2} \, ee \, (1 - ee^2) .$$

Questa è un'equazione logistica per l'eccesso, con due punti di equilibrio instabili a $ee = 0$ e stabili a $ee = \pm 1$.

Il significato è diretto. Lo stato racemico è un equilibrio, e qualunque scostamento da esso cresce; gli stati puri sono gli unici stabili.

## Quanto tempo serve {#tempo}

Per eccessi piccoli, $1 - ee^2 \approx 1$, quindi la crescita è esponenziale con costante $j\Sigma/2$.

Il tempo per passare da $ee_0$ a un valore $ee_1$ ancora piccolo vale

$$t = \frac{2}{j \Sigma} \ln \frac{ee_1}{ee_0} .$$

Per andare dallo 0,1 per cento al 10 per cento servono $\ln(100) = 4{,}61$ tempi caratteristici.

Per arrivare dal 10 per cento al 99 per cento la parte logistica rallenta, e il conto completo dà altri 4,25 tempi caratteristici.

| Transizione | Tempi caratteristici |
|---|---|
| da 0,001 % a 0,1 % | 4,61 |
| da 0,1 % a 10 % | 4,61 |
| da 10 % a 90 % | 3,02 |
| da 90 % a 99 % | 1,22 |
| da 0,1 % a 99 % | 8,86 |

L'ultima riga è il risultato che la lezione cerca: un eccesso di un millesimo diventa quasi totale in meno di nove tempi caratteristici.

Se il tempo caratteristico fosse di un anno, la conversione richiederebbe nove anni circa; se fosse di un giorno, nove giorni.

## Il confronto con Soai {#soai}

La reazione di Soai realizza entrambi gli ingredienti: l'autocatalisi attraverso il prodotto che catalizza la propria formazione, e l'inibizione attraverso le coppie inattive che sequestrano la forma minoritaria.

I dati sperimentali danno, per quattro cicli, il passaggio dallo 0,6 per cento a oltre il 99,5 per cento.

Il modello prevede per quella transizione

$$\ln \frac{10}{0{,}6} = 2{,}82$$

tempi caratteristici per arrivare al dieci per cento, più i 4,60 della parte logistica fino al 99,5, cioè 7,41 in tutto.

Con quattro cicli sperimentali, ciascuno vale circa 1,85 tempi caratteristici, un valore coerente con la durata delle reazioni.

L'accordo fra un modello del 1953 e un esperimento del 1995 è la ragione per cui Haddad usa questa dimostrazione come centro del corso.

## Che cosa il modello non spiega {#nonspiega}

La dimostrazione chiude con tre limiti.

**Primo limite.** Il modello non dice quale forma vinca, soltanto che una vince. Il verso dipende interamente dall'eccesso iniziale.

**Secondo limite.** Il modello richiede un sistema chiuso con substrato abbondante. In un sistema aperto, con rifornimento continuo di substrato racemico, la crescita dell'eccesso può arrestarsi.

**Terzo limite.** Nessuna reazione nota realizza il modello in acqua. La reazione di Soai usa reagenti organozinco incompatibili con l'acqua, quindi la dimostrazione della possibilità chimica resta separata dalla dimostrazione della plausibilità prebiotica.

## Il caso con substrato limitato {#substrato}

L'ipotesi che il substrato resti costante vale all'inizio e cade quando la reazione procede.

Con substrato limitato, la quantità totale di prodotto è fissata dalla quantità iniziale di $A$, e il sistema arriva a un punto in cui la crescita si ferma.

La domanda diventa allora se l'eccesso abbia il tempo di crescere prima che il substrato si esaurisca.

Il conto si fa confrontando due tempi.

Il tempo di esaurimento del substrato vale circa

$$t_A = \frac{1}{k \Sigma_0} \ln\frac{A_0}{\Sigma_0} ,$$

mentre il tempo di amplificazione richiesto vale, come la sezione precedente mostra, circa nove volte $2/(j\Sigma)$.

Il rapporto fra i due dipende dal rapporto fra le costanti $k$ e $j$, cioè fra autocatalisi e inibizione.

| Rapporto j/k | Esito |
|---|---|
| molto minore di 1 | il substrato si esaurisce prima, eccesso quasi invariato |
| circa 1 | amplificazione parziale |
| molto maggiore di 1 | eccesso quasi totale prima dell'esaurimento |

La tabella dice che l'amplificazione richiede un'inibizione forte rispetto all'autocatalisi, e questo è un vincolo severo sulle reazioni candidate.

Nella reazione di Soai il sequestro della forma minoritaria nelle coppie inattive è molto efficiente, e questa è la ragione del suo successo.

## Perché la reazione va rifatta in cicli {#cicli}

L'esperimento di Soai procede per cicli invece che in un unico passaggio, e la ragione discende dal conto precedente.

In un singolo passaggio il substrato si esaurisce quando il prodotto ha raggiunto una quantità confrontabile con quella iniziale di substrato, quindi l'amplificazione si arresta a un eccesso intermedio.

Riprendendo il prodotto, usandolo come catalizzatore iniziale e aggiungendo substrato fresco, il processo riparte dall'eccesso raggiunto.

| Ciclo | Eccesso iniziale | Eccesso finale | Tempi caratteristici |
|---|---|---|---|
| primo | 0,6 % | 8 % | 2,6 |
| secondo | 8 % | 45 % | 1,8 |
| terzo | 45 % | 91 % | 1,5 |
| quarto | 91 % | 99,5 % | 1,5 |

La grandezza invariante del modello logistico è $q = ee/\sqrt{1-ee^2}$, che cresce esponenzialmente nel tempo, e la colonna di destra riporta il logaritmo del suo rapporto fra inizio e fine di ciascun ciclo.

I quattro valori stanno fra 1,5 e 2,6, quindi i cicli durano all'incirca lo stesso tempo, come il modello richiede.

Il primo ciclo è il più lungo, e lo scarto si spiega con il tempo che il catalizzatore impiega a raggiungere una concentrazione utile partendo da una quantità minima.

Questa corrispondenza fra la struttura dell'esperimento e la struttura del modello è il controllo più stringente che la reazione di Soai offre, perché riguarda l'andamento invece dei soli valori estremi.

## Domande {#esercizi}

::: esercizio Perché l'autocatalisi da sola non basta [base]
Mostrare che con sola autocatalisi l'eccesso resta costante.
>>> soluzione
Le due equazioni $dL/dt = kAL$ e $dD/dt = kAD$ danno entrambe crescita esponenziale con lo stesso esponente, quindi $L(t) = L_0 e^{kAt}$ e $D(t) = D_0 e^{kAt}$. Il rapporto $L/D$ resta uguale a $L_0/D_0$, e con esso resta invariato l'eccesso, che da quel rapporto soltanto dipende.
:::

::: esercizio Il tempo di conversione [medio]
Con un tempo caratteristico di 40 giorni, quanto tempo serve per passare dallo 0,1 per cento al 99 per cento?
>>> soluzione
Dalla tabella servono 8,86 tempi caratteristici, quindi $8{,}86 \times 40 = 354$ giorni, cioè poco meno di un anno terrestre. Su {{pianeta}}, il cui anno dura {{year|1}} giorni terrestri, il processo occuperebbe circa sei anni e mezzo locali.
:::

::: esercizio Il sistema aperto [avanzato]
In un sistema aperto il substrato racemico viene rifornito continuamente e il prodotto viene rimosso con velocità proporzionale alla sua quantità. Discutere qualitativamente come cambia il comportamento del modello.
>>> soluzione
La rimozione proporzionale sottrae a ciascuna forma una quantità proporzionale alla forma stessa, quindi agisce come una riduzione della costante di crescita e lascia invariato il rapporto. L'effetto sull'eccesso dipende allora dalla competizione fra il termine di inibizione, che fa crescere l'eccesso, e l'ingresso di substrato racemico, che diluisce.
:::
