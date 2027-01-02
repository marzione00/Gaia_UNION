---
unit: spazio-casualita-e-bqp-2
titolo: Algoritmi probabilistici e classe BPP
sottotitolo: Un algoritmo che ogni tanto sbaglia, e che conviene lo stesso: basta chiedergli la stessa cosa due volte
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Confronto fra copie remote
Un archivio da mille miliardi di byte ha una copia a Milano e una a Sydney. Sono ancora identiche, o un bit si è guastato? Spedire una copia intera richiede ore. Al telefono, con **trentadue** byte, si può avere la risposta con una probabilità di errore più piccola di uno su mille miliardi. Come si fa a confrontare mille miliardi di cose guardandone trentadue?
:::

Se i trentadue byte fossero ricavati sempre nello stesso modo, qualche coppia di archivi diversi darebbe lo stesso riassunto, e su quella coppia si sbaglierebbe **sempre**. La via d'uscita è scegliere il riassunto **a caso**.

## L'idea in parole {#idea}

::: idea La domanda a sorpresa
Un professore ha un'ora e un programma di cinquecento pagine. Se annuncia le domande, chi studia solo quelle passa. Se le estrae a caso, chi ha saltato metà del libro viene scoperto alla prima domanda una volta su due, e dopo dieci domande quasi certamente. Lo studente può scegliere **che cosa** saltare, ma lo sceglie prima di conoscere le domande. La forza del caso è qui: nessuno può prepararsi contro una scelta che ancora manca.
:::

L'analogia ha due limiti.

- Chi ha saltato una pagina sola quasi sempre se la cava. Per gli archivi serve una domanda che si accorga anche di **un** byte cambiato, e vedremo che esiste.
- Lo studente può avere una giornata storta. Per un algoritmo la probabilità di errore riguarda soltanto le monete tirate, ed è garantita per **ogni** ingresso.

## L'esperimento guidato {#esperimento}

Un [test per i numeri primi](unit:aritmetica-modulare-3), dovuto a Miller e Rabin, prende una base $a$ a caso e fa pochi conti: o dimostra che $n$ è composto, senza trovarne i divisori, oppure tace. Le basi che lo dimostrano si chiamano **testimoni**.

::: previsione Basi testimoni di un numero composto
$91=7\cdot13$ sembra primo. Le basi possibili vanno da $1$ a $90$. Quante ne smascherano la natura?
( ) $2$, i due divisori.
( ) $18$, i multipli di $7$ e di $13$.
(x) $72$.
( ) Tutte e $90$.
>>> esito
Settantadue su novanta: l'ottanta per cento. Cinquantaquattro di loro sono prive di fattori in comune con $91$, eppure lo accusano. Una base a caso sbaglia una volta su cinque; tre basi estratte a caso tacciono tutte meno di una volta su cento.
:::

::: laboratorio classi
{"vista":"testimoni","scelte":[{"nome":"91 = 7 · 13","n":91},{"nome":"341 = 11 · 31","n":341},{"nome":"97, primo","n":97},{"nome":"9, il più ingannevole","n":9}]}
---
Estrai qualche base. Con $97$ nessuna parlerà mai: è primo. Con $9$ i testimoni sono sei su otto, tre quarti esatti. Muovi il numero: trovi un composto che ne abbia ancora meno?
:::

## Il formalismo {#formalismo}

::: definizione Classe BPP
La classe dei problemi per cui esiste un algoritmo che lavora in tempo polinomiale, può tirare monete, e su **ogni** ingresso dà la risposta giusta con probabilità almeno $\tfrac23$.
:::

Il numero $\tfrac23$ è comodo, e un altro qualunque sopra $\tfrac12$ darebbe la stessa classe, grazie alla legge seguente.

::: legge Amplificazione per maggioranza
Se una prova sbaglia con probabilità $p<\tfrac12$, la maggioranza di $k$ prove indipendenti ($k$ dispari) sbaglia con probabilità al più $\bigl(4p(1-p)\bigr)^{k/2}$, che cala esponenzialmente con $k$.
:::

