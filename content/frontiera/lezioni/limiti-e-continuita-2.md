---
unit: limiti-e-continuita-2
titolo: Epsilon, delta e continuità
sottotitolo: La definizione di limite per le funzioni, il suo legame con le successioni, e la continuità che vale ovunque allo stesso modo
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Tolleranza di lavorazione
Un pannello quadrato deve avere area $4$ metri quadrati, con un errore massimo di $0{,}1$. Con quale precisione bisogna tagliare il lato? E se l'area fosse $100$, con la stessa tolleranza?
:::

Il cliente parla di area, il falegname regola la lunghezza. Serve un modo per tradurre una tolleranza sul risultato in una tolleranza sul dato. Per il pannello da quattro metri bastano due centimetri e mezzo, per quello da cento serve mezzo centimetro. Questa traduzione è la definizione di limite, ed è anche il mestiere di chi progetta strumenti: decidere quanto accurato deve essere l'ingresso perché l'uscita sia accettabile.

## L'idea in parole {#idea}

::: idea Una tolleranza in uscita, una in ingresso
Qualcuno sceglie quanto l'uscita può sbagliare: $\varepsilon$. Si risponde con quanto può sbagliare l'ingresso: $\delta$. Se per ogni richiesta, anche severissima, una risposta positiva c'è, il limite è quello. La funzione è continua quando piccole variazioni dell'ingresso producono soltanto piccole variazioni dell'uscita.
:::

Si pensi al rubinetto della doccia. Per una temperatura entro un grado va regolato entro qualche millimetro. Se per uno spostamento impercettibile l'acqua passasse da gelata a bollente, la manopola avrebbe una discontinuità, e nessuna precisione della mano basterebbe.

L'analogia ha due limiti.

- La mano ha una precisione minima. La definizione accetta qualunque $\delta$ positivo, anche di un miliardesimo di miliardesimo.
- Il rubinetto si muove in tutti e due i versi. Agli estremi del dominio una funzione si guarda da un lato solo.

## L'esperimento guidato {#esperimento}

::: previsione Dipendenza di $\delta$ dal punto
Per $f(x)=x^2$ e $\varepsilon=0{,}1$, attorno a $x=2$ la risposta migliore è $\delta\approx0{,}025$. Attorno a $x=10$ sarà:
( ) Uguale.
(x) Circa cinque volte più piccola.
( ) Circa cinque volte più grande.
( ) Zero.
>>> esito
In $x=10$ la parabola è cinque volte più ripida, quindi lo stesso errore in ingresso ne produce uno cinque volte maggiore in uscita: $\delta\approx0{,}005$. La risposta dipende da $\varepsilon$ e anche dal punto. Quando si può scegliere un $\delta$ che va bene in tutti i punti insieme, la continuità si dice uniforme.
:::

::: laboratorio funzioni
{"vista":"limite","f":"x^2","x":[0,4],"y":[0,9],"c":2,"L":4,"eps":1,"scelte":[{"nome":"x² in 2","f":"x^2","x":[0,4],"y":[0,9],"c":2,"L":4,"eps":1},{"nome":"1/x in 0,5","f":"1/x","x":[0.05,1.5],"y":[0,6],"c":0.5,"L":2,"eps":1},{"nome":"√x in 0, da destra","f":"sqrt(x)","x":[-0.2,2],"y":[-0.5,1.6],"c":0,"L":0,"eps":0.5,"lato":1}]}
---
Porta $\varepsilon$ a $0{,}1$ e leggi il $\delta$ trovato. Cambia poi il limite proposto, per esempio $4{,}2$: per quali $\varepsilon$ la proposta sembra ancora buona? Nella seconda funzione confronta quanto è larga la zona a sinistra e a destra del punto.
:::

Con il limite sbagliato $4{,}2$ una tolleranza di $0{,}5$ viene ancora rispettata; sotto $0{,}2$ ogni $\delta$ fallisce. Un limite falso supera le prove grossolane e cade su quelle fini, ed è il motivo per cui la definizione dice «per ogni $\varepsilon$». Nella seconda la curva è più ripida a sinistra: il $\delta$ buono deve accontentare il lato peggiore.

## Il formalismo {#formalismo}

