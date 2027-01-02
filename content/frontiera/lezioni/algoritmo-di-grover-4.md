---
unit: algoritmo-di-grover-4
titolo: Ottimalità e punto di pareggio
sottotitolo: Il limite che nessuno può superare, e il conto fra domande in meno e porte più lente
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ricerca di una chiave di $128$ bit
Un messaggio è cifrato con una chiave di $128$ bit. Provandole tutte servono in media $2^{127}$ tentativi. La ricerca di Grover ne chiede $\tfrac\pi4\cdot2^{64}$: un numero con diciannove zeri in meno. Bisogna cambiare tutti i cifrari?
:::

Il conto delle domande è giusto e la conclusione è affrettata. I passi vanno eseguiti **uno dopo l'altro**, ciascuno contiene l'intero cifrario scritto due volte, e una porta quantistica corretta dagli errori è milioni di volte più lenta di un transistor. A un milione di passi al secondo servirebbero circa $460\,000$ anni.

Questa lezione risponde a tre domande: si può fare meglio di $\sqrt N$? Che cosa succede usando molte macchine insieme? Quando il guadagno ripaga la lentezza?

## L'idea in parole {#idea}

::: idea La scorciatoia di montagna
Per andare da un paese all'altro c'è un'autostrada lunga e un sentiero molto più corto. Sul sentiero si cammina. Se i paesi sono vicini vince l'automobile, e se sono lontanissimi vince chi cammina, perché la sua strada cresce molto meno. In mezzo c'è una distanza di pareggio. La domanda utile è: quanto tempo si cammina, a quella distanza?
:::

Se al punto di pareggio si cammina un'ora, il sentiero è prezioso. Se si cammina cento anni, esiste soltanto sulla carta.

L'analogia ha due limiti.

- Mille automobili portano mille persone nello stesso tempo. Mille macchine quantistiche che si dividono una ricerca la accelerano di $32$ volte soltanto.
- L'autostrada è una. Le macchine ordinarie migliorano anche con programmi più furbi, che accorciano la loro strada.

## L'esperimento guidato {#esperimento}

Il laboratorio confronta le durate delle due macchine al crescere dei casi. I cursori sono le velocità, in domande al secondo, su una scala in cui ogni tacca moltiplica per dieci.

::: previsione Pareggio con una macchina più lenta
La macchina quantistica rallenta di dieci volte. Di quanto si sposta il numero di casi oltre il quale conviene? E la durata del calcolo in quel punto?
( ) Dieci volte più casi, stessa durata.
( ) Dieci volte più casi, durata dieci volte maggiore.
(x) Cento volte più casi, durata cento volte maggiore.
( ) Tre volte più casi, perché conta la radice.
>>> esito
Il pareggio si ha quando $\sqrt N$ è proporzionale al rapporto fra le velocità, quindi $N$ cresce come il quadrato di quel rapporto. La macchina ordinaria è rimasta uguale, e con cento volte i casi impiega cento volte il tempo.
:::

::: laboratorio ricerca
{"vista":"conviene","classiche":9,"quantistiche":4}
---
Trova una coppia di velocità con il pareggio sotto un'ora, e una con il pareggio oltre mille anni. Poi metti la macchina ordinaria a $10^{14}$ domande al secondo, come un grande centro di calcolo: quanto veloce deve essere quella quantistica perché il pareggio resti sotto un anno?
:::

Le due rette si incontrano sempre, perché una ha pendenza doppia dell'altra. La posizione dell'incontro decide se la ricerca quantistica è uno strumento o una curiosità.

## Il formalismo {#formalismo}

::: legge Limite di Bennett, Bernstein, Brassard e Vazirani
Un metodo quantistico che decide se una scatola su $N$ casi ha una soluzione, sbagliando al più una volta su tre, fa almeno $\tfrac{\sqrt N}6$ domande. Nessun algoritmo può quindi migliorare la ricerca senza struttura di più di un fattore costante.
:::

