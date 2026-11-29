---
id: m18
titolo: Banca di problemi su esponenziali e logaritmi
sottotitolo: Diciotto problemi su tre livelli, con i dati di {{pianeta}} e le soluzioni complete
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: proprietà delle potenze; fattore di crescita e tasso percentuale; tempo di raddoppio; definizione di logaritmo; proprietà dei logaritmi; equazioni esponenziali; numero e e crescita continua; decadimento radioattivo e datazione; atmosfera esponenziale e altezza di scala; scale logaritmiche (decibel, magnitudini, pH)
fonti: Matematica di base, dispensa del corso; National Nuclear Data Center, dati sul potassio 40 e sul carbonio 14; I. Newton, Scala graduum caloris, Philosophical Transactions 22 (1701), per la legge del raffreddamento
c-Mm: 0.387*0.044+0.613*0.028
c-H: 8.314*T/(Mm*g)
c-p1: pPa*exp(-1000/H)
c-hh: H*ln(10)
c-tK: 1.248
c-age: tK*ln(1/0.7)/ln(2)
c-tr: 3*ln(2)/ln(1.18)
c-xp: ln(5)/ln(1.5)
c-kk: ln(2)/5730
c-c14: 100*exp(-kk*2000)
c-mag: 2.5*log10(flux)
---
## Come usare la banca {#uso}

I problemi sono divisi in tre livelli. Quelli di base richiedono una definizione o una proprietà; quelli intermedi un'equazione o un modello; quelli avanzati un ragionamento più lungo o la critica di un modello. Conviene scrivere la propria soluzione prima di aprire quella proposta e confrontare i passaggi oltre al risultato.

## Livello base {#base}

::: esercizio Potenze a mente [base]
Calcola senza calcolatrice: $2^{-3}$, $27^{2/3}$, $(\frac{1}{4})^{-1/2}$, $10^{0}$.
>>> soluzione
$2^{-3} = 1/8$; $27^{2/3} = (\sqrt[3]{27})^2 = 3^2 = 9$; $(1/4)^{-1/2} = 4^{1/2} = 2$; $10^0 = 1$. In ogni caso conviene trasformare prima l'esponente negativo in un reciproco e l'esponente frazionario in una radice.
:::

::: esercizio Il fattore di una percentuale [base]
Scrivi il fattore moltiplicativo corrispondente a un aumento del 7%, a una diminuzione del 15% e a un aumento del 120%.
>>> soluzione
1,07; 0,85; 2,20. Un aumento del 120% significa aggiungere 1,2 volte il valore iniziale, quindi moltiplicarlo per 2,2.
:::

::: esercizio Logaritmi dalla definizione [base]
Calcola $\log_2 64$, $\log_{10} 0{,}0001$, $\log_9 3$, $\ln e^5$.
>>> soluzione
6, perché $2^6 = 64$; $-4$, perché $10^{-4} = 0{,}0001$; $1/2$, perché $9^{1/2} = 3$; 5, perché il logaritmo naturale è l'inverso di $e^x$.
:::

::: esercizio Un'equazione con la stessa base [base]
Risolvi $5^{2x - 1} = 125$.
>>> soluzione
$125 = 5^3$, quindi $2x - 1 = 3$ e $x = 2$. Due potenze della stessa base, positiva e diversa da 1, sono uguali soltanto se lo sono gli esponenti.
:::

::: esercizio Il tempo di raddoppio con la regola del 70 [base]
Una colonia di batteri cresce del 35% all'ora. Stima il tempo di raddoppio con la regola del 70 e calcolalo esattamente. Perché i due valori differiscono?
>>> soluzione
Regola del 70: circa 2 ore. Valore esatto: $\ln 2/\ln 1{,}35 \approx 2{,}31$ ore. La regola sottostima perché usa $\ln(1 + r) \approx r$, buona soltanto per tassi piccoli.
:::

::: esercizio Rapporti e differenze [base]
Le misure 12, 18, 27, 40,5 sono state fatte ogni giorno. Che crescita descrivono?
>>> soluzione
Rapporti costanti, 1,5: crescita esponenziale con tasso del 50% al giorno.
:::

## Livello intermedio {#intermedio}

::: esercizio Un'equazione con basi diverse [medio]
Risolvi $1{,}5^x = 5$ e verifica il risultato.
>>> soluzione
$x = \ln 5/\ln 1{,}5 \approx {{xp|3}}$. Verifica: $1{,}5^{3{,}97}$ è vicino a 5, perché $1{,}5^4 = 5{,}0625$.
:::

::: esercizio Il triplo [medio]
Una popolazione cresce del 18% ogni tre anni. In quanti anni triplica? E raddoppia?
>>> soluzione
Il fattore per anno è $1{,}18^{1/3}$. Triplica quando $1{,}18^{t/3} = 3$, cioè $t = 3\ln 3/\ln 1{,}18 \approx 19{,}9$ anni; raddoppia in $3\ln 2/\ln 1{,}18 \approx {{tr|1}}$ anni.
:::

