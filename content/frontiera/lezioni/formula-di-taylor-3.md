---
unit: formula-di-taylor-3
titolo: Calcolo con gli sviluppi
sottotitolo: Sommare, moltiplicare e comporre polinomi per risolvere limiti e riconoscere forme
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Differenza di ordine elevato
Vicino a zero $\sin(\tan x)$ e $\tan(\sin x)$ sembrano la stessa funzione: in $x=0{,}3$ valgono $0{,}304426$ e $0{,}304435$. Sono davvero diverse? Se sì, di quanto, e quale delle due è più grande?
:::

Derivare sette volte due funzioni composte è una punizione. Con gli sviluppi il problema diventa un'operazione fra polinomi, da fare con carta e pazienza: si scrive ciascuna funzione fino alla potenza che serve, si buttano via i termini più piccoli e si guarda che cosa sopravvive. Questa lezione insegna a calcolare così, sapendo in ogni momento che cosa si può trascurare e che cosa va tenuto.

## L'idea in parole {#idea}

::: idea Una scala di grandezze
Per $x$ vicino a zero $x^2$ è molto più piccolo di $x$, e $x^3$ è molto più piccolo di $x^2$. In una somma comanda il gradino più alto presente. Se quello si cancella, comanda il successivo.
:::

Funziona come con il denaro contato in banconote. Se due conti differiscono per qualche migliaio di euro, i centesimi sono irrilevanti. Se le migliaia coincidono si guardano le centinaia, poi le decine. Sviluppare una funzione vuol dire scriverne il conto separando le banconote, e una differenza si decide sul primo taglio in cui i due conti sono diversi.

L'analogia ha due limiti.

- Fra le banconote il rapporto è fisso. Fra $x$ e $x^2$ il rapporto è $x$, e cresce senza fine avvicinandosi a zero: la gerarchia diventa sempre più netta.
- Cento centesimi fanno un euro. Nessuna quantità fissa di $x^2$ raggiunge $x$, se $x$ è abbastanza vicino a zero.

## L'esperimento guidato {#esperimento}

::: previsione Ordine principale di una somma
Vicino a zero, che cosa resta di $e^x\cos x-1-x$?
( ) un termine in $x^2$
(x) un termine in $x^3$
( ) un termine in $x^4$
( ) niente, è identicamente zero
>>> esito
$\left(1+x+\tfrac{x^2}2+\tfrac{x^3}6\right)\left(1-\tfrac{x^2}2\right)$: i due contributi in $x^2$ sono $\tfrac12$ e $-\tfrac12$ e si cancellano. In $x^3$ restano $\tfrac16-\tfrac12=-\tfrac13$. Quindi $e^x\cos x-1-x\approx-\tfrac{x^3}3$.
:::

::: laboratorio funzioni
{"vista":"taylor","f":"exp(x)*cos(x)","x":[-3,3],"y":[-3,3],"c":0,"grado":1,"punto":0.5,"scelte":[{"nome":"eˣ·cos x","f":"exp(x)*cos(x)","x":[-3,3],"y":[-3,3],"c":0,"grado":1,"punto":0.5},{"nome":"ln(cos x)","f":"ln(cos(x))","x":[-1.4,1.4],"y":[-2,0.5],"c":0,"grado":2,"punto":0.5},{"nome":"sin(tan x)","f":"sin(tan(x))","x":[-1.3,1.3],"y":[-1.4,1.4],"c":0,"grado":1,"punto":0.5}]}
---
Passa dal grado $1$ al $2$: il polinomio cambia? E dal $2$ al $3$? Fai lo stesso con $\ln(\cos x)$. Scrivi su un foglio i coefficienti che leggi sotto il grafico, poi prova a ritrovarli moltiplicando e componendo gli sviluppi noti.
:::

