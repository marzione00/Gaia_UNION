---
unit: apprendimento-automatico-quantistico-4
titolo: Concentrazione e vantaggio quantistico
sottotitolo: Perché le somiglianze svaniscono con molti qubit, che cosa dicono i confronti pubblicati e dove un vantaggio è dimostrato
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Tabella di somiglianze priva di informazione
Quaranta misure per paziente, un qubit per misura, mille esecuzioni per ogni coppia. La tabella delle somiglianze esce con $1$ sulla diagonale e $0$ in ogni altro posto. Nessun errore di macchina: il risultato è corretto. Che cosa può imparare un classificatore da una tabella in cui ogni dato somiglia soltanto a sé stesso?
:::

Nulla. Le somiglianze vere sono diverse da zero, ma così piccole che mille esecuzioni non le vedono. È la **concentrazione**, il parente degli [altopiani sterili](unit:metodi-variazionali-vqe-e-qaoa-2): lo spazio enorme che doveva dare il vantaggio rende tutti i punti ugualmente lontani. Questa lezione mette in ordine i limiti, i confronti pubblicati e i casi in cui un vantaggio è dimostrato.

## L'idea in parole {#idea}

::: idea Pianura e pozzo
In una valle ampia una pallina rotola verso il fondo da qualunque punto la si posi: il terreno le dice sempre dove andare. Si immagini ora una pianura sterminata e piatta con un pozzo largo un metro. Il fondo esiste ed è più profondo che nella valle, e chi parte a caso non riceve alcuna indicazione finché non vi cade dentro. A ogni dimensione aggiunta la pianura cresce, e il pozzo no.
:::

La valle è un costo che guarda pochi qubit, o un kernel con una scala adatta. La pianura con il pozzo è una somiglianza fra stati interi di molti qubit: vale quasi zero ovunque, tranne attorno al dato stesso.

L'analogia ha due limiti.

- Su un terreno la pendenza, per quanto piccola, si può misurare con uno strumento migliore. Qui la misura è una frequenza, e distinguere un miliardesimo da zero costa un miliardo di esecuzioni.
- Una pianura è uniforme per caso. La concentrazione segue da un teorema, ed è tanto più forte quanto più il circuito mescola.

## L'esperimento guidato {#esperimento}

Il laboratorio disegna la somiglianza media fra dati presi a caso, e la sua oscillazione, al crescere dei qubit. La scala verticale è logaritmica. In alternativa mostra la grandezza tipica di una derivata.

::: previsione Esecuzioni per una somiglianza tipica
Con dieci qubit servono circa centomila esecuzioni per conoscere una somiglianza media con un errore del $10\%$. Quante ne servono con venti?
( ) Duecentomila.
( ) Quattrocentomila.
(x) Cento milioni.
( ) Le stesse: i qubit lavorano insieme.
>>> esito
Cento milioni, mille volte tante. La somiglianza media si dimezza a ogni qubit, dieci dimezzamenti fanno $1024$, e il numero di esecuzioni è inversamente proporzionale alla somiglianza.
:::

::: laboratorio codifiche
{"vista":"concentra","qubit":4,"guarda":"somiglianze","scelte":[{"nome":"quattro qubit","qubit":4},{"nome":"dieci qubit","qubit":10},{"nome":"venti qubit","qubit":20}]}
---
Leggi la media con $4$, $10$ e $20$ qubit. Confronta l'oscillazione con la media: quale cala più in fretta? Passa alle pendenze: da quale numero di qubit il costo che guarda un qubit alla volta diventa il più facile da addestrare?
:::

Due punti a caso in uno spazio con molte dimensioni sono quasi sempre quasi ortogonali. È la stessa ragione per cui i [vicini più prossimi](unit:classificazione-1) perdono significato quando le misure sono troppe.

## Il formalismo {#formalismo}

::: definizione Concentrazione esponenziale
Una quantità $Y_n$ che dipende da dati o parametri a caso **si concentra in modo esponenziale** se la sua varianza è al più $c\,b^{-n}$, con $b>1$ e $n$ numero dei qubit: quasi ogni scelta dà lo stesso valore, e per vedere le differenze servono esecuzioni in numero esponenziale.
:::

