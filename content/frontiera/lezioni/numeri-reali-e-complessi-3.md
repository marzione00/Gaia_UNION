---
unit: numeri-reali-e-complessi-3
titolo: Potenze, radici, esponenziali complessi
sottotitolo: Un numero per estrarre ogni radice, e una formula che contiene la trigonometria
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Radici cubiche complesse
L'equazione $x^3=-8$ ha una soluzione evidente, $-2$. Un polinomio di terzo grado dovrebbe averne tre. Dove sono le altre due, e perché cadono tutte alla stessa distanza dallo zero?
:::

I numeri complessi nacquero per dare un nome a soluzioni che la retta reale rifiuta. Si scoprì poi che il loro pregio maggiore è un altro: moltiplicare diventa ruotare e allungare. Una potenza è una rotazione ripetuta, una radice è una rotazione divisa in parti uguali, e le formule di trigonometria imparate a memoria a scuola si ricavano in una riga. La stazione sugli spazi complessi dell'algebra lineare usa questi numeri come coordinate; qui si impara a calcolarci.

## L'idea in parole {#idea}

::: idea Moltiplicare è girare
Ogni numero complesso è una freccia con una lunghezza e un angolo. Nel prodotto le lunghezze si moltiplicano e gli angoli si sommano. Elevare al cubo significa quindi triplicare l'angolo. Cercare una radice cubica significa trovare gli angoli che, triplicati, portano al punto voluto: sono tre, perché un giro completo in più lascia la freccia dov'è.
:::

Una giostra che gira a passi uguali dà l'immagine giusta. Con dodici passi da trenta gradi si torna alla partenza, e i dodici posti toccati formano un poligono regolare. Le radici dell'unità sono quei posti.

L'analogia ha due limiti.

- La giostra mantiene il raggio. Moltiplicando per un numero di modulo diverso da $1$ ci si allontana o ci si avvicina, e il percorso è una spirale.
- Sulla giostra i posti sono fissati prima. Con un angolo che è una frazione irrazionale di giro si continua per sempre senza ripassare da nessun posto.

## L'esperimento guidato {#esperimento}

::: previsione Potenza di un numero complesso
Quanto vale $(1+i)^8$? Prima di calcolare, pensa alla freccia: lunghezza $\sqrt2$, angolo $45°$.
( ) $1+i^8=2$
( ) $8+8i$
(x) $16$
( ) $-16$
>>> esito
La lunghezza diventa $(\sqrt2)^8=16$, l'angolo $8\cdot 45°=360°$, un giro completo. Si torna sulla retta reale, dalla parte dei positivi. Sviluppare la potenza del binomio porterebbe allo stesso numero in una decina di passaggi.
:::

::: laboratorio trasformazioni
{"matrice":[[1,-1],[1,1]]}
---
Moltiplicare per $a+ib$ è la trasformazione del piano con matrice $\begin{pmatrix}a&-b\\b&a\end{pmatrix}$. Qui il numero è $1+i$: la griglia ruota di $45°$ e si allarga. Di quanto cresce l'area? Prova $i$, cioè $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, poi una matrice che un numero complesso non può produrre.
:::

L'area si moltiplica per $a^2+b^2$, il quadrato del modulo: $2$ per $1+i$. Le matrici di questa forma ruotano e ingrandiscono senza deformare: i quadrati restano quadrati. Una matrice qualsiasi di solito schiaccia o inclina la griglia, e nessun numero complesso la rappresenta. Moltiplicare per un numero complesso è quindi un caso speciale, molto rigido, di trasformazione lineare.

## Il formalismo {#formalismo}

::: definizione Forma algebrica e forma esponenziale
$z=x+iy=r\,e^{i\theta}$, con $r=\sqrt{x^2+y^2}$, $x=r\cos\theta$, $y=r\sin\theta$ e $e^{i\theta}=\cos\theta+i\sin\theta$. L'angolo $\theta$, l'**argomento**, è definito a meno di giri completi.
:::

