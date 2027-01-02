---
unit: porte-a-un-qubit-4
titolo: Impulsi composti
sottotitolo: Spinte sbagliate, colpi composti ed echi
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Errore sistematico di calibrazione
La tua macchina fa la porta $X$ con un impulso che dovrebbe girare di $180°$. L'altezza dell'impulso è troppo alta del $5\%$, e nessuno te lo ha detto. Una sola porta sbaglia sei volte su mille: quasi non si nota. Il tuo programma ne contiene venti di seguito, che dovrebbero annullarsi a coppie. Che cosa leggi alla fine?
:::

Leggi $1$, sempre, quando dovresti leggere $0$. Un errore minuscolo, ripetuto con ostinazione, è diventato completo. Lo stesso meccanismo ha un lato buono: ciò che si somma si può anche far sottrarre. Con tre impulsi sbagliati al posto di uno si ottiene una porta quasi perfetta, senza sapere di quanto si sta sbagliando.

## L'idea in parole {#idea}

::: idea Il passo troppo lungo
Un viaggiatore fa passi troppo lunghi del $5\%$ e lo ignora. Se cammina sempre a nord sbaglia ogni giorno di più. Se cammina a nord e poi a sud torna esattamente dove era, con qualunque lunghezza dei passi. L'errore è rimasto, e la strada lo ha cancellato.
:::

Un errore che si ripete uguale si chiama **coerente**: ha una direzione, e una strada scelta bene lo rivolge contro se stesso. Un errore che cambia a caso ogni volta non ha una direzione da sfruttare.

L'analogia ha due limiti.

- Il viaggiatore torna indietro e ha viaggiato per nulla. Con i giri si può arrivare a destinazione **e** correggere, perché sulla sfera ci sono due direzioni perpendicolari in cui muoversi.
- Sul terreno i passi si sommano. Sulla sfera i giri si compongono, e una correzione funziona bene soltanto per errori piccoli.

## L'esperimento guidato {#esperimento}

Nel laboratorio un cursore cambia l'errore della spinta. La strada blu è il mezzo giro in un colpo, quella arancione lo stesso mezzo giro in tre colpi: un quarto di giro attorno a $x$, mezzo giro attorno a $y$, un altro quarto attorno a $x$. L'errore è lo stesso per tutti gli impulsi.

::: previsione Accumulo degli errori in un impulso composto
Ogni impulso gira il $10\%$ di troppo. Un mezzo giro in un colpo fallisce il $2{,}4\%$ delle volte. E quello in tre colpi?
( ) Circa il triplo: tre impulsi, tre errori.
( ) Circa il doppio, perché l'angolo totale è doppio.
( ) Lo stesso.
(x) Quaranta volte di meno.
>>> esito
Il primo quarto di giro scende un poco oltre l'equatore. Il mezzo giro attorno a $y$ rovescia la sfera, e l'eccesso diventa un difetto: il punto si trova un poco sopra l'equatore. L'ultimo quarto, che è di nuovo troppo lungo, colma la differenza. Fallisce lo $0{,}06\%$ delle volte.
:::

::: laboratorio giri
{"vista":"impulsi","errore":10}
---
Porta l'errore a $5\%$, poi a $20\%$, e annota le due probabilità. Che relazione c'è fra la prima e la seconda? Che cosa cambia con un errore negativo, cioè con spinte troppo deboli?
:::

La seconda probabilità è il **quadrato** della prima. Un fallimento su cento diventa uno su diecimila. Le strade di andata sono diverse per ogni errore, e quasi tutte finiscono nello stesso punto.

## Il formalismo {#formalismo}

Chiamiamo $\epsilon$ la frazione di giro in eccesso: $0{,}05$ per il problema iniziale. Un mezzo giro diventa un giro di $180°(1+\epsilon)$.

::: legge Accumulo degli errori
Sia $\delta$ l'angolo in eccesso di ogni porta, piccolo. Dopo $N$ porte la probabilità di sbagliare è circa

- $\Bigl(\dfrac{N\delta}2\Bigr)^2$ se l'eccesso è sempre lo stesso, attorno allo stesso asse;
- $N\Bigl(\dfrac\delta2\Bigr)^2$ se il segno dell'eccesso cambia a caso ogni volta.
:::