::: definizione Limite di una funzione
$\lim_{x\to c}f(x)=L$ se per ogni $\varepsilon>0$ esiste $\delta>0$ tale che $0<|x-c|<\delta$ implica $|f(x)-L|<\varepsilon$, per ogni $x$ del dominio.
:::

::: lettura Due strisce e un incrocio
{"w":412,"h":240,"items":[{"t":"poly","pts":[[44,151.2],[396,151.2],[396,105.2],[44,105.2]],"close":true,"fill":true,"c":"body"},{"t":"line","p":[44,151.2,396,151.2],"c":"force2","w":1.8,"parte":"e"},{"t":"line","p":[44,105.2,396,105.2],"c":"force2","w":1.8,"parte":"e"},{"t":"line","p":[173.6,87.2,173.6,212],"c":"force","w":1.8,"parte":"d"},{"t":"line","p":[215.2,87.2,215.2,212],"c":"force","w":1.8,"parte":"d"},{"t":"line","p":[44,212,396,212],"c":"muted","w":1.4},{"t":"poly","pts":[[58.0,210.0],[64.2,208.9],[70.4,207.5],[76.6,205.9],[82.8,204.1],[89.0,202.0],[95.2,199.6],[101.4,197.0],[107.6,194.1],[113.8,191.0],[120.0,187.7],[126.2,184.1],[132.4,180.3],[138.6,176.2],[144.8,171.8],[151.0,167.2],[157.2,162.4],[163.4,157.3],[169.6,152.0],[175.8,146.4],[182.0,140.6],[188.2,134.5],[194.4,128.2],[200.6,121.6],[206.8,114.8],[213.0,107.7],[219.2,100.4],[225.4,92.8],[231.6,85.0],[237.8,77.0],[244.0,68.7],[250.2,60.1],[256.4,51.3],[262.6,42.2],[268.8,32.9],[275.0,23.4],[281.2,13.6],[287.4,3.6]],"c":"ax","w":2.8},{"t":"line","p":[44,128.2,194.4,128.2],"c":"force3","w":1.8,"dash":true,"parte":"l"},{"t":"line","p":[194.4,128.2,194.4,212],"c":"accent","w":1.8,"dash":true,"parte":"c"},{"t":"circle","p":[194.4,128.2,5.5],"c":"ax","vuoto":true},{"t":"text","p":[36,134.2],"s":"L","size":17,"i":true,"c":"force3","a":"end","parte":"l"},{"t":"text","p":[194.4,232],"s":"c","size":17,"i":true,"c":"accent","parte":"c"},{"t":"arrow","p":[384,128.2,384,106.2],"c":"force2","w":2,"parte":"e"},{"t":"text","p":[374,121.7],"s":"ε","size":17,"i":true,"c":"force2","a":"end","parte":"e"},{"t":"arrow","p":[194.4,198,214.2,198],"c":"force","w":2,"parte":"d"},{"t":"text","p":[222.2,202],"s":"δ","size":17,"i":true,"c":"force","a":"start","parte":"d"}]}
---
$$0<|x-\parte{c}{c}|<\parte{d}{\delta}\;\;\Longrightarrow\;\;|f(x)-\parte{l}{L}|<\parte{e}{\varepsilon}$$

[e] $\varepsilon$ : la tolleranza sull'uscita, scelta per prima
[d] $\delta$ : la tolleranza sull'ingresso, trovata in risposta
[c] $c$ : il punto, escluso dalla prova: $0<|x-c|$
[l] $L$ : l'altezza verso cui puntano i valori
:::

Per la continuità in $c$ si mette $L=f(c)$ e il punto può rientrare: per ogni $\varepsilon$ esiste $\delta$ tale che $|x-c|<\delta$ implica $|f(x)-f(c)|<\varepsilon$.

::: legge Caratterizzazione per successioni
$\lim_{x\to c}f(x)=L$ se e soltanto se $f(x_n)\to L$ per **ogni** successione $x_n\to c$ con $x_n\neq c$.
:::

Il ponte ha due usi. In un verso trasporta alle funzioni tutte le regole già dimostrate: limiti di somme, prodotti, quozienti, teorema del confronto. Nell'altro smaschera i limiti inesistenti: bastano due successioni che portano a valori diversi.

