---
unit: sistemi-composti-ed-entanglement-3
titolo: Correlazioni a distanza e disuguaglianza di Bell
sottotitolo: Risposte d'accordo in ogni direzione, e nessun messaggio
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Correlazioni da istruzioni condivise
Una fabbrica spedisce una scatola ad Ada, a Trieste, e una a Bruno, a Palermo. Ada apre e trova un guanto destro: sa all'istante che quello di Bruno è sinistro. Nessun mistero, era deciso in fabbrica. Con una coppia di qubit intrecciati accade qualcosa che somiglia molto: se i due strumenti sono girati allo stesso modo, le risposte sono sempre uguali. Anche questa volta era tutto deciso in fabbrica?
:::

La differenza si nasconde nella parola «girati». Un guanto ha una proprietà sola, un qubit risponde a infinite domande. Finché Ada e Bruno fanno la stessa domanda i guanti bastano. Quando fanno domande **diverse**, l'accordo fra le risposte ha una forma precisa, e nessuna fabbrica di guanti la può copiare.

## L'idea in parole {#idea}

::: idea Due bussole senza nord
Immagina due bussole gemelle, in due città. Lasciate a se stesse non puntano da nessuna parte. Quando Ada chiede alla sua «nord o sud?», quella sceglie a caso. Se poi Bruno fa la stessa domanda, la sua dà la stessa risposta. Se Bruno chiede «est o ovest?», la risposta non ha niente a che vedere con quella di Ada. Per domande in mezzo, l'accordo è in mezzo.
:::

Ognuno dei due, da solo, vede una bussola impazzita. Il disegno appare quando si incontrano e mettono i quaderni uno accanto all'altro.

L'analogia ha due limiti.

- Due bussole gemelle fanno pensare a un filo invisibile fra le città. Nessun esperimento con le risposte di uno solo può rivelare che cosa fa l'altro: un eventuale filo resterebbe muto.
- Si può dire «prima Ada, poi Bruno», ma l'ordine è una comodità del racconto. Le probabilità sono le stesse nell'altro ordine, e per due misure abbastanza lontane non esiste nemmeno un «prima» uguale per tutti.

## L'esperimento guidato {#esperimento}

La coppia è $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$. Ogni strumento ha un quadrante: l'angolo è quello sulla sfera, nel piano che contiene gli assi $z$ e $x$.

::: previsione Accordo fra strumenti ruotati
Con gli strumenti paralleli le risposte sono uguali nel $100\%$ dei casi, con strumenti opposti nello $0\%$. Se fra i due ci sono $60°$?
( ) Il $66{,}7\%$: sessanta gradi sono un terzo della strada.
(x) $75\%$
( ) $50\%$
( ) $100\%$
>>> esito
Dopo la risposta di Ada il qubit di Bruno sta sull'asse di lei, e il suo strumento, girato di $60°$, è d'accordo con probabilità $\tfrac{1+\cos60°}2=75\%$. La prima risposta, quella proporzionale, è ciò che farebbero guanti molto ben costruiti.
:::

::: laboratorio coppie
{"vista":"lontani","alfa":0,"beta":60}
---
Gira lo strumento di Bruno: quali numeri cambiano, e quali restano fermi? Poi gira tutti e due della stessa quantità: che cosa succede all'accordo?
:::

Le quote di Ada e di Bruno, presi da soli, restano al $50\%$ qualunque cosa faccia l'altro. L'accordo dipende soltanto dalla differenza fra i due angoli.

## Il formalismo {#formalismo}

Contiamo $+1$ e $-1$ per le due risposte di ciascuno. La **correlazione** è la media del prodotto: quante volte sono uguali, meno quante volte sono diverse.

::: legge Correlazioni di una coppia di Bell
Per $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$, con strumenti girati di $\alpha$ e $\beta$ nel piano $z$, $x$,

$$E(\alpha,\beta)=\cos(\alpha-\beta),\qquad P(\text{uguali})=\frac{1+\cos(\alpha-\beta)}2.$$
:::

::: legge Teorema di non comunicazione
Le probabilità delle risposte di Bruno sono le stesse qualunque cosa faccia Ada: misurare in una direzione, in un'altra, applicare una porta, restare ferma. È il **teorema di non comunicazione**.
:::

La seconda legge vale per ogni stato, e mette d'accordo l'intreccio con la relatività: il legame c'è, e nessuno lo può usare come telefono.

