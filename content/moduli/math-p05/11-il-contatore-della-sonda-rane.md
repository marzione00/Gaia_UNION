---
id: m11
titolo: Il contatore della sonda Rane
sottotitolo: Dialogo davanti ai dati di una sonda scesa con il paracadute, il cui contatore segna 65535; i registri del calcolatore come resti modulo una potenza di due, il meno uno scritto con tutte le cifre uguali a uno, la divisione per tre eseguita con una moltiplicazione e la stessa formula di Newton che diverge nei reali e converge nella distanza 2-adica
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: valutazione e distanza p-adica; interi p-adici e completezza; metodo di Newton in due distanze; sollevamento di Hensel
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi «Conservare tutte le congruenze compatibili», «Una somma crescente che si avvicina a meno uno» e «La correzione di Newton attraverso due distanze», e problema AV-P05.07; la sonda, il suo calcolatore e il dialogo sono di fantasia
---
## La scena {#scena}

La sonda Rane fu lanciata dalla colonia {{colonia}} per studiare l'atmosfera. Sei anni fa perse il contatto e scese con il paracadute, misurando pressione e temperatura lungo la discesa fino al suolo, dove registrò 0,71 bar e 7 gradi. I tecnici l'hanno ritrovata da poco e ne hanno estratto la memoria. Alcide Mirabelli, il programmatore che ricostruisce i dati delle sonde, sta esaminando una colonna di numeri nella saletta tecnica della colonia quando entra Kesiro, che lo aiuta nei pomeriggi liberi dalla scuola. Sullo schermo la colonna del contatore dei campioni, che dovrebbe crescere di uno a ogni misura, termina con un numero strano.

## Il dialogo {#dialogo}

**Kesiro.** Il contatore sale fino a 1203 e poi, nell'ultima riga, segna 65535. La sonda ha fatto sessantamila misure nell'ultimo secondo?

**Alcide.** No. Il registro del contatore ha sedici cifre binarie, e 65535 in binario è una fila di sedici uni. Il programma della sonda, quando un sensore si guasta, scrive nel contatore il valore $-1$ come segnale d'errore. Nella memoria quel $-1$ compare come 65535.

**Kesiro.** Come può un numero positivo così grande valere meno uno?

**Alcide.** Prova ad aggiungergli 1. In binario, sedici uni più uno danno un 1 seguito da sedici zeri, cioè $2^{16}=65536$. Il registro tiene soltanto le ultime sedici cifre, e quindi contiene zero. Un numero che sommato a 1 dà zero si comporta come $-1$. Il registro conserva soltanto il resto modulo $2^{16}$ di un intero.

**Kesiro.** E se il registro avesse trentadue cifre?

**Alcide.** Allora conserverebbe il resto modulo $2^{32}$, e $-1$ sarebbe una fila di trentadue uni. Ogni volta che si allarga il registro, le cifre già scritte restano le stesse e se ne aggiungono altre a sinistra. Per un numero positivo come 1203 le cifre aggiunte sono zeri. Per $-1$ sono uni, sempre.

**Kesiro.** È la stessa costruzione che Ermelinda ci ha mostrato all'avamposto. Un intero 2-adico è una successione di resti modulo 2, 4, 8, 16 e così via, ciascuno compatibile con il precedente. Il registro è un intero 2-adico troncato.

**Alcide.** Esatto. E l'uguaglianza che a scuola sembra uno scherzo, $1+2+4+\dots=-1$, è letteralmente scritta nel registro. La somma $1+2+\dots+2^{15}$ vale $2^{16}-1=65535$, che il registro tratta come $-1$; aggiungere altre potenze di due significa allargare il registro, e il risultato resta $-1$. Nella distanza 2-adica le somme parziali si avvicinano davvero a $-1$, perché ne differiscono per una potenza di due sempre più alta.

**Kesiro.** Allora due numeri sono vicini quando hanno uguali le ultime cifre binarie.

**Alcide.** Sì, e più cifre finali hanno in comune, più sono vicini. Due numeri d'ordine di pacchetti che coincidono nelle ultime dieci cifre distano al più $2^{-10}$. Per chi ricostruisce dati troncati è la vicinanza che conta: se di un numero mi arrivano soltanto le ultime cifre, so in quale palla 2-adica si trova.

**Kesiro.** C'è un'altra cosa che non capisco. Nel programma della sonda c'è una riga che, per dividere il numero di campioni per tre, lo moltiplica per 43691.

**Alcide.** Il processore della sonda non aveva un'istruzione di divisione, e moltiplicare è più rapido. Calcola $3\cdot43691$.

**Kesiro.** Fa 131073, cioè $2\cdot65536+1$. Modulo $2^{16}$ vale 1. Quindi 43691 è l'inverso di 3 nel registro.

**Alcide.** Proprio così. Se il numero di campioni è un multiplo di tre, per esempio 999, il prodotto $999\cdot43691$ ridotto modulo 65536 dà esattamente 333. Se invece il numero lascia un resto nella divisione per tre, il risultato è il resto di un intero 2-adico diverso da ogni intero ordinario. Per 1000 il registro dà 44024, che non ha niente a che vedere con 333,3. Il programma della sonda usava il trucco soltanto quando sapeva che la divisione era esatta.

