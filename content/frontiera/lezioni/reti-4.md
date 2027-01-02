---
unit: reti-4
titolo: Controllo della congestione
sottotitolo: Milioni di programmi rallentano da soli quando la rete è piena, senza un capo che lo ordini, e una pagina arriva sullo schermo
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Collasso da congestione del 1986
Nell'ottobre del 1986 il collegamento fra il Lawrence Berkeley Laboratory e l'università di Berkeley, distanti meno di quattrocento metri, passò da $32\,000$ bit al secondo a $40$. Le linee funzionavano, i computer erano accesi, e tutti stavano spedendo. Proprio questo era il guasto: ognuno, vedendo ritardare le conferme, rispediva più in fretta. Come si convincono milioni di macchine, che ignorano l'esistenza l'una dell'altra, a dividersi le linee in parti ragionevoli?
:::

Un vigile centrale sarebbe impossibile: nessuno conosce la mappa delle conversazioni in corso. La soluzione, trovata in due anni e ancora in servizio, è una regola di comportamento di una riga, che ciascuno applica per conto proprio guardando soltanto le sue perdite.

## L'idea in parole {#idea}

::: idea Alzare la voce piano, abbassarla di colpo
In una sala piena di gente che conversa ciascuno alza un po' la voce per farsi sentire meglio. Quando il rumore diventa insopportabile tutti si accorgono di non capire più nulla, e tutti abbassano **molto** la voce. Poi ricominciano ad alzarla piano. Chi parlava forte ha rinunciato a molto, chi parlava piano a poco. Dopo qualche giro le voci si somigliano. Nelle reti questo equilibrio si chiama **controllo della congestione**.
:::

Nella rete la voce è la finestra: quanti pacchetti si tengono in volo. Il rumore insopportabile è un pacchetto perso, segno che da qualche parte un nodo è pieno. La regola è: aggiungi uno a ogni giro, dimezza a ogni perdita.

L'analogia ha due limiti.

- In una sala il rumore lo sentono tutti nello stesso momento. In rete la perdita la nota soltanto chi ha perso, e dopo un'andata e ritorno.
- Le persone educate si regolano da sole. Un programma maleducato può rispedire a tutta forza, e la rete per lo più glielo lascia fare: l'equilibrio si regge sul fatto che quasi tutti usano lo stesso codice.

## L'esperimento guidato {#esperimento}

::: previsione Convergenza di due finestre
Due trasferimenti si dividono un canale che regge $30$ pacchetti in volo. Il primo parte con una finestra di $2$, il secondo di $20$. Tutti e due aggiungono uno a giro, e dimezzano insieme quando la somma supera $30$. Come saranno le finestre dopo molti giri?
( ) Il secondo resta sempre dieci volte più grande.
( ) Il secondo conserva $18$ pacchetti di vantaggio.
(x) Quasi uguali.
( ) Il primo finisce a zero.
>>> esito
Mentre crescono, la differenza resta $18$. Al primo dimezzamento diventa $9$, al secondo $4{,}5$, poi $2{,}25$. Aggiungere conserva la differenza, dimezzare la dimezza. Nessuno dei due sa dell'altro, e finiscono per dividersi il canale a metà.
:::

::: laboratorio rete
{"vista":"canale","giri":60,"scelte":[{"nome":"partenze lontane","partenze":[2,20],"capienza":30},{"nome":"partenze vicine","partenze":[10,12],"capienza":30},{"nome":"canale stretto","partenze":[1,14],"capienza":16}]}
---
Guarda i due denti di sega avvicinarsi. Quante perdite servono perché la differenza scenda sotto uno, partendo da $18$? Cambia la capienza: cambia il numero di perdite, o soltanto il tempo che passa fra l'una e l'altra? Quale parte del canale si usa in media?
:::

Servono cinque dimezzamenti, perché $18/2^5\approx0{,}56$, qualunque sia la capienza. La somma oscilla fra metà canale e canale pieno, quindi in media se ne usano tre quarti. Le code nei nodi, che qui mancano, riempiono i vuoti.

## Il formalismo {#formalismo}

::: legge Aumento additivo, riduzione moltiplicativa
Sia $w$ la finestra di chi spedisce, in pacchetti. A ogni andata e ritorno senza perdite $w\leftarrow w+1$. A ogni perdita $w\leftarrow\tfrac w2$. La velocità è $\tfrac wR$ pacchetti al secondo, dove $R$ è il tempo di andata e ritorno.
:::

