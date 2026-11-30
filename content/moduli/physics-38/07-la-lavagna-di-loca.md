---
id: m07
titolo: La lavagna di Loca
sottotitolo: Dimostrazione svolta fra le rovine dell'osservatorio della prima spedizione, dove una lavagna rimasta appesa serve a ricavare la legge esponenziale da una probabilità costante, il tempo di dimezzamento e la vita media, la formula dell'età, l'equilibrio di una catena di decadimenti e l'equazione delle isocrone
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: legge del decadimento e tempo di dimezzamento; attività e catene di decadimento; datazione radiometrica
fonti: Libro della galassia, capitolo «Nuclei, decadimenti e datazioni», paragrafi «La legge del decadimento radioattivo» e «La datazione radiometrica»
c-eq: 5*3.8235*24/dayH
---
## Una lavagna fra le rovine {#loca}

L'osservatorio di Loca fu il primo strumento scientifico del pianeta. La prima spedizione vi misurò la durata dell'anno, 308 giorni terrestri, e la distanza dalla stella, e lo lasciò quando {{colonia}} costruì il proprio osservatorio; la cupola è crollata e il telescopio è stato portato in città. Nella sala degli strumenti è rimasta appesa una lavagna, con le cancellature di qualcuno che vi aveva fatto i conti anni prima. Viviana Castelbarco la pulisce e la usa per una lezione con Arnaldo Sabatini. Arnaldo ha imparato a usare la formula dell'età delle rocce, e vuole sapere da dove venga. Viviana si propone di ricavarla partendo da una sola ipotesi.

## Dalla probabilità all'esponenziale {#esponenziale}

L'ipotesi è questa: ogni nucleo di una specie instabile ha, in ogni intervallo di tempo breve $\Delta t$, la stessa probabilità $\lambda\,\Delta t$ di decadere, indipendentemente da quanto è vecchio e da che cosa fanno gli altri nuclei. La probabilità di sopravvivere a un intervallo vale allora $1-\lambda\Delta t$, e quella di sopravvivere a $n$ intervalli successivi, che sono eventi indipendenti, è il prodotto delle probabilità:
$$p_n=(1-\lambda\Delta t)^n.$$
Chiamando $t=n\,\Delta t$ il tempo totale e facendo diventare gli intervalli sempre più brevi, con $n$ che cresce in proporzione, si ottiene uno dei limiti più famosi dell'analisi:
$$p(t)=\lim_{n\to\infty}\left(1-\frac{\lambda t}{n}\right)^n=e^{-\lambda t}.$$
Se all'inizio ci sono $N_0$ nuclei, ne sopravvivono in media $N(t)=N_0\,e^{-\lambda t}$. Lo stesso risultato si ottiene scrivendo che in un intervallo $dt$ decadono in media $\lambda N\,dt$ nuclei, cioè $dN/dt=-\lambda N$, e cercando la funzione la cui derivata è proporzionale alla funzione stessa.

Arnaldo nota che nella dimostrazione non compare niente di nucleare. Viviana conferma: qualunque popolazione di oggetti che spariscono con una probabilità costante e indipendente diminuisce in modo esponenziale. La fisica dei nuclei entra soltanto nel valore di $\lambda$.

## Dimezzamento e vita media {#vita}

Il tempo di dimezzamento è il tempo $T_{1/2}$ per cui $e^{-\lambda T_{1/2}}=1/2$. Prendendo il logaritmo naturale dei due membri,
$$T_{1/2}=\frac{\ln2}{\lambda}\approx\frac{0{,}693}{\lambda}.$$
La vita media è il tempo medio di sopravvivenza. La probabilità che un nucleo decada fra $t$ e $t+dt$ è la probabilità di arrivare vivo a $t$ per la probabilità di decadere subito dopo, $e^{-\lambda t}\,\lambda\,dt$. La media dei tempi, pesati con questa probabilità, vale
$$\tau=\int_0^\infty t\,\lambda e^{-\lambda t}\,dt=\frac1\lambda,$$
un integrale che si risolve per parti. La vita media è quindi $1/\lambda$, circa 1,44 volte il tempo di dimezzamento: alcuni nuclei vivono molto più a lungo della media, e spostano la media verso l'alto.

## Padri e figli {#figli}

In un sistema chiuso, ogni padre che decade diventa un figlio stabile. Se all'inizio i figli erano $D_0$, dopo un tempo $t$ sono
$$D=D_0+(P_0-P)=D_0+P\,(e^{\lambda t}-1),$$
dove si è usato $P_0=P\,e^{\lambda t}$, cioè il numero iniziale di padri espresso con quello di oggi, l'unico che si possa misurare. Con $D_0=0$ si ricava
$$t=\frac1\lambda\ln\!\left(1+\frac DP\right).$$
Viviana sottolinea che la formula usa soltanto quantità misurabili oggi: il numero di figli e il numero di padri nello stesso campione. Il numero iniziale di padri, che nessuno ha visto, è sparito dal calcolo.

## L'equilibrio di una catena {#equilibrio}

