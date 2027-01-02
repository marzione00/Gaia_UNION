---
unit: entropia-e-informazione-2
titolo: Entropia, divergenza, informazione
sottotitolo: Tre misure legate fra loro, e la disuguaglianza da cui discendono quasi tutte le altre
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Informazione della pioggia sul ritardo
Piove tre giorni su dieci, e quando piove il treno tarda più spesso. Guardando fuori dalla finestra impari qualcosa sul ritardo. Quanto, in bit? E il ritardo del treno dice altrettanto sulla pioggia?
:::

Nella lezione precedente l'entropia misurava una variabile sola. Con due variabili compaiono tre domande nuove. Quanta incertezza c'è nella coppia? Quanta ne resta sulla seconda dopo aver visto la prima? Quanta ne hanno in comune? Una quarta riguarda chi fa previsioni: quanto si paga se si crede a probabilità diverse da quelle vere? Le quattro risposte sono legate da identità semplici, e una sola disuguaglianza le governa.

## L'idea in parole {#idea}

::: idea Due barre che si sovrappongono
Disegna l'incertezza di $X$ come una barra e quella di $Y$ come un'altra. Se le variabili sono indipendenti le barre stanno una accanto all'altra, e la coppia è lunga quanto la somma. Se sono legate le barre si sovrappongono. La parte in comune è l'**informazione mutua**: quanto si impara su una guardando l'altra, uguale nei due versi.
:::

Due amici raccontano la stessa serata. Il primo racconto porta la propria informazione; il secondo aggiunge soltanto ciò che il primo aveva taciuto. La parte ripetuta è quella comune, e resta la stessa se parlano nell'ordine inverso.

L'analogia ha due limiti.

- Gli amici possono mentire o contraddirsi. Qui le due variabili hanno una distribuzione congiunta nota, e la sovrapposizione si calcola da quella.
- Con tre variabili il disegno delle barre si rompe: esistono terne in cui ogni coppia ha sovrapposizione zero e la terza variabile è determinata dalle altre due. L'ultimo esercizio ne costruisce una.

## L'esperimento guidato {#esperimento}

::: previsione Confronto fra due previsori
In una località c'è il sole nove giorni su dieci. Il previsore A dice sempre «$50\%$». Il previsore B dice sempre «$99{,}99\%$ sole». Chi viene sorpreso di più, in media, dai giorni che arrivano?
( ) A, che dice qualcosa di inutile.
(x) B, che è troppo sicuro.
( ) Sono pari.
>>> esito
A paga un bit ogni giorno. B paga quasi niente nei giorni di sole e $13{,}3$ bit in quelli di pioggia: in media $1{,}33$ bit. Chi dicesse «$90\%$» pagherebbe $0{,}47$, il minimo possibile. Una previsione che dà zero a un evento possibile paga un prezzo infinito la prima volta che accade.
:::

::: laboratorio entropia
{"p":[4,2,1,1],"q":[1,1,1,1]}
---
In alto la legge vera, in basso la previsione, che ora tratta tutti i simboli allo stesso modo. Quanti bit si sprecano? Sposta $q$ per ridurre lo spreco, poi prova a portare a zero la previsione di un simbolo che esiste.
:::

Lo spreco di partenza è $0{,}25$ bit per simbolo: $2$ spesi contro $1{,}75$ inevitabili. Scende a zero soltanto quando le due leggi coincidono, da qualunque parte ci si avvicini. È una bussola: chi costruisce un modello può misurare lo spreco sui dati e muoversi nella direzione in cui diminuisce, anche se la legge vera gli è ignota.

## Il formalismo {#formalismo}

::: definizione Entropia della coppia, entropia condizionata, informazione mutua
$H(X,Y)$ è l'entropia della coppia, calcolata sulla tabella congiunta. $H(Y\mid X)=\sum_xP(x)\,H(Y\mid X=x)$ è l'incertezza media che resta su $Y$ dopo aver visto $X$. L'**informazione mutua** è $I(X;Y)=H(Y)-H(Y\mid X)$.
:::

