---
unit: stima-di-fase-3
titolo: Precisione della stima
sottotitolo: Le letture si addensano attorno al valore vero, e pochi qubit in più bastano a fidarsene
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Fase priva di scrittura binaria finita
Una porta ha fase $\varphi=\tfrac13$. In base due è $0{,}010101\dots$, senza fine. Con tre qubit di controllo si possono leggere soltanto otto valori: $0,\tfrac18,\tfrac28,\dots,\tfrac78$. Nessuno è $\tfrac13$. Che cosa esce?
:::

Nel $69\%$ dei casi $\tfrac38$, che è il valore più vicino, nel $17\%$ $\tfrac28$, dall'altra parte. Nel restante $14\%$ esce uno degli altri sei, anche lontano. Quasi tutte le fasi interessanti sono di questo tipo: l'energia di una molecola non ha nessuna ragione per essere una frazione con denominatore $2^t$.

Bisogna quindi sapere quanto spesso la lettura è buona, e che cosa fare perché lo sia quasi sempre.

## L'idea in parole {#idea}

::: idea Una nota fra due tasti
Un cantante tiene una nota che sta fra due tasti del pianoforte. Un accordatore elettronico, che conosce soltanto i tasti, ne indica uno dei due: di solito il più vicino, qualche volta l'altro, di rado uno sbagliato di molto. Con uno strumento che divide ogni tasto in otto parti, un errore di qualche parte è ancora entro il tasto giusto.
:::

È il rimedio che useremo: si leggono più cifre di quelle che servono, e poi si arrotonda. L'errore resta, e finisce nelle cifre che si buttano.

L'analogia ha due limiti.

- L'accordatore migliora ascoltando più a lungo la stessa nota. Qui ogni lettura chiude il conto, e per averne un'altra si riparte.
- I tasti hanno un primo e un ultimo. Le fasi stanno su un cerchio: $0$ e $\tfrac78$ sono vicini, e una fase di $0{,}99$ può dare la lettura $0$.

## L'esperimento guidato {#esperimento}

Nel laboratorio si scelgono la fase e il numero di qubit di controllo. La linea tratteggiata è la fase vera, le colonne sono le probabilità delle letture.

::: previsione Fase meno favorevole
Per quale fase, con quattro qubit di controllo, la lettura più probabile ha la probabilità più bassa?
( ) Una fase vicinissima a un valore leggibile.
(x) Una fase esattamente a metà fra due valori leggibili.
( ) La fase $\tfrac12$.
( ) È la stessa per tutte le fasi.
>>> esito
A metà strada i due valori vicini si dividono la probabilità alla pari, circa $40{,}5\%$ ciascuno. Insieme fanno l'$81\%$. Il resto si disperde su tutte le altre letture, che diventano più rare allontanandosi.
:::

::: laboratorio fase
{"vista":"picco","qubit":4,"fase":0.34}
---
Muovi la fase da $0{,}3125$ a $0{,}375$, cioè da un posto al successivo, e segui le due colonne più alte. Poi fissa $\varphi=0{,}34$ e aumenta i qubit: le colonne lontane scompaiono o si avvicinano soltanto alla linea? Che cosa accade con $\varphi=0{,}99$?
:::

Aumentando i qubit la forma del gruppo di colonne resta quasi la stessa, contata in posti. A restringersi è la larghezza di un posto, e con essa l'errore sulla fase.

## Il formalismo {#formalismo}

I controlli arrivano alla trasformata inversa nello stato $\tfrac1{\sqrt N}\sum_je^{2\pi i\,j\varphi}\ket j$, con $N=2^t$. L'ampiezza della lettura $y$ è la media di $N$ lancette, ciascuna avanzata di $\varphi-\tfrac yN$ rispetto alla precedente. Chiamiamo $\delta=N\varphi-y$ la distanza fra la fase e la lettura, misurata in posti.

