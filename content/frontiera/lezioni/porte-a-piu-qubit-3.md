---
unit: porte-a-piu-qubit-3
titolo: Calcolo reversibile e qubit di servizio
sottotitolo: La porta di Toffoli, e gli scarti da rimettere a zero
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Residui di calcolo e interferenza
Un circuito calcola il prodotto di due bit, lo appoggia su un qubit di servizio, lo usa e prosegue. Il risultato è giusto su tutte le configurazioni: l'hai provato su ognuna. Dentro un algoritmo quantistico, però, lo stesso circuito dà risposte a caso metà delle volte. Il qubit di servizio, che nessuno guarda più, è ancora lì con il suo valore. Può essere colpa sua?
:::

Sì. Un foglio di brutta dimenticato non disturba un calcolatore ordinario. In uno quantistico ricorda qualcosa degli ingressi, e chiunque ricordi una strada spegne l'interferenza, come un contatore vicino a una [fenditura](unit:doppia-fenditura-e-ampiezze-3). Il rimedio è elegante e costa il doppio: dopo aver usato lo scarto, si rifà il calcolo al contrario.

## L'idea in parole {#idea}

::: idea Le pentole prese in prestito
Cucini in casa d'altri. Prendi pentole e coltelli, prepari il piatto, e alla fine rimetti ogni cosa pulita al suo posto. In casa rimane una sola differenza: il piatto sulla tavola. Chi entra dopo non può capire dalle pentole che cosa hai cucinato.
:::

I qubit di servizio sono le pentole: arrivano a $\ket0$ e devono tornare a $\ket0$. Il risultato è il piatto, e sta su un qubit a parte. «Pulire» vuol dire disfare il calcolo, porta per porta, dall'ultima alla prima. L'operazione si chiama **annullamento** del calcolo.

L'analogia ha due limiti.

- Una pentola sporca si lava con l'acqua, cioè cancellando. Cancellare è proibito ai circuiti reversibili: bisogna ripercorrere la strada.
- In cucina la pentola sporca è un fastidio. Qui rovina il piatto già servito, anche se nessuno la guarda.

## L'esperimento guidato {#esperimento}

Nel laboratorio due qubit di ingresso, il $3$ e il $2$, partono in $\ket+$. Il qubit $1$ è lo scarto, e riceve un valore calcolato dagli ingressi. Quel valore passa come segno, con il [rinculo](unit:porte-a-piu-qubit-2), attraverso il qubit $0$. Alla fine i due ingressi si leggono dopo una $H$ ciascuno.

::: previsione Interferenza dopo la pulizia del residuo
Il valore calcolato è «i due bit sono diversi», cioè $x\oplus y$. Se lo scarto viene disfatto, che cosa si legge sugli ingressi?
( ) Le quattro coppie con la stessa probabilità.
( ) $00$ e $11$, metà e metà.
( ) $00$, sempre.
(x) $11$, sempre.
>>> esito
Il segno è $(-1)^{x\oplus y}=(-1)^x(-1)^y$: una $Z$ su ogni ingresso. Ognuno passa da $\ket+$ a $\ket-$, e dopo la $H$ si legge $1$. Con lo scarto dimenticato si legge invece $11$ o $00$, metà e metà: la risposta giusta esce ancora, e una volta su due esce quella sbagliata.
:::

::: laboratorio registro
{"vista":"scarto","funzione":"parita","disfa":false}
---
Accendi e spegni «disfa lo scarto» e confronta le quattro barre. Poi cambia funzione: con «i due bit sono entrambi 1» lo scarto è acceso solo un quarto delle volte. Il danno è più grande o più piccolo?
:::

Lo scarto fa danno in proporzione a ciò che ricorda. Uno scarto che vale sempre $0$ sarebbe innocuo. Uno che distingue perfettamente due casi cancella del tutto l'interferenza fra loro.

## Il formalismo {#formalismo}

**La porta che moltiplica.** La **Toffoli** ha due controlli e un bersaglio. Il bersaglio cambia quando entrambi i controlli sono a $1$:

$$\ket{a}\ket{b}\ket{y}\to\ket a\ket b\ket{y\oplus ab}.$$

Con il bersaglio a $0$ calcola AND. Con il bersaglio a $1$ calcola NAND, e da NAND si costruisce [ogni circuito classico](unit:logica-digitale-1). Quindi un circuito reversibile sa calcolare tutto ciò che calcola una macchina ordinaria, a patto di avere qubit di servizio.

::: definizione Forma standard di una funzione
Una funzione $f$ da $n$ bit a $m$ bit si realizza con una porta $U_f$ su due registri, ingresso e uscita:

$$U_f\ket x\ket y=\ket x\ket{y\oplus f(x)}.$$

Il risultato si **aggiunge** al registro di uscita. Applicando $U_f$ due volte si torna alla partenza, qualunque sia $f$, anche quando $f$ dà lo stesso valore a ingressi diversi.
:::

Un circuito che calcola $f$ passo per passo lascia dietro di sé dei valori intermedi, $g(x)$: $V\ket x\ket0\ket0=\ket x\ket{f(x)}\ket{g(x)}$. Per ottenere $U_f$ si usa uno schema in tre tempi.

::: lettura Calcola, copia, disfa
{"w":456,"h":212,"items":[{"t":"line","p":[46,44,392,44],"c":"muted","w":1.8},{"t":"text","p":[28,50],"s":"|x⟩","size":17,"c":"ax"},{"t":"line","p":[46,100,392,100],"c":"muted","w":1.8},{"t":"text","p":[28,106],"s":"|0⟩","size":17,"c":"ax"},{"t":"line","p":[46,156,392,156],"c":"muted","w":1.8},{"t":"text","p":[28,162],"s":"|y⟩","size":17,"c":"ax"},{"t":"rect","p":[82,22,60,100],"c":"body","r":6},{"t":"rect","p":[82,22,60,100],"c":"force","r":6,"vuoto":true,"parte":"v"},{"t":"text","p":[112,78],"s":"V","size":22,"c":"force","i":true,"parte":"v"},{"t":"rect","p":[294,22,60,100],"c":"body","r":6},{"t":"rect","p":[294,22,60,100],"c":"force2","r":6,"vuoto":true,"parte":"w"},{"t":"text","p":[324,78],"s":"V†","size":22,"c":"force2","i":true,"parte":"w"},{"t":"line","p":[218,100,218,167],"c":"accent","w":2.2,"parte":"c"},{"t":"circle","p":[218,100,5],"c":"accent","parte":"c"},{"t":"poly","pts":[[229.0,156.0],[228.8,158.1],[228.2,160.2],[227.1,162.1],[225.8,163.8],[224.1,165.1],[222.2,166.2],[220.1,166.8],[218.0,167.0],[215.9,166.8],[213.8,166.2],[211.9,165.1],[210.2,163.8],[208.9,162.1],[207.8,160.2],[207.2,158.1],[207.0,156.0],[207.2,153.9],[207.8,151.8],[208.9,149.9],[210.2,148.2],[211.9,146.9],[213.8,145.8],[215.9,145.2],[218.0,145.0],[220.1,145.2],[222.2,145.8],[224.1,146.9],[225.8,148.2],[227.1,149.9],[228.2,151.8],[228.8,153.9],[229.0,156.0]],"c":"accent","w":2.2,"parte":"c"},{"t":"line","p":[207,156,229,156],"c":"accent","w":2.2,"parte":"c"},{"t":"text","p":[176,90],"s":"f, g","size":15,"c":"force","i":true,"parte":"v"},{"t":"text","p":[266,90],"s":"f, g","size":15,"c":"force","i":true,"parte":"v"},{"t":"text","p":[414,50],"s":"|x⟩","size":17,"c":"ax"},{"t":"text","p":[414,106],"s":"|0⟩","size":17,"c":"force2","parte":"w"},{"t":"text","p":[425,162],"s":"|y⊕f⟩","size":16,"c":"accent","parte":"c"},{"t":"text","p":[112,200],"s":"calcola","size":14.5,"c":"force","parte":"v"},{"t":"text","p":[218,200],"s":"copia","size":14.5,"c":"accent","parte":"c"},{"t":"text","p":[324,200],"s":"disfa","size":14.5,"c":"force2","parte":"w"}]}
---
$$\begin{aligned}\ket x\ket0\ket y&\;\parte{v}{\to}\;\ket x\ket{f,g}\ket y\\&\;\parte{c}{\to}\;\ket x\ket{f,g}\ket{y\oplus f}\\&\;\parte{w}{\to}\;\ket x\ket0\ket{y\oplus f}\end{aligned}$$

[v] $V$ : il calcolo, che riempie i qubit di servizio con $f(x)$ e gli scarti $g(x)$
[c] copia : un CNOT per ogni bit di $f$, verso il registro di uscita
[w] $V^\dagger$ : le stesse porte al contrario: i qubit di servizio tornano a $\ket0$
:::