Christof Zalka ha poi dimostrato che i $\tfrac\pi4\sqrt N$ passi di Grover sono il minimo esatto per una risposta quasi certa. Il risultato chiude una strada: provare tutte le soluzioni di un problema NP-completo richiede anche alla macchina quantistica un tempo esponenziale, $2^{n/2}$ al posto di $2^n$.

**Amplificare qualunque circuito.** Il ribaltamento attorno alla media parte dallo stato uniforme perché non si sa nulla. Se si conosce un circuito $A$ che trova una soluzione con probabilità $p$, si può partire da quello, e mettere $A$ e $A^\dagger$ al posto delle $H$. Tutto il ragionamento del [piano](unit:algoritmo-di-grover-2) resta valido, con $\sin^2\theta=p$.

::: legge Amplificazione dell'ampiezza
Un circuito che riesce con probabilità $p$ va ripetuto in media $\tfrac1p$ volte. Amplificandolo bastano circa $\tfrac\pi{4\sqrt p}$ passi, ciascuno con un uso di $A$ e uno di $A^\dagger$.
:::

È il modo in cui la ricerca entra negli algoritmi seri: prima un buon metodo ordinario, che usa la struttura del problema e alza $p$, poi l'amplificazione sul poco che resta da indovinare.

::: lettura Quando le due durate si pareggiano
{"w":440,"h":238,"items":[{"t":"line","p":[48.0,186.0,426.2,186.0],"c":"muted","w":1.4},{"t":"line","p":[48.0,186.0,48.0,26.9],"c":"muted","w":1.4},{"t":"line","p":[99.2,186.0,420.0,32.8],"c":"force2","w":3.2,"parte":"o"},{"t":"line","p":[48.0,171.9,420.0,83.1],"c":"force","w":3.2,"parte":"q"},{"t":"line","p":[209.2,186.0,209.2,133.5],"c":"muted","w":1.2,"dash":true},{"t":"circle","p":[209.2,133.5,6],"c":"accent","parte":"p"},{"t":"text","p":[314.6,45.4],"s":"ordinaria","size":15,"c":"force2","a":"end","parte":"o"},{"t":"text","p":[420.0,123.8],"s":"quantistica","size":15,"c":"force","a":"end","parte":"q"},{"t":"text","p":[217.2,162.3],"s":"pareggio","size":15,"c":"accent","a":"start","parte":"p"},{"t":"text","p":[234.0,226],"s":"casi possibili N","size":14,"c":"muted"},{"t":"text","p":[16,18],"s":"durata","size":14,"c":"muted","a":"start"},{"t":"line","p":[48.0,182.0,48.0,190.0],"c":"muted","w":1.4},{"t":"text","p":[48.0,206.0],"s":"1","size":13.5,"c":"muted"},{"t":"line","p":[203.0,182.0,203.0,190.0],"c":"muted","w":1.4},{"t":"text","p":[203.0,206.0],"s":"10¹⁰","size":13.5,"c":"muted"},{"t":"line","p":[358.0,182.0,358.0,190.0],"c":"muted","w":1.4},{"t":"text","p":[358.0,206.0],"s":"10²⁰","size":13.5,"c":"muted"}]}
---
$$\underbrace{\parte{o}{\frac N{2v}}}_{\text{ordinaria}}=\underbrace{\parte{q}{\frac{\pi\sqrt N}{4w}}}_{\text{quantistica}}\quad\Longrightarrow\quad\parte{p}{N^*=\Bigl(\frac{\pi v}{2w}\Bigr)^2}$$

[o] $\tfrac N{2v}$ : metà dei casi, a $v$ domande al secondo
[q] $\tfrac{\pi\sqrt N}{4w}$ : i passi di Grover, a $w$ domande al secondo
[p] $N^*$ : il pareggio: cresce come il **quadrato** del rapporto fra le velocità
:::