::: lettura La probabilità di una lettura
{"w":446,"h":200,"items":[{"t":"line","p":[20,170,432,170],"c":"muted","w":1.4},{"t":"rect","p":[27.5,169.0,17,1.0],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[36.0,188],"s":"0","size":13,"c":"muted"},{"t":"rect","p":[52.9,168.7,17,1.3],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[61.4,188],"s":"1","size":13,"c":"muted"},{"t":"rect","p":[78.3,168.1,17,1.9],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[86.8,188],"s":"2","size":13,"c":"muted"},{"t":"rect","p":[103.7,166.5,17,3.5],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[112.19999999999999,188],"s":"3","size":13,"c":"muted"},{"t":"rect","p":[129.1,160.3,17,9.7],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[137.6,188],"s":"4","size":13,"c":"muted"},{"t":"rect","p":[154.5,68.8,17,101.2],"c":"force","r":1.5,"parte":"v"},{"t":"text","p":[163.0,188],"s":"5","size":13,"c":"muted"},{"t":"rect","p":[179.9,107.4,17,62.6],"c":"force","r":1.5,"parte":"v"},{"t":"text","p":[188.39999999999998,188],"s":"6","size":13,"c":"muted"},{"t":"rect","p":[205.3,161.7,17,8.3],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[213.79999999999998,188],"s":"7","size":13,"c":"muted"},{"t":"rect","p":[230.7,166.8,17,3.2],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[239.2,188],"s":"8","size":13,"c":"muted"},{"t":"rect","p":[256.1,168.2,17,1.8],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[264.6,188],"s":"9","size":13,"c":"muted"},{"t":"rect","p":[281.5,168.8,17,1.2],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[290.0,188],"s":"10","size":13,"c":"muted"},{"t":"rect","p":[306.9,169.0,17,1.0],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[315.4,188],"s":"11","size":13,"c":"muted"},{"t":"rect","p":[332.3,169.2,17,0.8],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[340.79999999999995,188],"s":"12","size":13,"c":"muted"},{"t":"rect","p":[357.7,169.2,17,0.8],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[366.2,188],"s":"13","size":13,"c":"muted"},{"t":"rect","p":[383.1,169.2,17,0.8],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[391.59999999999997,188],"s":"14","size":13,"c":"muted"},{"t":"rect","p":[408.5,169.2,17,0.8],"c":"force2","r":1.5,"parte":"r"},{"t":"text","p":[417.0,188],"s":"15","size":13,"c":"muted"},{"t":"line","p":[174.17600000000002,170,174.17600000000002,24],"c":"accent","w":2,"dash":true,"parte":"f"},{"t":"text","p":[182.17600000000002,30],"s":"la fase vera: 16φ = 5,44","size":14.5,"c":"accent","a":"start","parte":"f"},{"t":"text","p":[150.0,82.75287745399515],"s":"51%","size":14.5,"c":"force","a":"end","parte":"v"},{"t":"text","p":[202.39999999999998,113.39887154020911],"s":"31%","size":14.5,"c":"force","a":"start","parte":"v"}]}
---
$$P(y)=\biggl(\frac{\sin\pi\delta}{N\sin(\pi\delta/N)}\biggr)^2,\qquad\parte{f}{\delta=N\varphi-y}$$

[f] $\delta$ : quanti posti separano la lettura dalla fase vera
[v] $|\delta|\le1$ : i due posti vicini: insieme almeno l'$81\%$
[r] $|\delta|>1$ : le code: scendono come $\tfrac1{\delta^2}$
:::

Se la fase è un valore leggibile, $\delta$ è zero per quella lettura e un numero intero per tutte le altre: la prima esce con certezza, come nella [lezione precedente](unit:stima-di-fase-2).

::: legge Probabilità di una lettura corretta
Il valore leggibile più vicino a $\varphi$ esce con probabilità almeno $\tfrac4{\pi^2}\approx40{,}5\%$. Uno dei due che racchiudono $\varphi$ esce con probabilità almeno $\tfrac8{\pi^2}\approx81\%$.
:::

**Qualche qubit in più.** Vogliamo $m$ cifre binarie, cioè un errore minore di $\tfrac1{2^m}$. Con $t=m+e$ controlli ogni posto è largo $\tfrac1{2^t}$, e si può sbagliare di $2^e$ posti restando entro l'errore voluto. Le code scendono abbastanza in fretta perché bastino pochi $e$.

::: legge Numero di controlli per la precisione voluta
Per avere $m$ cifre con probabilità di sbagliare al più $\varepsilon$ bastano

$$t=m+\Bigl\lceil\log_2\Bigl(2+\frac1{2\varepsilon}\Bigr)\Bigr\rceil$$

qubit di controllo: tre in più per un rischio del $10\%$, sei per l'$1\%$, nove per l'uno per mille.
:::

Ogni qubit in più raddoppia però gli usi della porta. Esiste una strada più economica: ripetere una stima corta e prendere la **mediana**. Se ogni lettura è buona l'$81\%$ delle volte, la mediana di molte sbaglia soltanto quando più della metà sono cattive, e questo diventa rarissimo in fretta.

**Con un controllo solo.** Leggendo una cifra alla volta si ottengono esattamente le stesse probabilità, perché le due versioni del circuito differiscono soltanto nel momento in cui si misura.