La copia è lecita, perché si copia un valore, $0$ oppure $1$, che è scritto in ogni termine della sovrapposizione. Il divieto riguarda gli stati sconosciuti; qui il CNOT intreccia l'uscita con l'ingresso, ed è proprio ciò che si vuole.

Il prezzo è il doppio delle porte, più le copie. In cambio ogni funzione calcolabile in $T$ passi diventa una porta quantistica con circa $2T$ passi, e l'algoritmo che la usa può dimenticarsi dei qubit di servizio.

::: approfondimento Principio di Landauer
L'idea è nata prima dei calcolatori quantistici. Nel $1961$ Rolf Landauer mostrò che cancellare un bit costa un'energia minima, $k_BT\ln2$: circa $3\cdot10^{-21}$ joule a temperatura ambiente. Nel $1973$ Charles Bennett dimostrò che ogni calcolo si può fare senza cancellare nulla, con lo schema calcola, copia, disfa. Il limite di Landauer è molto più basso di ciò che consuma un transistor di oggi, e la reversibilità restò una curiosità finché i calcolatori quantistici la resero obbligatoria.
:::

## Le dimostrazioni {#dimostrazione}

**Che cosa toglie uno scarto.** Un ingresso parte in $\ket+$, e il calcolo lascia lo scarto in uno stato $\ket{g_0}$ se il bit è $0$, $\ket{g_1}$ se è $1$. Lo stato è $\tfrac1{\sqrt2}\bigl(\ket0\ket{g_0}+\ket1\ket{g_1}\bigr)$. Dopo una $H$ sull'ingresso, la parte con l'ingresso a $\ket0$ è $\tfrac12\bigl(\ket{g_0}+\ket{g_1}\bigr)$, e la sua lunghezza al quadrato è

$$P(0)=\tfrac12\bigl(1+\operatorname{Re}\braket{g_0}{g_1}\bigr).$$

Se lo scarto è pulito, $\ket{g_0}=\ket{g_1}$ e $P(0)=1$: $H$ ha riportato $\ket+$ in $\ket0$. Se i due scarti sono perpendicolari, $P(0)=\tfrac12$, come se l'ingresso fosse stato misurato. $\square$

**Lo schema funziona.** Su una configurazione $\ket x$ le tre fasi danno $\ket x\ket0\ket{y\oplus f(x)}$, perché la copia lascia intatti i qubit di servizio e $V^\dagger$ li trova come $V$ li aveva lasciati. Per linearità, su una sovrapposizione $\sum_xc_x\ket x$ il risultato è $\sum_xc_x\ket x\ket{y\oplus f(x)}$, con il fattore $\ket0$ raccolto fuori dalla somma. I qubit di servizio non sono intrecciati con nulla. $\square$

## Esempi svolti {#esempi}

::: esempio Prodotto reversibile di tre bit
Aggiungi $abc$ a un qubit $y$, usando Toffoli e un qubit di servizio $s$ a $\ket0$.

**Calcola.** Toffoli da $a,b$ a $s$: $s=ab$.

**Usa.** Toffoli da $s,c$ a $y$: $y\oplus abc$.

**Disfa.** Toffoli da $a,b$ a $s$: $s=ab\oplus ab=0$.

**La lettura.** Tre Toffoli invece di due. Con $n$ fattori servono $2n-3$ Toffoli e $n-2$ qubit di servizio, tutti restituiti puliti.
:::

::: esempio Semisommatore reversibile
Calcola somma e riporto di $a$ e $b$, in modo reversibile, con un qubit $r$ a $\ket0$ per il riporto.

**Il riporto.** Vale $1$ solo se entrambi sono $1$: Toffoli da $a,b$ a $r$.

**La somma.** $a\oplus b$: un CNOT da $a$ a $b$, che scrive la somma al posto di $b$.

**L'ordine.** Prima la Toffoli, perché il CNOT cancella il vecchio $b$.

**La lettura.** Gli ingressi si ritrovano: $b$ è la somma più $a$. Una somma che sovrascrive uno degli addendi è reversibile, purché l'altro resti.
:::

::: esempio Perdita di contrasto dovuta al residuo
Nel laboratorio, con la funzione «entrambi 1» e lo scarto dimenticato, la coppia $00$ esce nel $62{,}5\%$ dei casi. Ritrova il numero.

**I due gruppi.** Lo scarto divide gli ingressi: a $0$ stanno $00,01,10$, con segno più; a $1$ sta $11$, con segno meno. I due gruppi non interferiscono.

**Le ampiezze di 00.** Dopo le due $H$ ogni ingresso porta a $00$ con ampiezza $\tfrac12\cdot\tfrac12=\tfrac14$: il primo gruppo dà $\tfrac34$, il secondo $-\tfrac14$.

