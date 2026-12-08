---
id: m11
titolo: La temperatura delle saline
sottotitolo: All'avamposto che studia gli organismi del sale, un dialogo su come costruire una sinusoide per la temperatura di una giornata lunga quasi trentaquattro ore: livello medio, ampiezza, periodo e fase, la disequazione delle ore più calde, l'asimmetria fra il riscaldamento e il raffreddamento e il calo improvviso di un'eclissi
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:avamposto
concetti: sinusoidi, ampiezza, periodo e fase; disequazioni goniometriche; equazioni goniometriche; funzioni goniometriche inverse; selezione delle soluzioni in un intervallo
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Equazioni e famiglie di soluzioni», «Disequazioni goniometriche» e «Dal cerchio al tempo: costruire una sinusoide»; i dati del sensore sono di fantasia e il dialogo è di fantasia
c-om: 2*3.14159265/dayH
c-tmax: 4+dayH/2
c-t1: 4+2.4189*dayH/(2*3.14159265)
c-t2: 4+3.8643*dayH/(2*3.14159265)
c-len: 1.4454*dayH/(2*3.14159265)
---
## La scena {#scena}

L'Excubitorium Tomar sta a poca distanza dalla base di {{colonia}}, ai margini delle saline costiere. Otto ricercatori vi studiano gli organismi che tollerano il sale, fra cui la specie endemica Calamoneella halophila. I dati arrivano alla colonia per ponte radio, e Corrado Pallavicini è venuto a controllare l'antenna. Ottavia Lanzoni e Nicolò Fabbriani lo hanno accompagnato, e davanti allo schermo del sensore di temperatura delle saline comincia una conversazione.

## Il dialogo {#dialogo}

**Nicolò.** La curva della temperatura sale e scende come un'onda. È un seno?

**Ottavia.** Assomiglia a un seno, e possiamo provare a descriverla con una sinusoide. Che cosa ci serve?

**Corrado.** Il valore medio, l'escursione, la durata del ciclo e il momento in cui cade il minimo. Il sensore dice che nelle ultime settimane la minima è stata in media di 19 gradi e la massima di 35.

**Ottavia.** Il livello medio è la media fra i due estremi, $(19+35)/2=27$ gradi, proprio la temperatura media del pianeta. L'ampiezza è metà dell'escursione, $(35-19)/2=8$ gradi.

**Nicolò.** E il periodo è la durata del giorno, circa {{dayH|1}} ore. Quindi la pulsazione è $\omega=2\pi/{{dayH|2}}\approx{{om|3}}$ radianti all'ora.

**Corrado.** La minima cade verso le 4, contando le ore dalla mezzanotte locale, poco prima dell'alba.

**Ottavia.** Allora conviene usare un coseno con il segno meno, che vale $-1$ all'inizio del ciclo. Con $t$ in ore,
$$T(t)=27-8\cos\big(\omega\,(t-4)\big).$$
Per $t=4$ l'argomento è zero, il coseno vale 1 e la temperatura 19. La massima cade mezzo periodo dopo, quando il coseno vale $-1$: a circa {{tmax|1}} ore, con 35 gradi.

**Nicolò.** La fase è quel 4 dentro la parentesi?

**Ottavia.** La fase colloca l'inizio del ciclo. Scritta come $\cos(\omega t-4\omega)$, la fase è $-4\omega$ radianti, ma nel tempo è più chiaro leggerla come uno spostamento di 4 ore verso destra della curva $27-8\cos(\omega t)$.

**Corrado.** I ricercatori vogliono sapere per quante ore le saline superano i 33 gradi. Sopra quella temperatura l'acqua evapora più in fretta e il sale cristallizza ai bordi delle vasche.

**Ottavia.** È una disequazione: $27-8\cos u\ge33$, con $u=\omega(t-4)$. Sottraendo 27 e dividendo per $-8$, il verso si inverte:
$$\cos u\le-\tfrac34.$$

**Nicolò.** Sulla circonferenza goniometrica sono i punti con ascissa minore o uguale a $-0{,}75$, l'arco a sinistra. Gli estremi sono gli angoli con coseno $-0{,}75$: $\arccos(-0{,}75)\approx2{,}419$ radianti, e il suo simmetrico, $2\pi-2{,}419\approx3{,}864$.

**Ottavia.** In un ciclo la disequazione vale per $2{,}419\le u\le3{,}864$. Tornando al tempo, si divide per $\omega$ e si aggiungono le 4 ore.

**Nicolò.** Dalle {{t1|1}} alle {{t2|1}} circa: poco meno di otto ore, {{len|1}} per l'esattezza. E sono centrate sulla massima delle {{tmax|1}}.

**Corrado.** Ogni giorno, quindi, un intervallo di quasi otto ore. Sulla Terra, con un giorno di 24 ore e la stessa curva, sarebbero meno di sei.

**Ottavia.** Perché la frazione di ciclo è la stessa, $(3{,}864-2{,}419)/(2\pi)\approx23\%$, e cambia soltanto la durata del ciclo. Le disequazioni goniometriche si risolvono sulla circonferenza; la durata in ore dipende dal periodo.

**Nicolò.** E di notte? Quante ore la temperatura resta sotto i 21 gradi?

**Ottavia.** Prova tu. La disequazione è $27-8\cos u<21$.

