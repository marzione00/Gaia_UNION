---
unit: crittografia-su-reticoli-1
titolo: Reticoli e basi
sottotitolo: Gli stessi punti descritti da frecce corte o da frecce lunghe, e un problema che diventa intrattabile con le dimensioni
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ricerca di un problema senza periodo
I lucchetti di oggi si reggono su due problemi, scomporre numeri grandi e trovare logaritmi discreti. Entrambi nascondono un [periodo](unit:algoritmo-di-shor-1), e un calcolatore quantistico trova i periodi. Per sostituirli serve un problema difficile **senza** periodi nascosti, in cui esista però una scorciatoia segreta per chi deve decifrare. Dove cercarlo?
:::

In un luogo dall'aspetto innocuo: una distesa ordinata di punti, come gli alberi di un frutteto. Dato un punto qualunque del terreno, qual è l'albero più vicino? In due dimensioni basta guardare. In cinquecento nessuno sa farlo in tempo utile, a meno di possedere la descrizione giusta del frutteto.

## L'idea in parole {#idea}

::: idea Due modi di girare la stessa città
Una città ha gli incroci disposti in modo regolare. Un tassista conosce due vie brevi, una verso est e una verso nord, e raggiunge ogni incrocio ripetendole. Un turista conosce soltanto due linee di autobus, lunghissime e quasi parallele: anche combinando quelle si arriva dappertutto, a forza di andate e ritorni. Ora si chiede a entrambi di portarsi il più vicino possibile a un certo portone. Il tassista arrotonda il numero delle sue vie e si ferma lì davanti. Il turista arrotonda il numero delle corse, e si ritrova dall'altra parte della città.
:::

Gli incroci sono gli stessi. Cambia la descrizione: quella del tassista è la chiave segreta, quella del turista si può pubblicare.

L'analogia ha due limiti.

- Su una mappa il turista guarderebbe il disegno e troverebbe le vie brevi da solo. In due dimensioni è vero, ed esiste un metodo per farlo. Con centinaia di dimensioni manca la mappa, e il metodo si inceppa.
- Una città ha un centro e dei confini. Un reticolo continua all'infinito, uguale in ogni punto.

## L'esperimento guidato {#esperimento}

I puntini sono il reticolo. Le due frecce sono la base in uso, e l'area verde la sua maglia. La croce è il bersaglio: toccando il piano la si sposta. Il pallino pieno è il punto trovato arrotondando le coordinate nella base, il cerchio quello davvero più vicino.

::: previsione Area della maglia
Un reticolo è descritto da due frecce lunghe $67$ e $79$ unità: $(31,59)$ e $(37,70)$. Un'altra base dello stesso reticolo è $(3,-1)$ e $(1,4)$. Quanto è grande la maglia, cioè il parallelogramma, della prima base?
( ) Circa $5300$, il prodotto delle lunghezze.
( ) Circa $2600$, la metà.
(x) $13$, come quella della seconda.
( ) Dipende dal punto di partenza.
>>> esito
$13$: $|31\cdot70-59\cdot37|=|2170-2183|$. L'area della maglia è lo spazio che spetta a ogni punto, e i punti sono gli stessi. Due frecce tanto lunghe racchiudono così poco perché sono quasi allineate.
:::

::: laboratorio reticoli
{"vista":"base","bersaglio":[6.4,3.2],"scelte":[{"nome":"lunga","u":[9,5],"v":[5,4]},{"nome":"corta","u":[4,1],"v":[1,3]},{"nome":"molto lunga","u":[13,8],"v":[9,7],"bersaglio":[2.5,2.4]}]}
---
Con la base lunga tocca il piano in dieci punti diversi: quante volte il pallino pieno cade nel cerchio? Poi usa i comandi in fondo per ridurre la base, e ripeti. Come cambiano i due vettori a ogni passo?
:::

La base lunga indovina una minoranza delle volte. Dopo la riduzione i due vettori sono corti e quasi perpendicolari, e l'arrotondamento sbaglia soltanto vicino ai bordi delle maglie.

## Il formalismo {#formalismo}