::: approfondimento Finestre di apodizzazione
Le code nascono dai bordi: la somma sulle lancette comincia e finisce di colpo, come una nota attaccata e troncata. Chi analizza i suoni conosce il rimedio: far crescere e calare il volume con dolcezza. Qui vuol dire preparare i controlli in uno stato con ampiezze più grandi al centro del registro e quasi nulle ai bordi, invece che tutte uguali. Le letture lontane diventano rarissime, a prezzo di un picco un poco più largo. Le stime più accurate dei costi per la chimica usano questa variante.
:::

## Le dimostrazioni {#dimostrazione}

**La formula.** L'ampiezza è $\tfrac1N\sum_{j=0}^{N-1}e^{2\pi i\,j\delta/N}$. È una somma geometrica, e vale $\tfrac1N\cdot\dfrac{e^{2\pi i\delta}-1}{e^{2\pi i\delta/N}-1}$. Poiché $|e^{i\alpha}-1|=2\bigl|\sin\tfrac\alpha2\bigr|$, il modulo è $\dfrac{|\sin\pi\delta|}{N|\sin(\pi\delta/N)|}$. $\square$

**Il valore più vicino.** Ha $|\delta|\le\tfrac12$. Usando $\sin x\le x$ al denominatore il modulo è almeno $\tfrac{\sin\pi\delta}{\pi\delta}$, che decresce al crescere di $|\delta|$ e per $\tfrac12$ vale $\tfrac2\pi$. Il quadrato è $\tfrac4{\pi^2}$. Per i due valori che racchiudono $\varphi$ le distanze sono $\delta$ e $1-\delta$: la somma dei quadrati è minima quando sono uguali, e lì vale $\tfrac8{\pi^2}$. $\square$

**Le code.** Per $|\delta|\le\tfrac N2$ si ha $\sin(\pi|\delta|/N)\ge\tfrac{2|\delta|}N$, e quindi $P(y)\le\tfrac1{4\delta^2}$. Le letture che distano più di $k$ posti hanno, dalle due parti, $|\delta|>k,k+1,\dots$ La loro probabilità totale è al più

$$2\sum_{l=k}^\infty\frac1{4l^2}\le\frac12\int_{k-1}^\infty\frac{dl}{l^2}=\frac1{2(k-1)}.$$

Con $k=2^e-1$ si ottiene $\tfrac1{2(2^e-2)}\le\varepsilon$ quando $2^e\ge2+\tfrac1{2\varepsilon}$. $\square$

## Esempi svolti {#esempi}

::: esempio Distribuzione delle letture per un terzo
$\varphi=\tfrac13$, $t=3$. Calcola la probabilità di leggere $3$ e quella di leggere $2$.

**Le distanze.** $8\varphi=\tfrac83\approx2{,}667$: $\delta=-\tfrac13$ per $3$, $\delta=\tfrac23$ per $2$. In entrambi i casi $\sin^2\pi\delta=\tfrac34$.

**Le probabilità.** $\dfrac{0{,}75}{64\sin^27{,}5°}\approx0{,}688$ e $\dfrac{0{,}75}{64\sin^215°}\approx0{,}175$.

**La lettura.** Insieme fanno l'$86\%$, sopra il minimo dell'$81\%$, perché la fase è più vicina a uno dei due.
:::

::: esempio Dieci cifre con rischio dell'$1\%$
Vuoi dieci cifre binarie con un rischio dell'$1\%$. Quanti controlli e quanti usi della porta?

**I controlli.** $2+\tfrac1{0{,}02}=52$, e $\log_252\approx5{,}7$: sei in più, $t=16$.

**Gli usi.** $2^{16}-1=65\,535$, contro i $1023$ di una stima con dieci controlli.

**Un'altra strada.** Undici controlli costano $2047$ usi. Una lettura cade in uno dei due posti attorno alla fase almeno l'$81\%$ delle volte, e in quel caso l'errore è sotto $\tfrac1{2^{11}}$. La mediana di $15$ letture sbaglia al più nello $0{,}3\%$ dei casi, con $15\cdot2047=30\,705$ usi: meno della metà, e su circuiti $32$ volte più corti.
:::

::: esempio Letture vicine al giro completo
$\varphi=0{,}98$ e $t=4$. Quali letture escono più spesso? Quale media aritmetica darebbero?

**I posti.** $16\varphi=15{,}68$: i vicini sono $15$ e $16$, cioè $0$. Il più vicino è $0$.

**L'inganno.** Letture come $0,0,15,0,15$ hanno media $6$, cioè una fase $0{,}375$, che è assurda.