::: definizione Entropia incrociata e divergenza
Se i dati seguono $p$ e si ragiona con $q$, la sorpresa media è l'**entropia incrociata** $H(p,q)=\sum_ip_i\log_2\dfrac1{q_i}$. Lo spreco è la **divergenza di Kullback-Leibler** $D(p\,\|\,q)=H(p,q)-H(p)=\sum_ip_i\log_2\dfrac{p_i}{q_i}$.
:::

::: lettura La parte contata due volte
{"w":404,"h":262,"items":[{"t":"rect","p":[46,34,132.2,38],"c":"force","r":4,"parte":"x"},{"t":"text","p":[46,25],"s":"H(X) = 0,881","size":16,"c":"force","parte":"x","a":"start"},{"t":"rect","p":[142.9,100,215.9,38],"c":"force2","r":4,"parte":"y"},{"t":"text","p":[250.8,91],"s":"H(Y) = 1,439","size":16,"c":"force2","parte":"y"},{"t":"rect","p":[46,208,312.8,38],"c":"force3","r":4,"parte":"c"},{"t":"text","p":[202.4,199],"s":"H(X, Y) = 2,085","size":16,"c":"force3","parte":"c"},{"t":"line","p":[142.9,30,142.9,150],"c":"accent","w":1.8,"dash":true},{"t":"line","p":[178.2,30,178.2,150],"c":"accent","w":1.8,"dash":true},{"t":"text","p":[160.6,170],"s":"I(X; Y) = 0,235","size":16,"c":"accent"}]}
---
$$I(X;Y)=\parte{x}{H(X)}+\parte{y}{H(Y)}-\parte{c}{H(X,Y)}$$

[x] $H(X)$ : l'incertezza sulla pioggia, $0{,}881$ bit
[y] $H(Y)$ : l'incertezza sul ritardo, $1{,}439$ bit
[c] $H(X,Y)$ : l'incertezza sulla coppia, $2{,}085$ bit
:::

::: legge Disuguaglianza di Gibbs
$D(p\,\|\,q)\ge 0$, e vale zero soltanto se $p=q$.
:::

Da questa riga discendono, scegliendo bene $p$ e $q$, le proprietà che si usano ogni giorno.

| Proprietà | Che cosa dice |
|---|---|
| $H(X)\le\log_2n$ | l'incertezza massima è quella uniforme |
| $H(X,Y)=H(X)+H(Y\mid X)$ | la coppia si scopre un pezzo alla volta |
| $H(Y\mid X)\le H(Y)$ | in media, sapere aiuta |
| $I(X;Y)\ge 0$ | è zero soltanto per variabili indipendenti |
| $H(g(X))\le H(X)$ | rielaborare i dati non crea informazione |

La divergenza somiglia a una distanza e si comporta in modo diverso: scambiando $p$ e $q$ il valore cambia. Per una moneta equa creduta $90/10$ vale $0{,}737$ bit; per una moneta $90/10$ creduta equa vale $0{,}531$.

::: approfondimento Principio di Landauer
Nel 1961 Rolf Landauer osservò che dimenticare ha un prezzo fisico. Cancellare un bit di memoria riduce i possibili stati di un oggetto da due a uno, e quell'entropia deve finire nell'ambiente sotto forma di calore: almeno $kT\ln2$, cioè $2{,}9\cdot 10^{-21}$ joule a temperatura ambiente. I processori di oggi ne spendono migliaia di volte tanti per ogni operazione. Il limite è stato misurato in laboratorio nel 2012 su una singola particella. Le operazioni che si possono percorrere all'indietro sfuggono a questa tassa, almeno in linea di principio: è uno dei motivi per cui nel calcolo quantistico le porte sono tutte reversibili.
:::

## Le dimostrazioni {#dimostrazione}

