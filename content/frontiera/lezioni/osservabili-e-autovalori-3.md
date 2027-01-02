---
unit: osservabili-e-autovalori-3
titolo: Commutatori e indeterminazione
sottotitolo: Quando l'ordine delle misure conta
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Misure alternate lungo assi perpendicolari
Un fascio di atomi attraversa un magnete verticale. Tieni solo quelli andati in su: se li rimandi in un secondo magnete verticale, vanno tutti in su. Adesso fra i due ne metti uno orizzontale. Gli atomi si dividono a destra e a sinistra, come previsto. Al terzo magnete, verticale, metà va in giù. Erano tutti «su» un momento prima. Chi ha cancellato la risposta?
:::

Con gli oggetti di ogni giorno una misura si aggiunge alle altre: so il peso, poi misuro la lunghezza, e il peso lo so ancora. Con le grandezze quantistiche alcune coppie si comportano così, e altre si escludono. Una moltiplicazione fra matrici dice quali.

## L'idea in parole {#idea}

::: idea Allineare le righe di un foglio
Hai un foglio trasparente con delle righe, e lo appoggi su un tavolo a quadretti. Puoi girarlo finché le righe seguono la direzione nord-sud. Poi qualcuno ti chiede di allinearle a nord-est. Lo fai, e l'allineamento di prima è perduto, perché il foglio è uno solo. Se invece ti chiedono di allineare le righe a nord-sud e di mettere il foglio a sinistra, le due richieste vanno d'accordo.
:::

Ogni misura allinea lo stato a una delle sue risposte. Due domande con gli stessi assi possono convivere. Due domande con assi diversi si rubano lo stato a vicenda.

L'analogia ha due limiti.

- Il foglio, prima che lo si tocchi, ha una direzione precisa per entrambe le richieste. Uno stato può avere una risposta certa per una sola delle due.
- Il foglio si gira con la mano, e si potrebbe annotare di quanto. La nuova direzione dello stato è scelta dal caso.

## L'esperimento guidato {#esperimento}

Tre strumenti in fila: $A$, $B$, ancora $A$. L'asse di $B$ forma un angolo con quello di $A$, sulla sfera.

::: previsione Alterazione prodotta da un asse a 60 gradi
Con $B$ a $90°$ da $A$ la terza risposta smentisce la prima metà delle volte. Con $B$ a $60°$?
( ) $50\%$
( ) $25\%$
(x) $37{,}5\%$
( ) $0\%$
>>> esito
Dopo una risposta di $A$, lo strumento $B$ risponde dalla sua parte con probabilità $\tfrac{1+\cos60°}2=\tfrac34$, e dall'altra con $\tfrac14$. Per smentire la prima, $A$ deve poi scegliere l'altro lato: $\tfrac34\cdot\tfrac14+\tfrac14\cdot\tfrac34=\tfrac38$.
:::

::: laboratorio grandezze
{"vista":"fila","stato":60,"mezzo":60}
---
Cambia la direzione dello stato: la quota di smentite si muove? Poi cerca gli angoli di $B$ per cui è zero. Che cosa hanno in comune, in quei casi, le due domande?
:::

La quota di smentite dipende soltanto dall'angolo fra gli assi. È una proprietà delle due domande, e lo stato di partenza non c'entra.

Ora guardiamo due grandezze sullo stesso stato, senza metterle in fila: metà delle copie allo strumento $X$, metà allo strumento $Y$.

::: laboratorio grandezze
{"vista":"incertezza","coppia":"xy","teta":60,"fi":30}
---
Cerca uno stato in cui $X$ è sicura: che cosa fa $Y$? Poi porta $\theta$ a zero: quanto vale il prodotto degli scarti, e quanto il limite?
:::

## Il formalismo {#formalismo}

Il **commutatore** di due matrici è $[A,B]=AB-BA$. È zero quando l'ordine è indifferente.

::: legge Grandezze compatibili
Due grandezze hanno una base di autovettori in comune se e solo se $[A,B]=0$. In quel caso si possono conoscere insieme: misurare l'una lascia certa la risposta già ottenuta dall'altra.
:::

Per un qubit le grandezze sono frecce $\vers r$ e $\vers s$, e il commutatore è una freccia perpendicolare a entrambe:

$$[\,\vers r\cdot\sigma,\ \vers s\cdot\sigma\,]=2i\,(\vers r\times\vers s)\cdot\sigma,\qquad [X,Y]=2iZ,$$