All'inizio la finestra parte da pochi pacchetti e **raddoppia** a ogni giro, finché qualcosa si perde. Si chiama partenza lenta, e il nome si spiega perché prima si cominciava con la finestra intera. Da $10$ a $640$ bastano sei giri.

::: lettura Verso le parti uguali
{"w":420,"h":294,"items":[{"t":"arrow","p":[48,262,306,262],"c":"muted","w":1.6},{"t":"arrow","p":[48,262,48,14],"c":"muted","w":1.6},{"t":"line","p":[48.0,40.0,270.0,262.0],"c":"force4","w":2.4,"parte":"c"},{"t":"line","p":[48.0,262.0,277.4,32.6],"c":"force3","w":1.8,"dash":true,"parte":"e"},{"t":"poly","pts":[[62.8,114.0],[70.2,106.6],[77.6,99.2],[85.0,91.8],[92.4,84.4],[99.8,77.0],[73.9,169.5],[81.3,162.1],[88.7,154.7],[96.1,147.3],[103.5,139.9],[110.9,132.5],[118.3,125.1],[125.7,117.7],[133.1,110.3],[90.6,186.1],[98.0,178.8],[105.3,171.3],[112.8,163.9],[120.2,156.6],[127.5,149.1],[134.9,141.8],[142.4,134.3],[149.8,126.9],[98.9,194.5],[106.3,187.1],[113.7,179.7],[121.1,172.3],[128.5,164.9],[135.9,157.5],[143.3,150.1],[150.7,142.7],[158.1,135.3],[103.0,198.6],[110.4,191.2],[117.8,183.8],[125.2,176.4],[132.6,169.0],[140.0,161.6],[147.4,154.2]],"c":"force","w":1.8,"parte":"t"},{"t":"circle","p":[62.8,114.0,5],"c":"force","parte":"t"},{"t":"circle","p":[159.0,151.0,6],"c":"force2","parte":"q"},{"t":"text","p":[176,284],"s":"finestra della prima","c":"muted","size":14},{"t":"text","p":[316,60],"s":"finestra","c":"muted","size":14,"a":"start"},{"t":"text","p":[316,78],"s":"della seconda","c":"muted","size":14,"a":"start"},{"t":"text","p":[316,96],"s":"in verticale","c":"muted","size":14,"a":"start"},{"t":"text","p":[278,238],"s":"canale pieno","c":"force4","size":14,"a":"start","parte":"c"},{"t":"text","p":[286,36],"s":"parti uguali","c":"force3","size":14,"a":"start","parte":"e"}]}
---
$$\parte{t}{(x,y)\to(x{+}1,\,y{+}1)}\qquad\parte{c}{x+y=30}\;\Rightarrow\;\parte{t}{(x,y)\to\big(\tfrac x2,\tfrac y2\big)}\qquad\parte{e}{x=y}$$

[t] $(x,y)$ : le due finestre come un punto; crescendo si muove in diagonale, dimezzando punta verso l'origine
[c] $x+y=30$ : il canale pieno: chi lo tocca perde un pacchetto e dimezza
[e] $x=y$ : la retta delle parti uguali: ogni dimezzamento avvicina il punto a lei
[q] $(15,15)$ : dove i due trasferimenti finiscono per incontrare il limite
:::

::: legge Velocità media e perdite
Se si perde una frazione $p$ dei pacchetti, con $p$ piccolo, la velocità media in regime è circa $\dfrac1R\sqrt{\dfrac3{2p}}$ pacchetti al secondo.
:::

Dalla formula si leggono due fatti. Per andare dieci volte più veloci servono perdite **cento** volte più rare. E chi ha un tempo di andata e ritorno lungo ottiene di meno, a parità di perdite. I TCP recenti correggono la regola: *Cubic*, usato quasi ovunque, cresce secondo una cubica del tempo; *BBR* misura la capienza invece di aspettare le perdite.

**Che cosa succede quando apri una pagina.** Scrivi `example.org` e premi invio. Ogni riga costa un'andata e ritorno.