::: definizione Reticolo e base
Dati $n$ vettori indipendenti $\vect b_1,\dots,\vect b_n$, il **reticolo** che generano è l'insieme di tutte le loro combinazioni a coefficienti **interi**:

$$\mathcal L=\{x_1\vect b_1+\dots+x_n\vect b_n:\ x_i\in\mathbb Z\}.$$

I vettori si dicono **base** del reticolo.
:::

In uno [spazio vettoriale](unit:spazi-basi-e-dimensione-2) i coefficienti sono numeri qualunque e i punti riempiono tutto. Chiederli interi lascia dei vuoti, e con i vuoti nasce la domanda su chi sia il più vicino.

::: legge Basi dello stesso reticolo
Due basi generano lo stesso reticolo quando si passa dall'una all'altra con una matrice di numeri interi e determinante $\pm1$. Il volume della maglia, $|\det(\vect b_1,\dots,\vect b_n)|$, è lo stesso per tutte.
:::

::: lettura Due descrizioni degli stessi punti
{"w":436,"h":204,"items":[{"t":"circle","p":[21,76,3],"c":"muted"},{"t":"circle","p":[46,151,3],"c":"muted"},{"t":"circle","p":[71,101,3],"c":"muted"},{"t":"circle","p":[96,51,3],"c":"muted"},{"t":"circle","p":[96,176,3],"c":"muted"},{"t":"circle","p":[121,126,3],"c":"muted"},{"t":"circle","p":[146,76,3],"c":"muted"},{"t":"circle","p":[171,151,3],"c":"muted"},{"t":"circle","p":[196,101,3],"c":"muted"},{"t":"circle","p":[221,51,3],"c":"muted"},{"t":"circle","p":[221,176,3],"c":"muted"},{"t":"circle","p":[246,126,3],"c":"muted"},{"t":"circle","p":[271,76,3],"c":"muted"},{"t":"circle","p":[296,151,3],"c":"muted"},{"t":"circle","p":[321,101,3],"c":"muted"},{"t":"circle","p":[346,51,3],"c":"muted"},{"t":"circle","p":[346,176,3],"c":"muted"},{"t":"circle","p":[371,126,3],"c":"muted"},{"t":"circle","p":[396,76,3],"c":"muted"},{"t":"circle","p":[421,151,3],"c":"muted"},{"t":"poly","pts":[[171,151],[196,101],[121,126]],"c":"force","w":1.5,"dash":"4 4","parte":"b"},{"t":"arrow","p":[96,176,171,151],"c":"force","w":3,"parte":"b"},{"t":"arrow","p":[96,176,121,126],"c":"force","w":3,"parte":"b"},{"t":"arrow","p":[96,176,346,51],"c":"accent","w":3,"parte":"l"},{"t":"arrow","p":[96,176,271,76],"c":"accent","w":3,"parte":"l"},{"t":"circle","p":[96,176,5],"c":"ax"},{"t":"text","p":[179,171],"s":"base corta","size":15,"c":"force","a":"start","parte":"b"},{"t":"text","p":[208.5,54.8],"s":"base lunga","size":15,"c":"accent","a":"end","parte":"l"}]}
---
$$\parte{l}{\begin{pmatrix}10&5\\7&4\end{pmatrix}}=\begin{pmatrix}3&1\\2&1\end{pmatrix}\parte{b}{\begin{pmatrix}3&1\\1&2\end{pmatrix}}$$

[b] base corta : vettori brevi e ben separati, maglia di area $5$
[l] base lunga : combinazioni intere dei primi, con la stessa area
:::

Ogni riga è un vettore. La matrice di passaggio ha determinante $3\cdot1-1\cdot2=1$.

::: definizione Problemi del vettore più corto e più vicino
Dato un reticolo attraverso una sua base qualunque:

- **vettore più corto**: trovare il punto del reticolo più vicino all'origine, diverso dall'origine;
- **vettore più vicino**: dato un punto $\vect t$ dello spazio, trovare il punto del reticolo a distanza minima.
:::

