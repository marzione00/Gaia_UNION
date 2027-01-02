---
unit: apprendimento-automatico-quantistico-1
titolo: Codifica dei dati
sottotitolo: Scrivere numeri ordinari in uno stato quantistico: tre codifiche, la scala da scegliere e il costo del caricamento
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Caricamento dei dati in uno stato quantistico
Una tabella contiene mille esami del sangue, con dieci misure ciascuno, e per ogni esame si sa se il paziente era malato. Una macchina ordinaria legge i numeri e impara a [classificare](unit:classificazione-1) un esame nuovo. Una macchina quantistica lavora su stati. Prima di imparare qualcosa occorre decidere come un esame diventa uno stato: quanti qubit, quali porte, e che cosa si perde nella traduzione.
:::

Questa scelta si chiama **codifica**, e in un modello quantistico conta più di quanto sembri. Decide quali dati finiscono vicini, quali diventano indistinguibili e quali funzioni il modello saprà rappresentare. Spesso decide anche se il vantaggio sperato svanisce prima di cominciare.

## L'idea in parole {#idea}

::: idea Quadrante di un orologio
Si vuole segnare il numero delle ore trascorse da un evento con la sola lancetta corta di un orologio. Per eventi delle ultime dodici ore funziona benissimo: ore vicine danno posizioni vicine. Dopo tredici ore la lancetta sta dove stava dopo una, e la differenza è perduta. Rimedio: rallentare l'orologio, così che un giro duri un mese. Però adesso due ore di distanza si distinguono appena.
:::

La lancetta è un qubit che gira di un angolo proporzionale al dato, e la velocità dell'orologio è la **scala** della codifica.

L'analogia ha due limiti.

- La lancetta si guarda e mostra l'ora. Un qubit, misurato, risponde $0$ o $1$, e la sua direzione si ricostruisce con molte copie.
- Un orologio porta un numero. Lo stato di $n$ qubit può portarne $2^n$ nelle ampiezze, se si accetta il costo di scriverli.

## L'esperimento guidato {#esperimento}

Nel laboratorio ogni dato $x$ fra $-3$ e $3$ diventa il giro $R_y(wx)$ di un qubit. Una rotazione finale di angolo $\varphi$ sceglie da dove leggere, e la classe prevista è il segno di $\langle Z\rangle$.

::: previsione Classi alternate
I dati arancio e blu si alternano a gruppi di due, cinque gruppi in tutto. Con quale scala un solo qubit li separa tutti?
( ) Con nessuna: un qubit traccia un confine solo.
( ) Con una scala piccola, circa $0{,}5$.
(x) Con una scala intermedia, circa $2{,}4$.
( ) Con qualunque scala, scegliendo bene $\varphi$.
>>> esito
La lettura è un'onda, $\cos(wx-\varphi)$, e cambia segno ogni $\tfrac\pi w$. I gruppi si ripetono ogni $2{,}6$ unità, quindi serve $w\approx\tfrac{2\pi}{2{,}6}\approx2{,}4$. Il confine è unico sulla sfera, e sulla linea dei dati torna molte volte: a decidere è la scala.
:::

::: laboratorio codifiche
{"vista":"angoli","dati":"alterni","scala":0.5,"giro":0,"scelte":[{"nome":"classi alternate","dati":"alterni"},{"nome":"due lati","dati":"lati"},{"nome":"centro e bordi","dati":"centro"}]}
---
Aumenta la scala un decimo alla volta: quanti dati sono classificati bene a $0{,}5$, a $1$, a $2{,}4$, a $5$? Muovi anche il giro. Per quale intervallo di scale tutti e dieci sono al loro posto?
:::

Fra $2{,}1$ e $2{,}8$ esiste sempre un giro che separa tutto. Dieci dati e due manopole: un accordo perfetto che va guardato con sospetto, e provato su [dati nuovi](unit:impostazione-e-validazione-1).

## Il formalismo {#formalismo}

::: definizione Mappa di codifica
Una **mappa di codifica** associa a ogni dato $\vect x$ uno stato $\ket{\phi(\vect x)}=S(\vect x)\ket{0\dots0}$, prodotto da un circuito le cui porte dipendono dal dato.
:::

| codifica | stato | qubit per $N$ numeri | porte |
|---|---|---|---|
| nella base, con $b$ bit | $\ket{x_{Nb-1}\dots x_0}$ | $Nb$ | al più $Nb$ |
| negli angoli | $\bigotimes_jR_y(w_jx_j)\ket0$ | $N$ | $N$ |
| nelle ampiezze | $\tfrac1{\Vert\vect x\Vert}\sum_jx_j\ket j$ | $\log_2N$ | circa $N$ |