| Passo | Che cosa si chiede |
|---|---|
| **DNS** | qual è l'indirizzo di questo nome? Risponde un elenco distribuito, a zone come gli indirizzi |
| **TCP** | ci sei? Ci sono. Allora comincio: i primi numeri di sequenza |
| **TLS** | chi sei davvero, e con quale chiave parliamo in segreto? |
| **HTTP** | dammi la pagina: `GET /`; risposta `200`, e il contenuto |

Quattro andate e ritorno prima di vedere il primo byte. Con un server a $20$ ms sono $80$ ms, con uno oltreoceano quasi mezzo secondo. Per questo i siti molto visitati tengono copie delle pagine in centinaia di città, e i protocolli recenti fondono il secondo e il terzo passo in uno solo.

::: approfondimento Van Jacobson e il controllo della congestione
Van Jacobson lavorava a Berkeley quando la rete crollò, e con Michael Karels cercò la causa per due anni. L'articolo del 1988 parte da un principio preso dalla fisica: in regime un pacchetto nuovo deve entrare soltanto quando uno vecchio esce, come in un fluido in equilibrio. Il crollo avveniva perché il principio era violato in tre punti: all'avvio, nella stima della scadenza, e quando la capienza cambiava. Le tre correzioni erano poche righe di codice ciascuna, distribuite gratuitamente. Chi le installava vedeva migliorare la propria connessione, e così il resto del mondo le adottò senza che nessuno avesse il potere di imporle. L'anno dopo Dah-Ming Chiu e Raj Jain pubblicarono la prova, con il disegno qui sopra, che «aumentare aggiungendo e ridurre dividendo» porta alle parti uguali.
:::

## Le dimostrazioni {#dimostrazione}

**Verso le parti uguali.** Sia $d=y-x$ la differenza fra due finestre che crescono e dimezzano insieme. Nella crescita $(y+1)-(x+1)=d$. Nel dimezzamento $\tfrac y2-\tfrac x2=\tfrac d2$. Dopo $k$ perdite $d_k=\tfrac{d_0}{2^k}\to0$. Le perdite continuano ad arrivare, perché la somma cresce di due a ogni giro finché supera la capienza. $\square$

**Perché le altre combinazioni falliscono.** Aggiungendo per crescere e togliendo una quantità fissa per calare, la differenza resta $d$ per sempre. Moltiplicando in entrambi i casi resta fisso il **rapporto** $\tfrac yx$: chi partiva dieci volte avanti ci rimane. Soltanto aggiungere e poi dividere avvicina le due parti. $\square$

**La formula della velocità.** In regime la finestra sale da $\tfrac W2$ a $W$, un pacchetto a giro, quindi in $\tfrac W2$ giri. La finestra media è $\tfrac34W$, e i pacchetti spediti fra due perdite sono circa $\tfrac W2\cdot\tfrac34W=\tfrac38W^2$. Uno su questi si perde: $p=\tfrac8{3W^2}$, cioè $W=\sqrt{\tfrac8{3p}}$. La velocità è $\tfrac34\tfrac WR=\tfrac1R\sqrt{\tfrac9{16}\cdot\tfrac8{3p}}=\tfrac1R\sqrt{\tfrac3{2p}}$. $\square$

## Esempi svolti {#esempi}

::: esempio Tempo di scaricamento di una pagina
La linea porta $100$ Mbit/s, l'andata e ritorno dura $50$ ms, la finestra parte da $10$ pacchetti da $1460$ byte. Quanto si aspetta per una pagina da $2$ MB, contando i tre giri iniziali prima della richiesta?

**I dati in volo.** $10^8\cdot0{,}05/8=625$ kB, cioè $428$ pacchetti.

**Il raddoppio.** I pacchetti da spedire sono $1370$. Nei primi giri ne partono $10,20,40,80,160,320$: in tutto $630$ dopo sei giri. Il settimo può contenerne $640$, e la linea ne regge $428$ per giro: i $740$ rimasti chiedono altri due giri scarsi.

**Il tempo.** Circa $3+6+2=11$ giri, poco più di mezzo secondo. A piena velocità i $2$ MB passerebbero in $0{,}16$ secondi: due terzi del tempo se ne vanno a scaldare i motori.
:::

::: esempio Effetto delle perdite sulla velocità
Pacchetti da $1460$ byte, $R=100$ ms, $p=0{,}001$. Che velocità dà la formula? E con $p=10^{-5}$?