**La disuguaglianza di Gibbs.** Per ogni $t>0$ vale $\ln t\le t-1$, con uguaglianza soltanto in $t=1$: la retta tangente sta sopra la curva. Con $t=\tfrac{q_i}{p_i}$ si ha $-\sum p_i\ln\tfrac{p_i}{q_i}=\sum p_i\ln\tfrac{q_i}{p_i}\le\sum p_i\left(\tfrac{q_i}{p_i}-1\right)\le 1-1=0$. Quindi $D\ge 0$, e vale zero soltanto se tutti i rapporti sono $1$. $\square$

**Il massimo è l'uniforme.** Con $q_i=\tfrac1n$ si trova $D(p\,\|\,q)=\log_2n-H(p)\ge 0$. $\square$

**Regola della catena.** Da $P(x,y)=P(x)\,P(y\mid x)$, prendendo $\log_2$ del reciproco, la sorpresa della coppia è la somma delle due sorprese. Facendo la media, $H(X,Y)=H(X)+H(Y\mid X)$. $\square$

**L'informazione mutua è una divergenza.** Sostituendo la catena nella definizione, $I(X;Y)=\sum P(x,y)\log_2\tfrac{P(x,y)}{P(x)P(y)}$: lo spreco di chi tratta come indipendenti due variabili legate. Per Gibbs è positiva o nulla, e la formula è simmetrica in $X$ e $Y$. $\square$

## Esempi svolti {#esempi}

::: esempio Informazione mutua dalla tabella
Senza pioggia le caselle sono $0{,}50$, $0{,}15$, $0{,}05$; con pioggia $0{,}05$, $0{,}10$, $0{,}15$, per ritardi di $0$, $10$, $20$ minuti. Quanto dice la pioggia sul ritardo?

**I margini.** Pioggia $0{,}7$ e $0{,}3$: $H(X)=0{,}881$. Ritardi $0{,}55$, $0{,}25$, $0{,}20$: $H(Y)=1{,}439$.

**La coppia.** Dalle sei caselle $H(X,Y)=2{,}085$.

**L'informazione.** $0{,}881+1{,}439-2{,}085=0{,}235$ bit. La finestra toglie un sesto dell'incertezza sul treno, e il treno dice altri $0{,}235$ bit sulla pioggia a chi sta in una stanza cieca.
:::

::: esempio Aumento dell'entropia dopo un'osservazione
Con gli stessi dati, l'incertezza sul ritardo può aumentare dopo aver guardato fuori?

**Giorno asciutto.** Ritardi con probabilità $\tfrac57$, $\tfrac{3}{14}$, $\tfrac1{14}$: $1{,}095$ bit.

**Giorno di pioggia.** Probabilità $\tfrac16$, $\tfrac13$, $\tfrac12$: $1{,}459$ bit, più degli $1{,}439$ di partenza.

**La media.** $0{,}7\cdot 1{,}095+0{,}3\cdot 1{,}459=1{,}204$. Un singolo indizio può confondere le idee; in media gli indizi aiutano.
:::

::: esempio Informazione mutua e correlazione nulla
$X$ vale $-1$, $0$ o $1$ con la stessa probabilità, e $Y=X^2$. Quanto valgono covarianza e informazione mutua?

**La covarianza.** $E(X^3)-E(X)E(X^2)=0$.

**L'informazione.** Conoscendo $X$ si conosce $Y$, quindi $H(Y\mid X)=0$ e $I=H(Y)=h\!\left(\tfrac13\right)\approx 0{,}918$ bit, il massimo possibile per questa $Y$.

**La lettura.** La covarianza vede le relazioni rettilinee. L'informazione mutua vede qualunque dipendenza, e per stimarla dai dati ne servono molti di più.
:::

Con $h(p)$ si indica l'entropia di una moneta con probabilità $p$. Il programma calcola l'informazione mutua da una tabella di pesi qualsiasi.