::: legge Media e varianza delle somiglianze
Con un angolo per qubit e dati uniformi su un giro intero, la somiglianza $k=\prod_j\cos^2\tfrac{x_j-y_j}2$ ha

$$\overline k=\Bigl(\frac12\Bigr)^n,\qquad\text{Var}(k)=\Bigl(\frac38\Bigr)^n-\Bigl(\frac14\Bigr)^n.$$
:::

::: lettura Valle ampia e pozzo stretto
{"w":436,"h":176,"items":[{"t":"poly","pts":[[26.0,70.5],[27.1,71.1],[28.2,71.7],[29.3,72.3],[30.4,73.0],[31.5,73.7],[32.6,74.4],[33.7,75.2],[34.8,75.9],[35.9,76.8],[37.0,77.6],[38.1,78.5],[39.2,79.4],[40.3,80.3],[41.4,81.2],[42.5,82.2],[43.6,83.2],[44.7,84.3],[45.8,85.4],[46.9,86.5],[48.0,87.6],[49.1,88.8],[50.2,89.9],[51.3,91.2],[52.4,92.4],[53.5,93.7],[54.6,95.0],[55.7,96.3],[56.8,97.6],[57.9,99.0],[59.0,100.4],[60.1,101.8],[61.2,103.2],[62.3,104.7],[63.4,106.1],[64.5,107.6],[65.6,109.1],[66.7,110.6],[67.8,112.1],[68.9,113.6],[70.0,115.2],[71.1,116.7],[72.2,118.2],[73.3,119.8],[74.4,121.3],[75.5,122.8],[76.6,124.3],[77.7,125.8],[78.8,127.3],[79.9,128.8],[81.0,130.3],[82.1,131.7],[83.2,133.2],[84.3,134.6],[85.4,136.0],[86.5,137.3],[87.6,138.6],[88.7,139.9],[89.8,141.2],[90.9,142.4],[92.0,143.6],[93.1,144.7],[94.2,145.8],[95.3,146.9],[96.4,147.9],[97.5,148.8],[98.6,149.7],[99.7,150.5],[100.8,151.3],[101.9,152.1],[103.0,152.7],[104.1,153.3],[105.2,153.9],[106.3,154.4],[107.4,154.8],[108.5,155.2],[109.6,155.5],[110.7,155.7],[111.8,155.9],[112.9,156.0],[114.0,156.0],[115.1,156.0],[116.2,155.9],[117.3,155.7],[118.4,155.5],[119.5,155.2],[120.6,154.8],[121.7,154.4],[122.8,153.9],[123.9,153.3],[125.0,152.7],[126.1,152.1],[127.2,151.3],[128.3,150.5],[129.4,149.7],[130.5,148.8],[131.6,147.9],[132.7,146.9],[133.8,145.8],[134.9,144.7],[136.0,143.6],[137.1,142.4],[138.2,141.2],[139.3,139.9],[140.4,138.6],[141.5,137.3],[142.6,136.0],[143.7,134.6],[144.8,133.2],[145.9,131.7],[147.0,130.3],[148.1,128.8],[149.2,127.3],[150.3,125.8],[151.4,124.3],[152.5,122.8],[153.6,121.3],[154.7,119.8],[155.8,118.2],[156.9,116.7],[158.0,115.2],[159.1,113.6],[160.2,112.1],[161.3,110.6],[162.4,109.1],[163.5,107.6],[164.6,106.1],[165.7,104.7],[166.8,103.2],[167.9,101.8],[169.0,100.4],[170.1,99.0],[171.2,97.6],[172.3,96.3],[173.4,95.0],[174.5,93.7],[175.6,92.4],[176.7,91.2],[177.8,89.9],[178.9,88.8],[180.0,87.6],[181.1,86.5],[182.2,85.4],[183.3,84.3],[184.4,83.2],[185.5,82.2],[186.6,81.2],[187.7,80.3],[188.8,79.4],[189.9,78.5],[191.0,77.6],[192.1,76.8],[193.2,75.9],[194.3,75.2],[195.4,74.4],[196.5,73.7],[197.6,73.0],[198.7,72.3],[199.8,71.7],[200.9,71.1],[202.0,70.5]],"c":"force","w":3.2,"parte":"p"},{"t":"text","p":[114,30],"s":"pochi qubit","size":15.5,"c":"force","parte":"p"},{"t":"poly","pts":[[234.0,60.0],[235.1,60.0],[236.2,60.0],[237.3,60.0],[238.4,60.0],[239.5,60.0],[240.6,60.0],[241.7,60.0],[242.8,60.0],[243.9,60.0],[245.0,60.0],[246.1,60.0],[247.2,60.0],[248.3,60.0],[249.4,60.0],[250.5,60.0],[251.6,60.0],[252.7,60.0],[253.8,60.0],[254.9,60.0],[256.0,60.0],[257.1,60.0],[258.2,60.0],[259.3,60.0],[260.4,60.0],[261.5,60.0],[262.6,60.0],[263.7,60.0],[264.8,60.0],[265.9,60.0],[267.0,60.0],[268.1,60.0],[269.2,60.0],[270.3,60.0],[271.4,60.0],[272.5,60.0],[273.6,60.0],[274.7,60.0],[275.8,60.0],[276.9,60.0],[278.0,60.0],[279.1,60.0],[280.2,60.0],[281.3,60.0],[282.4,60.0],[283.5,60.0],[284.6,60.0],[285.7,60.0],[286.8,60.0],[287.9,60.0],[289.0,60.0],[290.1,60.0],[291.2,60.0],[292.3,60.0],[293.4,60.0],[294.5,60.0],[295.6,60.0],[296.7,60.0],[297.8,60.0],[298.9,60.0],[300.0,60.1],[301.1,60.1],[302.2,60.2],[303.3,60.5],[304.4,60.8],[305.5,61.5],[306.6,62.6],[307.7,64.2],[308.8,66.7],[309.9,70.2],[311.0,75.1],[312.1,81.5],[313.2,89.4],[314.3,98.8],[315.4,109.3],[316.5,120.5],[317.6,131.4],[318.7,141.3],[319.8,149.2],[320.9,154.2],[322.0,156.0],[323.1,154.2],[324.2,149.2],[325.3,141.3],[326.4,131.4],[327.5,120.5],[328.6,109.3],[329.7,98.8],[330.8,89.4],[331.9,81.5],[333.0,75.1],[334.1,70.2],[335.2,66.7],[336.3,64.2],[337.4,62.6],[338.5,61.5],[339.6,60.8],[340.7,60.5],[341.8,60.2],[342.9,60.1],[344.0,60.1],[345.1,60.0],[346.2,60.0],[347.3,60.0],[348.4,60.0],[349.5,60.0],[350.6,60.0],[351.7,60.0],[352.8,60.0],[353.9,60.0],[355.0,60.0],[356.1,60.0],[357.2,60.0],[358.3,60.0],[359.4,60.0],[360.5,60.0],[361.6,60.0],[362.7,60.0],[363.8,60.0],[364.9,60.0],[366.0,60.0],[367.1,60.0],[368.2,60.0],[369.3,60.0],[370.4,60.0],[371.5,60.0],[372.6,60.0],[373.7,60.0],[374.8,60.0],[375.9,60.0],[377.0,60.0],[378.1,60.0],[379.2,60.0],[380.3,60.0],[381.4,60.0],[382.5,60.0],[383.6,60.0],[384.7,60.0],[385.8,60.0],[386.9,60.0],[388.0,60.0],[389.1,60.0],[390.2,60.0],[391.3,60.0],[392.4,60.0],[393.5,60.0],[394.6,60.0],[395.7,60.0],[396.8,60.0],[397.9,60.0],[399.0,60.0],[400.1,60.0],[401.2,60.0],[402.3,60.0],[403.4,60.0],[404.5,60.0],[405.6,60.0],[406.7,60.0],[407.8,60.0],[408.9,60.0],[410.0,60.0]],"c":"accent","w":3.2,"parte":"t"},{"t":"text","p":[322,30],"s":"tanti qubit","size":15.5,"c":"accent","parte":"t"},{"t":"circle","p":[65.6,109.1,6.5],"c":"force","parte":"p"},{"t":"arrow","p":[70.0,120.6,92.9,159.0],"c":"force","w":2.4,"parte":"p"},{"t":"circle","p":[273.6,60,6.5],"c":"accent","parte":"t"},{"t":"text","p":[273.6,88],"s":"?","size":18,"c":"accent","parte":"t"}]}
---
$$\parte{p}{\text{pendenza}\sim\tfrac1n}\qquad\qquad\parte{t}{\text{pendenza}\sim b^{-n/2}}$$

