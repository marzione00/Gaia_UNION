---
unit: porte-a-piu-qubit-4
titolo: Parallelismo quantistico
sottotitolo: Che cosa si guadagna calcolando su una sovrapposizione, e che cosa no
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Valutazione simultanea di una funzione
Trenta qubit, una porta $H$ su ciascuno, e poi una sola esecuzione del circuito $U_f$. Lo stato che ne esce contiene il valore di $f$ per tutti gli ingressi di trenta bit: sono più di un miliardo. Quanti di quei valori riesci a leggere?
:::

Uno. E nemmeno a scelta: esce un ingresso a caso, con il suo valore. Per ottenere la stessa cosa bastava tirare trenta monete e calcolare $f$ una volta con carta e penna. Chi racconta che un calcolatore quantistico «prova tutte le possibilità insieme» si ferma prima di questa riga. Il guadagno esiste, e sta altrove: nelle porte che si applicano **fra** il calcolo e la lettura.

## L'idea in parole {#idea}

::: idea Il coro e la domanda giusta
In una sala cantano mille persone, ognuna la sua nota. Se ti avvicini a una, senti la sua e perdi le altre. Se resti in fondo alla sala senti l'accordo: nessuna nota in particolare, e una proprietà di tutte insieme. Se le note sono d'accordo il suono è forte, se si contrastano è debole. Un algoritmo quantistico cerca il posto giusto in fondo alla sala.
:::

Leggere subito equivale ad avvicinarsi a un cantante. Applicare altre porte prima di leggere equivale ad arretrare: si rinuncia ai singoli valori e si riceve in cambio una **relazione** fra i valori.

L'analogia ha due limiti.

- In sala si può ascoltare a lungo e cambiare posto. Uno stato si legge una volta, e per un'altra domanda va preparato di nuovo.
- Un accordo rivela sempre qualcosa. Le relazioni che si riescono a leggere in fretta da uno stato sono poche, e trovare quelle utili è la parte difficile.

## L'esperimento guidato {#esperimento}

Nel laboratorio $f$ ha otto ingressi e valori $0$ o $1$. Ogni colonna è un ingresso, e il pallino dice qual è il valore. Toccando una casella si cambia la funzione.

::: previsione Lettura completa di una tabella
A ogni preparazione si legge un ingresso a caso fra otto. Quante preparazioni servono, in media, per averli visti tutti almeno una volta?
( ) Otto.
( ) Circa dodici.
(x) Circa ventidue.
( ) Una sola, se la macchina è perfetta.
>>> esito
All'inizio ogni lettura è nuova, alla fine quasi tutte sono ripetizioni. In media servono $8\bigl(1+\tfrac12+\dots+\tfrac18\bigr)\approx21{,}7$ preparazioni. Una macchina ordinaria, che sceglie gli ingressi in ordine, ne usa otto. Chi vuole tutti i valori ci rimette.
:::

::: laboratorio registro
{"vista":"valori","valori":[0,1,1,0,1,0,0,1]}
---
Prepara e misura fino a vedere tutti gli otto ingressi: quante volte hai dovuto ricominciare? Poi rendi la funzione costante: lo stato cambia, ma una singola lettura ti basta per accorgertene?
:::

Dopo ogni lettura rimane una colonna sola. Gli altri sette valori erano nello stato, e adesso sono perduti: per rivederli si ricomincia.

## Il formalismo {#formalismo}

Una $H$ su ogni qubit di un registro a zero produce la somma di tutte le configurazioni, con ampiezze uguali:

$$H^{\otimes n}\ket{0\cdots0}=\frac1{\sqrt{2^n}}\sum_{x=0}^{2^n-1}\ket x.$$

$H^{\otimes n}$ è l'abbreviazione di «una $H$ su ognuno degli $n$ qubit». Bastano $n$ porte per scrivere $2^n$ termini, perché $(\ket0+\ket1)\otimes(\ket0+\ket1)\otimes\cdots$, svolto, li contiene tutti.

