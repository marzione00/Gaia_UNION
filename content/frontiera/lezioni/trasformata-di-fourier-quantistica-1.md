---
unit: trasformata-di-fourier-quantistica-1
titolo: Periodicità e trasformata di Fourier
sottotitolo: Uno stato che si ripete a intervalli fissi, e la porta che ne trova il passo
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Periodo con origine sconosciuta
Un tamburo batte sempre con lo stesso intervallo: per esempio ai secondi $3,10,17,24,\dots$ Puoi ascoltare un solo colpo, scelto a caso, e poi la registrazione viene cancellata. Ne arriva un'altra con lo stesso passo e un inizio diverso, e anche lì senti un colpo solo. Dopo quante registrazioni conosci il passo?
:::

Mai. L'inizio cambia ogni volta, e un colpo isolato può cadere in qualunque secondo: le letture sono numeri a caso. Il passo è scritto nella **distanza** fra i colpi, e nessuno dei colpi, da solo, la contiene.

Nella stessa situazione si trova chi prepara un registro quantistico con i termini $\ket3,\ket{10},\ket{17},\dots$ e poi lo misura. La trasformata di Fourier quantistica cambia la domanda: prima della lettura trasforma le posizioni in frequenze, e la frequenza di un ritmo non dipende dal momento in cui comincia.

## L'idea in parole {#idea}

::: idea La corda e l'orecchio
Un microfono registra la posizione della membrana istante per istante: migliaia di numeri, che cambiano se la registrazione parte un attimo dopo. L'orecchio sente una nota, e la nota è la stessa. L'orecchio risponde alla frequenza e trascura l'istante di partenza.
:::

Una successione che si ripete ogni $r$ posti ha frequenza $\tfrac1r$, più i suoi multipli. Dopo la trasformata l'ampiezza sta soltanto su quelle frequenze: un pettine di denti a distanza $r$ diventa un pettine di denti a distanza $\tfrac Nr$, dove $N$ è il numero di posti del registro.

L'analogia ha due limiti.

- L'orecchio sente tutte le frequenze insieme. La misura ne dà una, scelta a caso fra quelle presenti.
- Un suono si può riascoltare. Lo stato si consuma con la lettura, e va preparato di nuovo.

## L'esperimento guidato {#esperimento}

Nel laboratorio il registro ha $5$ qubit, cioè $32$ posti. In alto ci sono le probabilità di leggere ogni posto prima della trasformata, in basso dopo. I cursori cambiano il passo del ritmo e la sua prima battuta.

::: previsione Invarianza delle letture per traslazione
Il passo è $4$. Sposti la prima battuta da $1$ a $2$. Che cosa accade ai picchi in basso?
( ) Si spostano di uno anche loro.
( ) Si spostano di $8$.
(x) Restano dove sono, con la stessa altezza.
( ) Cambiano altezza e restano nello stesso posto.
>>> esito
Spostare il ritmo cambia le **fasi** delle ampiezze trasformate, che nel disegno non compaiono, e lascia intatte le probabilità. È la proprietà che rende utile la trasformata: l'inizio, che era a caso, sparisce dalle letture.
:::

::: laboratorio trasformata
{"vista":"ritmo","qubit":5,"periodo":4,"inizio":1}
---
Prova i passi $2$, $4$, $8$ e $16$: quanti picchi vedi, e a che distanza? Poi scegli $5$ o $6$, che lasciano un resto dividendo $32$: dove cadono i picchi adesso? Quanto è alto quello in zero?
:::

Più il ritmo è fitto, più i picchi sono radi. Il prodotto fra il passo del ritmo e la distanza dei picchi vale sempre $32$.

## Il formalismo {#formalismo}

Un registro di $n$ qubit ha $N=2^n$ configurazioni, che qui leggiamo come i numeri da $0$ a $N-1$.

::: definizione Trasformata di Fourier quantistica
È la trasformazione, indicata con $\mathrm{QFT}$, che porta ogni $\ket x$ in una somma di tutti i termini, con ampiezze uguali e fasi che girano a velocità $x$:

$$\mathrm{QFT}\,\ket x=\frac1{\sqrt N}\sum_{y=0}^{N-1}e^{2\pi i\,xy/N}\,\ket y.$$
:::

Passando da un termine al successivo la lancetta della fase avanza di $\tfrac xN$ di giro. Per $x=0$ tutte le lancette sono ferme; per $x=1$ fanno un giro in tutto; per $x=N/2$ mezzo giro a ogni passo, e si hanno segni alterni.