La prima serve quando il circuito deve **calcolare** sui dati, come l'[aritmetica modulare di Shor](unit:algoritmo-di-shor-2). La seconda è la più usata nei modelli che imparano. La terza è la più compatta, e la più costosa da preparare.

::: legge Somiglianza nella codifica in angoli
Due dati codificati con la stessa scala $w$ hanno somiglianza

$$|\braket{\phi(\vect x)}{\phi(\vect y)}|^2=\prod_j\cos^2\frac{w(x_j-y_j)}2.$$

Dipende soltanto dalle differenze, e due valori lontani $\tfrac{2\pi}w$ danno lo stesso stato.
:::

::: lettura Dati sulla sfera e lettura
{"w":436,"h":212,"items":[{"t":"line","p":[24,108,212,108],"c":"muted","w":1.8},{"t":"circle","p":[36.400000000000006,108,6],"c":"force","parte":"a"},{"t":"circle","p":[273.8,156.2,6],"c":"force","parte":"a"},{"t":"circle","p":[77.2,108,6],"c":"force","parte":"a"},{"t":"circle","p":[262.8,77.1,6],"c":"force","parte":"a"},{"t":"circle","p":[124.8,108,6],"c":"accent","parte":"b"},{"t":"circle","p":[344.0,35.3,6],"c":"accent","parte":"b"},{"t":"circle","p":[155.4,108,6],"c":"accent","parte":"b"},{"t":"circle","p":[394.0,70.9,6],"c":"accent","parte":"b"},{"t":"circle","p":[203.0,108,6],"c":"force","parte":"a"},{"t":"circle","p":[381.3,161.3,6],"c":"force","parte":"a"},{"t":"poly","pts":[[404.0,108.0],[403.6,115.7],[402.4,123.4],[400.4,130.9],[397.6,138.1],[394.1,145.0],[389.9,151.5],[385.0,157.5],[379.5,163.0],[373.5,167.9],[367.0,172.1],[360.1,175.6],[352.9,178.4],[345.4,180.4],[337.7,181.6],[330.0,182.0],[322.3,181.6],[314.6,180.4],[307.1,178.4],[299.9,175.6],[293.0,172.1],[286.5,167.9],[280.5,163.0],[275.0,157.5],[270.1,151.5],[265.9,145.0],[262.4,138.1],[259.6,130.9],[257.6,123.4],[256.4,115.7],[256.0,108.0],[256.4,100.3],[257.6,92.6],[259.6,85.1],[262.4,77.9],[265.9,71.0],[270.1,64.5],[275.0,58.5],[280.5,53.0],[286.5,48.1],[293.0,43.9],[299.9,40.4],[307.1,37.6],[314.6,35.6],[322.3,34.4],[330.0,34.0],[337.7,34.4],[345.4,35.6],[352.9,37.6],[360.1,40.4],[367.0,43.9],[373.5,48.1],[379.5,53.0],[385.0,58.5],[389.9,64.5],[394.1,71.0],[397.6,77.9],[400.4,85.1],[402.4,92.6],[403.6,100.3],[404.0,108.0]],"c":"muted","w":1.8},{"t":"line","p":[244,108,416,108],"c":"force2","w":2,"dash":"6 5","parte":"l"},{"t":"arrow","p":[222,84,246,84],"c":"muted","w":2.2},{"t":"text","p":[118,144],"s":"i dati, su una linea","size":14.5,"c":"muted"},{"t":"text","p":[330,24],"s":"|0⟩","size":15,"c":"muted"},{"t":"text","p":[330,204],"s":"|1⟩","size":15,"c":"muted"},{"t":"text","p":[234,72],"s":"w x","size":15,"c":"ax","i":true}]}
---
$$\langle Z\rangle=\cos(wx-\varphi)\quad\begin{cases}\parte{a}{>0}\\\parte{b}{<0}\end{cases}\qquad\parte{l}{wx-\varphi=\pm\tfrac\pi2}$$

[a] $\langle Z\rangle>0$ : i dati nella metà alta della sfera ricevono la prima classe
[b] $\langle Z\rangle<0$ : quelli nella metà bassa ricevono la seconda
[l] $wx-\varphi=\pm\tfrac\pi2$ : il confine: l'angolo $\varphi$ lo ruota, la scala $w$ decide quante volte i dati lo attraversano
:::

