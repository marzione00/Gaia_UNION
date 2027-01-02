---
unit: derivate-e-studio-di-funzione-2
titolo: Regole di derivazione e teorema del valor medio
sottotitolo: Derivare qualunque formula con quattro regole, e dedurre il comportamento intero da quello locale
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Velocità media fra due rilevamenti
Due portali fotografano la stessa auto a $10$ km di distanza, a quattro minuti l'una dall'altra. Il limite è $130$ km/h. Nessuno ha misurato la velocità in un istante. Si può affermare con certezza che il limite è stato superato?
:::

La media è $150$ km/h. Se il tachimetro fosse rimasto sempre sotto $150$, la media sarebbe minore. Quindi in almeno un istante segnava $150$ esatti. È il teorema del valor medio, il ponte fra ciò che accade in un punto e ciò che accade in un intervallo: senza di esso, sapere che $f'>0$ ovunque sarebbe poco per concludere che $f$ cresce. La prima parte della lezione costruisce le regole per derivare qualunque formula, la seconda questo ponte.

## L'idea in parole {#idea}

::: idea Ingranaggi in fila
Se girando la prima ruota di un giro la seconda ne fa tre, e per ogni giro della seconda la terza ne fa due, un giro della prima ne produce sei della terza. Le rapidità si **moltiplicano** lungo la catena. È la regola per derivare una funzione dentro un'altra, e da sola regge l'addestramento delle reti neurali.
:::

Per un prodotto l'immagine è un rettangolo che cresce. Se la base aumenta un poco si aggiunge una striscia alta quanto l'altezza; se aumenta l'altezza, una striscia lunga quanto la base. Le due strisce sono i due termini della regola del prodotto. L'angolino fra le due è trascurabile.

L'analogia ha due limiti.

- Gli ingranaggi hanno rapporti fissi. Nelle funzioni il rapporto cambia da punto a punto, e va calcolato dove si trova la ruota interna in quel momento.
- Il rettangolo può anche ridursi. Le strisce hanno un segno, e se un lato cresce mentre l'altro cala i due contributi si oppongono.

## L'esperimento guidato {#esperimento}

::: previsione Derivata di un prodotto
$x\cdot x=x^2$ ha derivata $2x$. Se si moltiplicassero le derivate dei due fattori, che cosa si otterrebbe?
( ) $2x$, come deve essere.
(x) $1$, quindi la derivata di un prodotto segue un'altra regola.
( ) $x$
( ) $0$
>>> esito
$1\cdot1=1$. La regola giusta è $f'g+fg'$, che qui dà $1\cdot x+x\cdot1=2x$. Per somme e multipli le derivate si comportano come ci si aspetta, per prodotti e quozienti no. Leibniz stesso, nei suoi appunti, provò all'inizio la versione sbagliata.
:::

::: laboratorio funzioni
{"vista":"studio","f":"x^3-3*x","x":[-2.5,2.5],"c":-1.5,"scelte":[{"nome":"x³ − 3x","f":"x^3-3*x","x":[-2.5,2.5],"c":-1.5},{"nome":"sin(x²)","f":"sin(x^2)","x":[-3,3],"c":0.5},{"nome":"x·e⁻ˣ","f":"x*exp(-x)","x":[-0.6,5],"c":0.5}]}
---
Sotto ogni curva c'è la sua derivata. Verifica che la curva sale dove la derivata è sopra l'asse. In $\sin(x^2)$ le oscillazioni sono tutte alte uguali: perché la derivata cresce allontanandosi da zero? In quale punto $x\,e^{-x}$ smette di crescere?
:::

In $\sin(x^2)$ la ruota interna $x^2$ gira sempre più in fretta, con rapidità $2x$, e la derivata è $2x\cos(x^2)$: le onde si infittiscono e diventano ripide. In $x\,e^{-x}$ un fattore cresce e l'altro cala: la derivata $(1-x)e^{-x}$ si annulla in $x=1$, dove i due effetti si equilibrano. È la forma di molti fenomeni che salgono e poi si spengono, per esempio la concentrazione di un farmaco nel sangue.

