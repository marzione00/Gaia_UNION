---
unit: induzione-e-ricorrenze-4
titolo: Ammortamenti, tassellazioni, popolazioni
sottotitolo: Scrivere una ricorrenza guardando l'ultimo passo, e lasciare che dica quanto si paga, quanti modi ci sono, quanto si cresce
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ammortamento di un prestito
Una banca presta $150\,000$ euro al $3\%$ annuo, da restituire in $25$ anni con rate mensili tutte uguali. Dividendo il capitale per $300$ mesi la rata sarebbe $500$ euro. Quanto si paga davvero, e perché tanto di più?
:::

Ogni mese accadono due cose: il debito cresce dello $0{,}25\%$ e diminuisce della rata. Il debito di un mese dipende soltanto da quello del mese prima, quindi c'è una ricorrenza, e le ricorrenze si sanno risolvere. Lo stesso succede con problemi lontanissimi dal denaro: in quanti modi si pavimenta un corridoio, quante password evitano due simboli vicini, come cresce una popolazione. Il lavoro vero è trovare la regola, e c'è un trucco che funziona quasi sempre.

## L'idea in parole {#idea}

::: idea Guardare l'ultimo passo
Per contare o calcolare qualcosa di lunghezza $n$, ci si chiede **come può finire**. I casi finali sono pochi, e tolto l'ultimo pezzo resta lo stesso problema, più corto. Si scrive la regola sommando i casi, si controllano i primi valori a mano, e si risolve.
:::

Per sapere in quanti modi si arriva a una piazza basta sapere da quali vie vi si entra, e in quanti modi si arriva all'inizio di ciascuna. Chi conta così evita di seguire ogni percorso dalla partenza.

L'analogia ha due limiti.

- Le vie devono essere distinte: un percorso contato sia da una via sia da un'altra darebbe un totale troppo grande.
- Il metodo dà una regola, e il significato dei primi termini va deciso a parte. Il caso di lunghezza zero ha spesso **un** modo, quello di non fare niente.

## L'esperimento guidato {#esperimento}

::: previsione Salite di una scala a passi di uno o due
Una scala ha $10$ gradini. A ogni passo se ne sale uno, oppure due. In quanti modi si può salire?
( ) $10$
( ) $55$
(x) $89$
( ) $1024$
>>> esito
L'ultimo passo è da uno o da due. Nel primo caso si era sul gradino $9$, nel secondo sull'$8$: $s_{10}=s_9+s_8$. Con $s_0=s_1=1$ si trova $1,1,2,3,5,8,13,21,34,55,89$. Sono i numeri di Fibonacci, spostati di un posto. Con $1024=2^{10}$ si conterebbero dieci scelte libere, e qui i passi hanno lunghezze diverse.
:::

::: laboratorio ricorrenze
{"vista":"lineare","p":1,"q":1,"inizio":[1,1],"quanti":11,"scelte":[{"nome":"scala, passi da 1 e 2","p":1,"q":1,"inizio":[1,1],"quanti":11},{"nome":"corridoio 2 × n","p":1,"q":2,"inizio":[1,1],"quanti":11},{"nome":"conigli longevi e pochi piccoli","p":0.5,"q":1,"inizio":[1,1],"quanti":16}]}
---
Il secondo esempio conta i modi di coprire un corridoio alto $2$ e lungo $n$ con tessere $2\times1$ in piedi, coppie di tessere sdraiate, e piastre $2\times2$. Perché il secondo peso è $2$? Nel terzo cambia il primo peso: per quale valore la popolazione smette di crescere?
:::

Nel corridoio l'ultimo tratto è una tessera in piedi, che lascia $n-1$, oppure un quadrato $2\times2$ riempito in **due** modi, che lascia $n-2$: $c_n=c_{n-1}+2c_{n-2}$. La formula è $c_n=\tfrac{2^{n+1}+(-1)^n}3$, e la crescita raddoppia a ogni passo. Nel terzo esempio la radice dominante vale $1$ quando il primo peso è zero, e allora i termini si ripetono.

## Il formalismo {#formalismo}

Il debito. Sia $D_n$ il debito dopo $n$ rate, $i$ il tasso mensile, $R$ la rata.

::: legge Ammortamento a rata costante
$D_n=(1+i)D_{n-1}-R$, quindi $D_n=\dfrac Ri+\left(D_0-\dfrac Ri\right)(1+i)^n$. Imponendo $D_N=0$: $\;R=\dfrac{D_0\,i}{1-(1+i)^{-N}}$.
:::