**Il rimedio.** Su un cerchio si sommano le lancette: la direzione della somma di $e^{2\pi iy/16}$ è la stima giusta.
:::

```python Letture attorno alla fase, qubit in più, mediana
from math import comb, pi, sin

def quota(t, fase, y):
    N = 2**t
    d = (fase - y / N) % 1
    s = sin(pi * d)
    return 1.0 if abs(s) < 1e-12 else (sin(pi * d * N) / (N * s)) ** 2

def lontano(a, b):
    d = (a - b) % 1
    return min(d, 1 - d)

print("un terzo, tre qubit:", " ".join(f"{quota(3, 1 / 3, y):.3f}" for y in range(8)))

m = 4                                              # cifre volute
print("qubit in più, rischio nel caso peggiore, limite")
for e in range(6):
    t, peggio = m + e, 0
    for k in range(200):
        f = (5 + k / 200) / 2**m
        fuori = sum(quota(t, f, y) for y in range(2**t) if lontano(y / 2**t, f) >= 2**-m)
        peggio = max(peggio, fuori)
    limite = f"{1 / (2 * (2**e - 2)):.3f}" if e > 1 else "  -"
    print(f"{e:6} {peggio:.4f}   {limite}")

for n in (1, 5, 15, 25):
    sbaglia = sum(comb(n, k) * 0.19**k * 0.81 ** (n - k) for k in range((n + 1) // 2, n + 1))
    print(f"mediana di {n:2} letture: sbaglia al più nel {100 * sbaglia:.3f}%")
>>> uscita
un terzo, tre qubit: 0.016 0.032 0.175 0.688 0.047 0.019 0.013 0.012
qubit in più, rischio nel caso peggiore, limite
     0 0.1868     -
     1 0.0981     -
     2 0.0497   0.250
     3 0.0249   0.083
     4 0.0124   0.036
     5 0.0062   0.017
mediana di  1 letture: sbaglia al più nel 19.000%
mediana di  5 letture: sbaglia al più nel 5.053%
mediana di 15 letture: sbaglia al più nel 0.303%
mediana di 25 letture: sbaglia al più nel 0.022%
```

Il rischio vero è circa tre volte più piccolo del limite. Aggiungere un qubit lo dimezza e raddoppia le porte; aggiungere letture lo riduce molto più in fretta.

## Gli errori tipici {#errori}

::: errore Affidamento a una sola lettura
Una lettura su cinque può cadere fuori dai due posti vicini, e qualche volta molto lontano. Servono qubit in più, oppure più letture.
:::

::: errore Media aritmetica delle letture
Una sola lettura lontana sposta la media di molto, e vicino allo zero la media perde ogni senso. La mediana, o la somma delle lancette, resiste.
:::

::: errore Cifre aggiuntive ritenute affidabili
I qubit aggiunti servono a proteggere le prime $m$ cifre. Le ultime $e$ sono quelle in cui si accumula l'errore, e vanno buttate.
:::

## Esercizi {#esercizi}

::: esercizio Lettura più probabile [base]
$\varphi=0{,}3$ e $t=4$. Quale lettura è la più probabile? Quanto dista dalla fase vera?
>>> soluzione
**Il posto.** $16\cdot0{,}3=4{,}8$: la lettura $5$.
---
**La distanza.** $\tfrac5{16}=0{,}3125$: l'errore è $0{,}0125$, un quinto di posto.
:::

::: esercizio Controlli per otto cifre affidabili [base]
Quanti qubit di controllo servono per otto cifre con rischio del $5\%$? E con rischio dell'uno per mille?
>>> soluzione
**Cinque per cento.** $2+\tfrac1{0{,}1}=12$, $\log_212\approx3{,}6$: quattro in più, $t=12$.
---
**Uno per mille.** $2+500=502$, $\log_2502\approx8{,}97$: nove in più, $t=17$.
:::

::: esercizio Probabilità per una fase intermedia [medio]
Per $t$ grande e una fase esattamente a metà fra due posti, calcola la probabilità dei due posti a distanza $\tfrac32$ e quella dei due a distanza $\tfrac52$. Quanto resta fuori?
>>> soluzione
**La formula.** Per $N$ grande $P=\bigl(\tfrac{\sin\pi\delta}{\pi\delta}\bigr)^2$, e a metà strada $\sin^2\pi\delta=1$: $P=\tfrac1{\pi^2\delta^2}$.
---
**I valori.** Distanza $\tfrac12$: $40{,}5\%$ ciascuno. Distanza $\tfrac32$: $\tfrac4{9\pi^2}\approx4{,}5\%$. Distanza $\tfrac52$: $\tfrac4{25\pi^2}\approx1{,}6\%$.
---
**Il resto.** $81{,}1+9{,}0+3{,}2=93{,}3$: fuori resta il $6{,}7\%$. Le code calano, e lentamente.
:::