Per $e^x\cos x$ il grado $2$ è uguale al grado $1$: il termine in $x^2$ manca. Per $\ln(\cos x)$ compaiono soltanto potenze pari, $-\tfrac{x^2}2-\tfrac{x^4}{12}$. Il laboratorio li calcola con le derivate; fra poco li troveremo in due righe. Prova anche a confrontare $\sin(\tan x)$ con $\sin x$: il primo ha coefficiente $+\tfrac16$ davanti a $x^3$, il secondo $-\tfrac16$. All'origine le due curve hanno la stessa tangente e si separano subito dopo, una sopra e una sotto: per $x>0$ la prima è la più alta.

## Il formalismo {#formalismo}

::: definizione O piccolo
$g(x)=o(x^n)$ per $x\to0$ significa $\dfrac{g(x)}{x^n}\to0$: $g$ è trascurabile rispetto a $x^n$. Scrivere $f(x)=a_0+a_1x+\dots+a_nx^n+o(x^n)$ significa averne lo **sviluppo** di ordine $n$ in zero.
:::

::: lettura Tre potenze vicino a zero
{"w":412,"h":244,"items":[{"t":"line","p":[31.1,214,235.8,214],"c":"muted","w":1.4},{"t":"line","p":[40,222.9,40,14.6],"c":"muted","w":1.4},{"t":"poly","pts":[[40.0,214.0],[43.0,211.0],[45.9,208.1],[48.9,205.1],[51.9,202.1],[54.8,199.2],[57.8,196.2],[60.8,193.2],[63.7,190.3],[66.7,187.3],[69.7,184.3],[72.6,181.4],[75.6,178.4],[78.6,175.4],[81.5,172.5],[84.5,169.5],[87.5,166.5],[90.4,163.6],[93.4,160.6],[96.4,157.6],[99.3,154.7],[102.3,151.7],[105.3,148.7],[108.2,145.8],[111.2,142.8],[114.2,139.8],[117.1,136.9],[120.1,133.9],[123.1,130.9],[126.0,128.0],[129.0,125.0],[132.0,122.0],[134.9,119.1],[137.9,116.1],[140.9,113.1],[143.8,110.2],[146.8,107.2],[149.8,104.2],[152.7,101.3],[155.7,98.3],[158.7,95.3],[161.6,92.4],[164.6,89.4],[167.6,86.4],[170.5,83.5],[173.5,80.5],[176.5,77.5],[179.4,74.6],[182.4,71.6],[185.4,68.6],[188.3,65.7],[191.3,62.7],[194.3,59.7],[197.2,56.8],[200.2,53.8],[203.2,50.8],[206.1,47.9],[209.1,44.9],[212.1,41.9],[215.0,39.0],[218.0,36.0]],"c":"force","w":3,"parte":"a"},{"t":"rect","p":[268,94.0,30,120.0],"c":"force","r":2,"parte":"a"},{"t":"text","p":[283,234],"s":"x","size":16,"i":true,"c":"force","parte":"a"},{"t":"poly","pts":[[40.0,214.0],[43.0,214.0],[45.9,213.8],[48.9,213.6],[51.9,213.2],[54.8,212.8],[57.8,212.2],[60.8,211.6],[63.7,210.8],[66.7,210.0],[69.7,209.1],[72.6,208.0],[75.6,206.9],[78.6,205.6],[81.5,204.3],[84.5,202.9],[87.5,201.3],[90.4,199.7],[93.4,198.0],[96.4,196.2],[99.3,194.2],[102.3,192.2],[105.3,190.1],[108.2,187.8],[111.2,185.5],[114.2,183.1],[117.1,180.6],[120.1,178.0],[123.1,175.2],[126.0,172.4],[129.0,169.5],[132.0,166.5],[134.9,163.4],[137.9,160.2],[140.9,156.8],[143.8,153.4],[146.8,149.9],[149.8,146.3],[152.7,142.6],[155.7,138.8],[158.7,134.9],[161.6,130.9],[164.6,126.8],[167.6,122.6],[170.5,118.3],[173.5,113.9],[176.5,109.4],[179.4,104.8],[182.4,100.1],[185.4,95.3],[188.3,90.4],[191.3,85.4],[194.3,80.3],[197.2,75.1],[200.2,69.8],[203.2,64.4],[206.1,58.9],[209.1,53.4],[212.1,47.7],[215.0,41.9],[218.0,36.0]],"c":"force2","w":3,"parte":"b"},{"t":"rect","p":[312,202.0,30,12.0],"c":"force2","r":2,"parte":"b"},{"t":"text","p":[327,234],"s":"x²","size":16,"i":true,"c":"force2","parte":"b"},{"t":"poly","pts":[[40.0,214.0],[43.0,214.0],[45.9,214.0],[48.9,214.0],[51.9,213.9],[54.8,213.9],[57.8,213.8],[60.8,213.7],[63.7,213.6],[66.7,213.4],[69.7,213.2],[72.6,212.9],[75.6,212.6],[78.6,212.2],[81.5,211.7],[84.5,211.2],[87.5,210.6],[90.4,210.0],[93.4,209.2],[96.4,208.3],[99.3,207.4],[102.3,206.4],[105.3,205.2],[108.2,204.0],[111.2,202.6],[114.2,201.1],[117.1,199.5],[120.1,197.8],[123.1,195.9],[126.0,193.9],[129.0,191.8],[132.0,189.5],[134.9,187.0],[137.9,184.4],[140.9,181.6],[143.8,178.7],[146.8,175.6],[149.8,172.3],[152.7,168.8],[155.7,165.1],[158.7,161.3],[161.6,157.2],[164.6,152.9],[167.6,148.5],[170.5,143.8],[173.5,138.9],[176.5,133.8],[179.4,128.4],[182.4,122.9],[185.4,117.0],[188.3,111.0],[191.3,104.7],[194.3,98.1],[197.2,91.3],[200.2,84.2],[203.2,76.9],[206.1,69.3],[209.1,61.4],[212.1,53.2],[215.0,44.8],[218.0,36.0]],"c":"force3","w":3,"parte":"c"},{"t":"rect","p":[356,212.8,30,1.2],"c":"force3","r":2,"parte":"c"},{"t":"text","p":[371,234],"s":"x³","size":16,"i":true,"c":"force3","parte":"c"},{"t":"line","p":[256,214,400,214],"c":"muted","w":1.4},{"t":"text","p":[328,78],"s":"in x = 0,1","size":14.5,"c":"muted"},{"t":"text","p":[218,234],"s":"1","size":15,"c":"muted"},{"t":"text","p":[95.6,140.4],"s":"x","size":17,"c":"force","i":true,"parte":"a"},{"t":"text","p":[143.5,134.5],"s":"x²","size":17,"c":"force2","i":true,"parte":"b"},{"t":"text","p":[186.2,155.6],"s":"x³","size":17,"c":"force3","i":true,"parte":"c"}]}
---
$$\parte{a}{x}\;\gg\;\parte{b}{x^2}\;\gg\;\parte{c}{x^3}\qquad(x\to0^+)$$

