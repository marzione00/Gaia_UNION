---
unit: numeri-reali-e-complessi-4
titolo: Aritmetica in virgola mobile e fasori
sottotitolo: Che cosa resta dei numeri reali dentro un calcolatore, e come un numero complesso descrive un'onda
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Errore di arrotondamento in una somma
In quasi tutti i linguaggi di programmazione `0.1 + 0.2 == 0.3` risponde «falso». Il calcolatore sbaglia? E se un conto così semplice dà un errore, come ci si può fidare di una previsione del tempo?
:::

Un calcolatore ha una memoria finita e i numeri reali hanno infinite cifre. Dentro la macchina vive quindi un sostituto: un insieme finito di frazioni, distribuito con astuzia, su cui ogni operazione viene arrotondata. Conoscerne le regole permette di prevedere l'errore e di scrivere programmi affidabili. La seconda parte della lezione usa i numeri complessi per ciò che li rende indispensabili a chi progetta radio, motori e circuiti: descrivere con un numero solo un'oscillazione intera.

## L'idea in parole {#idea}

::: idea Un righello con le tacche che si allargano
I numeri della macchina sono le tacche di un righello speciale. Vicino allo zero sono fittissime; a ogni potenza di due la distanza fra una tacca e la seguente raddoppia. Così l'errore **relativo** è sempre lo stesso, circa una parte su dieci milioni di miliardi, per la massa di un elettrone e per quella di una galassia.
:::

La notazione scientifica fa la stessa cosa: $6{,}02\cdot 10^{23}$ e $9{,}11\cdot 10^{-31}$ hanno tre cifre significative ciascuno, e un ordine di grandezza a parte.

L'analogia ha due limiti.

- La notazione scientifica usa la base dieci. La macchina usa la base due, e in base due $\tfrac1{10}$ ha infinite cifre, come $\tfrac13$ in base dieci.
- A mano si aggiungono cifre quando servono. La macchina ha cinquantatré cifre binarie per ogni passaggio, e quelle perse in un passaggio sono perse per sempre.

## L'esperimento guidato {#esperimento}

::: previsione Assorbimento di un addendo piccolo
Con la doppia precisione usata da quasi tutti i programmi, quanto fa $(10^{16}+1)-10^{16}$?
( ) $1$
(x) $0$
( ) Un errore che ferma il programma
( ) $0{,}999\dots$
>>> esito
Oltre $2^{53}\approx 9\cdot 10^{15}$ le tacche del righello distano più di $1$. Il numero $10^{16}+1$ cade fra due tacche e viene riportato a $10^{16}$. Con le parentesi spostate, $10^{16}+(1-10^{16})$, l'errore è diverso: in macchina la somma smette di essere associativa.
:::

::: laboratorio successioni
{"termine":"exp(-n/10)*cos(n/2)","limite":0,"eps":0.1,"quanti":80}
---
È un'oscillazione che si smorza: la parte reale di un numero complesso che gira e si accorcia. Da quale termine resta nella fascia larga $0{,}1$? Riduci $\varepsilon$ di dieci volte: di quanto si sposta l'indice?
:::

La lunghezza della freccia si riduce di un fattore $e^{-1/10}\approx 0{,}905$ a ogni passo. Dividere la tolleranza per dieci richiede circa $10\ln10\approx 23$ passi in più, sempre gli stessi. È il comportamento di una corda pizzicata, di un ammortizzatore, della carica di un condensatore: un numero complesso ne contiene frequenza e smorzamento insieme.

## Il formalismo {#formalismo}

::: definizione Numeri in virgola mobile
Un numero in doppia precisione è $\pm\,m\cdot 2^{k}$, dove $m$ ha $53$ cifre binarie. Fra $1$ e $2$ due numeri consecutivi distano $2^{-52}\approx 2{,}2\cdot 10^{-16}$, la **precisione di macchina**. Ogni operazione restituisce il risultato esatto arrotondato al numero più vicino: $\text{fl}(a\circ b)=(a\circ b)(1+\delta)$ con $|\delta|\le 2^{-53}$.
:::