::: lettura Tutti i valori in uno stato
{"w":436,"h":216,"items":[{"t":"line","p":[46,38,268,38],"c":"muted","w":1.8},{"t":"text","p":[28,44],"s":"|0⟩","size":16,"c":"ax"},{"t":"line","p":[46,78,268,78],"c":"muted","w":1.8},{"t":"text","p":[28,84],"s":"|0⟩","size":16,"c":"ax"},{"t":"line","p":[46,118,268,118],"c":"muted","w":1.8},{"t":"text","p":[28,124],"s":"|0⟩","size":16,"c":"ax"},{"t":"line","p":[46,172,268,172],"c":"muted","w":1.8},{"t":"text","p":[28,178],"s":"|0⟩","size":16,"c":"ax"},{"t":"rect","p":[69.0,22,34,32],"c":"body","r":5},{"t":"rect","p":[69.0,22,34,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[86,44],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[69.0,62,34,32],"c":"body","r":5},{"t":"rect","p":[69.0,62,34,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[86,84],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[69.0,102,34,32],"c":"body","r":5},{"t":"rect","p":[69.0,102,34,32],"c":"force","r":5,"vuoto":true,"parte":"h"},{"t":"text","p":[86,124],"s":"H","size":16,"c":"ax","i":true,"parte":"h"},{"t":"rect","p":[150,18,66,174],"c":"body","r":6},{"t":"rect","p":[150,18,66,174],"c":"accent","r":6,"vuoto":true,"parte":"u"},{"t":"text","p":[178,112],"s":"U","size":24,"c":"accent","i":true,"parte":"u"},{"t":"text","p":[193,118],"s":"f","size":15,"c":"accent","i":true,"parte":"u"},{"t":"text","p":[296,34.0],"s":"|000⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,34.0],"s":"|0⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,29.0,414,29.0],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,55.5],"s":"|001⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,55.5],"s":"|1⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,50.5,414,50.5],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,77.0],"s":"|010⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,77.0],"s":"|1⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,72.0,414,72.0],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,98.5],"s":"|011⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,98.5],"s":"|0⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,93.5,414,93.5],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,120.0],"s":"|100⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,120.0],"s":"|1⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,115.0,414,115.0],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,141.5],"s":"|101⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,141.5],"s":"|0⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,136.5,414,136.5],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,163.0],"s":"|110⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,163.0],"s":"|0⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,158.0,414,158.0],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[296,184.5],"s":"|111⟩","size":14.5,"c":"ax","a":"start"},{"t":"text","p":[346,184.5],"s":"|1⟩","size":14.5,"c":"force2","a":"start","parte":"f"},{"t":"line","p":[382,179.5,414,179.5],"c":"force2","w":5,"parte":"f"},{"t":"text","p":[398,206],"s":"1/8","size":14,"c":"muted"},{"t":"text","p":[330,206],"s":"x, f(x)","size":14,"c":"muted","i":true}]}
---
$$\begin{aligned}\ket0\ket0&\;\parte{h}{\xrightarrow{\,H^{\otimes n}}}\;\frac1{\sqrt{2^n}}\sum_x\ket x\ket0\\&\;\parte{u}{\xrightarrow{\;U_f\;}}\;\frac1{\sqrt{2^n}}\sum_x\ket x\parte{f}{\ket{f(x)}}\end{aligned}$$

[h] $H^{\otimes n}$ : $n$ porte, una per qubit di ingresso
[u] $U_f$ : una sola esecuzione del circuito che calcola $f$
[f] $f(x)$ : ogni ingresso porta con sé il proprio valore, con probabilità $2^{-n}$
:::

::: legge Limite del parallelismo quantistico
Se subito dopo $U_f$ si misurano i due registri, il risultato ha la stessa distribuzione di chi sceglie $x$ a caso e calcola $f(x)$ una volta.
:::