La forma algebrica è comoda per sommare, quella esponenziale per moltiplicare, dividere, elevare ed estrarre radici.

| Operazione | Forma algebrica | Forma esponenziale |
|---|---|---|
| somma | si sommano le parti | va convertita |
| prodotto | $(ac-bd)+i(ad+bc)$ | $r_1r_2\,e^{i(\theta_1+\theta_2)}$ |
| quoziente | si moltiplica per il coniugato | $\tfrac{r_1}{r_2}\,e^{i(\theta_1-\theta_2)}$ |
| potenza | sviluppo lungo | $r^n\,e^{in\theta}$ |

Passare da una forma all'altra ha un costo, quindi conviene decidere prima. Per una somma di prodotti si resta in forma algebrica. Per una potenza alta o una radice si converte, si opera in un passaggio e si torna indietro. Due controlli rapidi scoprono quasi tutti gli errori: il modulo di un prodotto è il prodotto dei moduli, e la posizione nel quadrante deve accordarsi con l'angolo.

::: legge Radici $n$-esime
Un numero $re^{i\theta}$ diverso da zero ha esattamente $n$ radici $n$-esime: $\sqrt[n]r\;e^{i(\theta+2\pi k)/n}$ per $k=0,1,\dots,n-1$. Sono i vertici di un poligono regolare.
:::

::: lettura Le tre radici cubiche di meno otto
{"w":412,"h":252,"items":[{"t":"line","p":[70,128,342,128],"c":"muted","w":1.4},{"t":"line","p":[206,14,206,242],"c":"muted","w":1.4},{"t":"poly","pts":[[302.0,128.0],[301.6,119.6],[300.5,111.3],[298.7,103.2],[296.2,95.2],[293.0,87.4],[289.1,80.0],[284.6,72.9],[279.5,66.3],[273.9,60.1],[267.7,54.5],[261.1,49.4],[254.0,44.9],[246.6,41.0],[238.8,37.8],[230.8,35.3],[222.7,33.5],[214.4,32.4],[206.0,32.0],[197.6,32.4],[189.3,33.5],[181.2,35.3],[173.2,37.8],[165.4,41.0],[158.0,44.9],[150.9,49.4],[144.3,54.5],[138.1,60.1],[132.5,66.3],[127.4,72.9],[122.9,80.0],[119.0,87.4],[115.8,95.2],[113.3,103.2],[111.5,111.3],[110.4,119.6],[110.0,128.0],[110.4,136.4],[111.5,144.7],[113.3,152.8],[115.8,160.8],[119.0,168.6],[122.9,176.0],[127.4,183.1],[132.5,189.7],[138.1,195.9],[144.3,201.5],[150.9,206.6],[158.0,211.1],[165.4,215.0],[173.2,218.2],[181.2,220.7],[189.3,222.5],[197.6,223.6],[206.0,224.0],[214.4,223.6],[222.7,222.5],[230.8,220.7],[238.8,218.2],[246.6,215.0],[254.0,211.1],[261.1,206.6],[267.7,201.5],[273.9,195.9],[279.5,189.7],[284.6,183.1],[289.1,176.0],[293.0,168.6],[296.2,160.8],[298.7,152.8],[300.5,144.7],[301.6,136.4],[302.0,128.0]],"c":"force","w":1.8,"dash":true,"parte":"r"},{"t":"poly","pts":[[254.0,44.9],[110.0,128.0],[254.0,211.1]],"close":true,"c":"muted","w":1.4},{"t":"arrow","p":[206,128,252.3,47.8],"c":"force","w":3,"parte":"r"},{"t":"arrow","p":[206,128,113.4,128.0],"c":"force","w":3,"parte":"r"},{"t":"arrow","p":[206,128,252.3,208.2],"c":"force","w":3,"parte":"r"},{"t":"poly","pts":[[235.8,128.0],[235.6,125.4],[235.3,122.8],[234.7,120.3],[234.0,117.8],[233.0,115.4],[231.8,113.1],[230.4,110.9],[228.8,108.9],[227.0,107.0],[225.1,105.2],[223.1,103.6],[220.9,102.2]],"c":"force2","w":2.6,"parte":"a"},{"t":"text","p":[250,114],"s":"π/3","size":15,"c":"force2","a":"start","parte":"a"},{"t":"poly","pts":[[227.6,90.6],[224.3,88.8],[220.8,87.4],[217.2,86.3],[213.5,85.5],[209.8,85.0],[206.0,84.8],[202.2,85.0],[198.5,85.5],[194.8,86.3],[191.2,87.4],[187.7,88.8],[184.4,90.6],[181.2,92.6],[178.2,94.9],[175.5,97.5],[172.9,100.2],[170.6,103.2],[168.6,106.4],[166.8,109.7],[165.4,113.2],[164.3,116.8],[163.5,120.5],[163.0,124.2],[162.8,128.0]],"c":"force3","w":2.6,"parte":"g"},{"t":"text","p":[172,78],"s":"2π/3","size":15,"c":"force3","a":"end","parte":"g"},{"t":"text","p":[266.0,42.9],"s":"1 + i√3","size":16,"c":"ax","a":"start"},{"t":"text","p":[96.0,118],"s":"−2","size":16,"c":"ax","a":"end"},{"t":"text","p":[266.0,221.1],"s":"1 − i√3","size":16,"c":"ax","a":"start"}]}
---
$$z_k=\parte{r}{\sqrt[3]{8}}\;e^{i\left(\parte{a}{\frac\pi3}+\parte{g}{\frac{2\pi}3k}\right)}$$