[a] $x$ : in $0{,}1$ vale un decimo
[b] $x^2$ : in $0{,}1$ vale un centesimo
[c] $x^3$ : in $0{,}1$ vale un millesimo: sul disegno è già l'asse
:::

::: legge Algebra degli sviluppi
Se $f$ e $g$ hanno uno sviluppo di ordine $n$, lo hanno anche somma e prodotto: si opera sui polinomi e si scartano le potenze oltre $x^n$. Se $g(0)=0$, lo sviluppo di $f(g(x))$ si ottiene mettendo quello di $g$ dentro quello di $f$. Lo sviluppo di un dato ordine è unico.
:::

L'aritmetica degli o piccoli è la contabilità di ciò che si trascura, e si legge da sinistra a destra: $o(x^2)+o(x^3)=o(x^2)$, $x\cdot o(x^2)=o(x^3)$, $o(x^2)\cdot o(x^3)=o(x^5)$. Sottrarre due $o(x^2)$ dà ancora un $o(x^2)$, in generale diverso da zero: sono due quantità differenti con lo stesso nome.

Per un limite della forma $\tfrac00$ si procede così.

1. Si sviluppa il denominatore fino al primo termine che sopravvive, per esempio $x^3$.
2. Si sviluppa il numeratore fino allo stesso ordine, scrivendo $+o(x^3)$.
3. Si divide per la potenza comune. Il limite è il rapporto dei coefficienti.