dove $\vers r\cdot\sigma$ sta per $r_xX+r_yY+r_zZ$. Si annulla solo se le frecce sono parallele. Su un qubit solo, quindi, due domande diverse si disturbano sempre. Le coppie compatibili interessanti cominciano con due qubit: $Z\otimes I$ e $I\otimes X$ commutano, perché toccano parti diverse.

::: lettura Una risposta dimenticata
{"w":430,"h":144,"items":[{"t":"arrow","p":[14,70,52,70],"c":"force","w":2.6},{"t":"rect","p":[56,40,60,60],"c":"accent","r":6,"vuoto":true,"parte":"a"},{"t":"text","p":[86,80],"s":"A","size":26,"c":"accent","parte":"a"},{"t":"arrow","p":[118,70,178,70],"c":"force","w":2.6},{"t":"rect","p":[184,40,60,60],"c":"force2","r":6,"vuoto":true,"parte":"b"},{"t":"text","p":[214,80],"s":"B","size":26,"c":"force2","parte":"b"},{"t":"arrow","p":[246,70,306,70],"c":"force","w":2.6},{"t":"rect","p":[312,40,60,60],"c":"accent","r":6,"vuoto":true,"parte":"c"},{"t":"text","p":[342,80],"s":"A","size":26,"c":"accent","parte":"c"},{"t":"arrow","p":[374,70,416,70],"c":"force","w":2.6},{"t":"text","p":[150,58],"s":"+","size":22,"c":"accent","parte":"a"},{"t":"text","p":[278,58],"s":"+ −","size":19,"c":"force2","parte":"b"},{"t":"text","p":[400,58],"s":"+ −","size":19,"c":"accent","parte":"c"},{"t":"text","p":[86,128],"s":"fissa un asse","size":14,"c":"accent","parte":"a"},{"t":"text","p":[214,128],"s":"ne fissa un altro","size":14,"c":"force2","parte":"b"},{"t":"text","p":[342,128],"s":"ritrova il caso","size":14,"c":"accent","parte":"c"}]}
---
$$P(\text{la terza smentisce la prima})=\frac{\sin^2\theta}2$$

[a] $A$ : la prima misura mette lo stato sul proprio asse
[b] $B$ : lo sposta sull'asse di $B$, a un angolo $\theta$, con una risposta a caso
[c] $A$ : interroga uno stato che di $A$ ricorda poco, o nulla se $\theta=90°$
:::

::: legge Relazione di indeterminazione
Per ogni stato e ogni coppia di grandezze

$$\Delta A\;\Delta B\ \ge\ \tfrac12\,\bigl|\langle[A,B]\rangle\bigr|.$$
:::

Per posizione e quantità di moto il commutatore è un numero fisso, $i\hbar$, e il limite diventa quello di Heisenberg: $\Delta x\,\Delta p\ge\tfrac\hbar2$, con $\hbar\approx1{,}05\cdot10^{-34}\ \text{J s}$. Vale uguale per ogni stato. Per i qubit il limite cambia da stato a stato, e può anche scendere a zero.

Conviene tenere separate due affermazioni, che spesso si confondono.

- **Preparazione.** Nessuno stato rende piccole insieme le deviazioni di due grandezze incompatibili, misurate su **copie diverse**. È la relazione qui sopra.
- **Disturbo.** Misurare $B$ su una copia cambia la risposta che $A$ darebbe dopo, sulla **stessa** copia. È la fila di tre strumenti.

::: approfondimento Stabilità degli atomi
Un elettrone attratto dal nucleo dovrebbe cadergli addosso. Ma se lo si chiude in uno spazio piccolo, $\Delta x$ è piccolo, $\Delta p$ grande, e l'energia di movimento cresce come $\tfrac1{\Delta x^2}$. L'attrazione guadagna solo come $\tfrac1{\Delta x}$. C'è una dimensione in cui il conto totale è minimo, ed è quella dell'atomo di idrogeno. La solidità di un tavolo comincia da qui.
:::

## Le dimostrazioni {#dimostrazione}

**La quota di smentite.** Dopo la prima risposta lo stato è un estremo dell'asse di $A$. $B$ risponde dal suo lato con probabilità $c=\cos^2\tfrac\theta2$ e dall'altro con $s=\sin^2\tfrac\theta2$. Poi $A$ torna al punto di partenza con le stesse probabilità. La smentita vale $cs+sc=2\cos^2\tfrac\theta2\sin^2\tfrac\theta2=\tfrac12\sin^2\theta$. $\square$

