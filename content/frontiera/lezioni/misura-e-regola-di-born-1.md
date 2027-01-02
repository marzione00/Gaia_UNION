---
unit: misura-e-regola-di-born-1
titolo: La porta di misura
sottotitolo: Misurare un qubit solo, e che cosa resta degli altri
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Lettura di un solo qubit del registro
Un registro di tre qubit è descritto da otto ampiezze, una per ogni configurazione da $000$ a $111$. Misurandoli tutti esce una configurazione, e lo stato è finito. Ma supponiamo di misurarne uno solo, quello di sinistra, e di ottenere $1$. Gli altri due non sono stati toccati. Con quali ampiezze si continua il calcolo?
:::

La domanda ricorre in ogni algoritmo quantistico: quasi tutti misurano qualche qubit a metà strada e usano gli altri dopo. La risposta sta in una regola sola, che David Mermin mette al centro del suo corso per informatici. Da quella regola seguono tutte le altre, compresa la misura di un registro intero.

## L'idea in parole {#idea}

::: idea Un mazzo diviso in due
Ogni configurazione è una carta, con sopra la sua freccia. Chiedere «quanto vale la cifra di sinistra?» divide il mazzo in due mucchi: le carte che cominciano con $0$ e quelle che cominciano con $1$. Il caso sceglie un mucchio, con probabilità pari alla somma dei quadrati delle frecce che contiene. L'altro mucchio si butta. Le carte rimaste conservano le loro frecce, allungate tutte dello stesso fattore finché i quadrati tornano a sommare $1$.
:::

La misura fa due cose insieme: dà un bit, e aggiorna la descrizione di tutto il registro. Le configurazioni in disaccordo con la risposta spariscono, quelle d'accordo restano nei **rapporti** che avevano, segni e fasi compresi.

L'analogia ha due limiti.

- In un mazzo mescolato la carta giusta c'è già, e guardare la svela. Qui prima della misura le frecce di tutte le carte potevano ancora sommarsi fra loro; dopo, quelle del mucchio buttato non possono più.
- Un mucchio di carte si può riprendere dal cestino. Lo stato di prima si può solo preparare da capo.

## L'esperimento guidato {#esperimento}

Il laboratorio parte da due qubit con probabilità $37{,}5\%$, $12{,}5\%$, $12{,}5\%$, $37{,}5\%$ per $00$, $01$, $10$, $11$. Il qubit $1$ è quello di sinistra, il qubit $0$ quello di destra.

::: previsione Probabilità condizionate fra due qubit
Da solo, il qubit $0$ darebbe $1$ metà delle volte. Si misura il qubit $1$ ed esce $1$. Con quale probabilità adesso il qubit $0$ dà $1$?
( ) $50\%$: nessuno lo ha toccato.
( ) $37{,}5\%$
(x) $75\%$
( ) $100\%$
>>> esito
Restano $10$ e $11$, con probabilità in rapporto $12{,}5:37{,}5$, cioè uno a tre. Riportate a somma $1$ fanno $25\%$ e $75\%$.
:::

::: laboratorio misura
{"vista":"porta","qubit":2,"porte":"H 1; CNOT 1 0; RY(pi/3) 0","quale":1}
---
Prima di premere «Misura» confronta le due colonne di destra. Poi misura il qubit $1$ due volte di fila: la seconda può smentire la prima? Prepara di nuovo lo stato e comincia dal qubit $0$: i due qubit hanno ruoli diversi?
:::

La seconda misura dello stesso qubit ripete sempre la prima. Dopo aver misurato entrambi rimane una configurazione sola, e da lì in poi il registro si comporta come una coppia di bit ordinari.

## Il formalismo {#formalismo}

Raccogliamo le configurazioni secondo la cifra del qubit da misurare. Se è quello di sinistra, lo stato di un registro si scrive in un modo solo, a meno di fasi, come

$$\ket\Psi=a_0\ket0\ket{\phi_0}+a_1\ket1\ket{\phi_1},$$

dove $\ket{\phi_0}$ e $\ket{\phi_1}$ sono stati degli altri qubit, di lunghezza $1$, e $|a_0|^2+|a_1|^2=1$.

::: legge Regola di Born per un qubit
La **porta di misura** su quel qubit dà $x$, uguale a $0$ o a $1$, con probabilità $|a_x|^2$. Il registro si trova allora nello stato $\ket x\ket{\phi_x}$.
:::