**Molte macchine insieme.** Con $p$ macchine ordinarie si dividono i casi in $p$ parti e si finisce $p$ volte prima. Con $p$ macchine quantistiche ogni parte ha $\tfrac Np$ casi e richiede $\tfrac\pi4\sqrt{\tfrac Np}$ passi: si finisce $\sqrt p$ volte prima. Anche questo è il meglio possibile.

::: approfondimento Attacchi paralleli ai cifrari
Le chiavi si attaccano con molte macchine in parallelo e con una scadenza, ed è proprio la situazione in cui la ricerca quantistica rende meno. Il NIST, l'istituto americano che fissa gli standard, ritiene che per una chiave di $128$ bit il vantaggio sarà piccolo o nullo, e che quelle chiavi resteranno sicure a lungo. Chi vuole un margine passa a $256$ bit, con una spesa minima. I cifrari a chiave pubblica come RSA sono in una condizione diversa, perché lì c'è una struttura da sfruttare: è l'argomento della [stazione su Shor](unit:algoritmo-di-shor-1).
:::

## Le dimostrazioni {#dimostrazione}

**Il limite inferiore.** Eseguiamo il metodo con la scatola vuota, $f=0$, e chiamiamo $q_t(x)$ la probabilità che la domanda numero $t$ riguardi il caso $x$. Sommando su tutti gli $x$ e sulle $T$ domande si ottiene $T$. Esiste quindi un caso $x$ poco interrogato:

$$\sum_{t=1}^Tq_t(x)\le\frac TN.$$

Mettiamo la soluzione proprio lì. Cambiare la risposta alla domanda $t$ sposta lo stato di una lunghezza al più $2\sqrt{q_t(x)}$, perché cambia segno alla sola parte che interroga $x$. Le porte successive conservano le distanze, quindi gli spostamenti al più si sommano:

$$\text{distanza}\le2\sum_t\sqrt{q_t(x)}\le2\sqrt T\,\sqrt{\sum_tq_t(x)}\le\frac{2T}{\sqrt N}.$$

Nel secondo passaggio si è usato che la media dei quadrati supera il quadrato della media. Due stati a distanza $d$ danno, per qualunque misura, probabilità che differiscono al più di $d$. Il metodo deve dire «sì» almeno $\tfrac23$ delle volte in un caso e al più $\tfrac13$ nell'altro: $\tfrac{2T}{\sqrt N}\ge\tfrac13$, cioè $T\ge\tfrac{\sqrt N}6$. $\square$

**L'amplificazione.** Sia $\ket a=A\ket{0\cdots0}=\sin\theta\ket B+\cos\theta\ket C$, dove $\ket B$ raccoglie le parti buone. Il circuito $A\bigl(2\ket{0\cdots0}\bra{0\cdots0}-I\bigr)A^\dagger$ vale $2\ket a\bra a-I$, la riflessione rispetto a $\ket a$. Con la scatola che cambia segno a $\ket B$ si hanno le stesse due riflessioni di prima, e quindi una rotazione di $2\theta$. $\square$

## Esempi svolti {#esempi}

::: esempio Amplificazione di un circuito raro
$p=0{,}01$. Quante volte si usa $A$, ripetendo o amplificando?

**Ripetendo.** In media $100$ volte.

**Amplificando.** $\sin\theta=0{,}1$, $\theta\approx5{,}74°$: $\tfrac{90°}{11{,}48°}-\tfrac12\approx7{,}3$, quindi $7$ passi. Contando la preparazione, $A$ e $A^\dagger$ si usano $15$ volte.

**La probabilità.** $\sin^2(15\cdot5{,}74°)\approx0{,}995$. Quasi sette volte meno lavoro.
:::

::: esempio Attacco parallelo a una chiave
Una chiave di $128$ bit, passi a un milione al secondo. Quanto impiega un milione di macchine quantistiche?

