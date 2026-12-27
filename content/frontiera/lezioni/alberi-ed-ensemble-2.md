---
unit: alberi-ed-ensemble-2
titolo: Quanto vale una domanda
sottotitolo: Misurare il disordine, e scegliere il taglio che lo riduce di più
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Chi si salvò dal Titanic
Il registro del Titanic elenca $2201$ persone, con classe, sesso ed età. Se ne salvarono $711$. Puoi fare una domanda sola su ciascuna persona, e poi devi dire se si salvò. Quale domanda scegli?
:::

Per rispondere bisogna dare un voto alle domande. Una buona domanda separa le risposte: dopo, in ogni gruppo quasi tutti hanno avuto la stessa sorte. Occorre dunque misurare quanto un gruppo è **mescolato**.

## L'idea in parole {#idea}

::: idea Due biglie dal sacchetto
Un sacchetto contiene biglie rosse e blu. Ne peschi una, la rimetti, ne peschi un'altra. Se il sacchetto ha un solo colore, le due biglie sono sempre uguali. Se i colori sono metà e metà, sono diverse una volta su due. La probabilità di pescare due colori diversi misura il disordine del sacchetto.
:::

Una domanda divide il sacchetto in due sacchetti più piccoli. Vale quanto cala, in media, il disordine.

L'analogia ha due limiti.

- Il voto guarda un passo solo. Una domanda che da sola non ordina nulla può preparare la strada a quella dopo.
- Con pochi dati anche una domanda inutile, per caso, ordina un po'.

## L'esperimento guidato {#esperimento}

::: previsione Classe, sesso o età?
Sui dati del Titanic, quale domanda riduce di più il disordine fra salvi e morti?
( ) Era un bambino?
( ) Viaggiava in prima classe?
(x) Era una donna?
( ) Faceva parte dell'equipaggio?
>>> esito
Si salvarono $344$ donne su $470$ e $367$ uomini su $1731$. La prima classe conta circa un terzo di tanto. L'età pochissimo, perché i bambini erano soltanto $109$: una domanda che riguarda pochi casi può ordinare poco.
:::

::: laboratorio alberi
{"vista":"taglio"}
---
Muovi la soglia sui petali e cerca a mano il guadagno più alto. Cambia misura del disordine: la soglia migliore resta la stessa?
:::

## Il formalismo {#formalismo}

In un gruppo le classi compaiono con quote $p_1,\dots,p_K$.

::: definizione Tre misure del disordine
$$\parte{g}{G=1-\sum_kp_k^2}\qquad \parte{h}{H=-\sum_kp_k\log_2p_k}\qquad \parte{e}{E=1-\max_kp_k}$$

[g] indice di Gini : la probabilità che due estrazioni con reimmissione diano classi diverse
[h] entropia : le domande sì o no necessarie in media per indovinare la classe
[e] quota di errori : quanto si sbaglia rispondendo sempre la classe più frequente
:::

Tutte e tre valgono zero in un gruppo puro e sono massime quando le classi sono in parti uguali. Con due classi i massimi sono $\tfrac12$, $1$ e $\tfrac12$.

::: definizione Guadagno di una domanda
Una domanda divide un gruppo di $n$ casi in due, di $n_S$ e $n_D$ casi. Il suo guadagno è

$$\Delta=D(\text{gruppo})-\frac{n_S}n\,D(\text{sinistra})-\frac{n_D}n\,D(\text{destra}),$$

dove $D$ è la misura scelta.
:::

Se $D$ è l'entropia, $\Delta$ è l'**informazione** che la risposta dà sulla classe, in bit.

**Come cresce un albero.** Per ogni misura si ordinano i dati e si prova ogni soglia a metà fra due valori vicini. Si tiene la domanda con il guadagno più alto, si divide il gruppo, si ripete nei due pezzi. È una strategia **golosa**: sceglie il meglio adesso, senza guardare avanti. Trovare l'albero più piccolo in assoluto richiederebbe di provarne troppi.

::: legge Una domanda non fa mai danno
Con Gini e con l'entropia il guadagno è sempre $\ge0$, ed è zero soltanto se i due pezzi hanno le stesse quote del gruppo.
:::

| domanda | guadagno di Gini | informazione, in bit |
|---|---|---|
| era una donna? | $0{,}0908$ | $0{,}142$ |
| prima o seconda classe? | $0{,}0317$ | $0{,}050$ |
| prima classe? | $0{,}0315$ | $0{,}049$ |
| equipaggio? | $0{,}0094$ | $0{,}016$ |
| terza classe? | $0{,}0047$ | $0{,}008$ |
| un bambino? | $0{,}0042$ | $0{,}006$ |