Se il numeratore, a quell'ordine, si cancella del tutto, il limite è zero; se ha un termine di ordine più basso, il limite è infinito.

L'esempio più semplice è $\tfrac{x-\sin x}{x^3}$. Il denominatore è già una potenza, di ordine $3$. Al numeratore $x-\left(x-\tfrac{x^3}6+o(x^3)\right)=\tfrac{x^3}6+o(x^3)$. Dividendo si ottiene $\tfrac16+o(1)$: il simbolo $o(1)$ indica una quantità che tende a zero, e il limite è $\tfrac16$.

Fuori dallo zero si cambia variabile. Attorno a $c$ si pone $t=x-c$; per $x\to\infty$ si pone $t=\tfrac1x$, che tende a zero, e si raccoglie la potenza più grande. Così $\sqrt{x^2+x}=x\sqrt{1+t}$ si sviluppa come tutte le altre, e il risultato dice anche a quale retta il grafico si avvicina: $x+\tfrac12$.

Due scorciatoie fanno risparmiare molti conti. La prima è la **parità**: se $f$ è pari mancano le potenze dispari, se è dispari mancano le pari, e un controllo a colpo d'occhio smaschera gli errori. La seconda è **contare prima di calcolare**: in $\sin(\tan x)$ all'ordine $3$ basta conoscere $\tan x=x+\tfrac{x^3}3$, perché ogni altra potenza produce termini oltre $x^3$.

Lo stesso ragionamento chiude il criterio che nella stazione sulle derivate taceva. Se in $c$ le derivate sono nulle fino alla $(n-1)$-esima e $f^{(n)}(c)\neq0$, allora $f(x)-f(c)\approx\tfrac{f^{(n)}(c)}{n!}(x-c)^n$. Con $n$ pari il segno è costante: minimo se $f^{(n)}(c)>0$, massimo se è negativa. Con $n$ dispari il segno cambia: un flesso orizzontale.

::: approfondimento Confronto con la regola di de l'Hôpital
La regola di de l'Hôpital calcola un limite $\tfrac00$ derivando numeratore e denominatore. È uno sviluppo fatto un gradino alla volta: ogni applicazione toglie una potenza di $x$ a entrambi. Per $\tfrac{x-\sin x}{x^3}$ servono tre passaggi, ognuno con la verifica che la forma sia ancora indeterminata. Con lo sviluppo $\sin x=x-\tfrac{x^3}6+o(x^3)$ il risultato $\tfrac16$ si legge. Quando le funzioni sono composte la differenza diventa grande: le derivate si allungano a ogni passo, i polinomi si accorciano. La regola porta il nome del marchese che la pubblicò nel 1696, nel primo manuale di calcolo differenziale; l'aveva trovata Johann Bernoulli, che lui pagava per le sue lezioni. Resta comoda quando il rapporto è semplice e le derivate si scrivono a vista, come in $\tfrac{\ln x}{x-1}$ per $x\to1$; negli altri casi conviene chiedersi prima quale potenza comanda, e lo sviluppo lo dice subito.
:::

## Le dimostrazioni {#dimostrazione}

**Unicità.** Se $a_0+\dots+a_nx^n+o(x^n)=b_0+\dots+b_nx^n+o(x^n)$, facendo tendere $x$ a zero si ha $a_0=b_0$. Tolti i due termini e divisi entrambi i lati per $x$, lo stesso ragionamento dà $a_1=b_1$, e così via. $\square$