## Il formalismo {#formalismo}

::: legge Regole di derivazione
$(af+bg)'=af'+bg'$; $\quad(fg)'=f'g+fg'$; $\quad\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$; $\quad\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$.
:::

::: lettura Dall'esterno verso l'interno
{"w":416,"h":176,"items":[{"t":"rect","vuoto":true,"p":[22,56,92,54],"c":"ax","r":12},{"t":"text","p":[68,90],"s":"x","size":19,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[162,56,92,54],"c":"force2","r":12,"parte":"g"},{"t":"text","p":[208,90],"s":"x²","size":19,"i":true,"c":"force2","parte":"g"},{"t":"rect","vuoto":true,"p":[302,56,92,54],"c":"force","r":12,"parte":"f"},{"t":"text","p":[348,90],"s":"sin(x²)","size":19,"i":true,"c":"force","parte":"f"},{"t":"arrow","p":[118,83,158,83],"c":"force2","w":3,"parte":"g"},{"t":"arrow","p":[258,83,298,83],"c":"force","w":3,"parte":"f"},{"t":"text","p":[138,42],"s":"× 2x","size":17,"i":true,"c":"force2","parte":"g"},{"t":"text","p":[278,42],"s":"× cos(x²)","size":17,"i":true,"c":"force","parte":"f"},{"t":"line","p":[68,120,68,142],"c":"accent","w":2},{"t":"line","p":[348,120,348,142],"c":"accent","w":2},{"t":"line","p":[68,142,348,142],"c":"accent","w":2},{"t":"text","p":[208,164],"s":"le rapidità si moltiplicano","size":15,"c":"accent"}]}
---
$$\frac{d}{dx}\,\parte{f}{\sin}\big(\parte{g}{x^2}\big)=\parte{f}{\cos(x^2)}\cdot\parte{g}{2x}$$

[f] $\sin\to\cos$ : la funzione esterna, derivata e calcolata nel punto interno
[g] $x^2\to2x$ : la rapidità dell'ingranaggio interno
:::

Dalle quattro regole seguono le altre derivate di uso comune.

| Funzione | Derivata | Da quale regola |
|---|---|---|
| $\tan x$ | $\tfrac1{\cos^2x}$ | quoziente |
| $\ln x$ | $\tfrac1x$ | catena, da $e^{\ln x}=x$ |
| $\arctan x$ | $\tfrac1{1+x^2}$ | catena, da $\tan(\arctan x)=x$ |
| $x^p$, $p$ reale | $p\,x^{p-1}$ | catena, da $x^p=e^{p\ln x}$ |
| $a^x$ | $a^x\ln a$ | catena, da $a^x=e^{x\ln a}$ |

Quando le regole si combinano conviene procedere dall'esterno. In $x^2\,e^{\sin x}$ l'ultima operazione è un prodotto, quindi si comincia da quella regola; dentro il secondo fattore c'è una catena. L'ordine in cui si **deriva** è l'opposto di quello in cui si **calcola**. Chi si perde può dare un nome ai pezzi, $u=\sin x$ e $v=e^u$, derivare ciascuno e moltiplicare alla fine. È lo stesso schema che segue un programma.