**La scelta della scala.** Si riportano prima tutte le misure alla stessa ampiezza, togliendo la media e dividendo per la deviazione standard. Poi si sceglie $w$ in modo che l'intervallo dei dati copra meno di un giro, e si affina il valore con la [validazione incrociata](unit:impostazione-e-validazione-3). La scala regola la complessità del modello, come la larghezza di un [kernel gaussiano](unit:metodi-kernel-2).

::: legge Costo della codifica nelle ampiezze
Un circuito capace di preparare **qualunque** vettore di $2^n$ numeri reali di lunghezza $1$ contiene almeno $2^n-1$ angoli regolabili.
:::

Un miliardo di numeri sta in trenta qubit, e per scriverlo servono un miliardo di giri. Leggere la tabella costa già altrettanto, quindi un algoritmo che promette tempi esponenzialmente più brevi deve spiegare **come** i dati sono entrati. Fanno eccezione i vettori con una struttura: pochi valori diversi da zero, o una formula che li genera.

::: approfondimento Accesso ai dati e confronti equi
Molti algoritmi degli anni fra il $2009$ e il $2017$ supponevano una memoria capace di preparare lo stato delle ampiezze in un colpo solo. Nel $2018$ Ewin Tang, allora studentessa, osservò che una memoria simile permette anche a un calcolatore ordinario di **estrarre a caso** gli elementi con probabilità proporzionale al quadrato. Con questa facoltà costruì un metodo ordinario per i sistemi di raccomandazione con lo stesso tipo di crescita di quello quantistico. Il vantaggio esponenziale annunciato veniva in quel caso dall'accesso ai dati. Da allora chi confronta i due mondi concede a entrambi le stesse regole d'ingresso.
:::

## Le dimostrazioni {#dimostrazione}

**La somiglianza.** Per un qubit $R_y(a)\ket0=\cos\tfrac a2\ket0+\sin\tfrac a2\ket1$. Il prodotto scalare fra i giri $wx$ e $wy$ è $\cos\tfrac{wx}2\cos\tfrac{wy}2+\sin\tfrac{wx}2\sin\tfrac{wy}2=\cos\tfrac{w(x-y)}2$. Per più qubit i prodotti scalari si moltiplicano, come in ogni [prodotto tensoriale](unit:spazi-complessi-e-prodotto-tensoriale-1). Con $x-y=\tfrac{2\pi}w$ il coseno vale $-1$ e la somiglianza $1$. $\square$

**La lettura.** Il giro finale $R_y(-\varphi)$ porta l'angolo a $wx-\varphi$, e $\langle Z\rangle=\cos^2-\sin^2$ della metà di quell'angolo, cioè $\cos(wx-\varphi)$. $\square$

**Il costo delle ampiezze.** I vettori reali di lunghezza $1$ con $2^n$ componenti formano una sfera di dimensione $2^n-1$: tanti sono i numeri indipendenti per indicarne uno. Un circuito con $p$ angoli ne produce una famiglia a $p$ parametri, e una funzione liscia da $p$ numeri a una sfera di dimensione maggiore ne copre soltanto una parte di misura nulla. Quindi $p\ge2^n-1$. $\square$

## Esempi svolti {#esempi}

::: esempio Codifica di quattro numeri in due qubit
Scrivi il vettore $(1,2,4,2)$ nelle ampiezze di due qubit con tre giri.

**La lunghezza.** $\sqrt{1+4+16+4}=5$: le ampiezze di $\ket{00},\ket{01},\ket{10},\ket{11}$ sono $\tfrac15,\tfrac25,\tfrac45,\tfrac25$.

**Il qubit 1.** Vale $1$ con probabilità $\tfrac{16+4}{25}=0{,}8$: giro $R_y(\theta)$ con $\theta=2\arctan\sqrt{\tfrac{0{,}8}{0{,}2}}\approx126{,}9°$.

**Il qubit 0.** Se il primo è $0$ le ampiezze stanno come $1:2$, giro $126{,}9°$. Se è $1$ stanno come $4:2$, giro $53{,}1°$. Sono due giri controllati. In tutto tre angoli, $2^2-1$.
:::

::: esempio Qubit e porte per un'immagine
Un'immagine ha $28\times28$ punti, ciascuno con un grigio fra $0$ e $255$. Quanti qubit e quante porte per le tre codifiche?

**Nella base.** Otto bit per punto: $784\cdot8=6272$ qubit, e altrettante porte al più.

**Negli angoli.** $784$ qubit e $784$ giri, tutti nello stesso momento.

**Nelle ampiezze.** $2^{10}=1024\ge784$: dieci qubit, e circa mille giri controllati uno dopo l'altro. Con un errore di uno su mille per porta il caricamento riesce intatto una volta su tre.
:::