[p] $\tfrac1n$ : con un costo che guarda un qubit alla volta la pendenza cala piano, e si misura
[t] $b^{-n/2}$ : con un costo o una somiglianza globale il terreno è piatto quasi ovunque
:::

::: legge Classificazione con una tabella identità
Se $k(\vect x_i,\vect x_j)=0$ per ogni coppia di dati diversi, un classificatore a kernel riproduce qualunque etichetta sui dati di addestramento, e assegna a ogni dato nuovo **lo stesso** valore $b$, qualunque esso sia.
:::

**Il rimedio e il suo prezzo.** Se la scala si riduce come $w=\tfrac c{\sqrt n}$, il prodotto di $n$ coseni quadrati tende a $e^{-c^2\Vert\vect u\Vert^2/4n}$, con $\vect u$ differenza dei dati: una campana di larghezza ragionevole. La concentrazione sparisce, e il kernel diventa quello di Gauss, che si calcola senza qubit. È un dilemma ricorrente: un modello troppo generico si concentra, uno abbastanza semplice da addestrarsi è spesso abbastanza semplice da simulare. I candidati interessanti stanno nel mezzo, con una struttura presa dal problema.

**Che cosa dicono i confronti.** Nel $2024$ Joseph Bowles, Shahnawaz Ahmed e Maria Schuld hanno provato dodici modelli quantistici su sei problemi e $160$ insiemi di dati, con la stessa cura riservata agli avversari. I modelli ordinari, presi senza ritocchi, hanno vinto nel complesso. Togliendo l'intreccio dai modelli quantistici il risultato spesso restava uguale o migliorava. Sono prove su problemi piccoli e dati ordinari, e su quelli il giudizio è netto.