[r] $\sqrt[3]8$ : la distanza dallo zero, $2$ per tutte e tre
[a] $\tfrac\pi3$ : un terzo dell'angolo di $-8$, che è $\pi$
[g] $\tfrac{2\pi}3k$ : i giri completi, divisi per tre
:::

::: legge Teorema fondamentale dell'algebra
Ogni polinomio di grado $n\ge 1$ a coefficienti complessi ha $n$ radici complesse, contate con la loro molteplicità. Se i coefficienti sono reali, le radici che non sono reali vengono a coppie coniugate.
:::

Anche la geometria del piano si scrive in fretta. $|z-w|$ è la distanza fra i punti $z$ e $w$, quindi $|z-w|=r$ è una circonferenza. $z+w$ è lo spostamento composto, e $\tfrac{z+w}2$ il punto medio. Moltiplicare $z-w$ per $e^{i\theta}$ e aggiungere $w$ ruota la figura attorno a $w$: così i programmi di disegno girano un'immagine attorno a un punto qualunque, con due operazioni.

Con i complessi la ricerca finisce: per risolvere equazioni polinomiali nessun altro allargamento è necessario. Si paga un prezzo: fra numeri complessi la relazione «minore di» si perde, perché con un ordine compatibile con le operazioni ogni quadrato sarebbe positivo o nullo, e $i^2=-1$.

::: approfondimento Formula di Cardano e numeri immaginari
Nel Cinquecento gli algebristi italiani trovarono una formula per le equazioni di terzo grado. Applicata a $x^3=15x+4$, che ha la soluzione $x=4$, la formula di Cardano dà $\sqrt[3]{2+\sqrt{-121}}+\sqrt[3]{2-\sqrt{-121}}$. Rafael Bombelli, un ingegnere che prosciugava paludi, ebbe il coraggio di trattare $\sqrt{-1}$ come un numero e verificò che $(2+i)^3=2+11i$. La somma diventa $(2+i)+(2-i)=4$. Il risultato è reale, la strada passa per i complessi, e nessuno trovò un modo di evitarla. Secoli dopo si capì perché: quando le tre soluzioni sono tutte reali, una formula con sole radici di numeri reali è impossibile.
:::

