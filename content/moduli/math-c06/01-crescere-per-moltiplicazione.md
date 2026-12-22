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

All'inizio la prima vasca cresce più in fretta: cinquanta grammi al giorno sono molti rispetto al 30% di quaranta grammi. Dopo una settimana la prima vasca è ancora avanti, ma il distacco si sta riducendo. Al decimo giorno la seconda vasca ha superato la prima, e da quel momento il divario aumenta ogni giorno. Il confronto illustra la differenza fra due modi di crescere. Nella crescita additiva, o lineare, si aggiunge ogni volta la stessa quantità. Nella crescita moltiplicativa, o esponenziale, si moltiplica ogni volta per lo stesso fattore, e la quantità aggiunta cresce insieme alla quantità presente. Questo capitolo costruisce gli strumenti per descrivere la seconda.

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

::: figura calcolo-math-c06
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,263.2,552,263.2],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[74.09,284,74.09,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,297.2],"s":"x","c":"ax","size":13,"a":"end"},{"t":"text","p":[83.09,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[147.73,263.2,147.73,268.2],"c":"ax"},{"t":"text","p":[147.73,282.2],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[221.36,263.2,221.36,268.2],"c":"ax"},{"t":"text","p":[221.36,282.2],"s":"2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[295.0,263.2,295.0,268.2],"c":"ax"},{"t":"text","p":[295.0,282.2],"s":"3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[368.64,263.2,368.64,268.2],"c":"ax"},{"t":"text","p":[368.64,282.2],"s":"4","c":"muted","size":12,"a":"middle"},{"t":"line","p":[442.27,263.2,442.27,268.2],"c":"ax"},{"t":"text","p":[442.27,282.2],"s":"5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[515.91,263.2,515.91,268.2],"c":"ax"},{"t":"text","p":[515.91,282.2],"s":"6","c":"muted","size":12,"a":"middle"},{"t":"line","p":[69.09,207.2,74.09,207.2],"c":"ax"},{"t":"text","p":[65.09,211.2],"s":"10","c":"muted","size":12,"a":"end"},{"t":"line","p":[69.09,151.2,74.09,151.2],"c":"ax"},{"t":"text","p":[65.09,155.2],"s":"20","c":"muted","size":12,"a":"end"},{"t":"line","p":[69.09,95.2,74.09,95.2],"c":"ax"},{"t":"text","p":[65.09,99.2],"s":"30","c":"muted","size":12,"a":"end"},{"t":"line","p":[69.09,39.2,74.09,39.2],"c":"ax"},{"t":"text","p":[65.09,43.2],"s":"40","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[74.09,263.2],[79.16,263.17],[84.24,263.09],[89.31,262.96],[94.38,262.77],[99.45,262.54],[104.53,262.24],[109.6,261.9],[114.67,261.5],[119.75,261.05],[124.82,260.54],[129.89,259.98],[134.96,259.37],[140.04,258.71],[145.11,257.99],[150.18,257.22],[155.25,256.4],[160.33,255.52],[165.4,254.59],[170.47,253.61],[175.55,252.57],[180.62,251.48],[185.69,250.34],[190.76,249.14],[195.84,247.89],[200.91,246.59],[205.98,245.23],[211.05,243.83],[216.13,242.36],[221.2,240.85],[226.27,239.28],[231.35,237.66],[236.42,235.99],[241.49,234.26],[246.56,232.48],[251.64,230.64],[256.71,228.76],[261.78,226.82],[266.85,224.82],[271.93,222.78],[277.0,220.68],[282.07,218.53],[287.15,216.32],[292.22,214.06],[297.29,211.75],[302.36,209.38],[307.44,206.97],[312.51,204.49],[317.58,201.97],[322.65,199.39],[327.73,196.76],[332.8,194.08],[337.87,191.34],[342.95,188.55],[348.02,185.7],[353.09,182.81],[358.16,179.86],[363.24,176.86],[368.31,173.8],[373.38,170.69],[378.45,167.53],[383.53,164.31],[388.6,161.04],[393.67,157.72],[398.75,154.35],[403.82,150.92],[408.89,147.44],[413.96,143.9],[419.04,140.31],[424.11,136.67],[429.18,132.98],[434.25,129.23],[439.33,125.43],[444.4,121.58],[449.47,117.67],[454.55,113.71],[459.62,109.7],[464.69,105.63],[469.76,101.51],[474.84,97.34],[479.91,93.11],[484.98,88.84],[490.05,84.5],[495.13,80.12],[500.2,75.68],[505.27,71.19],[510.35,66.65],[515.42,62.05],[520.49,57.4],[525.56,52.69],[530.64,47.94]],"c":"force","w":2.4},{"t":"poly","pts":[[52.0,258.65],[56.62,258.45],[61.25,258.24],[65.87,258.02],[70.49,257.79],[75.11,257.55],[79.74,257.29],[84.36,257.03],[88.98,256.76],[93.6,256.47],[98.23,256.17],[102.85,255.86],[107.47,255.53],[112.1,255.19],[116.72,254.84],[121.34,254.46],[125.96,254.07],[130.59,253.67],[135.21,253.24],[139.83,252.8],[144.45,252.34],[149.08,251.86],[153.7,251.35],[158.32,250.83],[162.95,250.27],[167.57,249.7],[172.19,249.1],[176.81,248.47],[181.44,247.82],[186.06,247.13],[190.68,246.42],[195.3,245.67],[199.93,244.89],[204.55,244.08],[209.17,243.23],[213.8,242.34],[218.42,241.41],[223.04,240.44],[227.66,239.43],[232.29,238.37],[236.91,237.27],[241.53,236.12],[246.15,234.91],[250.78,233.65],[255.4,232.34],[260.02,230.97],[264.65,229.53],[269.27,228.04],[273.89,226.47],[278.51,224.84],[283.14,223.13],[287.76,221.35],[292.38,219.49],[297.0,217.55],[301.63,215.52],[306.25,213.4],[310.87,211.18],[315.5,208.87],[320.12,206.45],[324.74,203.93],[329.36,201.29],[333.99,198.54],[338.61,195.66],[343.23,192.66],[347.85,189.52],[352.48,186.24],[357.1,182.82],[361.72,179.25],[366.35,175.51],[370.97,171.61],[375.59,167.54],[380.21,163.28],[384.84,158.84],[389.46,154.2],[394.08,149.35],[398.7,144.29],[403.33,139.0],[407.95,133.47],[412.57,127.71],[417.2,121.68],[421.82,115.38],[426.44,108.81],[431.06,101.94],[435.69,94.77],[440.31,87.28],[444.93,79.46],[449.55,71.29],[454.18,62.75],[458.8,53.84],[463.42,44.52],[468.05,34.8]],"c":"force2","w":2.4},{"t":"circle","p":[221.36,240.8,4.5],"c":"force3"},{"t":"circle","p":[368.64,173.6,4.5],"c":"force3"},{"t":"text","p":[213.36,230.8],"s":"(2; 4)","c":"force3","size":13,"a":"end"},{"t":"text","p":[358.64,165.6],"s":"(4; 16)","c":"force3","size":13,"a":"end"},{"t":"text","p":[445.0,57.35],"s":"2ˣ","c":"force2","size":16,"a":"end"},{"t":"text","p":[515.59,84.23],"s":"x²","c":"force","size":16,"a":"start"}]}
---
Le funzioni $x^2$ e $2^x$ coincidono per $x=2$ e per $x=4$. Fra i due punti sta sopra il quadrato; oltre il secondo l'esponenziale passa in testa e vi resta.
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