::: legge Vantaggio nell'apprendimento da due copie
Sia $\rho$ uno stato ignoto di $n$ qubit. Per stimare $|\langle P\rangle|$ su **tutte** le stringhe di Pauli con una precisione fissata bastano misure congiunte su coppie di copie, in numero proporzionale a $n$. Misurando una copia alla volta il numero delle copie cresce in modo esponenziale con $n$, qualunque sia l'elaborazione successiva.
:::

Qui il vantaggio è un teorema, e riguarda **quanti esperimenti** servono, a prescindere dalla potenza di calcolo. Nel $2022$ un gruppo guidato da Hsin-Yuan Huang lo ha mostrato su un processore di Google, con esperimenti fino a $40$ qubit e $1300$ porte. La condizione è che i dati siano stati quantistici, forniti da un sensore o da un'altra macchina, e conservati in una memoria quantistica.

::: metodo Lettura critica di un annuncio di vantaggio
1. **I dati**: da dove vengono, e quanto costa scriverli in uno stato.
2. **L'avversario**: quale metodo ordinario è stato usato, e quanto è stato regolato.
3. **La crescita**: come cambia il risultato al crescere del problema, con quante dimensioni provate.
4. **Le esecuzioni**: quante ne servono, incluse quelle per vincere la concentrazione e il rumore.
5. **L'ingrediente**: se il risultato peggiora davvero togliendo l'intreccio.
:::

::: approfondimento Direzioni aperte
Tre strade restano vive. La prima usa macchine quantistiche per imparare da **sistemi quantistici**: sensori, molecole, materiali. La seconda inserisce nel circuito le **simmetrie** del problema, per ridurre lo spazio esplorato. La terza cerca problemi di **campionamento**, in cui la risposta è una distribuzione di probabilità che un calcolatore ordinario non sa riprodurre, e in cui l'addestramento si può fare senza macchina quantistica. Per ciascuna esistono risultati parziali, e nessuna applicazione utile riconosciuta alla fine del $2026$.
:::

## Le dimostrazioni {#dimostrazione}

**Media e varianza.** Se $x$ e $y$ sono uniformi su un giro, lo è anche la loro differenza $u$. La media di $\cos^2\tfrac u2$ è $\tfrac12$, quella di $\cos^4\tfrac u2$ è $\tfrac38$. Le misure sono indipendenti, quindi $\overline k=\tfrac1{2^n}$ e $\overline{k^2}=\bigl(\tfrac38\bigr)^n$. La varianza è $\overline{k^2}-\overline k^2$. $\square$