Per prodotti e potenze con molti fattori esiste una scorciatoia: derivare il logaritmo. Da $\ln f=\ln u+\ln v$ segue $\tfrac{f'}f=\tfrac{u'}u+\tfrac{v'}v$, cioè le variazioni **relative** si sommano. Se una popolazione cresce del $2\%$ e i consumi a testa del $3\%$, il consumo totale cresce di circa il $5\%$.

::: legge Teorema del valor medio
Se $f$ è continua su $[a,b]$ e derivabile in $(a,b)$, esiste $c$ fra $a$ e $b$ con $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.
:::

Tre conseguenze su un intervallo: se $f'>0$ la funzione cresce; se $f'=0$ ovunque è costante; se $|f'|\le K$ allora $|f(x)-f(y)|\le K|x-y|$, e la costante di Lipschitz si legge dalla derivata.

L'ultima conseguenza è quella che più spesso si usa nei programmi. Se si sa che la derivata resta fra $-K$ e $K$, si conosce in anticipo quanto un errore sull'ingresso può crescere passando attraverso la funzione, senza provarla su nessun dato. È anche il modo rapido di verificare che una funzione sia una contrazione: basta che la derivata resti, in valore assoluto, sotto un numero minore di $1$. Per il coseno vicino al suo punto fisso il numero è $0{,}84$, e il calcolo ripetuto converge.

::: approfondimento Derivazione automatica
Un programma può calcolare derivate esatte senza formule e senza $h$ piccoli. Basta sostituire ogni numero con una coppia: il valore e la derivata. Sommare due coppie somma entrambe le parti; moltiplicarle applica la regola del prodotto; passare dentro un seno applica la catena. Facendo scorrere le coppie nel programma, alla fine escono insieme il risultato e la sua derivata, con la stessa precisione. Si chiama **differenziazione automatica**, e il laboratorio qui sopra funziona così. Le reti neurali usano la versione che percorre la catena all'indietro, dal risultato verso gli ingressi: con un solo passaggio ottiene le derivate rispetto a milioni di parametri, a un costo pari a pochi calcoli della funzione. È la **retropropagazione**, cioè la regola della catena applicata con ordine.
:::

## Le dimostrazioni {#dimostrazione}

**Il prodotto.** $\dfrac{f(x+h)g(x+h)-f(x)g(x)}h=\dfrac{f(x+h)-f(x)}h\,g(x+h)+f(x)\,\dfrac{g(x+h)-g(x)}h\to f'g+fg'$. Serve che $g$ sia continua, e lo è perché derivabile. $\square$

**La catena.** Si scrive $f(u+k)=f(u)+f'(u)k+r(k)k$ con $r(k)\to0$ e $r(0)=0$. Con $u=g(x)$ e $k=g(x+h)-g(x)$, dividendo per $h$: $\big(f'(u)+r(k)\big)\tfrac kh\to f'(g(x))\,g'(x)$. $\square$

**Dove il massimo è interno la derivata è zero.** Se $f$ ha in $c$ un massimo e $c$ è interno, i rapporti da destra sono negativi o nulli e quelli da sinistra positivi o nulli. Il limite comune può essere soltanto $0$. $\square$

**Il valor medio.** Sia $g(x)=f(x)-\dfrac{f(b)-f(a)}{b-a}(x-a)$, la funzione a cui si è tolta la pendenza media. Vale $g(a)=g(b)$. Per Weierstrass $g$ ha massimo e minimo. Se uno dei due è interno, lì $g'=0$. Se stanno entrambi agli estremi $g$ è costante, e $g'=0$ ovunque. In ogni caso $f'(c)$ è la pendenza media. $\square$

## Esempi svolti {#esempi}

::: esempio Applicazione delle regole di derivazione
Derivare $x^2e^x$, $\dfrac x{x^2+1}$, $\sqrt{1+x^2}$ e $\ln(\cos x)$.

**Prodotto.** $2x\,e^x+x^2e^x=x(x+2)e^x$.

**Quoziente.** $\dfrac{(x^2+1)-x\cdot2x}{(x^2+1)^2}=\dfrac{1-x^2}{(x^2+1)^2}$.

**Catena, due volte.** $\dfrac{2x}{2\sqrt{1+x^2}}=\dfrac x{\sqrt{1+x^2}}$. $\dfrac{-\sin x}{\cos x}=-\tan x$.
:::

::: esempio Grandezze legate
Una scala lunga $5$ m è appoggiata al muro. Il piede si allontana a $0{,}5$ m/s. A che velocità scende la cima quando il piede è a $3$ m dal muro?

**Il legame.** $x^2+y^2=25$, con $x$ e $y$ che dipendono dal tempo. In quell'istante $y=4$.

**Derivare rispetto al tempo.** $2x\,x'+2y\,y'=0$, quindi $y'=-\tfrac xy\,x'$.

**Il valore.** $-\tfrac34\cdot0{,}5=-0{,}375$ m/s. Avvicinandosi a terra il rapporto $\tfrac xy$ cresce, e la cima accelera.
:::