**La probabilità.** $\tfrac9{16}+\tfrac1{16}=\tfrac{10}{16}=62{,}5\%$. Con lo scarto pulito le ampiezze si sommano prima: $\bigl(\tfrac34-\tfrac14\bigr)^2=25\%$.
:::

```python Un sommatore di due bit che restituisce il riporto pulito
def toffoli(m, a, b, t):
    m[t] ^= m[a] & m[b]

def cnot(m, c, t):
    m[t] ^= m[c]

def somma(m):
    toffoli(m, "a0", "b0", "r")   # il riporto della prima colonna
    cnot(m, "a0", "b0")           # b0 diventa la cifra bassa
    toffoli(m, "a1", "b1", "s2")
    cnot(m, "a1", "b1")
    toffoli(m, "r", "b1", "s2")   # s2 è la cifra alta
    cnot(m, "r", "b1")            # b1 diventa la cifra di mezzo
    cnot(m, "a0", "b0")           # qui si disfa il riporto: b0 torna quello di prima
    toffoli(m, "a0", "b0", "r")
    cnot(m, "a0", "b0")

sbagli = sporchi = 0
for a in range(4):
    for b in range(4):
        m = {"a0": a & 1, "a1": a >> 1, "b0": b & 1, "b1": b >> 1, "r": 0, "s2": 0}
        somma(m)
        sbagli += m["b0"] + 2 * m["b1"] + 4 * m["s2"] != a + b
        sporchi += m["r"]
print("somme provate: 16, sbagliate:", sbagli)
print("riporti lasciati sporchi:", sporchi)
>>> uscita
somme provate: 16, sbagliate: 0
riporti lasciati sporchi: 0
```

Quattro Toffoli e cinque CNOT. Le ultime tre porte servono soltanto a pulire: toglierle lascerebbe le sedici somme giuste, e un circuito inutilizzabile dentro un algoritmo quantistico.

## Gli errori tipici {#errori}

::: errore Collaudo limitato agli stati di base
Uno scarto sporco passa inosservato in ogni prova con ingressi $0$ e $1$. Una prova completa controlla anche che tutti i qubit di servizio siano tornati a $0$, per ogni ingresso.
:::

::: errore Azzeramento del residuo con una misura
La misura lascia lo scarto in uno stato noto, e nello stesso istante sceglie un gruppo di ingressi e cancella l'altro. Il danno è lo stesso di uno scarto dimenticato. L'unico modo di far dimenticare allo scarto ciò che sa è disfare il calcolo.
:::

::: errore Inversione eseguita prima della copia
$V^\dagger$ riporta a zero anche il risultato. Se manca la copia in mezzo, il circuito completo non fa nulla, con grande impiego di porte.
:::

## Esercizi {#esercizi}

::: esercizio Porte logiche dalla porta di Toffoli [base]
Hai Toffoli, $X$ e qubit a $\ket0$ o a $\ket1$. Come si ottengono NAND, OR e un CNOT?
>>> soluzione
**NAND.** Bersaglio a $1$: $1\oplus ab$.
---
**OR.** $a$ oppure $b$ è il contrario di «nessuno dei due»: $X$ su $a$ e su $b$, Toffoli con il bersaglio a $1$, poi di nuovo $X$ su $a$ e $b$ per rimetterli com'erano.
---
**CNOT.** Un controllo fisso a $1$: resta $y\oplus a$.
:::

::: esercizio Risorse per un prodotto di $n$ bit [base]
Quante Toffoli e quanti qubit di servizio servono per aggiungere a un qubit il prodotto di $6$ bit, restituendo tutto pulito? E senza pulire?
>>> soluzione
**Pulito.** $2\cdot6-3=9$ Toffoli e $4$ qubit di servizio.
---
**Senza pulire.** Quattro prodotti parziali e quello finale: $5$. La pulizia rifà i quattro parziali.
:::

::: esercizio Residuo con sovrapposizione parziale [medio]
Un calcolo lascia lo scarto in $\ket0$ se l'ingresso è $0$, e in $\cos20°\ket0+\sin20°\ket1$ se è $1$. L'ingresso parte in $\ket+$ e alla fine passa per una $H$. Con quale probabilità si legge $0$?
>>> soluzione
**Il ricoprimento.** $\braket{g_0}{g_1}=\cos20°\approx0{,}940$.
---
**La probabilità.** $\tfrac12(1+0{,}940)=97{,}0\%$. Lo scarto sa poco dell'ingresso, e il danno è piccolo.
:::