::: metodo Arrotondamento di Babai
1. Si scrive il bersaglio nella base: $\vect t=c_1\vect b_1+\dots+c_n\vect b_n$, con $c_i$ reali.
2. Si arrotonda ogni $c_i$ all'intero più vicino, $x_i$.
3. La risposta è $x_1\vect b_1+\dots+x_n\vect b_n$.
:::

L'errore è una combinazione dei vettori di base con coefficienti fra $-\tfrac12$ e $\tfrac12$: al più metà della somma delle loro lunghezze. Con vettori corti è piccolo, con vettori lunghi è enorme. Le coordinate si calcolano comunque in un istante: la differenza sta tutta nella **qualità** della base.

::: metodo Riduzione di Lagrange e Gauss
1. Si ordinano i due vettori in modo che $\vect u$ sia il più corto.
2. Si calcola $m$, l'intero più vicino a $\tfrac{\vect u\cdot\vect v}{\vect u\cdot\vect u}$. Se è $0$ si è finito.
3. Si sostituisce $\vect v$ con $\vect v-m\vect u$, e si ricomincia.
:::

È l'[algoritmo di Euclide](unit:aritmetica-modulare-2) con le frecce al posto dei numeri. In due dimensioni trova sempre il vettore più corto, e in pochi passi.

**Che cosa cambia in alto.** Nel $1982$ Arjen Lenstra, Hendrik Lenstra e László Lovász trovarono un metodo veloce per ogni dimensione $n$, e ne porta le iniziali: LLL. Il prezzo è la qualità. Il vettore che restituisce è garantito entro un fattore che cresce **esponenzialmente** con $n$. Per scendere verso il più corto vero i migliori metodi noti impiegano un tempo proporzionale a circa $2^{0{,}292\,n}$, e a $2^{0{,}257\,n}$ con una macchina quantistica.

::: legge Difficoltà nota dei reticoli
Per reticoli generici nessun algoritmo noto, ordinario o quantistico, trova vettori molto corti in tempo polinomiale nella dimensione. Il vantaggio quantistico noto accorcia l'esponente di circa un ottavo.
:::

Il verbo è «conoscere»: come per la [scomposizione dei numeri](unit:algoritmo-di-shor-1), la difficoltà è un fatto osservato in quarant'anni di tentativi, e manca una dimostrazione.

::: approfondimento Il caso medio e il caso peggiore
Un cifrario sceglie le sue chiavi a sorte, e la sorte potrebbe dare esemplari facili: certi numeri grandi si scompongono in un attimo. Nel $1996$ Miklós Ajtai dimostrò per i reticoli un teorema senza uguali in crittografia. Chi sapesse risolvere una certa famiglia di esemplari **presi a caso** saprebbe risolvere i reticoli **peggiori**, tutti. Scegliere a sorte è quindi sicuro quanto scegliere il caso più difficile, purché i peggiori siano davvero difficili.
:::

## Le dimostrazioni {#dimostrazione}

**Il volume è comune.** Siano $B$ e $B'$ due basi dello stesso reticolo, con i vettori per righe. Ogni riga di $B'$ è combinazione intera delle righe di $B$: $B'=UB$ con $U$ intera. Per lo stesso motivo $B=VB'$ con $V$ intera. Quindi $VU=I$ e $\det V\det U=1$: due interi con prodotto $1$ valgono entrambi $1$ o entrambi $-1$. Allora $|\det B'|=|\det B|$. $\square$

**La riduzione trova il più corto.** Alla fine $|\vect u|\le|\vect v|$ e $|\vect u\cdot\vect v|\le\tfrac12|\vect u|^2$. Un punto qualunque del reticolo è $a\vect u+b\vect v$, con $a$ e $b$ interi, e

$$|a\vect u+b\vect v|^2\ge a^2|\vect u|^2-|ab|\,|\vect u|^2+b^2|\vect v|^2\ge(a^2-|ab|+b^2)\,|\vect u|^2.$$

L'intero $a^2-|ab|+b^2$ è zero soltanto per $a=b=0$, altrimenti è almeno $1$. Nessun punto diverso dall'origine è più vicino di $\vect u$. $\square$