**Che cosa si può fare in più.** Se $f$ vale $0$ o $1$ e l'uscita parte in $\ket-$, il valore diventa un segno, per il [rinculo della fase](unit:porte-a-piu-qubit-2):

$$\frac1{\sqrt{2^n}}\sum_x(-1)^{f(x)}\ket x.$$

Altre $H$ sull'ingresso fanno interferire i termini. L'ampiezza di tornare a $\ket{0\cdots0}$ è la **media dei segni**:

$$\frac1{2^n}\sum_x(-1)^{f(x)}.$$

Se $f$ è costante vale $\pm1$, se $f$ è $0$ metà delle volte e $1$ l'altra metà vale zero. Un'esecuzione distingue con certezza i due casi, e nessun valore di $f$ è stato letto. È [il primo degli algoritmi](unit:deutsch-jozsa-e-bernstein-vazirani-2) del prossimo settore.

**Confrontare due stati.** Un'altra relazione che si legge in fretta è la somiglianza. Una porta **Fredkin** scambia due qubit quando il controllo è a $1$. Con il controllo fra due $H$ diventa un confronto.

::: legge Prova dello scambio
Due qubit sono in $\ket a$ e $\ket b$, un controllo in $\ket0$. Si applicano $H$ al controllo, lo scambio controllato, $H$ al controllo. La lettura del controllo dà $0$ con probabilità

$$P(0)=\frac{1+|\braket ab|^2}2.$$

Stati uguali danno sempre $0$; stati perpendicolari danno $0$ o $1$ alla pari.
:::

La prova confronta due stati senza rivelare quali siano. Funziona anche con registri interi, con uno scambio controllato per ogni coppia di qubit: due stati di $1000$ qubit si confrontano con $1000$ porte e una sola lettura.

::: approfondimento Limiti dell'informazione estraibile
Con $n$ qubit la lettura finale dà $n$ bit. Uno stato ha $2^n$ ampiezze, e da $n$ bit se ne possono conoscere ben poche proprietà. La domanda utile è quindi: quale trasformazione porta la proprietà cercata, da sparsa che era, su poche configurazioni con ampiezza grande? Per i periodi la trasformazione esiste, ed è quella di Fourier. Per «c'è un $x$ con $f(x)=1$?» esiste un procedimento che porta l'ampiezza dove serve in circa $\sqrt{2^n}$ passi, e si sa dimostrare che di più in fretta non si può.
:::

## Le dimostrazioni {#dimostrazione}

**Leggere tutto equivale a scegliere a caso.** Lo stato è $\tfrac1{\sqrt{2^n}}\sum_x\ket x\ket{f(x)}$, e i termini sono configurazioni diverse, perché hanno ingressi diversi. La regola di Born assegna a ciascuna $\bigl|\tfrac1{\sqrt{2^n}}\bigr|^2=2^{-n}$. Esce dunque una coppia $(x,f(x))$ con $x$ uniforme. $\square$

**Prova dello scambio.** Dopo la prima $H$ e lo scambio controllato lo stato è $\tfrac1{\sqrt2}\bigl(\ket0\ket a\ket b+\ket1\ket b\ket a\bigr)$. La seconda $H$ sul controllo mette in $\ket0$ la parte $\tfrac12\bigl(\ket a\ket b+\ket b\ket a\bigr)$. La sua lunghezza al quadrato è

$$\tfrac14\bigl(1+1+2\operatorname{Re}\braket ab\braket ba\bigr)=\tfrac12\bigl(1+|\braket ab|^2\bigr),$$

perché $\braket ab\braket ba=|\braket ab|^2$. $\square$

**La media dei segni.** Il bra di $H^{\otimes n}\ket{0\cdots0}$ è $\tfrac1{\sqrt{2^n}}\sum_x\bra x$. Il prodotto interno con $\tfrac1{\sqrt{2^n}}\sum_x(-1)^{f(x)}\ket x$ raccoglie un termine per ogni $x$, e vale $2^{-n}\sum_x(-1)^{f(x)}$. $\square$

