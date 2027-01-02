---
unit: statistica-descrittiva-3
titolo: Istogrammi e stima della densità
sottotitolo: La forma di una distribuzione, e chi la disegna
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Tempi di attesa di Old Faithful
A Yellowstone il geyser Old Faithful erutta più volte al giorno. Un visitatore chiede quanto si aspetta, in media, fra un'eruzione e la successiva. Quaranta attese misurate danno circa settanta minuti. Il visitatore si siede e conta di alzarsi dopo settanta minuti. Le attese vicine a settanta, però, sono fra le più rare. Che cosa ha nascosto la media, e quale disegno lo avrebbe mostrato?
:::

Un disegno mostra ciò che nessuno aveva pensato di chiedere: due gobbe, un buco, una coda, un valore impossibile. Il disegno, però, lo fa qualcuno, con delle scelte. In questa lezione si impara a farle e a capire quando la forma viene dai dati e quando viene da chi li ha disegnati.

## L'idea in parole {#idea}

::: idea Raccogliere in scatole larghe quanto basta
Si divide l'asse in tratti uguali, le **classi**, e si conta quanti dati cadono in ognuno: è l'istogramma. Con classi troppo strette ogni dato resta solo e si vede un pettine. Con classi troppo larghe tutto finisce in un mucchio e la forma sparisce. Fra i due estremi c'è una larghezza che lascia vedere la struttura e spegne il rumore.
:::

Somiglia alla messa a fuoco di una fotografia. A distanza troppo breve si vedono i granelli della pellicola, a distanza troppo grande una macchia. La figura compare quando la scala dell'obiettivo si accorda con quella del soggetto.

L'analogia ha due limiti.

- Una fotografia sfocata si riconosce subito. Un istogramma con classi sbagliate ha un aspetto perfettamente nitido.
- Il soggetto della fotografia è lì. La distribuzione da cui vengono i dati è invisibile, e ogni campione ne è un'immagine incerta.

## L'esperimento guidato {#esperimento}

::: previsione Numero di mode e larghezza delle classi
Gli stessi quaranta tempi di attesa vengono divisi prima in classi di dieci minuti e poi in classi di venticinque. Che cosa succede al numero di picchi visibili?
( ) Resta uguale: i dati sono gli stessi.
(x) Diminuisce: due gobbe diventano una salita sola.
( ) Aumenta: le classi larghe fanno risaltare le differenze.
( ) Dipende dall'ordine in cui sono stati raccolti.
>>> esito
Con classi di dieci minuti si vede una gobba fra $50$ e $60$ e un'altra fra $70$ e $90$. Con classi di venticinque la valle nel mezzo si riempie, e l'istogramma sembra salire e basta. Il numero di gobbe che si vede dipende anche dalla larghezza, e una sola larghezza è una sola opinione.
:::

::: laboratorio dati
{"vista":"istogramma","valori":[79,54,74,62,85,55,88,85,51,85,54,84,78,47,83,52,62,84,52,79,51,47,78,69,74,83,55,76,78,79,73,77,66,80,74,52,48,80,59,90],"larghezze":[1,2,3,5,7,10,15,20,25],"largo":10,"spostate":0,"curva":false}
---
Sono quaranta attese vere, in minuti. Fai scorrere la larghezza da $1$ a $25$. Poi fissa $10$ e sposta l'inizio delle classi: quanti picchi vedi in ogni posizione? Accendi la curva di densità e confronta.
:::

Con larghezza uno quasi ogni attesa ha la sua colonna. Fra cinque e dieci le due gobbe compaiono qualunque sia l'inizio, e questo le rende credibili. Una struttura che sparisce spostando i bordi di mezza classe era probabilmente un effetto dei bordi.

## Il formalismo {#formalismo}

::: definizione Istogramma
Scelti un inizio $a$ e una larghezza $h$, la classe $j$ è $[a+jh,\ a+(j+1)h)$ e contiene $n_j$ dati. L'altezza della colonna è $\hat f_j=\dfrac{n_j}{n\,h}$, così l'area di ogni colonna è la quota dei dati che contiene, e l'area totale vale $1$.
:::

