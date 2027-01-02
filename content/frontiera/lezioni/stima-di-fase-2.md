---
unit: stima-di-fase-2
titolo: Algoritmo di stima di fase
sottotitolo: Ogni qubit di controllo ascolta una potenza della porta, e la trasformata inversa scrive il numero
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Cifre binarie di una fase
Con la [prova di Hadamard](unit:stima-di-fase-1) una cifra decimale in più costa cento volte più esecuzioni. Per dieci cifre binarie ne servirebbero decine di migliaia, ciascuna con una risposta incerta. Si può leggere la fase come si legge un numero, tutte le cifre insieme e una volta sola?
:::

Sì, se la fase ha un numero finito di cifre binarie, e quasi sempre anche se non lo ha. Servono un qubit di controllo per ogni cifra, le potenze $U,U^2,U^4,\dots$ e la trasformata di Fourier inversa. Il procedimento si chiama **stima di fase**, è di Alexei Kitaev, e sta dentro quasi tutti gli algoritmi quantistici con un grande vantaggio.

## L'idea in parole {#idea}

::: idea Una carta geografica a molte scale
Per trovare un indirizzo usi prima la carta della nazione, poi quella della città, poi quella del quartiere. La prima dice poco e senza equivoci. L'ultima è precisa, e senza le altre non sapresti di quale città parla. Insieme individuano un portone.
:::

Le potenze di $U$ sono le scale. $U$ da sola dà la lancetta $\varphi$, con tutte le cifre e poca risoluzione. $U^8$ dà la lancetta $8\varphi$, da cui le prime tre cifre sono sparite come giri interi, e quelle seguenti si vedono ingrandite otto volte.

L'analogia ha due limiti.

- Con le carte si parte dalla scala grande. Qui si comincia dall'altra parte: la lancetta più ingrandita contiene una cifra sola, l'ultima, e si legge con sicurezza.
- Una carta più dettagliata costa come l'altra. Una potenza più alta costa il doppio della precedente.

## L'esperimento guidato {#esperimento}

Nel laboratorio la fase ha quattro cifre binarie, lette dall'ultima alla prima. La lancetta grigia è quella grezza, dopo la potenza della porta; quella colorata è la stessa dopo aver tolto le cifre già note.

::: previsione Ordine di lettura delle cifre
Perché si comincia dalla cifra meno importante?
( ) Perché costa meno porte delle altre.
( ) Per abitudine: l'ordine è indifferente.
(x) Perché con la potenza più alta la lancetta contiene quella cifra sola, e sta a $0$ o a $\tfrac12$.
( ) Perché le altre cifre si ricavano da essa con un calcolo.
>>> esito
Con otto porte la fase $0{,}c_1c_2c_3c_4$ diventa $c_1c_2c_3{,}c_4$, e i giri interi spariscono: resta $0{,}c_4$, che vale $0$ o $\tfrac12$. Una $H$ e una lettura danno la risposta senza incertezza. La cifra successiva richiede di conoscere questa.
:::

::: laboratorio fase
{"vista":"cifre","cifre":4,"fase":0.6875,"passo":0,"seme":1}
---
Con $\varphi=0{,}6875$ ripeti le letture più volte: cambia qualcosa? Poi scegli $\varphi=0{,}7$, che in base due ha infinite cifre: le letture sono ancora sempre le stesse? Quale cifra sbaglia più spesso, e con quale conseguenza sulle altre?
:::

Quando la fase ha esattamente quattro cifre, tutte le lancette corrette stanno a $0$ o a $\tfrac12$ e ogni lettura è certa. In totale la porta ha agito $8+4+2+1=15$ volte.

## Il formalismo {#formalismo}

Prendiamo $t$ qubit di controllo, tutti in $\ket+$, e il bersaglio nello stato proprio $\ket u$. Il controllo $k$ comanda la potenza $U^{2^k}$, e la sua lancetta va a $2^k\varphi$:

$$\frac{\ket0+e^{2\pi i\,2^k\varphi}\ket1}{\sqrt2}.$$

Svolgendo il prodotto, il registro dei controlli è

$$\frac1{\sqrt{2^t}}\sum_{j=0}^{2^t-1}e^{2\pi i\,j\varphi}\ket j.$$