Un singolo arrotondamento è innocuo. Il pericolo è la **cancellazione**: sottraendo due numeri quasi uguali, le cifre giuste si eliminano e restano quelle sbagliate. Il rimedio è riscrivere la formula in modo che la sottrazione sparisca.

| Formula fragile | Formula equivalente e stabile |
|---|---|
| $\sqrt{x+1}-\sqrt x$, $x$ grande | $\dfrac1{\sqrt{x+1}+\sqrt x}$ |
| $1-\cos x$, $x$ piccolo | $2\sin^2\tfrac x2$ |
| $\dfrac{-b+\sqrt{b^2-4c}}2$, $b>0$ grande | $\dfrac{-2c}{b+\sqrt{b^2-4c}}$ |

Un errore cresce anche per un'altra ragione, estranea alla macchina: certi problemi amplificano da soli le piccole differenze nei dati. Le previsioni del tempo sono fra questi. In quel caso il rimedio è ripetere il calcolo con dati leggermente diversi e guardare quanto si separano i risultati.

::: definizione Fasore
L'oscillazione $A\cos(\omega t+\varphi)$ è la parte reale di $Ae^{i\varphi}\cdot e^{i\omega t}$. Il numero complesso $Z=Ae^{i\varphi}$, il **fasore**, ne contiene ampiezza e fase. Sommare oscillazioni della stessa frequenza significa sommare i fasori.
:::

::: lettura Due onde, una somma di frecce
{"w":380,"h":222,"items":[{"t":"line","p":[24,192,340,192],"c":"muted","w":1.4},{"t":"arrow","p":[50,192,176,192],"c":"force","w":3.4,"parte":"a"},{"t":"arrow","p":[176,192,260,46.5],"c":"force2","w":3.4,"parte":"b"},{"t":"arrow","p":[50,192,260,46.5],"c":"force3","w":3.8,"parte":"c"},{"t":"poly","pts":[[206.0,192.0],[205.9,189.4],[205.5,186.8],[205.0,184.2],[204.2,181.7],[203.2,179.3],[202.0,177.0],[200.6,174.8],[199.0,172.7],[197.2,170.8],[195.3,169.0],[193.2,167.4],[191.0,166.0]],"c":"force2","w":2,"parte":"b"},{"t":"text","p":[214,180],"s":"60°","size":15,"c":"force2","a":"start","parte":"b"},{"t":"text","p":[113.0,214],"s":"3","size":18,"c":"force","parte":"a"},{"t":"text","p":[232,123.3],"s":"4","size":18,"c":"force2","a":"start","parte":"b"},{"t":"text","p":[143.0,109.3],"s":"6,08","size":18,"c":"force3","a":"end","parte":"c"}]}
---
$$\parte{a}{3}+\parte{b}{4\,e^{i\pi/3}}=\parte{c}{6{,}08\,e^{i\,34{,}7°}}$$

[a] $3$ : la prima onda, ampiezza $3$, presa come riferimento
[b] $4e^{i\pi/3}$ : la seconda, ampiezza $4$, in anticipo di $60°$
[c] $6{,}08\,e^{i\,34{,}7°}$ : la somma: ancora un'onda della stessa frequenza
:::

Derivare rispetto al tempo significa moltiplicare per $i\omega$, cioè girare di un quarto e allungare. Le equazioni di un circuito diventano così divisioni fra numeri complessi.