**Una sola.** $\tfrac\pi4\cdot2^{64}\approx1{,}45\cdot10^{19}$ passi, cioè $1{,}45\cdot10^{13}$ secondi: circa $460\,000$ anni.

**Un milione.** Il guadagno è $\sqrt{10^6}=1000$: circa $460$ anni.

**La lettura.** Per arrivare a un anno servirebbero $460\,000^2\approx2{,}1\cdot10^{11}$ macchine. E un milione di passi al secondo è già molto generoso: ogni passo contiene migliaia di porte Toffoli in fila.
:::

::: esempio Calcolo del punto di pareggio
Un centro di calcolo fa $v=10^{12}$ domande al secondo, una macchina quantistica $w=10^4$. Quando conviene la seconda?

**Il pareggio.** $N^*=\bigl(\tfrac\pi2\cdot10^8\bigr)^2\approx2{,}47\cdot10^{16}$, circa $2^{54}$ casi.

**La durata.** $\tfrac{N^*}{2v}\approx12\,300$ secondi, tre ore e mezza.

**La lettura.** Con queste velocità esiste una zona utile, sopra i $2^{54}$ casi. Se la scatola richiede $10^8$ porte in fila e la macchina ne esegue $10^5$ al secondo, $w$ scende a $10^{-3}$ e il pareggio va a miliardi di anni.
:::

```python Pareggio, macchine in parallelo e amplificazione
from math import asin, log2, pi, sin, sqrt

ANNO = 365.25 * 86400

def pareggio(v, w):
    """Casi e secondi oltre i quali vince la macchina quantistica."""
    N = (pi * v / (2 * w)) ** 2
    return N, N / (2 * v)

for v, w in ((1e9, 1e6), (1e12, 1e4), (1e12, 1e2), (1e14, 1e2)):
    N, s = pareggio(v, w)
    print(f"v = {v:.0e}  w = {w:.0e}   pareggio 2^{log2(N):4.1f}   {s:9.3g} s = {s / ANNO:.2g} anni")

for p in (1, 1e3, 1e6, 1e9):
    anni = pi / 4 * sqrt(2**128 / p) / 1e6 / ANNO
    print(f"{p:8.0e} macchine quantistiche: {anni:10.3g} anni")

for p in (0.25, 0.04, 0.01, 1e-4, 1e-6):
    t = asin(sqrt(p))
    k = round(pi / (4 * t) - 0.5)
    print(f"p = {p:<7g} ripetere {1 / p:9.0f}   amplificare {2 * k + 1:5}   riuscita {sin((2 * k + 1) * t) ** 2:.4f}")
>>> uscita
v = 1e+09  w = 1e+06   pareggio 2^21.2     0.00123 s = 3.9e-11 anni
v = 1e+12  w = 1e+04   pareggio 2^54.5    1.23e+04 s = 0.00039 anni
v = 1e+12  w = 1e+02   pareggio 2^67.7    1.23e+08 s = 3.9 anni
v = 1e+14  w = 1e+02   pareggio 2^81.0    1.23e+10 s = 3.9e+02 anni
   1e+00 macchine quantistiche:   4.59e+05 anni
   1e+03 macchine quantistiche:   1.45e+04 anni
   1e+06 macchine quantistiche:        459 anni
   1e+09 macchine quantistiche:       14.5 anni
p = 0.25    ripetere         4   amplificare     3   riuscita 1.0000
p = 0.04    ripetere        25   amplificare     7   riuscita 0.9742
p = 0.01    ripetere       100   amplificare    15   riuscita 0.9953
p = 0.0001  ripetere     10000   amplificare   157   riuscita 1.0000
p = 1e-06   ripetere   1000000   amplificare  1571   riuscita 1.0000
```

La prima tabella dice quando conviene, la seconda perché l'attacco alle chiavi rende poco, la terza quanto si guadagna partendo da un circuito che riesce ogni tanto.

## Gli errori tipici {#errori}