**La prima.** $\sqrt{1500}\approx38{,}7$ pacchetti per giro, $387$ al secondo: $4{,}5$ Mbit/s, qualunque sia la linea.

**La seconda.** Cento volte meno perdite, dieci volte più veloce: $45$ Mbit/s. Una radio disturbata frena un trasferimento più di una linea lenta.
:::

Il programma confronta quattro regole di comportamento a partire da finestre lontane, poi verifica la formula della velocità con perdite casuali.

```python Quattro caratteri, uno solo giusto
import random
from math import sqrt

regole = {
    "+1, /2": (lambda w: w + 1, lambda w: w / 2),
    "+1, -5": (lambda w: w + 1, lambda w: max(w - 5, 1)),
    "*1.1, /2": (lambda w: w * 1.1, lambda w: w / 2),
    "*1.1, -5": (lambda w: w * 1.1, lambda w: max(w - 5, 1)),
}
for nome, (sali, scendi) in regole.items():
    x, y = 2, 20
    for _ in range(400):
        x, y = (scendi(x), scendi(y)) if x + y > 30 else (sali(x), sali(y))
    print(f"{nome:9} {x / (x + y):.2f} {y / (x + y):.2f}")

random.seed(1)
for p in (0.01, 0.001, 0.0001):
    w, spediti, giri = 10.0, 0, 0
    while spediti < 5000 / p:
        persi = random.random() < 1 - (1 - p) ** int(w)
        spediti += int(w)
        giri += 1
        w = max(w / 2, 1) if persi else w + 1
    print(p, round(spediti / giri, 1), round(sqrt(1.5 / p), 1))
>>> uscita
+1, /2    0.50 0.50
+1, -5    0.20 0.80
*1.1, /2  0.09 0.91
*1.1, -5  0.04 0.96
0.01 12.3 12.2
0.001 41.4 38.7
0.0001 131.8 122.5
```

Soltanto la prima regola porta alla metà ciascuno. Nella seconda parte la finestra media osservata sta poco sopra quella della formula, che era stata ricavata con perdite regolari: il legame con $\tfrac1{\sqrt p}$ regge su due ordini di grandezza.

## Gli errori tipici {#errori}

::: errore Perdita interpretata come guasto
In questa regola le perdite sono il **segnale**: si cresce finché qualcosa cade, per scoprire quanto regge la strada. Una rete senza nessuna perdita, di solito, è una rete poco usata.
:::

::: errore Collegamenti paralleli ed equità
Se ogni trasferimento riceve una parte uguale, chi ne apre dieci prende dieci parti. Funziona, a spese degli altri. Le parti sono uguali per collegamento, e chi parla di equità dovrebbe dire fra chi: collegamenti, persone, case.
:::

::: errore Velocità acquistata contro il ritardo
Una pagina piccola passa il tempo in andate e ritorno. Raddoppiare i megabit la lascia quasi uguale; dimezzare la distanza dal server dimezza l'attesa.
:::

## Esercizi {#esercizi}

::: esercizio Periodo del dente di sega [base]
Un solo trasferimento, canale da $40$ pacchetti. La finestra si dimezza quando supera $40$. Fra quali valori oscilla in regime? Quanti giri passano fra due perdite? Quale quota del canale usa in media?
>>> soluzione
**I valori.** Da $20{,}5$ a $41$ circa.
---
**I giri.** Una ventina, uno per ogni unità da riguadagnare.
---
**La quota.** La media è circa $30$ su $40$: tre quarti.
:::

::: esercizio Andate e ritorno nel caricamento di una pagina [base]
Una pagina piccola richiede quattro andate e ritorno. Quanto si aspetta con un server a $15$ ms di andata e ritorno e con uno a $180$? E se la risposta del DNS è già in memoria, e i passi TCP e TLS sono fusi?
>>> soluzione
**Quattro giri.** $60$ ms e $720$ ms.
---
**Due giri.** $30$ ms e $360$ ms: resta il doppio passo saluto e richiesta.
:::

::: esercizio Evoluzione di tre finestre [medio]
Tre trasferimenti partono con finestre $3$, $9$, $27$, crescono di uno a giro e dimezzano insieme. Quanto valgono le differenze dopo quattro perdite? Se il canale regge $60$ pacchetti, a quali valori tendono le finestre quando il canale è pieno?
>>> soluzione
**Le differenze.** Da $6$ e $18$ a $\tfrac6{16}=0{,}375$ e $\tfrac{18}{16}=1{,}125$.
---
**I valori.** Uguali e con somma $60$: $20$ ciascuno.
:::