**La tabella identità.** Il classificatore è $f(\vect x)=\sum_i\alpha_iy_ik(\vect x_i,\vect x)+b$. Su un dato di addestramento resta un termine solo, $f(\vect x_j)=\alpha_jy_j+b$, e con $\alpha_j$ abbastanza grande il segno è quello di $y_j$. Su un dato nuovo tutti i $k$ sono zero, e $f(\vect x)=b$. $\square$

**Perché due copie bastano.** Due stringhe $P$ e $Q$ si scambiano oppure cambiano segno: $PQ=\pm QP$. Sulle coppie il segno si presenta due volte: $(P\otimes P)(Q\otimes Q)=(\pm1)^2(Q\otimes Q)(P\otimes P)$. Quindi le grandezze $P\otimes P$ si scambiano **tutte** fra loro, e una sola misura sulla coppia le legge insieme. Il valore medio è $\langle P\otimes P\rangle_{\rho\otimes\rho}=\langle P\rangle_\rho^2$, da cui $|\langle P\rangle|$. Con $N$ coppie l'errore su ciascun quadrato è circa $\tfrac1{\sqrt N}$, e perché valga insieme per tutte le $4^n$ stringhe basta $N$ proporzionale a $\log4^n$, cioè a $n$. $\square$

## Esempi svolti {#esempi}

::: esempio Tempo per riempire una tabella
Cento dati, venti qubit, dati uniformi. Quanto dura una tabella con errore relativo del $10\%$ su una somiglianza tipica, a diecimila esecuzioni al secondo?

**Una coppia.** $k\approx2^{-20}$: servono $\tfrac{1-k}{k\cdot0{,}01}\approx1{,}05\cdot10^8$ esecuzioni, quasi tre ore.

**Tutte.** $\tfrac{100\cdot99}2=4950$ coppie: circa un anno e otto mesi.
:::

::: esempio Scala ridotta con la radice
Con $n=20$ misure, ciascuna con differenza tipica $1$, confronta la somiglianza per $w=1$ e per $w=\tfrac1{\sqrt{20}}$.

**Scala uno.** $\bigl(\cos^2\tfrac12\bigr)^{20}=0{,}770^{20}\approx0{,}0054$.

**Scala ridotta.** $\cos^2\tfrac{0{,}2236}2=0{,}98755$, e alla ventesima $0{,}778$. È quasi $e^{-1/4}=0{,}779$: la campana.
:::

::: esempio Tre stringhe lette insieme
Un qubit ignoto ha $\langle X\rangle$, $\langle Y\rangle$, $\langle Z\rangle$. Su una copia le tre misure si escludono. Quali grandezze si leggono insieme su due copie? Che cosa si perde?

**Le grandezze.** $X\otimes X$, $Y\otimes Y$, $Z\otimes Z$ si scambiano: la misura nella [base di Bell](unit:sistemi-composti-ed-entanglement-2) le dà tutte e tre, e le medie sono $\langle X\rangle^2$, $\langle Y\rangle^2$, $\langle Z\rangle^2$.

**La perdita.** I segni. Si recuperano con altre misure, in numero ancora proporzionale a $n$.
:::

```python Concentrazione e scala ridotta
import numpy as np

rng = np.random.default_rng(4)

def kernel(A, B, w, esecuzioni=1000):
    k = np.prod(np.cos(w * (A[:, None] - B[None]) / 2) ** 2, axis=2)
    return rng.binomial(esecuzioni, k) / esecuzioni

def prova(n, w, M=100):
    X, nuovi = rng.standard_normal((M, n)), rng.standard_normal((2000, n))
    y, veri = np.sign(X.sum(axis=1)), np.sign(nuovi.sum(axis=1))    # la classe è il segno della somma
    K = np.triu(kernel(X, X, w), 1)
    coppie = K[np.triu_indices(M, 1)]
    K = K + K.T + np.eye(M)
    f = kernel(nuovi, X, w) @ np.linalg.solve(K + np.eye(M), y)
    f = np.where(f == 0, rng.choice([-1, 1], len(f)), f)                # nessuna indicazione: a sorte
    return np.mean(coppie == 0), np.mean(np.sign(f) != veri)

print("          scala 1                     scala 1/√n")
print("qubit     coppie lette 0   errori     coppie lette 0   errori")
for n in (2, 5, 10, 20, 40):
    (a, e), (b, g) = prova(n, 1), prova(n, 1 / np.sqrt(n))
    print(f"{n:4} {100 * a:14.0f}%  {100 * e:11.0f}%  {100 * b:14.0f}%  {100 * g:11.0f}%")
>>> uscita
          scala 1                     scala 1/√n
qubit     coppie lette 0   errori     coppie lette 0   errori
   2              2%            3%               0%            4%
   5              7%           12%               0%            7%
  10             34%           17%               0%            8%
  20             87%           28%               0%           13%
  40            100%           48%               0%           21%
```

