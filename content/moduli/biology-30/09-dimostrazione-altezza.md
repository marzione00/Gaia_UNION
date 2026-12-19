---
id: m09
titolo: L'altezza di scala
sottotitolo: Dall'equilibrio idrostatico alla legge esponenziale
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: altezza di scala; densità dell'atmosfera
fonti: registro delle pozze di {{colonia}}, quaderno di calcolo; Libro della galassia, capitolo «Titano, la chimica senza acqua», sezione Un'atmosfera più densa della nostra
c-gr: g/9.81
c-albp: 100*albedo
---

L'arco naturale sul bordo orientale del campo offre un dislivello di sessanta metri su cui le squadre verificano le misure barometriche, e vi si tiene la sessione di calcolo.

## L'enunciato {#enunciato}

In un'atmosfera isoterma in equilibrio idrostatico, composta di un gas ideale di massa molare costante, la pressione decresce esponenzialmente con la quota secondo

$$p(z)=p_0\,\mathrm e^{-z/H},\qquad H=\frac{RT}{Mg}$$

dove $H$ prende il nome di altezza di scala.

## I passi {#passi}

Il primo passo è l'equilibrio idrostatico. Si consideri uno strato di atmosfera di spessore infinitesimo $\mathrm dz$ e area unitaria: il suo peso vale $\rho g\,\mathrm dz$, e deve essere equilibrato dalla differenza di pressione fra la faccia inferiore e quella superiore. Ne segue

$$\frac{\mathrm dp}{\mathrm dz}=-\rho g$$

dove il segno negativo esprime che la pressione diminuisce salendo.

Il secondo passo introduce l'equazione di stato. Per un gas ideale di massa molare $M$ alla temperatura $T$ vale $pV=nRT$, e dividendo per il volume si ottiene la densità

$$\rho=\frac{pM}{RT}$$

che lega la densità alla pressione nello stesso punto.

Il terzo passo sostituisce la densità nell'equazione dell'equilibrio:

$$\frac{\mathrm dp}{\mathrm dz}=-\frac{pMg}{RT}$$

equazione differenziale a variabili separabili, in cui la derivata della pressione risulta proporzionale alla pressione stessa.

Il quarto passo separa le variabili e integra. Si scrive $\mathrm dp/p=-(Mg/RT)\,\mathrm dz$, e integrando fra il suolo e la quota $z$, con $T$, $M$ e $g$ costanti, si ottiene

$$\ln\frac{p}{p_0}=-\frac{Mgz}{RT}$$

da cui la forma esponenziale enunciata, con $H=RT/(Mg)$.

## Che cosa la grandezza significa {#significato}

| Quota | Pressione relativa a quella al suolo |
|---|---|
| $H$ | 0,368 |
| $2H$ | 0,135 |
| $3H$ | 0,050 |
| $0{,}693\,H$ | 0,500 |

L'ultima riga indica la quota di dimezzamento, pari al prodotto dell'altezza di scala per il logaritmo naturale di due.

| Corpo | Altezza di scala | Quota di dimezzamento |
|---|---|---|
| Titano | 20,6 chilometri | 14,3 |
| Terra | 8,4 | 5,8 |
| {{pianeta}} | 4,56 | 3,16 |

L'ultima riga spiega perché sull'altopiano locale, a tremila metri sopra il porto, la pressione scenda a poco più della metà di quella al suolo.

## Dove la dimostrazione si ferma {#limiti}

| Ipotesi | Realtà |
|---|---|
| temperatura costante con la quota | varia di decine di kelvin |
| gravità costante | diminuisce con il quadrato della distanza dal centro |
| massa molare costante | cambia dove le specie si separano o si dissociano |
| gas ideale | buona approssimazione alle pressioni considerate |

La prima riga introduce l'errore maggiore nei primi chilometri, perché la temperatura di una troposfera diminuisce salendo e l'atmosfera risulta più compressa di quanto il modello isotermo preveda.

La seconda ipotesi diventa rilevante quando la quota considerata è confrontabile con il raggio del corpo. Su Titano l'atmosfera si estende per oltre mille chilometri contro un raggio di 2 574,7, quindi la gravità nell'alta atmosfera risulta sensibilmente minore di quella al suolo e l'altezza di scala cresce con la quota. Su {{pianeta}}, con un raggio di {{R|0}} chilometri e un'atmosfera schiacciata, l'effetto resta trascurabile fino a qualche decina di chilometri.

## La verifica sul posto {#verifica}

| Grandezza | Valore misurato all'arco |
|---|---|
| dislivello fra la base e la sommità | 60,4 metri |
| pressione alla base | 412,1 millibar |
| pressione alla sommità | 406,7 |
| rapporto misurato | 0,98690 |
| rapporto previsto con $H$ uguale a 4 556 metri | 0,98683 |