## Esempi svolti {#esempi}

::: esempio Preparazioni necessarie per $30$ qubit
Quante configurazioni ha un registro di $30$ qubit? Quante preparazioni servono in media per leggere tutti i valori di $f$?

**Le configurazioni.** $2^{30}=1\,073\,741\,824$.

**Le preparazioni.** Con $N$ casi servono circa $N(\ln N+0{,}58)$ prove: $\ln2^{30}\approx20{,}8$, quindi circa $23$ miliardi.

**La lettura.** Venti volte il lavoro di un calcolatore ordinario. Per questa domanda la sovrapposizione è uno svantaggio.
:::

::: esempio Funzione bilanciata su due bit
$f$ ha quattro ingressi di due bit e vale $f=(0,1,1,0)$. Con il metodo dei segni, quale probabilità ha la lettura $00$? E se fosse $f=(0,0,0,1)$?

**La prima.** I segni sono $+,-,-,+$: la media è $0$, e $00$ non esce mai.

**La seconda.** Segni $+,+,+,-$: media $\tfrac24=\tfrac12$, probabilità $\tfrac14$.

**La lettura.** Se si sa in anticipo che $f$ è costante oppure divisa a metà, una lettura decide. Senza questa promessa la risposta diventa una probabilità.
:::

::: esempio Confronto fra stati con la prova dello scambio
Due sorgenti dichiarano di produrre lo stesso stato. In realtà i loro stati formano sulla sfera un angolo di $60°$. Quante prove dello scambio servono per scoprirlo con probabilità del $99\%$?

**Il ricoprimento.** Un angolo di $60°$ sulla sfera è $30°$ fra i vettori: $|\braket ab|^2=\cos^230°=0{,}75$.

**Una prova.** $P(0)=\tfrac{1{,}75}2=0{,}875$. Un $1$, che smaschera la differenza, esce il $12{,}5\%$ delle volte.

**Quante.** $0{,}875^k<0{,}01$ dà $k>\tfrac{\ln0{,}01}{\ln0{,}875}\approx34{,}5$: servono $35$ coppie.

**La lettura.** Un solo $1$ è una prova certa di diversità. Una lunga fila di $0$ è un indizio di somiglianza, che cresce con la lunghezza.
:::

```python Una lettura per ogni stato, e la prova dello scambio
from math import cos, pi, sin
from random import Random

r = Random(3)
N, prove = 8, 4000
totale = 0
for _ in range(prove):
    visti = set()
    while len(visti) < N:
        visti.add(r.randrange(N))      # una preparazione, una lettura
        totale += 1
attesa = N * sum(1 / k for k in range(1, N + 1))
print(f"preparazioni per vedere 8 valori: {totale / prove:.1f}  (attese {attesa:.1f})")

def scambio(gradi):
    # stati |a> = |0> e |b>, a distanza «gradi» sulla sfera
    c, s = cos(gradi * pi / 360), sin(gradi * pi / 360)
    ab, ba = [c, s, 0, 0], [c, 0, s, 0]
    return sum(((u + v) / 2) ** 2 for u, v in zip(ab, ba))

for g in (0, 60, 90, 180):
    print(f"{g:4}° {scambio(g):.4f} {(1 + cos(g * pi / 360) ** 2) / 2:.4f}")
>>> uscita
preparazioni per vedere 8 valori: 21.7  (attese 21.7)
   0° 1.0000 1.0000
  60° 0.8750 0.8750
  90° 0.7500 0.7500
 180° 0.5000 0.5000
```

La simulazione conferma il conto delle ventidue preparazioni. Nella tabella la seconda colonna segue lo stato porta per porta, la terza è la formula.

## Gli errori tipici {#errori}

