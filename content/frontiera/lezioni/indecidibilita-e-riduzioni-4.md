---
unit: indecidibilita-e-riduzioni-4
titolo: Correttezza e completezza degli analizzatori
sottotitolo: Come lavorano gli strumenti veri: tacere nel dubbio, sbagliare da una parte sola, mettere una scadenza
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Verifica del software di volo
Il programma che comanda le superfici di un aereo ha centinaia di migliaia di righe. Prima di farlo volare qualcuno deve garantire che non dividerà mai per zero e non userà mai una casella fuori da una tabella. Per il [teorema di Rice](unit:indecidibilita-e-riduzioni-3) nessun programma può rispondere sempre e bene a domande così. Eppure quel controllo si fa, in automatico, e gli aerei volano. Che cosa si è ceduto?
:::

## L'idea in parole {#idea}

::: idea Il metal detector
All'ingresso di un aeroporto un apparecchio suona se trova metallo. Suona per un coltello, e anche per una fibbia. È regolato apposta: un allarme inutile costa un minuto, un coltello che passa costa molto di più. L'apparecchio sbaglia, e sbaglia **da una parte sola**: quando tace ti puoi fidare. In altri casi si preferisce il contrario. Un filtro della posta deve bloccare soltanto ciò che è spazzatura di sicuro, e lascia passare il resto.
:::

L'analogia ha due limiti.

- Un metal detector sbaglia per come è costruito, e se ne può costruire uno migliore. Per i programmi l'errore, o il silenzio, è **inevitabile**: si può soltanto scegliere da che parte metterlo.
- Il viaggiatore può togliersi la cintura. Il programmatore può fare qualcosa di simile: riscrivere il programma in modo che il controllo ci riesca.

## L'esperimento guidato {#esperimento}

Una regola su un numero: se è pari dimezzalo, se è dispari triplicalo e aggiungi $1$. Si continua fino a $1$. Nessuno sa se ci si arriva **da ogni** partenza: è la congettura di Collatz.

::: previsione Scelta di un limite di passi
Proviamo tutte le partenze da $1$ a $100$, ciascuna con un massimo di $50$ passi. Quante non avranno ancora finito?
( ) Nessuna.
( ) Una o due.
(x) Una su sei, circa.
( ) Quasi tutte.
>>> esito
Sedici, e quindici di queste ne vogliono più di cento. Fra loro $27$, che impiega $111$ passi e sale fino a $9232$ prima di ridiscendere, mentre $32$ ne impiega cinque. Il tempo passa senza dare avvisi, e due partenze vicine possono avere destini lontanissimi.
:::

::: laboratorio limiti
{"vista":"attesa","quante":100,"tempo":20}
---
Aumenta i passi concessi: quando finisce l'ultima partenza? Tocca le caselle rosse e guarda a che punto sono. Con il tempo a $100$, che cosa diresti di quelle rimaste, se non potessi aumentarlo?
:::

Una scadenza trasforma una [sentinella](unit:macchine-di-turing-2) in qualcosa che risponde sempre. Il prezzo è una terza risposta, «tempo scaduto».

## Il formalismo {#formalismo}

Una domanda del tipo «il programma può fare una cosa cattiva?» ammette quattro esiti.

| | l'allarme suona | l'allarme tace |
|---|---|---|
| **il difetto c'è** | giusto | mancato allarme |
| **il difetto manca** | falso allarme | giusto |

::: definizione Analisi corretta e analisi completa
Un'analisi è **corretta** se è senza mancati allarmi: il silenzio garantisce. È **completa** se è senza falsi allarmi: ogni segnalazione è un difetto vero.
:::

::: legge Incompatibilità di correttezza e completezza
Per una proprietà di ciò che il programma fa, vera per qualche programma e falsa per qualche altro, nessuna analisi che si ferma sempre è insieme corretta e completa.
:::

**Come si ottiene un'analisi corretta.** Si esegue il programma su **descrizioni** al posto dei valori. Invece di $x=7$ si ricorda $x\in[0,10]$. Ogni operazione agisce sugli intervalli, sempre per eccesso:

::: lettura Calcolare con gli intervalli
{"w":460,"h":204,"items":[{"t":"arrow","p":[40,176,448,176],"c":"muted","w":1.6},{"t":"text","p":[60,194],"s":"0","c":"muted","size":13},{"t":"text","p":[120,194],"s":"2","c":"muted","size":13},{"t":"text","p":[180,194],"s":"4","c":"muted","size":13},{"t":"text","p":[240,194],"s":"6","c":"muted","size":13},{"t":"text","p":[300,194],"s":"8","c":"muted","size":13},{"t":"text","p":[360,194],"s":"10","c":"muted","size":13},{"t":"text","p":[420,194],"s":"12","c":"muted","size":13},{"t":"line","p":[90,34,180,34],"c":"force2","w":7,"parte":"x"},{"t":"line","p":[90,25,90,43],"c":"force2","w":2.4,"parte":"x"},{"t":"line","p":[180,25,180,43],"c":"force2","w":2.4,"parte":"x"},{"t":"text","p":[8,39],"s":"x","c":"force2","size":15,"a":"start","parte":"x"},{"t":"line","p":[240,70,300,70],"c":"force","w":7,"parte":"y"},{"t":"line","p":[240,61,240,79],"c":"force","w":2.4,"parte":"y"},{"t":"line","p":[300,61,300,79],"c":"force","w":2.4,"parte":"y"},{"t":"text","p":[8,75],"s":"y","c":"force","size":15,"a":"start","parte":"y"},{"t":"line","p":[270,106,420,106],"c":"force3","w":7,"parte":"s"},{"t":"line","p":[270,97,270,115],"c":"force3","w":2.4,"parte":"s"},{"t":"line","p":[420,97,420,115],"c":"force3","w":2.4,"parte":"s"},{"t":"text","p":[8,111],"s":"x + y","c":"force3","size":15,"a":"start","parte":"s"},{"t":"line","p":[90,142,300,142],"c":"force4","w":7,"parte":"u"},{"t":"line","p":[90,133,90,151],"c":"force4","w":2.4,"parte":"u"},{"t":"line","p":[300,133,300,151],"c":"force4","w":2.4,"parte":"u"},{"t":"text","p":[8,147],"s":"x ∪ y","c":"force4","size":15,"a":"start","parte":"u"},{"t":"line","p":[180,142,240,142],"c":"body","w":3},{"t":"text","p":[210,132],"s":"?","c":"force4","size":15,"parte":"u"}]}
---
$$\parte{x}{[a,b]}+\parte{y}{[c,d]}=\parte{s}{[a+c,\;b+d]}\qquad\parte{x}{[a,b]}\cup\parte{y}{[c,d]}\subseteq\parte{u}{[\min(a,c),\max(b,d)]}$$

[x] $x\in[a,b]$ : tutto ciò che si sa di $x$ in quel punto del programma
[y] $y\in[c,d]$ : lo stesso per $y$
[s] $[a+c,b+d]$ : la somma sta di sicuro qui dentro
[u] $\min,\max$ : quando due strade si riuniscono si prende un intervallo che le contiene entrambe, anche con valori impossibili
:::

Se alla riga `100 / x` l'intervallo di $x$ esclude lo zero, la divisione è sicura. Se lo contiene, forse c'è un difetto e forse l'intervallo è troppo largo: si segnala. È l'**interpretazione astratta**.

**Quattro strategie.**

- **Sbagliare da una parte sola.** I controllori di tipi rifiutano anche qualche programma innocuo, e chi viene accettato è al sicuro da una classe intera di errori.
- **Mettere una scadenza.** Un browser interrompe le pagine che lavorano troppo, un correttore di compiti ferma le soluzioni lente.
- **Limitare il linguaggio.** Le [espressioni regolari](unit:automi-3) e molti linguaggi di configurazione si fermano sempre, per costruzione.
- **Chiedere aiuto.** Il programmatore scrive un [invariante](unit:fondamenti-di-programmazione-2), e la macchina lo controlla: verificare una dimostrazione è decidibile, trovarla no.