## Le dimostrazioni {#dimostrazione}

**Gli angoli si sommano.** $(\cos\alpha+i\sin\alpha)(\cos\beta+i\sin\beta)=(\cos\alpha\cos\beta-\sin\alpha\sin\beta)+i(\sin\alpha\cos\beta+\cos\alpha\sin\beta)$, e le due parentesi sono $\cos(\alpha+\beta)$ e $\sin(\alpha+\beta)$. Per questo la scrittura $e^{i\theta}$ rispetta la regola delle potenze. La ragione per cui proprio il numero $e$ compare arriverà con la formula di Taylor. $\square$

**Le radici sono $n$.** Si cerca $z=\rho e^{i\varphi}$ con $\rho^ne^{in\varphi}=re^{i\theta}$. I moduli danno $\rho=\sqrt[n]r$, gli angoli $n\varphi=\theta+2\pi k$. Aumentando $k$ di $n$ l'angolo $\varphi$ cresce di un giro intero, e si ritrova la stessa radice: le radici diverse sono $n$. $\square$

**Coppie coniugate.** Il coniugato di una somma è la somma dei coniugati, e lo stesso vale per i prodotti. Se i coefficienti sono reali, $\overline{P(z)}=P(\bar z)$. Da $P(z)=0$ segue $P(\bar z)=0$. $\square$

## Esempi svolti {#esempi}

::: esempio Radici cubiche di un numero negativo
Trovare tutte le soluzioni di $x^3=-8$.

**La forma esponenziale.** $-8=8e^{i\pi}$.

**Gli angoli.** $\tfrac\pi3$, $\pi$, $\tfrac{5\pi}3$, tutti con modulo $2$.

**In forma algebrica.** $1+i\sqrt3$, $-2$, $1-i\sqrt3$. La loro somma è zero, come deve essere: manca il termine in $x^2$.
:::

::: esempio Equazioni con discriminante negativo
Risolvere $x^2-4x+13=0$ e scomporre $x^3-3x^2+4x-2$.

**La prima.** $x=2\pm\sqrt{4-13}=2\pm3i$. Verifica: somma $4$, prodotto $4+9=13$.

**La seconda.** $x=1$ è una radice. Dividendo resta $x^2-2x+2$, con radici $1\pm i$.

**La scomposizione.** $(x-1)(x-1-i)(x-1+i)$; con soli numeri reali ci si ferma a $(x-1)(x^2-2x+2)$.
:::

::: esempio Spirale logaritmica discreta
Un punto parte da $1$ e a ogni passo viene moltiplicato per $q=0{,}9\,e^{i\pi/6}$. Dove si trova dopo dodici passi? Quanto è lungo in tutto il percorso, se continua per sempre?

**Dopo dodici passi.** L'angolo è $12\cdot 30°=360°$: di nuovo sulla semiretta di partenza, a distanza $0{,}9^{12}\approx 0{,}282$ da zero.

**Un passo.** Lo spostamento da $q^n$ a $q^{n+1}$ è $q^n(q-1)$, lungo $0{,}9^n\,|q-1|$. Si trova $|q-1|\approx 0{,}501$.

**Il percorso.** Ogni passo è nove decimi del precedente: in tutto $\tfrac{0{,}501}{1-0{,}9}\approx 5{,}01$. Infiniti passi, una strada finita, e una spirale attorno allo zero.
:::

::: esempio Formule trigonometriche dalle potenze complesse
Ricavare $\cos3\theta$ in funzione di $\cos\theta$.

**L'idea.** $(\cos\theta+i\sin\theta)^3=\cos3\theta+i\sin3\theta$: la parte reale di sinistra è ciò che si cerca.

**Lo sviluppo.** Con $c=\cos\theta$ e $s=\sin\theta$ la parte reale è $c^3-3cs^2$.

**Il risultato.** Sostituendo $s^2=1-c^2$: $\cos3\theta=4\cos^3\theta-3\cos\theta$.
:::

