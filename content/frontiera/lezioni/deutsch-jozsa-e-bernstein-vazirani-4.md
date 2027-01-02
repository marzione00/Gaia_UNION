---
unit: deutsch-jozsa-e-bernstein-vazirani-4
titolo: Algoritmo di Simon
sottotitolo: Poche letture e un sistema di equazioni, dove una macchina ordinaria si perde
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ricerca del periodo di una funzione
Una funzione $f$ prende $n$ bit e assegna a ogni ingresso un'etichetta. Le etichette vanno a coppie: ogni valore compare due volte, e i due ingressi di una coppia differiscono sempre per la stessa stringa $a$. Trova $a$.
:::

Basta vedere **una** coppia: se $f(x)=f(z)$, allora $a=x\oplus z$. La difficoltà è incontrarla. Per $n=100$ gli ingressi sono $2^{100}$, le etichette tutte diverse finché la coppia non compare, e un'etichetta sola non aiuta a indovinare dove si trovi la gemella. Una macchina ordinaria deve fare circa $2^{50}$ domande, un milione di miliardi. Nel 1994 Daniel Simon mostrò che a una macchina quantistica ne bastano poco più di cento.

È il primo problema in cui la distanza è esponenziale anche se la macchina ordinaria può tirare monete. Peter Shor lesse quel lavoro, e pochi mesi dopo ne trasse l'algoritmo che scompone i numeri in fattori.

## L'idea in parole {#idea}

::: idea La trama di un tessuto
Un tessuto ha un motivo che si ripete a distanza fissa. Guardandolo con un tubo sottile vedi un punto alla volta, e per trovare la distanza devi incontrare due volte lo stesso disegno. Illuminandolo da dietro, la trama proietta su uno schermo poche macchie luminose. Da nessuna macchia si ricava un punto del tessuto; dalla loro posizione si ricava la distanza.
:::

Ogni lettura quantistica è una macchia: una stringa $y$ legata ad $a$ dalla condizione $y\cdot a=0$. Una sola dice poco. Raccogliendone abbastanza si ottiene un sistema di equazioni, che si risolve con carta e penna.

L'analogia ha due limiti.

- Lo schermo mostra tutte le macchie insieme. Una misura ne dà una a caso, e per la successiva si ricomincia.
- Nel tessuto la distanza è una lunghezza. Qui è una stringa di bit, e «spostarsi di $a$» vuol dire cambiare i bit accesi in $a$.

## L'esperimento guidato {#esperimento}

Nel laboratorio $f$ ha sedici ingressi, coperti. Toccando una casella si chiede il suo valore, e si può cercare una coppia. Il pulsante dà invece una lettura quantistica: l'elenco a destra dice quali periodi sono ancora possibili.

::: previsione Periodi esclusi da una lettura
I periodi possibili, esclusa la stringa nulla, sono $15$. Arriva una prima lettura $y$, diversa da zero. Quanti ne restano?
( ) $14$: se ne esclude uno.
(x) $7$: quasi la metà.
( ) $1$: la lettura è il periodo.
( ) $15$: una lettura sola non dice nulla.
>>> esito
Delle $16$ stringhe, esattamente $8$ hanno $y\cdot a=0$; togliendo quella nulla ne restano $7$. Ogni lettura nuova dimezza le stringhe rimaste, e con tre letture indipendenti ne resta una sola oltre allo zero.
:::

::: laboratorio oracolo
{"vista":"simon","qubit":4,"periodo":9,"seme":2}
---
Cerca prima una coppia toccando le caselle, e conta quante te ne servono. Poi ricomincia con le letture quantistiche: quante ne occorrono? Che cosa succede quando esce una lettura che si può ottenere sommando quelle già avute?
:::

Con sedici ingressi i due metodi si equivalgono. La differenza nasce crescendo: ogni bit in più moltiplica per circa $1{,}4$ le domande ordinarie, e aggiunge una lettura a quelle quantistiche.