::: esercizio Ripartizione fra ritardi diversi [medio]
Due trasferimenti incontrano le stesse perdite, $p=0{,}0005$, con pacchetti da $1460$ byte. Il primo ha $R=20$ ms, il secondo $R=200$ ms. Che velocità danno le formule? Come si può pareggiare senza toccare la rete?
>>> soluzione
**La finestra media.** $\sqrt{1{,}5/0{,}0005}=\sqrt{3000}\approx54{,}8$ pacchetti, uguale per tutti e due.
---
**Le velocità.** $54{,}8\cdot11\,680/0{,}02\approx32$ Mbit/s e $3{,}2$ Mbit/s.
---
**Il rimedio.** Una crescita misurata in secondi, al posto dei giri: è l'idea di Cubic. Oppure una copia dei dati più vicina.
:::

::: esercizio Ripartizione fra incrementi diversi [avanzato]
Il primo trasferimento aggiunge $1$ a ogni giro, il secondo $a$; dimezzano insieme quando la somma supera $C$. Dimostra che le finestre, contate subito dopo ogni dimezzamento, convergono, e trova in che proporzione si dividono il canale. Che cosa ne segue per due TCP con tempi di andata e ritorno $R$ e $2R$?
>>> soluzione
**Una quantità che si dimezza.** Sia $e=y-a\,x$. Nella crescita $(y+a)-a(x+1)=e$; nel dimezzamento $e\to\tfrac e2$. Quindi $e\to0$, cioè $y\to a\,x$.
---
**Le parti.** A canale pieno $x+y=C$: $x\to\tfrac C{1+a}$ e $y\to\tfrac{aC}{1+a}$. Subito dopo, la metà. Le parti sono proporzionali alla crescita.
---
**Tempi diversi.** Nello stesso secondo chi ha $2R$ fa la metà dei giri, quindi cresce la metà: finestra dimezzata. E la velocità è finestra diviso tempo: **un quarto**. Con perdite simultanee la distanza conta al quadrato. $\square$
:::

## Hai capito? {#domande}

::: domanda Informazione ricavata da una perdita
Un trasferimento ben avviato perde un pacchetto. Che cosa ne deduce la regola classica?
(x) Che da qualche parte un nodo è pieno, e conviene rallentare. | Dimezza la finestra e riprende a salire.
( ) Che la linea è rotta. | Aspetterebbe la scadenza più volte prima di pensarlo.
( ) Che bisogna rispedire più in fretta per recuperare. | È ciò che fece crollare la rete nel 1986.
:::

::: domanda Fase responsabile dell'equità
Quale delle due fasi avvicina le finestre di due trasferimenti?
( ) Nessuna: decide la rete. | La rete si limita a buttare pacchetti.
(x) Il dimezzamento. | Chi ha di più perde di più.
( ) La crescita. | Aggiunge uno a entrambi, e la differenza resta.
:::

::: domanda Interventi su una pagina lenta
Un sito leggero, con un server lontano, impiega mezzo secondo ad aprirsi. Che cosa aiuta di più?
(x) Una copia della pagina in una città vicina. | Accorcia ogni andata e ritorno.
( ) Un computer più potente. | Sta aspettando, e aspetterebbe anche lui.
( ) Una linea di casa dieci volte più veloce. | La pagina è piccola, e il tempo passa in viaggio.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Più uno a ogni giro, metà a ogni perdita: una regola locale che divide il canale in parti uguali.
- Aggiungere conserva le differenze, dimezzare le dimezza.
- La velocità in regime va come $\tfrac1{R\sqrt p}$.
- Una pagina piccola costa andate e ritorno: contano la distanza e il numero di passi.
:::

**Prima di questa lezione**: [Trasmissione affidabile](unit:reti-3).

**Dopo questa lezione**: [Interrogazioni in SQL](unit:basi-di-dati-1).

**Per approfondire**: V. Jacobson e M. Karels, *Congestion Avoidance and Control*, 1988; D. Chiu e R. Jain, *Analysis of the Increase and Decrease Algorithms for Congestion Avoidance in Computer Networks*, 1989.