**L'indeterminazione su un qubit, con un disegno.** Sia $\vers n$ lo stato. Dalla lezione precedente $\Delta A=|\vers r_\perp|$ e $\Delta B=|\vers s_\perp|$, dove $\vers r_\perp$ e $\vers s_\perp$ sono le parti di $\vers r$ e $\vers s$ perpendicolari a $\vers n$. Il prodotto di due lunghezze è almeno l'area del parallelogramma, $|\vers r_\perp\times\vers s_\perp|$. Quel prodotto vettoriale è parallelo a $\vers n$, e vale $(\vers r\times\vers s)\cdot\vers n$, perché le parti lungo $\vers n$ non contribuiscono. Dal commutatore, $\tfrac12|\langle[A,B]\rangle|=|(\vers r\times\vers s)\cdot\vers n|$: è la stessa quantità. $\square$

**Base comune e commutatore.** Se $A$ e $B$ sono diagonali nella stessa base, i loro prodotti lo sono pure, e $AB=BA$. Al contrario, se $AB=BA$ e $A\ket b=a\ket b$, allora $A(B\ket b)=aB\ket b$: $B$ manda ogni spazio di autovettori di $A$ in se stesso, e lì dentro si può diagonalizzare. $\square$

## Esempi svolti {#esempi}

::: esempio Saturazione della disuguaglianza di Robertson
Sullo stato $\ket0$ calcola $\Delta X$, $\Delta Y$, il loro prodotto e il limite. Fai lo stesso per $X$ e $Z$.

**$X$ e $Y$.** Entrambi gli assi sono perpendicolari allo stato: $\Delta X=\Delta Y=1$. Il limite è $|\langle Z\rangle|=1$. È raggiunto.

**$X$ e $Z$.** $\Delta Z=0$, il prodotto è zero. Il limite è $|\langle Y\rangle|=0$: vero, e poco istruttivo.

**La lettura.** Per i qubit dice di più la somma: $(\Delta X)^2+(\Delta Y)^2+(\Delta Z)^2=3-1=2$ per qualunque stato puro.
:::

::: esempio Diffrazione e indeterminazione del momento
Gli elettroni della prima lezione hanno $\lambda=50$ picometri e passano da una fenditura di $62$ nanometri. Quanto si allarga il fascio dopo $24$ centimetri, secondo Heisenberg?

**La posizione.** Distribuita alla pari su $62$ nanometri ha deviazione $\tfrac{62}{\sqrt{12}}\approx 17{,}9$ nanometri.

**La spinta di lato.** $\Delta p\ge\tfrac{1{,}05\cdot10^{-34}}{2\cdot1{,}79\cdot10^{-8}}\approx 2{,}9\cdot10^{-27}\ \text{kg m/s}$. In avanti è $p=\tfrac h\lambda\approx 1{,}3\cdot10^{-23}$.

**L'allargamento.** L'angolo è $2{,}2\cdot10^{-4}$ radianti, e dopo $0{,}24$ metri fa almeno $53$ micrometri: mille volte la fenditura. Una fenditura più stretta farebbe una macchia più larga.
:::

::: esempio Commutatività dei prodotti tensoriali
$X$ e $Z$ non commutano. Che cosa si può dire di $X\otimes X$ e $Z\otimes Z$ su due qubit?

**Il conto.** $ZX=-XZ$. Quindi $(Z\otimes Z)(X\otimes X)=ZX\otimes ZX=(-XZ)\otimes(-XZ)=(X\otimes X)(Z\otimes Z)$.

**La lettura.** Due segni meno si compensano. Esistono stati in cui **entrambe** le domande sulla coppia sono certe: $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ dà $+1$ e $+1$. Sono gli stati intrecciati, e la prossima stazione comincia da loro.
:::