**Il prodotto.** Sia $f=P+o(x^n)$ e $g=Q+o(x^n)$. Allora $fg=PQ+P\,o(x^n)+Q\,o(x^n)+o(x^n)o(x^n)$. $P$ e $Q$ restano limitati vicino a zero, quindi ogni termine dopo il primo è $o(x^n)$; in $PQ$ le potenze oltre $x^n$ sono anch'esse $o(x^n)$. $\square$

Per l'unicità, uno sviluppo trovato con qualunque mezzo è quello di Taylor: calcolare le derivate diventa superfluo.

## Esempi svolti {#esempi}

::: esempio Sviluppo di $\ln(\cos x)$
Sviluppare $\ln(\cos x)$ fino a $x^4$.

**La funzione interna.** $\cos x=1+u$ con $u=-\tfrac{x^2}2+\tfrac{x^4}{24}+o(x^4)$, che in zero vale $0$.

**La funzione esterna.** $\ln(1+u)=u-\tfrac{u^2}2+o(u^2)$. Basta il secondo ordine, perché $u^3$ comincia da $x^6$.

**I conti.** $u^2=\tfrac{x^4}4+o(x^4)$, quindi $-\tfrac{x^2}2+\tfrac{x^4}{24}-\tfrac{x^4}8=-\tfrac{x^2}2-\tfrac{x^4}{12}$.

**La prova.** In $x=0{,}3$: $-0{,}045675$ contro $-0{,}045692$.
:::

::: esempio Limite di un quoziente di infinitesimi
$\displaystyle\lim_{x\to0}\frac{e^x-e^{-x}-2x}{x-\sin x}$

**Il denominatore.** $\tfrac{x^3}6+o(x^3)$: si lavora all'ordine $3$.

**Il numeratore.** $e^x-e^{-x}=2x+\tfrac{x^3}3+o(x^3)$; tolto $2x$ resta $\tfrac{x^3}3+o(x^3)$.

**Il rapporto.** $\tfrac{1/3}{1/6}=2$. Con la calcolatrice, in $x=0{,}1$ si ottiene $2{,}002$.
:::

::: esempio Forma indeterminata $\infty-\infty$
$\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+x}-x\right)$

**Raccogliere.** $x\left(\sqrt{1+\tfrac1x}-1\right)$: la quantità piccola è $t=\tfrac1x$.

**Sviluppare.** $\sqrt{1+t}-1=\tfrac t2-\tfrac{t^2}8+o(t^2)$.

**Il risultato.** $x\left(\tfrac1{2x}-\tfrac1{8x^2}+\dots\right)=\tfrac12-\tfrac1{8x}+\dots\to\tfrac12$. Il secondo termine racconta come ci si arriva: dal basso, con uno scarto che a $x=100$ è circa un millesimo.
:::

::: esempio Confronto locale fra due funzioni
Vicino a zero, quale è più grande fra $\cos x$ e $e^{-x^2/2}$?

**Gli sviluppi.** $\cos x=1-\tfrac{x^2}2+\tfrac{x^4}{24}+o(x^4)$; $e^{-x^2/2}=1-\tfrac{x^2}2+\tfrac{x^4}8+o(x^4)$.

**Il confronto.** Coincidono fino al secondo ordine, e decide $x^4$: $e^{-x^2/2}-\cos x\approx\tfrac{x^4}{12}>0$. La campana sta sopra, da entrambi i lati. In $x=1$ i valori sono $0{,}6065$ e $0{,}5403$.
:::

Il programma moltiplica e compone gli sviluppi come liste di frazioni esatte, e risponde alla domanda iniziale.