## Esempi svolti {#esempi}

::: esempio Riduzione di una base molto storta
Riduci $(31,59)$ e $(37,70)$.

**Primo passo.** $\tfrac{31\cdot37+59\cdot70}{31^2+59^2}=\tfrac{5277}{4442}\approx1{,}19$, quindi $m=1$: $(37,70)-(31,59)=(6,11)$.

**Poi.** $(31,59)-5\,(6,11)=(1,4)$, e $(6,11)-3\,(1,4)=(3,-1)$.

**La fine.** $(3,-1)\cdot(1,4)=-1$, e $m=0$. Le lunghezze sono $3{,}16$ e $4{,}12$, da $66{,}6$ e $79{,}2$.
:::

::: esempio Arrotondamento con due basi
Il bersaglio è $(6{,}4,\,3{,}2)$. Trova il punto del reticolo con la base $(4,1),(1,3)$ e con la base $(9,5),(5,4)$.

**Con la corta.** Le coordinate sono $1{,}45$ e $0{,}58$: arrotondate a $1$ e $1$ danno $(5,4)$, a distanza $1{,}61$.

**Con la lunga.** Le coordinate sono $0{,}87$ e $-0{,}29$: arrotondate a $1$ e $0$ danno $(9,5)$, a distanza $3{,}16$.

**La lettura.** Gli arrotondamenti sono simili. Un terzo di un vettore lungo pesa molto più di mezzo vettore corto.
:::

::: esempio Serratura fatta con due basi
Bruno possiede una base corta e pubblica una base lunga dello stesso reticolo. Ada sceglie un punto del reticolo, che è il messaggio, gli aggiunge uno spostamento piccolo e spedisce il risultato. Chi può leggerlo?

**Bruno.** Arrotonda con la base corta, toglie lo spostamento e ritrova il punto.

**Un intruso.** Arrotonda con la base lunga e finisce altrove. Dovrebbe prima ridurla.

**La storia.** È lo schema proposto nel $1997$ da Goldreich, Goldwasser e Halevi. Fu forzato due anni dopo, perché lo spostamento scelto lasciava trapelare notizie sul messaggio. L'idea è rimasta; le [equazioni con errore](unit:crittografia-su-reticoli-2) la realizzano meglio.
:::

```python La base segreta contro quella pubblica
import numpy as np

rng = np.random.default_rng(3)

def mescola(R, passi):
    """Somma multipli interi di un vettore a un altro: il reticolo resta lo stesso."""
    B = R.copy()
    for _ in range(passi):
        i, j = rng.choice(len(B), 2, replace=False)
        B[i] += rng.integers(-2, 3) * B[j]
    return B

def ritrova(B, t, punto):
    coordinate = np.linalg.solve(B.T.astype(float), t)
    return np.array_equal(np.rint(coordinate).astype(int) @ B, punto)

print("dimensione   vettori corti  lunghi   ritrovati: corta   lunga")
for n in (2, 5, 10, 20, 40):
    corta = 10 * np.eye(n, dtype=int) + rng.integers(-1, 2, (n, n))
    lunga = mescola(corta, 4 * n)
    conta = np.zeros(2)
    for _ in range(300):
        punto = rng.integers(-50, 51, n) @ corta
        t = punto + rng.uniform(-2.5, 2.5, n)                # uno spostamento piccolo
        conta += ritrova(corta, t, punto), ritrova(lunga, t, punto)
    lunghezza = [np.linalg.norm(B, axis=1).mean() for B in (corta, lunga)]
    print(f"{n:6} {lunghezza[0]:15.1f} {lunghezza[1]:9.1f} {conta[0] / 3:15.0f}% {conta[1] / 3:7.0f}%")
>>> uscita
dimensione   vettori corti  lunghi   ritrovati: corta   lunga
     2            10.1     145.3             100%      14%
     5            10.6      68.1             100%       6%
    10            10.4     295.5             100%       0%
    20            10.8     240.3             100%       0%
    40            11.3     454.4              98%       0%
```