Nel primo caso si sommano gli **angoli**, nel secondo le **probabilità**. Cento errori coerenti pesano come diecimila errori a caso. È lo stesso confronto fra ampiezze e probabilità che si incontra con le [strade di un elettrone](unit:doppia-fenditura-e-ampiezze-2).

**Il colpo composto.** La fila «quarto di giro attorno a $x$, mezzo giro attorno a $y$, quarto di giro attorno a $x$» fu proposta da Malcolm Levitt e Ray Freeman nel $1979$ per la risonanza magnetica. Là il problema è inevitabile: in un campione grande il campo è più forte da una parte che dall'altra, e nessuna taratura può andare bene per tutti gli atomi.

::: lettura L'errore che si eleva al quadrato
{"w":444,"h":240,"items":[{"t":"line","p":[68.4,186,375.6,186],"c":"muted","w":1.4},{"t":"line","p":[222,186,222,28.5],"c":"muted","w":1.2,"dash":true},{"t":"poly","pts":[[94.0,42.8],[98.3,51.9],[102.5,60.7],[106.8,69.2],[111.1,77.5],[115.3,85.5],[119.6,93.2],[123.9,100.7],[128.1,107.8],[132.4,114.6],[136.7,121.2],[140.9,127.4],[145.2,133.3],[149.5,139.0],[153.7,144.3],[158.0,149.3],[162.3,154.0],[166.5,158.4],[170.8,162.4],[175.1,166.2],[179.3,169.6],[183.6,172.7],[187.9,175.5],[192.1,178.0],[196.4,180.1],[200.7,181.9],[204.9,183.4],[209.2,184.5],[213.5,185.3],[217.7,185.8],[222.0,186.0],[226.3,185.8],[230.5,185.3],[234.8,184.5],[239.1,183.4],[243.3,181.9],[247.6,180.1],[251.9,178.0],[256.1,175.5],[260.4,172.7],[264.7,169.6],[268.9,166.2],[273.2,162.4],[277.5,158.4],[281.7,154.0],[286.0,149.3],[290.3,144.3],[294.5,139.0],[298.8,133.3],[303.1,127.4],[307.3,121.2],[311.6,114.6],[315.9,107.8],[320.1,100.7],[324.4,93.2],[328.7,85.5],[332.9,77.5],[337.2,69.2],[341.5,60.7],[345.7,51.9],[350.0,42.8]],"c":"force","w":3.2,"parte":"u"},{"t":"poly","pts":[[68.4,158.5],[73.5,161.8],[78.6,164.8],[83.8,167.6],[88.9,170.1],[94.0,172.3],[99.1,174.3],[104.2,176.1],[109.4,177.7],[114.5,179.1],[119.6,180.3],[124.7,181.3],[129.8,182.2],[135.0,183.0],[140.1,183.6],[145.2,184.2],[150.3,184.6],[155.4,185.0],[160.6,185.2],[165.7,185.5],[170.8,185.6],[175.9,185.8],[181.0,185.8],[186.2,185.9],[191.3,186.0],[196.4,186.0],[201.5,186.0],[206.6,186.0],[211.8,186.0],[216.9,186.0],[222.0,186.0],[227.1,186.0],[232.2,186.0],[237.4,186.0],[242.5,186.0],[247.6,186.0],[252.7,186.0],[257.8,185.9],[263.0,185.8],[268.1,185.8],[273.2,185.6],[278.3,185.5],[283.4,185.2],[288.6,185.0],[293.7,184.6],[298.8,184.2],[303.9,183.6],[309.0,183.0],[314.2,182.2],[319.3,181.3],[324.4,180.3],[329.5,179.1],[334.6,177.7],[339.8,176.1],[344.9,174.3],[350.0,172.3],[355.1,170.1],[360.2,167.6],[365.4,164.8],[370.5,161.8],[375.6,158.5]],"c":"accent","w":3.2,"parte":"t"},{"t":"line","p":[94.0,111.0,350.0,111.0],"c":"muted","w":1},{"t":"text","p":[86.0,116.0],"s":"5%","size":13.5,"c":"muted","a":"end"},{"t":"text","p":[320.4,46.5],"s":"un colpo","size":15,"c":"force","a":"end","parte":"u"},{"t":"text","p":[392.2,151.5],"s":"tre colpi","size":15,"c":"accent","a":"end","parte":"t"},{"t":"text","p":[222,228],"s":"errore ε della spinta","size":14.5,"c":"force2","parte":"e"},{"t":"text","p":[28,30],"s":"probabilità di fallire","size":14,"c":"muted","a":"start"},{"t":"line","p":[94.0,182,94.0,190],"c":"muted","w":1.4},{"t":"text","p":[94.0,206],"s":"−20%","size":13.5,"c":"muted"},{"t":"line","p":[158.0,182,158.0,190],"c":"muted","w":1.4},{"t":"text","p":[158.0,206],"s":"−10%","size":13.5,"c":"muted"},{"t":"line","p":[222,182,222,190],"c":"muted","w":1.4},{"t":"text","p":[222,206],"s":"0%","size":13.5,"c":"muted"},{"t":"line","p":[286.0,182,286.0,190],"c":"muted","w":1.4},{"t":"text","p":[286.0,206],"s":"10%","size":13.5,"c":"muted"},{"t":"line","p":[350.0,182,350.0,190],"c":"muted","w":1.4},{"t":"text","p":[350.0,206],"s":"20%","size":13.5,"c":"muted"}]}
---
$$P_{\parte{u}{1}}=\sin^2\frac{\pi\,\parte{e}{\epsilon}}2\qquad P_{\parte{t}{3}}=\sin^4\frac{\pi\,\parte{e}{\epsilon}}2=P_{\parte{u}{1}}^{\,2}$$