::: approfondimento Accumulo di errori nel caso di Dhahran
Nel febbraio 1991 una batteria antimissile a Dhahran mancò il bersaglio, e ventotto persone morirono. L'orologio del sistema contava decimi di secondo e li moltiplicava per $\tfrac1{10}$, tagliato a ventitré cifre binarie dopo la virgola. L'errore su ogni decimo era di $9{,}5\cdot 10^{-8}$ secondi. Dopo cento ore di funzionamento, tre milioni e seicentomila decimi, il ritardo era di $0{,}34$ secondi, e in quel tempo un missile percorre più di mezzo chilometro. L'inchiesta indicò anche l'altra metà della causa: una parte del programma era stata corretta e un'altra no, così i due errori avevano smesso di compensarsi. Nel conto finale un arrotondamento minuscolo, ripetuto senza che nessuno ne seguisse la somma, era diventato una distanza.
:::

## Le dimostrazioni {#dimostrazione}

**L'errore relativo di arrotondamento.** Un numero $x$ fra $2^k$ e $2^{k+1}$ sta fra due numeri di macchina distanti $2^{k-52}$. Il più vicino dista al più la metà, $2^{k-53}$. Dividendo per $x\ge 2^k$, l'errore relativo è al più $2^{-53}$. $\square$

**La cancellazione.** Siano $\hat a=a(1+\delta_1)$ e $\hat b=b(1+\delta_2)$ con $|\delta_i|\le u$. L'errore sulla differenza è al più $u(|a|+|b|)$, e in proporzione $u\,\tfrac{|a|+|b|}{|a-b|}$. Se $a$ e $b$ coincidono nelle prime otto cifre, il rapporto è circa $10^8$: delle sedici cifre ne restano otto. $\square$

**La somma di fasori.** $\operatorname{Re}(Z_1e^{i\omega t})+\operatorname{Re}(Z_2e^{i\omega t})=\operatorname{Re}\big((Z_1+Z_2)e^{i\omega t}\big)$, perché la parte reale di una somma è la somma delle parti reali. $\square$

## Esempi svolti {#esempi}

::: esempio Cancellazione numerica in un'equazione di secondo grado
Risolvere $x^2-10^8x+1=0$ in doppia precisione.

**La formula solita.** Le radici sono $\tfrac{10^8\pm\sqrt{10^{16}-4}}2$. La grande esce giusta, $10^8$. La piccola esce $7{,}45\cdot 10^{-9}$.

**Il valore vero.** Il prodotto delle radici è $1$, quindi la piccola è circa $10^{-8}$: la formula sbaglia del $25\%$.

**Il rimedio.** Si calcola prima la radice grande, poi la piccola come $\tfrac1{x_1}$. Tutte le cifre sono giuste.
:::

::: esempio Somma di onde con i fasori
Due onde della stessa frequenza hanno ampiezze $3$ e $4$, e la seconda è in anticipo di $60°$. Che cosa si sente?

**I fasori.** $3+4\left(\tfrac12+i\tfrac{\sqrt3}2\right)=5+2\sqrt3\,i$.

**L'ampiezza.** $\sqrt{25+12}=\sqrt{37}\approx 6{,}08$. In fase sarebbe stata $7$, in opposizione $1$.

**La fase.** $\arctan\tfrac{2\sqrt3}5\approx 34{,}7°$. Senza i complessi servono tre formule di addizione e un sistema.
:::

::: esempio Risposta di un filtro
Un segnale di pulsazione $\omega$ attraversa un filtro che lo moltiplica per $\tfrac1{1+i\omega\tau}$, con $\tau=1$ ms. Che cosa accade a $\omega=1000$ e a $\omega=10\,000$ radianti al secondo?

**La prima.** $\omega\tau=1$: $\tfrac1{1+i}$ ha modulo $\tfrac1{\sqrt2}\approx 0{,}71$ e angolo $-45°$.

**La seconda.** $\omega\tau=10$: modulo $\tfrac1{\sqrt{101}}\approx 0{,}0995$, angolo $-84{,}3°$.

**La lettura.** Le frequenze alte passano ridotte e in ritardo: è un filtro passa basso, quello che toglie il fruscio.
:::