## Il formalismo {#formalismo}

::: definizione Problema di Simon
$f$ va da $n$ bit a $m\ge n-1$ bit. Esiste una stringa $a\neq0$ tale che $f(x)=f(z)$ se e solo se $z=x$ oppure $z=x\oplus a$. Si chiede $a$, usando $f$ come scatola chiusa.
:::

Questa volta il valore di $f$ ha molti bit, e l'uscita parte da $\ket{0\cdots0}$. Il circuito è $H$ sugli $n$ ingressi, la scatola, $H$ sugli $n$ ingressi, lettura degli ingressi.

**Dopo la scatola.** Lo stato è $\tfrac1{\sqrt{2^n}}\sum_x\ket x\ket{f(x)}$. Immaginiamo di leggere l'uscita, e che esca un certo valore. Gli ingressi compatibili sono due, $x_0$ e $x_0\oplus a$, e il registro resta in

$$\frac1{\sqrt2}\bigl(\ket{x_0}+\ket{x_0\oplus a}\bigr).$$

Ecco $a$, scritto nella distanza fra i due termini. Leggere subito darebbe uno dei due a caso, con $x_0$ diverso ogni volta: nessuna informazione. Le $H$ eliminano $x_0$.

::: lettura Che cosa sopravvive
{"w":454,"h":168,"items":[{"t":"text","p":[38,26],"s":"000","size":15,"c":"ax"},{"t":"rect","p":[21,38,34,34],"c":"force","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[38,62],"s":"A","size":19,"c":"force","parte":"f"},{"t":"poly","pts":[[38,76],[38,84],[308,84],[308,76]],"c":"force","w":2,"parte":"a"},{"t":"text","p":[92,26],"s":"001","size":15,"c":"ax"},{"t":"rect","p":[75,38,34,34],"c":"accent","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[92,62],"s":"B","size":19,"c":"accent","parte":"f"},{"t":"poly","pts":[[92,76],[92,98],[254,98],[254,76]],"c":"accent","w":2,"parte":"a"},{"t":"text","p":[146,26],"s":"010","size":15,"c":"ax"},{"t":"rect","p":[129,38,34,34],"c":"force2","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[146,62],"s":"C","size":19,"c":"force2","parte":"f"},{"t":"poly","pts":[[146,76],[146,112],[416,112],[416,76]],"c":"force2","w":2,"parte":"a"},{"t":"text","p":[200,26],"s":"011","size":15,"c":"ax"},{"t":"rect","p":[183,38,34,34],"c":"force3","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[200,62],"s":"D","size":19,"c":"force3","parte":"f"},{"t":"poly","pts":[[200,76],[200,126],[362,126],[362,76]],"c":"force3","w":2,"parte":"a"},{"t":"text","p":[254,26],"s":"100","size":15,"c":"ax"},{"t":"rect","p":[237,38,34,34],"c":"accent","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[254,62],"s":"B","size":19,"c":"accent","parte":"f"},{"t":"text","p":[308,26],"s":"101","size":15,"c":"ax"},{"t":"rect","p":[291,38,34,34],"c":"force","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[308,62],"s":"A","size":19,"c":"force","parte":"f"},{"t":"text","p":[362,26],"s":"110","size":15,"c":"ax"},{"t":"rect","p":[345,38,34,34],"c":"force3","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[362,62],"s":"D","size":19,"c":"force3","parte":"f"},{"t":"text","p":[416,26],"s":"111","size":15,"c":"ax"},{"t":"rect","p":[399,38,34,34],"c":"force2","r":5,"vuoto":true,"parte":"f"},{"t":"text","p":[416,62],"s":"C","size":19,"c":"force2","parte":"f"},{"t":"text","p":[227,156],"s":"ogni coppia dista a = 101","size":14.5,"c":"ax","parte":"a"}]}
---
$$H^{\otimes n}\,\frac{\ket{x_0}+\ket{x_0\oplus a}}{\sqrt2}=\frac1{\sqrt{2^{n+1}}}\sum_y\parte{f}{(-1)^{x_0\cdot y}}\,\parte{a}{\bigl(1+(-1)^{a\cdot y}\bigr)}\ket y$$

[f] $(-1)^{x_0\cdot y}$ : dipende dalla coppia uscita, ed è un segno: le probabilità lo ignorano
[a] $1+(-1)^{a\cdot y}$ : vale $2$ se $a\cdot y=0$, e $0$ se $a\cdot y=1$: escono soltanto le $y$ del primo tipo
:::

::: legge Algoritmo di Simon
Ogni esecuzione dà una stringa $y$ scelta a caso, in modo uniforme, fra le $2^{n-1}$ con $a\cdot y=0$. Con $n-1$ letture indipendenti il sistema $y_1\cdot a=0,\dots,y_{n-1}\cdot a=0$ ha una sola soluzione diversa da zero, ed è il periodo. In media bastano meno di $n+1$ esecuzioni.
:::

Il lavoro si divide fra due macchine. Quella quantistica produce equazioni, quella ordinaria le risolve con l'eliminazione, la stessa dei [sistemi lineari](unit:sistemi-lineari-3), usando la somma senza riporto. Alla fine si controlla con due domande: se $f(0)=f(a)$ il periodo è giusto.

**L'uscita si può lasciare stare.** Leggere l'uscita serviva al ragionamento. Se nessuno la legge, le probabilità sugli ingressi sono le stesse, perché ciò che si fa su un registro lascia intatte le statistiche dell'altro.

::: approfondimento Costo di un algoritmo classico
Dopo $k$ domande con etichette tutte diverse, le coppie controllate sono $\tfrac{k(k-1)}2$, e ciascuna esclude un valore di $a$. I valori sono $2^n-1$: per arrivare a metà servono circa $k\approx2^{n/2}$ domande. È lo stesso conto dei compleanni che dice quante persone servono perché due festeggino lo stesso giorno. Il vantaggio quantistico viene dalla promessa, che è una struttura rigida. Se le coppie fossero assortite a caso, senza un $a$ comune, il guadagno si ridurrebbe a una potenza: da $2^{n/2}$ a circa $2^{n/3}$.
:::

## Le dimostrazioni {#dimostrazione}

**Le letture possibili.** L'ampiezza di $\ket y$ è $\tfrac1{\sqrt{2^{n+1}}}\bigl((-1)^{x_0\cdot y}+(-1)^{(x_0\oplus a)\cdot y}\bigr)$. Poiché $(x_0\oplus a)\cdot y=x_0\cdot y\oplus a\cdot y$, si raccoglie $(-1)^{x_0\cdot y}$ e resta $1+(-1)^{a\cdot y}$. Se $a\cdot y=0$ la probabilità è $\tfrac4{2^{n+1}}=\tfrac1{2^{n-1}}$, uguale per tutte; altrimenti è zero. $\square$

**Quante esecuzioni.** Quando si hanno $j$ letture indipendenti, quelle che se ne ricavano per somma sono $2^j$. Una nuova lettura cade fra queste con probabilità $2^j/2^{n-1}$, e allora è inutile. L'attesa per passare da $j$ a $j+1$ è $\dfrac1{1-2^{j-n+1}}$. Sommando per $j=0,\dots,n-2$ si trova

$$\sum_{i=1}^{n-1}\frac1{1-2^{-i}}=(n-1)+\sum_{i=1}^{n-1}\frac1{2^i-1}<n-1+1{,}61.$$

La somma $1+\tfrac13+\tfrac17+\tfrac1{15}+\cdots$ vale infatti circa $1{,}607$. $\square$

**Il limite ordinario.** Prima di incontrare una coppia, le etichette sono tutte diverse e scelte a caso, quindi dicono soltanto quali $a$ sono esclusi. Dopo $k$ domande sono al più $\tfrac{k(k-1)}2$. Se $a$ è uniforme fra $2^n-1$ valori, la probabilità di aver incontrato la coppia è al più $\dfrac{k(k-1)}{2(2^n-1)}$: per farla arrivare a $\tfrac12$ serve $k(k-1)\ge2^n-1$. $\square$

## Esempi svolti {#esempi}

::: esempio Periodo da due letture indipendenti
Con $n=3$ sono uscite $y=101$ e $y=111$. Qual è il periodo?

**Le equazioni.** $a_2\oplus a_0=0$ e $a_2\oplus a_1\oplus a_0=0$.

**La soluzione.** Dalla prima $a_2=a_0$; sostituendo nella seconda $a_1=0$. L'unica stringa diversa da zero è $101$.

**Il controllo.** È il periodo della figura: $f(000)=f(101)=A$.
:::

::: esempio Letture linearmente dipendenti
Con $n=4$ escono nell'ordine $0110$, $1001$, $1111$, $0000$, $0010$. Quali servono? Quanto vale $a$?

**Quelle utili.** $0110$ e $1001$ sono indipendenti. $1111$ è la loro somma, $0000$ è sempre vera: nessuna delle due aggiunge condizioni. $0010$ è nuova.

**Il sistema.** $a_1=0$, poi $a_2\oplus a_1=0$ dà $a_2=0$, e $a_3\oplus a_0=0$ dà $a_3=a_0=1$. Il periodo è $1001$.

**La lettura.** Cinque esecuzioni per tre equazioni utili: poco più della media, che per $n=4$ è $4{,}48$.
:::

::: esempio Confronto per stringhe di $100$ bit
Con $n=100$ una macchina ordinaria fa un miliardo di domande al secondo, una quantistica mille. Quanto impiegano?

**L'ordinaria.** Circa $2^{50}\approx1{,}13\cdot10^{15}$ domande: $1{,}13\cdot10^6$ secondi, tredici giorni.

**La quantistica.** Circa $101$ esecuzioni: un decimo di secondo, più il sistema da risolvere.

**La lettura.** Raddoppiando $n$ la prima passa a circa quarantamila miliardi di anni, la seconda a due decimi di secondo. È una distanza che nessuna differenza di velocità può colmare.
:::

```python Letture ed equazioni, contro la ricerca di una coppia
from random import Random

r = Random(5)

def parità(x):
    return bin(x).count("1") % 2

def quantistica(n, a):
    """Raccoglie letture finché ne ha n-1 indipendenti; poi cerca l'unica stringa compatibile."""
    righe, volte = [], 0
    while len(righe) < n - 1:
        volte += 1
        y = r.getrandbits(n)
        while parità(y & a):                 # l'interferenza cancella le y con a·y = 1
            y = r.getrandbits(n)
        for riga in righe:
            y = min(y, y ^ riga)
        if y:
            righe = sorted([*righe, y], reverse=True)
    trovato = next(s for s in range(1, 2**n) if not any(parità(s & y) for y in righe))
    return volte, trovato

def ordinaria(n, a):
    """Domande a caso, tutte diverse, finché due etichette coincidono."""
    viste = set()
    for k, x in enumerate(r.sample(range(2**n), 2**n), 1):
        if min(x, x ^ a) in viste:
            return k
        viste.add(min(x, x ^ a))

for n in (4, 8, 12):
    q, o, giusti = 0, 0, 0
    for _ in range(300):
        a = r.randrange(1, 2**n)
        k, s = quantistica(n, a)
        q, o, giusti = q + k, o + ordinaria(n, a), giusti + (s == a)
    attesa = sum(1 / (1 - 2.0**-i) for i in range(1, n))
    print(f"n = {n:2}  letture {q / 300:5.2f} (attese {attesa:5.2f})  domande ordinarie {o / 300:6.1f}  giusti {giusti}/300")
>>> uscita
n =  4  letture  4.49 (attese  4.48)  domande ordinarie    5.0  giusti 300/300
n =  8  letture  8.71 (attese  8.60)  domande ordinarie   19.6  giusti 300/300
n = 12  letture 12.61 (attese 12.61)  domande ordinarie   78.8  giusti 300/300
```

La macchina quantistica è simulata usando la legge delle letture. Passando da $8$ a $12$ bit le letture crescono di quattro, le domande ordinarie si moltiplicano per circa quattro.

## Gli errori tipici {#errori}

::: errore Lettura scambiata per il periodo
Una lettura $y$ soddisfa $a\cdot y=0$, e di solito è diversa da $a$. Può perfino coincidere con $a$, quando $a$ ha un numero pari di uno. Il periodo esce dal sistema.
:::

::: errore Confusione fra letture e coppie
Dopo la scatola il registro contiene una coppia $x_0$, $x_0\oplus a$. In ogni esecuzione la coppia è diversa: sommare gli ingressi letti in due esecuzioni dà una stringa qualunque.
:::

::: errore Numero di esecuzioni fissato in anticipo
Le esecuzioni possono dare letture ripetute o nulle. Conta il numero di equazioni **indipendenti**, e la probabilità che le prime $n-1$ lo siano tutte è vicina al $29\%$.
:::

## Esercizi {#esercizi}

::: esercizio Ortogonalità fra letture e periodo [base]
Il periodo è $a=0110$. Quali di queste letture possono uscire: $1001$, $0100$, $1111$, $0111$?
>>> soluzione
**I prodotti.** $1001$: nessun posto in comune, $0$. $0100$: uno, $1$. $1111$: due, $0$. $0111$: due, $0$.
---
**La risposta.** Tutte tranne $0100$.
:::

::: esercizio Soluzione del sistema lineare [base]
Con $n=4$ sono uscite $1100$, $0110$, $0011$. Quanto vale $a$?
>>> soluzione
**Le equazioni.** $a_3=a_2$, $a_2=a_1$, $a_1=a_0$.
---
**La soluzione.** Tutti uguali e diversi da zero: $a=1111$.
:::

::: esercizio Probabilità di tre letture indipendenti [medio]
Con $n=4$ le letture possibili sono $8$. Qual è la probabilità che le prime tre siano indipendenti, e quindi bastino?
>>> soluzione
**Una alla volta.** La prima deve essere diversa da zero: $\tfrac78$. La seconda deve stare fuori da $\{0,y_1\}$: $\tfrac68$. La terza fuori dalle quattro stringhe generate: $\tfrac48$.
---
**Il prodotto.** $\tfrac78\cdot\tfrac68\cdot\tfrac48=\tfrac{168}{512}\approx0{,}33$. Al crescere di $n$ il prodotto $\prod(1-2^{-i})$ scende verso $0{,}289$ e lì si ferma.
:::

::: esercizio Verifica dell'esistenza di un periodo [medio]
Ti dicono che $f$ ha un periodo $a\neq0$ oppure che ha tutte le etichette diverse. Quali letture escono nel secondo caso? Come distingui i due casi?
>>> soluzione
**Etichette tutte diverse.** Dopo la scatola resta un ingresso solo, $\ket{x_0}$. Le $H$ lo portano in tutte le $2^n$ stringhe con la stessa probabilità.
---
**La differenza.** Con un periodo le letture stanno in una metà delle stringhe, e le indipendenti sono al più $n-1$. Se se ne trovano $n$ indipendenti, il periodo non esiste.
---
**Il rischio.** Se dopo $n+10$ letture le indipendenti sono ancora $n-1$, si risolve il sistema e si controlla $f(0)=f(a)$. Due domande tolgono ogni dubbio.
:::

::: esercizio Attacco al cifrario di Even-Mansour [avanzato]
Un cifrario di prova usa due chiavi segrete $k_1,k_2$ di $n$ bit e una permutazione nota $P$: cifra $x$ in $E(x)=P(x\oplus k_1)\oplus k_2$. Mostra che $f(x)=E(x)\oplus P(x)$ soddisfa $f(x)=f(x\oplus k_1)$. Che cosa ne segue, per chi può interrogare $E$ in sovrapposizione?
>>> soluzione
**Il conto.** $f(x\oplus k_1)=P(x\oplus k_1\oplus k_1)\oplus k_2\oplus P(x\oplus k_1)=P(x)\oplus k_2\oplus P(x\oplus k_1)$.
---
**Il confronto.** $f(x)=P(x\oplus k_1)\oplus k_2\oplus P(x)$: sono gli stessi tre addendi. Il periodo nascosto è $k_1$.
---
**La conseguenza.** Con circa $n$ letture si trova $k_1$, e poi $k_2=E(0)\oplus P(k_1)$. L'attacco richiede che il dispositivo cifri sovrapposizioni. Chi possiede soltanto messaggi già cifrati, scritti su un disco, ne resta escluso. $\square$
:::

## Hai capito? {#domande}

::: domanda Trattamento di una lettura ripetuta
Esce due volte la stessa $y$. Che cosa fai?
( ) Concludi che $y$ è il periodo. | $y$ è legata ad $a$ da $a\cdot y=0$, e di solito è diversa.
( ) Ricominci da capo, perché la macchina ha sbagliato. | Le ripetizioni sono previste: le letture sono estratte a caso.
(x) La ignori e fai un'altra esecuzione. | Un'equazione già scritta non restringe i periodi possibili.
:::

::: domanda Origine del vantaggio esponenziale
Che cosa rende il problema di Simon tanto più facile per una macchina quantistica?
(x) Tutte le coppie hanno la stessa distanza, e l'interferenza la fa emergere. | Con coppie assortite a caso il guadagno sarebbe molto minore.
( ) La macchina legge tutte le etichette insieme. | Ne può leggere una per esecuzione.
( ) Le porte quantistiche sono più veloci. | Il conto riguarda il numero di domande, qualunque sia la velocità.
:::

::: domanda Verifica classica del periodo
Hai risolto il sistema e trovato $a$. Come verifichi il risultato?
(x) Chiedendo $f(0)$ e $f(a)$, e controllando che siano uguali. | Per la promessa due etichette uguali distano esattamente $a$.
( ) È impossibile: il segreto resta soltanto probabile. | Una coppia con la stessa etichetta è una prova.
( ) Ripetendo tutto molte volte. | Funziona, e costa cento volte tanto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Dopo la scatola il registro contiene due ingressi a distanza $a$; le $H$ tolgono la posizione e lasciano la distanza.
- Ogni lettura è un'equazione $a\cdot y=0$: con $n-1$ indipendenti si trova $a$.
- Circa $n$ esecuzioni contro circa $2^{n/2}$: la distanza è esponenziale anche per chi tira monete.
- La macchina quantistica dà indizi, quella ordinaria li mette insieme e controlla.
:::

**Prima di questa lezione**: [Algoritmo di Bernstein-Vazirani](unit:deutsch-jozsa-e-bernstein-vazirani-3); [Algoritmo di eliminazione di Gauss](unit:sistemi-lineari-3).

**Dopo questa lezione**: [Ricerca non strutturata](unit:algoritmo-di-grover-1), per il caso senza struttura; [Periodicità e trasformata di Fourier](unit:trasformata-di-fourier-quantistica-1), per i periodi fra numeri interi.

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezione 2.5; D. R. Simon, «On the power of quantum computation», 1997; M. Kaplan, G. Leurent, A. Leverrier, M. Naya-Plasencia, «Breaking symmetric cryptosystems using quantum period finding», 2016.
