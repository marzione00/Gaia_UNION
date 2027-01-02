---
unit: trasformata-di-fourier-quantistica-4
titolo: Periodi, traslazioni, addizione
sottotitolo: Che cosa si riesce a fare con le fasi, e che cosa resta illeggibile
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Addizione tramite fasi
Per sommare due numeri si parte dalle unità e si portano avanti i riporti. Un addizionatore quantistico fatto così ha bisogno di qubit in più per tenerli, e di disfare tutto alla fine. Si può aggiungere $6$ a un registro senza scrivere nessun riporto, e senza un solo qubit di servizio?
:::

Si può, passando dalle frequenze. Nella trasformata il numero $x$ è scritto nelle lancette, e aggiungere $6$ vuol dire girare ogni lancetta di un angolo già noto. I riporti ci sono ancora: li fanno gli angoli, quando superano un giro intero.

È uno dei tre usi della trasformata che questa lezione raccoglie. Gli altri due sono trovare uno spostamento e trovare un periodo, anche quando il registro ha una lunghezza che al periodo non si adatta.

## L'idea in parole {#idea}

::: idea La lingua giusta
Certe operazioni sono faticose in una lingua e banali in un'altra. Moltiplicare con i numeri romani è un'impresa; con i logaritmi diventa una somma. La trasformata di Fourier è un traduttore: in posizioni uno spostamento muove tutto, in frequenze gira soltanto le lancette, ognuna per conto proprio.
:::

Si traduce, si fa l'operazione facile, si traduce indietro. Molti algoritmi quantistici hanno questa forma, e spesso la prima traduzione si cancella con l'ultima di un passo precedente.

L'analogia ha due limiti.

- Un testo tradotto si può leggere. Nella lingua delle frequenze il numero è scritto in fasi, che nessuna misura diretta mostra.
- Il traduttore costa. Per una sola somma la trasformata chiede più porte di un addizionatore comune; conviene quando le somme sono tante, o quando i qubit sono pochi.

## L'esperimento guidato {#esperimento}

Nel laboratorio la prima riga mostra le lancette di $x$, la seconda di quanto si gira ognuna per aggiungere $b$, la terza il risultato. I qubit vanno dal $3$ al $0$, da sinistra a destra.

::: previsione Aritmetica modulo la dimensione
Con quattro qubit $x=12$, e aggiungi $b=7$. Che numero segnano le lancette alla fine?
( ) $19$.
(x) $3$.
( ) $15$, il massimo possibile.
( ) Nessuno: le lancette vanno fuori scala.
>>> esito
$12+7=19$, e il registro conta fino a $15$ e ricomincia: resta $19-16=3$. Le lancette fanno lo stesso da sole, perché un giro intero in più le lascia dove sono.
:::

::: laboratorio trasformata
{"vista":"somma","qubit":4,"x":5,"b":6}
---
Quale lancetta si muove quando $b=8$? E quando $b=1$? Trova un $b$ che lasci fermo il qubit $3$. Poi scegli $b=16-x$: che cosa segnano tutte le lancette, e perché?
:::

Sottrarre $b$ vuol dire girare al contrario degli stessi angoli. Le quattro rotazioni si eseguono insieme: la somma dura un solo tempo, qualunque sia la lunghezza del registro.

## Il formalismo {#formalismo}

Lo [spostamento](unit:trasformata-di-fourier-quantistica-1) $S_b$ porta $\ket x$ in $\ket{x+b}$, con i numeri contati modulo $N$. La trasformata lo rende una fila di fasi:

$$\mathrm{QFT}\,S_b\,\mathrm{QFT}^{-1}\ket y=e^{2\pi i\,by/N}\ket y.$$

La fase $\tfrac{by}N$ si divide fra i bit di $y$, come nella forma a prodotto, e diventa una porta $P$ per ogni qubit.

