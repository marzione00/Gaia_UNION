---
id: m14
titolo: Le tavole della miniera Rais
sottotitolo: Fra le macchine ferme di una miniera costiera abbandonata, le tavole delle maree che sbagliavano mostrano i limiti della trigonometria come strumento di misura e di previsione: le sinusoidi che si sommano e battono, i triangoli sulla superficie curva di un pianeta, le misure vicino a novanta gradi e i triangoli troppo sottili
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:miniera-abbandonata
concetti: sinusoidi, ampiezza, periodo e fase; formule di addizione; triangolo rettangolo; tangente; teorema dei seni
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Dai triangoli ai valori notevoli», «Triangoli qualunque: area, seni e coseni», «Le identità come conseguenze delle rotazioni» e «Dal cerchio al tempo: costruire una sinusoide»; i dati delle maree sono di fantasia
c-exc: 433000/(R*R)*180/3.14159265
---
## Le macchine ferme {#miniera}

La Miniera Rais fu abbandonata sei anni fa, quando il filone di minerale dei fondali costieri si esaurì. Portare il minerale in orbita richiedeva di raggiungere la velocità di fuga del pianeta, circa {{vesc|1}} km/s, e il costo aveva ormai superato il valore del carico. Restano i serbatoi, i container e le macchine ferme, e in un container l'archivio della miniera.

Corrado Pallavicini vi ha trovato le tavole delle maree usate dai minatori, e un registro dei guasti: due volte, in pochi anni, la marea aveva sommerso i rover sui fondali in un momento in cui le tavole la davano bassa. Ottavia Lanzoni porta la classe a capire che cosa fosse andato storto, e la ricerca diventa una rassegna dei limiti degli strumenti studiati.

## Primo limite: le sinusoidi che si sommano {#battimenti}

Le tavole della Rais usavano una sola sinusoide, la marea dovuta alla luna, con un periodo di circa 17,4 ore e un'ampiezza di 1,5 metri. Corrado ricorda che anche la stella solleva una marea, più debole, con un periodo pari a metà del giorno del pianeta, circa {{dayH|1}}/2 ore, cioè poco meno di 17 ore. Supponiamo che la sua ampiezza sia di mezzo metro.