::: errore Riduzione della sicurezza fraintesa
Si dimezza il numero di bit nel conto delle domande. Il tempo reale dipende dalla profondità del circuito, dalla velocità delle porte e da quante macchine si possono usare insieme, e tutte e tre sfavoriscono la ricerca quantistica.
:::

::: errore Confronto con la sola ricerca esaustiva
Il rivale vero è il miglior programma ordinario. Se quello prova $2^{0{,}4n}$ casi invece di $2^n$, la ricerca di Grover su tutti i casi, con $2^{0{,}5n}$, arriva seconda.
:::

::: errore Guadagno atteso dal parallelismo
Ogni macchina in più rende meno della precedente. Con $p$ macchine il lavoro totale cresce di $\sqrt p$, e a un certo punto conviene usare quelle ordinarie, che si dividono il lavoro senza perdite.
:::

## Esercizi {#esercizi}

::: esercizio Amplificazione con successo del $4\%$ [base]
Un circuito riesce con $p=0{,}04$. Quanti passi di amplificazione servono, e quante volte si usa $A$?
>>> soluzione
**L'angolo.** $\sin\theta=0{,}2$, $\theta\approx11{,}54°$. $\tfrac{90°}{23{,}07°}-\tfrac12\approx3{,}4$: tre passi.
---
**Il conto.** $2\cdot3+1=7$ usi di $A$ o $A^\dagger$, con probabilità $\sin^2(7\cdot11{,}54°)\approx0{,}97$. Ripetendo ne servirebbero $25$ in media.
:::

::: esercizio Spostamento del punto di pareggio [base]
Con $v=10^9$ e $w=10^3$ calcola $N^*$ e la durata. Che cosa cambia se la macchina ordinaria diventa cento volte più veloce?
>>> soluzione
**Il pareggio.** $N^*=\bigl(\tfrac\pi2\cdot10^6\bigr)^2\approx2{,}467\cdot10^{12}$, durata $\tfrac{2{,}467\cdot10^{12}}{2\cdot10^9}\approx1234$ secondi: venti minuti.
---
**Cento volte più veloce.** $N^*$ cresce di $10^4$, la durata di $10^4/10^2=100$: circa $34$ ore.
:::

::: esercizio Ricerca entro un giorno [medio]
Vuoi trovare una soluzione fra $2^{60}$ casi in un giorno, con macchine quantistiche che fanno $10^4$ passi al secondo. Quante ne servono?
>>> soluzione
**I passi possibili.** In un giorno $8{,}64\cdot10^8$.
---
**I passi richiesti da una sola.** $\tfrac\pi4\cdot2^{30}\approx8{,}43\cdot10^8$: ce la fa appena una macchina, in poco più di $23$ ore.
---
**In un'ora.** Bisogna andare $23{,}43$ volte più in fretta, e servono $23{,}43^2\approx549$ macchine. La scadenza si paga al quadrato.
:::

::: esercizio Combinazione con un'analisi classica [medio]
Un problema ha $2^{80}$ casi. Un'analisi ordinaria, che dura un'ora, ne lascia $2^{50}$. Quanto dura la ricerca quantistica dopo l'analisi, a $10^4$ passi al secondo? E senza?
>>> soluzione
**Dopo l'analisi.** $\tfrac\pi4\cdot2^{25}\approx2{,}64\cdot10^7$ passi: $2640$ secondi, tre quarti d'ora.
---
**Senza.** $\tfrac\pi4\cdot2^{40}\approx8{,}64\cdot10^{11}$ passi: $8{,}64\cdot10^7$ secondi, quasi tre anni.
---
**La lettura.** Un'ora di matematica vale più di mille giorni di macchina. La struttura si usa prima, la ricerca dopo.
:::