| Nozione | L'ordine delle scelte |
|---|---|
| continua in $c$ | dati $\varepsilon$ e $c$, si trova $\delta$ |
| uniformemente continua | dato $\varepsilon$, si trova un $\delta$ che va bene per tutti i $c$ |
| lipschitziana | $|f(x)-f(y)|\le K|x-y|$: basta $\delta=\tfrac\varepsilon K$ |

La costante di Lipschitz è la forma più utile nella pratica, perché dà subito un numero: se una funzione ha pendenza al massimo $K$ in valore assoluto, un errore $\delta$ in ingresso diventa al massimo $K\delta$ in uscita. Il seno ha $K=1$, la funzione $\max(0,x)$ delle reti neurali ha $K=1$, la moltiplicazione per $5$ ha $K=5$. Quando la pendenza cresce senza limite, come per $x^2$ o per $\tfrac1x$ vicino a zero, una costante sola per tutti i punti manca, e il conto va fatto zona per zona.

::: legge Teorema di Heine-Cantor
Una funzione continua su un intervallo chiuso e limitato è uniformemente continua.
:::

La funzione $\tfrac1x$ su $(0,1]$ mostra che le ipotesi servono: avvicinandosi allo zero la curva diventa sempre più ripida, e nessun $\delta$ va bene per tutti i punti.

::: approfondimento Esempi avversari e continuità
Una rete neurale che riconosce immagini è una funzione continua: cambiando di pochissimo i pixel, le probabilità in uscita cambiano poco. Eppure nel 2013 si scoprì che si possono aggiungere a una fotografia modifiche invisibili all'occhio e far passare un'immagine da una classe all'altra. La continuità è salva, e il problema sta nella costante. Se $K$ è enorme, una variazione minuscola dell'ingresso basta a spostare molto l'uscita. Con migliaia di pixel, ciascuno ritoccato di un soffio nella direzione giusta, gli effetti si sommano. Una parte della ricerca sulla sicurezza dell'intelligenza artificiale cerca di costruire reti con $K$ piccola e di certificarla: la frase «esiste $\delta$» diventa «ecco il $\delta$».
:::

## Le dimostrazioni {#dimostrazione}

**Il ponte, primo verso.** Se il limite è $L$ e $x_n\to c$, dato $\varepsilon$ si prende il $\delta$ corrispondente. Da un certo $N$ in poi $|x_n-c|<\delta$, quindi $|f(x_n)-L|<\varepsilon$. $\square$

**Il ponte, secondo verso.** Se il limite fosse diverso da $L$, per qualche $\varepsilon$ ogni $\delta=\tfrac1n$ avrebbe un punto $x_n$ con $0<|x_n-c|<\tfrac1n$ e $|f(x_n)-L|\ge\varepsilon$. Quella successione tende a $c$, e i valori restano lontani da $L$. $\square$

**La composizione.** Siano $g$ continua in $c$ e $f$ continua in $g(c)$. Dato $\varepsilon$, la continuità di $f$ dà una tolleranza $\eta$ sull'ingresso di $f$. Quell'$\eta$ è la tolleranza sull'uscita di $g$, e la continuità di $g$ dà $\delta$. $\square$

## Esempi svolti {#esempi}

::: esempio Scelta di $\delta$ per $f(x)=x^2$
Trovare $\delta$ per $f(x)=x^2$ in $c=2$, per un $\varepsilon$ qualsiasi.

**Scomporre.** $|x^2-4|=|x-2|\,|x+2|$.

**Controllare il secondo fattore.** Se intanto si chiede $|x-2|<1$, allora $x+2<5$.

**Scegliere.** Basta $5|x-2|<\varepsilon$, quindi $\delta=\min\left(1,\tfrac\varepsilon5\right)$. Per $\varepsilon=0{,}1$ dà $0{,}02$, un poco meno del migliore possibile, $0{,}0248$: per la definizione va benissimo.
:::

::: esempio Dimostrazione della non esistenza di un limite
Dimostrare che $\sin\tfrac1x$ è priva di limite in $0$.

**Prima successione.** $x_n=\tfrac1{2\pi n}\to0$, e $\sin(2\pi n)=0$.

