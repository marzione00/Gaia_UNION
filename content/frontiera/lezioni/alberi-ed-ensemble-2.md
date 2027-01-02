---
unit: alberi-ed-ensemble-2
titolo: Criteri di suddivisione
sottotitolo: Misurare il disordine, e scegliere il taglio che lo riduce di più
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Dati del Titanic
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

::: previsione Scelta della prima suddivisione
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

::: lettura Tre misure del disordine
{"w":400,"h":226,"items":[{"t":"line","p":[50,107.0,380,107.0],"c":"muted","w":1},{"t":"line","p":[50,36,380,36],"c":"muted","w":1},{"t":"line","p":[50,178,386.6,178],"c":"muted","w":1.4},{"t":"line","p":[50,178,50,27.5],"c":"muted","w":1.4},{"t":"text","p":[42,112.0],"s":"0,5","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[42,41],"s":"1","size":13.5,"c":"muted","a":"end"},{"t":"poly","pts":[[50.0,178],[55.5,160.6],[61.0,148.1],[66.5,137.3],[72.0,127.8],[77.5,119.2],[83.0,111.4],[88.5,104.2],[94.0,97.6],[99.5,91.4],[105.0,85.7],[110.5,80.4],[116.0,75.5],[121.5,70.9],[127.0,66.7],[132.5,62.8],[138.0,59.2],[143.5,55.9],[149.0,52.9],[154.5,50.1],[160.0,47.6],[165.5,45.4],[171.0,43.4],[176.5,41.6],[182.0,40.1],[187.5,38.9],[193.0,37.8],[198.5,37.0],[204.0,36.5],[209.5,36.1],[215.0,36.0],[220.5,36.1],[226.0,36.5],[231.5,37.0],[237.0,37.8],[242.5,38.9],[248.0,40.1],[253.5,41.6],[259.0,43.4],[264.5,45.4],[270.0,47.6],[275.5,50.1],[281.0,52.9],[286.5,55.9],[292.0,59.2],[297.5,62.8],[303.0,66.7],[308.5,70.9],[314.0,75.5],[319.5,80.4],[325.0,85.7],[330.5,91.4],[336.0,97.6],[341.5,104.2],[347.0,111.4],[352.5,119.2],[358.0,127.8],[363.5,137.3],[369.0,148.1],[374.5,160.6],[380.0,178]],"c":"force","w":3.4,"parte":"h"},{"t":"poly","pts":[[50.0,178.0],[55.5,173.3],[61.0,168.8],[66.5,164.5],[72.0,160.3],[77.5,156.3],[83.0,152.4],[88.5,148.7],[94.0,145.2],[99.5,141.8],[105.0,138.6],[110.5,135.5],[116.0,132.6],[121.5,129.8],[127.0,127.2],[132.5,124.8],[138.0,122.5],[143.5,120.3],[149.0,118.4],[154.5,116.5],[160.0,114.9],[165.5,113.4],[171.0,112.0],[176.5,110.9],[182.0,109.8],[187.5,109.0],[193.0,108.3],[198.5,107.7],[204.0,107.3],[209.5,107.1],[215.0,107.0],[220.5,107.1],[226.0,107.3],[231.5,107.7],[237.0,108.3],[242.5,109.0],[248.0,109.8],[253.5,110.9],[259.0,112.0],[264.5,113.4],[270.0,114.9],[275.5,116.5],[281.0,118.4],[286.5,120.3],[292.0,122.5],[297.5,124.8],[303.0,127.2],[308.5,129.8],[314.0,132.6],[319.5,135.5],[325.0,138.6],[330.5,141.8],[336.0,145.2],[341.5,148.7],[347.0,152.4],[352.5,156.3],[358.0,160.3],[363.5,164.5],[369.0,168.8],[374.5,173.3],[380.0,178.0]],"c":"force2","w":3.4,"parte":"g"},{"t":"poly","pts":[[50,178],[215.0,107.0],[380,178]],"c":"force3","w":3,"parte":"e"},{"t":"text","p":[215.0,26],"s":"entropia","size":15.5,"c":"force","parte":"h"},{"t":"text","p":[215.0,97.0],"s":"Gini","size":15.5,"c":"force2","parte":"g"},{"t":"text","p":[215.0,143.9],"s":"quota di errori","size":15.5,"c":"force3","parte":"e"},{"t":"text","p":[50,198],"s":"0","size":13.5,"c":"muted"},{"t":"text","p":[215.0,198],"s":"0,5","size":13.5,"c":"muted"},{"t":"text","p":[380,198],"s":"1","size":13.5,"c":"muted"},{"t":"text","p":[215.0,218],"s":"quota della prima classe","size":14,"c":"muted"}]}
---
Con due classi le tre misure sono nulle agli estremi, dove il gruppo è puro, e massime a metà strada.

$$\parte{g}{G=1-\sum_kp_k^2}\qquad \parte{h}{H=-\sum_kp_k\log_2p_k}\qquad \parte{e}{E=1-\max_kp_k}$$

[g] indice di Gini : la probabilità che due estrazioni con reimmissione diano classi diverse
[h] entropia : le domande sì o no necessarie in media per indovinare la classe
[e] quota di errori : quanto si sbaglia rispondendo sempre la classe più frequente
:::

Tutte e tre valgono zero in un gruppo puro e sono massime quando le classi sono in parti uguali. Con due classi i massimi sono $\tfrac12$, $1$ e $\tfrac12$.

::: definizione Guadagno di una suddivisione
Una domanda divide un gruppo di $n$ casi in due, di $n_S$ e $n_D$ casi. Il suo guadagno è

$$\Delta=D(\text{gruppo})-\frac{n_S}n\,D(\text{sinistra})-\frac{n_D}n\,D(\text{destra}),$$

dove $D$ è la misura scelta.
:::

Se $D$ è l'entropia, $\Delta$ è l'**informazione** che la risposta dà sulla classe, in bit.

**Come cresce un albero.** Per ogni misura si ordinano i dati e si prova ogni soglia a metà fra due valori vicini. Si tiene la domanda con il guadagno più alto, si divide il gruppo, si ripete nei due pezzi. È una strategia **golosa**: sceglie il meglio adesso, senza guardare avanti. Trovare l'albero più piccolo in assoluto richiederebbe di provarne troppi.

::: legge Segno del guadagno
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

::: approfondimento Corrado Gini e l'indice di disordine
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

::: esempio Guadagno di Gini per il sesso
Con $711$ salvi su $2201$, calcola il guadagno di Gini di «era una donna?».

**Le quote.** Donne: $q=\tfrac{344}{470}\approx 0{,}732$. Uomini: $r=\tfrac{367}{1731}\approx 0{,}212$. Peso delle donne: $a=\tfrac{470}{2201}\approx 0{,}2135$.

**Il guadagno.** $2\cdot0{,}2135\cdot0{,}7865\cdot0{,}520^2\approx 0{,}0908$.

**La lettura.** Rispondendo «si salvò» per le donne e «morì» per gli uomini si sbaglia $126+367=493$ volte, il $22{,}4\%$. Senza domande si sbagliava il $32{,}3\%$.
:::

::: esempio Limite della quota di errori come criterio
Ottanta casi, quaranta per classe. La domanda A dà gruppi $(30,10)$ e $(10,30)$. La domanda B dà $(20,40)$ e $(20,0)$. Quale preferiscono le tre misure?

**Gli errori.** $20$ su $80$ in entrambi i casi: pareggio.

**Gini.** A: da $0{,}5$ a $0{,}375$. B: da $0{,}5$ a $\tfrac{60}{80}\cdot\tfrac49=0{,}333$. Vince B.

**La lettura.** B ha già finito il lavoro su venti casi. Gini e l'entropia premiano i pezzi puri, la quota di errori li ignora: per questo si usa di rado per crescere, e spesso per potare.
:::

::: esempio Scelta della soglia sui petali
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

::: errore Variabile con molti valori distinti
Il numero di biglietto divide i passeggeri uno per uno: guadagno massimo e valore nullo per chiunque altro. Una misura con molti valori offre molte soglie, e fra tante una va bene per caso. Le colonne identificative si tolgono prima.
:::

::: errore Guadagni riferiti a nodi diversi
$0{,}106$ fra le donne sembra più di $0{,}091$ fra tutti. Il primo riguarda $470$ persone su $2201$: sul totale pesa $0{,}106\cdot\tfrac{470}{2201}\approx 0{,}023$.
:::

::: errore Guadagno trascurabile creduto reale
Con trenta casi una domanda a caso guadagna in media $\tfrac1{60\ln2}\approx 0{,}024$ bit, e la migliore di molte ben di più. Un guadagno va confrontato con ciò che farebbe la sorte.
:::

## Esercizi {#esercizi}

::: esercizio Gini, entropia ed errore di tre gruppi [base]
Calcola Gini, entropia e quota di errori per i gruppi $(10,0)$, $(5,5)$, $(8,2)$.
>>> soluzione
**I primi due.** $0$, $0$, $0$. Poi $0{,}5$, $1$ bit, $0{,}5$.
---
**Il terzo.** $G=1-0{,}64-0{,}04=0{,}32$; $H=-0{,}8\log_20{,}8-0{,}2\log_20{,}2\approx 0{,}722$; $E=0{,}2$.
:::

::: esercizio Confronto fra due suddivisioni [base]
Un gruppo $(20,20)$ si divide in $(18,6)$ e $(2,14)$, oppure in $(20,12)$ e $(0,8)$. Quale domanda guadagna di più, con Gini?
>>> soluzione
**La prima.** $a=0{,}6$, $q=0{,}75$, $r=0{,}125$: $2\cdot0{,}6\cdot0{,}4\cdot0{,}625^2=0{,}1875$.
---
**La seconda.** $a=0{,}8$, $q=0{,}625$, $r=0$: $2\cdot0{,}8\cdot0{,}2\cdot0{,}625^2=0{,}125$. Vince la prima.
:::

::: esercizio Formula del guadagno con due classi [medio]
Con due classi mostra che $G=2p(1-p)$, e che il guadagno è $2a(1-a)(q-r)^2$. Quando è massimo?
>>> soluzione
**Gini.** $1-p^2-(1-p)^2=2p-2p^2$.
---
**Il guadagno.** $2\big[p-p^2-a(q-q^2)-(1-a)(r-r^2)\big]$. I termini lineari si cancellano, e $aq^2+(1-a)r^2-(aq+(1-a)r)^2=a(1-a)(q-r)^2$.
---
**Il massimo** è $\tfrac12$, con $a=\tfrac12$, $q=1$, $r=0$: due metà pure.
:::

::: esercizio Significatività di un guadagno [medio]
Con $100$ casi una domanda guadagna $0{,}03$ bit. È più di quanto farebbe la sorte, al livello del $5\%$? E con $1000$ casi? E se la domanda è la migliore fra venti domande indipendenti?
>>> soluzione
**Cento casi.** $2\cdot100\cdot\ln2\cdot0{,}03\approx 4{,}16$, contro la soglia $3{,}84$ di $\chi^2_1$: appena oltre.
---
**Mille casi.** $41{,}6$: lontanissimo dalla sorte.
---
**La migliore di venti.** Con $100$ casi il valore $4{,}16$ ha probabilità $0{,}041$ per ciascuna; che almeno una lo superi, $1-0{,}959^{20}\approx 0{,}57$. Può benissimo essere fortuna.
:::

::: esercizio Interazione senza guadagno iniziale [avanzato]
Quattro punti: $(0,0)$ e $(1,1)$ di classe A, $(0,1)$ e $(1,0)$ di classe B, con cento copie ciascuno. Quanto guadagna la prima domanda su $x$? E su $y$? E una seconda domanda, dopo la prima? Che cosa insegna sul fermarsi quando il guadagno è piccolo?
>>> soluzione
**La prima domanda.** Su $x$: ogni pezzo contiene cento A e cento B, come il gruppo intero. Guadagno zero. Lo stesso su $y$.
---
**La seconda.** Dentro ogni pezzo, la domanda sull'altra misura separa del tutto: il guadagno è $\tfrac12$, il massimo.
---
**La lezione.** Chi si ferma quando il guadagno è piccolo si perde un albero perfetto con due domande. Per questo si preferisce crescere molto e potare dopo.
:::

## Hai capito? {#domande}

::: domanda Guadagno di un gruppo piccolo
Una domanda isola $3$ casi su $1000$, tutti della stessa classe. Il suo guadagno è alto?
( ) Sì, perché il pezzo è puro. | La purezza conta in proporzione ai casi che riguarda.
(x) No: il pezzo pesa tre millesimi, e l'altro resta mescolato come prima. | Nella formula breve il fattore $a(1-a)$ vale circa $0{,}003$.
( ) Dipende dalla misura del disordine. | Gini ed entropia pesano entrambe i pezzi con il numero di casi.
:::

::: domanda Variabile con guadagno nullo alla radice
Una misura ha guadagno zero alla radice. Puoi toglierla dai dati?
( ) Sì, se i dati sono molti. | Il numero dei dati rende più sicura la stima, e la scacchiera resta tale.
( ) Sì: se da sola tace, è inutile. | La scacchiera è il controesempio: ogni misura da sola tace, insieme dicono tutto.
(x) No: può servire dopo un'altra domanda. | Il guadagno guarda un passo solo.
:::

::: domanda Interpretazione della prima suddivisione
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

**Prima di questa lezione**: [Alberi di decisione](unit:alberi-ed-ensemble-1); [Sorpresa ed entropia](unit:entropia-e-informazione-1).

**Dopo questa lezione**: [Foreste casuali](unit:alberi-ed-ensemble-3).

**Per approfondire**: J. R. Quinlan, «Induction of Decision Trees», *Machine Learning*, 1986; T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, capitolo 9.