Già a dieci dimensioni la base lunga non ritrova mai il punto. A quaranta quella corta ci riesce ancora quasi sempre.

## Gli errori tipici {#errori}

::: errore Intuizione presa dal piano
Sul foglio il punto più vicino si vede, e il problema sembra infantile. In $n$ dimensioni ogni punto ha un numero di vicini plausibili che cresce esponenzialmente con $n$: con coefficienti fra $-2$ e $2$ sono $5^n$, e per $n=500$ il numero ha $350$ cifre.
:::

::: errore Base storta come reticolo diverso
Due basi che sembrano estranee possono generare gli stessi punti. Per verificarlo si scrivono i vettori dell'una nell'altra: i coefficienti devono essere interi, e i volumi uguali.
:::

::: errore Difficoltà scambiata per impossibilità
Nessuno ha dimostrato che i reticoli resistano. Nell'aprile del $2024$ circolò per otto giorni un algoritmo quantistico che li avrebbe attaccati, finché due lettori trovarono un errore al nono passo. L'episodio finì bene e ricordò a tutti di tenere pronta un'alternativa.
:::

## Esercizi {#esercizi}

::: esercizio Confronto fra due basi [base]
Le basi $(4,1),(1,3)$ e $(9,5),(5,4)$ generano lo stesso reticolo? E $(4,1),(2,6)$?
>>> soluzione
**La seconda.** $(9,5)=2(4,1)+(1,3)$ e $(5,4)=(4,1)+(1,3)$: coefficienti interi, e determinanti $36-25=11$ e $12-1=11$. Stesso reticolo.
---
**La terza.** L'area è $24-2=22$: il doppio. È un reticolo più rado, che contiene metà dei punti.
:::

::: esercizio Riduzione a mano [base]
Riduci $(12,5)$ e $(7,4)$. Che forma ha il reticolo?
>>> soluzione
**I passi.** $\tfrac{84+20}{65}=1{,}6$, $m=2$: $(12,5)-2(7,4)=(-2,-3)$. Poi $\tfrac{-14-12}{13}=-2$: $(7,4)+2(-2,-3)=(3,-2)$.
---
**La forma.** $(-2,-3)\cdot(3,-2)=0$, con lunghezze uguali, $\sqrt{13}$: un reticolo quadrato, girato. La base di partenza lo nascondeva bene.
:::

::: esercizio Spostamento tollerato [medio]
Un punto del reticolo viene spostato di un vettore di lunghezza $r$, in una direzione qualunque. Fino a quale $r$ l'arrotondamento lo ritrova di sicuro, con la base $(4,1),(1,3)$? E con la base $(9,5),(5,4)$?
>>> soluzione
**Il criterio.** Entrambe le coordinate dello spostamento devono restare sotto $\tfrac12$ in valore assoluto.
---
**La corta.** Le coordinate di $(a,b)$ sono $\tfrac{3a-b}{11}$ e $\tfrac{-a+4b}{11}$, al più $\tfrac{\sqrt{10}\,r}{11}$ e $\tfrac{\sqrt{17}\,r}{11}$: la seconda comanda, $r<\tfrac{11}{2\sqrt{17}}=1{,}33$.
---
**La lunga.** $\tfrac{4a-5b}{11}$ e $\tfrac{-5a+9b}{11}$, al più $\tfrac{\sqrt{106}\,r}{11}$: $r<\tfrac{11}{2\sqrt{106}}=0{,}53$. Uno spostamento di lunghezza $1$ separa chi ha la base buona da chi ha la cattiva.
:::

::: esercizio Crescita del lavoro [medio]
Il metodo migliore noto richiede un tempo proporzionale a $2^{0{,}292\,n}$. Di quanto cresce passando da $n=400$ a $n=500$? E con l'esponente quantistico $0{,}257$? Quale dimensione compensa il vantaggio quantistico a $n=400$?
>>> soluzione
**La crescita.** $2^{29{,}2}\approx6\cdot10^8$ volte, e $2^{25{,}7}\approx5\cdot10^7$ con la macchina quantistica.
---
**Il compenso.** $0{,}257\,n=0{,}292\cdot400=116{,}8$ dà $n=454$. Basta allungare la chiave di un settimo. Contro l'[algoritmo di Shor](unit:algoritmo-di-shor-4) nessun allungamento ragionevole compensava.
:::