Con classi uguali si può mettere in verticale anche il conteggio $n_j$: il disegno è lo stesso. Con classi di larghezza diversa soltanto la densità è onesta, perché l'occhio legge le aree.

::: lettura Gli stessi dati, due larghezze
{"w":446,"h":218,"items":[{"t":"rect","vuoto":true,"p":[55.0,136.8,24.5,31.19999999999999],"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[81.0,64.0,24.5,104.0],"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[107.0,126.4,24.5,41.599999999999994],"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[133.0,43.2,24.5,124.8],"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[159.0,64.0,24.5,104.0],"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[185.0,157.6,24.5,10.400000000000006],"c":"force","parte":"s"},{"t":"line","p":[16,168,211,168],"c":"muted","w":1.4},{"t":"text","p":[114,20],"s":"classi di 10","size":15.5,"c":"force","parte":"s"},{"t":"text","p":[55.0,188],"s":"40","size":13.5,"c":"muted"},{"t":"text","p":[107.0,188],"s":"60","size":13.5,"c":"muted"},{"t":"text","p":[159.0,188],"s":"80","size":13.5,"c":"muted"},{"t":"rect","vuoto":true,"p":[236.0,155.5,63.5,12.5],"c":"force2","parte":"g"},{"t":"rect","vuoto":true,"p":[301.0,93.1,63.5,74.9],"c":"force2","parte":"g"},{"t":"rect","vuoto":true,"p":[366.0,89.0,63.5,79.0],"c":"force2","parte":"g"},{"t":"line","p":[236,168,431,168],"c":"muted","w":1.4},{"t":"text","p":[334,20],"s":"classi di 25","size":15.5,"c":"force2","parte":"g"},{"t":"text","p":[275.0,188],"s":"40","size":13.5,"c":"muted"},{"t":"text","p":[327.0,188],"s":"60","size":13.5,"c":"muted"},{"t":"text","p":[379.0,188],"s":"80","size":13.5,"c":"muted"},{"t":"text","p":[222,208],"s":"minuti di attesa","size":14,"c":"muted"}]}
---
$$\hat f_j=\frac{n_j}{n\,h}\qquad\parte{s}{\frac{12}{40\cdot 10}=0{,}030}\qquad\parte{g}{\frac{19}{40\cdot 25}=0{,}019}$$

[s] $h=10$ : la colonna da $70$ a $80$, con dodici attese su quaranta; la valle fra $60$ e $70$ si vede
[g] $h=25$ : la colonna da $75$ a $100$, con diciannove attese; la valle è finita dentro una classe
:::

::: legge Ampiezza delle classi
La regola di Freedman e Diaconis propone $h=\dfrac{2\,(Q_3-Q_1)}{\sqrt[3]{n}}$. È un punto di partenza: su dati con più gobbe tende a dare classi troppo larghe.
:::

L'inizio delle classi è una scelta scomoda, e si può farne a meno. Si appoggia una piccola campana su ogni dato e si fa la media delle campane.

::: definizione Densità stimata con un nucleo
Sia $K$ una densità simmetrica, per esempio la normale standard. La stima è $\hat f(x)=\dfrac1{n\,b}\sum_{i=1}^nK\!\left(\dfrac{x-x_i}b\right)$, dove $b$ è la larghezza delle campane.
:::

La larghezza $b$ ha lo stesso ruolo di $h$: piccola dà una curva nervosa, grande spiana tutto. Una proposta comune, di Silverman, è $b=0{,}9\,\min\!\left(s,\tfrac{Q_3-Q_1}{1{,}34}\right)n^{-1/5}$, che vale $5{,}9$ minuti per le quaranta attese.

Esiste infine un disegno senza alcuna scelta. La **funzione di ripartizione empirica** $\hat F(x)$ è la quota di dati al massimo uguali a $x$: una scala che sale di $\tfrac1n$ a ogni dato. Si legge peggio di un istogramma e non ha parametri da regolare; i quantili si trovano entrando dall'asse verticale.

| Disegno | Scelte | Mostra bene | Nasconde |
|---|---|---|---|
| punti in fila | nessuna | pochi dati, uno per uno | la forma, con molti dati |
| istogramma | $h$ e inizio | gobbe, code, buchi | dettagli sotto $h$ |
| densità | $b$ | il confronto fra due gruppi | i bordi netti |
| scatola | nessuna | molti gruppi insieme | le gobbe |
| ripartizione | nessuna | i quantili | le gobbe, a un occhio poco allenato |

::: approfondimento Distribuzioni visibili nell'usura
Ci sono istogrammi che nessuno ha disegnato. La soglia di pietra di una chiesa antica è consumata al centro e quasi intatta ai lati: ogni passo ha tolto qualche granello nel punto in cui è caduto, e il profilo che resta è l'istogramma di tutti i passi. Lo stesso vale per i tasti di un telefono, per il sentiero che taglia un prato, per i bordi delle pagine più lette di un manuale. Chi cerca dati prima di raccoglierne farebbe bene a guardare dove il mondo si è già consumato.
:::

## Le dimostrazioni {#dimostrazione}

**Perché esiste una larghezza migliore.** Sia $f$ la densità vera, liscia, e sia $x$ dentro una classe di larghezza $h$. Il numero di dati nella classe è binomiale con probabilità $p\approx h\,f(x)$, quindi $\hat f=\tfrac{n_j}{nh}$ ha varianza circa $\tfrac{f(x)}{nh}$: classi strette, molto rumore. Il suo valore atteso è la media di $f$ sulla classe, che dista da $f(x)$ al massimo circa $h\,|f'(x)|$: classi larghe, molta distorsione.

L'errore quadratico medio ha quindi la forma $\tfrac{A}{nh}+B\,h^2$. La derivata si annulla quando $-\tfrac A{nh^2}+2Bh=0$, cioè per $h=\left(\tfrac{A}{2B\,n}\right)^{1/3}$: la larghezza ideale diminuisce come $n^{-1/3}$, ed è la radice cubica che compare nella regola di Freedman e Diaconis. L'errore quadratico scende allora come $n^{-2/3}$, più lentamente del $n^{-1}$ di una media. $\square$

**L'area della densità stimata.** Ogni campana $\tfrac1bK\!\left(\tfrac{x-x_i}b\right)$ ha area $1$ per il cambio di variabile $u=\tfrac{x-x_i}b$. La media di $n$ curve di area $1$ ha area $1$. $\square$

## Esempi svolti {#esempi}

::: esempio Regola di Freedman e Diaconis
Le quaranta attese hanno $Q_1=54{,}75$ e $Q_3=80$. Quale larghezza propone la regola? Quante classi servono, e che cosa si vede?

**Il conto.** $\sqrt[3]{40}\approx 3{,}42$, quindi $h\approx\tfrac{2\cdot 25{,}25}{3{,}42}\approx 14{,}8$ minuti.

**Le classi.** I dati vanno da $47$ a $90$: tre o quattro classi, troppo poche per mostrare due gobbe.

**La ragione.** Lo scarto interquartile qui misura la distanza fra le gobbe, molto più grande della larghezza di ognuna. Si parte dalla regola, poi si prova con la metà e con il doppio.
:::

::: esempio Istogramma con classi di larghezza diversa
Un'indagine su cento famiglie riporta la distanza dal supermercato: $40$ entro $1$ chilometro, $30$ fra $1$ e $3$, $30$ fra $3$ e $13$. Disegnare l'istogramma.

**Le densità.** $\tfrac{0{,}4}{1}=0{,}4$; $\tfrac{0{,}3}{2}=0{,}15$; $\tfrac{0{,}3}{10}=0{,}03$ per chilometro.

**Il confronto.** Con i conteggi in verticale le ultime due colonne sarebbero alte uguali, e la terza, larga cinque volte tanto, sembrerebbe contenere molte più famiglie. Con le densità le aree sono $0{,}4$, $0{,}3$ e $0{,}3$.
:::

Il programma disegna l'istogramma delle attese con i caratteri, per due larghezze.

```python Un istogramma di asterischi
attese = [79, 54, 74, 62, 85, 55, 88, 85, 51, 85, 54, 84, 78, 47,
          83, 52, 62, 84, 52, 79, 51, 47, 78, 69, 74, 83, 55, 76,
          78, 79, 73, 77, 66, 80, 74, 52, 48, 80, 59, 90]

def disegna(v, h):
    conteggi = {}
    for x in v:
        j = x // h
        conteggi[j] = conteggi.get(j, 0) + 1
    for j in range(min(conteggi), max(conteggi) + 1):
        print(f"{j * h:3}-{(j + 1) * h:<3}", "*" * conteggi.get(j, 0))

disegna(attese, 10)
print()
disegna(attese, 25)
>>> uscita
 40-50  ***
 50-60  **********
 60-70  ****
 70-80  ************
 80-90  **********
 90-100 *

 25-50  ***
 50-75  ******************
 75-100 *******************
```

Nel primo disegno la valle fra $60$ e $70$ separa due tipi di attesa. Nel secondo sparisce. La media, $69{,}55$ minuti, cade proprio nella valle.

## Gli errori tipici {#errori}

::: errore Larghezza predefinita accettata senza esame
I programmi scelgono una larghezza e la applicano senza dirlo. Provane sempre almeno tre: una struttura vera resiste a scelte ragionevoli.
:::

::: errore Densità stimata scambiata per densità vera
La densità stimata esce dai dati: con attese fra $47$ e $90$ dà probabilità positiva anche a $40$ minuti, e con grandezze positive può scendere sotto zero. La curva è un disegno, e la sua parte più debole sta ai bordi.
:::

::: errore Mode di un campione piccolo
Con venti dati estratti da una campana sola, due o tre gobbe compaiono spesso per caso. Prima di raccontare una storia si raccolgono altri dati, o si controlla se la gobba torna in un secondo campione.
:::

## Esercizi {#esercizi}

::: esercizio Costruzione di due istogrammi [base]
Dati: $1,2,2,3,5,6,6,7,7,8$. Costruisci gli istogrammi con classi di larghezza $2$ che cominciano da $0$ e da $1$. Le due forme coincidono?
>>> soluzione
**Da zero.** $[0,2)$: $1$; $[2,4)$: $3$; $[4,6)$: $1$; $[6,8)$: $4$; $[8,10)$: $1$.
---
**Da uno.** $[1,3)$: $3$; $[3,5)$: $1$; $[5,7)$: $3$; $[7,9)$: $3$.
---
**Il confronto.** La valle attorno a $4$ compare in entrambi; il picco isolato fra $6$ e $8$ soltanto nel primo.
:::

::: esercizio Frequenza da un istogramma di densità [base]
In un istogramma di densità la colonna fra $20$ e $25$ è alta $0{,}06$. Quale quota dei dati contiene? Se i dati sono $200$, quanti sono?
>>> soluzione
**La quota.** $5\cdot 0{,}06=0{,}30$.
---
**Il numero.** $0{,}30\cdot 200=60$.
:::

::: esercizio Funzione di ripartizione empirica [medio]
Scrivi $\hat F$ per i dati $2,3,3,7$. Quanto vale $\hat F(3)$? E $\hat F(5)$? Leggi sul grafico la mediana.
>>> soluzione
**I gradini.** $0$ prima di $2$; $\tfrac14$ da $2$ a $3$; $\tfrac34$ da $3$ a $7$; $1$ da $7$ in poi. In $3$ il salto è doppio perché i dati uguali sono due.
---
**I valori.** $\hat F(3)=\hat F(5)=0{,}75$.
---
**La mediana.** La scala attraversa il livello $0{,}5$ in $x=3$.
:::

::: esercizio Numerosità e larghezza delle classi [medio]
La larghezza ideale va come $n^{-1/3}$. Con cento dati hai usato classi di $4$ minuti. Quale larghezza conviene con ottocento? Quanti dati servono per scendere a un minuto?
>>> soluzione
**Con ottocento.** I dati sono otto volte tanti e $\sqrt[3]8=2$: classi di $2$ minuti.
---
**Per un minuto.** Bisogna dividere la larghezza per $4$, quindi moltiplicare i dati per $4^3=64$: $6400$.
---
**La lettura.** Il dettaglio di una distribuzione costa molto più della sua media.
:::

::: esercizio Bimodalità di una miscela di normali [avanzato]
Una popolazione è mescolata in parti uguali da due normali con la stessa deviazione $\sigma$ e medie $-d$ e $d$. Per quali $d$ la densità ha due massimi?
>>> soluzione
**La densità.** $f(x)\propto e^{-(x-d)^2/2\sigma^2}+e^{-(x+d)^2/2\sigma^2}$. Per simmetria $f'(0)=0$: in zero c'è un massimo se la gobba è una, un minimo se sono due.
---
**La derivata seconda.** La derivata seconda di $e^{-(x-d)^2/2\sigma^2}$ in $0$ è $\tfrac{d^2-\sigma^2}{\sigma^4}\,e^{-d^2/2\sigma^2}$, uguale per l'altro termine.
---
**La condizione.** È positiva, cioè lo zero è un minimo, quando $d>\sigma$: i centri devono distare più di due deviazioni.
---
**La lettura.** Uomini e donne insieme danno spesso una sola gobba di altezze: la differenza fra le medie, circa tredici centimetri, è al massimo due deviazioni. Una gobba sola può contenere due popolazioni.
:::

## Hai capito? {#domande}

::: domanda Altezza e area delle colonne
In un istogramma con classi di larghezza diversa, che cosa rappresenta la quota di dati di una classe?
( ) La larghezza della colonna. | È scelta da chi disegna, prima di contare.
( ) L'altezza della colonna. | Una classe larga può contenere molti dati ed essere bassa.
(x) L'area della colonna. | L'altezza è una densità: quota divisa per larghezza.
:::

::: domanda Ampiezza di banda troppo piccola
Una densità stimata con un nucleo ha un picco stretto su quasi ogni dato. Che cosa conviene fare?
( ) Togliere i dati più lontani. | La curva resterebbe nervosa: il problema è la larghezza.
( ) Accettarla: ogni picco è una caratteristica della popolazione. | Con un altro campione i picchi cadrebbero altrove.
(x) Allargare le campane. | Con $b$ più grande ogni campana si fonde con le vicine e resta la struttura comune.
:::

::: domanda Informazione nascosta da una scatola
Le quaranta attese del geyser vengono disegnate con una scatola con i baffi. Che cosa si perde?
(x) L'esistenza di due gruppi di attese. | I cinque numeri sono compatibili con una gobba o con due.
( ) La mediana. | È la linea dentro la scatola.
( ) La dispersione. | La larghezza della scatola la mostra.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- In un istogramma la quota di dati è l'area della colonna.
- Classi strette danno rumore, classi larghe nascondono: si prova con più larghezze e più inizi.
- La densità con un nucleo elimina l'inizio delle classi e conserva la scelta della larghezza.
- La ripartizione empirica è l'unico disegno senza scelte, e da lei si leggono i quantili.
:::

**Prima di questa lezione**: [Quantili, scarti, asimmetria](unit:statistica-descrittiva-2); [Densità di probabilità](unit:variabili-continue-1).

**Dopo questa lezione**: [Rappresentazione grafica dei dati](unit:statistica-descrittiva-4).

**Per approfondire**: A. Azzalini e A. W. Bowman, «A look at some data on the Old Faithful geyser», *Applied Statistics*, 1990, da cui vengono i dati; B. W. Silverman, *Density Estimation for Statistics and Data Analysis*.