[e] $\epsilon$ : la frazione di giro in eccesso o in difetto, uguale per tutti gli impulsi
[u] un colpo : la probabilità di non arrivare in $\ket1$ cresce subito
[t] tre colpi : la curva resta piatta attorno allo zero
:::

C'è un prezzo. I tre colpi durano il doppio, e funzionano bene per chi parte da $\ket0$. Partendo da uno stato dell'equatore la fila lascia un piccolo errore di fase. Esistono file più lunghe che correggono ogni partenza.

**L'eco.** Un altro errore coerente è la **deriva**: mentre aspetta, il qubit gira da solo attorno a $z$, perché la frequenza della macchina è un poco diversa dalla sua. Se si attende un tempo $t$, si applica $X$ e si attende un altro tempo $t$, la seconda deriva cancella la prima, perché $X$ ha rovesciato la sfera:

$$R_z(\varphi)\,X\,R_z(\varphi)=X.$$

L'angolo $\varphi$ è sparito, qualunque fosse. Erwin Hahn scoprì l'effetto nel $1950$, sempre con la risonanza magnetica: dopo il segnale iniziale, ormai spento, ne compariva un secondo dal nulla. Per questo lo chiamò eco.

::: approfondimento Amplificazione e misura di un errore coerente
Un eccesso dello $0{,}1\%$ su una porta sola cambia le probabilità di circa due milionesimi, e servirebbero centinaia di migliaia di prove per accorgersene. Si fanno allora lunghe file: dopo cento $X$ l'eccesso è di $18°$, e la probabilità cambia del $2{,}4\%$. Lo stesso accumulo che rovina i programmi rende precisa la taratura.

Per avere un solo numero che riassuma tutti gli errori si eseguono file di porte scelte a sorte, che in teoria riportano a $\ket0$, e si guarda quanto spesso ci riescono al crescere della lunghezza. Le direzioni casuali mescolano gli errori coerenti, e la discesa diventa regolare.
:::

## Le dimostrazioni {#dimostrazione}

**Un colpo.** Da $\ket0$ un giro di $180°+2\eta$ attorno a $x$, con $\eta=90°\cdot\epsilon$, porta il punto all'altezza $\cos(180°+2\eta)=-\cos2\eta$. La probabilità di leggere $0$ è $\tfrac12(1-\cos2\eta)=\sin^2\eta$.

**Tre colpi.** Seguiamo il punto $(x,y,z)$.

Il primo impulso gira di $90°+\eta$ attorno a $x$, e porta $(0,0,1)$ in $(0,-\cos\eta,-\sin\eta)$: appena sotto l'equatore.

Il secondo gira di $180°+2\eta$ attorno a $y$. La $y$ resta com'era, e $z$ diventa $-\sin\eta\cdot\cos(180°+2\eta)=\sin\eta\cos2\eta$: appena sopra.

