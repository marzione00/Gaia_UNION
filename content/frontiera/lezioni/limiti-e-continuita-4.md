---
unit: limiti-e-continuita-4
titolo: Teorema degli zeri e teorema di Weierstrass
sottotitolo: Che cosa la continuità assicura prima di fare un solo conto, e che cosa succede dove manca
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Equilibrio di un tavolo a quattro gambe
Un tavolo quadrato con quattro gambe uguali traballa su un pavimento irregolare. Prima di cercare un cartoncino, prova a ruotarlo. Entro un quarto di giro c'è sempre una posizione in cui tutte le gambe toccano terra. Come si può esserne certi senza conoscere il pavimento?
:::

La risposta sta in un teorema che si riassume così: una grandezza che varia con continuità e passa da negativa a positiva si annulla lungo la strada. Il pavimento può avere qualunque forma, purché privo di gradini. I teoremi di questa lezione hanno tutti questo carattere: garantiscono che qualcosa **esiste**. Per chi progetta algoritmi sono preziosi, perché cercare una soluzione ha senso soltanto se c'è. E per ciascuno si vedrà che cosa si rompe quando la continuità manca.

## L'idea in parole {#idea}

::: idea Per cambiare riva bisogna attraversare il fiume
Chi parte dalla riva sinistra, arriva sulla destra e cammina senza salti, prima o poi è in mezzo all'acqua. Sapere quando richiede un calcolo; sapere che accade, soltanto la continuità del cammino.
:::

Chi sale in montagna un giorno e scende il giorno dopo per lo stesso sentiero, partendo alla stessa ora, passa in un certo punto alla stessa ora nei due giorni. Basta immaginare le due camminate nello stesso giorno, con due persone: devono incontrarsi.

L'analogia ha due limiti.

- Si parla di una quantità sola che cambia segno. Per due quantità insieme il ragionamento va rifatto in un altro modo: nel piano si può passare da un lato all'altro di un punto girandogli attorno.
- Il cammino avviene sulla retta reale. Fra le sole frazioni si passa da $x^2<2$ a $x^2>2$ senza mai toccare $x^2=2$: serve la completezza.

## L'esperimento guidato {#esperimento}

::: previsione Temperature uguali in punti antipodali
Lungo l'equatore, in questo istante, esistono due punti diametralmente opposti con la stessa temperatura?
( ) È possibile, per coincidenza.
(x) Sì, sempre.
( ) Soltanto agli equinozi.
( ) No: da una parte è giorno e dall'altra notte.
>>> esito
Sia $d$ la differenza fra la temperatura in un punto e quella nel punto opposto. Facendo mezzo giro i due punti si scambiano, e $d$ cambia segno. Variando con continuità, $d$ passa per zero. L'argomento vale per qualunque grandezza continua: pressione, umidità, altitudine.
:::

::: laboratorio funzioni
{"vista":"studio","f":"x^3-x-1","x":[-2,2],"c":1,"scelte":[{"nome":"x³ − x − 1","f":"x^3-x-1","x":[-2,2],"c":1},{"nome":"cos x − x","f":"cos(x)-x","x":[-2,2],"c":0},{"nome":"eˣ − 3x","f":"exp(x)-3*x","x":[-1,2.2],"c":0}]}
---
Sposta il punto e leggi il valore di $f$. Fra quali due valori di $x$ vicini il segno cambia? Per la terza funzione conta quante volte attraversa lo zero, e trova intervalli che isolano ogni soluzione.
:::

La prima cambia segno una volta, fra $1{,}3$ e $1{,}35$. La seconda una volta, vicino a $0{,}74$. La terza vale $1$ in $0$, è negativa in $1$ e di nuovo positiva in $2$: due cambi di segno, due soluzioni, $0{,}62$ e $1{,}51$. Guardando soltanto gli estremi, $0$ e $2$, entrambi positivi, le due soluzioni passerebbero inosservate. Il teorema garantisce una soluzione dove il segno cambia, e tace dove resta uguale.

## Il formalismo {#formalismo}