**Che cosa succede dopo.** Fra le donne la domanda migliore diventa «terza classe?»: si salvarono $90$ su $196$ in terza e $254$ su $274$ altrove. Fra gli uomini è «un bambino?», con un guadagno minuscolo. Lo stesso dato vale molto o poco secondo il ramo in cui lo si chiede: un albero scopre da solo queste **interazioni**.

::: approfondimento Un indice italiano, un metodo nato sulla scacchiera
Nel $1912$ Corrado Gini pubblicò *Variabilità e mutabilità*, un saggio su come misurare la diversità in un insieme di persone o di cose. Il suo nome è rimasto a due indici: uno descrive la disuguaglianza dei redditi, l'altro la mescolanza delle categorie, che usiamo qui. L'entropia entrò negli alberi con Ross Quinlan, alla fine degli anni settanta. Il suo programma ID3 doveva decidere se una posizione di un finale di scacchi, torre contro cavallo, fosse persa. Da una grande raccolta di posizioni ricavava un albero di domande che le classificava tutte.
:::

## Le dimostrazioni {#dimostrazione}

**Il guadagno è positivo o nullo.** Siano $q_k$ e $r_k$ le quote nei due pezzi, con pesi $a$ e $1-a$. Allora $p_k=aq_k+(1-a)r_k$. Le funzioni $1-\sum p_k^2$ e $-\sum p_k\log_2p_k$ sono strettamente concave, quindi

$$D(p)\ \ge\ a\,D(q)+(1-a)\,D(r),$$

con uguaglianza solo se $q=r$. $\square$

**Una formula breve per Gini.** Con due classi e $D(p)=2p(1-p)$, sostituendo $p=aq+(1-a)r$ resta

$$\Delta=2a(1-a)(q-r)^2.$$

Il guadagno cresce con la distanza fra le due quote, ed è frenato quando uno dei pezzi è piccolo. $\square$

**Quanto guadagna il caso.** Se la domanda è inutile, $2n\ln2\cdot\Delta_H$ segue circa una legge $\chi^2$ con un grado di libertà, e vale in media $1$. Con $n$ casi una domanda a caso guadagna circa $\tfrac1{2n\ln2}$ bit. $\square$

## Esempi svolti {#esempi}

::: esempio Il conto del Titanic
Con $711$ salvi su $2201$, calcola il guadagno di Gini di «era una donna?».

**Le quote.** Donne: $q=\tfrac{344}{470}\approx 0{,}732$. Uomini: $r=\tfrac{367}{1731}\approx 0{,}212$. Peso delle donne: $a=\tfrac{470}{2201}\approx 0{,}2135$.

**Il guadagno.** $2\cdot0{,}2135\cdot0{,}7865\cdot0{,}520^2\approx 0{,}0908$.

**La lettura.** Rispondendo «si salvò» per le donne e «morì» per gli uomini si sbaglia $126+367=493$ volte, il $22{,}4\%$. Senza domande si sbagliava il $32{,}3\%$.
:::

::: esempio Perché contare gli errori è miope
Ottanta casi, quaranta per classe. La domanda A dà gruppi $(30,10)$ e $(10,30)$. La domanda B dà $(20,40)$ e $(20,0)$. Quale preferiscono le tre misure?

**Gli errori.** $20$ su $80$ in entrambi i casi: pareggio.

**Gini.** A: da $0{,}5$ a $0{,}375$. B: da $0{,}5$ a $\tfrac{60}{80}\cdot\tfrac49=0{,}333$. Vince B.

**La lettura.** B ha già finito il lavoro su venti casi. Gini e l'entropia premiano i pezzi puri, la quota di errori li ignora: per questo si usa di rado per crescere, e spesso per potare.
:::

::: esempio I petali, soglia per soglia
Fra cinquanta *versicolor* e cinquanta *virginica*, la domanda «larghezza $\le1{,}75$?» dà $(49,5)$ e $(1,45)$; «lunghezza $\le4{,}75$?» dà $(44,1)$ e $(6,49)$. Quanto guadagnano, con Gini?

**La prima.** $a=0{,}54$, $q=\tfrac{49}{54}$, $r=\tfrac1{46}$: $2\cdot0{,}54\cdot0{,}46\cdot0{,}8857^2\approx 0{,}390$.

**La seconda.** $a=0{,}45$, $q=\tfrac{44}{45}$, $r=\tfrac6{55}$: circa $0{,}374$.

**La lettura.** La differenza è di sedici millesimi. Con altri cento fiori l'ordine potrebbe rovesciarsi.
:::