::: esercizio La pressione in quota [medio]
Con l'altezza di scala dell'atmosfera di {{pianeta}}, circa {{H|0}} m, calcola la pressione a 1000 m sopra la pianura, dove è di {{pPa|0}} Pa. A quale quota la pressione è un decimo di quella in pianura?
>>> soluzione
$p = p_0 e^{-1000/H} \approx {{p1|0}}$ Pa. La pressione è un decimo quando $e^{-h/H} = 0{,}1$, cioè $h = H\ln 10 \approx {{hh|0}}$ m, poco più di diciassette chilometri.
:::

::: esercizio Datare una lava [medio]
In un cristallo di una lava del pianeta resta il 70% del potassio 40 iniziale. Con un tempo di dimezzamento di {{tK|3}} miliardi di anni, quanti anni ha la lava?
>>> soluzione
$t = t_{1/2}\ln(1/0{,}7)/\ln 2 \approx {{age|3}}$ miliardi di anni, cioè circa 640 milioni di anni.
:::

::: esercizio Il carbonio 14 [medio]
Il carbonio 14 ha un tempo di dimezzamento di circa 5730 anni. Quale percentuale ne resta in un campione di legno di 2000 anni?
>>> soluzione
$k = \ln 2/5730$ all'anno; dopo 2000 anni resta $e^{-2000k} \approx {{c14|1}}\%$. Il carbonio 14 è adatto a datare materiali organici fino a qualche decina di migliaia di anni, mentre il potassio 40 serve per rocce di milioni e miliardi di anni.
:::

::: esercizio La magnitudine della stella [medio]
La stella di {{pianeta}} invia sul pianeta un flusso {{flux|2}} volte quello del Sole sulla Terra. Di quante magnitudini è più brillante, vista dal pianeta, rispetto al Sole visto dalla Terra?
>>> soluzione
$\Delta m = -2{,}5\log_{10}{{flux|2}} \approx -{{mag|2}}$: è più brillante di circa {{mag|2}} magnitudini.
:::

## Livello avanzato {#avanzato}

::: esercizio Una disequazione [avanzato]
Per quali valori di $n$ la massa delle alghe, $40 \cdot 1{,}3^n$ grammi, supera i 5 chilogrammi?
>>> soluzione
Si richiede $1{,}3^n > 125$. Poiché il logaritmo naturale è crescente, la disuguaglianza si conserva applicandolo: $n\ln 1{,}3 > \ln 125$, e dividendo per $\ln 1{,}3$, che è positivo, $n > 18{,}4$. Con una base minore di 1 il logaritmo della base sarebbe negativo e il verso della disuguaglianza andrebbe invertito.
:::

::: esercizio Due colture [avanzato]
Una coltura parte da 100 g e cresce del 20% al giorno; un'altra parte da 400 g e cresce del 10% al giorno. Dopo quanti giorni la prima supera la seconda?
>>> soluzione
Si richiede $100 \cdot 1{,}2^n > 400 \cdot 1{,}1^n$, cioè $(1{,}2/1{,}1)^n > 4$, quindi $n > \ln 4/\ln(12/11) \approx 15{,}9$. Dal sedicesimo giorno la prima coltura è più grande.
:::

::: esercizio Il logaritmo di un prodotto lungo [avanzato]
Dimostra che $\log_2(1 \cdot 2 \cdot 4 \cdot 8 \cdots 2^{10}) = 55$.
>>> soluzione
Il logaritmo del prodotto è la somma dei logaritmi: $0 + 1 + 2 + \dots + 10 = 55$. Il prodotto vale quindi $2^{55}$, un numero con diciassette cifre.
:::

::: esercizio Il raffreddamento del modulo [avanzato]
Di notte il riscaldamento di un modulo si guasta. La differenza fra la temperatura interna e quella esterna passa da 40 a 34 gradi in un'ora. Dopo quante ore la differenza si sarà dimezzata? Quali ipotesi stai facendo?
>>> soluzione
Con la legge del raffreddamento, $D = D_0 e^{-t/\tau}$ e $\tau = -1/\ln(34/40) \approx 6{,}15$ ore. La differenza si dimezza dopo $\tau\ln 2 \approx 4{,}3$ ore. Si suppone che la temperatura esterna resti costante e che il modulo perda calore in proporzione alla differenza di temperatura.
:::

::: esercizio Critica di una previsione [avanzato]
Un colono sostiene che, siccome il numero di serre è raddoppiato negli ultimi cinque anni, fra quindici anni le serre saranno otto volte quelle di oggi. Valuta l'argomento.
>>> soluzione
L'argomento applica correttamente la matematica di un tempo di raddoppio costante: tre raddoppi in quindici anni danno un fattore 8. Il punto debole è l'ipotesi: nulla garantisce che il raddoppio continui, e la crescita delle serre dipende da acqua, energia e persone, che hanno limiti. Una previsione onesta presenterebbe il fattore 8 come limite superiore, valido soltanto se le condizioni degli ultimi cinque anni restano le stesse.
:::

::: esercizio Il bit e il milione [avanzato]
Quanti bit servono per distinguere fra un milione di messaggi ugualmente probabili? Quanti ne servono in più per distinguere fra due milioni?
>>> soluzione
$\log_2 10^6 \approx 19{,}9$, quindi 20 bit. Per due milioni ne serve uno solo in più, perché raddoppiare il numero dei messaggi aggiunge $\log_2 2 = 1$ bit.
:::