Il terzo gira ancora di $90°+\eta$ attorno a $x$. L'altezza finale è

$$z=-\cos\eta\cos\eta-\sin\eta\cos2\eta\,\sin\eta=-\cos^2\eta-\sin^2\eta\,(1-2\sin^2\eta)=-1+2\sin^4\eta.$$

La probabilità di leggere $0$ è $\tfrac12(1+z)=\sin^4\eta$, il quadrato della precedente. $\square$

**L'eco.** $X$ è mezzo giro attorno a $x$ e rovescia l'asse $z$, quindi $X\,R_z(\varphi)\,X=R_z(-\varphi)$. Moltiplicando a destra per $X$ si ha $X\,R_z(\varphi)=R_z(-\varphi)\,X$, e

$$R_z(\varphi)\,X\,R_z(\varphi)=R_z(\varphi)\,R_z(-\varphi)\,X=X.\quad\square$$

## Esempi svolti {#esempi}

::: esempio Errore coerente dopo venti porte
Ogni $X$ gira di $189°$ invece di $180°$. Dopo venti porte su $\ket0$, che cosa si legge? E se gli eccessi avessero segni a caso?

**L'eccesso.** $20\cdot9°=180°$: mezzo giro intero di troppo. Venti mezzi giri giusti riporterebbero a $\ket0$, l'eccesso porta in $\ket1$.

**Con segni a caso.** Ogni porta aggiunge $\sin^24{,}5°\approx0{,}62\%$: in tutto circa il $12\%$.

**La lettura.** La stessa porta, con lo stesso errore, può dare il $12\%$ o il $100\%$ di sbagli. Oltre a quanto sbaglia una porta sola, bisogna dire se gli errori vanno d'accordo fra loro.
:::

::: esempio Cancellazione con versi alternati
Il programmatore può scegliere se fare $X$ girando in avanti o all'indietro, cioè $R_x(180°)$ o $R_x(-180°)$. Che cosa succede alternandoli?

**Una coppia.** $+189°$ e poi $-189°$: zero, con qualunque eccesso.

**Venti porte.** Dieci coppie, dieci zeri: si legge $0$ con certezza.

**La lettura.** Sulla sfera i due mezzi giri sono la stessa porta. La scelta fra i due è gratuita, e vale la differenza fra il $100\%$ e lo $0\%$ di errore.
:::

::: esempio Eco di spin su cinque atomi
Cinque atomi partono da $\ket+$ e derivano di $-70°$, $-30°$, $10°$, $40°$ e $80°$ in un certo tempo. Quanto vale la media di $x$, cioè il segnale, dopo due di questi tempi? E con un'eco a metà?

**Senza eco.** Gli angoli raddoppiano, e la media dei coseni è $\tfrac15(-0{,}766+0{,}5+0{,}940+0{,}174-0{,}940)\approx-0{,}02$: il segnale è scomparso.

**Con l'eco.** Ogni atomo torna in $\ket+$: il segnale vale $1$.

**La lettura.** Nel primo caso l'informazione era ancora tutta presente, sparsa fra gli atomi. L'eco funziona perché ogni atomo deriva sempre alla stessa velocità. Se la velocità cambia nel frattempo, una parte del segnale è perduta davvero.
:::

```python Quanto si guadagna con tre colpi
from math import cos, pi, sin

def gira(punto, asse, a):
    x, y, z = punto
    if asse == "x":
        return x, y * cos(a) - z * sin(a), y * sin(a) + z * cos(a)
    return z * sin(a) + x * cos(a), y, z * cos(a) - x * sin(a)

def fallisce(fila, errore):
    p = (0.0, 0.0, 1.0)
    for asse, quanto in fila:
        p = gira(p, asse, quanto * (1 + errore))
    return (1 + p[2]) / 2

uno = [("x", pi)]
tre = [("x", pi / 2), ("y", pi), ("x", pi / 2)]
print("errore    un colpo   tre colpi   20 porte uguali")
for e in (0.01, 0.02, 0.05, 0.10, 0.20):
    venti = abs(round(1 - fallisce(uno * 20, e), 9))
    print(f"{e:6.0%} {fallisce(uno, e):11.4%} {fallisce(tre, e):11.6%} {venti:14.1%}")
>>> uscita
errore    un colpo   tre colpi   20 porte uguali
    1%     0.0247%   0.000006%           9.5%
    2%     0.0987%   0.000097%          34.5%
    5%     0.6156%   0.003789%         100.0%
   10%     2.4472%   0.059887%           0.0%
   20%     9.5492%   0.911863%           0.0%
```