Le due sinusoidi hanno periodi vicini ma diversi. Quando i loro massimi coincidono, le ampiezze si sommano, e l'escursione intorno al livello medio arriva a 2 metri; quando un massimo coincide con un minimo, si sottraggono, e l'escursione scende a 1 metro. Il passaggio da un caso all'altro è lento: le due onde si sfasano di poco a ogni ciclo, e tornano in fase dopo un intervallo $T_b$ tale che
$$\frac1{T_b}=\frac1{16{,}9}-\frac1{17{,}4}\approx0{,}0017\ \text{all'ora},$$
cioè circa 590 ore, quasi venticinque giorni terrestri. Sulla Terra lo stesso fenomeno produce le maree vive e le maree morte, a distanza di circa due settimane.

Le formule di addizione spiegano la somma. Con pulsazioni $\omega_1$ e $\omega_2$ e la stessa ampiezza, $\cos(\omega_1t)+\cos(\omega_2t)=2\cos\big(\tfrac{\omega_1-\omega_2}2t\big)\cos\big(\tfrac{\omega_1+\omega_2}2t\big)$: un'oscillazione rapida con un'ampiezza che varia lentamente. Una sola sinusoide, per quanto ben adattata ai dati di una settimana, resta incapace di descrivere questa modulazione, e la prevede male proprio nei giorni in cui le due maree si sommano. Le tavole della Rais sbagliavano di mezzo metro nei giorni delle maree vive, e i rover finivano sott'acqua.

## Secondo limite: i triangoli su una sfera {#sfera}

Le mappe della miniera erano costruite con triangoli piani, e funzionavano. Ottavia chiede fino a quale scala. Sulla superficie di una sfera i lati di un triangolo sono archi di cerchio massimo, e la somma degli angoli supera $180°$: l'eccesso, in radianti, è uguale all'area del triangolo divisa per il quadrato del raggio. Per un triangolo equilatero con lati di mille chilometri, area circa 433 000 chilometri quadrati, l'eccesso è circa {{exc|2}} gradi; per un triangolo di un chilometro di lato è meno di un centomilionesimo di radiante, del tutto trascurabile.

Per i rilievi della colonia, che coprono pochi chilometri, la trigonometria piana basta. Per la navigazione da un continente all'altro serve la trigonometria sferica, con formule proprie, che i navigatori e gli astronomi usano da secoli.

## Terzo limite: vicino a novanta gradi {#novanta}

Nel registro della miniera Nicolò Fabbriani trova una misura sbagliata dell'altezza di una gru, fatta da 5 metri di distanza: angolo di elevazione $80°$, altezza $5\tan80°\approx28{,}4$ metri. Corrado la ripete da 30 metri e trova $43{,}6°$, cioè $30\tan43{,}6°\approx28{,}6$ metri. I due risultati concordano, ma con un errore di un grado il primo diventerebbe $5\tan81°\approx31{,}6$ metri, il secondo $30\tan44{,}6°\approx29{,}6$. Vicino a $90°$ la tangente cresce senza limite, e un piccolo errore sull'angolo produce un grande errore sull'altezza. La regola pratica è misurare da una distanza paragonabile all'altezza, dove l'angolo sta intorno ai 45 gradi.

## Quarto limite: i triangoli troppo sottili {#sottili}

Un'altra pagina riporta la posizione di una boa ricavata con una base di 10 metri e due angoli di $88°$ e $89°$: l'angolo alla boa è di $3°$. Il teorema dei seni dà la distanza, $10\sin89°/\sin3°\approx191$ metri, ma il risultato è fragile. Se l'angolo alla boa fosse $2{,}5°$, per un errore di mezzo grado su una delle misure, la distanza diventerebbe circa 229 metri. Quando un angolo è molto piccolo il suo seno cambia molto in proporzione, e gli errori si amplificano. Un triangolo ben condizionato ha angoli non troppo piccoli, e la base va scelta abbastanza lunga.

## Le nuove tavole {#nuove}

Corrado prepara le tavole nuove con due componenti: $h(t)=2+1{,}5\cos\big(\omega_1(t-t_1)\big)+0{,}5\cos\big(\omega_2(t-t_2)\big)$, con le pulsazioni dei due periodi e le fasi ricavate dalle registrazioni del mareografo. Le finestre di lavoro si trovano ora con una calcolatrice, perché l'equazione $h(t)=1$ mescola due periodi diversi e non si riduce a una sola funzione goniometrica; Corrado le calcola ora per ora e affina gli istanti con il metodo di bisezione. Nei giorni delle maree vive la bassa marea scende a 0 metri e le finestre si allargano; nei giorni delle maree morte la marea scende appena a 1 metro, e le finestre si riducono quasi a nulla. La miniera Paca ha ricevuto le tavole nuove, e il capo della miniera ha spostato la manutenzione dei rover proprio in quei giorni.

## Quinto limite: i raggi che si piegano {#rifrazione}

L'ultimo limite riguarda la luce stessa. La trigonometria dei rilievi suppone che i raggi viaggino in linea retta, dall'oggetto all'occhio o al teodolite. Nell'aria densa del pianeta, {{pBar|2}} bar al suolo, i raggi radenti al terreno si piegano, perché la densità dell'aria cambia con la quota, e un oggetto lontano appare un poco più alto di dove si trova. Su qualche centinaio di metri l'effetto è trascurabile; su molti chilometri, e con angoli vicini all'orizzonte, sposta gli angoli di qualche primo, e i topografi lo correggono con tavole apposite. Corrado racconta che i registri della Rais riportano una boa lontana che, nelle mattine fredde, sembrava sollevata sopra il mare: un miraggio, dovuto a uno strato d'aria più fredda vicino all'acqua.

## Che cosa resta {#bilancio}

La trigonometria è uno strumento preciso dentro i suoi limiti. Una sinusoide sola descrive un fenomeno con un solo periodo, e due sinusoidi con periodi vicini producono battimenti che nessuna delle due prevede da sola. La trigonometria piana vale sulle piccole distanze, e su scala planetaria servono i triangoli sferici. Le misure vicino a novanta gradi e i triangoli con un angolo piccolo amplificano gli errori. Tavole con due componenti prevedono anche le maree vive e quelle morte. Corrado ricalcola le tavole della Rais con due componenti, e le consegna alla Miniera Paca, che lavora sugli stessi fondali.

## Domande di controllo {#controllo}

::: esercizio L'escursione nei giorni estremi [avanzato]
Con una componente lunare di ampiezza 1,5 metri e una stellare di 0,5, entro quali valori varia l'escursione massima intorno al livello medio?
>>> soluzione
Fra $1{,}5-0{,}5=1$ metro, quando le due componenti sono in opposizione, e $1{,}5+0{,}5=2$ metri, quando sono in fase.
:::

::: esercizio Un battimento [avanzato]
Due oscillazioni hanno periodi di 10 e 11 ore. Ogni quanto tornano in fase?
>>> soluzione
$1/T_b=1/10-1/11=1/110$, quindi $T_b=110$ ore.
:::

::: esercizio La distanza più sensibile [avanzato]
Da una base di 20 metri, gli angoli verso un punto lontano sono $85°$ e $90°$. Calcola la distanza dal secondo vertice con il teorema dei seni, e poi con l'angolo di $84{,}5°$ al posto di $85°$.
>>> soluzione
Con $85°$ l'angolo al punto è $5°$: distanza $20\sin85°/\sin5°\approx228{,}6$ metri. Con $84{,}5°$ l'angolo al punto è $5{,}5°$: $20\sin84{,}5°/\sin5{,}5°\approx207{,}6$ metri. Mezzo grado cambia il risultato di circa il 9%.
:::

::: esercizio Una gru da lontano [avanzato]
Da 30 metri, con un errore di mezzo grado sull'angolo di elevazione di $43{,}6°$, di quanto cambia l'altezza calcolata? Confrontalo con l'effetto dello stesso errore da 5 metri e $80°$.
>>> soluzione
Da 30 metri: $30\tan44{,}1°-30\tan43{,}6°\approx29{,}09-28{,}57\approx0{,}5$ metri. Da 5 metri: $5\tan80{,}5°-5\tan80°\approx29{,}9-28{,}4\approx1{,}5$ metri, tre volte di più.
:::