```python Tre strumenti in fila
from math import cos, pi, sin
from random import Random

def misura(stato, asse, r):
    # angoli sulla sfera, in gradi; restituisce la risposta e il nuovo stato
    if r.random() < (1 + cos((stato - asse) * pi / 180)) / 2:
        return 1, asse
    return -1, asse + 180

r = Random(5)
print("angolo  senza B  con B  previsto")
for teta in (0, 30, 60, 90, 120):
    smentite = [0, 0]
    for con_b in (0, 1):
        for _ in range(20000):
            prima, s = misura(60, 0, r)
            if con_b:
                _, s = misura(s, teta, r)
            terza, s = misura(s, 0, r)
            smentite[con_b] += prima != terza
    a, b = (v / 20000 for v in smentite)
    print(f"{teta:5} {a:8.3f} {b:8.3f} {sin(teta * pi / 180) ** 2 / 2:8.3f}")
>>> uscita
angolo  senza B  con B  previsto
    0    0.000    0.000    0.000
   30    0.000    0.125    0.125
   60    0.000    0.378    0.375
   90    0.000    0.501    0.500
  120    0.000    0.375    0.375
```

Senza $B$ le smentite sono zero, come per qualunque domanda ripetuta. Con $B$ compaiono anche se la sua risposta viene ignorata: nel programma finisce in una variabile che nessuno legge.

## Gli errori tipici {#errori}

::: errore Indeterminazione attribuita agli strumenti
Heisenberg illustrò la sua idea con un microscopio che urta l'elettrone. L'immagine è utile, e nasconde l'essenziale: anche misurando le due grandezze su copie diverse, senza che nessuna disturbi l'altra, le due deviazioni rispettano il limite. È lo stato a mancare di due valori precisi.
:::

::: errore Indeterminazione estesa a ogni grandezza
Una grandezza sola può essere nota con precisione assoluta: basta prepararne un autostato. E grandezze compatibili, come l'energia di un atomo e una componente del suo momento, si conoscono insieme.
:::

::: errore Confusione fra compatibilità e indipendenza
Due domande compatibili possono dare risposte legate. Su $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ le grandezze $Z\otimes I$ e $I\otimes Z$ commutano, e danno sempre lo stesso numero.
:::

## Esercizi {#esercizi}

::: esercizio Ripetizione dopo una misura a 45 gradi [base]
Gli assi di $A$ e $B$ formano $45°$ sulla sfera. Quanto spesso, nella fila $A$, $B$, $A$, la terza risposta smentisce la prima? E se fra le due $A$ ci sono due strumenti $B$ uguali?
>>> soluzione
**La quota.** $\tfrac12\sin^245°=\tfrac14$.
---
**Due $B$.** La seconda ripete la prima e lascia lo stato com'è: ancora $\tfrac14$.
:::

::: esercizio Calcolo di commutatori [base]
Quali coppie commutano: $Z$ e $3Z+7I$; $X$ e $Z$; $Z\otimes I$ e $I\otimes Z$; $Z\otimes I$ e $X\otimes I$; $X\otimes I$ e $X\otimes Z$?
>>> soluzione
**Commutano** la prima, perché hanno gli stessi autovettori; la terza, perché toccano qubit diversi; la quinta, perché sul primo qubit agiscono entrambe con $X$ e sul secondo una non fa nulla.
---
**Si disturbano** la seconda e la quarta, dove $X$ e $Z$ agiscono sullo stesso qubit.
:::

::: esercizio Indeterminazione per un corpo macroscopico [medio]
Una biglia di un grammo è localizzata entro un micrometro. Quale incertezza minima ha la sua velocità? Quanto tempo impiegherebbe, a quella velocità, a spostarsi di un atomo, $10^{-10}$ metri?
>>> soluzione
**La velocità.** $\Delta v\ge\tfrac\hbar{2m\,\Delta x}=\tfrac{1{,}05\cdot10^{-34}}{2\cdot10^{-3}\cdot10^{-6}}\approx 5{,}3\cdot10^{-26}\ \text{m/s}$.
---
**Il tempo.** $\tfrac{10^{-10}}{5{,}3\cdot10^{-26}}\approx 1{,}9\cdot10^{15}$ secondi: sessanta milioni di anni.
:::