Il programma trova le radici di un numero qualsiasi e controlla la loro somma.

```python Radici n-esime
from cmath import exp, phase, pi

def radici(z, n):
    r, a = abs(z), phase(z)
    return [r ** (1 / n) * exp(1j * (a + 2 * pi * k) / n) for k in range(n)]

for z, n in [(-8, 3), (1, 5), (16j, 4)]:
    R = radici(z, n)
    print(f"z = {z}, n = {n}")
    print("  ", "  ".join(f"{w.real:.3f}{w.imag:+.3f}i" for w in R))
    print("   somma", round(abs(sum(R)), 12), " errore massimo < 1e-13:", max(abs(w ** n - z) for w in R) < 1e-13)
>>> uscita
z = -8, n = 3
   1.000+1.732i  -2.000+0.000i  1.000-1.732i
   somma 0.0  errore massimo < 1e-13: True
z = 1, n = 5
   1.000+0.000i  0.309+0.951i  -0.809+0.588i  -0.809-0.588i  0.309-0.951i
   somma 0.0  errore massimo < 1e-13: True
z = 16j, n = 4
   1.848+0.765i  -0.765+1.848i  -1.848-0.765i  0.765-1.848i
   somma 0.0  errore massimo < 1e-13: True
```

## Gli errori tipici {#errori}

::: errore Argomento calcolato con il solo arcotangente
$\arctan\tfrac yx$ dà lo stesso valore per $1+i$ e per $-1-i$, che puntano in direzioni opposte. Bisogna guardare il quadrante; nei programmi si usa `atan2(y, x)`.
:::

::: errore Regole delle radici con radicandi negativi
$\sqrt{-1}\cdot\sqrt{-1}=i\cdot i=-1$, mentre $\sqrt{(-1)(-1)}=1$. La regola $\sqrt a\sqrt b=\sqrt{ab}$ vale per numeri positivi o nulli.
:::

::: errore Radici complesse trascurate
Il calcolatore restituisce una sola radice cubica di $-8$, e spesso sceglie $1+1{,}732i$ al posto di $-2$. Le altre si ottengono ruotando di $120°$.
:::

## Esercizi {#esercizi}

::: esercizio Passaggio fra forma algebrica ed esponenziale [base]
Scrivi $3+4i$ e $-1+i$ in forma esponenziale, e $2e^{i\pi/6}$ in forma algebrica.
>>> soluzione
**Le prime due.** $3+4i=5e^{i\theta}$ con $\theta\approx 53{,}1°$, cioè $0{,}927$ radianti. $-1+i=\sqrt2\,e^{i3\pi/4}$: secondo quadrante, $135°$.
---
**L'ultima.** $2\cos30°+2i\sin30°=\sqrt3+i$.
:::

::: esercizio Divisione fra numeri complessi [base]
Calcola $\dfrac{3+i}{1-2i}$ e controlla il risultato con i moduli.
>>> soluzione
**Il coniugato.** $\dfrac{(3+i)(1+2i)}{1+4}=\dfrac{3+6i+i-2}5=\dfrac{1+7i}5$.
---
**Il controllo.** $\dfrac{\sqrt{10}}{\sqrt5}=\sqrt2$ e $\dfrac{\sqrt{50}}5=\sqrt2$.
:::

::: esercizio Radici quarte e scomposizione reale [medio]
Trova le quattro soluzioni di $x^4=-4$ e scomponi $x^4+4$ in due polinomi di secondo grado a coefficienti interi.
>>> soluzione
**Le radici.** Modulo $\sqrt[4]4=\sqrt2$, angoli $45°$, $135°$, $225°$, $315°$: $\pm1\pm i$.
---
**Le coppie.** $1\pm i$ danno $x^2-2x+2$; $-1\pm i$ danno $x^2+2x+2$.
---
**La verifica.** $(x^2+2)^2-(2x)^2=x^4+4$.
:::