::: legge Teorema degli zeri
Se $f$ è continua su $[a,b]$ e $f(a)$, $f(b)$ hanno segni opposti, esiste $c$ fra $a$ e $b$ con $f(c)=0$. Più in generale $f$ assume tutti i valori compresi fra $f(a)$ e $f(b)$.
:::

::: legge Teorema di Weierstrass
Una funzione continua su un intervallo chiuso e limitato ha un massimo e un minimo.
:::

::: lettura Un segno che cambia
{"w":412,"h":232,"items":[{"t":"line","p":[24,132,392,132],"c":"muted","w":1.6},{"t":"poly","pts":[[44.0,216.0],[50.6,209.4],[57.2,203.2],[63.9,197.3],[70.5,191.8],[77.1,186.7],[83.8,181.9],[90.4,177.5],[97.0,173.4],[103.6,169.6],[110.2,166.1],[116.9,162.9],[123.5,159.9],[130.1,157.2],[136.8,154.7],[143.4,152.3],[150.0,150.2],[156.6,148.1],[163.2,146.2],[169.9,144.5],[176.5,142.8],[183.1,141.2],[189.8,139.6],[196.4,138.1],[203.0,136.5],[209.6,135.0],[216.2,133.4],[222.9,131.8],[229.5,130.1],[236.1,128.2],[242.8,126.3],[249.4,124.2],[256.0,122.0],[262.6,119.6],[269.2,116.9],[275.9,114.1],[282.5,111.0],[289.1,107.6],[295.8,103.9],[302.4,99.9],[309.0,95.6],[315.6,90.9],[322.2,85.8],[328.9,80.3],[335.5,74.4],[342.1,68.1],[348.8,61.2],[355.4,53.9],[362.0,46.0]],"c":"ax","w":3},{"t":"line","p":[44,132,44,216.0],"c":"force","w":2,"dash":true,"parte":"a"},{"t":"circle","p":[44,216.0,6],"c":"force","parte":"a"},{"t":"text","p":[44,122],"s":"a","size":18,"i":true,"c":"force","parte":"a"},{"t":"text","p":[58,222.0],"s":"f(a) < 0","size":15,"c":"force","a":"start","parte":"a"},{"t":"line","p":[362,132,362,46.0],"c":"force2","w":2,"dash":true,"parte":"b"},{"t":"circle","p":[362,46.0,6],"c":"force2","parte":"b"},{"t":"text","p":[362,152],"s":"b","size":18,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[348,48.0],"s":"f(b) > 0","size":15,"c":"force2","a":"end","parte":"b"},{"t":"circle","p":[221.6,132,6],"c":"accent","parte":"c"},{"t":"text","p":[221.6,156],"s":"c","size":18,"i":true,"c":"accent","parte":"c"}]}
---
$$\parte{a}{f(a)<0}\;,\quad\parte{b}{f(b)>0}\;\;\Longrightarrow\;\;\text{esiste }\parte{c}{c}\;:\;f(c)=0$$

[a] $f(a)<0$ : si parte sotto l'asse
[b] $f(b)>0$ : si arriva sopra, senza staccare la matita
[c] $c$ : almeno un attraversamento: potrebbero essere tre, o cinque
:::

Ogni ipotesi è necessaria, e la tabella mostra che cosa si perde.

| Ipotesi tolta | Esempio | Che cosa succede |
|---|---|---|
| continuità, per gli zeri | $\operatorname{sgn}x+\tfrac12$ su $[-1,1]$ | cambia segno senza annullarsi |
| intervallo chiuso | $x$ su $(0,1)$ | massimo e minimo mancano |
| intervallo limitato | $\arctan x$ su $\mathbb R$ | estremo superiore $\tfrac\pi2$, mai raggiunto |
| continuità, per il massimo | $x-\lfloor x\rfloor$ su $[0,1]$ | si avvicina a $1$ e ricade a $0$ |