**E se fosse deciso in fabbrica?** Proviamo a costruire guanti migliori. In ogni scatola mettiamo una freccia nascosta, la stessa nelle due, scelta a caso. Lo strumento risponde $+$ se la freccia sta dalla parte del suo asse, $-$ altrimenti. Con strumenti paralleli le risposte sono sempre uguali, e ognuno da solo vede una moneta: due regole su due. Ma a un angolo $\theta$

$$E_{\text{frecce}}=1-\frac{2\theta}{180°}.$$

::: lettura Due curve che si toccano tre volte
{"w":430,"h":196,"items":[{"t":"line","p":[56.0,104,413.2,104],"c":"muted","w":1.4},{"t":"line","p":[56.0,183.2,56.0,21.2],"c":"muted","w":1.4},{"t":"line","p":[141.5,100,141.5,108],"c":"muted","w":1.4},{"t":"text","p":[141.5,124],"s":"45°","size":13,"c":"muted"},{"t":"line","p":[227.0,100,227.0,108],"c":"muted","w":1.4},{"t":"text","p":[227.0,124],"s":"90°","size":13,"c":"muted"},{"t":"line","p":[312.5,100,312.5,108],"c":"muted","w":1.4},{"t":"text","p":[312.5,124],"s":"135°","size":13,"c":"muted"},{"t":"line","p":[398.0,100,398.0,108],"c":"muted","w":1.4},{"t":"text","p":[398.0,124],"s":"180°","size":13,"c":"muted"},{"t":"text","p":[44.0,37],"s":"1","size":14,"c":"muted"},{"t":"text","p":[42.0,181],"s":"−1","size":14,"c":"muted"},{"t":"line","p":[56.0,32,398.0,176],"c":"accent","w":2.8,"parte":"c"},{"t":"poly","pts":[[56.0,32.0],[61.7,32.1],[67.4,32.4],[73.1,32.9],[78.8,33.6],[84.5,34.5],[90.2,35.5],[95.9,36.8],[101.6,38.2],[107.3,39.8],[113.0,41.6],[118.7,43.6],[124.4,45.8],[130.1,48.0],[135.8,50.5],[141.5,53.1],[147.2,55.8],[152.9,58.7],[158.6,61.7],[164.3,64.8],[170.0,68.0],[175.7,71.3],[181.4,74.7],[187.1,78.2],[192.8,81.8],[198.5,85.4],[204.2,89.0],[209.9,92.7],[215.6,96.5],[221.3,100.2],[227.0,104.0],[232.7,107.8],[238.4,111.5],[244.1,115.3],[249.8,119.0],[255.5,122.6],[261.2,126.2],[266.9,129.8],[272.6,133.3],[278.3,136.7],[284.0,140.0],[289.7,143.2],[295.4,146.3],[301.1,149.3],[306.8,152.2],[312.5,154.9],[318.2,157.5],[323.9,160.0],[329.6,162.2],[335.3,164.4],[341.0,166.4],[346.7,168.2],[352.4,169.8],[358.1,171.2],[363.8,172.5],[369.5,173.5],[375.2,174.4],[380.9,175.1],[386.6,175.6],[392.3,175.9],[398.0,176.0]],"c":"force","w":3.2,"parte":"q"},{"t":"line","p":[141.5,68.0,141.5,53.1],"c":"force3","w":4,"parte":"d"},{"t":"text","p":[181.4,52.2],"s":"due qubit","size":15,"c":"force","a":"start","parte":"q"},{"t":"text","p":[242.2,160.2],"s":"frecce nascoste","size":15,"c":"accent","a":"end","parte":"c"}]}
---
$$\parte{q}{\cos\theta}\qquad\text{contro}\qquad\parte{c}{1-\frac{2\theta}{180°}}$$

[q] due qubit : quasi piatta all'inizio: piccoli angoli costano pochissimo accordo
[c] frecce nascoste : una retta: ogni grado costa uguale
[d] la differenza : a $45°$ vale $0{,}71-0{,}5$, ben visibile in un esperimento
:::

Si può inventare una fabbrica più astuta, con istruzioni più complicate? John Bell, nel $1964$, dimostrò che nessuna funziona. L'argomento sta in tre angoli, e lo facciamo adesso.

::: legge Disuguaglianza di Bell a tre angoli
Se le risposte a tre domande sono già scritte nelle scatole, uguali nelle due, allora

$$P(\text{diverse};\,0°,90°)\ \le\ P(\text{diverse};\,0°,45°)+P(\text{diverse};\,45°,90°).$$