```python Le domande del Titanic
from math import log2
# classe, età, sesso: (morti, salvi)
T = {("1", "a", "m"): (118, 57), ("1", "b", "m"): (0, 5), ("1", "a", "f"): (4, 140), ("1", "b", "f"): (0, 1),
     ("2", "a", "m"): (154, 14), ("2", "b", "m"): (0, 11), ("2", "a", "f"): (13, 80), ("2", "b", "f"): (0, 13),
     ("3", "a", "m"): (387, 75), ("3", "b", "m"): (35, 13), ("3", "a", "f"): (89, 76), ("3", "b", "f"): (17, 14),
     ("0", "a", "m"): (670, 192), ("0", "a", "f"): (3, 20)}

def conta(chi):
    v = [n for k, n in T.items() if chi(k)]
    return sum(a for a, _ in v), sum(b for _, b in v)

def H(c):
    return -sum(v / sum(c) * log2(v / sum(c)) for v in c if v)

def guadagno(dentro, domanda):
    g = conta(dentro)
    s = conta(lambda k: dentro(k) and domanda(k))
    d = (g[0] - s[0], g[1] - s[1])
    return H(g) - (sum(s) * H(s) + sum(d) * H(d)) / sum(g)

domande = {"donna": lambda k: k[2] == "f", "bambino": lambda k: k[1] == "b",
           "prima": lambda k: k[0] == "1", "terza": lambda k: k[0] == "3"}
gruppi = {"tutti": lambda k: True, "donne": lambda k: k[2] == "f", "uomini": lambda k: k[2] == "m"}
for nome, chi in gruppi.items():
    v = {d: guadagno(chi, f) for d, f in domande.items() if not (d == "donna" and nome != "tutti")}
    print(f"{nome:9}", conta(chi), {d: round(g, 4) for d, g in v.items()})
>>> uscita
tutti     (1490, 711) {'donna': 0.1424, 'bambino': 0.0064, 'prima': 0.0485, 'terza': 0.008}
donne     (126, 344) {'bambino': 0.0044, 'prima': 0.1223, 'terza': 0.2039}
uomini    (1364, 367) {'bambino': 0.0081, 'prima': 0.0079, 'terza': 0.0029}
```

Il programma rifà le prime due righe di un albero: una domanda per tutti, poi una per ogni ramo. Ripetendo si avrebbe l'albero intero.

## Gli errori tipici {#errori}

::: errore Premiare la colonna con mille valori
Il numero di biglietto divide i passeggeri uno per uno: guadagno massimo e valore nullo per chiunque altro. Una misura con molti valori offre molte soglie, e fra tante una va bene per caso. Le colonne identificative si tolgono prima.
:::

::: errore Confrontare guadagni di nodi diversi
$0{,}106$ fra le donne sembra più di $0{,}091$ fra tutti. Il primo riguarda $470$ persone su $2201$: sul totale pesa $0{,}106\cdot\tfrac{470}{2201}\approx 0{,}023$.
:::

::: errore Trattare un guadagno minuscolo come una scoperta
Con trenta casi una domanda a caso guadagna in media $\tfrac1{60\ln2}\approx 0{,}024$ bit, e la migliore di molte ben di più. Un guadagno va confrontato con ciò che farebbe la sorte.
:::

## Esercizi {#esercizi}

::: esercizio Tre gruppi [base]
Calcola Gini, entropia e quota di errori per i gruppi $(10,0)$, $(5,5)$, $(8,2)$.
>>> soluzione
**I primi due.** $0$, $0$, $0$. Poi $0{,}5$, $1$ bit, $0{,}5$.
---
**Il terzo.** $G=1-0{,}64-0{,}04=0{,}32$; $H=-0{,}8\log_20{,}8-0{,}2\log_20{,}2\approx 0{,}722$; $E=0{,}2$.
:::

::: esercizio La domanda migliore [base]
Un gruppo $(20,20)$ si divide in $(18,6)$ e $(2,14)$, oppure in $(20,12)$ e $(0,8)$. Quale domanda guadagna di più, con Gini?
>>> soluzione
**La prima.** $a=0{,}6$, $q=0{,}75$, $r=0{,}125$: $2\cdot0{,}6\cdot0{,}4\cdot0{,}625^2=0{,}1875$.
---
**La seconda.** $a=0{,}8$, $q=0{,}625$, $r=0$: $2\cdot0{,}8\cdot0{,}2\cdot0{,}625^2=0{,}125$. Vince la prima.
:::