::: approfondimento Fred Cohen e il riconoscimento dei virus
Nel $1984$ Fred Cohen, studente all'università della California meridionale, studiò i programmi che si copiano dentro altri programmi, e il suo professore Leonard Adleman suggerì di chiamarli virus. Cohen dimostrò che un riconoscitore perfetto è impossibile, con il solito dispettoso: un programma che interroga il riconoscitore su sé stesso, e si diffonde soltanto se viene dichiarato innocuo. Gli antivirus veri cercano impronte già note, osservano comportamenti sospetti, fanno girare i programmi in un recinto con il tempo contato. Sbagliano da entrambe le parti, e per questo si aggiornano ogni giorno.
:::

## Le dimostrazioni {#dimostrazione}

**Incompatibilità di correttezza e completezza.** Un'analisi che si ferma sempre, corretta e completa, suonerebbe se e solo se il difetto c'è: sarebbe un giudice per quella proprietà. Per il teorema di Rice è impossibile. $\square$

::: legge Correttezza dell'analisi per intervalli
Se prima di un'istruzione ogni variabile sta nel suo intervallo, dopo l'istruzione ogni variabile sta nell'intervallo calcolato.
:::

**Dimostrazione.** Assegnazione $z=x+y$: da $a\le x\le b$ e $c\le y\le d$ segue $a+c\le x+y\le b+d$. Prodotto: $xy$, per $y$ fissato, è una funzione lineare di $x$, quindi ha massimo e minimo agli estremi; lo stesso per $y$; il valore sta fra il minimo e il massimo dei quattro prodotti $ac,ad,bc,bd$. Diramazione: si percorrono le due strade, e il valore vero sta in uno dei due intervalli, quindi in quello che li contiene entrambi. $\square$

**I cicli.** Ripetendo il corpo l'intervallo può allargarsi senza fine: $[0,1]$, $[0,2]$, $[0,3]$. Dopo qualche giro lo si allarga di colpo, $[0,+\infty)$, e si controlla che un altro giro non lo allarghi più. L'analisi si ferma sempre, e paga con la precisione.

## Esempi svolti {#esempi}

::: esempio Falso allarme di un'analisi a intervalli
Con $x$ intero in $[-5,5]$ si esegue `y = x * x`, poi `z = 100 / (y + 1)`. La divisione è sicura? Che cosa dice l'analisi?

**La verità.** $x^2+1\ge1$: sempre sicura.

**L'analisi.** Tratta $x\cdot x$ come il prodotto di due valori qualunque in $[-5,5]$: $[-25,25]$. Aggiungendo $1$: $[-24,26]$, che contiene lo zero. L'allarme suona per niente.

**Il rimedio.** Si insegna all'analisi una regola per i quadrati, che dà $[0,25]$ e poi $[1,26]$. Ogni regola in più toglie qualche falso allarme. Toglierli tutti è impossibile.
:::

Il programma è un piccolo analizzatore corretto: legge istruzioni, calcola intervalli, dice quali divisioni sono sicure. Poi confronta il giudizio con tutte le esecuzioni possibili.

```python Un analizzatore che non lascia passare nulla
def piu(A, B):
    return A[0] + B[0], A[1] + B[1]

def meno(A, B):
    return A[0] - B[1], A[1] - B[0]

def per(A, B):
    p = [a * b for a in A for b in B]
    return min(p), max(p)

conti = {"+": (piu, lambda a, b: a + b), "-": (meno, lambda a, b: a - b), "*": (per, lambda a, b: a * b)}

def analizza(righe, partenza):
    """Ogni riga: nome, operando, segno, operando. L'ultimo nome è un divisore."""
    V = {"x": partenza}
    leggi = lambda s, V, k: V[s] if s in V else k(int(s))
    for z, a, segno, b in righe:
        V[z] = conti[segno][0](leggi(a, V, lambda n: (n, n)), leggi(b, V, lambda n: (n, n)))
    basso, alto = V[righe[-1][0]]
    veri = set()
    for x in range(partenza[0], partenza[1] + 1):
        W = {"x": x}
        for z, a, segno, b in righe:
            W[z] = conti[segno][1](leggi(a, W, int), leggi(b, W, int))
        veri.add(W[righe[-1][0]])
    assert all(basso <= v <= alto for v in veri)
    allarme = "allarme" if basso <= 0 <= alto else "sicura"
    return allarme, (basso, alto), "difetto vero" if 0 in veri else "nessun difetto"

print(analizza([("y", "x", "*", "2"), ("d", "y", "+", "7")], (-2, 9)))
print(analizza([("y", "x", "-", "4")], (0, 9)))
print(analizza([("y", "x", "*", "x"), ("d", "y", "+", "1")], (-5, 5)))
print(analizza([("y", "x", "-", "x"), ("d", "y", "+", "3")], (0, 2)))
print(analizza([("y", "x", "-", "x"), ("d", "y", "+", "3")], (0, 3)))
>>> uscita
('sicura', (3, 25), 'nessun difetto')
('allarme', (-4, 5), 'difetto vero')
('allarme', (-24, 26), 'nessun difetto')
('sicura', (1, 5), 'nessun difetto')
('allarme', (0, 6), 'nessun difetto')
```