::: errore Ricerca simultanea fra tutte le risposte
La seconda metà della frase nasconde tutto il lavoro. La lettura sceglie a caso. Perché esca la risposta giusta serve un'interferenza che ne ingrandisca l'ampiezza, e per molti problemi nessuno sa costruirla.
:::

::: errore Ampiezze contate come memoria
Trenta qubit hanno un miliardo di ampiezze, ed è forte la tentazione di dire che conservano un miliardo di numeri. Da trenta qubit si estraggono al più trenta bit, qualunque cosa si faccia. È un teorema di Alexander Holevo, del $1973$.
:::

::: errore Qubit di servizio trascurati
La media dei segni si ottiene solo se $U_f$ restituisce puliti i suoi scarti. Con uno [scarto sporco](unit:porte-a-piu-qubit-3) i termini smettono di interferire, e si torna alla scelta a caso.
:::

## Esercizi {#esercizi}

::: esercizio Sovrapposizione uniforme di tre qubit [base]
Scrivi $H^{\otimes3}\ket{000}$ come somma. Quanto vale ogni ampiezza? Con quale probabilità il numero letto è pari?
>>> soluzione
**La somma.** $\tfrac1{\sqrt8}(\ket{000}+\ket{001}+\dots+\ket{111})$: otto termini con ampiezza $\tfrac1{\sqrt8}\approx0{,}354$.
---
**I pari.** Sono quelli con il qubit $0$ a zero: quattro su otto, cioè $\tfrac12$.
:::

::: esercizio Misura del registro di uscita [base]
Dopo $U_f$ si misura **solo** il registro di uscita, con $f=(0,1,1,0,1,0,0,1)$ sugli ingressi da $000$ a $111$. Esce $1$. In quale stato resta l'ingresso?
>>> soluzione
**I compagni.** Restano gli ingressi con $f(x)=1$: $001$, $010$, $100$, $111$.
---
**Lo stato.** $\tfrac12(\ket{001}+\ket{010}+\ket{100}+\ket{111})$. Leggere un valore dell'uscita raccoglie insieme tutti gli ingressi che lo danno: gli algoritmi che cercano un periodo cominciano così.
:::

::: esercizio Media dei segni per un solo valore diverso [medio]
$f$ vale $1$ per un solo ingresso su otto. Quanto vale la media dei segni, e con quale probabilità si legge $000$ dopo le ultime $H$? Una lettura diversa da $000$ dice quale sia l'ingresso speciale?
>>> soluzione
**La media.** $\tfrac{7-1}8=\tfrac34$, e la probabilità è $\tfrac9{16}\approx56\%$.
---
**Le altre letture.** Tolto $\tfrac9{16}$, i restanti $\tfrac7{16}$ si dividono in parti uguali fra le sette configurazioni: $\tfrac1{16}$ ciascuna. Esce un numero a caso, senza relazione con l'ingresso speciale: per trovarlo servono altre porte.
:::

::: esercizio Affidabilità di una prova ripetuta [medio]
Ti danno coppie di qubit. In ogni partita sono tutte uguali fra loro: o due copie dello stesso stato sconosciuto, o due stati perpendicolari. Quante prove dello scambio servono per sbagliare meno di una volta su mille?
>>> soluzione
**Una prova.** Con stati uguali esce sempre $0$. Con stati perpendicolari esce $0$ metà delle volte.
---
**In fila.** Si risponde «uguali» se escono tutti $0$. Si sbaglia solo se gli stati sono perpendicolari, con probabilità $\bigl(\tfrac12\bigr)^k$.
---
**Quante.** $2^{-10}\approx0{,}00098$: bastano dieci coppie.
:::