Con quaranta qubit e scala $1$ la tabella è vuota e il classificatore tira a sorte. Con la scala ridotta impara, e fa esattamente ciò che farebbe una campana di Gauss.

## Gli errori tipici {#errori}

::: errore Accuratezza sui soli dati visti
Con una tabella identità l'errore di addestramento è zero e quello sui dati nuovi è pari al caso. Un risultato perfetto con molti qubit va controllato prima di tutto su dati nuovi.
:::

::: errore Limiti attuali scambiati per impossibilità
Le prove negative riguardano certi modelli su dati ordinari. Restano i teoremi su dati quantistici e i problemi costruiti dove il vantaggio esiste. La conclusione corretta è circoscritta.
:::

::: errore Più esecuzioni contro la concentrazione
Raddoppiare le esecuzioni compensa **un** qubit in più. Contro una crescita esponenziale occorre cambiare modello: scala, costo locale, struttura.
:::

## Esercizi {#esercizi}

::: esercizio Somiglianza media per otto qubit [base]
Con dati uniformi e otto qubit, quanto valgono la media e la deviazione standard di $k$? Quale delle due è più grande?
>>> soluzione
**La media.** $\tfrac1{256}\approx0{,}0039$.
---
**La deviazione.** $\bigl(\tfrac38\bigr)^8=3{,}91\cdot10^{-4}$ e $\bigl(\tfrac14\bigr)^8=1{,}5\cdot10^{-5}$: la radice della differenza è $0{,}0194$, cinque volte la media. Quasi tutte le coppie stanno sotto la media, e poche molto sopra.
:::

::: esercizio Esame di un annuncio [base]
Un comunicato dice: «il nostro modello a $8$ qubit supera una regressione logistica del $2\%$ su $200$ immagini». Quali tre domande faresti?
>>> soluzione
**L'avversario.** È stato confrontato anche con metodi adatti alle immagini, regolati con la stessa cura?
---
**L'incertezza.** Con $200$ immagini, di cui forse $50$ di prova, il $2\%$ è **una** immagine: la differenza supera l'oscillazione statistica?
---
**La crescita.** Otto qubit si simulano su un telefono: che cosa accade con più qubit e più dati?
:::

::: esercizio Qubit massimi con un numero di esecuzioni [medio]
Con un milione di esecuzioni per coppia e un errore relativo del $10\%$, fino a quanti qubit si conosce una somiglianza media? E con un miliardo?
>>> soluzione
**La condizione.** $N\approx\tfrac{100}k=100\cdot2^n$.
---
**I numeri.** $2^n\le10^4$: $n\le13$. Con un miliardo $2^n\le10^7$: $n\le23$. Mille volte più esecuzioni, dieci qubit in più.
:::

::: esercizio Limite della scala ridotta [medio]
Mostra che $\prod_j\cos^2\tfrac{cu_j}{2\sqrt n}$ tende a $e^{-c^2\sigma^2/4}$ se gli $u_j$ hanno media dei quadrati $\sigma^2$. Usa $\ln\cos z\approx-\tfrac{z^2}2$.
>>> soluzione
**Il logaritmo.** $2\sum_j\ln\cos\tfrac{cu_j}{2\sqrt n}\approx-\sum_j\tfrac{c^2u_j^2}{4n}$.
---
**Il limite.** $\tfrac1n\sum_ju_j^2\to\sigma^2$, quindi l'esponente tende a $-\tfrac{c^2\sigma^2}4$. I termini trascurati sono dell'ordine di $\tfrac1n$. $\square$
:::