Con i qubit il primo membro è $50\%$, il secondo $2\cdot14{,}64\%\approx29{,}3\%$.
:::

Metà contro meno di un terzo. Le risposte non possono essere tutte scritte in anticipo, a meno che una scatola sappia quale domanda viene fatta all'altra.

::: approfondimento Ipotesi del teorema di Bell
Bell usa due ipotesi ragionevoli. La prima: le risposte erano determinate prima della domanda. La seconda: ciò che fa Ada non influisce all'istante su ciò che accade da Bruno. Insieme danno la disuguaglianza, e la natura la viola. Almeno una delle due va lasciata cadere, e su quale i fisici hanno opinioni diverse. L'esperimento non sceglie al posto loro.
:::

## Le dimostrazioni {#dimostrazione}

**La correlazione.** Giriamo tutti e due i qubit dello stesso angolo nel piano reale. La tabella della coppia è $\tfrac1{\sqrt2}I$, e diventa $\tfrac1{\sqrt2}R\,I\,R^{\mathsf T}=\tfrac1{\sqrt2}I$: resta uguale. Quindi conta solo la differenza $\theta=\alpha-\beta$, e si può mettere Ada a $0°$. Se le esce $+$, Bruno ha $\ket0$, e il suo strumento a $\theta$ risponde $+$ con probabilità $\tfrac{1+\cos\theta}2$. Se le esce $-$, Bruno ha $\ket1$ e risponde $-$ con la stessa probabilità. $\square$

**Teorema di non comunicazione.** Sia $\ket\Psi=\sum_xa_x\ket{x}\ket{\phi_x}$ con $x$ la risposta di Ada in una base qualunque. La probabilità che Bruno risponda $k$ è $\sum_x|a_x|^2|\braket{b_k}{\phi_x}|^2$, cioè il quadrato della lunghezza di $(I\otimes\bra{b_k})\ket\Psi$. Quest'ultima espressione non contiene la base di Ada. $\square$

**Disuguaglianza di Bell a tre angoli.** Ogni coppia di scatole contiene tre risposte, per $0°$, $45°$ e $90°$. Se quelle per $0°$ e $90°$ sono diverse, quella per $45°$ è diversa da almeno una delle due. Quindi ogni coppia che conta a sinistra conta anche a destra. E poiché le due scatole hanno le stesse istruzioni, ogni quota si misura chiedendo un angolo ad Ada e l'altro a Bruno. $\square$

## Esempi svolti {#esempi}

::: esempio Numero di coppie per la verifica
A $60°$ i qubit sono d'accordo nel $75\%$ dei casi, le frecce nascoste nel $66{,}7\%$. Quante coppie servono perché la differenza superi tre errori tipici?

**L'errore.** Con $n$ coppie la frequenza oscilla di $\sqrt{\tfrac{0{,}75\cdot0{,}25}n}\approx\tfrac{0{,}433}{\sqrt n}$.

**La condizione.** $\tfrac{3\cdot0{,}433}{\sqrt n}<0{,}0833$ dà $n>243$.

**La lettura.** Poche centinaia di coppie, se la sorgente e i rivelatori sono buoni. Il difficile è averli buoni e lontani.
:::

::: esempio Impossibilità di segnalazione
Ada vuole mandare un bit a Bruno: per $0$ misura lungo $z$, per $1$ lungo $x$. Bruno misura sempre lungo $z$. Che cosa vede nei due casi?

**Ada lungo $z$.** Bruno ha $\ket0$ o $\ket1$, alla pari: $+$ metà delle volte.

**Ada lungo $x$.** Bruno ha $\ket+$ o $\ket-$, alla pari, e lungo $z$ ognuno dà $+$ metà delle volte.

**La lettura.** Due storie diverse, la stessa moneta. Se Bruno potesse copiare il suo qubit, mille copie distinguerebbero i due casi: il divieto di copiare e il divieto di telefonare si reggono a vicenda.
:::

::: esempio Violazione con intreccio parziale
Con $\sqrt{0{,}9}\,\ket{00}+\sqrt{0{,}1}\,\ket{11}$, quanto vale la correlazione se i due strumenti sono entrambi lungo $z$? E se sono entrambi lungo $x$?

**Lungo $z$.** Sempre uguali: $E=1$, e Ada da sola legge $+$ nel $90\%$ dei casi.

**Lungo $x$.** $X\otimes X$ scambia $\ket{00}$ e $\ket{11}$: $E=2\sqrt{0{,}9\cdot0{,}1}=0{,}6$, che è proprio il legame $C$.