::: esempio Scala e confusione fra dati
Un'età fra $0$ e $100$ anni viene codificata con $w=1$. Quali età diventano indistinguibili? Quale scala lo evita?

**Il periodo.** $2\pi\approx6{,}28$ anni: chi ha $20$ anni e chi ne ha $26{,}28$ hanno lo stesso stato, e così $32{,}57$.

**La scala.** Per una lettura che cresca sempre l'intervallo deve stare in mezzo giro: $w\le\tfrac\pi{100}\approx0{,}031$.
:::

```python Scala della codifica ed etichette casuali
import numpy as np

rng = np.random.default_rng(5)
x = np.sort(rng.uniform(-3, 3, 10))
classi = rng.integers(0, 2, 10)            # etichette tirate a sorte, prive di regole da imparare
nuovi, veri = rng.uniform(-3, 3, 2000), rng.integers(0, 2, 2000)

def giuste(w, phi, x, y):
    return np.mean((np.cos(w * x - phi) > 0) == (y == 1))

angoli = np.radians(np.arange(0, 360, 5))
print("scala fino a   dati visti   dati nuovi")
for tetto in (1, 3, 10, 30, 100):
    scale = np.arange(0.1, tetto + 0.05, 0.1)
    esito = max((giuste(w, f, x, classi), -w, f) for w in scale for f in angoli)
    quota, w, f = esito[0], -esito[1], esito[2]
    print(f"{tetto:8}       {100 * quota:7.0f}%   {100 * giuste(w, f, nuovi, veri):9.1f}%")
>>> uscita
scala fino a   dati visti   dati nuovi
       1            80%        47.1%
       3            80%        47.1%
      10            90%        50.3%
      30            90%        50.3%
     100           100%        48.4%
```

Alzando il tetto della scala un solo qubit impara a memoria etichette tirate a sorte, e sui dati nuovi indovina la metà delle volte. Un accordo perfetto ottenuto con una scala grande prova poco.

## Gli errori tipici {#errori}

::: errore Misure con unità diverse
Un'altezza in centimetri e un peso in tonnellate, codificati con la stessa scala, danno un qubit che gira decine di volte e uno quasi fermo. Le misure vanno prima riportate alla stessa ampiezza.
:::

::: errore Compressione gratuita
Scrivere $N$ numeri in $\log_2N$ qubit risparmia spazio, e lascia intatto il tempo. E da uno stato di dieci qubit una misura estrae dieci bit, ben lontani dai $1024$ numeri scritti.
:::

::: errore Lunghezza perduta
Nelle ampiezze $(1,2)$ e $(10,20)$ sono lo stesso stato. Se la grandezza conta va aggiunta come dato a parte.
:::

## Esercizi {#esercizi}

::: esercizio Somiglianza fra due valori [base]
Calcola la somiglianza fra $x=0{,}5$ e $y=1{,}5$ nella codifica in un angolo, con $w=1$ e con $w=\pi$.
>>> soluzione
**Scala uno.** $\cos^2(0{,}5)\approx0{,}770$.
---
**Scala π.** $\cos^2\tfrac\pi2=0$: la stessa distanza produce due stati ortogonali.
:::

::: esercizio Qubit per mille misure [base]
Un dato ha $1000$ misure. Quanti qubit servono con la codifica negli angoli e con quella nelle ampiezze? Che cosa si mette nei posti che avanzano?
>>> soluzione
**Angoli.** Mille qubit.
---
**Ampiezze.** $2^{10}=1024$: dieci qubit. I $24$ posti in più si riempiono di zeri, oppure con una costante che conserva la lunghezza del vettore.
:::

::: esercizio Angoli per un vettore assegnato [medio]
Trova i tre giri che scrivono $(3,1,1,5)$ nelle ampiezze di due qubit.
>>> soluzione
**La lunghezza.** $\sqrt{9+1+1+25}=6$.
---
**Il qubit 1.** Le due metà hanno lunghezze $\sqrt{10}$ e $\sqrt{26}$: $\theta=2\arctan\sqrt{\tfrac{26}{10}}\approx116{,}4°$.
---
**Il qubit 0.** Se il primo è $0$: $2\arctan\tfrac13\approx36{,}9°$. Se è $1$: $2\arctan5\approx157{,}4°$.
:::

