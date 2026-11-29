---
id: m01
titolo: Crescere per moltiplicazione
sottotitolo: Le potenze, gli esponenti di ogni tipo e la funzione esponenziale, a partire da una vasca di alghe
tipo: capitolo
livello: base
minuti: 40
luogo: sito:serre
concetti: potenze con esponente intero, negativo e frazionario; proprietà delle potenze; crescita additiva e crescita moltiplicativa; fattore di crescita e tasso percentuale; funzione esponenziale e suo grafico; tempo di raddoppio
fonti: Matematica di base, dispensa del corso (capitolo su potenze ed esponenziali); Unità «Esponenziali e logaritmi» del percorso guidato
c-m0: 40
c-q: 1.3
c-d: 50
c-m3: m0*q^3
c-m5: m0*q^5
c-m7: m0*q^7
c-m10: m0*q^10
c-l3: m0+3*d
c-l5: m0+5*d
c-l7: m0+7*d
c-l10: m0+10*d
c-t2: ln(2)/ln(q)
c-half: sqrt(q)
c-halfp: 100*(sqrt(q)-1)
c-down: 1.1*0.9
c-m1: m0*q
c-m2: m0*q^2
c-mneg: m0/q^2
---
## Due vasche nella serra {#vasche}

Nella serra principale della colonia {{colonia}}, sotto la cupola trasparente, l'agronoma Lina Ostrova coltiva alghe verdi in vasche d'acqua riscaldata. Le alghe servono a produrre ossigeno e cibo, e la loro crescita va prevista con cura: troppo lenta lascia la colonia senza scorte, troppo rapida esaurisce i nutrienti. Lina ha preparato per gli studenti della scuola un confronto fra due vasche.

Nella prima vasca, ogni giorno, un tecnico aggiunge {{d}} grammi di alghe prelevate da un'altra coltura. Nella seconda vasca nessuno aggiunge nulla: le alghe si moltiplicano da sole, e in un giorno la loro massa aumenta del 30%, cioè viene moltiplicata per {{q|1}}. Entrambe le vasche partono da {{m0}} grammi.

| Giorno | Prima vasca (più {{d}} g al giorno) | Seconda vasca (per {{q|1}} al giorno) |
|---|---|---|
| 0 | {{m0}} g | {{m0}} g |
| 3 | {{l3}} g | {{m3|0}} g |
| 5 | {{l5}} g | {{m5|0}} g |
| 7 | {{l7}} g | {{m7|0}} g |
| 10 | {{l10}} g | {{m10|0}} g |

All'inizio la prima vasca cresce più in fretta: cinquanta grammi al giorno sono molti rispetto al 30% di quaranta grammi. Dopo una settimana le due vasche quasi si equivalgono. Dopo dieci giorni la seconda vasca ha superato la prima di gran lunga, e il divario aumenta ogni giorno. Il confronto illustra la differenza fra due modi di crescere. Nella crescita additiva, o lineare, si aggiunge ogni volta la stessa quantità. Nella crescita moltiplicativa, o esponenziale, si moltiplica ogni volta per lo stesso fattore, e la quantità aggiunta cresce insieme alla quantità presente. Questo capitolo costruisce gli strumenti per descrivere la seconda.

## Le potenze {#potenze}

Moltiplicare un numero $a$ per sé stesso $n$ volte si scrive $a^n$, e si legge «$a$ elevato alla $n$». Il numero $a$ si chiama base, il numero $n$ esponente. La massa della seconda vasca dopo $n$ giorni è quindi

$$m(n) = m_0 \cdot q^n = {{m0}} \cdot {{q|1}}^n \text{ grammi}.$$

Dalla definizione discendono le proprietà delle potenze, che conviene ricavare invece di memorizzare. Moltiplicare $a^m$ per $a^n$ significa mettere in fila $m$ fattori uguali ad $a$ e poi altri $n$: in tutto $m + n$ fattori. Elevare $a^m$ alla $n$ significa ripetere $n$ volte un gruppo di $m$ fattori: in tutto $m \cdot n$ fattori. Moltiplicare $a^n$ per $b^n$ significa formare $n$ coppie $a \cdot b$.

::: legge Proprietà delle potenze
Per $a, b > 0$ e per esponenti qualsiasi:
$$a^m \cdot a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}, \qquad (ab)^n = a^n b^n .$$
:::