**La lettura.** L'accordo in una sola direzione lo danno anche i guanti. L'intreccio si vede nell'accordo che resta cambiando direzione.
:::

```python Guanti contro qubit
from math import cos, pi
from random import Random

r = Random(9)

def guanti(teta):
    # la stessa freccia nascosta nelle due scatole
    freccia = r.uniform(0, 2 * pi)
    return (cos(freccia) > 0) == (cos(freccia - teta) > 0)

def qubit(teta):
    # dopo la risposta di Ada, Bruno è d'accordo con probabilità (1 + cos) / 2
    return r.random() < (1 + cos(teta)) / 2

print("gradi  guanti  qubit")
diverse = {}
for gradi in (0, 45, 60, 90, 180):
    n, t = 20000, gradi * pi / 180
    g, q = (sum(f(t) for _ in range(n)) / n for f in (guanti, qubit))
    diverse[gradi] = (1 - g, 1 - q)
    print(f"{gradi:5} {g:7.3f} {q:7.3f}")

for k, nome in enumerate(("guanti", "qubit")):
    a, b = diverse[90][k], 2 * diverse[45][k]
    print(f"{nome:7} {a:.3f} contro {b:.3f}")
>>> uscita
gradi  guanti  qubit
    0   1.000   1.000
   45   0.750   0.854
   60   0.669   0.747
   90   0.500   0.501
  180   0.000   0.000
guanti  0.500 contro 0.499
qubit   0.499 contro 0.293
```

Nelle ultime due righe c'è la disuguaglianza dei tre angoli: a sinistra le risposte diverse a $90°$, a destra il doppio di quelle a $45°$. I guanti stanno sul filo, i qubit la violano di molto.

## Gli errori tipici {#errori}

::: errore Correlazione interpretata come segnale
Si legge spesso che misurando un qubit l'altro «cambia all'istante». Cambia ciò che Ada può prevedere di Bruno. Le frequenze che Bruno osserva restano identiche, e per scoprire la correlazione i due devono scambiarsi i risultati con mezzi ordinari.
:::

::: errore Confronto limitato agli assi paralleli
Con strumenti paralleli guanti e qubit si comportano allo stesso modo, e sembra che non ci sia nulla da spiegare. Tutta la differenza sta agli angoli intermedi: Einstein, Podolsky e Rosen guardarono i casi estremi, Bell quelli in mezzo.
:::

::: errore Segno comune a tutti gli stati di Bell
Con $\tfrac{\ket{01}-\ket{10}}{\sqrt2}$ strumenti paralleli danno risposte sempre **opposte**, e $E=-\cos(\alpha-\beta)$. Molti libri usano quella coppia: prima di confrontare un segno si controlla lo stato.
:::

## Esercizi {#esercizi}

::: esercizio Angolo dalla frequenza degli accordi [base]
Su $400$ coppie Ada e Bruno hanno risposte uguali $342$ volte. Quanto vale la correlazione? Quale angolo c'è, circa, fra gli strumenti, se la coppia è quella della lezione?
>>> soluzione
**La correlazione.** $\tfrac{342-58}{400}=0{,}71$.
---
**L'angolo.** $\arccos0{,}71\approx 45°$.
:::

::: esercizio Invarianza per rotazioni comuni [base]
Ada è a $20°$ e Bruno a $110°$. Con quale probabilità le risposte sono uguali? E se entrambi aggiungono $35°$?
>>> soluzione
**La differenza** è $90°$: $\tfrac{1+0}2=50\%$.
---
**Dopo la rotazione** la differenza è la stessa, e anche la probabilità.
:::

::: esercizio Disuguaglianza con angoli di 60 gradi [medio]
Rifai la disuguaglianza con gli angoli $0°$, $60°$ e $120°$. Quanto valgono i due membri per i qubit? E per le frecce nascoste?
>>> soluzione
**I qubit.** Risposte diverse: $\tfrac{1-\cos60°}2=25\%$ e $\tfrac{1-\cos120°}2=75\%$. La disuguaglianza chiederebbe $75\%\le50\%$: violata.
---
**Le frecce.** $\tfrac{60}{180}=33{,}3\%$ e $\tfrac{120}{180}=66{,}7\%$: $66{,}7\%\le66{,}7\%$, rispettata al limite.
:::