::: esercizio Misura di Bell su due copie [avanzato]
Su due copie di uno stato di un qubit si misura nella base di Bell. Gli stati $\tfrac{\ket{00}\pm\ket{11}}{\sqrt2}$ e $\tfrac{\ket{01}\pm\ket{10}}{\sqrt2}$ hanno valori sicuri di $XX$ e $ZZ$. Scrivili, e ricava quello di $YY$. Quale esito è impossibile se lo stato è puro?
>>> soluzione
**I valori.** $ZZ$ vale $+1$ sui primi due e $-1$ sugli altri; $XX$ vale il segno nella somma. Da $Y=iXZ$ segue $YY=(iXZ)\otimes(iXZ)=-(XX)(ZZ)$.
---
**La tabella.** $(XX,YY,ZZ)$ vale $(+,-,+)$, $(-,+,+)$, $(+,+,-)$, $(-,-,-)$, nell'ordine.
---
**L'esito impossibile.** L'ultimo cambia segno scambiando le copie, mentre $\ket\psi\ket\psi$ resta uguale: la probabilità è zero. Vederlo rivela uno stato misto. $\square$
:::

## Hai capito? {#domande}

::: domanda Diagnosi di una tabella vuota
Una tabella di somiglianze ha $1$ sulla diagonale e valori sotto $0{,}001$ altrove. Il classificatore è perfetto sui dati di addestramento. Che cosa ci si aspetta sui dati nuovi?
(x) Risposte pari al caso. | Ogni dato nuovo è lontano da tutti, e riceve sempre lo stesso valore.
( ) Lo stesso risultato, perché il problema è convesso. | La convessità garantisce il minimo, e tace sui dati nuovi.
( ) Un errore circa doppio. | Il classificatore è privo di informazioni sui punti nuovi.
:::

::: domanda Dove il vantaggio è dimostrato
In quale situazione esiste una dimostrazione di vantaggio per l'apprendimento quantistico?
( ) Classificare immagini con un kernel a molti qubit. | Per dati ordinari mancano sia prove sia esempi convincenti.
( ) Addestrare reti di neuroni con meno energia. | Nessun teorema lo afferma.
(x) Stimare molte proprietà di stati quantistici ignoti, misurando due copie insieme. | Il numero di copie passa da esponenziale a proporzionale a $n$.
:::

::: domanda Effetto di una scala ridotta
Con cento qubit si riduce la scala come $\tfrac1{\sqrt n}$ e il classificatore torna a funzionare. Che cosa si può dire del vantaggio?
(x) Il kernel è diventato quasi una campana di Gauss, e si calcola senza qubit. | La cura della concentrazione ha tolto anche la difficoltà.
( ) Cento qubit garantiscono il vantaggio. | Contano le somiglianze, che qui sono semplici.
( ) Il rumore è stato eliminato. | La scala riguarda i dati, il rumore riguarda le porte.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con molti qubit le somiglianze fra stati generici svaniscono come $2^{-n}$, e la tabella diventa un'identità.
- Una scala ridotta o un costo locale curano la concentrazione, e spesso rendono il modello simulabile.
- Nei confronti accurati su dati ordinari vincono per ora i modelli ordinari.
- Il vantaggio dimostrato riguarda dati quantistici: misurare due copie insieme.
:::

**Prima di questa lezione**: [Kernel quantistici](unit:apprendimento-automatico-quantistico-2); [Ansatz e regola dello spostamento](unit:metodi-variazionali-vqe-e-qaoa-2); [Generalizzazione e sovradattamento](unit:impostazione-e-validazione-1).

**Dopo questa lezione**: [Simulatori analogici e digitali](unit:simulazione-quantistica-4); [Codici di superficie](unit:correzione-degli-errori-4).

**Per approfondire**: S. Thanasilp, S. Wang, M. Cerezo, Z. Holmes, «Exponential concentration in quantum kernel methods», *Nature Communications*, 2024; J. Bowles, S. Ahmed, M. Schuld, «Better than classical? The subtle art of benchmarking quantum machine learning models», arXiv:2403.07059, 2024; H.-Y. Huang e altri, «Quantum advantage in learning from experiments», *Science*, 2022.