Dal teorema degli zeri discende un risultato sui punti fissi: una funzione continua da $[a,b]$ in $[a,b]$ ne ha almeno uno. Basta applicare il teorema a $g(x)=f(x)-x$, che è positiva o nulla in $a$ e negativa o nulla in $b$. Le contrazioni ne avevano uno solo e un metodo per trovarlo; qui si sa soltanto che c'è.

::: approfondimento Paradosso di Buridano
La continuità ha anche un risvolto scomodo. Un dispositivo deve decidere fra due uscite, $0$ e $1$, in base a un ingresso che varia con continuità, e deve farlo entro un tempo fissato. Se il suo stato dopo quel tempo dipende in modo continuo dall'ingresso, e per ingressi bassi vale $0$, per ingressi alti $1$, allora esiste un ingresso per cui vale $\tfrac12$: il dispositivo è ancora indeciso. Gli ingegneri elettronici conoscono il fenomeno con il nome di metastabilità, e lo incontrano ogni volta che un segnale arriva nell'istante in cui un circuito lo sta leggendo. Eliminarlo è impossibile. Si può renderlo raro, aspettando un po' di più: la probabilità di restare indecisi si dimezza a ogni breve attesa. È la versione moderna dell'asino di Buridano, fermo fra due mucchi di fieno identici.
:::

## Le dimostrazioni {#dimostrazione}

**Il teorema degli zeri.** Si divide $[a,b]$ a metà e si tiene la metà in cui i segni agli estremi sono opposti; se nel punto medio $f$ vale zero si è finito. Si ottengono intervalli incastrati $[a_n,b_n]$, che stringono un punto $c$, con $f(a_n)\le0\le f(b_n)$. Per continuità $f(a_n)\to f(c)$ e $f(b_n)\to f(c)$, quindi $f(c)\le0\le f(c)$. $\square$

**Weierstrass.** Sia $M=\sup f$, per ora anche infinito, e si scelgano punti $x_n$ con $f(x_n)\to M$. Per Bolzano-Weierstrass una sottosuccessione tende a un punto $c$, che sta in $[a,b]$ perché l'intervallo è chiuso. Per continuità i valori tendono a $f(c)$. Quindi $M=f(c)$: è finito ed è raggiunto. $\square$

**Il tavolo.** Si tengano a terra due gambe opposte, e sia $h(\theta)$ l'altezza delle altre due sul pavimento, contata con segno, quando il tavolo è ruotato di $\theta$. Dopo un quarto di giro le coppie si scambiano i ruoli e il segno si inverte. Se il pavimento è continuo e poco ripido, $h$ varia con continuità, e da qualche parte è zero. $\square$

## Esempi svolti {#esempi}

::: esempio Separazione delle soluzioni di un'equazione
Quante soluzioni ha $e^x=3x$, e dove stanno?

**I segni.** $f(x)=e^x-3x$: $f(0)=1$, $f(1)\approx-0{,}28$, $f(2)\approx1{,}39$.

**Almeno due.** Una fra $0$ e $1$, una fra $1$ e $2$.

**Al più due.** $e^x$ è una curva che piega sempre verso l'alto, e una retta la taglia al massimo in due punti. La bisezione dà $0{,}6191$ e $1{,}5121$.
:::

::: esempio Bisezione di un'area
Una torta ha forma irregolare. Esiste sempre un taglio diritto verticale che la divide in due parti di area uguale? E in una direzione qualsiasi?

**La grandezza che varia.** $A(x)$, l'area a sinistra del taglio in $x$: passa da $0$ all'area totale $T$.

**La continuità.** Spostando il taglio di $\delta$, l'area cambia al più di $\delta$ per l'altezza della torta.

**La conclusione.** Per qualche $x$ vale $\tfrac T2$. Lo stesso in ogni direzione, e con un ragionamento in più si possono dividere a metà due torte con un taglio solo.
:::

::: esempio Effetti di una soglia discontinua
Un'agevolazione da $1000$ euro spetta a chi guadagna fino a $20\,000$ euro. Che cosa accade vicino alla soglia, e come si corregge?