Le proprietà hanno un significato concreto nella vasca. Tre giorni di crescita seguiti da altri due giorni equivalgono a cinque giorni: ${{q|1}}^3 \cdot {{q|1}}^2 = {{q|1}}^5$. Una crescita per un fattore ${{q|1}}^5$ ripetuta due volte equivale a dieci giorni: $({{q|1}}^5)^2 = {{q|1}}^{10}$. Le regole delle potenze sono la contabilità dei fattori moltiplicativi.

## Esponente zero ed esponenti negativi {#negativi}

La definizione come prodotto ripetuto ha senso solo per esponenti interi positivi. Tuttavia è utile estenderla, e c'è un modo naturale di farlo: si chiede che le proprietà delle potenze continuino a valere. Dalla regola del quoziente, $a^n/a^n = a^{n-n} = a^0$; ma un numero diviso per sé stesso fa 1. Quindi, per ogni base positiva,

$$a^0 = 1 .$$

Nella vasca il significato è immediato: dopo zero giorni la massa è quella iniziale, moltiplicata per un fattore 1. Con lo stesso ragionamento, $a^0/a^n = a^{-n}$, e quindi

$$a^{-n} = \frac{1}{a^n} .$$

Un esponente negativo indica un tempo passato. Due giorni prima dell'inizio dell'esperimento la massa della seconda vasca era $m_0 \cdot {{q|1}}^{-2} = {{mneg|1}}$ grammi: per tornare indietro di due giorni si divide due volte per il fattore di crescita. La formula $m(n) = m_0 q^n$ funziona quindi per tutti i giorni, passati e futuri.

## Esponenti frazionari {#frazionari}

Che cosa succede in mezza giornata? Se in un giorno la massa si moltiplica per ${{q|1}}$, in mezza giornata si moltiplica per un fattore $f$ tale che due mezze giornate diano un giorno: $f \cdot f = {{q|1}}$. Il fattore cercato è la radice quadrata di ${{q|1}}$, cioè ${{half|4}}$: in dodici ore la massa cresce del {{halfp|1}}%, poco meno della metà del 30%. La proprietà $(a^m)^n = a^{mn}$, applicata con $m = 1/2$ e $n = 2$, dice che $(a^{1/2})^2 = a^1$, e quindi suggerisce la definizione

$$a^{1/n} = \sqrt[n]{a}, \qquad a^{m/n} = \left(\sqrt[n]{a}\right)^m .$$

Un esponente frazionario descrive una crescita per una frazione del periodo. Con questa definizione $a^x$ ha senso per ogni esponente razionale $x$. Per gli esponenti irrazionali, come $\sqrt2$ o $\pi$, si definisce $a^x$ come il limite dei valori $a^{r}$ con $r$ razionale sempre più vicino a $x$: per esempio $2^{\sqrt2}$ è il valore a cui si avvicinano $2^{1{,}4}$, $2^{1{,}41}$, $2^{1{,}414}$ e così via. Il risultato è che per ogni base positiva $a$ la potenza $a^x$ è definita per ogni numero reale $x$, e le proprietà delle potenze continuano a valere.

::: errore La base negativa
Le potenze con esponente reale si definiscono soltanto per basi positive. Con una base negativa, $(-8)^{1/3} = -2$ ha senso, ma $(-8)^{1/2}$ non è un numero reale, e $(-8)^{2/6}$ darebbe un risultato diverso da $(-8)^{1/3}$ se si calcolasse prima il quadrato. Per evitare queste ambiguità la funzione esponenziale usa soltanto basi positive.
:::

## La funzione esponenziale {#funzione}

Fissata una base $a > 0$, diversa da 1, la funzione che associa a ogni numero reale $x$ il valore $a^x$ si chiama funzione esponenziale di base $a$. Il suo grafico ha alcune caratteristiche che si leggono dalle proprietà delle potenze.

- Passa sempre per il punto $(0; 1)$, perché $a^0 = 1$.
- È sempre positiva: un prodotto di fattori positivi è positivo, e lo stesso vale per radici e reciproci.
- Se $a > 1$ è crescente: andando verso destra si moltiplica per fattori maggiori di 1. Se $0 < a < 1$ è decrescente.
- Per $a > 1$, andando verso sinistra il grafico si avvicina all'asse delle ascisse senza mai toccarlo: l'asse è un asintoto orizzontale.
- Ha una proprietà che la caratterizza: spostarsi di un passo fisso verso destra moltiplica il valore sempre per lo stesso fattore. Infatti $a^{x+h} = a^x \cdot a^h$.