**Kesiro.** E chi ha trovato 43691? Lo si cerca con l'algoritmo di Euclide?

**Alcide.** Si può. Ma c'è un metodo più elegante, che raddoppia le cifre corrette a ogni passo. Si parte da un'approssimazione $x$ dell'inverso di 3 e si calcola $x(2-3x)$. Comincia con $x=1$.

**Kesiro.** Viene $1\cdot(2-3)=-1$. Poi $-1\cdot(2+3)=-5$. Poi $-5\cdot(2+15)=-85$. Poi $-85\cdot(2+255)=-21845$. E $-21845+65536=43691$. Ecco il numero del programma.

**Alcide.** Controlla quanto vale $1-3x$ a ogni passo.

**Kesiro.** Per $x=1$ vale $-2$; per $x=-1$ vale 4; per $x=-5$ vale 16; per $x=-85$ vale 256; per $x=-21845$ vale 65536. Ogni valore è il quadrato del precedente.

**Alcide.** È un'identità: $1-3\,x(2-3x)=(1-3x)^2$. Se $1-3x$ è divisibile per $2^k$, al passo successivo è divisibile per $2^{2k}$. Le cifre binarie corrette passano da una a due, a quattro, a otto, a sedici. È il passo di Newton per la funzione $1/x-3$, letto nella distanza 2-adica, ed è parente stretto del sollevamento di Hensel che avete fatto cifra per cifra.

**Kesiro.** Ma nei reali quei numeri, 1, $-1$, $-5$, $-85$, si allontanano sempre di più da un terzo.

**Alcide.** Ed è proprio la stessa identità a spiegarlo. Nei reali l'errore $1-3x$ passa da $-2$ a 4, a 16, a 256: elevare al quadrato un numero più grande di 1 lo fa crescere. Nella distanza 2-adica, invece, $|4|_2=1/4$, $|16|_2=1/16$, $|256|_2=1/256$: elevare al quadrato un numero di valore assoluto minore di 1 lo fa rimpicciolire. La formula è la stessa, e decide la distanza.

**Kesiro.** Allora per far convergere Newton nei reali dovrei partire da un punto in cui $|1-3x|<1$.

**Alcide.** Esatto: per esempio da $x=0{,}3$, con errore 0,1. Si ottiene 0,33, poi 0,3333, poi 0,33333333, con le cifre corrette che raddoppiano. Nei reali serve un punto di partenza vicino a un terzo nel senso usuale; fra gli interi 2-adici basta un numero dispari, perché allora $1-3x$ è pari. Le due distanze chiedono condizioni diverse alla stessa formula.

**Kesiro.** E il guasto della sonda?

**Alcide.** Il contatore dice che dopo 1203 misure un sensore ha smesso di rispondere. Le ultime pressioni registrate sono valide; dopo quella riga, il $-1$ ci avverte di non fidarci dei valori. Un meno uno scritto nel modo giusto ci ha salvato da un errore di interpretazione.

## Che cosa resta {#bilancio}

Un registro di un calcolatore conserva il resto di un intero modulo una potenza di due, e allargarlo aggiunge cifre senza cambiare quelle già scritte: è un intero 2-adico troncato. In questa lettura $-1$ ha tutte le cifre uguali a uno, l'uguaglianza $1+2+4+\dots=-1$ diventa una proprietà dei registri, e la divisione esatta per un numero dispari si esegue moltiplicando per il suo inverso 2-adico. Il passo di Newton $x\mapsto x(2-3x)$ eleva al quadrato l'errore $1-3x$, e per questo migliora un'approssimazione quando l'errore è piccolo nella distanza scelta: nei reali serve $|1-3x|<1$, fra gli interi 2-adici basta che $x$ sia dispari.

## Domande di controllo {#controllo}

::: esercizio Meno due nel registro [base]
Come compare $-2$ in un registro di sedici cifre binarie? Verifica sommando 2.
>>> soluzione
Compare come $65536-2=65534$, cioè quindici uni seguiti da uno zero. Sommando 2 si ottiene $65536\equiv0\pmod{2^{16}}$.
:::

::: esercizio L'inverso di 3 modulo 256 [medio]
Verifica che il resto modulo 256 di 43691 è 171, che $3\cdot171\equiv1\pmod{256}$ e che 171 si scrive in binario come $1+2+8+32+128$.
>>> soluzione
$43691=170\cdot256+171$. Si ha $3\cdot171=513=2\cdot256+1$. Infine $1+2+8+32+128=171$, e lo sviluppo $1/3=1+2+2^3+2^5+2^7+\dots$ troncato a $2^7$ dà proprio questo resto.
:::

::: esercizio Newton per l'inverso di 5 [avanzato]
Applica la formula $x\mapsto x(2-5x)$ partendo da $x=1$ per tre passi, controlla il valore di $1-5x$ e trova l'inverso di 5 modulo 256.
>>> soluzione
Si ottengono $-3$, $-3\cdot17=-51$, $-51\cdot257=-13107$. Gli errori $1-5x$ valgono $-4$, 16, 256 e 65536. Modulo 256, $-51\equiv205$, e infatti $5\cdot205=1025=4\cdot256+1$.
:::