**Il salto.** Chi guadagna $20\,001$ euro ne ha $999$ in meno di chi ne guadagna $20\,000$: il reddito finale è discontinuo e, attraversando la soglia, scende.

**La correzione.** Si riduce l'agevolazione con gradualità, per esempio $0{,}25$ euro per ogni euro oltre la soglia: sparisce a $24\,000$.

**Il risultato.** Il reddito finale diventa continuo e crescente: guadagnare di più conviene sempre.
:::

Il programma cerca tutti i cambi di segno su una griglia e affina ciascuno con la bisezione.

```python Trovare gli zeri con una griglia
from math import exp, sin

def zeri(f, a, b, n):
    trovati = []
    h = (b - a) / n
    for k in range(n):
        s, d = a + k * h, a + (k + 1) * h
        if f(s) * f(d) < 0:
            for _ in range(60):
                m = (s + d) / 2
                if f(s) * f(m) <= 0:
                    d = m
                else:
                    s = m
            trovati.append(round((s + d) / 2, 4))
    return trovati

print("e^x = 3x:", zeri(lambda x: exp(x) - 3 * x, -1, 3, 10))
g = lambda x: sin(x) - x / 10
for n in (3, 10, 40):
    print(f"sin x = x/10, n = {n:2}:", zeri(g, 0.5, 10, n))
>>> uscita
e^x = 3x: [0.6191, 1.5121]
sin x = x/10, n =  3: [2.8523]
sin x = x/10, n = 10: [2.8523, 7.0682, 8.4232]
sin x = x/10, n = 40: [2.8523, 7.0682, 8.4232]
```

Con una griglia troppo larga due soluzioni vicine si nascondono a vicenda. Nessuna griglia garantisce di averle trovate tutte: per questo serve uno studio della funzione, con le derivate della prossima stazione.

## Gli errori tipici {#errori}

::: errore Segni uguali e assenza di zeri
$x^2-1$ è positiva in $-2$ e in $2$, e si annulla due volte. Il teorema funziona in un verso solo.
:::

::: errore Teorema applicato a una funzione discontinua
$\tfrac1x$ è negativa in $-1$ e positiva in $1$, senza alcuno zero. La bisezione si fermerebbe vicino a $0$ annunciando una soluzione falsa: conviene controllare che $|f|$ sia piccolo.
:::

::: errore Massimo su un dominio non compatto
Su un intervallo aperto o illimitato l'esistenza va verificata. Un programma di ottimizzazione che insegue $\arctan x$ corre verso destra per sempre.
:::

## Esercizi {#esercizi}

::: esercizio Esistenza di uno zero e passi di bisezione [base]
Dimostra che $x^5+x-3$ ha uno zero fra $1$ e $2$. Quanti passi di bisezione servono per tre decimali?
>>> soluzione
**I segni.** $1+1-3=-1$ e $32+2-3=31$; il polinomio è continuo.
---
**I passi.** $2^{-n}<0{,}0005$ dà $n=11$.
:::

::: esercizio Esistenza di massimo e minimo [base]
Quali funzioni hanno massimo sull'intervallo indicato? $x^2$ su $[-1,2]$; $\tfrac1x$ su $(0,1]$; $x^2$ su $(-1,2)$; $\sin x$ su $\mathbb R$.
>>> soluzione
**Sì.** La prima, $4$ in $x=2$. L'ultima, $1$, infinite volte: le ipotesi mancano e il massimo c'è lo stesso.
---
**No.** $\tfrac1x$ è illimitata. $x^2$ su $(-1,2)$ si avvicina a $4$ senza raggiungerlo.
:::

::: esercizio Zeri dei polinomi di grado dispari [medio]
Dimostra che ogni polinomio reale di grado dispari ha almeno uno zero reale. Perché per il grado pari è falso?
>>> soluzione
**Gli estremi.** Comanda $a_nx^n$ con $n$ dispari: i limiti a $+\infty$ e a $-\infty$ sono infiniti di segno opposto.
---
**Il teorema.** Esistono quindi $a$ e $b$ con segni opposti, e fra i due uno zero.
---
**Il grado pari.** I due infiniti hanno lo stesso segno: $x^2+1$ resta sopra l'asse.
:::