::: esercizio Distanza fra stati e probabilità [avanzato]
Dimostra che due stati di lunghezza $1$ a distanza $d$ danno, per qualunque risultato di una misura nella base di partenza, probabilità complessive che differiscono al più di $2d$. (Il limite usato nella dimostrazione, $d$, è più fine e si ottiene in modo simile.)
>>> soluzione
**Una parte dello stato.** Sia $S$ l'insieme dei risultati, e $\ket{\psi_S}$, $\ket{\varphi_S}$ le parti dei due stati con le configurazioni in $S$. Le probabilità sono i quadrati delle loro lunghezze, $\ell^2$ e $\lambda^2$.
---
**Le lunghezze.** Due vettori a distanza $d$ hanno lunghezze che differiscono al più di $d$, e le parti in $S$ sono vicine almeno quanto gli stati interi: $|\ell-\lambda|\le d$.
---
**Le probabilità.** $|\ell^2-\lambda^2|=|\ell-\lambda|(\ell+\lambda)\le2d$, perché ogni parte ha lunghezza al più $1$. Con questo limite la dimostrazione darebbe $T\ge\tfrac{\sqrt N}{12}$. $\square$
:::

## Hai capito? {#domande}

::: domanda Significato del limite inferiore
Qualcuno annuncia un algoritmo quantistico che cerca fra $N$ casi, senza nessuna struttura, in $\log N$ domande. Che cosa puoi dire?
( ) Che servirà una macchina più grande per verificarlo. | Il limite vale per ogni macchina quantistica.
( ) Che è plausibile, perché Simon ottiene un risultato simile. | Simon sfrutta una promessa molto forte.
(x) Che è sbagliato, oppure usa di nascosto una struttura. | Senza struttura servono almeno $\tfrac{\sqrt N}6$ domande.
:::

::: domanda Durata con cento macchine
Una ricerca quantistica dura $100$ giorni su una macchina. Quanto dura dividendola fra $100$ macchine uguali?
( ) Un giorno. | Vale per la ricerca ordinaria.
(x) Dieci giorni. | I casi si dividono per $100$, i passi per $\sqrt{100}$.
( ) Cento giorni: i passi vanno in fila. | Ogni macchina ha meno casi, e quindi meno passi.
:::

::: domanda Ambiti favorevoli alla ricerca quantistica
In quale situazione la ricerca di Grover ha le migliori possibilità di servire?
( ) Quando i casi sono poche migliaia. | Una macchina ordinaria finisce in un istante.
(x) Quando il controllo di un caso è breve, i casi sono tantissimi e nessun metodo ordinario li riduce. | Così la scatola costa poco e il guadagno pesa.
( ) Quando il controllo di un caso richiede ore di calcolo. | Ogni passo durerebbe molto di più, e vanno eseguiti in fila.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Senza struttura servono almeno dell'ordine di $\sqrt N$ domande: Grover è ottimo.
- Un circuito che riesce con probabilità $p$ si amplifica in circa $\tfrac\pi{4\sqrt p}$ passi.
- Il pareggio cresce come il quadrato del rapporto fra le velocità, e $p$ macchine rendono $\sqrt p$.
- Prima si usa la struttura del problema, poi si cerca su ciò che resta.
:::

**Prima di questa lezione**: [Costruzione dell'oracolo](unit:algoritmo-di-grover-3); [Teorema di Gottesman-Knill e costo della porta T](unit:universalita-e-compilazione-4).

**Dopo questa lezione**: [Periodicità e trasformata di Fourier](unit:trasformata-di-fourier-quantistica-1), dove la struttura torna al centro; [Livelli di sicurezza e costo degli attacchi](unit:standard-e-migrazione-post-quantum-2), per il costo di un attacco con una scadenza.

**Per approfondire**: C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, «Strengths and weaknesses of quantum computing», 1997; C. Zalka, «Grover's quantum searching algorithm is optimal», 1999; G. Brassard, P. Høyer, M. Mosca, A. Tapp, «Quantum amplitude amplification and estimation», 2002; R. Babbush e altri, «Focus beyond quadratic speedups for error-corrected quantum advantage», 2021.