**Nicolò.** Diventa $\cos u>0{,}75$, cioè l'arco a destra fra $-\arccos0{,}75$ e $\arccos0{,}75$, circa $\pm0{,}723$ radianti. L'arco vale circa 1,445 radianti, la stessa ampiezza dell'arco delle ore calde.

**Ottavia.** Era prevedibile: 21 e 33 sono simmetrici rispetto al livello medio, 27, e la sinusoide passa lo stesso tempo sopra 33 e sotto 21. Anche le ore fresche sono quindi circa {{len|1}}, centrate sulla minima delle 4.

**Nicolò.** Guardando lo schermo, però, la curva non è proprio simmetrica. Al mattino sale più in fretta di quanto scenda la sera.

**Corrado.** È vero. La radiazione della stella riscalda il sale in poche ore, mentre di notte il calore si disperde lentamente nell'aria densa.

**Ottavia.** Una sola sinusoide è simmetrica per costruzione: il tratto in salita e quello in discesa durano mezzo periodo ciascuno. Per descrivere l'asimmetria si può sommare una seconda sinusoide con periodo dimezzato e ampiezza più piccola. Somme di sinusoidi con periodi sempre più corti descrivono qualunque curva periodica regolare: lo mostrò Fourier, nell'Ottocento, studiando la propagazione del calore.

**Nicolò.** E quel buco nella curva di tre settimane fa? La temperatura è scesa di colpo di due gradi a metà pomeriggio.

**Corrado.** Un'eclissi. La luna è passata davanti alla stella, e per mezz'ora le saline hanno ricevuto meno luce.

**Ottavia.** Un evento che il modello periodico non può prevedere da solo, perché dipende dal moto della luna, con un periodo diverso da quello del giorno. Il modello descrive il ritmo regolare; gli scarti dal modello rivelano tutto il resto.

**Nicolò.** Un'ultima cosa. La stella è più alta a mezzogiorno, cioè a metà del giorno, verso le 17 della mezzanotte locale. Perché la massima temperatura arriva alle 21?

**Corrado.** Perché il sale e l'aria accumulano calore. Anche dopo mezzogiorno la stella porta più energia di quanta le saline ne perdano, e la temperatura continua a salire finché le due quantità si pareggiano.

**Ottavia.** Nel linguaggio delle sinusoidi, la curva della temperatura è sfasata di circa quattro ore rispetto a quella della luce. Due fenomeni con lo stesso periodo possono avere fasi diverse, e la differenza di fase misura il ritardo dell'uno rispetto all'altro. Sulla Terra lo stesso ritardo sposta la massima di una giornata estiva verso il primo pomeriggio.

## Che cosa resta {#bilancio}

Una sinusoide si costruisce da quattro informazioni: il livello medio, che è la media fra massimo e minimo, l'ampiezza, che è metà dell'escursione, il periodo, che dà la pulsazione $\omega=2\pi/T$, e l'istante del minimo o del massimo, che fissa la fase. La disequazione sulle ore più calde si risolve sulla circonferenza, poi si torna al tempo dividendo per la pulsazione; la frazione di ciclo dipende soltanto dalla soglia, la durata in ore anche dal periodo. Due fenomeni con lo stesso periodo possono avere fasi diverse, e la differenza misura il ritardo dell'uno sull'altro. Una sinusoide sola è simmetrica, e l'asimmetria di una curva reale richiede la somma di più sinusoidi. Gli eventi come le eclissi appaiono come scarti dal modello.

## Domande di controllo {#controllo}

::: esercizio Una sinusoide dai dati [avanzato]
Una vasca delle saline oscilla fra 22 e 30 gradi, con la minima alle 5 e un periodo di {{dayH|1}} ore. Scrivi la funzione della temperatura.
>>> soluzione
Livello medio 26, ampiezza 4, pulsazione $\omega=2\pi/{{dayH|2}}$: $T(t)=26-4\cos\big(\omega(t-5)\big)$. Controllo: $T(5)=22$.
:::

::: esercizio Le ore fresche [avanzato]
Con il modello del dialogo, per quante ore al giorno la temperatura resta sotto i 23 gradi?
>>> soluzione
$27-8\cos u<23$ dà $\cos u>\tfrac12$, cioè $-\tfrac\pi3<u<\tfrac\pi3$ in un ciclo. L'intervallo vale $\tfrac{2\pi}3$, un terzo del ciclo: circa ${{dayH|2}}/3$ ore, poco più di undici.
:::

::: esercizio Lo stesso modello sulla Terra [avanzato]
Con la stessa curva e un periodo di 24 ore, per quante ore la temperatura supererebbe i 33 gradi?
>>> soluzione
La frazione di ciclo resta $(3{,}864-2{,}419)/(2\pi)\approx0{,}230$, quindi circa $0{,}230\cdot24\approx5{,}5$ ore.
:::

::: esercizio Il ritardo della temperatura [avanzato]
Se la massima temperatura cadesse sei ore dopo il mezzogiorno locale, di quale frazione del periodo sarebbe sfasata rispetto alla luce, in un giorno di {{dayH|1}} ore? Esprimi lo sfasamento in radianti.
>>> soluzione
La frazione è $6/{{dayH|2}}$, e lo sfasamento vale $2\pi\cdot6/{{dayH|2}}$ radianti, poco più di un sesto di giro.
:::
