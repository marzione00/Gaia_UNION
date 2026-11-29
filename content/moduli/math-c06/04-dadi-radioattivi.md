---
id: m04
titolo: Centoventi dadi radioattivi
sottotitolo: Un esperimento con il caso per capire il decadimento e il tempo di dimezzamento
tipo: esperimento
livello: applica
minuti: 45
luogo: minore:attrezzatura
concetti: tempo di dimezzamento; funzione esponenziale e suo grafico; decadimento radioattivo e datazione; grafici semilogaritmici; logaritmo naturale
fonti: Matematica di base, dispensa del corso; National Nuclear Data Center, Brookhaven National Laboratory, dati sul potassio 40; attività classica di simulazione del decadimento con i dadi, diffusa nei corsi introduttivi di fisica e chimica
c-N0: 120
c-p: 1/6
c-q: 1-p
c-thalf: ln(2)/ln(1/q)
c-e3: N0*q^3
c-e6: N0*q^6
c-e10: N0*q^10
c-slope: ln(q)
c-sigma: sqrt(N0*q^3*(1-q^3))
c-tK: 1.248
c-ratioK: 0.25
c-ageK: tK*ln(1/ratioK)/ln(2)
---
## Le casse della trivella {#trivella}

Accanto alla trivella abbandonata della prima spedizione, sul suo treppiede arrugginito, stanno ancora le casse dei campioni: cilindri di roccia estratti dal sottosuolo, etichettati con la profondità. Il geologo della colonia, Pavel Okonkwo, li usa per una domanda che appassiona tutti gli abitanti: quanti anni hanno le rocce del pianeta? Il metodo che usa si basa sul decadimento radioattivo di alcuni isotopi, che avviene secondo una legge esponenziale. Prima di applicarlo, Pavel propone agli studenti un esperimento che si fa con un sacchetto di dadi e che contiene, in piccolo, tutta la matematica del metodo.

## L'esperimento {#esperimento}

Servono 120 dadi a sei facce, un piano su cui lanciarli e un foglio per annotare i risultati. Ogni dado rappresenta un nucleo radioattivo. Le regole sono queste.

1. Si lanciano tutti i dadi.
2. I dadi che mostrano un sei sono «decaduti»: si tolgono e si mettono da parte.
3. Si contano i dadi rimasti e si annota il numero.
4. Si rilanciano i dadi rimasti, e si ripete fino a quando ne restano pochissimi.

Ogni lancio rappresenta un intervallo di tempo. In ciascun lancio ogni dado ha probabilità $1/6$ di decadere, indipendentemente da quanti lanci ha già superato: un dado che ha resistito dieci volte ha la stessa probabilità di mostrare un sei al lancio successivo di un dado nuovo. È la stessa proprietà dei nuclei radioattivi, che restano sempre «giovani»; la probabilità di decadere nel prossimo secondo è la stessa per un nucleo appena formato e per uno che esiste da miliardi di anni.

## I risultati di una classe {#risultati}

Una classe della scuola della colonia ha eseguito l'esperimento e ha ottenuto:

| Lancio | Dadi rimasti | Valore atteso |
|---|---|---|
| 0 | 120 | 120 |
| 1 | 97 | 100 |
| 2 | 85 | 83,3 |
| 3 | 71 | {{e3|1}} |
| 4 | 60 | 57,9 |
| 5 | 49 | 48,2 |
| 6 | 39 | {{e6|1}} |
| 7 | 33 | 33,5 |
| 8 | 29 | 27,9 |
| 9 | 22 | 23,3 |
| 10 | 18 | {{e10|1}} |

Il valore atteso si calcola con la legge esponenziale. Se a ogni lancio ogni dado sopravvive con probabilità $q = 5/6$, il numero atteso di dadi dopo $n$ lanci è

$$N(n) = N_0\, q^n = 120\left(\frac56\right)^n .$$

I dati osservati seguono il valore atteso da vicino, ma con scarti di qualche unità: al primo lancio ne sono decaduti 23 invece dei 20 attesi, al secondo 12 invece di circa 17. Gli scarti sono l'effetto del caso. La teoria della probabilità permette di stimarne la grandezza: dopo tre lanci, ad esempio, la deviazione tipica attesa è di circa {{sigma|1}} dadi. Gli scarti osservati sono di quest'ordine, e quindi i dati sono compatibili con il modello.

## Il grafico semilogaritmico {#grafico}

Riportati su un grafico normale, i dati disegnano una curva che scende rapidamente all'inizio e poi sempre più lentamente. È difficile giudicare a occhio se la curva sia un'esponenziale o un'altra curva decrescente. Il metodo usato dagli scienziati consiste nel rappresentare il logaritmo dei dati. Applicando il logaritmo naturale alla legge attesa,

$$\ln N(n) = \ln N_0 + n\ln q,$$