È una ricorrenza del primo ordine con punto fisso $\tfrac Ri$: il debito per cui la rata paga esattamente gli interessi, e niente altro. Partendo sotto, il debito se ne allontana sempre più in fretta, verso il basso.

::: lettura Dove va la rata
{"w":420,"h":236,"items":[{"t":"poly","pts":[[44,38],[384,38],[384,188],[44,188]],"close":true,"c":"force","w":2.6,"parte":"r"},{"t":"poly","pts":[[44.0,108.9],[50.8,110.0],[57.6,111.1],[64.4,112.2],[71.2,113.3],[78.0,114.4],[84.8,115.6],[91.6,116.8],[98.4,118.0],[105.2,119.2],[112.0,120.4],[118.8,121.6],[125.6,122.9],[132.4,124.2],[139.2,125.5],[146.0,126.8],[152.8,128.1],[159.6,129.5],[166.4,130.9],[173.2,132.3],[180.0,133.7],[186.8,135.1],[193.6,136.6],[200.4,138.1],[207.2,139.6],[214.0,141.1],[220.8,142.7],[227.6,144.3],[234.4,145.9],[241.2,147.5],[248.0,149.2],[254.8,150.8],[261.6,152.5],[268.4,154.3],[275.2,156.0],[282.0,157.8],[288.8,159.6],[295.6,161.5],[302.4,163.3],[309.2,165.2],[316.0,167.1],[322.8,169.1],[329.6,171.1],[336.4,173.1],[343.2,175.1],[350.0,177.2],[356.8,179.3],[363.6,181.4],[370.4,183.6],[377.2,185.8],[384.0,187.6]],"c":"force2","w":3,"parte":"i"},{"t":"text","p":[118,160],"s":"interessi","c":"force2","size":17,"parte":"i"},{"t":"text","p":[260,84],"s":"riduce il debito","c":"force3","size":17,"parte":"c"},{"t":"text","p":[214.0,28],"s":"rata costante","c":"force","size":15,"parte":"r"},{"t":"line","p":[57.6,40.0,57.6,109.1],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[84.8,40.0,84.8,113.6],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[112.0,40.0,112.0,118.4],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[139.2,40.0,139.2,123.5],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[166.4,40.0,166.4,128.9],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[193.6,96,193.6,134.6],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[220.8,96,220.8,140.7],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[248.0,96,248.0,147.2],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[275.2,96,275.2,154.0],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[302.4,96,302.4,161.3],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[329.6,96,329.6,169.1],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"line","p":[356.8,40.0,356.8,177.3],"c":"force3","w":1.6,"dash":true,"parte":"c"},{"t":"text","p":[44.0,208],"s":"0","c":"muted","size":14},{"t":"text","p":[112.0,208],"s":"5","c":"muted","size":14},{"t":"text","p":[180.0,208],"s":"10","c":"muted","size":14},{"t":"text","p":[248.0,208],"s":"15","c":"muted","size":14},{"t":"text","p":[316.0,208],"s":"20","c":"muted","size":14},{"t":"text","p":[384.0,208],"s":"25","c":"muted","size":14},{"t":"text","p":[214.0,228],"s":"anni","c":"muted","size":14}]}
---
$$\parte{r}{R}=\parte{i}{i\,D_{n-1}}+\parte{c}{\big(D_{n-1}-D_n\big)}$$

[r] $R$ : la rata, sempre uguale: l'altezza del rettangolo
[i] $i\,D_{n-1}$ : gli interessi del mese, sul debito che resta: calano
[c] $D_{n-1}-D_n$ : la parte che riduce il debito: cresce come $(1+i)^n$
:::

Contare i modi. La regola dell'ultimo passo produce ricorrenze di ordine diverso, secondo quanto indietro guardano i casi finali.

| Problema | Come può finire | Regola |
|---|---|---|
| parole di $0$ e $1$ senza due $1$ vicini | con $0$, oppure con $01$ | $w_n=w_{n-1}+w_{n-2}$ |
| scala a passi da $1$, $2$, $3$ | con uno dei tre passi | $s_n=s_{n-1}+s_{n-2}+s_{n-3}$ |
| $n$ lettere nelle buste, tutte sbagliate | la lettera $n$ scambiata con un'altra, o in catena | $d_n=(n-1)(d_{n-1}+d_{n-2})$ |
| confronti per ordinare $n$ elementi per fusione | fondere due metà | $T(n)=2\,T(n/2)+n$ |