::: esercizio Soglia di rumore per la violazione [medio]
Una sorgente emette la coppia giusta con probabilità $w$, e altrimenti due qubit che rispondono a caso. Quanto vale la correlazione? Per quale $w$ la disuguaglianza dei tre angoli, a $0°$, $60°$, $120°$, smette di essere violata?
>>> soluzione
**La correlazione.** Le coppie a caso hanno media zero: $E=w\cos\theta$.
---
**La disuguaglianza.** $\tfrac{1+w/2}2\le2\cdot\tfrac{1-w/2}2$, cioè $1+\tfrac w2\le2-w$, quindi $w\le\tfrac23$.
---
**Una cautela.** L'argomento dei tre angoli suppone risposte sempre uguali con strumenti paralleli, e con il rumore non lo sono più. Per questo gli esperimenti veri usano la versione con quattro angoli della prossima lezione.
:::

::: esercizio Dimostrazione dell'assenza di segnale [avanzato]
Ada applica al suo qubit una porta $U$ qualunque, e Bruno misura in una base $\ket{b_k}$. Partendo da una tabella $M$, scrivi le ampiezze dopo la porta e mostra che la probabilità di ogni risposta di Bruno resta uguale. Dove si usa che $U$ è unitaria?
>>> soluzione
**La tabella** diventa $UM$. La risposta $k$ di Bruno seleziona il vettore $M\bar b_k$, che diventa $UM\bar b_k$.
---
**La probabilità** è il quadrato della lunghezza di quel vettore, e $U$ conserva le lunghezze.
---
**L'unitarietà** serve proprio qui. Con una matrice qualunque, per esempio una che accorcia $\ket0$, Ada cambierebbe le frequenze di Bruno e potrebbe telefonargli. La linearità, l'unitarietà e l'assenza di messaggi sono pezzi dello stesso meccanismo.
:::

## Hai capito? {#domande}

::: domanda Statistiche locali e scelte lontane
A metà della serie Ada smette di misurare e va a casa. Come cambia il quaderno di Bruno?
(x) Resta come prima, e continua a riempirsi di $+$ e $-$ alla pari. | Le sue probabilità sono indipendenti da ciò che fa Ada.
( ) Le risposte diventano tutte uguali. | Nulla fissa il suo qubit su una risposta.
( ) Le risposte diventano più casuali. | Erano già casuali al massimo.
:::

::: domanda Insufficienza di due soli assi
Perché confrontare strumenti a $0°$ e $90°$ da soli non basta a escludere le istruzioni nascoste?
( ) Perché servono più di due qubit. | Bastano due qubit e un angolo intermedio.
( ) Perché a $90°$ i rivelatori sono meno precisi. | La precisione non dipende dall'angolo.
(x) Perché $100\%$, $50\%$ e $0\%$ si ottengono anche con frecce nascoste. | Le due curve coincidono a $0°$, $90°$ e $180°$.
:::

::: domanda Ordine temporale delle misure
Un astronauta in corsa vede Bruno misurare prima di Ada. Le probabilità delle risposte, secondo lui?
( ) Sono diverse, perché è Bruno a scegliere per primo. | Il conto è simmetrico nei due.
( ) Sono uguali solo con strumenti paralleli. | Valgono per ogni angolo.
(x) Sono le stesse. | La tabella delle quattro probabilità non contiene un ordine.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con una coppia di Bell le risposte sono uguali con probabilità $\tfrac{1+\cos\theta}2$, dove $\theta$ è l'angolo fra gli strumenti.
- Ciascuno, da solo, vede una moneta, qualunque cosa faccia l'altro: nessun messaggio.
- Istruzioni nascoste nelle scatole darebbero al massimo un accordo che cala in proporzione all'angolo.
- A $0°$, $45°$ e $90°$ i qubit violano la disuguaglianza dei tre angoli: $50\%$ contro $29{,}3\%$.
- Risposte già scritte e nessuna influenza a distanza: almeno una delle due idee è falsa.
:::

**Prima di questa lezione**: [Stati separabili e stati intrecciati](unit:sistemi-composti-ed-entanglement-2); [Eventi, regole, indipendenza](unit:probabilita-e-teorema-di-bayes-2).

**Dopo questa lezione**: [Disuguaglianza CHSH](unit:sistemi-composti-ed-entanglement-4).

**Per approfondire**: J. S. Bell, «On the Einstein Podolsky Rosen Paradox», 1964; N. D. Mermin, «Is the moon there when nobody looks? Reality and the quantum theory», 1985; J. S. Bell, *Dicibile e indicibile in meccanica quantistica*.