Il programma confronta la formula fragile e quella stabile per $\sqrt{x+1}-\sqrt x$, contando le cifre giuste con un calcolo a cinquanta cifre.

```python Cifre perse e cifre salvate
from decimal import Decimal, getcontext
from math import log10, sqrt

getcontext().prec = 50

def cifre(valore, esatto):
    e = abs((Decimal(valore) - esatto) / esatto)
    return 16 if e == 0 else min(16, int(-log10(float(e))))

for k in (4, 8, 12, 15):
    x = 10.0 ** k
    esatto = (Decimal(x) + 1).sqrt() - Decimal(x).sqrt()
    fragile = sqrt(x + 1) - sqrt(x)
    stabile = 1 / (sqrt(x + 1) + sqrt(x))
    print(f"x = 1e{k:<3} cifre giuste: fragile {cifre(fragile, esatto):2}, stabile {cifre(stabile, esatto):2}")
>>> uscita
x = 1e4   cifre giuste: fragile 12, stabile 16
x = 1e8   cifre giuste: fragile  7, stabile 16
x = 1e12  cifre giuste: fragile  5, stabile 15
x = 1e15  cifre giuste: fragile  0, stabile 16
```

## Gli errori tipici {#errori}

::: errore Uguaglianza esatta fra numeri di macchina
Si chiede se sono vicini: `abs(a - b) <= 1e-9 * max(abs(a), abs(b))`. In Python c'è `math.isclose`. L'uguaglianza esatta va bene per gli interi.
:::

::: errore Importi monetari in virgola mobile
Dieci centesimi hanno infinite cifre in base due. Un milione di addebiti da $0{,}10$ euro, sommati in macchina, danno $100\,000{,}0000013$. I programmi contabili usano numeri interi di centesimi o numeri decimali.
:::

::: errore Somma diretta delle ampiezze
Due onde di ampiezza $3$ e $4$ possono dare qualunque ampiezza fra $1$ e $7$. Si sommano le frecce, e la lunghezza dipende dall'angolo.
:::

## Esercizi {#esercizi}

::: esercizio Cifre decimali significative [base]
Quante cifre decimali significative corrispondono a $53$ cifre binarie? E qual è il più grande $N$ per cui tutti gli interi fino a $N$ sono rappresentati esattamente?
>>> soluzione
**Le cifre.** $53\log_{10}2\approx 15{,}95$: quasi sedici.
---
**Gli interi.** $2^{53}=9\,007\,199\,254\,740\,992$. Il successivo cade fra due tacche.
:::

::: esercizio Sistema trifase [base]
Tre tensioni di ampiezza uguale hanno fasi $0°$, $120°$ e $240°$. Quanto vale la loro somma in ogni istante?
>>> soluzione
**I fasori.** Sono le tre radici cubiche dell'unità, moltiplicate per l'ampiezza: la somma è zero.
---
**L'uso.** È il motivo per cui una linea elettrica trifase equilibrata può fare a meno del filo di ritorno.
:::

::: esercizio Riformulazione contro la cancellazione [medio]
Per $x=10^{-8}$ la formula $\tfrac{1-\cos x}{x^2}$ in doppia precisione dà $0$. Quanto vale davvero? Trova una forma stabile.
>>> soluzione
**Perché zero.** $\cos x=1-5\cdot 10^{-17}$, e la tacca più vicina sotto $1$ dista $1{,}1\cdot 10^{-16}$: il risultato viene arrotondato a $1$.
---
**La forma stabile.** $\dfrac{2\sin^2(x/2)}{x^2}=\dfrac12\left(\dfrac{\sin(x/2)}{x/2}\right)^2$.
---
**Il valore.** Praticamente $\tfrac12$.
:::