```python Sviluppi con le frazioni
from fractions import Fraction as F
from math import factorial

N = 7

def per(a, b):
    c = [F(0)] * (N + 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b[: N + 1 - i]):
            c[i + j] += x * y
    return c

def dentro(f, g):
    s = [F(0)] * (N + 1)
    for a in reversed(f):
        s = per(s, g)
        s[0] += a
    return s

sin = [F([0, 1, 0, -1][k % 4], factorial(k)) for k in range(N + 1)]
tan = [F(0), F(1), F(0), F(1, 3), F(0), F(2, 15), F(0), F(17, 315)]
a, b = dentro(sin, tan), dentro(tan, sin)
print("sin(tan x):", *a[1::2])
print("tan(sin x):", *b[1::2])
print("differenza:", *[p - q for p, q in zip(a, b)][1::2])
>>> uscita
sin(tan x): 1 1/6 -1/40 -55/1008
tan(sin x): 1 1/6 -1/40 -107/5040
differenza: 0 0 0 -1/30
```

Le due funzioni coincidono fino a $x^6$ e si separano alla settima potenza: $\sin(\tan x)-\tan(\sin x)\approx-\tfrac{x^7}{30}$. Per $x>0$ piccolo la seconda è più grande.

## Gli errori tipici {#errori}

::: errore Ordine di sviluppo insufficiente
In $\tfrac{x-\sin x}{x^3}$ mettere $\sin x\approx x$ dà $\tfrac0{x^3}$ e sembra dire zero. L'informazione sta nel termine buttato via. Prima di sostituire si guarda l'ordine del denominatore.
:::

::: errore Composizione con valore iniziale non nullo
Lo sviluppo di $e^u$ in zero serve per $u$ piccolo. Per $e^{\cos x}$ si raccoglie: $e\cdot e^{\cos x-1}$, e ora l'esponente tende a zero.
:::

::: errore Cancellazione dei simboli di o piccolo
$o(x^2)-o(x^2)$ resta $o(x^2)$. Ogni simbolo sta per una quantità ignota: due ignoti differenti hanno una differenza ignota.
:::

## Esercizi {#esercizi}

::: esercizio Sviluppi di prodotti e composizioni [base]
Sviluppa fino a $x^3$: $\dfrac{\sin x}{1-x}$ e $\sqrt{1+2x}$.
>>> soluzione
**Il primo.** $\left(x-\tfrac{x^3}6\right)(1+x+x^2)=x+x^2+\tfrac56x^3+o(x^3)$.
---
**Il secondo.** $\sqrt{1+u}=1+\tfrac u2-\tfrac{u^2}8+\tfrac{u^3}{16}$ con $u=2x$: $1+x-\tfrac{x^2}2+\tfrac{x^3}2$.
:::

::: esercizio Limiti con sviluppi di ordine due e tre [base]
Calcola $\lim_{x\to0}\dfrac{\ln(1+x)-x}{x^2}$ e $\lim_{x\to0}\dfrac{\tan x-\sin x}{x^3}$.
>>> soluzione
**Il primo.** $\dfrac{-x^2/2+o(x^2)}{x^2}\to-\dfrac12$.
---
**Il secondo.** $\tan x=x+\tfrac{x^3}3+o(x^3)$, quindi $\tfrac13+\tfrac16=\tfrac12$.
:::

::: esercizio Forma indeterminata $1^\infty$ con gli sviluppi [medio]
Calcola $\lim_{x\to0}(\cos x)^{1/x^2}$.
>>> soluzione
**Il logaritmo.** $(\cos x)^{1/x^2}=e^{\ln(\cos x)/x^2}$.
---
**Lo sviluppo.** $\tfrac{\ln(\cos x)}{x^2}=-\tfrac12+o(1)$.
---
**Il risultato.** $e^{-1/2}\approx0{,}6065$. In $x=0{,}1$ la calcolatrice dà $0{,}6060$.
:::