::: esempio Derivazione logaritmica
Derivare $f(x)=x^x$ per $x>0$, e trovare dove è minima.

**Il logaritmo.** $\ln f=x\ln x$, quindi $\tfrac{f'}f=\ln x+1$.

**La derivata.** $f'=x^x(\ln x+1)$. Né la regola della potenza né quella dell'esponenziale da sole sarebbero bastate: variano sia la base sia l'esponente.

**Il minimo.** $\ln x=-1$, cioè $x=\tfrac1e\approx0{,}368$, dove $f\approx0{,}692$. Prima decresce, dopo cresce.
:::

::: esempio Disuguaglianza dimostrata con la derivata
Dimostrare che $\ln(1+x)\le x$ per ogni $x>-1$.

**La funzione differenza.** $g(x)=x-\ln(1+x)$, con $g(0)=0$ e $g'(x)=1-\tfrac1{1+x}=\tfrac x{1+x}$.

**Il segno.** $g'<0$ per $x<0$ e $g'>0$ per $x>0$: la funzione scende fino a $0$ e poi sale.

**La conclusione.** $g(x)\ge g(0)=0$. È la disuguaglianza da cui dipende quella di Gibbs sull'entropia.
:::

Il programma realizza la differenziazione automatica con coppie valore-derivata.

```python Numeri che portano la derivata
from math import cos, exp, sin

class Coppia:
    def __init__(self, v, d=0.0):
        self.v, self.d = v, d
    def __add__(self, b):
        return Coppia(self.v + b.v, self.d + b.d)
    def __mul__(self, b):
        return Coppia(self.v * b.v, self.d * b.v + self.v * b.d)

def seno(a):
    return Coppia(sin(a.v), cos(a.v) * a.d)

def espo(a):
    return Coppia(exp(a.v), exp(a.v) * a.d)

x = Coppia(1.5, 1.0)
f = seno(x * x) + x * espo(x)
formula = 2 * 1.5 * cos(1.5 ** 2) + (1 + 1.5) * exp(1.5)
print("f(1.5)  =", round(f.v, 10))
print("f'(1.5) =", round(f.d, 10))
print("formula =", round(formula, 10))
>>> uscita
f(1.5)  = 7.5006068024
f'(1.5) = 9.3197018077
formula = 9.3197018077
```

## Gli errori tipici {#errori}

::: errore Omissione della derivata interna
La derivata di $e^{-x^2}$ è $-2x\,e^{-x^2}$. Senza il fattore $-2x$ la curva a campana crescerebbe per sempre.
:::

::: errore Monotonia su un dominio non connesso
$-\tfrac1x$ ha derivata $\tfrac1{x^2}>0$ ovunque sia definita, e $f(-1)=1>f(1)=-1$. Il teorema vale su un intervallo, e qui ce ne sono due.
:::

::: errore Ordine dei termini nel quoziente
$f'g-fg'$, in quest'ordine. Un controllo rapido: per $\tfrac1x$ deve uscire una quantità negativa.
:::

## Esercizi {#esercizi}

::: esercizio Derivate di funzioni composte [base]
Deriva $(3x+1)^5$, $x\ln x-x$, $e^{-x}\cos x$ e $\arctan(2x)$.
>>> soluzione
**Le prime due.** $15(3x+1)^4$; $\ln x+1-1=\ln x$.
---
**Le altre.** $-e^{-x}(\cos x+\sin x)$; $\dfrac2{1+4x^2}$.
:::

::: esercizio Intervalli di crescita [base]
Trova gli intervalli in cui $f(x)=x^3-6x^2+9x$ cresce.
>>> soluzione
**La derivata.** $3x^2-12x+9=3(x-1)(x-3)$.
---
**Il segno.** Positiva per $x<1$ e per $x>3$: lì cresce. Fra $1$ e $3$ decresce.
:::

::: esercizio Velocità di crescita di un raggio [medio]
Un palloncino sferico si gonfia a $100$ cm³ al secondo. A che velocità cresce il raggio quando è di $5$ cm? E di $10$ cm?
>>> soluzione
**Il legame.** $V=\tfrac43\pi r^3$, quindi $V'=4\pi r^2\,r'$.
---
**I valori.** $r'=\dfrac{100}{4\pi\cdot25}\approx0{,}318$ cm/s; con il raggio doppio un quarto, $0{,}080$ cm/s.
:::

::: esercizio Derivata della funzione inversa [medio]
$f(x)=x^3+x$ è invertibile. Quanto vale la derivata dell'inversa in $y=2$?
>>> soluzione
**La regola.** Da $g(f(x))=x$ la catena dà $g'(f(x))=\dfrac1{f'(x)}$.
---
**Il punto.** $f(1)=2$ e $f'(1)=4$, quindi $g'(2)=\tfrac14$. Il conto è finito senza scrivere la formula dell'inversa.
:::