Se $\varphi=\tfrac x{2^t}$ con $x$ intero, questo è esattamente $\mathrm{QFT}\ket x$: sono le lancette della [forma a prodotto](unit:trasformata-di-fourier-quantistica-2). La trasformata inversa lo riporta in $\ket x$, e la lettura dà le cifre di $\varphi$.

::: legge Stima di fase
Con $t$ qubit di controllo, le potenze $U^{2^k}$ per $k=0,\dots,t-1$ e la $\mathrm{QFT}$ inversa, uno stato proprio di fase $\varphi=0{,}c_1c_2\dots c_t$ in base due dà la lettura $c_1c_2\dots c_t$ con certezza. La porta agisce $2^t-1$ volte, e il bersaglio resta $\ket u$.
:::

**Un controllo solo, usato molte volte.** Poiché la trasformata inversa viene subito prima della lettura, le sue porte controllate si possono sostituire con [decisioni ordinarie](unit:trasformata-di-fourier-quantistica-3). Il bersaglio non cambia mai, quindi i controlli possono entrare in scena uno alla volta: si legge una cifra, si azzera il qubit, si passa alla potenza successiva. È la forma **iterativa** della stima di fase.

::: lettura Quattro giri per undici sedicesimi
{"w":446,"h":210,"items":[{"t":"circle","p":[58,78,38],"c":"body"},{"t":"poly","pts":[[96.0,78.0],[95.5,83.9],[94.1,89.7],[91.9,95.3],[88.7,100.3],[84.9,104.9],[80.3,108.7],[75.3,111.9],[69.7,114.1],[63.9,115.5],[58.0,116.0],[52.1,115.5],[46.3,114.1],[40.7,111.9],[35.7,108.7],[31.1,104.9],[27.3,100.3],[24.1,95.3],[21.9,89.7],[20.5,83.9],[20.0,78.0],[20.5,72.1],[21.9,66.3],[24.1,60.7],[27.3,55.7],[31.1,51.1],[35.7,47.3],[40.7,44.1],[46.3,41.9],[52.1,40.5],[58.0,40.0],[63.9,40.5],[69.7,41.9],[75.3,44.1],[80.3,47.3],[84.9,51.1],[88.7,55.7],[91.9,60.7],[94.1,66.3],[95.5,72.1],[96.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[58,78,45.8,107.5],"c":"muted","w":2,"parte":"g"},{"t":"circle","p":[45.8,107.5,4.222222222222222],"c":"muted","parte":"g"},{"t":"line","p":[58,78,26.1,78.0],"c":"force","w":4,"parte":"c"},{"t":"circle","p":[26.1,78.0,4.8],"c":"force","parte":"c"},{"t":"text","p":[58,26],"s":"una porta","size":14,"c":"muted"},{"t":"text","p":[58,152],"s":"1","size":24,"c":"force","parte":"c"},{"t":"circle","p":[166,78,38],"c":"body"},{"t":"poly","pts":[[204.0,78.0],[203.5,83.9],[202.1,89.7],[199.9,95.3],[196.7,100.3],[192.9,104.9],[188.3,108.7],[183.3,111.9],[177.7,114.1],[171.9,115.5],[166.0,116.0],[160.1,115.5],[154.3,114.1],[148.7,111.9],[143.7,108.7],[139.1,104.9],[135.3,100.3],[132.1,95.3],[129.9,89.7],[128.5,83.9],[128.0,78.0],[128.5,72.1],[129.9,66.3],[132.1,60.7],[135.3,55.7],[139.1,51.1],[143.7,47.3],[148.7,44.1],[154.3,41.9],[160.1,40.5],[166.0,40.0],[171.9,40.5],[177.7,41.9],[183.3,44.1],[188.3,47.3],[192.9,51.1],[196.7,55.7],[199.9,60.7],[202.1,66.3],[203.5,72.1],[204.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[166,78,143.4,55.4],"c":"muted","w":2,"parte":"g"},{"t":"circle","p":[143.4,55.4,4.222222222222222],"c":"muted","parte":"g"},{"t":"line","p":[166,78,197.9,78.0],"c":"force2","w":4,"parte":"c"},{"t":"circle","p":[197.9,78.0,4.8],"c":"force2","parte":"c"},{"t":"text","p":[166,26],"s":"2 porte","size":14,"c":"muted"},{"t":"text","p":[166,152],"s":"0","size":24,"c":"force2","parte":"c"},{"t":"circle","p":[274,78,38],"c":"body"},{"t":"poly","pts":[[312.0,78.0],[311.5,83.9],[310.1,89.7],[307.9,95.3],[304.7,100.3],[300.9,104.9],[296.3,108.7],[291.3,111.9],[285.7,114.1],[279.9,115.5],[274.0,116.0],[268.1,115.5],[262.3,114.1],[256.7,111.9],[251.7,108.7],[247.1,104.9],[243.3,100.3],[240.1,95.3],[237.9,89.7],[236.5,83.9],[236.0,78.0],[236.5,72.1],[237.9,66.3],[240.1,60.7],[243.3,55.7],[247.1,51.1],[251.7,47.3],[256.7,44.1],[262.3,41.9],[268.1,40.5],[274.0,40.0],[279.9,40.5],[285.7,41.9],[291.3,44.1],[296.3,47.3],[300.9,51.1],[304.7,55.7],[307.9,60.7],[310.1,66.3],[311.5,72.1],[312.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[274,78,274.0,109.9],"c":"muted","w":2,"parte":"g"},{"t":"circle","p":[274.0,109.9,4.222222222222222],"c":"muted","parte":"g"},{"t":"line","p":[274,78,242.1,78.0],"c":"force","w":4,"parte":"c"},{"t":"circle","p":[242.1,78.0,4.8],"c":"force","parte":"c"},{"t":"text","p":[274,26],"s":"4 porte","size":14,"c":"muted"},{"t":"text","p":[274,152],"s":"1","size":24,"c":"force","parte":"c"},{"t":"circle","p":[382,78,38],"c":"body"},{"t":"poly","pts":[[420.0,78.0],[419.5,83.9],[418.1,89.7],[415.9,95.3],[412.7,100.3],[408.9,104.9],[404.3,108.7],[399.3,111.9],[393.7,114.1],[387.9,115.5],[382.0,116.0],[376.1,115.5],[370.3,114.1],[364.7,111.9],[359.7,108.7],[355.1,104.9],[351.3,100.3],[348.1,95.3],[345.9,89.7],[344.5,83.9],[344.0,78.0],[344.5,72.1],[345.9,66.3],[348.1,60.7],[351.3,55.7],[355.1,51.1],[359.7,47.3],[364.7,44.1],[370.3,41.9],[376.1,40.5],[382.0,40.0],[387.9,40.5],[393.7,41.9],[399.3,44.1],[404.3,47.3],[408.9,51.1],[412.7,55.7],[415.9,60.7],[418.1,66.3],[419.5,72.1],[420.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[382,78,350.1,78.0],"c":"muted","w":2,"parte":"g"},{"t":"circle","p":[350.1,78.0,4.222222222222222],"c":"muted","parte":"g"},{"t":"line","p":[382,78,350.1,78.0],"c":"force","w":4,"parte":"c"},{"t":"circle","p":[350.1,78.0,4.8],"c":"force","parte":"c"},{"t":"text","p":[382,26],"s":"8 porte","size":14,"c":"muted"},{"t":"text","p":[382,152],"s":"1","size":24,"c":"force","parte":"c"},{"t":"text","p":[16,151],"s":"0,","size":24,"c":"ax"},{"t":"arrow","p":[392,178,48,178],"c":"accent","w":2.2,"parte":"o"},{"t":"text","p":[220,198],"s":"si legge da destra","size":14.5,"c":"accent","parte":"o"}]}
---
$$2^{j-1}\varphi\;\to\;\parte{g}{0{,}c_jc_{j+1}\dots c_t}\;\xrightarrow{\ \text{tolte le cifre note}\ }\;\parte{c}{0{,}c_j}\;\xrightarrow{\ H\ }\;\ket{c_j}$$

[g] $0{,}c_jc_{j+1}\dots$ : la lancetta grezza dopo $2^{j-1}$ porte
[c] $0{,}c_j$ : quella corretta: a $0$ se la cifra è $0$, a mezzo giro se è $1$
[o] $c_t,\dots,c_1$ : l'ordine: prima l'ultima cifra, con la potenza più alta
:::

**Il costo delle potenze.** Nella legge la porta agisce $2^t-1$ volte: ogni cifra in più raddoppia il lavoro. Per una porta qualunque è inevitabile. In alcuni casi, però, $U^{2^k}$ si ottiene **senza** ripetere $U$. Se $U$ moltiplica per $a$ modulo $N$, allora $U^{2^k}$ moltiplica per $a^{2^k}$, un numero che un calcolatore ordinario trova con $k$ elevamenti al quadrato. Il costo di ogni potenza è lo stesso, e il lavoro cresce come $t$ invece che come $2^t$. È la ragione per cui l'algoritmo di Shor è veloce.

::: approfondimento Limite di Heisenberg
Con $M$ usi della porta la fase si conosce con un errore di circa $\tfrac1M$. È il massimo possibile, perché due porte le cui fasi differiscono di $\delta$, usate $M$ volte in qualunque ordine, portano a stati che distano al più $2\pi M\delta$. È un caso della relazione fra tempo ed energia: per distinguere due energie vicine serve un tempo lungo. La prova di Hadamard ripetuta arriva a $\tfrac1{\sqrt M}$; la stima di fase raggiunge il limite.
:::

## Le dimostrazioni {#dimostrazione}

**Il registro dei controlli.** Scriviamo $j=\sum_kj_k2^k$. Nel ramo $\ket j$ agiscono le potenze con $j_k=1$, e in tutto $U^{\sum j_k2^k}=U^j$. Su $\ket u$ questo dà il fattore $e^{2\pi i\,j\varphi}$, che si raccoglie davanti a $\ket j\ket u$. Con $\varphi=\tfrac x{2^t}$ la somma è la definizione di $\mathrm{QFT}\ket x$, e l'inversa dà $\ket x$. $\square$

**Una cifra alla volta.** Sia $\varphi=0{,}c_1\dots c_t$. Moltiplicare per $2^{j-1}$ sposta la virgola di $j-1$ posti, e la parte intera è un numero di giri: resta $0{,}c_jc_{j+1}\dots c_t$. Le cifre $c_{j+1},\dots,c_t$ sono già state lette, e valgono $\tfrac{c_{j+1}}4+\tfrac{c_{j+2}}8+\cdots$: una sola rotazione le toglie. Resta $\tfrac{c_j}2$, e $H$ porta la lancetta a $0$ in $\ket0$, quella a mezzo giro in $\ket1$. $\square$

## Esempi svolti {#esempi}

::: esempio Lettura iterativa di $\tfrac{11}{16}$
$\varphi=\tfrac{11}{16}=0{,}1011_2$. Segui le quattro letture.

**Otto porte.** $8\varphi=5+\tfrac12$: lancetta a $\tfrac12$, cifra $1$.

**Quattro porte.** $4\varphi=2+\tfrac34$. Si toglie $\tfrac14$: resta $\tfrac12$, cifra $1$.

**Due porte.** $2\varphi=1+\tfrac38$. Si toglie $\tfrac14+\tfrac18=\tfrac38$: resta $0$, cifra $0$.

**Una porta.** $\varphi=\tfrac{11}{16}$. Si toglie $\tfrac04+\tfrac18+\tfrac1{16}=\tfrac3{16}$: resta $\tfrac12$, cifra $1$. Il numero è $0{,}1011_2$.
:::

::: esempio Discriminazione fra $S$ e $T$
Una scatola contiene $S$ oppure $T$. Quanti qubit di controllo servono per dire quale, con una sola esecuzione?

**Le fasi.** Sullo stato proprio $\ket1$: $\tfrac14=0{,}010_2$ e $\tfrac18=0{,}001_2$.

**I qubit.** Tre cifre bastano, con $7$ usi della porta: si legge $010$ oppure $001$.

**Con meno.** L'ultima cifra distingue già i due casi: con $U^4$ la $S$ dà un giro intero, la $T$ mezzo giro. Un solo controllo e quattro usi.
:::

::: esempio Numero di porte per dodici cifre
Vuoi dodici cifre binarie di una fase. Quante porte $U$ servono? Quante ne servirebbero con la prova di Hadamard ripetuta, per lo stesso errore?

**La stima.** $2^{12}-1=4095$.

**La prova.** Errore $\tfrac1{2^{12}}\approx0{,}00024$: $n=\bigl(\tfrac{4096}{2\pi}\bigr)^2\approx425\,000$ esecuzioni.

**La lettura.** Cento volte meno porte. In cambio il bersaglio deve restare intatto per tutte le $4095$, senza perdere la fase.
:::

```qsharp Un controllo solo, una cifra alla volta
import Std.Math.*;
import Std.Convert.*;
import Std.Measurement.*;

/// La porta da misurare: gira |1> di «fase» giri.
operation U(fase : Double, q : Qubit) : Unit is Ctl {
    R1(2.0 * PI() * fase, q);
}

operation LeggiCifre(fase : Double, t : Int) : Result[] {
    use (controllo, bersaglio) = (Qubit(), Qubit());
    X(bersaglio);                                   // lo stato proprio
    mutable cifre = [Zero, size = t];
    mutable nota = 0.0;
    for j in t - 1..-1..0 {
        H(controllo);
        for _ in 1..2^j { Controlled U([controllo], (fase, bersaglio)); }
        set nota /= 2.0;                             // le cifre già lette scalano di un posto
        R1(-2.0 * PI() * nota, controllo);
        H(controllo);
        let c = MResetZ(controllo);
        set cifre w/= j <- c;
        if c == One { set nota += 0.5; }
    }
    Reset(bersaglio);
    return cifre;
}

operation Main() : Unit {
    for x in [11, 6, 1] {
        let fase = IntAsDouble(x) / 16.0;
        Message($"fase {fase} -> {LeggiCifre(fase, 4)}");
    }
}
>>> uscita
fase 0.6875 -> [One, Zero, One, One]
fase 0.375 -> [Zero, One, One, Zero]
fase 0.0625 -> [Zero, Zero, Zero, One]
```

La variabile `nota` tiene il valore delle cifre già lette. A ogni giro si dimezza, perché quelle cifre scalano di un posto dopo la virgola.

## Gli errori tipici {#errori}

::: errore Potenze assegnate ai qubit sbagliati
Il controllo di peso $2^k$ deve comandare $U^{2^k}$. Con l'ordine rovesciato la trasformata inversa riceve le lancette scambiate, e la lettura non è nemmeno il numero a rovescio.
:::

::: errore Trasformata diretta al posto dell'inversa
Le potenze controllate hanno già prodotto $\mathrm{QFT}\ket x$. Serve l'inversa; con la diretta si legge $2^t-x$, che è la fase $1-\varphi$.
:::

::: errore Qubit contati senza le porte
Venti cifre chiedono venti controlli, o uno solo riusato, e un milione di applicazioni di $U$. Il registro è la parte economica.
:::

## Esercizi {#esercizi}

::: esercizio Fase da una lettura di cinque bit [base]
Con cinque controlli si legge $10100$. Quanto vale $\varphi$? Quante volte ha agito la porta?
>>> soluzione
**La fase.** $\tfrac{20}{32}=\tfrac58=0{,}625$.
---
**Le porte.** $2^5-1=31$. Le due ultime cifre sono zero: tre controlli bastavano.
:::

::: esercizio Stato dei controlli prima della trasformata [base]
Per $\varphi=\tfrac38$ e $t=3$ scrivi le tre lancette dei controlli. Quale stato è, prima della trasformata inversa?
>>> soluzione
**Le lancette.** Controllo $0$: $\tfrac38$. Controllo $1$: $\tfrac34$. Controllo $2$: $\tfrac{12}8$, cioè $\tfrac12$.
---
**Lo stato.** $\mathrm{QFT}\ket3$ su tre qubit: si leggerà $011$.
:::

::: esercizio Propagazione di una cifra errata [medio]
$\varphi=0{,}1011_2$, letta una cifra alla volta. Il primo giro sbaglia, e dà $0$ al posto di $1$. Che lancetta corretta vede il secondo giro? Con quale probabilità legge $1$?
>>> soluzione
**La lancetta.** La grezza è $\tfrac34$. Credendo la cifra nulla la si lascia com'è, e resta $\tfrac34$.
---
**La probabilità.** $P(0)=\tfrac12\bigl(1+\cos270°\bigr)=\tfrac12$. La seconda cifra diventa un tiro di moneta.
---
**La lettura.** Un errore iniziale si propaga. Nella pratica si ripete più volte il primo giro, e si prende la maggioranza.
:::

::: esercizio Costo delle potenze di una porta [medio]
Per $20$ cifre confronta il numero di porte in due casi: $U$ è un circuito da $1000$ porte senza scorciatoie; $U$ è una moltiplicazione modulo $N$, e ogni potenza $U^{2^k}$ costa $1000$ porte.
>>> soluzione
**Senza scorciatoie.** $(2^{20}-1)\cdot1000\approx1{,}05\cdot10^9$.
---
**Con le potenze pronte.** $20\cdot1000=20\,000$: cinquantamila volte meno.
---
**La lettura.** Il vantaggio enorme di Shor sta qui: sapere elevare al quadrato un numero prima di accendere la macchina quantistica.
:::

::: esercizio Limite inferiore al numero di applicazioni [avanzato]
Due porte $U$ e $V$ hanno su $\ket u$ fasi $\varphi$ e $\varphi+\delta$, e coincidono altrove. Dimostra che un circuito che le usa $M$ volte porta a stati distanti al più $2\pi M\delta$. Che cosa ne segue per chi vuole distinguerle?
>>> soluzione
**Un uso.** $U\ket\psi$ e $V\ket\psi$ differiscono nella sola parte lungo $\ket u$, moltiplicata per $e^{2\pi i\varphi}(1-e^{2\pi i\delta})$, che ha modulo al più $2\pi\delta$.
---
**Molti usi.** Si sostituisce una porta alla volta: ogni sostituzione sposta lo stato finale al più di $2\pi\delta$, perché le porte successive conservano le distanze. In tutto $2\pi M\delta$.
---
**La conseguenza.** Per distinguerle con buona probabilità la distanza deve essere dell'ordine di $1$, quindi $M$ almeno dell'ordine di $\tfrac1\delta$. $\square$
:::

## Hai capito? {#domande}

::: domanda Funzione della trasformata inversa
Prima della trasformata inversa la fase è già nel registro dei controlli. Perché la si applica?
( ) Per separare i controlli dal bersaglio. | Sono già separati, perché $\ket u$ è uno stato proprio.
( ) Per amplificare la fase. | La fase è già stata moltiplicata dalle potenze.
(x) Perché le lancette diventino cifre leggibili. | Porta $\mathrm{QFT}\ket x$ in $\ket x$.
:::

::: domanda Costo di un qubit di controllo in più
Aggiungi un qubit di controllo. Che cosa cambia nel numero di applicazioni di $U$, senza scorciatoie?
( ) Aumenta di una. | Il nuovo controllo comanda $2^t$ applicazioni.
(x) Raddoppia, circa. | Da $2^t-1$ a $2^{t+1}-1$.
( ) Resta uguale, e le esecuzioni raddoppiano. | L'esecuzione è una sola, e diventa più lunga.
:::

::: domanda Riuso di un solo qubit di controllo
Quando si può usare un solo qubit di controllo al posto di $t$?
(x) Quando la macchina può leggere un qubit a metà circuito e decidere la rotazione successiva. | Le cifre lette sostituiscono i controlli della trasformata.
( ) Quando $U$ si può elevare a potenza gratis. | È una questione diversa, che riguarda il costo delle porte.
( ) Soltanto quando la fase ha una cifra. | Funziona per qualunque numero di cifre.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il controllo $k$ comanda $U^{2^k}$, e la sua lancetta segna $2^k\varphi$.
- Se $\varphi=\tfrac x{2^t}$ il registro è $\mathrm{QFT}\ket x$: la trasformata inversa e una lettura danno $x$.
- Si può fare con un controllo solo, dall'ultima cifra alla prima.
- Senza scorciatoie servono $2^t-1$ porte; quando le potenze si calcolano prima, ne bastano $t$.
:::

**Prima di questa lezione**: [Prova di Hadamard](unit:stima-di-fase-1); [Realizzazione circuitale](unit:trasformata-di-fourier-quantistica-3).

**Dopo questa lezione**: [Precisione della stima](unit:stima-di-fase-3).

**Per approfondire**: A. Y. Kitaev, «Quantum measurements and the Abelian stabilizer problem», 1995; R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, «Quantum algorithms revisited», 1998; M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sezione 5.2.
