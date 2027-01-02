---
unit: funzioni-di-piu-variabili-4
titolo: Propagazione delle incertezze e retropropagazione
sottotitolo: Il gradiente nei laboratori di misura, nelle reti neurali e nelle equazioni della fisica
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Gradiente di una rete neurale
Una rete neurale che riconosce immagini ha milioni di numeri regolabili, i pesi. Mostra un errore, e bisogna sapere in quale verso girare ciascuna manopola per ridurlo. Provarle una alla volta richiederebbe un milione di calcoli completi per un solo aggiustamento. Le reti si addestrano perché esiste un modo di conoscere tutte le derivate parziali al prezzo di due calcoli. Qual è?
:::

È la regola della catena, percorsa al contrario. Lo stesso gradiente che guida un escursionista fa da motore all'intelligenza artificiale, dice a un fisico quale strumento migliorare, trova i contorni in una fotografia e spinge il calore dal caldo al freddo. In questa lezione vediamo quattro mestieri di un solo oggetto, e per ciascuno il punto in cui bisogna stare attenti.

## L'idea in parole {#idea}

::: idea Chiedere al risultato di chi è la colpa
Per conoscere l'effetto di ogni ingresso su un risultato si può partire dagli ingressi, uno per volta. Oppure si parte dal risultato e si risale: quanto dipende dal passaggio precedente, quanto quello dipende dal precedente ancora. In un'unica risalita si incontrano tutti gli ingressi.
:::

Si pensi a una ditta con mille reparti e un bilancio in perdita. Cambiare un reparto alla volta e rifare il bilancio richiede mille prove. Un revisore parte dalla perdita e la distribuisce all'indietro: tanto alla vendita, tanto alla produzione; e la quota della produzione, a sua volta, tanto a ogni linea. Con un solo giro ogni reparto sa quanto pesa.

Il risparmio dipende dalla forma del problema: molti ingressi e un solo risultato. È il caso di quasi ogni addestramento, dove il risultato è un errore da ridurre.

L'analogia ha due limiti.

- In una ditta la colpa è un'opinione. Qui è una derivata, un numero esatto, che vale per variazioni piccole attorno alla situazione presente.
- Ripartire una perdita lascia la somma uguale. Con le derivate nessuna torta va divisa, e possono essere tutte grandi, o tutte quasi nulle.

## L'esperimento guidato {#esperimento}

::: previsione Legge di Fourier del calore
Una piastra è calda al centro e fredda ai bordi. In un punto il gradiente della temperatura è $\nabla T$. Il calore scorre:
( ) nella direzione di $\nabla T$
(x) nella direzione opposta
( ) lungo la curva di livello
>>> esito
$\nabla T$ punta verso il più caldo. Il calore va dal caldo al freddo per la via più ripida: $\mathbf q=-k\nabla T$, la legge di Fourier. Lungo una linea di uguale temperatura il flusso è zero.
:::

::: laboratorio livelli
{"vista":"gradiente","f":"100*exp(-(x^2+y^2)/2)","x":[-3,3],"x0":1,"y0":0.7,"libera":false,"scelte":[{"nome":"macchia calda","f":"100*exp(-(x^2+y^2)/2)","x":[-3,3],"x0":1,"y0":0.7,"libera":false},{"nome":"piastra a regime","f":"50+5*x*y","x":[-3,3],"x0":1,"y0":0.7,"libera":false},{"nome":"bordo in una foto","f":"arctan(6*(y-x/2))","x":[-3,3],"x0":0,"y0":0.6,"libera":false}]}
---
Nella macchia calda cerca il punto in cui il gradiente è più lungo: è al centro? Nella piastra a regime cerca un massimo all'interno della figura. Nella fotografia, dove $f$ è la luminosità, segui la lunghezza del gradiente attraversando il bordo.
:::

Al centro della macchia il gradiente è zero, e il flusso è massimo a distanza $1$, dove il profilo ha il flesso. La piastra a regime è priva di massimi interni: il punto più caldo sta sempre sul bordo. Nella fotografia il gradiente è lungo soltanto in una striscia sottile, e punta di traverso al contorno: cercare i gradienti lunghi è il modo in cui un programma trova i bordi.

## Il formalismo {#formalismo}

::: legge Propagazione delle incertezze
Se $z=f(x,y)$ e le misure di $x$ e $y$ hanno incertezze casuali indipendenti $\sigma_x$ e $\sigma_y$, piccole,