Le formule sono quelle della [trasformata di Fourier discreta](unit:serie-di-potenze-e-di-fourier-4), che si usa per suoni e immagini. Cambia l'oggetto a cui si applica: là un elenco di $N$ numeri scritti in memoria, qui le $N$ ampiezze di uno stato di $n$ qubit.

::: lettura Da un ritmo ai suoi picchi
{"w":494,"h":198,"items":[{"t":"line","p":[20,74,420,74],"c":"muted","w":1.4},{"t":"text","p":[20,20],"s":"passo r = 4","size":14.5,"c":"force2","a":"start","parte":"r"},{"t":"rect","p":[36.4,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[86.0,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[135.6,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[185.2,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[234.8,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[284.4,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[334.0,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"rect","p":[383.6,34.4,8,39.6],"c":"force2","r":1.5,"parte":"r"},{"t":"line","p":[20,170,420,170],"c":"muted","w":1.4},{"t":"text","p":[20,116],"s":"picchi ogni N/r = 8","size":14.5,"c":"force","a":"start","parte":"p"},{"t":"rect","p":[24.0,130.4,8,39.6],"c":"force","r":1.5,"parte":"p"},{"t":"rect","p":[123.2,130.4,8,39.6],"c":"force","r":1.5,"parte":"p"},{"t":"rect","p":[222.4,130.4,8,39.6],"c":"force","r":1.5,"parte":"p"},{"t":"rect","p":[321.6,130.4,8,39.6],"c":"force","r":1.5,"parte":"p"},{"t":"arrow","p":[444,60,444,142],"c":"accent","w":2.6,"parte":"f"},{"t":"text","p":[470,107],"s":"QFT","size":15,"c":"accent","parte":"f"},{"t":"text","p":[90.0,92],"s":"5","size":13.5,"c":"muted"},{"t":"text","p":[40.4,92],"s":"1","size":13.5,"c":"muted"},{"t":"text","p":[28.0,188],"s":"0","size":13.5,"c":"muted"},{"t":"text","p":[127.2,188],"s":"8","size":13.5,"c":"muted"},{"t":"text","p":[226.4,188],"s":"16","size":13.5,"c":"muted"},{"t":"text","p":[325.6,188],"s":"24","size":13.5,"c":"muted"}]}
---
$$\sqrt{\frac rN}\,\sum_{j}\parte{r}{\ket{x_0+jr}}\;\parte{f}{\xrightarrow{\;\mathrm{QFT}\;}}\;\frac1{\sqrt r}\sum_{k=0}^{r-1}e^{2\pi i\,x_0k/r}\,\parte{p}{\Bigl|\,k\,\frac Nr\Bigr\rangle}$$

[r] $\ket{x_0+jr}$ : le battute: partono da $x_0$, e distano $r$
[f] $\mathrm{QFT}$ : cambia posizioni in frequenze
[p] $k\,\tfrac Nr$ : i picchi: multipli di $\tfrac Nr$, tutti con probabilità $\tfrac1r$
:::

::: legge Trasformata di uno stato periodico
Se $r$ divide $N$, uno stato con ampiezze uguali nei posti $x_0,x_0+r,x_0+2r,\dots$ dà dopo la trasformata soltanto letture della forma $k\tfrac Nr$, ciascuna con probabilità $\tfrac1r$. L'inizio $x_0$ compare nelle fasi e in nessuna probabilità.
:::

**Dalle letture al passo.** Ogni lettura è un multiplo di $\tfrac Nr$. Raccogliendone alcune, il massimo comun divisore fra le letture e $N$ è, quasi sempre, proprio $\tfrac Nr$. È lo schema [di Simon](unit:deutsch-jozsa-e-bernstein-vazirani-4) con un cambiamento: là lo spostamento era una somma senza riporto e bastavano le $H$, qui è una somma ordinaria fra numeri interi.

**Se $r$ non divide $N$.** I picchi cadono vicino ai multipli di $\tfrac Nr$, che ora sono frazionari, e si allargano sulle colonne accanto. Con un registro abbastanza lungo restano stretti, e dalla lettura si risale al passo con una frazione. È ciò che accade nell'algoritmo di Shor.

::: approfondimento Autostati della traslazione
Gli stati $\mathrm{QFT}\ket x$ hanno una proprietà che li distingue da tutti gli altri: spostando il registro di un posto, $\ket y\to\ket{y+1}$ con l'ultimo che torna al primo, ciascuno di essi resta uguale a sé stesso a meno di una fase, $e^{-2\pi ix/N}$. Sono gli stati fermi dello spostamento. Un ritmo è uno stato che resta identico spostandolo di $r$ posti: scritto con questi stati contiene soltanto quelli per cui $r$ spostamenti fanno un numero intero di giri. Quelli sono i picchi.
:::

## Le dimostrazioni {#dimostrazione}

**Lancette che si sommano o si annullano.** Consideriamo la somma di $m$ lancette, ciascuna avanzata di $\varphi$ giri rispetto alla precedente: $\sum_{j=0}^{m-1}e^{2\pi i\,j\varphi}$. Se $\varphi$ è un numero intero le lancette puntano tutte nella stessa direzione, e la somma vale $m$. Altrimenti la somma è una serie geometrica e vale $\dfrac{e^{2\pi i\,m\varphi}-1}{e^{2\pi i\varphi}-1}$, che è zero quando $m\varphi$ è intero.

**Il pettine.** Le battute sono $m=\tfrac Nr$, con ampiezza $\tfrac1{\sqrt m}$. L'ampiezza di $\ket y$ dopo la trasformata è

$$\frac1{\sqrt{mN}}\sum_{j=0}^{m-1}e^{2\pi i\,(x_0+jr)y/N}=\frac{e^{2\pi i\,x_0y/N}}{\sqrt{mN}}\sum_{j=0}^{m-1}e^{2\pi i\,jy/m}.$$

Le lancette avanzano di $\varphi=\tfrac ym$, e $m\varphi=y$ è intero: la somma vale $m$ se $y$ è multiplo di $m=\tfrac Nr$, e zero altrimenti. Nel primo caso il modulo è $\tfrac m{\sqrt{mN}}=\sqrt{\tfrac mN}=\tfrac1{\sqrt r}$. $\square$

## Esempi svolti {#esempi}

::: esempio Periodo quattro in sedici posti
Il registro ha $N=16$ posti e lo stato è $\tfrac12\bigl(\ket3+\ket7+\ket{11}+\ket{15}\bigr)$. Che cosa si legge dopo la trasformata?

**I picchi.** $\tfrac Nr=4$: le letture possibili sono $0$, $4$, $8$, $12$, ognuna con probabilità $\tfrac14$.

**Le fasi.** Il termine $\ket4$ porta $e^{2\pi i\cdot3\cdot4/16}=e^{2\pi i\cdot3/4}=-i$. Con inizio $0$ sarebbe stato $1$: la differenza c'è e non si vede.

**La lettura.** Uscendo $12$ e poi $8$, il massimo comun divisore fra $12$, $8$ e $16$ è $4$, e il passo è $\tfrac{16}4=4$.
:::

::: esempio Periodo ridotto da un divisore comune
Il passo è $r=8$ in un registro di $N=64$ posti. Le letture sono multipli di $8$. Quali, da sole, rivelano $r$?

**Il conto.** Dalla lettura $8k$ si calcola $\tfrac{8k}{64}=\tfrac k8$ e si riduce la frazione. Il denominatore è $8$ se $k$ è dispari.

**Quelle buone.** $k=1,3,5,7$: metà delle volte. Con $k=2$ la frazione è $\tfrac14$ e suggerisce un passo $4$, sbagliato.

**Il rimedio.** Due letture. Il minimo comune multiplo dei due denominatori è $8$ se almeno un $k$ è dispari: tre volte su quattro.
:::

::: esempio Costo della trasformata classica
Un registro di $30$ qubit ha un miliardo di ampiezze. Quante operazioni fa un calcolatore ordinario per trasformarle? Quante porte servono alla macchina quantistica?

**L'ordinario.** Con l'algoritmo veloce circa $N\log_2N=2^{30}\cdot30\approx3{,}2\cdot10^{10}$ operazioni.

**La quantistica.** Il circuito, che si costruirà [fra due lezioni](unit:trasformata-di-fourier-quantistica-3), ha $\tfrac{n(n+1)}2=465$ porte e qualche scambio.

**La lettura.** I due lavori danno cose diverse. Il primo consegna un miliardo di numeri, il secondo **una** lettura a caso, con probabilità date da quei numeri. Per trasformare un'immagine il secondo è inutile.
:::

```python Un ritmo prima e dopo, e il passo ricavato dalle letture
from cmath import exp, pi
from math import gcd, sqrt
from random import Random

def qft(a):
    N = len(a)
    return [sum(a[x] * exp(2j * pi * x * y / N) for x in range(N)) / sqrt(N) for y in range(N)]

def ritmo(N, r, inizio):
    posti = range(inizio, N, r)
    return [1 / sqrt(len(posti)) if x in posti else 0 for x in range(N)]

for r, inizio in ((8, 0), (8, 5), (6, 5)):
    p = [abs(a) ** 2 for a in qft(ritmo(64, r, inizio))]
    alti = {y: round(v, 3) for y, v in enumerate(p) if v > 0.05}
    print(f"r = {r}  inizio {inizio}: {alti}")

caso = Random(2)
p = [abs(a) ** 2 for a in qft(ritmo(64, 8, 3))]
for quante in (1, 2, 4):
    giusti = 0
    for _ in range(4000):
        comune = 64
        for y in caso.choices(range(64), weights=p, k=quante):
            comune = gcd(comune, y)
        giusti += 64 // comune == 8
    print(f"letture usate {quante}: passo giusto nel {giusti / 40:.0f}%")
>>> uscita
r = 8  inizio 0: {0: 0.125, 8: 0.125, 16: 0.125, 24: 0.125, 32: 0.125, 40: 0.125, 48: 0.125, 56: 0.125}
r = 8  inizio 5: {0: 0.125, 8: 0.125, 16: 0.125, 24: 0.125, 32: 0.125, 40: 0.125, 48: 0.125, 56: 0.125}
r = 6  inizio 5: {0: 0.156, 11: 0.112, 21: 0.112, 32: 0.156, 43: 0.112, 53: 0.112}
letture usate 1: passo giusto nel 51%
letture usate 2: passo giusto nel 74%
letture usate 4: passo giusto nel 94%
```

Con inizio $0$ e con inizio $5$ le letture sono identiche. Con passo $6$ i picchi cadono fra due posti, e quelli centrali si dividono fra i vicini.

## Gli errori tipici {#errori}

::: errore Accesso atteso a tutte le ampiezze
Lo stato trasformato contiene tutte le ampiezze, e se ne legge una configurazione sola. Per ricostruire lo spettro di un suono servirebbero milioni di preparazioni, e prima ancora un modo per caricare il suono nelle ampiezze.
:::

::: errore Lettura confusa con il periodo
La lettura è un multiplo di $\tfrac Nr$. Con $N=64$ e lettura $24$ il passo si ricava riducendo $\tfrac{24}{64}=\tfrac38$: è $8$, o un suo multiplo.
:::

::: errore Trasformata dopo la misura
Se si misura prima, resta $\ket x$ e basta. La sua trasformata ha tutte le probabilità uguali a $\tfrac1N$, e il ritmo è perduto.
:::

## Esercizi {#esercizi}

::: esercizio Posizione dei massimi [base]
$N=128$, passo $r=16$, inizio $9$. Quali letture sono possibili, e con quale probabilità?
>>> soluzione
**La distanza.** $\tfrac{128}{16}=8$: letture $0,8,16,\dots,120$.
---
**Le probabilità.** Sono $16$ letture con probabilità $\tfrac1{16}$. L'inizio $9$ non compare.
:::

::: esercizio Periodo da tre letture [base]
Con $N=256$ escono $96$, $160$ e $32$. Qual è il passo più probabile?
>>> soluzione
**Il divisore comune.** $\operatorname{MCD}(96,160,32,256)=32$.
---
**Il passo.** $\tfrac{256}{32}=8$. Potrebbe essere anche un multiplo di $8$, se le letture fossero state tutte sfortunate; un'altra lettura lo chiarisce.
:::

::: esercizio Frazione di letture utili [medio]
Una lettura $k\tfrac Nr$ rivela $r$ da sola se $k$ e $r$ non hanno fattori comuni. Quanto vale la probabilità per $r=7$, $r=12$ e $r=16$?
>>> soluzione
**Sette.** Vanno bene $1,\dots,6$: $\tfrac67\approx86\%$.
---
**Dodici.** $1,5,7,11$: $\tfrac4{12}\approx33\%$.
---
**Sedici.** I dispari: $\tfrac8{16}=50\%$. Conta quanti fattori primi diversi ha $r$, e quanto sono piccoli.
:::

::: esercizio Sovrapposizione di due posizioni [medio]
Lo stato è $\tfrac1{\sqrt2}\bigl(\ket0+\ket d\bigr)$ in un registro di $N$ posti. Calcola la probabilità della lettura $y$. Che cosa si legge per $d=\tfrac N2$?
>>> soluzione
**L'ampiezza.** $\tfrac1{\sqrt{2N}}\bigl(1+e^{2\pi i\,dy/N}\bigr)$.
---
**La probabilità.** $\tfrac1{2N}\bigl(2+2\cos\tfrac{2\pi dy}N\bigr)=\tfrac2N\cos^2\tfrac{\pi dy}N$: un'onda dolce, invece di picchi netti. Servono molte battute per avere picchi stretti.
---
**Con $d=\tfrac N2$.** $\cos^2\tfrac{\pi y}2$ vale $1$ per $y$ pari e $0$ per $y$ dispari: escono soltanto i pari.
:::

::: esercizio Traslazione e fasi [avanzato]
Dimostra che spostare uno stato qualunque di $s$ posti, $\ket x\to\ket{x+s}$ con ritorno da capo, moltiplica l'ampiezza trasformata di $\ket y$ per $e^{2\pi i\,sy/N}$. Che cosa ne segue per le probabilità?
>>> soluzione
**Il conto.** Se le ampiezze sono $a_x$, quelle spostate valgono $a_{x-s}$. L'ampiezza trasformata è $\tfrac1{\sqrt N}\sum_xa_{x-s}e^{2\pi i\,xy/N}$.
---
**Il cambio di nome.** Con $x=u+s$ diventa $e^{2\pi i\,sy/N}\cdot\tfrac1{\sqrt N}\sum_ua_ue^{2\pi i\,uy/N}$. Il ritorno da capo è lecito, perché aggiungere $N$ a $x$ aggiunge $y$ giri interi.
---
**Le probabilità.** Il fattore ha modulo $1$: restano tutte uguali, per qualunque stato. $\square$
:::

## Hai capito? {#domande}

::: domanda Informazione perduta sull'origine
Quale informazione sul ritmo va perduta leggendo dopo la trasformata?
( ) Il passo. | Il passo decide dove stanno i picchi.
(x) La posizione della prima battuta. | Finisce nelle fasi, che le probabilità ignorano.
( ) Nessuna: la trasformata si può invertire. | Si può invertire finché nessuno misura.
:::

::: domanda Distanza fra i massimi e periodo
Il passo del ritmo si dimezza. Che cosa accade ai picchi?
( ) Restano gli stessi, più alti. | Cambia anche il posto in cui stanno.
( ) Raddoppiano, a distanza dimezzata. | È quello che accade alle battute.
(x) Diventano la metà, a distanza doppia. | La distanza è $\tfrac Nr$, e le letture possibili sono $r$.
:::

::: domanda Natura del vantaggio quantistico
In che senso la trasformata quantistica è più veloce di quella ordinaria?
(x) Trasforma le ampiezze di uno stato con pochissime porte, e ne offre una lettura a caso. | Serve quando una lettura basta, come per trovare un passo.
( ) In nessuno, perché servono comunque $N$ porte. | Ne bastano circa $\tfrac{n^2}2$.
( ) Dà gli stessi $N$ numeri con meno operazioni. | I numeri restano nelle ampiezze, e da lì non si leggono.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $\mathrm{QFT}\ket x$ ha ampiezze uguali e fasi che avanzano di $\tfrac xN$ di giro a ogni termine.
- Un ritmo di passo $r$ diventa un pettine di picchi a distanza $\tfrac Nr$, e l'inizio sparisce dalle letture.
- Poche letture danno il passo con un massimo comun divisore.
- Le ampiezze trasformate restano nello stato, e ogni lettura ne consegna una frequenza sola.
:::

**Prima di questa lezione**: [Algoritmo di Simon](unit:deutsch-jozsa-e-bernstein-vazirani-4); [Identità di Parseval e campionamento](unit:serie-di-potenze-e-di-fourier-4), per la trasformata sui numeri.

**Dopo questa lezione**: [Matrice e forma a prodotto](unit:trasformata-di-fourier-quantistica-2).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezioni 3.4 e 3.5; D. Coppersmith, «An approximate Fourier transform useful in quantum factoring», 1994.