L'ultima proprietà è la chiave per riconoscere un fenomeno esponenziale nei dati. In una crescita lineare, a intervalli di tempo uguali corrispondono differenze uguali. In una crescita esponenziale, a intervalli di tempo uguali corrispondono rapporti uguali. Nella tabella delle vasche, la prima colonna cresce di {{d}} grammi ogni giorno; nella seconda il rapporto fra due giorni successivi è sempre {{q|1}}.

## Fattore di crescita e tasso percentuale {#tasso}

Una variazione percentuale si traduce in un fattore. Crescere del 30% significa passare da $m$ a $m + 0{,}30\,m = 1{,}30\,m$: il fattore è $q = 1 + r$, con $r$ il tasso scritto come numero decimale. Diminuire del 10% significa moltiplicare per $0{,}90$. Una diminuzione si descrive quindi con una funzione esponenziale di base minore di 1, e la stessa matematica descrive la crescita e il decadimento.

Ragionare con i fattori evita un errore frequente. Un aumento del 10% seguito da una diminuzione del 10% lascia sotto il valore di partenza, perché il fattore complessivo è $1{,}10 \cdot 0{,}90 = {{down|2}}$, cioè una perdita dell'1%. Le percentuali successive non si sommano, si moltiplicano i loro fattori. Il modulo «Errore del colono» di questo pianeta mostra quanto possa costare dimenticarlo.

Un'altra conseguenza riguarda gli intervalli di tempo. Se una quantità cresce del 30% al giorno, in due giorni cresce di un fattore ${{q|1}}^2 = 1{,}69$, cioè del 69%, più del 60% che darebbe la somma dei tassi. In dieci giorni cresce di un fattore ${{q|1}}^{10}$, circa 13,8, cioè del 1279%. Il tasso composto su molti periodi supera sempre la somma dei tassi, e la differenza cresce con il numero di periodi.

## Il tempo di raddoppio {#raddoppio}

Per una crescita esponenziale esiste un intervallo di tempo, sempre lo stesso, dopo il quale la quantità raddoppia. Lo si chiama tempo di raddoppio. Il fatto che sia costante discende dalla proprietà caratteristica: se $q^{t_2} = 2$, allora da qualunque istante si parta, dopo un tempo $t_2$ la quantità è moltiplicata per 2. Per la seconda vasca il tempo di raddoppio si stima già dalla tabella: fra il giorno 0 e il giorno 3 la massa passa da {{m0}} a circa {{m3|0}} grammi, poco più del doppio. Il valore esatto, che il secondo capitolo di campo insegna a calcolare con i logaritmi, è di circa {{t2|2}} giorni.

Il tempo di raddoppio permette di fare conti a mente. Dieci raddoppi moltiplicano per $2^{10} = 1024$, circa mille. Venti raddoppi moltiplicano per circa un milione, trenta per circa un miliardo. Se le alghe della seconda vasca continuassero a crescere al ritmo iniziale, in un mese, poco più di undici raddoppi, la loro massa diventerebbe più di duemila volte quella di partenza: un centinaio di chilogrammi in una vasca pensata per qualche chilogrammo. Nella realtà la crescita rallenta molto prima, perché finiscono i nutrienti, la luce o lo spazio. Il modulo «Modello e limiti» descrive come la matematica tiene conto di questi freni.

Con lo stesso ragionamento si definisce, per una quantità che diminuisce, il tempo di dimezzamento: l'intervallo dopo il quale la quantità si riduce a metà. Per una sostanza radioattiva è una caratteristica dell'isotopo, indipendente da quanta sostanza ci sia e da quanto tempo sia già passato.

## Esponenziale contro potenza {#potenza}

Le funzioni $x^2$ e $2^x$ si somigliano nella scrittura e sono molto diverse nel comportamento. Nella prima la base varia e l'esponente è fisso; nella seconda la base è fissa e varia l'esponente. Una tabella mostra che cosa accade. Per $x = 2$ e per $x = 4$ le due funzioni hanno lo stesso valore, 4 e 16. Per $x = 3$ vince il quadrato, 9 contro 8. Da $x = 5$ in poi l'esponenziale passa in testa e resta davanti per sempre. Per $x = 10$ si confrontano 1024 e 100, per $x = 20$ un milione circa e 400.