::: esercizio Risoluzione di due livelli vicini [medio]
Due fasi differiscono di $0{,}003$ giri. Quanti controlli servono perché distino almeno quattro posti? Quante volte agisce la porta?
>>> soluzione
**I posti.** $0{,}003\cdot2^t\ge4$ chiede $2^t\ge1333$: $t=11$, con $2048$ posti, e distanza $6{,}1$.
---
**Gli usi.** $2047$. È dell'ordine di $\tfrac1{0{,}003}\approx333$, moltiplicato per la sicurezza voluta.
:::

::: esercizio Affidabilità della mediana [avanzato]
Ogni lettura è buona con probabilità $p>\tfrac12$. Dimostra che la mediana di $n$ letture, $n$ dispari, è buona se lo sono più della metà, e che la probabilità del contrario è al più $\bigl(4p(1-p)\bigr)^{n/2}$.
>>> soluzione
**La mediana.** Le letture buone stanno in un intervallo attorno alla fase. Se sono più della metà, a sinistra dell'intervallo ce ne sono meno di metà, e così a destra: quella di mezzo cade dentro.
---
**Una successione cattiva.** Una successione con $k\ge\tfrac n2$ letture cattive ha probabilità $(1-p)^kp^{n-k}\le\bigl(p(1-p)\bigr)^{n/2}$, perché $1-p<p$ e aumentare $k$ la fa scendere.
---
**Il totale.** Le successioni sono al più $2^n$: la somma è al più $2^n\bigl(p(1-p)\bigr)^{n/2}=\bigl(4p(1-p)\bigr)^{n/2}$. Con $p=0{,}81$ ogni coppia di letture moltiplica il rischio per $0{,}62$. $\square$
:::

## Hai capito? {#domande}

::: domanda Origine dell'incertezza sulla lettura
La porta è perfetta e la fase è $\tfrac13$. Da dove viene l'incertezza della lettura?
( ) Dagli errori di arrotondamento della macchina. | La macchina è perfetta, e nessuno arrotonda.
(x) Dal fatto che lo stato dei controlli sta fra due configurazioni leggibili. | La trasformata inversa lo porta in una sovrapposizione di letture vicine.
( ) Dal bersaglio, che cambia durante il calcolo. | Lo stato proprio resta identico.
:::

::: domanda Funzione dei qubit di guardia
Vuoi dieci cifre e usi quattordici controlli. Che cosa fai delle ultime quattro?
( ) Le tengo: danno una precisione maggiore. | Sono le cifre in cui cade l'errore.
( ) Le uso per correggere le prime con un codice. | Nessun codice: basta arrotondare.
(x) Le butto dopo aver arrotondato. | Servivano ad assorbire le letture vicine a quella giusta.
:::

::: domanda Invarianza della probabilità di successo
Passi da $t$ a $t+1$ controlli. Come cambia la probabilità di cadere in uno dei due posti che racchiudono la fase?
(x) Resta fra l'$81\%$ e il $100\%$, e i posti sono larghi la metà. | La precisione raddoppia, la sicurezza no.
( ) Raddoppia. | Una probabilità già sopra l'$81\%$ non può raddoppiare.
( ) Si dimezza, perché le letture possibili sono il doppio. | Le letture si addensano comunque attorno alla fase.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Se la fase ha infinite cifre, le letture si addensano attorno al valore vero: almeno $40{,}5\%$ sul posto più vicino, $81\%$ sui due vicini.
- Le code scendono come $\tfrac1{\delta^2}$.
- Con $\lceil\log_2(2+\tfrac1{2\varepsilon})\rceil$ controlli in più il rischio scende a $\varepsilon$.
- La mediana di più letture corte costa meno di una lettura lunga.
:::

**Prima di questa lezione**: [Algoritmo di stima di fase](unit:stima-di-fase-2); [Periodi, traslazioni, addizione](unit:trasformata-di-fourier-quantistica-4).

**Dopo questa lezione**: [Spettri di energia e conteggio quantistico](unit:stima-di-fase-4).

**Per approfondire**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sezione 5.2.1; R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, «Quantum algorithms revisited», 1998; R. Babbush e altri, «Encoding electronic spectra in quantum circuits with linear T complexity», 2018.