::: esercizio Conservazione della lunghezza [medio]
Per distinguere $(1,2)$ da $(10,20)$ si aggiunge una terza componente uguale a $1$ prima di normalizzare. Mostra che i due stati diventano diversi. Quanto vale la loro somiglianza?
>>> soluzione
**I vettori.** $(1,2,1)$ ha lunghezza $\sqrt6$, $(10,20,1)$ ha lunghezza $\sqrt{501}$.
---
**La somiglianza.** Il prodotto scalare è $10+40+1=51$: $\tfrac{51^2}{6\cdot501}\approx0{,}865$. Gli stati sono diversi. Con una costante più grande, per esempio $10$, la somiglianza scende: $\tfrac{150^2}{105\cdot600}\approx0{,}357$.
:::

::: esercizio Capacità di un solo qubit [avanzato]
Siano $x_j=10^{-j}$, $j=1,\dots,m$, con classi qualunque $c_j\in\{0,1\}$. Mostra che con $w=\pi\bigl(1+\sum_i(1-c_i)10^i\bigr)$ il segno di $\sin(wx_j)$ dà la classe giusta per tutti: positivo se $c_j=1$, negativo se $c_j=0$. Che cosa insegna sulla scala?
>>> soluzione
**Il prodotto.** $wx_j=\pi\bigl(10^{-j}+\sum_i(1-c_i)10^{i-j}\bigr)$. I termini con $i>j$ sono multipli di $10\pi$, e il seno li ignora.
---
**Ciò che resta.** $\pi(1-c_j)+\epsilon$, dove $\epsilon=\pi\bigl(10^{-j}+\sum_{i<j}(1-c_i)10^{i-j}\bigr)$ sta fra $0$ e $\pi(0{,}1+0{,}112)<\pi$. Se $c_j=1$ il seno è positivo, se $c_j=0$ si aggiunge mezzo giro ed è negativo.
---
**La lezione.** Un solo parametro, se può crescere senza limite, riproduce qualunque etichetta. Contare i parametri dice poco sulla capacità di un modello: va limitata la scala. $\square$
:::

## Hai capito? {#domande}

::: domanda Costo nascosto di una codifica
Un articolo dichiara che un metodo impara da un milione di numeri in venti passi, usando venti qubit. Quale domanda va posta per prima?
( ) Se i numeri sono interi. | Le ampiezze accettano qualunque numero, una volta normalizzate.
( ) Se venti qubit bastano a contenere un milione di ampiezze. | Bastano: $2^{20}$ supera il milione.
(x) Quanto costa scrivere i dati nello stato. | Per dati qualunque servono circa un milione di giri.
:::

::: domanda Scala troppo grande
Una codifica con $w$ molto grande classifica bene tutti i dati di addestramento e metà di quelli nuovi. Che cosa è successo?
( ) I dati nuovi sono sbagliati. | Metà di risposte giuste è ciò che si ottiene tirando a sorte.
(x) Il modello ha imparato a memoria: la sua onda oscilla fra un dato e l'altro. | È sovradattamento, e si cura riducendo la scala.
( ) Il qubit ha perso coerenza. | Il modello funziona sui dati visti, quindi il circuito è sano.
:::

::: domanda Indistinguibilità di due valori
Con la codifica $R_y(wx)$ e $w=0{,}5$, quale valore è indistinguibile da $x=1$?
( ) $1+2\pi\approx7{,}28$. | A mezzo periodo lo stato è ortogonale a quello di partenza.
( ) $-1$. | Dà una rotazione opposta: la somiglianza è $\cos^2(0{,}5)\approx0{,}77$.
(x) $1+4\pi\approx13{,}57$. | Il periodo è $\tfrac{2\pi}{0{,}5}=4\pi$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Codificare significa scegliere un circuito $S(\vect x)$: nella base, negli angoli, nelle ampiezze.
- Negli angoli la somiglianza è un prodotto di coseni quadrati, periodico con periodo $\tfrac{2\pi}w$.
- La scala decide la complessità del modello, e si sceglie con la validazione.
- Scrivere $2^n$ numeri qualunque richiede almeno $2^n-1$ angoli: il caricamento fa parte del costo.
:::

**Prima di questa lezione**: [Decomposizione in angoli di Eulero](unit:porte-a-un-qubit-3); [Stati di due qubit](unit:sistemi-composti-ed-entanglement-1); [Generalizzazione e sovradattamento](unit:impostazione-e-validazione-1).

**Dopo questa lezione**: [Kernel quantistici](unit:apprendimento-automatico-quantistico-2).

**Per approfondire**: M. Schuld, F. Petruccione, *Machine Learning with Quantum Computers*, Springer, 2021, capitolo 4; S. Aaronson, «Read the fine print», *Nature Physics*, 2015; E. Tang, «A quantum-inspired classical algorithm for recommendation systems», *Proceedings of the 51st ACM Symposium on Theory of Computing*, 2019.