$$\sigma_z^2\approx\left(f_x\,\sigma_x\right)^2+\left(f_y\,\sigma_y\right)^2.$$
:::

Nella lezione precedente si sommavano i casi peggiori. Quando gli errori sono casuali e indipendenti è improbabile che si alleino, e si sommano i **quadrati**, come i cateti di un triangolo. La conseguenza pratica: il contributo più grande domina, e migliorare gli altri è quasi inutile.

**La retropropagazione.** Un calcolo complesso è una catena di operazioni elementari. Si percorre una prima volta in avanti, annotando i valori. Poi si torna indietro: per ogni quantità intermedia $u$ si calcola $\bar u=\tfrac{\partial E}{\partial u}$, la derivata del risultato finale, a partire da quelle dei nodi che la usano.

::: lettura Un neurone, andata e ritorno
{"w":412,"h":220,"items":[{"t":"arrow","p":[72,62,124,62],"c":"force2","w":3,"parte":"a"},{"t":"arrow","p":[124,158,72,158],"c":"force","w":3,"parte":"r"},{"t":"arrow","p":[180,62,232,62],"c":"force2","w":3,"parte":"a"},{"t":"arrow","p":[232,158,180,158],"c":"force","w":3,"parte":"r"},{"t":"arrow","p":[288,62,340,62],"c":"force2","w":3,"parte":"a"},{"t":"arrow","p":[340,158,288,158],"c":"force","w":3,"parte":"r"},{"t":"rect","p":[21.0,42,46,40],"c":"body","r":9,"parte":"a"},{"t":"text","p":[44,68],"s":"w","c":"force2","size":19,"i":true,"parte":"a"},{"t":"rect","p":[21.0,138,46,40],"c":"body","r":9,"parte":"r"},{"t":"text","p":[44,164],"s":"w̄","c":"force","size":19,"i":true,"parte":"r"},{"t":"rect","p":[129.0,42,46,40],"c":"body","r":9,"parte":"a"},{"t":"text","p":[152,68],"s":"z","c":"force2","size":19,"i":true,"parte":"a"},{"t":"rect","p":[129.0,138,46,40],"c":"body","r":9,"parte":"r"},{"t":"text","p":[152,164],"s":"z̄","c":"force","size":19,"i":true,"parte":"r"},{"t":"rect","p":[237.0,42,46,40],"c":"body","r":9,"parte":"a"},{"t":"text","p":[260,68],"s":"a","c":"force2","size":19,"i":true,"parte":"a"},{"t":"rect","p":[237.0,138,46,40],"c":"body","r":9,"parte":"r"},{"t":"text","p":[260,164],"s":"ā","c":"force","size":19,"i":true,"parte":"r"},{"t":"rect","p":[345.0,42,46,40],"c":"body","r":9,"parte":"a"},{"t":"text","p":[368,68],"s":"E","c":"force2","size":19,"i":true,"parte":"a"},{"t":"rect","p":[345.0,138,46,40],"c":"body","r":9,"parte":"r"},{"t":"text","p":[368,164],"s":"1","c":"force","size":19,"i":true,"parte":"r"},{"t":"text","p":[206,24],"s":"avanti: i valori","c":"force2","size":15.5,"parte":"a"},{"t":"text","p":[206,206],"s":"indietro: le derivate di E","c":"force","size":15.5,"parte":"r"},{"t":"text","p":[98,50],"s":"x","c":"force2","size":15,"i":true,"parte":"a"},{"t":"text","p":[206,50],"s":"σ","c":"force2","size":15,"i":true,"parte":"a"},{"t":"text","p":[98,146],"s":"x","c":"force","size":15,"i":true,"parte":"r"},{"t":"text","p":[206,146],"s":"σ′","c":"force","size":15,"i":true,"parte":"r"},{"t":"text","p":[314,146],"s":"2(a−t)","c":"force","size":14,"parte":"r"}]}
---
$$\parte{a}{z=wx+b,\;\;a=\sigma(z),\;\;E=(a-t)^2}\qquad\parte{r}{\bar a=2(a-t),\;\;\bar z=\bar a\,\sigma'(z),\;\;\bar w=\bar z\,x}$$

[a] $z,a,E$ : in avanti si calcolano i valori e si conservano
[r] $\bar a,\bar z,\bar w$ : all'indietro ogni derivata è quella del nodo dopo, per il rapporto locale
:::

Ogni operazione conosce soltanto la propria derivata: una somma passa il valore uguale a entrambi gli ingressi, un prodotto lo scambia con il peso dell'altro fattore. Il costo totale è di poche volte quello del calcolo in avanti, qualunque sia il numero dei pesi.

**Equazioni alle derivate parziali.** Quando una legge lega le derivate di una funzione di più variabili, descrive un campo. Le tre più famose si distinguono per una sola derivata, e raccontano mondi diversi. Con $\Delta u=u_{xx}+u_{yy}$, il **laplaciano**:

| Equazione | Nome | Che cosa fa |
|---|---|---|
| $u_t=k\,\Delta u$ | del calore | liscia, dimentica i dettagli |
| $u_{tt}=c^2\Delta u$ | delle onde | trasporta, conserva la forma |
| $\Delta u=0$ | di Laplace | equilibrio: ogni punto è la media dei vicini |

Il laplaciano misura quanto un punto differisce dalla media di chi gli sta attorno. Se è più freddo dei vicini, $\Delta u>0$ e si scalda. All'equilibrio la differenza è zero ovunque, e per questo la piastra a regime è priva di massimi interni: un massimo supererebbe la media dei vicini.

::: approfondimento Storia della retropropagazione
Percorrere la catena all'indietro è un'idea che molti hanno avuto. Seppo Linnainmaa la descrisse nel 1970 nella sua tesi a Helsinki, per stimare come si accumulano gli errori di arrotondamento. Paul Werbos propose nel 1974 di usarla per addestrare modelli. Nel 1986 David Rumelhart, Geoffrey Hinton e Ronald Williams mostrarono in un breve articolo che con essa una rete a più strati impara rappresentazioni utili, e il metodo divenne popolare con il nome di retropropagazione. Restava lento per i calcolatori di allora. Venticinque anni più tardi le schede grafiche, nate per i videogiochi, fecero il resto. Oggi ogni libreria di apprendimento automatico contiene un derivatore che costruisce da solo il percorso di ritorno, qualunque programma gli si dia.
:::

## Le dimostrazioni {#dimostrazione}

**La somma dei quadrati.** Al primo ordine $z-f(\mu_x,\mu_y)\approx f_x\,(x-\mu_x)+f_y\,(y-\mu_y)$. La varianza di una somma di variabili indipendenti è la somma delle varianze, e un fattore costante esce al quadrato: $\sigma_z^2\approx f_x^2\sigma_x^2+f_y^2\sigma_y^2$. Se le misure sono correlate si aggiunge il termine $2f_xf_y\,\mathrm{Cov}(x,y)$. $\square$

**Il laplaciano e la media.** Con lo sviluppo di Taylor al secondo ordine nei quattro punti a distanza $h$, i termini di primo grado si cancellano a coppie:

$$\frac{u(x+h,y)+u(x-h,y)+u(x,y+h)+u(x,y-h)}4-u(x,y)=\frac{h^2}4\,\Delta u+o(h^2).\qquad\square$$

## Esempi svolti {#esempi}

::: esempio Contributi all'incertezza di una misura
Si misura $g$ con un pendolo: $\ell=1{,}000\pm0{,}002$ m, $T=2{,}007\pm0{,}005$ s, $g=\tfrac{4\pi^2\ell}{T^2}$.

**Il valore.** $g=9{,}80$ m/s².

**I contributi relativi.** Da $\ell$ lo $0{,}20\%$. Da $T$ il doppio di $\tfrac{0{,}005}{2{,}007}$, cioè lo $0{,}50\%$, per via dell'esponente.

**Il totale.** $\sqrt{0{,}20^2+0{,}50^2}=0{,}54\%$, quindi $\pm0{,}05$. Un righello perfetto porterebbe a $0{,}50\%$, un guadagno minimo. Conviene cronometrare dieci oscillazioni: l'errore su $T$ si divide per dieci.
:::

::: esempio Retropropagazione su due neuroni
$a=\sigma(w_1x+b_1)$, $y=\sigma(w_2a+b_2)$, $E=(y-t)^2$, con $\sigma(z)=\tfrac1{1+e^{-z}}$ e $\sigma'=\sigma(1-\sigma)$. Valori: $x=2$, $t=1$, $w_1=0{,}5$, $b_1=0{,}1$, $w_2=-1{,}2$, $b_2=0{,}3$.

**Avanti.** $z_1=1{,}1$, $a=0{,}750$; $z_2=-0{,}600$, $y=0{,}354$; $E=0{,}417$.

**Indietro.** $\bar z_2=2(y-t)\,y(1-y)=-0{,}295$. Quindi $\bar b_2=-0{,}295$ e $\bar w_2=\bar z_2\,a=-0{,}222$. Poi $\bar z_1=\bar z_2\,w_2\,a(1-a)=0{,}066$, $\bar b_1=0{,}066$, $\bar w_1=\bar z_1x=0{,}133$.

**L'uso.** Per ridurre $E$ ogni peso si muove contro la sua derivata: $w_2$ e $b_2$ aumentano, $w_1$ e $b_1$ diminuiscono.
:::

Il programma ripete il conto e lo confronta con le differenze finite, che è il controllo da fare sempre su un gradiente scritto a mano.

```python Controllare un gradiente
from math import exp

s = lambda z: 1 / (1 + exp(-z))
x, t = 2.0, 1.0

def errore(p):
    w1, b1, w2, b2 = p
    return (s(w2 * s(w1 * x + b1) + b2) - t) ** 2

def gradiente(p):
    w1, b1, w2, b2 = p
    a = s(w1 * x + b1)
    y = s(w2 * a + b2)
    z2 = 2 * (y - t) * y * (1 - y)
    z1 = z2 * w2 * a * (1 - a)
    return [z1 * x, z1, z2 * a, z2]

p = [0.5, 0.1, -1.2, 0.3]
for k, nome in enumerate(("w1", "b1", "w2", "b2")):
    su, giu = p[:], p[:]
    su[k] += 1e-5
    giu[k] -= 1e-5
    prova = (errore(su) - errore(giu)) / 2e-5
    print(f"{nome}: {gradiente(p)[k]:+.6f}  {prova:+.6f}")

for giro in range(2000):
    p = [v - 0.5 * g for v, g in zip(p, gradiente(p))]
print(f"errore dopo 2000 passi: {errore(p):.5f}")
>>> uscita
w1: +0.132855  +0.132855
b1: +0.066427  +0.066427
w2: -0.221655  -0.221655
b2: -0.295438  -0.295438
errore dopo 2000 passi: 0.00020
```

Le due colonne coincidono: la prima è costata un'andata e un ritorno, la seconda otto calcoli completi per quattro pesi.

## Gli errori tipici {#errori}

::: errore Somma diretta di errori indipendenti
Per errori indipendenti $\sigma_z=\sqrt{(f_x\sigma_x)^2+(f_y\sigma_y)^2}$. La somma semplice è il caso peggiore, e serve quando si vuole una garanzia.
:::

::: errore Contributi di una grandezza usata due volte
Se un peso entra in due punti della rete, la sua derivata è la **somma** dei contributi dei due percorsi. Sovrascrivere il primo con il secondo è l'errore più frequente nei programmi scritti a mano.
:::

::: errore Gradiente piccolo e qualità del risultato
Con $\sigma$ molto vicina a $0$ o a $1$ la sua derivata è quasi zero, e il segnale si spegne risalendo gli strati. La rete smette di imparare anche se sbaglia molto.
:::

## Esercizi {#esercizi}

::: esercizio Incertezza sulla densità di un cubo [base]
Un cubo ha massa $m=540\pm2$ g e lato $\ell=5{,}00\pm0{,}05$ cm. Trova la densità e la sua incertezza. Quale misura conviene migliorare?
>>> soluzione
**Il valore.** $\rho=\tfrac{540}{125}=4{,}32$ g/cm³.
---
**I contributi.** Massa: $0{,}37\%$. Lato: $3\cdot1\%=3\%$, per l'esponente $3$.
---
**Il totale.** $3{,}0\%$, cioè $\pm0{,}13$ g/cm³. La bilancia è già ottima: serve un calibro migliore.
:::

::: esercizio Direzione del flusso di calore [base]
$T=100-x^2-4y^2$ in gradi, con $x,y$ in centimetri. In quale direzione scorre il calore in $(3,1)$, e dove è più intenso il flusso fra $(3,1)$ e $(1,2)$?
>>> soluzione
**Il gradiente.** $(-2x,-8y)$: in $(3,1)$ vale $(-6,-8)$. Il calore va verso $(6,8)$, cioè $(0{,}6;\,0{,}8)$.
---
**Il confronto.** In $(3,1)$ la lunghezza è $10$ gradi al centimetro, in $(1,2)$ è $\sqrt{4+256}=16{,}1$: lì il flusso è più intenso, benché il punto sia più vicino al centro.
:::

::: esercizio Equazione di Laplace su una griglia [medio]
Quattro punti interni di una piastra quadrata, disposti a quadrato, hanno ciascuno due vicini interni e due sul bordo. Il bordo superiore è a $100$ gradi, gli altri a $0$. Trova le temperature all'equilibrio.
>>> soluzione
**La simmetria.** I due punti alti hanno la stessa temperatura $a$, i due bassi $b$.
---
**Le medie.** $4a=100+0+a+b$ e $4b=0+0+a+b$.
---
**La soluzione.** Dalla seconda $a=3b$; nella prima $9b=100+b$, quindi $b=12{,}5$ e $a=37{,}5$. Con molti punti si ottiene un grande sistema lineare: così si calcola il calore in un pezzo di motore.
:::

::: esercizio Soluzione dell'equazione del calore [medio]
Verifica che $u(x,t)=\tfrac1{\sqrt t}\,e^{-x^2/4t}$ risolve $u_t=u_{xx}$ per $t>0$.
>>> soluzione
**In t.** $u_t=u\left(-\tfrac1{2t}+\tfrac{x^2}{4t^2}\right)$.
---
**In x.** $u_x=-\tfrac x{2t}u$, $u_{xx}=-\tfrac1{2t}u+\tfrac{x^2}{4t^2}u$. Uguali.
---
**La lettura.** È una campana la cui larghezza cresce come $\sqrt t$: per diffondersi due volte più lontano il calore impiega quattro volte tanto.
:::

::: esercizio Costo del calcolo di un gradiente [avanzato]
Un calcolo ha $n$ ingressi, un'uscita e $m$ operazioni, ciascuna con al massimo due operandi. Stima il costo del gradiente con le differenze finite, con la catena percorsa in avanti e con quella all'indietro.
>>> soluzione
**Differenze finite.** Un calcolo per ingresso, più quello di partenza: circa $(n+1)m$, con un errore di troncamento.
---
**In avanti.** Per ogni ingresso si trascinano le derivate di tutte le quantità intermedie: ancora proporzionale a $n\,m$, senza errore di troncamento.
---
**All'indietro.** Una passata in avanti, $m$, e una indietro in cui ogni operazione distribuisce al massimo due contributi, circa $2m$ moltiplicazioni e altrettante somme. Il totale è un piccolo multiplo di $m$, qualunque sia $n$. Il prezzo è la memoria: tutti i valori intermedi vanno conservati.
:::

## Hai capito? {#domande}

::: domanda Combinazione di incertezze in quadratura
In una misura i due contributi all'incertezza sono $3\%$ e $4\%$, indipendenti. Il totale è:
( ) $7\%$ | È il caso peggiore, che errori indipendenti raggiungono di rado.
(x) $5\%$ | $\sqrt{3^2+4^2}$.
( ) $4\%$ | Il più grande domina, e l'altro pesa ancora.
:::

::: domanda Principio del massimo
Una lastra senza sorgenti interne è in equilibrio termico. Il punto più caldo:
( ) È al centro, lontano dai bordi freddi. | Al centro la temperatura è la media dei vicini: superarli tutti è impossibile.
(x) È sul bordo. | Ogni punto interno è la media di quelli attorno.
( ) Può essere ovunque. | Lo sarebbe con una sorgente interna.
:::

::: domanda Convenienza del modo inverso
La retropropagazione conviene rispetto alla catena in avanti quando:
(x) Gli ingressi sono molti e i risultati pochi. | Una sola risalita serve per tutti gli ingressi.
( ) Gli ingressi sono pochi e i risultati molti. | In quel caso conviene partire dagli ingressi.
( ) Le funzioni sono lineari. | La linearità è irrilevante: conta la forma della rete di calcolo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Le incertezze indipendenti si sommano in quadrato, pesate dalle derivate parziali.
- La catena all'indietro dà tutte le derivate di un risultato al prezzo di un'andata e un ritorno.
- Il calore scorre contro il gradiente, e il laplaciano confronta un punto con la media dei vicini.
- Un gradiente scritto a mano si controlla sempre con le differenze finite.
:::

**Prima di questa lezione**: [Regola della catena e derivate seconde](unit:funzioni-di-piu-variabili-3). Per le incertezze: [Covarianza e indipendenza](unit:variabili-congiunte-2).

**Dopo questa lezione**: [Minimi e punti critici](unit:ottimizzazione-libera-e-vincolata-1).

**Per approfondire**: J. R. Taylor, *Introduzione all'analisi degli errori*; D. E. Rumelhart, G. E. Hinton e R. J. Williams, *Learning representations by back-propagating errors*, Nature, 1986.