::: lettura Aggiungere sei
{"w":448,"h":148,"items":[{"t":"circle","p":[62,70,40],"c":"body"},{"t":"poly","pts":[[102.0,70.0],[101.5,76.3],[100.0,82.4],[97.6,88.2],[94.4,93.5],[90.3,98.3],[85.5,102.4],[80.2,105.6],[74.4,108.0],[68.3,109.5],[62.0,110.0],[55.7,109.5],[49.6,108.0],[43.8,105.6],[38.5,102.4],[33.7,98.3],[29.6,93.5],[26.4,88.2],[24.0,82.4],[22.5,76.3],[22.0,70.0],[22.5,63.7],[24.0,57.6],[26.4,51.8],[29.6,46.5],[33.7,41.7],[38.5,37.6],[43.8,34.4],[49.6,32.0],[55.7,30.5],[62.0,30.0],[68.3,30.5],[74.4,32.0],[80.2,34.4],[85.5,37.6],[90.3,41.7],[94.4,46.5],[97.6,51.8],[100.0,57.6],[101.5,63.7],[102.0,70.0]],"c":"muted","w":1.3},{"t":"line","p":[62,70,28.4,70.0],"c":"force2","w":2.6,"parte":"x"},{"t":"circle","p":[28.4,70.0,4.444444444444445],"c":"force2","parte":"x"},{"t":"line","p":[62,70,28.4,70.0],"c":"force","w":3.4,"parte":"s"},{"t":"circle","p":[28.4,70.0,4.6],"c":"force","parte":"s"},{"t":"text","p":[62,20],"s":"qubit 3","size":14,"c":"muted"},{"t":"text","p":[62,134],"s":"+0","size":15.5,"c":"accent","parte":"b"},{"t":"circle","p":[170,70,40],"c":"body"},{"t":"poly","pts":[[210.0,70.0],[209.5,76.3],[208.0,82.4],[205.6,88.2],[202.4,93.5],[198.3,98.3],[193.5,102.4],[188.2,105.6],[182.4,108.0],[176.3,109.5],[170.0,110.0],[163.7,109.5],[157.6,108.0],[151.8,105.6],[146.5,102.4],[141.7,98.3],[137.6,93.5],[134.4,88.2],[132.0,82.4],[130.5,76.3],[130.0,70.0],[130.5,63.7],[132.0,57.6],[134.4,51.8],[137.6,46.5],[141.7,41.7],[146.5,37.6],[151.8,34.4],[157.6,32.0],[163.7,30.5],[170.0,30.0],[176.3,30.5],[182.4,32.0],[188.2,34.4],[193.5,37.6],[198.3,41.7],[202.4,46.5],[205.6,51.8],[208.0,57.6],[209.5,63.7],[210.0,70.0]],"c":"muted","w":1.3},{"t":"line","p":[170,70,170.0,36.4],"c":"force2","w":2.6,"parte":"x"},{"t":"circle","p":[170.0,36.4,4.444444444444445],"c":"force2","parte":"x"},{"t":"line","p":[170,70,170.0,103.6],"c":"force","w":3.4,"parte":"s"},{"t":"circle","p":[170.0,103.6,4.6],"c":"force","parte":"s"},{"t":"poly","pts":[[170.0,50.0],[166.9,50.2],[163.8,51.0],[160.9,52.2],[158.2,53.8],[155.9,55.9],[153.8,58.2],[152.2,60.9],[151.0,63.8],[150.2,66.9],[150.0,70.0],[150.2,73.1],[151.0,76.2],[152.2,79.1],[153.8,81.8],[155.9,84.1],[158.2,86.2],[160.9,87.8],[163.8,89.0],[166.9,89.8],[170.0,90.0]],"c":"accent","w":2,"parte":"b"},{"t":"text","p":[170,20],"s":"qubit 2","size":14,"c":"muted"},{"t":"text","p":[170,134],"s":"+1/2","size":15.5,"c":"accent","parte":"b"},{"t":"circle","p":[278,70,40],"c":"body"},{"t":"poly","pts":[[318.0,70.0],[317.5,76.3],[316.0,82.4],[313.6,88.2],[310.4,93.5],[306.3,98.3],[301.5,102.4],[296.2,105.6],[290.4,108.0],[284.3,109.5],[278.0,110.0],[271.7,109.5],[265.6,108.0],[259.8,105.6],[254.5,102.4],[249.7,98.3],[245.6,93.5],[242.4,88.2],[240.0,82.4],[238.5,76.3],[238.0,70.0],[238.5,63.7],[240.0,57.6],[242.4,51.8],[245.6,46.5],[249.7,41.7],[254.5,37.6],[259.8,34.4],[265.6,32.0],[271.7,30.5],[278.0,30.0],[284.3,30.5],[290.4,32.0],[296.2,34.4],[301.5,37.6],[306.3,41.7],[310.4,46.5],[313.6,51.8],[316.0,57.6],[317.5,63.7],[318.0,70.0]],"c":"muted","w":1.3},{"t":"line","p":[278,70,254.2,93.8],"c":"force2","w":2.6,"parte":"x"},{"t":"circle","p":[254.2,93.8,4.444444444444445],"c":"force2","parte":"x"},{"t":"line","p":[278,70,254.2,46.2],"c":"force","w":3.4,"parte":"s"},{"t":"circle","p":[254.2,46.2,4.6],"c":"force","parte":"s"},{"t":"poly","pts":[[263.9,84.1],[267.6,87.1],[271.8,89.0],[276.4,89.9],[281.1,89.8],[285.7,88.5],[289.8,86.2],[293.2,83.0],[295.8,79.1],[297.4,74.7],[298.0,70.0],[297.4,65.3],[295.8,60.9],[293.2,57.0],[289.8,53.8],[285.7,51.5],[281.1,50.2],[276.4,50.1],[271.8,51.0],[267.6,52.9],[263.9,55.9]],"c":"accent","w":2,"parte":"b"},{"t":"text","p":[278,20],"s":"qubit 1","size":14,"c":"muted"},{"t":"text","p":[278,134],"s":"+3/4","size":15.5,"c":"accent","parte":"b"},{"t":"circle","p":[386,70,40],"c":"body"},{"t":"poly","pts":[[426.0,70.0],[425.5,76.3],[424.0,82.4],[421.6,88.2],[418.4,93.5],[414.3,98.3],[409.5,102.4],[404.2,105.6],[398.4,108.0],[392.3,109.5],[386.0,110.0],[379.7,109.5],[373.6,108.0],[367.8,105.6],[362.5,102.4],[357.7,98.3],[353.6,93.5],[350.4,88.2],[348.0,82.4],[346.5,76.3],[346.0,70.0],[346.5,63.7],[348.0,57.6],[350.4,51.8],[353.6,46.5],[357.7,41.7],[362.5,37.6],[367.8,34.4],[373.6,32.0],[379.7,30.5],[386.0,30.0],[392.3,30.5],[398.4,32.0],[404.2,34.4],[409.5,37.6],[414.3,41.7],[418.4,46.5],[421.6,51.8],[424.0,57.6],[425.5,63.7],[426.0,70.0]],"c":"muted","w":1.3},{"t":"line","p":[386,70,373.1,39.0],"c":"force2","w":2.6,"parte":"x"},{"t":"circle","p":[373.1,39.0,4.444444444444445],"c":"force2","parte":"x"},{"t":"line","p":[386,70,373.1,101.0],"c":"force","w":3.4,"parte":"s"},{"t":"circle","p":[373.1,101.0,4.6],"c":"force","parte":"s"},{"t":"poly","pts":[[378.3,51.5],[376.2,52.6],[374.2,53.8],[372.4,55.3],[370.8,57.0],[369.4,58.9],[368.2,60.9],[367.2,63.1],[366.6,65.3],[366.1,67.6],[366.0,70.0],[366.1,72.4],[366.6,74.7],[367.2,76.9],[368.2,79.1],[369.4,81.1],[370.8,83.0],[372.4,84.7],[374.2,86.2],[376.2,87.4],[378.3,88.5]],"c":"accent","w":2,"parte":"b"},{"t":"text","p":[386,20],"s":"qubit 0","size":14,"c":"muted"},{"t":"text","p":[386,134],"s":"+3/8","size":15.5,"c":"accent","parte":"b"}]}
---
$$\parte{x}{\mathrm{QFT}\ket x}\;\xrightarrow{\ \parte{b}{P\bigl(2\pi\tfrac{b\,2^k}{2^n}\bigr)}\ \text{sul qubit }k\ }\;\parte{s}{\mathrm{QFT}\ket{x+b}}$$