```python L'informazione in una tabella
from math import log2

def informazione(tabella):
    totale = sum(map(sum, tabella))
    p = [[x / totale for x in riga] for riga in tabella]
    righe = [sum(riga) for riga in p]
    colonne = [sum(col) for col in zip(*p)]
    return sum(x * log2(x / (r * c))
               for riga, r in zip(p, righe)
               for x, c in zip(riga, colonne) if x > 0)

print("pioggia e treno ", round(informazione([[50, 15, 5], [5, 10, 15]]), 3))
print("due monete      ", round(informazione([[1, 1], [1, 1]]), 3))
print("X e X quadro    ", round(informazione([[0, 1], [1, 0], [0, 1]]), 3))
>>> uscita
pioggia e treno  0.235
due monete       0.0
X e X quadro     0.918
```

## Gli errori tipici {#errori}

::: errore Divergenza intesa come distanza
Manca la simmetria, e manca la disuguaglianza triangolare. Prima di calcolarla va deciso chi è la verità e chi è il modello: $D(p\,\|\,q)$ fa la media secondo $p$.
:::

::: errore Informazione mutua letta come causa
È simmetrica, quindi incapace di indicare un verso. Il ritardo del treno informa sulla pioggia senza provocarla.
:::

::: errore Probabilità nulla in un modello
Un evento mai visto nei dati può accadere domani. Un modello che gli dà zero paga un prezzo infinito; si usa un piccolo valore positivo, scelto con criterio.
:::

## Esercizi {#esercizi}

::: esercizio Informazione di un dado sulla somma [base]
L'entropia di un dado è $2{,}585$ bit, quella della somma di due dadi è $3{,}274$. Quanto vale l'entropia della coppia? Quanta incertezza resta sulla coppia, nota la somma?
>>> soluzione
**La coppia.** I dadi sono indipendenti: $5{,}170$ bit.
---
**Il resto.** La somma dipende dalla coppia, quindi $H(\text{coppia}\mid S)=5{,}170-3{,}274=1{,}896$ bit.
:::

::: esercizio Divergenza fra due monete [base]
Una moneta è equa e qualcuno la crede $\tfrac34$, $\tfrac14$. Quanto vale lo spreco?
>>> soluzione
**Il conto.** $\tfrac12\log_2\tfrac{1/2}{3/4}+\tfrac12\log_2\tfrac{1/2}{1/4}=\tfrac12(-0{,}585)+\tfrac12\cdot1\approx 0{,}208$ bit per lancio.
---
**Un uso.** Dopo cento lanci la spiegazione giusta è in media $2^{20{,}8}$ volte più credibile dell'altra, circa due milioni: la divergenza dice quanto in fretta i dati smascherano un modello.
:::

::: esercizio Informazione mutua di un canale binario [medio]
$X$ è un bit equo. $Y$ è la copia ricevuta, sbagliata una volta su dieci. Quanto vale $I(X;Y)$? E se l'errore capita una volta su due?
>>> soluzione
**L'incertezza che resta.** Vista $Y$, il bit spedito è uguale con probabilità $0{,}9$: $H(X\mid Y)=h(0{,}1)=0{,}469$.
---
**L'informazione.** $1-0{,}469=0{,}531$ bit. Un errore su dieci costa quasi metà dell'informazione.
---
**Il caso estremo.** Con errore $\tfrac12$, $h=1$ e $I=0$: la copia è una moneta lanciata a parte.
:::

::: esercizio Regola della catena per l'entropia [medio]
$X$ è uniforme fra $1$ e $8$, e $Y$ dice se è pari. Calcola $H(X)$, $H(Y)$, $I(X;Y)$ e $H(X\mid Y)$. Che cosa cambia se $Y$ dice se $X$ è uguale a $8$?
>>> soluzione
**Pari o dispari.** $H(X)=3$, $H(Y)=1$, $I=1$, $H(X\mid Y)=2$: restano quattro casi uguali.
---
**È otto?** $H(Y)=h\!\left(\tfrac18\right)\approx 0{,}544$, $I=0{,}544$ e $H(X\mid Y)\approx 2{,}456$. Se $Y$ dipende da $X$, l'informazione è tutta l'entropia di $Y$.
:::