si ottiene una relazione di primo grado in $n$: nel piano con $n$ in ascissa e $\ln N$ in ordinata i punti devono allinearsi su una retta, con pendenza $\ln q = \ln(5/6) \approx {{slope|3}}$. Un grafico di questo tipo si chiama semilogaritmico, perché uno solo dei due assi è logaritmico.

Calcolando $\ln N$ per i dati della classe, da $\ln 120 \approx 4{,}79$ a $\ln 18 \approx 2{,}89$, e tracciando la retta che passa meglio fra i punti, gli studenti hanno trovato una pendenza di circa $-0{,}19$, vicina al valore teorico. La retta ha permesso anche di riconoscere un punto anomalo, il secondo lancio, che cade un po' sopra la retta: un'oscillazione del caso, che nei lanci successivi si compensa.

::: metodo Leggere una pendenza su un grafico semilogaritmico
Si scelgono due punti della retta, lontani fra loro e diversi dai punti dei dati, e si calcola il rapporto fra la differenza delle ordinate e la differenza delle ascisse. Su carta semilogaritmica, dove l'asse verticale riporta direttamente i valori di $N$ con spaziature logaritmiche, si calcola $(\ln N_2 - \ln N_1)/(n_2 - n_1) = \ln(N_2/N_1)/(n_2 - n_1)$.
:::

## Il tempo di dimezzamento dei dadi {#dimezzamento}

Dopo quanti lanci restano in media metà dei dadi? Occorre risolvere $q^{n} = 1/2$:

$$n_{1/2} = \frac{\ln 2}{\ln(1/q)} = \frac{\ln 2}{\ln(6/5)} \approx {{thalf|2}} \text{ lanci}.$$

Il risultato si verifica sui dati: dopo quattro lanci ne restavano 60, la metà esatta dei 120 di partenza; dopo otto, 29, circa un quarto. Il tempo di dimezzamento è lo stesso da qualunque momento si parta, perché la probabilità di decadere resta la stessa nel tempo: da 60 dadi si scende a circa 30 in altri quattro lanci, da 30 a circa 15 in altri quattro.

Con i dadi il tempo di dimezzamento è di circa quattro lanci. Con un dado a venti facce, decaduto quando mostra un venti, sarebbe di circa $\ln 2/\ln(20/19) \approx 13{,}5$ lanci: una probabilità di decadimento più piccola corrisponde a un tempo di dimezzamento più lungo. I nuclei radioattivi si comportano come dadi con un numero enorme di facce: per il potassio 40 la probabilità di decadere in un anno è così piccola che il tempo di dimezzamento supera il miliardo di anni.

## Dalle rocce ai dadi, e ritorno {#rocce}

Pavel usa proprio il potassio 40, presente in piccole quantità in molti minerali, per datare le rocce vulcaniche del pianeta. Il tempo di dimezzamento del potassio 40 è di circa {{tK|3}} miliardi di anni. Quando una lava si solidifica, il potassio 40 rimane intrappolato nei cristalli, e da quel momento decade, trasformandosi in parte in argon 40, un gas che resta anch'esso intrappolato. Misurando quanto potassio 40 resta e quanto argon si è formato, si ricava la frazione di nuclei originari ancora presenti, e da essa il tempo trascorso.

Per un campione in cui fosse rimasto un quarto dei nuclei originari, i tempi di dimezzamento trascorsi sarebbero due, e l'età della roccia

$$t = t_{1/2}\,\frac{\ln(1/0{,}25)}{\ln 2} = 2\,t_{1/2} \approx {{ageK|2}} \text{ miliardi di anni}.$$

Il metodo reale richiede alcune correzioni, perché il potassio 40 decade per due vie diverse e solo una produce argon, e perché bisogna escludere che una parte dell'argon sia sfuggita dalla roccia. La matematica di fondo, però, è quella dei dadi: decadimento esponenziale, tempo di dimezzamento, logaritmi per risolvere l'equazione nell'incognita tempo.

## Domande di controllo {#controllo}

::: esercizio Quasi tutti i dadi [medio]
Dopo quanti lanci ci si aspetta che resti un solo dado dei 120 iniziali?
>>> soluzione
Occorre risolvere $120(5/6)^n = 1$, cioè $n = \ln 120/\ln(6/5) \approx 26$ lanci. Il risultato è un valore atteso: nell'esperimento reale l'ultimo dado può durare parecchi lanci in più o in meno, perché con pochi dadi le fluttuazioni del caso sono grandi rispetto ai numeri in gioco.
:::

::: esercizio Il dado che resiste [base]
Un dado ha superato dieci lanci senza mostrare un sei. Qual è la probabilità che decada al lancio successivo?
>>> soluzione
È $1/6$, come per qualunque altro dado. I lanci sono indipendenti e il dado è privo di memoria; questa è la proprietà che rende il decadimento esponenziale e il tempo di dimezzamento costante.
:::