[x] $\mathrm{QFT}\ket x$ : le lancette di $5$: $\tfrac{5\cdot2^k}{16}$ di giro
[b] $P(2\pi\tfrac{b2^k}{2^n})$ : di quanto si gira: $0$, $\tfrac12$, $\tfrac34$, $\tfrac38$ per $b=6$
[s] $\mathrm{QFT}\ket{x+b}$ : le lancette di $11$
:::

::: legge Addizionatore di Draper
Per aggiungere un numero noto $b$ a un registro di $n$ qubit bastano la $\mathrm{QFT}$, $n$ porte $P$ e la $\mathrm{QFT}$ inversa, senza qubit di servizio. Se $b$ è in un secondo registro, le porte $P$ diventano controllate dai suoi qubit.
:::

**Trovare un periodo quando non divide.** Un ritmo di passo $r$ in un registro di $N$ posti dà picchi vicini a $k\tfrac Nr$. Se $\tfrac Nr$ è frazionario, il posto intero più vicino esce con probabilità almeno $\tfrac4{\pi^2}\cdot\tfrac1r$, circa $\tfrac{0{,}405}r$. Sommando sugli $r$ picchi, più di quattro letture su dieci sono le migliori possibili. La lettura $y$ dà una frazione $\tfrac yN$ che dista da $\tfrac kr$ al più $\tfrac1{2N}$. Per riconoscere $\tfrac kr$ fra tutte le frazioni vicine serve un registro lungo il doppio delle cifre di $r$: con $N\ge r^2$ la frazione è una sola.