::: esercizio Formule di Eulero per seno e coseno [medio]
Dimostra che $\cos\theta=\dfrac{e^{i\theta}+e^{-i\theta}}2$ e usalo per scrivere $\cos^2\theta$ senza quadrati.
>>> soluzione
**La prima.** $e^{-i\theta}$ è il coniugato di $e^{i\theta}$: sommando, le parti immaginarie si cancellano e resta $2\cos\theta$.
---
**Il quadrato.** $\dfrac{e^{2i\theta}+2+e^{-2i\theta}}4=\dfrac{1+\cos2\theta}2$.
---
**L'uso.** Questa forma si integra subito, e tornerà nelle serie di Fourier.
:::

::: esercizio Somma delle radici dell'unità [avanzato]
Sia $\omega=e^{2\pi i/n}$. Dimostra che $1+\omega^k+\omega^{2k}+\dots+\omega^{(n-1)k}$ vale $n$ se $k$ è multiplo di $n$ e zero negli altri casi. Perché è utile?
>>> soluzione
**Il caso semplice.** Se $k$ è multiplo di $n$, $\omega^k=1$ e si sommano $n$ uni.
---
**Gli altri.** Sia $q=\omega^k\neq 1$. La somma $S$ soddisfa $qS=S$, perché moltiplicare per $q$ sposta ogni termine sul seguente e l'ultimo torna al primo, dato che $q^n=1$. Quindi $(q-1)S=0$ e $S=0$.
---
**A che cosa serve.** Frecce disposte in modo regolare si cancellano, a meno che puntino tutte dalla stessa parte. È il filtro su cui si reggono la trasformata di Fourier discreta e l'algoritmo quantistico di Shor.
:::

## Hai capito? {#domande}

::: domanda Rotazione prodotta da un fattore
Moltiplicare per $-i$ ruota ogni freccia di:
( ) $90°$ in senso antiorario. | È l'effetto di $i$.
(x) $90°$ in senso orario. | $-i=e^{-i\pi/2}$: angolo negativo, modulo $1$.
( ) $180°$. | È l'effetto di $-1$.
:::

::: domanda Radici coniugate di un polinomio reale
Un polinomio di terzo grado a coefficienti reali ha la radice $2+i$. Quali sono le altre?
(x) $2-i$ e un numero reale. | Le radici fuori dalla retta reale vanno a coppie, quindi la terza sta sulla retta.
( ) $-2-i$ e un numero reale. | La coppia è formata dal coniugato, che cambia segno alla sola parte immaginaria.
( ) Altri due numeri complessi qualunque. | I coefficienti reali legano le radici fra loro.
:::

::: domanda Periodicità delle potenze di $i$
Quanto vale $i^{2026}$?
( ) $1$ | Servirebbe un esponente multiplo di $4$, e $2026=4\cdot506+2$.
( ) $i$ | È il caso di resto $1$.
(x) $-1$ | Le potenze di $i$ si ripetono ogni quattro, e il resto è $2$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Nel prodotto i moduli si moltiplicano e gli angoli si sommano.
- Le radici $n$-esime sono $n$, ai vertici di un poligono regolare.
- Ogni polinomio di grado $n$ ha $n$ radici complesse; con coefficienti reali vengono a coppie coniugate.
- La trigonometria sta tutta in $e^{i\alpha}e^{i\beta}=e^{i(\alpha+\beta)}$.
:::

**Prima di questa lezione**: [Estremo superiore e assioma di completezza](unit:numeri-reali-e-complessi-2).

**Dopo questa lezione**: [Aritmetica in virgola mobile e fasori](unit:numeri-reali-e-complessi-4); [Numeri complessi e prodotto tensoriale](unit:spazi-complessi-e-prodotto-tensoriale-1).

**Per approfondire**: T. Needham, *Visual Complex Analysis*, il capitolo 1; R. Courant e H. Robbins, *Che cos'è la matematica?*, il capitolo 2.