::: esercizio Dimostrare la formula breve [medio]
Con due classi mostra che $G=2p(1-p)$, e che il guadagno è $2a(1-a)(q-r)^2$. Quando è massimo?
>>> soluzione
**Gini.** $1-p^2-(1-p)^2=2p-2p^2$.
---
**Il guadagno.** $2\big[p-p^2-a(q-q^2)-(1-a)(r-r^2)\big]$. I termini lineari si cancellano, e $aq^2+(1-a)r^2-(aq+(1-a)r)^2=a(1-a)(q-r)^2$.
---
**Il massimo** è $\tfrac12$, con $a=\tfrac12$, $q=1$, $r=0$: due metà pure.
:::

::: esercizio Guadagno o fortuna? [medio]
Con $100$ casi una domanda guadagna $0{,}03$ bit. È più di quanto farebbe la sorte, al livello del $5\%$? E con $1000$ casi? E se la domanda è la migliore fra venti domande indipendenti?
>>> soluzione
**Cento casi.** $2\cdot100\cdot\ln2\cdot0{,}03\approx 4{,}16$, contro la soglia $3{,}84$ di $\chi^2_1$: appena oltre.
---
**Mille casi.** $41{,}6$: lontanissimo dalla sorte.
---
**La migliore di venti.** Con $100$ casi il valore $4{,}16$ ha probabilità $0{,}041$ per ciascuna; che almeno una lo superi, $1-0{,}959^{20}\approx 0{,}57$. Può benissimo essere fortuna.
:::

::: esercizio La scacchiera [avanzato]
Quattro punti: $(0,0)$ e $(1,1)$ di classe A, $(0,1)$ e $(1,0)$ di classe B, con cento copie ciascuno. Quanto guadagna la prima domanda su $x$? E su $y$? E una seconda domanda, dopo la prima? Che cosa insegna sul fermarsi quando il guadagno è piccolo?
>>> soluzione
**La prima domanda.** Su $x$: ogni pezzo contiene cento A e cento B, come il gruppo intero. Guadagno zero. Lo stesso su $y$.
---
**La seconda.** Dentro ogni pezzo, la domanda sull'altra misura separa del tutto: il guadagno è $\tfrac12$, il massimo.
---
**La lezione.** Chi si ferma quando il guadagno è piccolo si perde un albero perfetto con due domande. Per questo si preferisce crescere molto e potare dopo.
:::

## Hai capito? {#domande}

::: domanda Un pezzo puro, piccolissimo
Una domanda isola $3$ casi su $1000$, tutti della stessa classe. Il suo guadagno è alto?
( ) Sì, perché il pezzo è puro. | La purezza conta in proporzione ai casi che riguarda.
(x) No: il pezzo pesa tre millesimi, e l'altro resta mescolato come prima. | Nella formula breve il fattore $a(1-a)$ vale circa $0{,}003$.
( ) Dipende dalla misura del disordine. | Gini ed entropia pesano entrambe i pezzi con il numero di casi.
:::

::: domanda Guadagno zero
Una misura ha guadagno zero alla radice. Puoi toglierla dai dati?
( ) Sì, se i dati sono molti. | Il numero dei dati rende più sicura la stima, e la scacchiera resta tale.
( ) Sì: se da sola tace, è inutile. | La scacchiera è il controesempio: ogni misura da sola tace, insieme dicono tutto.
(x) No: può servire dopo un'altra domanda. | Il guadagno guarda un passo solo.
:::

::: domanda Che cosa dice l'albero del Titanic
La prima domanda dell'albero è il sesso. Che cosa si può concludere?
( ) Che su ogni nave accade lo stesso. | I dati vengono da un naufragio solo, con le sue regole e il suo tempo.
(x) Che in quei dati il sesso è la singola informazione che più aiuta a prevedere la sorte. | È una frase su questa previsione, con queste colonne.
( ) Che la classe non contava. | Nel ramo delle donne la classe è decisiva: $46\%$ di salve in terza, $93\%$ altrove.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il disordine di un gruppo si misura con Gini o con l'entropia: zero se è puro, massimo se le classi sono pari.
- Una domanda vale quanto cala il disordine medio; con due classi il guadagno di Gini è $2a(1-a)(q-r)^2$.
- La scelta è golosa: un guadagno nullo adesso può nascondere un guadagno grande dopo.
- Con molte soglie da provare, un guadagno piccolo può venire dalla sorte.
:::

**Dati**: R. J. Dawson, «The “Unusual Episode” Data Revisited», *Journal of Statistics Education*, 1995.

**Prima di questa lezione**: [Venti domande ai dati](unit:alberi-ed-ensemble-1); [Quante domande servono](unit:entropia-e-informazione-1).

**Dopo questa lezione**: [Il parere di molti](unit:alberi-ed-ensemble-3).

**Per approfondire**: J. R. Quinlan, «Induction of Decision Trees», *Machine Learning*, 1986; T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, capitolo 9.