**Trovare uno spostamento.** Due scatole $f$ e $g$ hanno gli stessi valori spostati: $g(x)=f(x+s)$. Per certe funzioni $f$, piatte in frequenza, lo spostamento compare come fase su tutte le frequenze insieme, e una sola domanda a $g$ lo rivela. È il meccanismo di Bernstein e Vazirani con i numeri interi al posto delle stringhe di bit.

::: legge Limiti della lettura
Una lettura dopo la trasformata dà una frequenza $y$ con probabilità $|\hat a_y|^2$. Le ampiezze $\hat a_y$, le loro fasi e l'elenco completo delle frequenze restano nello stato. Per stimare una sola probabilità con errore $\varepsilon$ servono circa $\tfrac1{\varepsilon^2}$ preparazioni.
:::

::: approfondimento Sottogruppi nascosti
Simon cerca un periodo fra stringhe di bit, Shor fra numeri interi, e in entrambi i casi l'ordine in cui si sommano due spostamenti è indifferente. Lo stesso problema si può porre per le permutazioni, dove l'ordine conta. Una soluzione veloce direbbe se due reti sono la stessa disegnata in modo diverso. Decenni di tentativi non l'hanno trovata, e la trasformata di Fourier da sola, in quel caso, si è dimostrata insufficiente. Il confine fra periodi facili e difficili è uno dei temi aperti della materia.
:::

## Le dimostrazioni {#dimostrazione}

**La somma con le fasi.** Per la forma a prodotto $\mathrm{QFT}\ket x$ ha sul qubit $k$ la lancetta $\tfrac{x2^k}{2^n}$. La porta $P\bigl(2\pi\tfrac{b2^k}{2^n}\bigr)$ la porta a $\tfrac{(x+b)2^k}{2^n}$. Facendolo per ogni $k$ si ottiene, qubit per qubit, $\mathrm{QFT}\ket{x+b}$; i giri interi in più non cambiano nulla, e questo è il conteggio modulo $N$. $\square$