**Seconda successione.** $y_n=\tfrac1{2\pi n+\pi/2}\to0$, e $\sin\left(2\pi n+\tfrac\pi2\right)=1$.

**Il verdetto.** Due strade, due valori: per il ponte il limite manca.
:::

::: esempio Precisione di un sensore di distanza
Un sensore misura una tensione $v$ e calcola la distanza come $d=\tfrac{60}v$ centimetri. La tensione ha un errore di $0{,}01$ volt. Quanto sbaglia la distanza a $v=2$ e a $v=0{,}3$?

**La differenza.** $\left|\tfrac{60}v-\tfrac{60}w\right|=\dfrac{60\,|v-w|}{vw}$.

**Vicino e lontano.** Con $v=2$: circa $\tfrac{0{,}6}4=0{,}15$ cm. Con $v=0{,}3$: circa $\tfrac{0{,}6}{0{,}09}\approx6{,}7$ cm.

**La lettura.** Lo stesso errore in ingresso pesa quaranta volte di più: la funzione è continua, e la sua continuità peggiora vicino allo zero.
:::

Il programma cerca per tentativi il $\delta$ più grande che rispetta una tolleranza.

```python Trovare delta
def delta(f, c, L, eps, raggio=1.0):
    buono = lambda d: all(abs(f(c + s * d * k / 200) - L) < eps
                         for s in (-1, 1) for k in range(1, 201))
    basso, alto = 0.0, raggio
    for _ in range(50):
        m = (basso + alto) / 2
        if buono(m):
            basso = m
        else:
            alto = m
    return basso

for c in (2, 10, 100):
    righe = [delta(lambda x: x * x, c, c * c, eps) for eps in (1, 0.1, 0.01)]
    print(f"x^2, c = {c:3}: ", "  ".join(f"{d:.6f}" for d in righe))
>>> uscita
x^2, c =   2:  0.236068  0.024846  0.002498
x^2, c =  10:  0.049876  0.004999  0.000500
x^2, c = 100:  0.005000  0.000500  0.000050
```

Lungo una riga $\delta$ si riduce di dieci volte a ogni passo; lungo una colonna si riduce anche allontanandosi. Su tutta la retta $x^2$ è continua, e uniformemente continua no.

## Gli errori tipici {#errori}

::: errore Ordine di scelta invertito
«Prendo $\delta=0{,}01$ e vedo quanto varia $f$» risponde a un'altra domanda. La tolleranza sull'uscita arriva dall'esterno, e $\delta$ è la risposta.
:::

::: errore Tolleranza dipendente dalla variabile
Una scelta come $\delta=\tfrac\varepsilon{|x+2|}$ usa la quantità che dovrebbe limitare. $\delta$ può dipendere da $\varepsilon$ e da $c$. Il fattore con $x$ si maggiora con un numero, dopo aver chiesto $|x-c|<1$.
:::

::: errore Verifica lungo una sola successione
Trovare una successione lungo cui $f(x_n)\to L$ dimostra poco: il ponte le vuole tutte. Una sola successione basta per smentire.
:::

## Esercizi {#esercizi}

::: esercizio Limite di una funzione lineare [base]
Dimostra con la definizione che $\lim_{x\to3}(4x-5)=7$. Quale $\delta$ serve per $\varepsilon=0{,}02$?
>>> soluzione
**La distanza.** $|4x-5-7|=4|x-3|$.
---
**La scelta.** $\delta=\tfrac\varepsilon4$; per $0{,}02$ serve $0{,}005$. Per una retta di pendenza $m$ vale $\delta=\tfrac\varepsilon{|m|}$ in ogni punto.
:::

::: esercizio Criterio delle due successioni [base]
Dimostra che $\cos\tfrac1x$ è priva di limite per $x\to0$.
>>> soluzione
**Le successioni.** $x_n=\tfrac1{2\pi n}$ dà $\cos(2\pi n)=1$; $y_n=\tfrac1{\pi+2\pi n}$ dà $-1$.
---
**La conclusione.** Entrambe tendono a $0$ e i valori sono diversi.
:::