La seconda segnalazione è un difetto vero. La terza e l'ultima sono falsi allarmi: nel secondo caso l'analisi ha dimenticato che $x-x$ usa due volte lo **stesso** valore. Quando dice «sicura» ha sempre ragione.

## Gli errori tipici {#errori}

::: errore Silenzio di uno strumento non corretto
Vale soltanto per un'analisi corretta. Molti strumenti diffusi preferiscono pochi falsi allarmi e lasciano passare qualcosa: il loro silenzio dice «non ho trovato».
:::

::: errore Indecidibilità come motivo di rinuncia
Il teorema esclude la perfezione su **tutti** i programmi. Su quelli che si scrivono davvero, con uno stile disciplinato, analisi corrette arrivano a pochissimi falsi allarmi, qualche volta a zero.
:::

::: errore Sicurezza dedotta dalle prove
Le prove mostrano la presenza dei difetti, mai la loro assenza, a meno di provare ogni ingresso. Con due numeri da $64$ bit gli ingressi sono $2^{128}$.
:::

## Esercizi {#esercizi}

::: esercizio Classificazione di strumenti di analisi [base]
Di' se ciascuno è corretto, completo, entrambi o nessuno dei due, per la proprietà «il programma divide per zero su qualche ingresso»: (a) segnala sempre; (b) tace sempre; (c) prova mille ingressi a caso e segnala se ne trova uno cattivo; (d) segnala se compare il simbolo `/`.
>>> soluzione
**(a)** Senza mancati allarmi: corretto, con molti falsi. **(b)** Senza falsi allarmi: completo, e inutile.
---
**(c)** Quando segnala ha visto il difetto: completo. Può mancarne: scorretto.
---
**(d)** Senza `/` nessuna divisione: corretto. `x / 2` è un falso allarme: incompleto.
:::

::: esercizio Aritmetica degli intervalli [base]
Con $x\in[1,4]$ e $y\in[-2,3]$ calcola gli intervalli di $x+y$, $x-y$, $x\cdot y$ e $2x+y$. Quali contengono lo zero? Per quali l'allarme sarebbe giustificato, con $x$ e $y$ interi?
>>> soluzione
**Gli intervalli.** $[-1,7]$; $[-2,6]$; i prodotti sono $-2,3,-8,12$: $[-8,12]$; $[2,8]+[-2,3]=[0,11]$.
---
**Lo zero.** Tutti lo contengono. È raggiunto davvero: $1+(-1)$, $1-1$, $1\cdot0$, $2\cdot1+(-2)$. Quattro allarmi giusti.
:::

::: esercizio Limite di tempo per programmi altrui [medio]
Un sito fa girare i programmi degli studenti per al più $2$ secondi. Descrivi un caso in cui la scadenza dà un verdetto sbagliato, e uno in cui lo stesso programma è accettato un giorno e rifiutato un altro. Come si può misurare il lavoro in modo ripetibile?
>>> soluzione
**Il verdetto sbagliato.** Una soluzione giusta che impiega $2{,}1$ secondi su un ingresso grande è scambiata per un ciclo senza fine.
---
**Il giorno sfortunato.** I secondi dipendono da quanto è carico il calcolatore. Un programma da $1{,}9$ secondi può superare la soglia.
---
**Una misura stabile.** Contare le istruzioni eseguite, che a parità di programma e ingresso sono sempre le stesse. È ciò che fanno alcuni sistemi che pagano il calcolo a consumo.
:::