L'accordo fra le ultime due righe cade entro la precisione dei barometri, e il registro delle pozze lo riporta come verifica locale della legge su un dislivello piccolo rispetto all'altezza di scala.

Il dislivello dell'arco corrisponde a poco più dell'un per cento dell'altezza di scala, quindi la verifica sonda il regime in cui l'esponenziale si approssima bene con una retta. Per sondare la curvatura della legge le squadre ripetono la misura sull'altopiano, dove il dislivello raggiunge i tremila metri: lì il rapporto misurato vale 0,517 contro un valore previsto di 0,518, e la differenza fra la legge esponenziale e la sua approssimazione lineare, che darebbe 0,342, diventa evidente. Fulvio Baraldi considera questa seconda misura la più istruttiva, perché mostra che una legge esponenziale si distingue da una lineare soltanto quando l'intervallo di misura è confrontabile con la scala caratteristica.

## Dall'altezza di scala alla massa dell'atmosfera {#massa}

La legge esponenziale permette di ricavare la massa complessiva di un'atmosfera con un calcolo breve. La massa per unità di area si ottiene integrando la densità lungo la verticale, e poiché la densità segue la stessa legge esponenziale della pressione si ottiene $\rho_0 H$, cioè il prodotto della densità al suolo per l'altezza di scala. Lo stesso risultato segue dall'equilibrio idrostatico senza integrare, perché la pressione al suolo è il peso della colonna per unità di area, quindi la massa vale $p_0/g$: le due espressioni coincidono, come si verifica sostituendo $\rho_0=p_0M/(RT)$ e $H=RT/(Mg)$.

| Corpo | Densità al suolo | Altezza di scala | Massa per metro quadrato |
|---|---|---|---|
| Titano | 5,2 chilogrammi al metro cubo | 20,6 chilometri | 107 000 chilogrammi |
| Terra | 1,22 | 8,4 | 10 200 |
| {{pianeta}} | 0,73 | 4,56 | 3 330 |

I valori della quarta colonna coincidono entro l'arrotondamento con quelli ottenuti come rapporto fra pressione e gravità, e la piccola differenza deriva dall'ipotesi di temperatura costante.

La massa totale dell'atmosfera segue moltiplicando per la superficie del corpo. Per Titano, con un raggio di 2 574,7 chilometri, la superficie vale circa $8{,}33\times10^{13}$ metri quadrati, da cui una massa atmosferica di circa $9\times10^{18}$ chilogrammi, quasi il doppio di quella terrestre, che ammonta a circa $5{,}1\times10^{18}$. Il risultato riassume in una cifra il carattere particolare del satellite: una luna meno massiccia di Mercurio porta un'atmosfera più massiccia di quella della Terra.

Il calcolo chiarisce anche quale grandezza conti per la chimica. Le reazioni dipendono dal numero di molecole disponibili lungo la colonna, quindi dalla massa per unità di area, invece che dalla pressione: la pressione al suolo di Titano supera quella terrestre di appena una volta e mezza, mentre la quantità di gas la supera di dieci volte. Una fotochimica che agisca sull'intera colonna ha quindi a disposizione dieci volte il materiale terrestre, e un tempo di elaborazione corrispondentemente lungo.

## Domande {#esercizi}

::: esercizio La quota di dimezzamento [base]
Perché la quota di dimezzamento vale 0,693 volte l'altezza di scala?
>>> soluzione
Perché dalla legge esponenziale, imponendo che la pressione si riduca a metà, si ottiene $z=H\ln 2$, e il logaritmo naturale di due vale 0,693.
:::

::: esercizio L'ipotesi più fragile [medio]
Quale ipotesi della dimostrazione introduce l'errore maggiore nei primi chilometri?
>>> soluzione
La temperatura costante: in una troposfera la temperatura diminuisce salendo, quindi l'atmosfera è più compressa di quanto il modello isotermo preveda e la pressione cala più rapidamente della legge esponenziale a temperatura fissa.
:::

::: esercizio Perché la verifica sull'arco dice poco [avanzato]
Perché il dislivello dell'arco verifica la legge soltanto in parte?
>>> soluzione
Perché sessanta metri corrispondono a poco più dell'un per cento dell'altezza di scala locale, e in quel regime l'esponenziale coincide con la sua approssimazione lineare entro una parte su diecimila: la misura verifica il valore dell'altezza di scala senza distinguere fra la legge esponenziale e una legge lineare con la stessa pendenza iniziale. La distinzione richiede un intervallo confrontabile con l'altezza di scala, come i tremila metri dell'altopiano, dove la legge esponenziale prevede un rapporto di 0,518 contro lo 0,342 dell'approssimazione lineare, e la misura fornisce 0,517.
:::

## Fonti {#fonti}

Registro delle pozze di {{colonia}}, quaderno di calcolo, prima stagione. Libro della galassia, capitolo «Titano, la chimica senza acqua», sezione Un'atmosfera più densa della nostra.