La terza colonna è il quadrato della seconda. L'ultima dice quanto spesso venti $X$ in fila, che dovrebbero annullarsi, finiscono in $\ket1$: con il $5\%$ di errore sempre, con il $10\%$ mai, perché l'eccesso ha fatto un giro completo.

## Gli errori tipici {#errori}

::: errore Crescita lineare attribuita a errori coerenti
La stima «$0{,}6\%$ per venti fa $12\%$» vale per errori a caso. Con errori coerenti la crescita iniziale è quadratica, e la stima sbaglia di molto. Un preventivo prudente somma gli angoli, poi eleva al quadrato.
:::

::: errore Numero di impulsi ed errore complessivo
Vale per gli errori a caso, che ogni impulso aggiunge ai precedenti. Per gli errori coerenti conta la strada. Le macchine hanno entrambi i tipi, e la fila migliore è un compromesso: abbastanza lunga da correggere, abbastanza corta da finire in tempo.
:::

::: errore Eco applicata a disturbi casuali
L'eco cancella una deriva costante. Un salto casuale avvenuto dopo l'impulso centrale resta, e così l'energia che il qubit ha ceduto all'ambiente. Per questi errori serve un'altra idea, la [correzione](unit:misura-e-regola-di-born-4) con più qubit, che deve fare i conti con il divieto di copiare.
:::

## Esercizi {#esercizi}

::: esercizio Errore di un impulso corto [base]
Un mezzo giro è più corto del dovuto del $4\%$. Con quale probabilità il qubit resta in $\ket0$, in un colpo solo? E con i tre colpi?
>>> soluzione
**Un colpo.** $\eta=90°\cdot0{,}04=3{,}6°$, e $\sin^23{,}6°\approx0{,}0039=0{,}39\%$. Il segno dell'errore non conta.
---
**Tre colpi.** Il quadrato: $0{,}0016\%$, circa una volta su sessantaquattromila.
:::

::: esercizio Stima dell'errore da una sequenza di porte [base]
Dopo $50$ porte $X$ uguali su $\ket0$ si legge $1$ nel $25\%$ dei casi. Di quanto gira in più ogni porta, se l'eccesso è piccolo?
>>> soluzione
**L'eccesso totale.** $\sin^2\tfrac\Delta2=\tfrac14$ dà $\Delta=60°$.
---
**Per porta.** $\tfrac{60°}{50}=1{,}2°$, cioè lo $0{,}67\%$ di $180°$. Potrebbe essere anche un difetto: da questa sola misura il segno resta ignoto.
:::

::: esercizio Determinazione del segno dell'errore [medio]
Come si modifica la fila dell'esercizio precedente per sapere se l'angolo è in eccesso o in difetto?
>>> soluzione
**L'idea.** La curva $\sin^2\tfrac\Delta2$ è simmetrica attorno a zero. Bisogna spostarsi in un punto dove sale da una parte e scende dall'altra.
---
**Il modo.** Si aggiunge un quarto di giro attorno a $x$. La probabilità diventa $\sin^2\bigl(45°+\tfrac\Delta2\bigr)$, più grande di $\tfrac12$ se c'è un eccesso e più piccola se c'è un difetto.
---
**Con i numeri.** Per $\Delta=60°$ si legge $1$ nel $93{,}3\%$ dei casi, per $\Delta=-60°$ nel $6{,}7\%$.
:::

::: esercizio Compromesso fra errori coerenti e casuali [medio]
Ogni impulso, oltre all'errore coerente $\epsilon$, porta una probabilità di errore casuale proporzionale alla durata: $0{,}02\%$ per ogni mezzo giro. Per quali $\epsilon$ i tre colpi sono migliori di uno?
>>> soluzione
**Il conto.** Un colpo: $P+0{,}02\%$, con $P=\sin^2\tfrac{\pi\epsilon}2$. Tre colpi durano due mezzi giri: $P^2+0{,}04\%$.
---
**Il confronto.** Trascurando $P^2$, i tre colpi vincono quando $P>0{,}02\%$.
---
**La soglia.** $\sin\tfrac{\pi\epsilon}2>0{,}0141$, cioè $\epsilon>0{,}9\%$. Con una taratura migliore dell'uno per cento conviene il colpo singolo.
:::