::: esercizio Unione di due stati astratti [medio]
Analizza: `if c: a = 1; b = -1` `else: a = -1; b = 1`, poi `s = a + b`. Che intervallo trova l'analisi per $s$? Qual è il valore vero? Che cosa bisognerebbe ricordare per essere precisi?
>>> soluzione
**Gli intervalli.** Dopo la riunione $a\in[-1,1]$ e $b\in[-1,1]$: $s\in[-2,2]$.
---
**Il vero.** $s=0$ in entrambi i casi.
---
**Che cosa manca.** Un legame **fra** le variabili, $a+b=0$. Analisi più ricche ricordano disuguaglianze fra coppie di variabili, e costano più tempo.
:::

::: esercizio Impossibilità di un antivirus perfetto [avanzato]
Sia $V$ un programma che si ferma sempre e risponde «virus» o «innocuo». Chiamiamo virus un programma che, eseguito, si copia in altri file. Costruisci un programma su cui $V$ sbaglia. Poi mostra che un riconoscitore **corretto** (segnala tutti i virus) esiste, e perché non basta.
>>> soluzione
**Il dispettoso.** $D$: ricava il [proprio testo](unit:macchine-di-turing-3) $d$; chiede $V(d)$; se la risposta è «virus» si ferma senza fare nulla; se è «innocuo» si copia in altri file.
---
**L'errore.** Se $V(d)$ dice «virus», $D$ è innocuo. Se dice «innocuo», $D$ è un virus. $V$ sbaglia in ogni caso. $\square$
---
**Un riconoscitore corretto.** «Segnala tutto»: nessun virus sfugge, e nessun programma si può più usare. Fra questo estremo e il silenzio c'è il lavoro vero, che consiste nel ridurre gli errori sui programmi che esistono davvero.
:::

## Hai capito? {#domande}

::: domanda Garanzia di un'analisi corretta
Un'analisi corretta esamina un programma e non segnala divisioni per zero. Che cosa si può concludere?
( ) Che il programma è senza errori di alcun tipo. | La garanzia riguarda la proprietà esaminata.
( ) Che probabilmente il programma è a posto. | È più di una probabilità, se l'analisi è corretta.
(x) Che nessuna esecuzione dividerà per zero. | È la definizione di corretta: nessun mancato allarme.
:::

::: domanda Origine dei falsi allarmi
Perché un analizzatore a intervalli segnala programmi innocui?
( ) Perché prova pochi valori. | Calcola con insiemi di valori, senza provarne nessuno.
( ) Perché è scritto male. | Perfezionandolo diminuiscono, e per Rice qualcuno resta sempre.
(x) Perché descrive i valori possibili per eccesso, includendone di irraggiungibili. | Se lo zero è fra quelli, l'allarme suona.
:::

::: domanda Linguaggi con terminazione garantita
Perché per certi compiti si usano linguaggi in cui ogni programma si ferma?
( ) Perché sono più veloci di tutti gli altri. | Un programma che si ferma può metterci moltissimo.
(x) Perché si guadagnano garanzie in cambio di un po' di espressività. | Alcuni calcoli restano fuori, e per quei compiti va bene così.
( ) Perché vi si può scrivere qualunque programma. | Il loro interprete, per esempio, ne resta fuori.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Davanti a un problema indecidibile si sceglie: falsi allarmi, mancati allarmi, una scadenza, un linguaggio più povero.
- Un'analisi corretta descrive i valori per eccesso, e il suo silenzio è una garanzia.
- Le prove trovano difetti; l'assenza si dimostra con un ragionamento.
- Controllare una dimostrazione è decidibile: chi scrive il programma può aiutare la macchina.
:::

**Prima di questa lezione**: [Riduzioni e teorema di Rice](unit:indecidibilita-e-riduzioni-3), [Specifica e correttezza di un programma](unit:fondamenti-di-programmazione-2).

**Dopo questa lezione**: [Le classi P e NP](unit:p-np-e-np-completezza-1), [Condizione più debole e verifica formale](unit:lambda-calcolo-tipi-e-correttezza-4).

**Per approfondire**: F. Nielson, H. R. Nielson, C. Hankin, *Principles of Program Analysis*, 1999; F. Cohen, *Computer Viruses: Theory and Experiments*, 1984.