Nell'ultima riga l'indice si dimezza, invece di diminuire di uno. Si riporta al caso noto ponendo $n=2^k$ e $b_k=T(2^k)$: allora $b_k=2b_{k-1}+2^k$, e la soluzione $b_k=k\,2^k$ dà $T(n)=n\log_2n$. Il numero delle divisioni a metà, $\log_2n$, moltiplica il lavoro di un livello.

::: approfondimento Problema dei conigli di Fibonacci
Nel *Liber abaci*, scritto nel 1202, Leonardo Pisano chiede quante coppie di conigli si avranno in un anno partendo da una, se ogni coppia ne genera un'altra ogni mese a partire dal secondo mese di vita, e nessuna muore. Le coppie del mese $n$ sono quelle del mese prima, più una nuova per ciascuna coppia che c'era già due mesi prima: ecco la regola. Il modello è ingenuo di proposito, e basta poco per renderlo utile. Si dividono gli individui in classi di età, a ciascuna si danno una fertilità e una probabilità di sopravvivere, e il conto diventa una moltiplicazione per una matrice, introdotta da Patrick Leslie negli anni Quaranta. L'autovalore più grande dice se la popolazione cresce o si estingue, e l'autovettore la proporzione stabile fra giovani e adulti. I demografi e i biologi che proteggono le specie rare usano ancora questo schema. I matematici indiani conoscevano la stessa successione molti secoli prima, contando i versi composti di sillabe brevi e lunghe: è il problema della scala a passi da uno e da due.
:::

## Le dimostrazioni {#dimostrazione}

**La formula del debito.** Da $x=(1+i)x-R$ si ricava il punto fisso $x=\tfrac Ri$. Lo scarto $e_n=D_n-\tfrac Ri$ soddisfa $e_n=(1+i)e_{n-1}$, quindi $e_n=(1+i)^ne_0$. Ponendo $D_N=0$: $\tfrac Ri\big((1+i)^N-1\big)=D_0(1+i)^N$, e dividendo per $(1+i)^N$ si trova $R$. $\square$

**Le buste sbagliate.** La lettera $n$ finisce in una busta $j\neq n$: $n-1$ scelte. Se la lettera $j$ va nella busta $n$, le due si sono scambiate e restano $n-2$ lettere da sbagliare: $d_{n-2}$ modi. Altrimenti la lettera $j$ deve evitare la busta $n$, che per lei fa le veci della sua: restano $n-1$ lettere, ciascuna con una busta vietata, $d_{n-1}$ modi. $\square$

## Esempi svolti {#esempi}

::: esempio Calcolo di una rata costante
$D_0=150\,000$, $i=0{,}0025$, $N=300$.

**La rata.** $\dfrac{375}{1-1{,}0025^{-300}}\approx711{,}32$ euro.

**Il totale.** $300$ rate fanno circa $213\,395$ euro: $63\,395$ di interessi.

**La prima rata.** Gli interessi del primo mese sono $375$ euro, più di metà della rata. Dopo un anno il debito è sceso a circa $145\,908$.

**La soglia.** Con una rata di $375$ euro il debito resterebbe fermo per sempre.
:::

::: esempio Parole binarie prive di uni consecutivi
Quante parole di $n$ cifre binarie evitano due $1$ consecutivi? E quante sono, su tutte, per $n=10$?

**La regola.** Finisce con $0$: il resto è una qualsiasi parola buona di $n-1$ cifre. Finisce con $1$: prima c'è uno $0$, e il resto ne ha $n-2$.

**I primi.** $w_0=1$ (la parola vuota), $w_1=2$, poi $3,5,8,13,21,34,55,89,144$.

**La quota.** $\tfrac{144}{1024}\approx14\%$, e cala di circa un quinto a ogni cifra in più, perché $\tfrac\varphi2\approx0{,}81$.
:::

::: esempio Permutazioni senza punti fissi
Dieci persone riprendono a caso il cappello. Con quale probabilità nessuno trova il proprio?

**La ricorrenza.** $d_1=0$, $d_2=1$, $d_3=2(1+0)=2$, $d_4=3(2+1)=9$, $d_5=44$, $\dots$, $d_{10}=1\,334\,961$.

**La probabilità.** $\tfrac{d_{10}}{10!}\approx0{,}36788$.