::: esercizio Dipendenza a tre senza dipendenza a coppie [avanzato]
$X$ e $Y$ sono bit equi e indipendenti, e $Z$ vale $1$ quando sono diversi, $0$ quando sono uguali. Calcola $I(X;Y)$, $I(X;Z)$, $I(Y;Z)$ e l'informazione che la coppia $(X,Y)$ dà su $Z$. Quanto vale $I(X;Y)$ per chi conosce già $Z$?
>>> soluzione
**Le coppie.** Noto $X$, $Z$ dipende da $Y$ ed è ancora un bit equo: $I(X;Z)=0$, e così $I(Y;Z)=0$. Per ipotesi $I(X;Y)=0$.
---
**La coppia intera.** $(X,Y)$ determina $Z$: un bit intero.
---
**Conoscendo $Z$.** Sapendo se sono uguali, da $X$ si ricava $Y$: l'informazione passa da $0$ a $1$ bit. Un terzo dato può creare un legame dove mancava.
---
**Dove serve.** È il principio del cifrario perfetto: $X$ il messaggio, $Y$ la chiave, $Z$ il testo cifrato. Chi vede soltanto $Z$ non sa niente di $X$. La quarta lezione riprende il caso.
:::

## Hai capito? {#domande}

::: domanda Significato di un'informazione nulla
$I(X;Y)=0$. Che cosa si può concludere?
( ) Soltanto che la correlazione è zero. | La conclusione è più forte: esclude ogni tipo di legame.
( ) Che $X$ e $Y$ hanno la stessa distribuzione. | Due monete uguali e separate danno zero, e anche una moneta e un dado.
(x) Che $X$ e $Y$ sono indipendenti. | È il caso di uguaglianza nella disuguaglianza di Gibbs.
:::

::: domanda Disuguaglianza di elaborazione dei dati
Da una fotografia si ricava una versione ritoccata con un programma, senza usare altri dati. L'informazione sulla scena:
(x) Può soltanto restare uguale o diminuire. | L'elaborazione rende più leggibile ciò che c'era già.
( ) Aumenta, se il programma è buono. | Un buon programma mette in evidenza; per aggiungere dettagli veri servono altri dati.
( ) Aumenta soltanto se l'immagine cresce di dimensioni. | Più pixel calcolati dagli stessi pixel contengono la stessa informazione.
:::

::: domanda Entropia incrociata e scelta del modello
Sugli stessi dati il modello A ha entropia incrociata $1{,}9$ bit, il modello B $1{,}6$. L'entropia vera è ignota. Quale ha la divergenza minore?
( ) È impossibile dirlo senza l'entropia vera. | L'entropia vera è la stessa per entrambi e nella differenza si cancella.
(x) B, di $0{,}3$ bit. | Entropia incrociata e divergenza differiscono per una quantità comune ai due modelli.
( ) A, perché spende di più. | Spendere di più significa sprecare di più.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $H(X,Y)=H(X)+H(Y\mid X)$: le incertezze si scoprono in sequenza e si sommano.
- L'informazione mutua è la parte comune, simmetrica, zero soltanto per variabili indipendenti.
- La divergenza è lo spreco di chi ragiona con $q$ mentre i dati seguono $p$.
- Tutto discende da $D\ge 0$.
:::

**Prima di questa lezione**: [Sorpresa ed entropia](unit:entropia-e-informazione-1); [Leggi congiunte e condizionate](unit:variabili-congiunte-1).

**Dopo questa lezione**: [Codifica senza perdite](unit:entropia-e-informazione-3).

**Per approfondire**: T. M. Cover e J. A. Thomas, *Elements of Information Theory*, il capitolo 2; D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms*, i capitoli 2 e 8.