::: esercizio Continuità della radice in zero [medio]
Dimostra che $\sqrt x$ è continua in $0$. Per $\varepsilon=0{,}1$ quanto vale $\delta$? Perché è così piccolo?
>>> soluzione
**La condizione.** $\sqrt x<\varepsilon$ equivale a $x<\varepsilon^2$: $\delta=\varepsilon^2$.
---
**Il numero.** $0{,}01$.
---
**La ragione.** In zero la curva parte in verticale: per nessun $K$ vale $\sqrt x\le Kx$ vicino a $0$. È continua senza essere lipschitziana.
:::

::: esercizio Costante di Lipschitz di una composizione [medio]
$f$ ha costante di Lipschitz $3$ e $g$ ha costante $5$. Quale costante ha $f\circ g$? Se l'ingresso di una catena di dieci funzioni con costante $2$ ha errore $10^{-6}$, quanto può sbagliare l'uscita?
>>> soluzione
**La composizione.** $|f(g(x))-f(g(y))|\le3|g(x)-g(y)|\le15|x-y|$.
---
**La catena.** $2^{10}=1024$: fino a circa un millesimo. Le costanti si moltiplicano, e una rete profonda può amplificare molto.
:::

::: esercizio Continuità senza uniformità [avanzato]
Dimostra che $x^2$ è continua su tutta la retta senza esserlo uniformemente, e che $\sin x$ lo è uniformemente.
>>> soluzione
**Il quadrato.** Per qualunque $\delta$ si prendano $x$ e $y=x+\tfrac\delta2$: la differenza dei quadrati è $\delta x+\tfrac{\delta^2}4$, che per $x$ grande supera $1$. Con $\varepsilon=1$ nessun $\delta$ va bene ovunque.
---
**Il seno.** $|\sin x-\sin y|=2\left|\sin\tfrac{x-y}2\right|\left|\cos\tfrac{x+y}2\right|\le|x-y|$.
---
**La scelta.** $\delta=\varepsilon$ va bene in ogni punto: il seno è lipschitziano con costante $1$.
:::

## Hai capito? {#domande}

::: domanda Variabili da cui dipende $\delta$
Nella definizione di limite, $\delta$ può dipendere da:
( ) $\varepsilon$, $c$ e $x$. | $x$ varia dentro la zona larga $\delta$, che deve essere fissata prima.
( ) Soltanto $c$. | Una tolleranza più severa di solito chiede una zona più stretta.
(x) $\varepsilon$ e $c$. | È la risposta a una richiesta fatta in un punto.
:::

::: domanda Validità di un $\delta$ minore
Per un certo $\varepsilon$ funziona $\delta=0{,}1$. Funziona anche $\delta=0{,}05$?
(x) Sì. | Restringendo la zona restano punti che già rispettavano la tolleranza.
( ) No, $\delta$ è unico. | Ne basta uno, e tutti i più piccoli vanno bene.
( ) Dipende dalla funzione. | Vale per ogni funzione: una condizione su più punti vale anche su meno.
:::

::: domanda Pendenza elevata e continuità
Una funzione ha pendenza enorme in un punto. È discontinua?
( ) Sì, per $\varepsilon$ piccoli. | Per ogni $\varepsilon$ una zona c'è, anche se stretta.
(x) No: serve un $\delta$ molto piccolo, e comunque positivo. | La continuità chiede che esista, la ripidezza dice quanto è piccolo.
( ) Dipende dalla scala del disegno. | Cambiare scala trasforma l'aspetto e lascia la proprietà.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per ogni tolleranza $\varepsilon$ sull'uscita, una tolleranza $\delta$ sull'ingresso.
- Il limite di una funzione vale lungo tutte le successioni: due che discordano lo escludono.
- Continuità uniforme: un $\delta$ per tutti i punti. Su un intervallo chiuso e limitato è gratis.
- La costante di Lipschitz dice quanto un errore viene amplificato.
:::

**Prima di questa lezione**: [Nozione di limite e di continuità](unit:limiti-e-continuita-1); [Limite di una successione](unit:successioni-e-serie-numeriche-2).

**Dopo questa lezione**: [Calcolo dei limiti](unit:limiti-e-continuita-3), con quattro limiti da ricordare.

**Per approfondire**: M. Spivak, *Calculus*, i capitoli 5 e 6; W. Rudin, *Principi di analisi matematica*, il capitolo 4.