**La sorpresa.** È $\tfrac1e$ fino alla settima cifra, e resta tale con mille persone. Il motivo viene dal principio di inclusione ed esclusione, nella stazione sulla combinatoria.
:::

Il programma simula il mutuo mese per mese, e controlla una delle regole di conteggio elencando tutti i casi.

```python Il mutuo e le parole
from itertools import product

D0, i, N = 150_000, 0.03 / 12, 300
R = D0 * i / (1 - (1 + i)**-N)

def mesi(rata):
    D, n = D0, 0
    while D > 0.005 and n < 5000:
        D, n = D * (1 + i) - rata, n + 1
    return n

print(f"rata {R:.2f}, mesi {mesi(R)}")
for rata in (400, 600, 800, 1000):
    n = mesi(rata)
    print(f"{rata:5} euro: {n:4} mesi, pagati circa {n * rata}")

conta = [sum("11" not in "".join(w) for w in product("01", repeat=n)) for n in range(10)]
print(conta, all(conta[n] == conta[n - 1] + conta[n - 2] for n in range(2, 10)))
>>> uscita
rata 711.32, mesi 300
  400 euro: 1111 mesi, pagati circa 444400
  600 euro:  393 mesi, pagati circa 235800
  800 euro:  254 mesi, pagati circa 203200
 1000 euro:  189 mesi, pagati circa 189000
[1, 2, 3, 5, 8, 13, 21, 34, 55, 89] True
```

Con $400$ euro al mese ci si libera del debito in più di novant'anni, pagando il triplo: la rata supera di poco la soglia di $375$. Con $800$ si risparmiano quasi quattro anni.

## Gli errori tipici {#errori}

::: errore Doppio conteggio in una tassellazione
Nel corridoio, dire «l'ultimo quadrato $2\times2$ si riempie in tre modi: piastra, due sdraiate, due in piedi» conta due volte le configurazioni che finiscono con una tessera in piedi. I casi finali devono escludersi a vicenda.
:::

::: errore Valore iniziale errato
$s_0=0$ per la scala darebbe $s_2=1$ invece di $2$. Zero gradini si salgono in un modo solo, stando fermi, e il controllo sui primi casi lo rivela subito.
:::

::: errore Tasso annuo e tasso mensile
$3\%$ annuo diviso per dodici dà $0{,}25\%$ al mese, che composto fa $1{,}0025^{12}-1\approx3{,}04\%$. Le banche dichiarano entrambi i numeri, con nomi diversi: conviene sapere quale si sta leggendo.
:::

## Esercizi {#esercizi}

::: esercizio Salite con passi fino a tre gradini [base]
Con passi da $1$, $2$ o $3$ gradini, in quanti modi si sale una scala di $7$ gradini?
>>> soluzione
**I primi valori.** $s_0=1$, $s_1=1$, $s_2=2$.
---
**La regola.** Somma dei tre precedenti: $4,7,13,24,44$.
---
**La risposta.** $s_7=44$.
:::

::: esercizio Accumulo con versamenti mensili [base]
Si versano $100$ euro alla fine di ogni mese in un conto che rende lo $0{,}2\%$ al mese. Scrivi la ricorrenza e calcola il saldo dopo $10$ anni.
>>> soluzione
**La regola.** $S_n=1{,}002\,S_{n-1}+100$, $S_0=0$.
---
**La formula.** Punto fisso $-50\,000$, quindi $S_n=50\,000\,(1{,}002^n-1)$.
---
**Dopo $120$ mesi.** $50\,000\,(1{,}270944-1)\approx13\,547$ euro, di cui $12\,000$ versati.
:::

::: esercizio Tassellazioni con tessere colorate [medio]
Una striscia di $n$ caselle si copre con tessere lunghe $1$, rosse o blu, e tessere lunghe $2$, verdi. Trova la ricorrenza, i primi cinque valori, e la velocità di crescita.
>>> soluzione
**L'ultima tessera.** Rossa o blu: $2t_{n-1}$. Verde: $t_{n-2}$. Quindi $t_n=2t_{n-1}+t_{n-2}$.
---
**I valori.** $1,2,5,12,29$.
---
**La crescita.** $x^2=2x+1$, radice dominante $1+\sqrt2\approx2{,}414$: $\tfrac{29}{12}\approx2{,}417$.
:::