::: esercizio Funzione maggioranza di tre bit [medio]
Aggiungi a $y$ il valore che almeno due dei tre bit $a$, $b$, $c$ condividono, cioè la maggioranza. Usa la formula $ab\oplus bc\oplus ca$, e poi trova un modo con una sola Toffoli.
>>> soluzione
**Con la formula.** Tre Toffoli sullo stesso bersaglio $y$, una per prodotto. Nessun qubit di servizio, nulla da pulire.
---
**Con una sola.** La maggioranza è $a\oplus(a\oplus b)(a\oplus c)$: se $b$ e $c$ sono entrambi diversi da $a$ vince il loro valore, altrimenti vince $a$.
---
**Il circuito.** CNOT da $a$ a $b$ e da $a$ a $c$; Toffoli da $b,c$ a $y$; CNOT da $a$ a $y$; poi i primi due CNOT di nuovo, per pulire. Una Toffoli e cinque CNOT.
:::

::: esercizio Calcolo sul posto di una funzione biunivoca [avanzato]
Se $f$ è biunivoca si vorrebbe un circuito che porti $\ket x$ in $\ket{f(x)}$, senza tenere $x$. Hai i circuiti $U_f$ e $U_{f^{-1}}$, per $f$ e per la sua inversa, e un registro di servizio a $\ket0$. Come fai?
>>> soluzione
**Il primo passo.** $U_f$: $\ket x\ket0\to\ket x\ket{f(x)}$.
---
**Lo scambio.** Si scambiano i registri: $\ket{f(x)}\ket x$.
---
**La pulizia.** $U_{f^{-1}}$ aggiunge al secondo registro $f^{-1}(f(x))=x$: resta $x\oplus x=0$, e si ha $\ket{f(x)}\ket0$.
---
**L'osservazione.** Serve saper calcolare anche l'inversa. Per una funzione facile da calcolare e difficile da invertire, lo scarto $x$ non si riesce a togliere.
:::

## Hai capito? {#domande}

::: domanda Reversibilità della somma modulo due
Perché $U_f$ aggiunge $f(x)$ a $y$, invece di sostituire $y$ con $f(x)$?
(x) Perché sostituire cancella $y$, e una porta si deve poter disfare. | La somma si disfa ripetendola.
( ) Perché $f(x)$ potrebbe essere sbagliato. | Il valore è esatto in entrambi i casi.
( ) Perché la somma è più veloce. | La velocità è indifferente, perché la sostituzione è vietata.
:::

::: domanda Residuo indipendente dall'ingresso
Un calcolo lascia un qubit di servizio a $\ket1$, lo stesso per ogni ingresso. Che danno fa all'interferenza?
(x) Nessuno: basta una $X$ per rimetterlo a zero. | Lo scarto si raccoglie fuori dalla somma, come un fattore comune.
( ) La cancella, perché lo scarto è diverso da $\ket0$. | Conta se lo scarto distingue gli ingressi, e questo tace.
( ) La dimezza. | Il ricoprimento fra $\ket1$ e $\ket1$ è $1$: nessuna perdita.
:::

::: domanda Omissione del calcolo inverso
Che cosa si perde saltando l'ultimo tempo, $V^\dagger$, in un programma che misura subito tutti i qubit?
(x) Nulla. | Senza altre porte dopo il calcolo l'interferenza non serve più.
( ) L'ingresso $x$. | L'ingresso resta nel suo registro.
( ) Il risultato $f(x)$. | È già stato copiato nel registro di uscita.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La Toffoli aggiunge al bersaglio il prodotto dei due controlli, e con qubit di servizio calcola qualunque funzione.
- La forma standard è $\ket x\ket y\to\ket x\ket{y\oplus f(x)}$.
- Uno scarto che distingue gli ingressi spegne la loro interferenza, anche se nessuno lo legge.
- Calcola, copia, disfa: il doppio delle porte, e i qubit di servizio tornano a zero.
- Una prova completa controlla il risultato e la pulizia.
:::

**Prima di questa lezione**: [Rinculo di fase](unit:porte-a-piu-qubit-2); [Interferometro di Mach-Zehnder](unit:doppia-fenditura-e-ampiezze-3).

**Dopo questa lezione**: [Parallelismo quantistico](unit:porte-a-piu-qubit-4); [Traccia parziale e stati ridotti](unit:matrici-densita-e-canali-2), dove lo scarto diventa una matrice.

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezioni 2.1 e 2.3; C. H. Bennett, «Logical reversibility of computation», 1973; R. Landauer, «Irreversibility and heat generation in the computing process», 1961.