::: esercizio Energia di confinamento di un elettrone [medio]
Un elettrone sta in una regione con $\Delta x=5\cdot10^{-11}$ metri. Stima $\Delta p$ e l'energia di movimento $\tfrac{(\Delta p)^2}{2m}$, con $m=9{,}1\cdot10^{-31}\ \text{kg}$, in elettronvolt. Che cosa accade all'energia dimezzando $\Delta x$?
>>> soluzione
**La quantità di moto.** $\Delta p\ge\tfrac{1{,}05\cdot10^{-34}}{10^{-10}}=1{,}05\cdot10^{-24}\ \text{kg m/s}$.
---
**L'energia.** $\tfrac{(1{,}05\cdot10^{-24})^2}{2\cdot9{,}1\cdot10^{-31}}\approx 6{,}1\cdot10^{-19}\ \text{J}$, circa $3{,}8$ elettronvolt per ogni direzione dello spazio: l'ordine di grandezza delle energie chimiche.
---
**Dimezzando** $\Delta x$, $\Delta p$ raddoppia e l'energia diventa quattro volte più grande.
:::

::: esercizio Autostati comuni a due grandezze [avanzato]
Trova i quattro stati di due qubit in cui sia $X\otimes X$ sia $Z\otimes Z$ hanno una risposta certa. Scrivi per ciascuno i due valori. Perché formano una base? Quanto è incerta $Z\otimes I$ in ognuno?
>>> soluzione
**$Z\otimes Z=+1$** richiede combinazioni di $\ket{00}$ e $\ket{11}$. $X\otimes X$ li scambia, quindi i suoi autovettori sono $\tfrac{\ket{00}\pm\ket{11}}{\sqrt2}$, con valori $\pm1$.
---
**$Z\otimes Z=-1$**: allo stesso modo $\tfrac{\ket{01}\pm\ket{10}}{\sqrt2}$, con $X\otimes X=\pm1$.
---
**La base.** Autovettori di una grandezza con valori diversi sono perpendicolari, e le quattro coppie di valori sono tutte diverse. Sono gli **stati di Bell**.
---
**Il singolo qubit.** In ognuno $Z\otimes I$ dà $+1$ e $-1$ alla pari: deviazione $1$. Tutta la certezza sta nelle domande sulla coppia.
:::

## Hai capito? {#domande}

::: domanda Rimozione del magnete intermedio
Nella fila verticale, orizzontale, verticale, si toglie la lastra che registra le risposte del magnete orizzontale, lasciando che i due rami si ricombinino perfettamente. Che cosa succede al terzo?
( ) Escono tutti in giù. | Nulla ha capovolto lo stato.
(x) Gli atomi tornano a uscire tutti in su. | Senza traccia nessuna misura è avvenuta, e lo stato si ricompone.
( ) Metà esce ancora in giù. | Servirebbe una traccia del ramo percorso.
:::

::: domanda Limiti alla preparazione di uno stato
È possibile preparare un elettrone con $\Delta x$ piccolo quanto si vuole?
( ) No, il principio di indeterminazione lo vieta. | Vieta solo che siano piccoli tutti e due.
( ) Sì, senza conseguenze. | La quantità di moto diventa molto incerta.
(x) Sì, pagando con una $\Delta p$ grande. | Il limite riguarda il prodotto.
:::

::: domanda Conseguenze di un commutatore nullo
Due grandezze commutano. Quale frase è vera?
(x) Esiste una base di stati in cui sono certe entrambe. | Gli autovettori comuni.
( ) Danno sempre lo stesso numero. | Possono avere valori del tutto diversi.
( ) Ogni stato le rende certe entrambe. | Vale solo per gli autovettori comuni.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una misura mette lo stato sul proprio asse, e cancella le risposte di domande con assi diversi.
- Nella fila $A$, $B$, $A$ la terza risposta smentisce la prima con probabilità $\tfrac12\sin^2\theta$.
- Due grandezze si conoscono insieme quando $AB=BA$.
- Altrimenti le deviazioni hanno un prodotto minimo: $\Delta x\,\Delta p\ge\tfrac\hbar2$.
- Il limite riguarda ciò che uno stato può possedere, prima ancora di qualunque disturbo.
:::

**Prima di questa lezione**: [Matrici associate alle grandezze](unit:osservabili-e-autovalori-2); [Misura lungo un asse](unit:qubit-3).

**Dopo questa lezione**: [Evoluzione temporale e oscillazioni di Rabi](unit:osservabili-e-autovalori-4); [Stati separabili e stati intrecciati](unit:sistemi-composti-ed-entanglement-2).

**Per approfondire**: J. J. Sakurai, *Meccanica quantistica moderna*, sezioni 1.4 e 1.6; R. Feynman, *La fisica di Feynman*, volume III, capitoli 2 e 5; M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, sezione 2.2.