::: esercizio Passo ottimale per una derivata numerica [medio]
Per stimare una derivata si usa $\tfrac{f(x+h)-f(x)}h$. L'errore della formula è circa $h$, quello di arrotondamento circa $\tfrac uh$ con $u=10^{-16}$. Quale $h$ conviene, e quante cifre si ottengono?
>>> soluzione
**L'equilibrio.** $h+\tfrac uh$ è minimo per $h=\sqrt u=10^{-8}$.
---
**Le cifre.** L'errore è circa $2\cdot 10^{-8}$: otto cifre, metà di quelle disponibili.
---
**La sorpresa.** Con $h=10^{-13}$ l'errore risale a un millesimo: un passo più piccolo peggiora il risultato.
:::

::: esercizio Ordine degli addendi ed errore [avanzato]
Si sommano $n$ numeri positivi in macchina. Dimostra che, a parità di numeri, conviene partire dai più piccoli, e spiega il ruolo della somma a coppie.
>>> soluzione
**L'errore di un passo.** Ogni somma parziale $s_k$ viene arrotondata con errore al più $u\,s_k$. In totale, trascurando i termini in $u^2$, al più $u(s_2+s_3+\dots+s_n)$.
---
**L'ordine.** Il termine $a_1$ entra in tutte le somme, l'ultimo in una sola: la quantità $\sum s_k$ è minima se i numeri grandi arrivano alla fine.
---
**A coppie.** Sommando due a due, poi le somme due a due, ogni numero attraversa soltanto $\log_2n$ arrotondamenti. L'errore passa da circa $n\,u$ a circa $u\log_2n$ volte la somma. Per un milione di numeri: da un milione a venti.
:::

## Hai capito? {#domande}

::: domanda Frazioni rappresentabili in base due
Perché $0{,}1$ è arrotondato in macchina e $0{,}375$ no?
( ) Perché $0{,}375$ ha più cifre. | Contano le cifre in base due.
(x) Perché $0{,}375=\tfrac38$ ha per denominatore una potenza di due. | $0{,}1=\tfrac1{10}$ in base due è periodico.
( ) Perché $0{,}1$ è troppo piccolo. | Numeri molto più piccoli, come $2^{-100}$, sono esatti.
:::

::: domanda Operazioni a rischio di cancellazione
Quale operazione può distruggere quasi tutte le cifre giuste in un colpo?
( ) Moltiplicare due numeri molto grandi. | L'errore relativo di un prodotto è circa la somma dei due: resta piccolo.
( ) Dividere per un numero molto piccolo. | Anche in un quoziente gli errori relativi si sommano soltanto.
(x) Sottrarre due numeri quasi uguali. | Le cifre comuni spariscono, e l'errore resta della grandezza di prima.
:::

::: domanda Derivata di un fasore
Un'onda ha fasore $Z$. Il fasore della sua derivata è:
(x) $i\omega Z$ | Derivando $e^{i\omega t}$ esce il fattore $i\omega$: un quarto di giro in anticipo, ampiezza per $\omega$.
( ) $\omega Z$ | Manca il cambio di fase: il coseno diventa meno seno.
( ) $\tfrac Z{i\omega}$ | È il fasore della primitiva.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- I numeri di macchina sono finiti, con errore relativo al più $2^{-53}\approx 1{,}1\cdot 10^{-16}$.
- La sottrazione fra numeri quasi uguali fa emergere gli errori: si riscrive la formula.
- Un'oscillazione è una freccia che gira; sommare onde uguali di frequenza è sommare frecce.
- Derivare un'oscillazione è moltiplicare per $i\omega$.
:::

**Prima di questa lezione**: [Potenze, radici, esponenziali complessi](unit:numeri-reali-e-complessi-3).

**Dopo questa lezione**: [Serie e somme parziali](unit:successioni-e-serie-numeriche-1).

**Per approfondire**: D. Goldberg, *What Every Computer Scientist Should Know About Floating-Point Arithmetic*; A. Quarteroni, R. Sacco, F. Saleri e P. Gervasio, *Matematica numerica*, il capitolo 2.