::: esercizio Porta di fase protetta da un'eco [avanzato]
Si vuole un giro di $\theta$ attorno a $z$ ottenuto dalla deriva, e intanto cancellare una deriva parassita $\varphi$, sconosciuta e costante, attorno allo stesso asse. L'eco semplice cancella entrambe. Come si salva il giro voluto, se il verso della spinta voluta si può scegliere?
>>> soluzione
**L'idea.** $X$ rovescia l'effetto di ciò che segue. Se dopo $X$ si inverte anche la spinta voluta, le due inversioni si compensano.
---
**La fila.** Metà del giro con deriva, $R_z(\tfrac\theta2+\varphi)$; poi $X$; poi metà del giro nel verso opposto con la stessa deriva, $R_z(-\tfrac\theta2+\varphi)$; poi $X$.
---
**Il risultato.** $X\,R_z(-\tfrac\theta2+\varphi)\,X=R_z(\tfrac\theta2-\varphi)$, e il prodotto con il primo pezzo dà $R_z(\theta)$. La deriva è sparita. Le porte a due qubit di alcune macchine si fanno con questo schema.
:::

## Hai capito? {#domande}

::: domanda Crescita quadratica di un errore coerente
Un errore coerente, piccolo e sempre uguale, dà lo $0{,}01\%$ di sbagli su una porta. Quanti ne dà su dieci porte uguali in fila?
( ) Circa lo $0{,}1\%$. | È la risposta per errori a caso.
( ) Circa il $10\%$. | Sarebbe una crescita con il cubo del numero di porte.
(x) Circa l'$1\%$. | L'angolo è dieci volte più grande, e la probabilità cresce con il suo quadrato.
:::

::: domanda Informazioni richieste da un impulso composto
Per usare i tre colpi, che cosa bisogna conoscere dell'errore?
(x) Soltanto che è lo stesso per i tre impulsi. | La fila funziona per ogni valore piccolo, di qualunque segno.
( ) Il suo segno. | La probabilità $\sin^4\tfrac{\pi\epsilon}2$ è uguale per $\epsilon$ e $-\epsilon$.
( ) Il suo valore esatto. | Con il valore esatto basterebbe correggere l'impulso.
:::

::: domanda Eco con deriva variabile
Un qubit deriva con velocità costante per la prima metà dell'attesa; durante l'impulso centrale la velocità raddoppia e resta doppia. Che cosa trova l'eco?
( ) Lo stato di partenza: l'eco cancella ogni deriva. | Cancella solo derive uguali nelle due metà.
(x) Lo stato di partenza girato di un angolo pari alla prima deriva. | La seconda metà vale il doppio: tolta la prima, ne resta una.
( ) Uno stato del tutto casuale. | L'angolo rimasto è preciso, e a conoscerlo si potrebbe correggere.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Errori coerenti in fila sommano gli angoli: la probabilità di sbagliare cresce con il quadrato del numero di porte.
- Errori a caso sommano le probabilità, e crescono in proporzione.
- Tre colpi, $90°_x\,180°_y\,90°_x$, elevano al quadrato la probabilità di fallire, senza conoscere l'errore.
- Un'eco cancella una deriva costante: $R_z(\varphi)XR_z(\varphi)=X$.
- Lunghe file di porte uguali misurano errori che una porta sola nasconde.
:::

**Prima di questa lezione**: [Decomposizione in angoli di Eulero](unit:porte-a-un-qubit-3); [Evoluzione temporale e oscillazioni di Rabi](unit:osservabili-e-autovalori-4), per ciò che fa un impulso.

**Dopo questa lezione**: [La porta CNOT](unit:porte-a-piu-qubit-1).

**Per approfondire**: M. H. Levitt e R. Freeman, «NMR population inversion using a composite pulse», 1979; E. L. Hahn, «Spin Echoes», 1950; L. M. K. Vandersypen e I. L. Chuang, «NMR techniques for quantum control and computation», 2004.
