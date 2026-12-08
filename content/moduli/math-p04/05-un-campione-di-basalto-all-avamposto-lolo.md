---
id: m05
titolo: Un campione di basalto all'Excubitorium Lolo
sottotitolo: Laboratorio sul raffreddamento di un campione di roccia vulcanica; le misure di temperatura, i rapporti costanti fra intervalli uguali, la legge di composizione che determina un esponenziale, il logaritmo che raddrizza i dati, la stima della costante e il tempo di dimezzamento della differenza
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: esponenziale e legge di composizione; equazioni differenziali del primo ordine; derivata come approssimazione lineare; convergenza e tolleranza
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «L'esponenziale determinata dalla composizione del tempo» e «Quando l'incognita è una funzione del tempo», e problemi AV-P04.05 e AV-P04.08; legge del raffreddamento di Newton; le misure del campione sono di fantasia
---
## Una roccia appena uscita dal forno {#campione}

L'Excubitorium Lolo sorge a un chilometro e mezzo dalla colonia {{colonia}}. Undici ricercatori vi studiano l'attività dei coni vulcanici e una specie che vive soltanto su questo pianeta, e i loro dati arrivano alla colonia attraverso l'antenna dell'avamposto e un ponte radio. Olimpia Sbaraglia, che lavora all'avamposto, studia come si raffredda la lava appena emessa, e per capirlo usa campioni di basalto riscaldati in un forno di laboratorio. Invita la classe di Gilberta Mazzocchi a ripetere una delle sue prove.

Il materiale è semplice: un campione di basalto di qualche centinaio di grammi, un forno, una termocoppia infilata in un foro al centro del campione, un cronometro e un foglio di calcolo. La stanza del laboratorio è tenuta a 25 gradi. Il campione viene portato a 400 gradi, tolto dal forno e appoggiato su un supporto di ceramica; da quel momento si legge la temperatura ogni cinque minuti.

## Le misure {#misure}

Ninfa Bellagamba legge la termocoppia, un compagno scrive. Le temperature, arrotondate al grado, sono queste.

| tempo (min) | 0 | 5 | 10 | 15 | 20 | 30 |
|---|---|---|---|---|---|---|
| temperatura (°C) | 400 | 252 | 164 | 108 | 76 | 44 |
| differenza dalla stanza (°C) | 375 | 227 | 139 | 83 | 51 | 19 |

Il campione si raffredda in fretta all'inizio e sempre più lentamente dopo. Nei primi cinque minuti perde 148 gradi, fra il minuto 15 e il minuto 20 soltanto 32. Gilberta chiede alla classe di guardare la terza riga, la differenza fra la temperatura del campione e quella della stanza, e di dividere ogni valore per il precedente.

## Rapporti costanti {#rapporti}

Ninfa calcola i rapporti fra differenze successive, a cinque minuti di distanza: $227/375\approx0{,}605$, $139/227\approx0{,}612$, $83/139\approx0{,}597$, $51/83\approx0{,}614$. I quattro numeri oscillano attorno a 0,607. Fra il minuto 20 e il minuto 30, un intervallo doppio, il rapporto è $19/51\approx0{,}373$, vicino al quadrato di 0,607, che è circa 0,368. In ogni intervallo di cinque minuti la differenza si riduce della stessa frazione, indipendentemente da quanto è calda la roccia all'inizio dell'intervallo.

Gilberta spiega che cosa significa questa osservazione. Sia $F(t)$ il fattore per cui la differenza viene moltiplicata in un tempo $t$. Se l'effetto di due intervalli successivi dipende soltanto dalla loro durata, si ha
$$F(s+t)=F(s)\,F(t),\qquad F(t)>0.$$
Da questa legge di composizione seguono molte cose. Con $s=t=0$ si ottiene $F(0)=1$; ripetendo l'intervallo di cinque minuti $n$ volte il fattore diventa $F(5)^n$; dividendo cinque minuti in $q$ parti uguali, ogni parte ha fattore $F(5)^{1/q}$. Così il fattore è determinato per ogni tempo razionale, e se $F$ è continua, cosa che per una temperatura è naturale, è determinato per ogni tempo: $F(t)=a^t$, con $a=F(1)$. Scrivendo $a=e^{-k}$, la differenza dalla stanza è
$$D(t)=375\,e^{-kt}.$$
Una legge globale, la composizione degli intervalli, produce una legge locale: derivando, $D'(t)=-k\,D(t)$. La velocità di raffreddamento è proporzionale alla differenza di temperatura, come afferma la legge del raffreddamento di Newton.

## Raddrizzare i dati {#logaritmo}

Per stimare $k$ conviene trasformare l'esponenziale in una retta. Il logaritmo naturale della differenza è $\ln D(t)=\ln375-k\,t$, una funzione di primo grado del tempo. Ninfa calcola i logaritmi delle differenze misurate: circa 5,93, 5,42, 4,93, 4,42, 3,93 e 2,94. Su un grafico con il tempo in ascissa i punti stanno quasi su una retta, che scende di circa 0,50 ogni cinque minuti. La pendenza è circa $-0{,}100$ al minuto, e quindi $k\approx0{,}100$ al minuto. Il numero $k$ ha le dimensioni dell'inverso di un tempo, perché l'esponente $kt$ deve essere un numero puro.