**L'altezza di un picco che cade fra due posti.** Le battute sono $m\approx\tfrac Nr$. Per il posto $y$ più vicino a $k\tfrac Nr$ la differenza è $\delta$, con $|\delta|\le\tfrac12$, e le lancette da sommare avanzano di $\tfrac{r\delta}N$ di giro ciascuna, cioè di $\tfrac\delta m$: in tutto si aprono a ventaglio per $\delta$ giri, mezzo giro al massimo. Una somma di $m$ lancette aperte a ventaglio di $\delta$ giri ha lunghezza $\dfrac{\sin\pi\delta}{\sin(\pi\delta/m)}\ge m\,\dfrac{\sin\pi\delta}{\pi\delta}\ge\dfrac{2m}\pi$. La probabilità è il quadrato, diviso $mN$: almeno $\tfrac{4m}{\pi^2N}\approx\tfrac4{\pi^2r}$. $\square$

**Una frazione sola.** Due frazioni diverse con denominatori al più $R$ distano almeno $\tfrac1{R^2}$, perché $\bigl|\tfrac ab-\tfrac cd\bigr|=\tfrac{|ad-bc|}{bd}\ge\tfrac1{bd}$. Se $N\ge R^2$, nell'intervallo lungo $\tfrac1N$ attorno a $\tfrac yN$ ce n'è al più una. $\square$

## Esempi svolti {#esempi}

::: esempio Somma di cinque e sei
Quattro qubit, $x=5$, $b=6$. Controlla la lancetta del qubit $1$ e quella del qubit $0$.

**Qubit 1.** Parte da $\tfrac{10}{16}=\tfrac58$, gira di $\tfrac{12}{16}=\tfrac34$: $\tfrac{11}8$, cioè $\tfrac38$. Per $x+b=11$ deve essere $\tfrac{22}{16}=1+\tfrac38$: giusto.

**Qubit 0.** $\tfrac5{16}+\tfrac6{16}=\tfrac{11}{16}$.

**La lettura.** Il riporto della somma in colonna è diventato il giro intero che si butta via.
:::

::: esempio Periodo non divisore della lunghezza
Un ritmo di passo $6$ in un registro di $64$ posti dà la lettura $53$. Qual è il passo, sapendo che è al più $8$?

**La frazione.** $\tfrac{53}{64}=0{,}828125$.

**I candidati.** Con denominatore al più $8$ le frazioni vicine sono $\tfrac45=0{,}8$, $\tfrac56\approx0{,}8333$, $\tfrac67\approx0{,}857$. Solo $\tfrac56$ dista meno di $\tfrac1{128}\approx0{,}0078$: la distanza è $0{,}0052$.

**La lettura.** Il passo è $6$. $64=8^2$ è proprio la lunghezza che garantisce un solo candidato.
:::

::: esempio Convenienza delle addizioni ripetute
Vuoi sommare venti numeri noti, uno dopo l'altro, a un registro di $32$ qubit. Quante porte, traducendo una volta sola?

**La traduzione.** $\tfrac{32\cdot33}2=528$ porte all'andata e $528$ al ritorno.

**Le somme.** $32$ rotazioni ciascuna: $640$. Gli angoli si possono sommare prima, su carta, e ne restano $32$ in tutto.

**La lettura.** Le porte sono poche, e sono rotazioni di angoli qualunque, che una macchina corretta dagli errori [paga care](unit:universalita-e-compilazione-3). Un addizionatore con i riporti usa porte Toffoli e qualche qubit in più, e lì spesso vince.
:::