Arnaldo chiede come si tratta una catena, come quella dell'uranio. Viviana scrive il caso più semplice: un padre con costante $\lambda_1$ e un figlio radioattivo con costante $\lambda_2$, che decade in un nipote stabile. Il numero di figli cresce per i decadimenti del padre e diminuisce per i propri:
$$\frac{dN_2}{dt}=\lambda_1N_1-\lambda_2N_2.$$
Se il padre vive molto più a lungo del figlio, $N_1$ resta quasi costante per tutto il tempo che interessa, e partendo senza figli la soluzione è
$$N_2(t)=\frac{\lambda_1N_1}{\lambda_2}\left(1-e^{-\lambda_2t}\right).$$
Dopo alcuni tempi di dimezzamento del figlio la parentesi vale quasi 1, e $\lambda_2N_2=\lambda_1N_1$: le due attività sono uguali. È l'**equilibrio secolare**. In un campione di radio chiuso in un contenitore, il radon raggiunge l'equilibrio in poche settimane: dopo cinque tempi di dimezzamento, circa diciannove giorni terrestri o {{eq|0}} giorni del pianeta, la sua attività è al 97% di quella del radio. Nella catena completa dell'uranio, in una roccia vecchia di milioni di anni, tutti gli anelli hanno la stessa attività del capostipite, e la quantità di ciascuno è proporzionale alla sua vita media: per questo in natura il radio è rarissimo e il radon ancora di più.

## L'equazione delle isocrone {#isocrona}

L'ultimo passo affronta il caso più frequente, in cui i figli erano già presenti all'inizio. La relazione fra figli e padri, $D=D_0+P\,(e^{\lambda t}-1)$, contiene due incognite, l'età e la quantità iniziale. Viviana divide tutti i termini per il numero $S$ di atomi di un isotopo stabile dell'elemento figlio, che nessun decadimento produce e che resta costante:
$$\frac DS=\left(\frac DS\right)_0+\frac PS\,(e^{\lambda t}-1).$$
L'equazione ha la forma di una retta, $y=y_0+m\,x$, con $x=P/S$ e $y=D/S$. Minerali nati nello stesso momento dallo stesso magma hanno lo stesso rapporto iniziale $(D/S)_0$, perché la chimica non separa gli isotopi di uno stesso elemento, e rapporti $P/S$ diversi, perché la chimica separa elementi diversi. I loro punti cadono su una retta di pendenza $m=e^{\lambda t}-1$, da cui $t=\ln(1+m)/\lambda$, e l'intercetta dà il rapporto iniziale. Due incognite, e una retta che le misura entrambe.

Arnaldo copia tutto sul quaderno prima di uscire. Viviana lascia sulla lavagna l'unica ipotesi, scritta in grande: probabilità costante e indipendente. Se un giorno qualcuno trovasse un nucleo che la viola, conclude, tutte le altre righe andrebbero riscritte.

## Una prova con i dadi {#dadi}

Prima di chiudere, Viviana mette alla prova le formule con un esperimento che Arnaldo conosce: cento dadi in una scatola, che a ogni lancio «decadono» se mostrano il sei. La probabilità per lancio vale $p=1/6$, e dopo $n$ lanci ne sopravvivono in media $100\,(5/6)^n$. Qui gli intervalli sono lunghi, perché ogni lancio è un salto finito, e la formula esponenziale va scritta con attenzione. Si riscrive $(5/6)^n=e^{n\ln(5/6)}$, e la costante di decadimento equivalente è $\lambda=-\ln(1-p)=\ln(6/5)\approx0{,}182$ per lancio, un po' più grande di $p\approx0{,}167$. Il tempo di dimezzamento vale $\ln2/\ln(6/5)\approx3{,}8$ lanci.

La differenza fra $p$ e $\lambda$ insegna qualcosa. Per un nucleo la probabilità di decadere in un secondo è piccolissima, e le due grandezze coincidono a tutti gli effetti; per un dado la probabilità per lancio è grande, e coincidono soltanto in prima approssimazione. Arnaldo propone di ripetere l'esperimento con dadi da venti facce, che «decadono» con una sola faccia: allora $p=0{,}05$ e $\lambda=-\ln0{,}95\approx0{,}0513$, quasi uguali. Più piccola è la probabilità per intervallo, più il processo discreto somiglia a quello continuo dei nuclei.

## Domande di controllo {#controllo}

::: esercizio Il limite [base]
Calcolate $(1-1/n)^n$ per $n=10$, $n=100$ e $n=1000$, e confrontate con $e^{-1}\approx0{,}3679$.
>>> soluzione
$0{,}9^{10}\approx0{,}3487$; $0{,}99^{100}\approx0{,}3660$; $0{,}999^{1000}\approx0{,}3677$. I valori si avvicinano a $e^{-1}$.
:::

::: esercizio L'avvicinamento all'equilibrio [medio]
Un figlio con tempo di dimezzamento di 3,82 giorni nasce da un padre di vita lunghissima. Che frazione dell'attività di equilibrio raggiunge dopo 3,82 giorni, dopo 7,64 e dopo 19,1?
>>> soluzione
La frazione vale $1-2^{-t/T_{1/2}}$: 0,5 dopo un tempo di dimezzamento, 0,75 dopo due, $1-1/32\approx0{,}97$ dopo cinque.
:::

::: esercizio Radio e uranio [avanzato]
In una roccia in equilibrio secolare, quanti atomi di radio-226, con $T_{1/2}=1600$ anni, ci sono per ogni atomo di uranio-238, con $T_{1/2}=4{,}47\times10^9$ anni?
>>> soluzione
All'equilibrio $\lambda_1N_1=\lambda_2N_2$, quindi $N_2/N_1=\lambda_1/\lambda_2=T_{1/2,2}/T_{1/2,1}=1600/4{,}47\times10^9\approx3{,}6\times10^{-7}$: circa un atomo di radio ogni tre milioni di atomi d'uranio.
:::