Il risultato vale in generale. Qualunque esponenziale con base maggiore di 1 finisce per superare qualunque potenza, anche con esponente grande. Il sorpasso può arrivare tardi: $1{,}1^x$ supera $x^{10}$ soltanto per $x$ maggiore di circa 685. La ragione è il modo in cui le due funzioni crescono. Quando $x$ aumenta di 1, la potenza $x^{10}$ viene moltiplicata per $(1 + 1/x)^{10}$, un fattore che si avvicina a 1 man mano che $x$ cresce; l'esponenziale viene moltiplicato sempre per 1,1. Per $x$ abbastanza grande il fattore della potenza scende sotto quello dell'esponenziale, e da quel punto la distanza fra le due funzioni aumenta senza limite.

Nella serra la differenza ha conseguenze pratiche. Si immagini di allargare una vasca quadrata, lunga e larga un metro, di un metro di lato ogni giorno: dopo $t$ giorni la sua area è $(1 + t)^2$ metri quadrati, una crescita come il quadrato del tempo. Le alghe della seconda vasca, che partono da {{m0}} grammi e crescono del 30% al giorno, hanno bisogno di un metro quadrato ogni trecento grammi circa. All'inizio la vasca è enormemente più grande del necessario; dopo circa 35 giorni le alghe non ci stanno più, nonostante la vasca sia arrivata a più di milletrecento metri quadrati. Ogni progetto che deve contenere una crescita esponenziale con mezzi che crescono come una potenza ha una data di scadenza, ed è utile calcolarla in anticipo.

::: sintesi Che cosa portarsi via
- Nella crescita additiva si aggiunge sempre la stessa quantità; in quella esponenziale si moltiplica sempre per lo stesso fattore.
- Le proprietà delle potenze contano i fattori: $a^m a^n = a^{m+n}$, $(a^m)^n = a^{mn}$; da esse seguono $a^0 = 1$, $a^{-n} = 1/a^n$, $a^{1/n} = \sqrt[n]{a}$.
- La funzione esponenziale $a^x$, con $a > 0$, è positiva, passa per $(0; 1)$ e a passi uguali moltiplica per fattori uguali.
- Un tasso percentuale $r$ corrisponde al fattore $1 + r$; i fattori successivi si moltiplicano.
- Il tempo di raddoppio, o di dimezzamento, è costante: dieci raddoppi moltiplicano per circa mille.
- Un'esponenziale con base maggiore di 1 finisce per superare qualunque potenza di $x$.
:::

## Domande di controllo {#controllo}

::: esercizio Il giorno prima [base]
Quanti grammi di alghe c'erano nella seconda vasca il giorno prima dell'inizio dell'esperimento?
>>> soluzione
$m(-1) = m_0 \cdot q^{-1} = {{m0}}/{{q|1}} \approx 30{,}8$ grammi. Un errore frequente è togliere il 30% a 40 grammi, ottenendo 28: ma il 30% va calcolato sulla massa del giorno prima, che è l'incognita. Dividere per il fattore è il modo corretto di tornare indietro.
:::

::: esercizio Mezzo giorno e un giorno e mezzo [medio]
Di quale fattore cresce la massa della seconda vasca in un giorno e mezzo? Scrivilo come potenza di {{q|1}} e calcolalo.
>>> soluzione
Un giorno e mezzo corrisponde all'esponente $3/2$: il fattore è ${{q|1}}^{3/2} = {{q|1}} \cdot \sqrt{{{q|1}}} \approx 1{,}48$. La massa cresce quindi del 48% circa, più del 45% che si otterrebbe sommando il 30% di un giorno e il 15% di mezza giornata: i fattori si moltiplicano, e la crescita di ogni periodo si applica anche a quella dei periodi precedenti.
:::

::: esercizio Riconoscere la crescita [base]
Una quantità vale 5, 7,5, 11,25, 16,875 in quattro misure fatte a intervalli di un'ora. È una crescita lineare o esponenziale? Con quale fattore o con quale incremento?
>>> soluzione
Le differenze sono 2,5, 3,75, 5,625: non sono costanti, quindi la crescita non è lineare. I rapporti sono tutti 1,5: la crescita è esponenziale con fattore 1,5 all'ora, cioè con un tasso del 50% all'ora.
:::