```qsharp Sommare girando lancette
import Std.Math.*;
import Std.Convert.*;
import Std.Measurement.*;

/// La trasformata senza scambi: il qubit k finisce con la lancetta x/2^(k+1). q[0] è il bit meno significativo.
operation Fourier(q : Qubit[]) : Unit is Adj {
    for k in Length(q) - 1..-1..0 {
        H(q[k]);
        for d in 1..k { Controlled R1([q[k - d]], (PI() / IntAsDouble(1 <<< d), q[k])); }
    }
}

operation Aggiungi(b : Int, q : Qubit[]) : Unit {
    within { Fourier(q); }
    apply {
        for k in 0..Length(q) - 1 { R1(2.0 * PI() * IntAsDouble(b) / IntAsDouble(2 <<< k), q[k]); }
    }
}

operation Somma(x : Int, b : Int, n : Int) : Int {
    use q = Qubit[n];
    for k in 0..n - 1 { if (x >>> k) % 2 == 1 { X(q[k]); } }
    Aggiungi(b, q);
    mutable letto = 0;
    for k in 0..n - 1 { if MResetZ(q[k]) == One { set letto += 1 <<< k; } }
    return letto;
}

operation Main() : Unit {
    for (x, b) in [(5, 6), (12, 7), (9, -4)] {
        Message($"{x} + {b} in quattro qubit: {Somma(x, b, 4)}");
    }
    mutable giuste = 0;
    for x in 0..31 { for b in 0..31 { if Somma(x, b, 5) == (x + b) % 32 { set giuste += 1; } } }
    Message($"somme giuste su cinque qubit: {giuste} su 1024");
}
>>> uscita
5 + 6 in quattro qubit: 11
12 + 7 in quattro qubit: 3
9 + -4 in quattro qubit: 5
somme giuste su cinque qubit: 1024 su 1024
```

Il costrutto `within … apply` traduce, gira le lancette e ritraduce. Un numero negativo gira al contrario, e la sottrazione viene da sola.

## Gli errori tipici {#errori}

::: errore Trasformata inversa omessa
Dopo le rotazioni il risultato è nelle fasi. Misurando subito si ottengono bit a caso, ciascuno $0$ o $1$ alla pari. Serve la trasformata inversa.
:::

::: errore Registro troppo corto per il periodo
Con $N\approx r$ i picchi distano circa un posto e si confondono. Serve $N\ge r^2$, cioè il doppio dei bit: è la ragione per cui nell'algoritmo di Shor il registro di controllo è lungo il doppio del numero da scomporre.
:::

::: errore Trasformata intesa come compressione
Un registro di $30$ qubit ha un miliardo di ampiezze trasformate, e una lettura consegna $30$ bit. Per immagini e suoni serve l'elenco intero, e la trasformata veloce ordinaria resta lo strumento giusto.
:::

## Esercizi {#esercizi}

::: esercizio Incremento unitario [base]
Di quanto girano le quattro lancette per aggiungere $1$ su quattro qubit? E per togliere $1$?
>>> soluzione
**Aggiungere.** Il qubit $k$ gira di $\tfrac{2^k}{16}$: $\tfrac1{16},\tfrac18,\tfrac14,\tfrac12$ dal qubit $0$ al qubit $3$, cioè $\sqrt T$, $T$, $S$, $Z$.
---
**Togliere.** Gli stessi angoli al contrario. Per il qubit $3$ mezzo giro è uguale nei due versi.
:::

::: esercizio Raddoppio con una costante [base]
Su quattro qubit, quale $b$ bisogna aggiungere a $x=6$ per avere $12$? E a $x=11$ per avere $22$? Che cosa si legge nel secondo caso?
>>> soluzione
**I numeri.** $b=6$ e $b=11$.
---
**La lettura.** $22-16=6$. Serve un quinto qubit per non perdere il riporto finale.
:::

::: esercizio Periodo da una lettura in $256$ posti [medio]
Un registro di $256$ posti contiene un ritmo di passo al più $16$. Escono le letture $98$ e $118$. Quale passo spiega entrambe?
>>> soluzione
**La prima.** $\tfrac{98}{256}\approx0{,}3828$. Entro $\tfrac1{512}\approx0{,}002$ c'è $\tfrac5{13}\approx0{,}3846$.
---
**La seconda.** $\tfrac{118}{256}\approx0{,}4609$. Entro lo stesso margine c'è $\tfrac6{13}\approx0{,}4615$.
---
**Il passo.** $13$. Il registro ha $16^2$ posti, quindi ogni lettura vicina a un picco indica una frazione sola.
:::