::: esercizio Natura di un punto stazionario [medio]
Decidi se in $0$ la funzione $f(x)=x^2-2+2\cos x$ ha un massimo, un minimo o un flesso.
>>> soluzione
**Lo sviluppo.** $2\cos x=2-x^2+\tfrac{x^4}{12}+o(x^4)$, quindi $f(x)=\tfrac{x^4}{12}+o(x^4)$.
---
**La lettura.** Prima potenza pari e coefficiente positivo: minimo, con $f(0)=0$. Le derivate seconda e terza sono nulle, e il criterio della derivata seconda taceva.
:::

::: esercizio Convergenza quadratica del metodo di Newton [avanzato]
Sia $f(r)=0$ con $f'(r)\neq0$, e $e_n=x_n-r$ l'errore del metodo di Newton. Sviluppa $f$ e $f'$ attorno a $r$ e mostra che $e_{n+1}\approx\dfrac{f''(r)}{2f'(r)}\,e_n^2$.
>>> soluzione
**Gli sviluppi.** Con $e=e_n$: $f(x_n)=f'(r)e+\tfrac12f''(r)e^2+o(e^2)$, $f'(x_n)=f'(r)+f''(r)e+o(e)$.
---
**Il rapporto.** Posto $k=\tfrac{f''(r)}{f'(r)}$: $\tfrac{f(x_n)}{f'(x_n)}=e\left(1+\tfrac k2e\right)(1-ke)+o(e^2)=e-\tfrac k2e^2+o(e^2)$.
---
**La conclusione.** $e_{n+1}=e-\tfrac f{f'}=\tfrac k2e^2+o(e^2)$: a ogni passo le cifre esatte circa raddoppiano, come si era visto calcolando le radici.
:::

## Hai capito? {#domande}

::: domanda Scelta dell'ordine di sviluppo
Il denominatore di un limite è $x\,(1-\cos x)$. A quale ordine va sviluppato il numeratore?
( ) Al primo. | $x$ è soltanto un fattore: l'altro comincia da $x^2$.
( ) Al secondo. | È l'ordine di $1-\cos x$, e manca il fattore $x$.
(x) Al terzo. | $x\cdot\tfrac{x^2}2=\tfrac{x^3}2$: servono i termini fino a $x^3$.
:::

::: domanda Termini trascurabili
Per $x\to0$ quale di queste quantità è $o(x^2)$?
( ) $5x^2$ | Diviso per $x^2$ dà $5$.
(x) $1000\,x^3$ | Diviso per $x^2$ dà $1000x$, che tende a zero: il fattore grande è irrilevante.
( ) $x\sin x$ | È equivalente a $x^2$.
:::

::: domanda Comportamento locale da uno sviluppo
Attorno a zero $f(x)=3-2x^5+o(x^5)$. In zero $f$ ha:
( ) Un massimo, perché il coefficiente è negativo. | Conta anche la parità: $-2x^5$ è positivo a sinistra e negativo a destra.
(x) Un flesso con tangente orizzontale. | La prima potenza presente è dispari: la funzione scende prima e dopo.
( ) Un punto in cui la derivata manca. | La derivata esiste e vale zero, perché manca il termine in $x$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $o(x^n)$ è il nome di tutto ciò che si può trascurare all'ordine $n$.
- Gli sviluppi si sommano, si moltiplicano e si compongono come polinomi.
- Nei limiti l'ordine lo decide il denominatore.
- La prima potenza che sopravvive dice la forma: pari un estremo, dispari un flesso.
:::

**Prima di questa lezione**: [Resto di Lagrange](unit:formula-di-taylor-2).

**Dopo questa lezione**: [Derivate numeriche ed errori di arrotondamento](unit:formula-di-taylor-4).

**Per approfondire**: M. Bramanti, C. D. Pagani e S. Salsa, *Analisi matematica 1*, il capitolo sulla formula di Taylor; V. I. Arnold, *Huygens and Barrow, Newton and Hooke*, dove compare, insieme alle funzioni inverse, il confronto di apertura.