::: esercizio Corda universale applicata a una corsa [medio]
Un corridore percorre $24$ km in due ore. Dimostra che esiste un'ora esatta di corsa in cui ha percorso esattamente $12$ km.
>>> soluzione
**La funzione.** $g(t)=s(t+1)-s(t)$, per $t$ fra $0$ e $1$: la strada fatta nell'ora che comincia in $t$.
---
**Gli estremi.** $g(0)+g(1)=s(2)-s(0)=24$. Se $g(0)$ è diverso da $12$, uno dei due valori sta sotto $12$ e l'altro sopra.
---
**La conclusione.** $g$ è continua, quindi vale $12$ in qualche istante.
:::

::: esercizio Monotonia di una funzione continua iniettiva [avanzato]
$f$ è continua e iniettiva su $[a,b]$. Dimostra che è strettamente monotona, e che l'inversa è continua.
>>> soluzione
**Monotona.** Sia $f(a)<f(b)$. Se per qualche $x<y$ fosse $f(x)>f(y)$, si troverebbero tre punti con il valore di mezzo più alto o più basso degli altri due. Un'altezza intermedia verrebbe allora assunta due volte, contro l'iniettività.
---
**Inversa.** Sia $y_n\to y$ con $y_n=f(x_n)$, $y=f(x)$. Se $x_n$ restasse lontana da $x$, una sottosuccessione tenderebbe a un $z\neq x$.
---
**L'assurdo.** Per continuità $f(z)=\lim y_n=y=f(x)$, contro l'iniettività. Quindi $x_n\to x$.
---
**L'uso.** Così si sa che radici, logaritmi e arcotangente sono continue, essendo inverse di funzioni continue.
:::

## Hai capito? {#domande}

::: domanda Conclusioni da un cambio di segno
$f$ è continua, $f(0)=3$ e $f(5)=-1$. Quale affermazione è certa?
( ) $f$ ha un solo zero fra $0$ e $5$. | Ne ha almeno uno; possono essere tre, o infiniti.
( ) $f$ è decrescente. | Può salire e scendere molte volte.
(x) $f$ assume il valore $2$ da qualche parte. | $2$ sta fra $-1$ e $3$.
:::

::: domanda Assenza di massimo su un intervallo aperto
Perché $f(x)=x$ su $(0,1)$ è priva di massimo?
(x) L'estremo $1$ è escluso dall'intervallo. | I valori si avvicinano a $1$ e nessun punto lo realizza.
( ) È illimitata. | Sta tutta fra $0$ e $1$.
( ) È discontinua. | È continua: a mancare è l'ipotesi sull'intervallo.
:::

::: domanda Bisezione applicata a una funzione con asintoto
La bisezione restituisce $x=1{,}5708$ per la funzione $\tan x$ fra $1$ e $2$. È uno zero?
( ) Sì, perché il segno cambia. | Cambia attraverso un asintoto: la continuità manca.
(x) No: in $\tfrac\pi2$ la funzione esplode. | Il segno cambia passando per l'infinito, e $|\tan x|$ vicino a quel punto è enorme.
( ) Sì, a meno di arrotondamenti. | Avvicinandosi a quel punto $|\tan x|$ cresce invece di ridursi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Continua e con segni opposti agli estremi: almeno uno zero, e la bisezione lo trova.
- Continua su un intervallo chiuso e limitato: massimo e minimo esistono.
- Tolta un'ipotesi, la garanzia cade.
- Vicino a un salto un errore minuscolo cambia la decisione.
:::

**Prima di questa lezione**: [Calcolo dei limiti](unit:limiti-e-continuita-3).

**Dopo questa lezione**: [Derivata in un punto](unit:derivate-e-studio-di-funzione-1).

**Per approfondire**: R. Courant e H. Robbins, *Che cos'è la matematica?*, il capitolo 6; M. Spivak, *Calculus*, i capitoli 7 e 8.