::: lettura Due mucchi, una sola strada
{"w":420,"h":226,"items":[{"t":"text","p":[20,87],"s":"00","size":15,"c":"ax"},{"t":"rect","p":[40,72,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[40,72,28.8,20],"c":"accent","r":3},{"t":"text","p":[20,117],"s":"01","size":15,"c":"ax"},{"t":"rect","p":[40,102,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[40,102,9.6,20],"c":"accent","r":3},{"t":"text","p":[20,147],"s":"10","size":15,"c":"ax"},{"t":"rect","p":[40,132,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[40,132,10.4,20],"c":"force","r":3},{"t":"text","p":[20,177],"s":"11","size":15,"c":"ax"},{"t":"rect","p":[40,162,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[40,162,31.2,20],"c":"force","r":3},{"t":"text","p":[80,52],"s":"prima","size":15,"c":"ax"},{"t":"arrow","p":[132,96,176,60],"c":"accent","w":2.6,"parte":"z"},{"t":"arrow","p":[132,156,176,182],"c":"force","w":2.6,"parte":"u"},{"t":"text","p":[208,37],"s":"00","size":15,"c":"ax"},{"t":"rect","p":[228,22,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[228,22,60.0,20],"c":"accent","r":3,"parte":"z"},{"t":"text","p":[208,67],"s":"01","size":15,"c":"ax"},{"t":"rect","p":[228,52,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[228,52,20.0,20],"c":"accent","r":3,"parte":"z"},{"t":"text","p":[208,173],"s":"10","size":15,"c":"ax"},{"t":"rect","p":[228,158,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[228,158,20.0,20],"c":"force","r":3,"parte":"u"},{"t":"text","p":[208,203],"s":"11","size":15,"c":"ax"},{"t":"rect","p":[228,188,80,20],"c":"muted","vuoto":true,"r":3},{"t":"rect","p":[228,188,60.0,20],"c":"force","r":3,"parte":"u"},{"t":"text","p":[322,50],"s":"esce 0","size":15,"c":"accent","a":"start","parte":"z"},{"t":"text","p":[322,186],"s":"esce 1","size":15,"c":"force","a":"start","parte":"u"}]}
---
$$\parte{z}{|a_0|^2}=|\alpha_{00}|^2+|\alpha_{01}|^2,\qquad \parte{u}{|a_1|^2}=|\alpha_{10}|^2+|\alpha_{11}|^2$$

Le barre sono probabilità. In ciascun mucchio il rapporto fra le due barre è quello di partenza.
[z] se esce $0$ : le configurazioni che cominciano con $0$, riportate a somma $1$
[u] se esce $1$ : quelle che cominciano con $1$
:::

In pratica si procede così: si cancellano le ampiezze in disaccordo con la risposta, e si dividono le altre per la radice della probabilità uscita.

**Tre conseguenze.**

- **Misurare tutto è misurare uno per volta.** Il prodotto delle probabilità dei singoli passi, per la configurazione $x$, è $|\alpha_x|^2$, in qualunque ordine si proceda.
- **La risposta è stabile.** Una seconda misura dello stesso qubit, subito dopo, ripete la prima.
- **Misurare serve a preparare.** Un qubit in uno stato ignoto diventa $\ket0$ così: lo si misura, e se esce $1$ si applica $X$. Ogni calcolo comincia in questo modo.

La porta di misura è diversa da tutte le altre porte di un circuito.

| | porte unitarie | porta di misura |
|---|---|---|
| il risultato è | certo | casuale |
| si può tornare indietro | sempre | mai |
| in uscita c'è | uno stato | un bit, e lo stato che gli corrisponde |
| agisce sulle ampiezze | in modo lineare | con quadrati e una divisione |

Se il qubit misurato è un altro, la regola è identica: si raccolgono le configurazioni secondo la sua cifra. Per $n$ qubit e la cifra $k$, che pesa $2^k$, i due mucchi sono gli indici $x$ con la $k$-esima cifra binaria uguale a $0$ o a $1$.

::: approfondimento Problema della misura
La regola dice che cosa aspettarsi, e gli esperimenti le danno ragione da un secolo. Su che cosa **sia** lo stato, invece, i fisici discutono ancora. Per alcuni è una descrizione della cosa, e la misura è un salto vero. Per altri, fra cui Mermin, riassume ciò che chi calcola può aspettarsi dalle prossime misure, e aggiornarla dopo una risposta è naturale. Per altri ancora tutti gli esiti accadono, ognuno in un ramo diverso. Le previsioni per i circuiti di queste stazioni sono le stesse per tutti.
:::

## Le dimostrazioni {#dimostrazione}

**La scrittura esiste.** Sia $\ket\Psi=\sum_{x,y}\alpha_{xy}\ket x\ket y$, con $x$ la cifra da misurare e $y$ le altre. Per $x=0,1$ il vettore $\ket{v_x}=\sum_y\alpha_{xy}\ket y$ ha lunghezza $a_x=\sqrt{\sum_y|\alpha_{xy}|^2}$. Se $a_x\ne0$ si pone $\ket{\phi_x}=\tfrac1{a_x}\ket{v_x}$. La somma $a_0^2+a_1^2$ è la somma di tutti i quadrati, cioè $1$. $\square$

**L'ordine è indifferente.** Misurando due qubit, la probabilità di ottenere $x$ dal primo è $a_x^2$. Nel nuovo stato la configurazione che ha $x$ e $y$ ha ampiezza $\tfrac{\alpha_{xy}}{a_x}$, quindi la seconda risposta è $y$ con probabilità $\tfrac{|\alpha_{xy}|^2}{a_x^2}$. Il prodotto è $|\alpha_{xy}|^2$, simmetrico nei due qubit. Lo stesso ragionamento, un qubit alla volta, vale per qualunque registro. $\square$

**Porte su qubit diversi dal misurato.** Se $U$ agisce solo sugli altri qubit, trasforma $\ket x\ket{\phi_x}$ in $\ket x\,U\ket{\phi_x}$ e lascia $a_x$ com'è. Applicare $U$ prima o dopo la misura dà le stesse probabilità e gli stessi stati. $\square$

## Esempi svolti {#esempi}

::: esempio Misura parziale di tre qubit
Tre qubit sono nello stato $\tfrac12\bigl(\ket{000}+\ket{011}+\ket{101}+\ket{110}\bigr)$. Si misura il qubit $2$, a sinistra, ed esce $1$. Che cosa resta? E che cosa si può dire del numero di cifre uguali a $1$?

**Il mucchio.** Restano $\ket{101}$ e $\ket{110}$, con ampiezza $\tfrac12$ ciascuna: probabilità $\tfrac14+\tfrac14=\tfrac12$.

**Il nuovo stato.** Dividendo per $\sqrt{\tfrac12}$ si ha $\ket1\,\tfrac{\ket{01}+\ket{10}}{\sqrt2}$.

**La lettura.** In tutte le carte iniziali il numero di $1$ è pari, e lo resta in quelle rimaste. Una misura non può creare una configurazione che prima aveva ampiezza zero.
:::

::: esempio Misura di uno stato separabile
Lo stato è $\tfrac{\sqrt3}{2\sqrt2}\bigl(\ket{00}+\ket{01}\bigr)+\tfrac1{2\sqrt2}\bigl(\ket{10}+\ket{11}\bigr)$. Che cosa accade al qubit $0$ quando si misura il qubit $1$?

**I mucchi.** Esce $0$ con probabilità $\tfrac38+\tfrac38=\tfrac34$, e $1$ con $\tfrac14$.

**Lo stato dell'altro.** In entrambi i casi è $\tfrac{\ket0+\ket1}{\sqrt2}$.

**La lettura.** I due stati $\ket{\phi_0}$ e $\ket{\phi_1}$ coincidono: il registro è un prodotto, e la risposta di un qubit non insegna nulla sull'altro. Quando invece sono diversi, i due qubit sono **intrecciati**, e se ne occupa la stazione [Stati di due qubit](unit:sistemi-composti-ed-entanglement-1).
:::

::: esempio Fase relativa dopo una misura parziale
Da $\tfrac12\bigl(\ket{00}+\ket{01}+\ket{10}-\ket{11}\bigr)$ si misura il qubit $1$. In quale stato è il qubit $0$ nei due casi? Si può scoprire il segno?

**I casi.** Con $0$ resta $\tfrac{\ket0+\ket1}{\sqrt2}=\ket+$; con $1$ resta $\tfrac{\ket0-\ket1}{\sqrt2}=\ket-$. Ognuno capita metà delle volte.

**Il segno.** Una porta $H$ sul qubit $0$ porta $\ket+$ in $\ket0$ e $\ket-$ in $\ket1$. Misurandolo si ottiene la stessa risposta del qubit $1$, ogni volta.

**La lettura.** Le quattro probabilità di partenza erano tutte $\tfrac14$. Il segno era invisibile, e la misura parziale lo ha lasciato intatto.
:::

```python Due ordini, le stesse frequenze
from math import sqrt
from random import Random

stato_iniziale = [sqrt(p) for p in (0.375, 0.125, 0.125, 0.375)]

def misura(stato, k, r):
    p1 = sum(a * a for x, a in enumerate(stato) if x >> k & 1)
    esito = int(r.random() < p1)
    p = p1 if esito else 1 - p1
    return esito, [a / sqrt(p) if x >> k & 1 == esito else 0 for x, a in enumerate(stato)]

r = Random(2)
for ordine in ((1, 0), (0, 1)):
    conta = [0] * 4
    for _ in range(20000):
        stato, x = stato_iniziale, 0
        for k in ordine:
            esito, stato = misura(stato, k, r)
            x |= esito << k
        conta[x] += 1
    print("prima il qubit", ordine[0], [round(c / 20000, 3) for c in conta])
>>> uscita
prima il qubit 1 [0.376, 0.123, 0.121, 0.38]
prima il qubit 0 [0.377, 0.126, 0.123, 0.374]
```

La funzione segue la regola alla lettera: somma i quadrati di un mucchio, tira a sorte, cancella e riscala. Nei due ordini le frequenze sono quelle di partenza, a meno del caso.

## Gli errori tipici {#errori}

::: errore Omissione della normalizzazione
Dopo la misura le ampiezze rimaste hanno quadrati che sommano alla probabilità dell'esito, meno di $1$. Usarle così dà probabilità troppo piccole alla misura successiva. Si divide per la **radice** della probabilità, perché a essere divise sono le ampiezze.
:::

::: errore Attribuzione di un valore preesistente
Se il valore ci fosse stato prima, una porta $H$ applicata al posto della misura vedrebbe $\ket0$ oppure $\ket1$, e darebbe sempre metà e metà. Invece da $\ket+$ dà $\ket0$ con certezza. La differenza si misura.
:::

::: errore Aggiornamento inteso come azione fisica a distanza
Quando esce $1$ e l'altro qubit passa dal $50\%$ al $75\%$, chi possiede solo l'altro qubit, senza conoscere la risposta, continua a vedere metà e metà. La media dei due mucchi, $50\%\cdot25\%+50\%\cdot75\%$, è di nuovo $50\%$.
:::

## Esercizi {#esercizi}

::: esercizio Collasso di una coppia correlata [base]
Lo stato è $0{,}6\ket{00}+0{,}8\ket{11}$. Con quale probabilità il qubit $1$ dà $1$? In quale stato lascia il registro? Quanto è incerto, a quel punto, il qubit $0$?
>>> soluzione
**La probabilità.** $0{,}8^2=0{,}64$.
---
**Lo stato.** Resta soltanto $\ket{11}$, che riscalato ha ampiezza $1$.
---
**L'altro.** Dà $1$ con certezza: prima della misura darebbe $1$ nel $64\%$ dei casi.
:::

::: esercizio Misura del qubit meno significativo [base]
Lo stato è $\tfrac12\ket{00}+\tfrac12\ket{01}+\tfrac1{\sqrt2}\ket{10}$. Si misura il qubit $0$. Quanto è probabile $0$? Quale stato resta in quel caso?
>>> soluzione
**Il mucchio.** Hanno la cifra di destra uguale a $0$ le configurazioni $00$ e $10$: $\tfrac14+\tfrac12=\tfrac34$.
---
**Lo stato.** Si divide per $\tfrac{\sqrt3}2$: $\tfrac1{\sqrt3}\ket{00}+\sqrt{\tfrac23}\,\ket{10}$. I quadrati sono $\tfrac13$ e $\tfrac23$.
:::

::: esercizio Inizializzazione con misura e correzione [medio]
Venti qubit sono in uno stato sconosciuto. Vuoi portarli tutti in $\ket0$. Descrivi il procedimento e conta le porte $X$ che servono in media se ogni misura dà $0$ o $1$ alla pari. Senza porte $X$, ripetendo da capo finché escono venti zeri, quante prove servirebbero in media?
>>> soluzione
**Il procedimento.** Si misurano tutti, e si applica $X$ a quelli che hanno dato $1$: in media dieci.
---
**Senza correzioni** la probabilità di venti zeri è $\tfrac1{2^{20}}$: circa un milione di prove.
:::

::: esercizio Configurazioni compatibili dopo ogni lettura [medio]
Un registro di $n$ qubit è nella sovrapposizione uniforme. Quante configurazioni restano dopo aver misurato $k$ qubit? Con quale ampiezza ciascuna? Con $n=10$, quante misure servono per scendere a non più di $8$ configurazioni?
>>> soluzione
**Le configurazioni.** Ogni misura tiene metà del mazzo: ne restano $2^{n-k}$.
---
**Le ampiezze.** Sono uguali, e i quadrati sommano $1$: ognuna vale $2^{-(n-k)/2}$.
---
**Il numero.** $2^{10-k}\le2^3$ dà $k\ge7$.
:::

::: esercizio Principio della misura differita [avanzato]
Un circuito misura il qubit $1$ e, se esce $1$, applica $X$ al qubit $0$. Un secondo circuito applica $C_{10}$, che rovescia il qubit $0$ quando il qubit $1$ vale $1$, e poi misura il qubit $1$. Dimostra, partendo da $a_0\ket0\ket{\phi_0}+a_1\ket1\ket{\phi_1}$, che probabilità e stati finali coincidono. Perché questo è utile a chi progetta circuiti?
>>> soluzione
**Il primo.** Con probabilità $|a_0|^2$ si ha $\ket0\ket{\phi_0}$; con $|a_1|^2$ si ha $\ket1\ket{\phi_1}$ e, dopo $X$, $\ket1X\ket{\phi_1}$.
---
**Il secondo.** $C_{10}$ produce $a_0\ket0\ket{\phi_0}+a_1\ket1X\ket{\phi_1}$. La misura del qubit $1$ dà gli stessi due casi con le stesse probabilità.
---
**L'utilità.** Una misura intermedia può essere rimandata alla fine, sostituendo la decisione con una porta controllata. Oppure, al contrario, una porta delicata fra due qubit si può sostituire con una misura e una correzione.
:::

## Hai capito? {#domande}

::: domanda Configurazioni di ampiezza nulla
Due qubit sono nello stato $\tfrac{\ket{01}+\ket{10}}{\sqrt2}$. Si misura il qubit $0$ ed esce $1$. Che cosa darà il qubit $1$?
(x) $0$, con certezza. | L'unica carta con la cifra di destra uguale a $1$ è $01$.
( ) $0$ o $1$ alla pari. | Era vero prima di conoscere la prima risposta.
( ) $1$, con certezza. | La configurazione $11$ ha ampiezza zero.
:::

::: domanda Conservazione delle fasi relative
Le ampiezze di $\ket{10}$ e $\ket{11}$ sono $\tfrac12$ e $-\tfrac12$. Si misura il qubit $1$ ed esce $1$. Che fine fa il segno meno?
(x) Resta: il qubit $0$ è in $\ket-$. | Il mucchio conserva i rapporti fra le ampiezze, segni compresi.
( ) Sparisce, perché la misura dà solo probabilità. | Sparisce per il qubit misurato, l'altro lo conserva.
( ) Diventa una probabilità negativa. | I quadrati restano positivi.
:::

::: domanda Indipendenza dall'ordine delle misure
Due persone hanno un qubit ciascuna dello stesso registro e misurano quando vogliono. Confrontando migliaia di risultati, si può scoprire chi misura per primo?
(x) No: la tabella delle risposte è la stessa nei due ordini. | Il prodotto delle probabilità vale sempre $|\alpha_{xy}|^2$.
( ) Sì, il primo ottiene risultati più casuali. | Le probabilità di ciascuno, prese da sole, sono le stesse.
( ) Sì, perché il secondo dipende dal primo. | Il legame fra le risposte è simmetrico.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Misurare un qubit divide le configurazioni in due mucchi, secondo la sua cifra.
- La probabilità di un mucchio è la somma dei quadrati delle sue ampiezze.
- Resta il mucchio uscito, con i rapporti di prima, diviso per la radice della probabilità.
- Misurare tutti i qubit, in qualunque ordine, dà $x$ con probabilità $|\alpha_x|^2$.
- La misura è l'unica porta irreversibile, e serve anche a preparare gli stati.
:::

**Prima di questa lezione**: [Registri di qubit e porta di Hadamard](unit:spazi-complessi-e-prodotto-tensoriale-4); [Misura lungo un asse](unit:qubit-3).

**Dopo questa lezione**: [La regola di Born](unit:misura-e-regola-di-born-2).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science: An Introduction*, capitolo 1; N. D. Mermin, «From Cbits to Qbits: Teaching computer scientists quantum mechanics», 2003.