::: lettura Ventuno prove, una decisione
{"w":460,"h":196,"items":[{"t":"line","p":[20,150,444,150],"c":"ax","w":1.8},{"t":"poly","pts":[[26,150],[26,149.4],[40,149.4],[40,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"text","p":[33,168],"s":"0","c":"muted","size":12},{"t":"poly","pts":[[45,150],[45,148.7],[59,148.7],[59,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[64,150],[64,143.3],[78,143.3],[78,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[83,150],[83,128.7],[97,128.7],[97,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"text","p":[90,168],"s":"3","c":"muted","size":12},{"t":"poly","pts":[[102,150],[102,102.0],[116,102.0],[116,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[121,150],[121,68.4],[135,68.4],[135,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[140,150],[140,41.2],[154,41.2],[154,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"text","p":[147,168],"s":"6","c":"muted","size":12},{"t":"poly","pts":[[159,150],[159,33.4],[173,33.4],[173,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[178,150],[178,48.0],[192,48.0],[192,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[197,150],[197,76.3],[211,76.3],[211,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"text","p":[204,168],"s":"9","c":"muted","size":12},{"t":"poly","pts":[[216,150],[216,105.8],[230,105.8],[230,150]],"close":true,"c":"force2","fill":"force2","w":1,"parte":"p"},{"t":"poly","pts":[[235,150],[235,127.9],[249,127.9],[249,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[254,150],[254,140.8],[268,140.8],[268,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"text","p":[261,168],"s":"12","c":"muted","size":12},{"t":"poly","pts":[[273,150],[273,146.8],[287,146.8],[287,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[292,150],[292,149.1],[306,149.1],[306,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[311,150],[311,149.4],[325,149.4],[325,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"text","p":[318,168],"s":"15","c":"muted","size":12},{"t":"poly","pts":[[330,150],[330,149.4],[344,149.4],[344,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[349,150],[349,149.4],[363,149.4],[363,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[368,150],[368,149.4],[382,149.4],[382,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"text","p":[375,168],"s":"18","c":"muted","size":12},{"t":"poly","pts":[[387,150],[387,149.4],[401,149.4],[401,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[406,150],[406,149.4],[420,149.4],[420,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"poly","pts":[[425,150],[425,149.4],[439,149.4],[439,150]],"close":true,"c":"force4","fill":"force4","w":1,"parte":"e"},{"t":"text","p":[432,168],"s":"21","c":"muted","size":12},{"t":"line","p":[232,30,232,154],"c":"force","w":2.2,"dash":[5,4],"parte":"k"},{"t":"text","p":[241,42],"s":"da 11 errori in su","c":"force4","size":14,"a":"start","parte":"e"},{"t":"text","p":[241,62],"s":"la maggioranza sbaglia","c":"force4","size":14,"a":"start","parte":"e"},{"t":"text","p":[238,188],"s":"errori su 21 prove","c":"muted","size":13}]}
---
$$P(\text{errore})=\parte{e}{\sum_{j>k/2}}\binom kj\parte{p}{p}^{j}(1-p)^{k-j}\le\bigl(4p(1-p)\bigr)^{\parte{k}{k}/2}$$

[p] $p$ : la probabilità che una prova sbagli: qui $\tfrac13$
[k] $k$ : quante prove: qui $21$
[e] $j>k/2$ : i casi in cui gli errori sono la maggioranza: qui in tutto il $5{,}6$ per cento
:::

Se l'errore sta **da un lato solo**, come per i testimoni, la maggioranza è superflua: basta che parli **uno**, e $k$ silenzi ingannevoli di fila hanno probabilità al più $p^k$.

::: legge Impronta polinomiale di un archivio
Siano $a_0,\dots,a_{n-1}$ e $b_0,\dots,b_{n-1}$ due archivi diversi, con simboli minori del numero primo $p$. Se $r$ è estratto a caso fra $0$ e $p-1$,

$$P\Bigl(\sum_i a_i r^i\equiv\sum_i b_i r^i\pmod p\Bigr)\le\frac{n-1}{p}.$$
:::

Un bit guasto in un posto qualunque cambia il polinomio, e un polinomio diverso da zero ha pochi zeri. È la «domanda che si accorge di un solo byte».

::: approfondimento Rapporto fra P e BPP
È certo che $P\subseteq BPP\subseteq PSPACE$. Che $BPP$ stia dentro $NP$ è ignoto. La maggior parte degli studiosi pensa però che $P=BPP$: le monete sarebbero comode, e se ne potrebbe sempre fare a meno. Per i numeri primi è successo: dal $2002$ si riconoscono senza tirare a sorte. C'è anche una ragione profonda. Noam Nisan, Avi Wigderson e Russell Impagliazzo hanno mostrato che la difficoltà si può **trasformare** in caso: se certi problemi richiedono circuiti enormi, allora esistono sequenze costruite a tavolino che nessun algoritmo veloce distingue da quelle estratte a sorte, e bastano quelle. Wigderson ha ricevuto il premio Abel nel $2021$ e il premio Turing per il $2023$.
:::

## Le dimostrazioni {#dimostrazione}

**L'impronta.** La differenza $D(x)=\sum(a_i-b_i)x^i$ è un polinomio diverso da zero, di grado al più $n-1$, sul [campo](unit:gruppi-anelli-e-campi-finiti-2) $\mathbb Z_p$. In un campo ha al più $n-1$ radici. Le due impronte coincidono soltanto se $r$ è una di loro: al più $n-1$ casi su $p$. $\square$

**La maggioranza.** Una sequenza precisa di $k$ esiti con $j$ errori ha probabilità $p^j(1-p)^{k-j}$. Se $j\ge\tfrac k2$, spostare un fattore da $p$ a $1-p$ la può soltanto aumentare, perché $p<1-p$: quindi è al più $p^{k/2}(1-p)^{k/2}$. Le sequenze in tutto sono $2^k$, e sommando

$$P(\text{errore})\le2^k\,p^{k/2}(1-p)^{k/2}=\bigl(4p(1-p)\bigr)^{k/2}.$$

Con $p<\tfrac12$ la base è minore di $1$. $\square$

**$BPP\subseteq PSPACE$.** Un algoritmo che impiega $t(n)$ passi tira al più $t(n)$ monete. Si provano una dopo l'altra tutte le $2^{t(n)}$ sequenze, riusando la memoria, e si contano i sì: basta un contatore di $t(n)$ cifre. Poi si guarda se superano la metà. $\square$

## Esempi svolti {#esempi}

::: esempio Confronto fra due archivi
**I numeri.** $n=2^{40}\approx1{,}1\cdot10^{12}$ byte, $p=2^{61}-1$, che è primo.

**La telefonata.** Milano estrae $r$, calcola la sua impronta e detta i due numeri: $8+8$ byte. Sydney calcola la propria con lo stesso $r$ e confronta.

**L'errore.** Al più $\tfrac{2^{40}}{2^{61}}=2^{-21}$, circa uno su due milioni. Con una seconda $r$ indipendente, $2^{-42}$: uno su più di quattromila miliardi, e i byte dettati sono $32$.

**Da che lato.** Se gli archivi sono uguali le impronte coincidono sempre. Un disaccordo è quindi una prova certa; soltanto l'accordo può ingannare.
:::

Il programma guasta un byte su un milione e chiede cinque impronte. Poi, con un primo piccolo, cerca di ingannare il metodo costruendo apposta la differenza.

```python Una domanda a sorpresa
import random

def impronta(simboli, r, p):
    v = 0
    for s in reversed(simboli):
        v = (v * r + s) % p
    return v

random.seed(2002)
P = 2**61 - 1
milano = bytes(random.randrange(256) for _ in range(10**6))
sydney = bytearray(milano)
sydney[618033] ^= 1
for _ in range(5):
    r = random.randrange(P)
    print(impronta(milano, r, P) == impronta(sydney, r, P), end=" ")
print()

def ingannate(d, p):
    """Quante r danno impronta nulla alla differenza d."""
    return sum(impronta(d, r, p) == 0 for r in range(p))

p, n = 257, 50
a_caso = [ingannate([random.randrange(p) for _ in range(n)], p) for _ in range(200)]
apposta = [1]
for radice in range(1, n):
    apposta = [(a - radice * b) % p for a, b in zip([0] + apposta, apposta + [0])]
print("differenze a caso, in media:", sum(a_caso) / 200, "su", p)
print("differenza costruita apposta:", ingannate(apposta, p), "su", p)
>>> uscita
False False False False False 
differenze a caso, in media: 1.055 su 257
differenza costruita apposta: 49 su 257
```

Contro la differenza peggiore possibile il limite $\tfrac{n-1}{p}$ è raggiunto e mai superato. Chi vuole ingannare deve scegliere l'archivio **prima** di conoscere $r$, e con $p$ enorme le sue radici sono una goccia nel mare.

## Gli errori tipici {#errori}

::: errore Casualità attribuita agli ingressi
«Sbaglia sul dieci per cento dei file» e «su ogni file sbaglia una volta su dieci» sono frasi diverse. La seconda è quella di BPP: ripetendo si guarisce. Con la prima, sui file sfortunati si sbaglia sempre.
:::

::: errore Ripetizione con la stessa casualità
Rifare la prova con lo stesso $r$ dà la stessa risposta e nessuna informazione nuova. Le potenze $p^k$ valgono per estrazioni **indipendenti**.
:::

::: errore Diffidenza verso errori trascurabili
Una probabilità di $2^{-100}$ è molto più piccola di quella che, durante il calcolo, un raggio cosmico cambi un bit della memoria. Anche l'algoritmo «esatto» gira su una macchina che può guastarsi.
:::

## Esercizi {#esercizi}

::: esercizio Numero di basi per Miller-Rabin [base]
Per ogni numero dispari composto almeno $\tfrac34$ delle basi sono testimoni. Quante basi indipendenti servono perché un composto passi per primo con probabilità minore di uno su un milione?
>>> soluzione
**La condizione.** $k$ silenzi: al più $4^{-k}<10^{-6}$.
---
**Il conto.** $4^{10}=1\,048\,576>10^6$: bastano $10$ basi.
:::

::: esercizio Errore di un'impronta modulo un primo [base]
Due liste diverse di $1000$ numeri minori di $10\,007$, che è primo, si confrontano con un'impronta modulo $10\,007$. Quanto vale al più la probabilità di crederle uguali? E con tre valori di $r$ indipendenti?
>>> soluzione
**Una prova.** $\tfrac{999}{10\,007}\approx0{,}0998$.
---
**Tre prove.** L'errore sta da un lato solo, quindi si moltiplica: $0{,}0998^3\approx0{,}000995$, meno di uno su mille.
:::

::: esercizio Maggioranza di tre prove [medio]
Una prova sbaglia, da entrambi i lati, con probabilità $p$. Calcola la probabilità che sbagli la maggioranza di tre e dimostra che è minore di $p$ quando $0<p<\tfrac12$. Quanto vale per $p=\tfrac14$?
>>> soluzione
**Il conto.** Due errori o tre: $3p^2(1-p)+p^3=3p^2-2p^3$.
---
**Il confronto.** $p-3p^2+2p^3=p(1-p)(1-2p)$, positivo per $0<p<\tfrac12$.
---
**Con $\tfrac14$.** $\tfrac3{16}-\tfrac2{64}=\tfrac5{32}=0{,}15625$.
:::

::: esercizio Algoritmo di Freivalds [medio]
Qualcuno afferma che $AB=C$, con matrici $n\times n$. Estrai un vettore $r$ di zeri e uno a caso e confronta $A(Br)$ con $Cr$. Quante moltiplicazioni servono? Dimostra che, se $AB\ne C$, l'errore ha probabilità al più $\tfrac12$.
>>> soluzione
**Il costo.** Tre prodotti di una matrice per un vettore: $3n^2$, contro gli $n^3$ necessari a rifare il prodotto nel modo consueto.
---
**L'errore.** Sia $D=AB-C\ne0$, con $D_{ij}\ne0$. L'elemento $i$ di $Dr$ è $D_{ij}r_j$ più termini senza $r_j$. Fissati gli altri valori, dei due casi $r_j=0$ e $r_j=1$ al più uno lo annulla.
---
**La conclusione.** $Dr=0$ con probabilità al più $\tfrac12$. Venti prove: meno di uno su un milione. $\square$
:::

::: esercizio Lemma di Schwartz e Zippel [avanzato]
Sia $f(x_1,\dots,x_m)$ un polinomio diverso da zero sul campo $\mathbb Z_p$, di grado totale $d$. Estratti $r_1,\dots,r_m$ a caso, dimostra per induzione su $m$ che $P(f(r)=0)\le\tfrac dp$.
>>> soluzione
**Base.** Con una variabile, al più $d$ radici su $p$ valori.
---
**Passo.** Raccogli la potenza più alta di $x_1$: $f=x_1^k\,g(x_2,\dots,x_m)+\dots$, con $g\ne0$ di grado al più $d-k$. Per ipotesi $g(r_2,\dots,r_m)=0$ con probabilità al più $\tfrac{d-k}p$.
---
**Se $g$ non si annulla.** Resta un polinomio di grado $k$ nella sola $x_1$, che si annulla con probabilità al più $\tfrac kp$. In tutto $\tfrac{d-k}p+\tfrac kp=\tfrac dp$.
---
**A che serve.** Per sapere se due espressioni enormi sono lo stesso polinomio basta valutarle in un punto a caso. Un metodo veloce che faccia a meno del caso è ignoto. $\square$
:::

## Hai capito? {#domande}

::: domanda Significato della probabilità in BPP
Un algoritmo di BPP risponde bene con probabilità almeno $\tfrac23$. Probabilità rispetto a che cosa?
( ) A chi esegue il programma. | Il programma dà le stesse garanzie a tutti.
(x) Alle monete tirate, per qualunque ingresso fissato. | La garanzia vale anche per l'ingresso scelto da un avversario.
( ) Agli ingressi, estratti a caso. | Allora qualche ingresso potrebbe andare sempre male.
:::

::: domanda Conclusione da impronte diverse
Le impronte di Milano e Sydney risultano diverse. Che cosa si può dire degli archivi?
( ) Che sono probabilmente diversi. | È più che probabile: è certo.
(x) Che sono certamente diversi. | Archivi uguali danno sempre impronte uguali.
( ) Niente, finché la prova resta una sola. | Un disaccordo solo basta.
:::

::: domanda Arbitrarietà della costante due terzi
Nella definizione si sostituisce $\tfrac23$ con $0{,}51$. Che cosa succede alla classe?
( ) Diventa più piccola. | La richiesta è più debole, quindi al più crescerebbe.
( ) Comprende anche tutto NP. | Di questo nulla è dimostrato.
(x) Resta la stessa. | Un numero fisso di ripetizioni riporta sopra i due terzi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- BPP raccoglie i problemi risolti in tempo polinomiale tirando monete, con un errore limitato su ogni ingresso.
- Ripetere e prendere la maggioranza fa calare l'errore esponenzialmente.
- Due archivi enormi si confrontano valutando un polinomio in un punto a caso.
- Si pensa che $P=BPP$, e nessuno lo ha dimostrato.
:::

**Prima di questa lezione**: [Complessità in spazio](unit:spazio-casualita-e-bqp-1), [Varianza e principali leggi discrete](unit:variabili-discrete-2).

**Dopo questa lezione**: [Gerarchia delle classi di complessità](unit:spazio-casualita-e-bqp-3).

**Per approfondire**: M. Mitzenmacher, E. Upfal, *Probability and Computing*, 2017; M. O. Rabin, *Probabilistic Algorithm for Testing Primality*, 1980.