::: esercizio Prova dello scambio nella base di Bell [avanzato]
Per due qubit la prova dello scambio si può fare senza il controllo: un CNOT dal primo al secondo, una $H$ sul primo, e si leggono entrambi. Si risponde «scambio con segno meno» quando esce $11$. Dimostra che $11$ esce con probabilità $\tfrac{1-|\braket ab|^2}2$, usando la coppia $\tfrac1{\sqrt2}(\ket{01}-\ket{10})$.
>>> soluzione
**Che cosa diventa la coppia.** Il CNOT porta $\tfrac1{\sqrt2}(\ket{01}-\ket{10})$ in $\tfrac1{\sqrt2}(\ket{01}-\ket{11})=\ket-\ket1$, e la $H$ in $\ket{11}$. Leggere $11$ equivale quindi a chiedere «sei quella coppia?».
---
**La probabilità.** Con $\ket a=(a_0,a_1)$ e $\ket b=(b_0,b_1)$ l'ampiezza è $\tfrac1{\sqrt2}(a_0b_1-a_1b_0)$.
---
**L'identità.** Per vettori di lunghezza $1$ vale $|a_0b_1-a_1b_0|^2+|\bar a_0b_0+\bar a_1b_1|^2=1$. Quindi la probabilità è $\tfrac12\bigl(1-|\braket ab|^2\bigr)$, la stessa di leggere $1$ sul controllo della prova dello scambio.
:::

## Hai capito? {#domande}

::: domanda Origine del vantaggio quantistico
Due programmi preparano $\tfrac1{\sqrt{2^n}}\sum_x\ket x\ket{f(x)}$. Il primo legge subito, il secondo applica altre porte e poi legge. Che cosa può avere in più il secondo?
(x) Una proprietà che lega fra loro molti valori di $f$. | L'interferenza somma le ampiezze di tutti gli ingressi.
( ) Un valore di $f$ per un ingresso a scelta. | Per averlo basta un calcolo ordinario.
( ) Più valori di $f$ da una sola preparazione. | La lettura finale dà lo stesso numero di bit.
:::

::: domanda Interpretazione di esiti tutti nulli
La prova dello scambio su cinque coppie dà cinque volte $0$. Che cosa si può concludere?
(x) Che è improbabile che siano perpendicolari. | La probabilità sarebbe $\bigl(\tfrac12\bigr)^5\approx3\%$.
( ) Che i due stati sono uguali. | Stati perpendicolari danno cinque zeri una volta su trentadue, e stati simili molto più spesso.
( ) Che i due stati sono $\ket0$. | La prova non rivela quali siano gli stati.
:::

::: domanda Numero di porte per una sovrapposizione uniforme
Quante porte $H$ servono per preparare la somma delle $2^{20}$ configurazioni di venti qubit?
( ) $400$. | Le porte agiscono su qubit singoli, una volta ciascuna.
( ) $2^{20}$. | Ogni porta raddoppia i termini, quindi ne bastano poche.
(x) $20$. | Una per qubit: il prodotto di venti somme di due termini li contiene tutti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $n$ porte $H$ e una $U_f$ scrivono tutti i valori di $f$ in uno stato.
- Letto subito, quello stato vale una scelta a caso: nessun guadagno.
- Il guadagno viene dall'interferenza, che trasforma relazioni fra i valori in ampiezze grandi o piccole.
- La prova dello scambio misura quanto due stati si somigliano senza rivelarli.
- Da $n$ qubit si estraggono al più $n$ bit.
:::

**Prima di questa lezione**: [Calcolo reversibile e qubit di servizio](unit:porte-a-piu-qubit-3); [La classe BQP](unit:spazio-casualita-e-bqp-4), per i limiti generali del calcolo quantistico.

**Dopo questa lezione**: [Insiemi universali di porte](unit:universalita-e-compilazione-1).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezioni 2.1 e 2.2; H. Buhrman, R. Cleve, J. Watrous, R. de Wolf, «Quantum fingerprinting», 2001; A. S. Holevo, «Bounds for the quantity of information transmitted by a quantum communication channel», 1973.