Gilberta fa controllare la stima con i rapporti: con $k=0{,}1$ il fattore per cinque minuti è $e^{-0{,}5}\approx0{,}607$, esattamente la media trovata. Due strade, i rapporti e la retta dei logaritmi, danno la stessa costante.

## Il tempo di dimezzamento {#dimezzamento}

Olimpia chiede dopo quanto tempo la differenza dalla stanza si dimezza. Serve $e^{-kT}=\tfrac12$, cioè $T=\ln2/k\approx6{,}9$ minuti. La stessa durata vale per qualunque livello di partenza: da 375 a circa 188 gradi di differenza servono 6,9 minuti, e altrettanti da 50 a 25. È la firma della legge moltiplicativa.

La classe usa il modello per una previsione: al minuto 40 la differenza dovrebbe essere $375\,e^{-4}\approx6{,}9$ gradi, e il campione dovrebbe segnare circa 31,9 gradi. Ninfa legge la termocoppia al minuto 40 e trova 32. Il modello predice bene, almeno finché le ipotesi restano valide. Olimpia avverte che a temperature molto alte la roccia perde energia soprattutto per irraggiamento, che cresce come la quarta potenza della temperatura assoluta, e la legge di Newton diventa meno precisa; per questo il suo forno arriva soltanto a 400 gradi, lontano dai 1100 della lava vera.

## Le incertezze del laboratorio {#incertezze}

Ninfa nota che le ultime misure sono le più delicate. La termocoppia legge la temperatura con un'incertezza di circa un grado. Quando la differenza dalla stanza è 375 gradi, un grado di errore cambia il logaritmo di circa $1/375$, meno di tre millesimi; quando la differenza è 19 gradi, lo cambia di circa $1/19$, cinque centesimi. Gilberta spiega che la derivata del logaritmo, $1/D$, misura proprio questa sensibilità: più la differenza è piccola, più un errore assoluto fissato pesa sul logaritmo. Per stimare $k$ conviene quindi dare più peso alle misure iniziali, o fermarsi prima che la differenza diventi troppo piccola. Olimpia aggiunge un secondo motivo di cautela: la temperatura al centro del campione e quella sulla superficie differiscono, all'inizio, di qualche grado, e il modello con una sola temperatura vale meglio quando il campione si è un po' uniformato.

## L'equazione dietro le misure {#equazione}

Gilberta scrive l'equazione per la temperatura $y$ del campione, con la stanza a temperatura $b$: $y'=-k\,(y-b)$. Con il dato iniziale $y(0)=y_0$ la soluzione è $y(t)=b+(y_0-b)\,e^{-kt}$, e si verifica derivando. Ogni soluzione si avvicina alla temperatura della stanza, e nessuna la raggiunge in un tempo finito. Ninfa chiede quando il campione si possa dire freddo. Gilberta risponde che serve fissare una tolleranza: se basta essere entro un grado dalla stanza, serve $375\,e^{-0{,}1t}\le1$, cioè $t\ge10\ln375\approx59$ minuti. Con una tolleranza di un decimo di grado servono 23 minuti in più.

## Che cosa resta {#bilancio}

Se in intervalli di tempo uguali una grandezza si riduce sempre della stessa frazione, la legge di composizione $F(s+t)=F(s)F(t)$ e la continuità impongono un esponenziale. Il logaritmo trasforma l'esponenziale in una retta, la cui pendenza dà la costante $k$, e il tempo di dimezzamento $\ln2/k$ è lo stesso a ogni livello. Il raffreddamento di un campione verso la temperatura della stanza risolve l'equazione $y'=-k(y-b)$, e il suo avvicinamento all'equilibrio si descrive con una tolleranza fissata in anticipo.

## Domande di controllo {#controllo}

::: esercizio Una legge di composizione [base]
Una funzione positiva e continua soddisfa $F(s+t)=F(s)F(t)$ e $F(2)=9$. Trova $F(1)$, $F(\tfrac12)$, $F(-1)$ e $F(t)$.
>>> soluzione
$F(1)^2=F(2)=9$ e $F(1)>0$, quindi $F(1)=3$; $F(\tfrac12)=\sqrt3$; $F(-1)=1/F(1)=\tfrac13$; in generale $F(t)=3^t$.
:::

::: esercizio Un ingresso costante e una perdita [medio]
Risolvi $y'=2-y$ con $y(0)=5$, e trova il primo istante in cui $|y(t)-2|\le0{,}03$.
>>> soluzione
$y(t)=2+3e^{-t}$. Serve $3e^{-t}\le0{,}03$, cioè $e^{-t}\le0{,}01$, cioè $t\ge\ln100\approx4{,}61$. La soglia è una tolleranza sull'avvicinamento all'equilibrio, che non viene mai raggiunto esattamente.
:::

::: esercizio Un campione più grande [medio]
Un campione di basalto più grande ha un tempo di dimezzamento della differenza di 14 minuti. Quanto vale $k$, e quale differenza resta dopo 42 minuti partendo da 375 gradi?
>>> soluzione
$k=\ln2/14\approx0{,}0495$ al minuto. Dopo 42 minuti, tre dimezzamenti: $375/8\approx47$ gradi.
:::