::: esercizio Regola di de l'Hôpital [avanzato]
Siano $f(c)=g(c)=0$, con $f$ e $g$ derivabili vicino a $c$ e $g'\neq0$ per $x\neq c$. Dimostra che se $\tfrac{f'}{g'}\to L$ allora $\tfrac fg\to L$. Applicala a $\lim_{x\to0}\tfrac{x-\sin x}{x^3}$.
>>> soluzione
**Una funzione ausiliaria.** Per $x$ fissato, $\phi(t)=f(t)g(x)-g(t)f(x)$ vale $0$ in $t=c$ e in $t=x$.
---
**Il valor medio.** Esiste $\xi$ fra $c$ e $x$ con $\phi'(\xi)=0$: $\dfrac{f(x)}{g(x)}=\dfrac{f'(\xi)}{g'(\xi)}$. Per $x\to c$ anche $\xi\to c$.
---
**L'applicazione.** $\dfrac{1-\cos x}{3x^2}\to\dfrac16$.
---
**Un avvertimento.** Se $\tfrac{f'}{g'}$ è priva di limite la regola tace, e $\tfrac fg$ può averlo lo stesso.
:::

## Hai capito? {#domande}

::: domanda Derivata di $\sin^2x$
La derivata di $\sin^2x$ è:
(x) $2\sin x\cos x$ | La funzione esterna è il quadrato, quella interna il seno.
( ) $\cos^2x$ | Manca la derivata del quadrato.
( ) $2x\cos(x^2)$ | È la derivata di $\sin(x^2)$, con i ruoli scambiati.
:::

::: domanda Conseguenze del teorema del valor medio
Un'escursionista sale di $600$ m in due ore. Che cosa si può affermare?
( ) In ogni istante saliva a $300$ m/h. | Potrebbe avere corso e poi riposato.
( ) A metà tempo saliva a $300$ m/h. | L'istante esiste, e il teorema tace su dove sia.
(x) In almeno un istante saliva esattamente a $300$ m/h. | La derivata raggiunge la pendenza media.
:::

::: domanda Funzioni con la stessa derivata
$f'=g'$ su un intervallo. Allora:
( ) $f=g$ | $x^2$ e $x^2+7$ hanno la stessa derivata.
(x) $f-g$ è costante. | La differenza ha derivata zero ovunque, e il valor medio conclude.
( ) $f$ e $g$ sono rette parallele. | Possono essere curve qualunque, spostate in verticale.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Prodotto: $f'g+fg'$. Quoziente: $\tfrac{f'g-fg'}{g^2}$. Catena: esterna per interna.
- Un legame fra grandezze si deriva rispetto al tempo, e lega le loro velocità.
- Valor medio: da qualche parte la pendenza istantanea è quella media.
- Su un intervallo, il segno di $f'$ decide se $f$ sale o scende.
:::

**Prima di questa lezione**: [Derivata in un punto](unit:derivate-e-studio-di-funzione-1).

**Dopo questa lezione**: [Studio di funzione](unit:derivate-e-studio-di-funzione-3).

**Per approfondire**: M. Spivak, *Calculus*, i capitoli 10 e 11; A. Griewank e A. Walther, *Evaluating Derivatives*.