::: esercizio Numero dei vettori corti [avanzato]
Nel piano, quanti vettori del reticolo possono avere la stessa lunghezza minima? Trova il massimo e un reticolo che lo raggiunge.
>>> soluzione
**L'angolo.** Siano $\vect a$ e $\vect b$ due vettori minimi diversi, di lunghezza $\lambda$. Anche $\vect a-\vect b$ sta nel reticolo, quindi è lungo almeno $\lambda$: $2\lambda^2-2\vect a\cdot\vect b\ge\lambda^2$, cioè il coseno dell'angolo è al più $\tfrac12$.
---
**Il massimo.** Gli angoli sono almeno $60°$: ce ne stanno sei.
---
**L'esempio.** Il reticolo esagonale, con base $(1,0)$ e $(\tfrac12,\tfrac{\sqrt3}2)$. In $24$ dimensioni il numero corrispondente è $196\,560$: la ricchezza di vicini cresce in fretta, e con essa la fatica di scegliere. $\square$
:::

## Hai capito? {#domande}

::: domanda Ruolo delle due basi
Perché si può pubblicare una base lunga senza rivelare quella corta?
(x) Ricavare la corta dalla lunga, in molte dimensioni, richiede un tempo enorme. | Nel verso opposto bastano alcune somme.
( ) La base lunga genera un altro reticolo. | I punti sono gli stessi, altrimenti la serratura non funzionerebbe.
( ) La base lunga è cifrata. | È scritta in chiaro.
:::

::: domanda Area e lunghezza
Una base nel piano ha vettori lunghi $100$ e $120$, e maglia di area $30$. Che cosa se ne deduce?
( ) Il reticolo ha punti distanti almeno $100$. | I vettori di base possono essere molto più lunghi della distanza fra i punti.
( ) C'è un errore: l'area dovrebbe essere circa $12\,000$. | Lo sarebbe con vettori perpendicolari.
(x) I due vettori sono quasi paralleli, e ne esistono di molto più corti. | Ogni punto occupa solo $30$ unità di area.
:::

::: domanda Effetto di una macchina quantistica
Che cosa guadagna oggi un calcolatore quantistico sui reticoli generici?
( ) Un tempo polinomiale, come per i numeri grandi. | Manca un periodo da trovare.
( ) Nulla del tutto. | Un vantaggio c'è, ed è modesto.
(x) Un esponente un poco più piccolo, che si compensa con dimensioni un poco più grandi. | Da $0{,}292$ a circa $0{,}257$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un reticolo è l'insieme delle combinazioni intere di alcuni vettori.
- Ha infinite basi, tutte con lo stesso volume; le corte e quasi perpendicolari sono le buone.
- Con una base buona si trova il punto vicino arrotondando, con una cattiva si sbaglia.
- In due dimensioni la riduzione è rapida; in centinaia i metodi noti sono esponenziali, anche quantistici.
- La base corta è una chiave segreta, la lunga una chiave pubblica.
:::

**Prima di questa lezione**: [Spazi vettoriali, basi, dimensione](unit:spazi-basi-e-dimensione-2); [Congruenze e inversi](unit:aritmetica-modulare-2); [Stima delle risorse per RSA](unit:algoritmo-di-shor-4).

**Dopo questa lezione**: [Apprendimento con errori](unit:crittografia-su-reticoli-2).

**Per approfondire**: J. Hoffstein, J. Pipher, J. H. Silverman, *An Introduction to Mathematical Cryptography*, Springer, 2014, capitolo 7; D. Micciancio, O. Regev, «Lattice-based cryptography», in *Post-Quantum Cryptography*, Springer, 2009; A. K. Lenstra, H. W. Lenstra, L. Lovász, «Factoring polynomials with rational coefficients», *Mathematische Annalen*, 1982.