::: esercizio Addizione controllata [medio]
Vuoi aggiungere $b$ soltanto se un qubit $c$ vale $1$. Quali porte vanno controllate, e quali possono restare libere?
>>> soluzione
**Le rotazioni.** Vanno controllate le $n$ porte $P$: se $c=0$ nessuna lancetta gira.
---
**Le trasformate.** Possono restare libere. Con $c=0$ la $\mathrm{QFT}$ e la sua inversa si annullano, e il registro torna com'era.
---
**Il risparmio.** $n$ porte controllate invece di circa $n^2$. È la mossa che rende praticabile l'aritmetica dentro l'algoritmo di Shor.
:::

::: esercizio Ricerca di una traslazione nascosta [avanzato]
Una scatola, con l'uscita in uno stato opportuno, applica $\ket x\to e^{2\pi i\,sx/N}\ket x$, dove $s$ è un intero nascosto. Trova $s$ con una sola domanda, e dimostra che la risposta è certa.
>>> soluzione
**La preparazione.** $H$ su tutti i qubit: $\tfrac1{\sqrt N}\sum_x\ket x$.
---
**La domanda.** Lo stato diventa $\tfrac1{\sqrt N}\sum_xe^{2\pi i\,sx/N}\ket x$, che è esattamente $\mathrm{QFT}\ket s$.
---
**La lettura.** La $\mathrm{QFT}$ inversa dà $\ket s$, con certezza. Con $N=2$ è l'algoritmo di Deutsch; con le $H$ al posto della $\mathrm{QFT}$ è quello di Bernstein e Vazirani. $\square$
:::

## Hai capito? {#domande}

::: domanda Trattamento implicito dei riporti
Nell'addizionatore con le fasi nessun qubit tiene i riporti. Dove finiscono?
( ) In un qubit di servizio nascosto nella trasformata. | La trasformata agisce soltanto sui qubit del registro.
( ) Si perdono: la somma è approssimata. | È esatta, modulo $N$.
(x) Nei giri interi delle lancette e nella trasformata inversa, che ricompone le cifre. | Un angolo oltre un giro ricomincia da capo.
:::

::: domanda Dimensione del registro e periodo massimo
Cerchi un periodo che può arrivare a mille. Quanti qubit dai al registro da trasformare?
( ) Mille, uno per ogni valore possibile. | Un registro di mille qubit ha $2^{1000}$ posti: molto più del necessario.
(x) Venti, perché servono circa $1000^2$ posti. | Così una lettura individua una sola frazione.
( ) Dieci, perché $2^{10}=1024$. | I picchi disterebbero circa un posto.
:::

::: domanda Spettro di un segnale assegnato
Un collega vuole usare la $\mathrm{QFT}$ per calcolare più in fretta lo spettro di una registrazione. Qual è l'obiezione principale?
( ) La $\mathrm{QFT}$ è meno precisa. | La precisione è la stessa; manca il modo di leggere il risultato.
(x) Caricare i campioni nello stato e leggere tutte le frequenze costa più della trasformata ordinaria. | Il circuito nel mezzo è veloce, l'ingresso e l'uscita no.
( ) La $\mathrm{QFT}$ lavora soltanto con numeri interi. | Lavora sulle ampiezze, che sono numeri qualunque.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- In frequenza uno spostamento è una fila di rotazioni, una per qubit.
- Così si somma un numero noto senza riporti e senza qubit di servizio.
- Un periodo al più $R$ si legge con un registro di almeno $R^2$ posti, anche se non lo divide.
- Lo spettro intero resta nello stato: si riceve una frequenza per lettura.
:::

**Prima di questa lezione**: [Realizzazione circuitale](unit:trasformata-di-fourier-quantistica-3); [Algoritmo di Bernstein-Vazirani](unit:deutsch-jozsa-e-bernstein-vazirani-3).

**Dopo questa lezione**: [Prova di Hadamard](unit:stima-di-fase-1).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezione 3.7; T. G. Draper, «Addition on a quantum computer», 2000; W. van Dam, S. Hallgren, L. Ip, «Quantum algorithms for some hidden shift problems», 2006.