::: esercizio Ricorrenza di un algoritmo ternario [medio]
Un algoritmo risolve un problema di misura $n$ dividendolo in $3$ parti di misura $\tfrac n3$, più un lavoro $n$. Risolvi $T(n)=3T(\tfrac n3)+n$, $T(1)=0$, per $n=3^k$. Che cosa cambia se le parti da risolvere sono soltanto $2$?
>>> soluzione
**La sostituzione.** $b_k=T(3^k)$: $b_k=3b_{k-1}+3^k$. Dividendo per $3^k$, $c_k=c_{k-1}+1$, quindi $c_k=k$.
---
**Il risultato.** $T(n)=n\log_3n$.
---
**Con due parti.** $b_k=2b_{k-1}+3^k$. Si prova $b_k=\alpha3^k+\beta2^k$: $\alpha=\tfrac23\alpha+1$ dà $\alpha=3$, e $b_0=0$ dà $\beta=-3$. Quindi $T(n)<3n$: il lavoro si concentra al primo livello.
:::

::: esercizio Frazione limite di permutazioni senza punti fissi [avanzato]
Da $d_n=(n-1)(d_{n-1}+d_{n-2})$ ricava che $d_n-n\,d_{n-1}=(-1)^n$, e deduci che $\dfrac{d_n}{n!}=1-\dfrac1{1!}+\dfrac1{2!}-\dots+\dfrac{(-1)^n}{n!}$.
>>> soluzione
**Una quantità che cambia segno.** Sia $u_n=d_n-n\,d_{n-1}$. Dalla regola $u_n=-d_{n-1}+(n-1)d_{n-2}=-u_{n-1}$.
---
**Il primo valore.** $u_2=d_2-2d_1=1$, quindi $u_n=(-1)^n$.
---
**Si divide per $n!$.** $\dfrac{d_n}{n!}=\dfrac{d_{n-1}}{(n-1)!}+\dfrac{(-1)^n}{n!}$: a ogni passo si aggiunge un addendo.
---
**Il limite.** È la serie di $e^x$ in $x=-1$, e il resto è minore di $\tfrac1{(n+1)!}$: per $n=10$ l'accordo con $\tfrac1e$ arriva alla settima cifra. $\square$
:::

## Hai capito? {#domande}

::: domanda Effetto di una rata maggiore
Per lo stesso prestito si aumenta un poco la rata mensile. Che cosa succede al totale degli interessi?
( ) Aumenta, perché si paga di più ogni mese. | Si paga di più, e per molto meno tempo.
(x) Diminuisce, e il tempo si accorcia. | Il debito scende prima, e gli interessi si calcolano su un debito più piccolo.
( ) Resta uguale: dipende soltanto dal tasso. | Dipende dal tasso e da quanto a lungo resta il debito.
:::

::: domanda Ricorrenza per parole con vincoli
Quante sequenze di lettere $A$ e $B$ lunghe $n$ evitano tre $B$ di fila? La regola giusta è:
( ) $b_n=b_{n-1}+b_{n-2}$ | È quella che evita due $B$ di fila.
(x) $b_n=b_{n-1}+b_{n-2}+b_{n-3}$ | Finisce con $A$, con $AB$ oppure con $ABB$.
( ) $b_n=2b_{n-1}-1$ | Le sequenze da scartare crescono con $n$: una sola è insufficiente.
:::

::: domanda Debito stazionario
Con tasso mensile dello $0{,}5\%$ e rata di $600$ euro, quale debito resterebbe costante per sempre?
( ) $3000$ euro | È $600$ diviso $0{,}2$: il tasso è un altro.
( ) Nessuno: pagando, il debito scende sempre. | Se la rata copre soltanto gli interessi, il debito resta com'è.
(x) $120\,000$ euro | $\tfrac Ri=\tfrac{600}{0{,}005}$: gli interessi del mese sono proprio $600$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per trovare la regola ci si chiede come può finire l'oggetto da contare, con casi che si escludono.
- Il caso zero e i primi valori si controllano a mano.
- Il debito a rate è $D_n=(1+i)D_{n-1}-R$, e la rata viene dal punto fisso.
- Se l'indice si divide, si pone $n=2^k$ e si torna a una ricorrenza nota.
:::

**Prima di questa lezione**: [Ricorrenze lineari](unit:induzione-e-ricorrenze-3).

**Dopo questa lezione**: [Principi del conteggio](unit:combinatoria-1), [Sistemi dinamici e matrici stocastiche](unit:autovalori-4).

**Per approfondire**: R. Graham, D. Knuth e O. Patashnik, *Matematica discreta*, il capitolo 7; H. Caswell, *Matrix Population Models*.
