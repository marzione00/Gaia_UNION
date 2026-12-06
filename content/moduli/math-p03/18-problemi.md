---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, da un giorno della settimana calcolato con i resti a un codice correttore con duecentocinquantacinque simboli, passando per un inverso modulare, una chiave RSA con un messaggio non invertibile, le radici di un numero negativo, un segreto diviso e i polinomi di Chebyshev
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: congruenze e classi di resti; algoritmo di Euclide; identità di Bézout ed equazioni diofantee lineari; inversi modulari e divisori dello zero; teorema di Eulero e piccolo teorema di Fermat; ordine di un elemento e gruppi; teorema cinese del resto; potenze per quadrati successivi; RSA: correttezza e limiti; modulo, coniugato e divisione; radici n-esime e radici dell'unità; polinomi di Chebyshev; interpolazione di Lagrange; condivisione di un segreto; codici correttori di Reed–Solomon
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafo «Problemi e svolgimenti» e problemi AV-P03.01–AV-P03.05; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Alcuni problemi sono ambientati nella colonia {{colonia}} e nei siti dei dintorni, con dati ridotti all'essenziale. Nei problemi sui resti i numeri sono interi; nei problemi sui campi finiti tutte le operazioni si eseguono modulo il primo indicato. Le chiavi, i messaggi e i codici dei problemi sono inventati per gli esercizi, e i loro numeri sono volutamente piccoli.

## Come verificare un risultato {#verifica}

Una congruenza si verifica sostituendo la soluzione e calcolando il resto. Un inverso modulare si verifica moltiplicando e controllando che il prodotto lasci resto 1. Una decifratura RSA si controlla per due strade, direttamente e attraverso i resti modulo i due primi. Un prodotto di complessi si controlla con i moduli, che si moltiplicano. Un polinomio interpolante si controlla calcolandolo nelle ascisse date. Un risultato su un codice correttore si controlla con la distanza minima fra parole valide.

## Livello base {#base}

::: esercizio Il giorno della consegna [base]
Nel calendario della colonia i giorni della settimana sono numerati da 0 a 6. Una consegna parte nel giorno 2 e arriva 250 giorni dopo. In quale giorno della settimana arriva?
>>> soluzione
$2+250=252=36\cdot7$, quindi $252\equiv0 \pmod 7$: arriva nel giorno 0. Per l'altra strada, $250=35\cdot7+5$, e $2+5=7\equiv0$.
:::

::: esercizio Euclide e Bézout [base]
Calcola il massimo comun divisore di 84 e 30 e scrivilo come combinazione intera dei due numeri.
>>> soluzione
$84=2\cdot30+24$, $30=1\cdot24+6$, $24=4\cdot6$: il massimo comun divisore è 6. Risalendo, $6=30-24=30-(84-2\cdot30)=3\cdot30-84$. Verifica: $90-84=6$.
:::

::: esercizio Una divisione fra complessi [base]
Calcola $\dfrac{1+2i}{1-i}$ e verifica il risultato con i moduli.
>>> soluzione
Si moltiplica per il coniugato del denominatore: $\frac{(1+2i)(1+i)}{2}=\frac{1+3i+2i^2}{2}=\frac{-1+3i}2$. Il modulo del risultato è $\sqrt{10}/2$, uguale al rapporto $\sqrt5/\sqrt2$.
:::

::: esercizio Un inverso modulo 12 [base]
Trova l'inverso di 5 modulo 12 e risolvi $5x\equiv7 \pmod{12}$. Perché 4 è privo di inverso modulo 12?
>>> soluzione
$5\cdot5=25\equiv1$, quindi l'inverso è 5, e $x\equiv35\equiv11$; verifica: $55=4\cdot12+7$. La classe 4 ha in comune con 12 il fattore 4, e $4\cdot3\equiv0$: è un divisore dello zero.
:::

::: esercizio Una parabola per tre punti [base]
Trova il polinomio di grado al più 2 che passa per $(-1;2)$, $(0;1)$ e $(1;2)$.
>>> soluzione
I polinomi di Lagrange sono $L_{-1}=\tfrac12x(x-1)$, $L_0=1-x^2$, $L_1=\tfrac12x(x+1)$. La somma $2L_{-1}+L_0+2L_1=x^2-x+1-x^2+x^2+x=x^2+1$. Verifica: vale 2, 1 e 2 nelle tre ascisse.
:::

## Livello medio {#medio}

::: esercizio Una congruenza e una retta intera [medio]
Risolvi $14x\equiv21 \pmod{35}$ e descrivi tutte le soluzioni intere di $14x+35y=21$.
>>> soluzione
$\gcd(14,35)=7$ divide 21. Dividendo coefficienti e modulo per 7: $2x\equiv3 \pmod 5$, quindi $x\equiv4 \pmod 5$, e modulo 35 le soluzioni sono 4, 9, 14, 19, 24, 29 e 34. L'equazione intera diventa $2x+5y=3$, con la soluzione $(4;-1)$ e tutte le altre $(4+5t;-1-2t)$, con $t$ intero.
:::

::: esercizio Due resti [medio]
Trova il numero fra 0 e 35 che lascia resto 1 diviso per 4 e resto 2 diviso per 9.
>>> soluzione
I numeri fra 0 e 35 con resto 2 diviso per 9 sono 2, 11, 20 e 29; soltanto 29 lascia resto 1 diviso per 4. Poiché 4 e 9 sono primi fra loro, la soluzione è unica modulo 36.
:::

::: esercizio Una potenza per quadrati [medio]
Calcola $3^{13}$ modulo 23 con i quadrati successivi e controlla con il piccolo teorema di Fermat.
>>> soluzione
$13=8+4+1$. $3^2=9$, $3^4=81\equiv12$, $3^8\equiv144\equiv6$. Allora $3^{13}\equiv6\cdot12\cdot3=216\equiv9$. Controllo: $3^{22}\equiv1$, quindi $3^{13}\cdot3^9\equiv1$; con $3^9=3^8\cdot3\equiv18$ si trova $9\cdot18=162=7\cdot23+1$.
:::

::: esercizio Quattro radici di un numero negativo [medio]
Trova le soluzioni di $z^4=-16$, verificane una e descrivi l'effetto della moltiplicazione per $i$ sull'insieme delle soluzioni.
>>> soluzione
$-16=16\,e^{i\pi}$, quindi $z_k=2\,e^{i(\pi/4+k\pi/2)}$ con $k=0,1,2,3$: i numeri $\pm\sqrt2\pm i\sqrt2$. Per esempio $(\sqrt2+i\sqrt2)^2=2+4i-2=4i$, e $(4i)^2=-16$. Moltiplicare per $i$ aggiunge un quarto di giro e porta ogni vertice del quadrato nel successivo.
:::

::: esercizio Un altro segreto compatibile [medio]
Nello schema su $\mathbb F_{17}$ con soglia 3 sono note le parti $(1;10)$ e $(2;2)$. Trova il polinomio compatibile con il segreto 9 e la probabilità delle due parti quando il segreto è fissato.
>>> soluzione
Servono $a+b=1$ e $2a+4b=2-9=-7\equiv10$. Sottraendo il doppio della prima: $2b=8$, $b=4$, $a=-3\equiv14$. Il polinomio $9+14x+4x^2$ vale $27\equiv10$ in 1 e $9+28+16=53\equiv2$ in 2. Per ogni segreto una sola delle $17^2=289$ coppie equiprobabili di coefficienti produce le due parti: la probabilità è $1/289$ qualunque sia il segreto.
:::

## Livello avanzato {#avanzato}

::: esercizio RSA con un messaggio non invertibile [avanzato]
Con $p=5$, $q=11$ ed $e=3$, costruisci un esponente privato, cifra $m=5$ e decifra attraverso i due resti. Che cosa rivela il massimo comun divisore fra cifrato e modulo?
>>> soluzione
$n=55$, $\varphi(n)=40$, e da $3\cdot27-2\cdot40=1$ si sceglie $d=27$. Il cifrato è $5^3=125\equiv15$. Modulo 5 il cifrato e le sue potenze restano 0; modulo 11, $15\equiv4$ e $4^{27}\equiv4^7$, perché l'esponente si riduce modulo 10; $4^2\equiv5$, $4^4\equiv3$, $4^7\equiv3\cdot5\cdot4=60\equiv5$. L'unico numero fra 0 e 54 con resti 0 e 5 è 5: la decifratura è corretta. Ma $\gcd(15,55)=5$ rivela un fattore del modulo, e con esso la chiave privata.
:::

::: esercizio Due errori indistinguibili [avanzato]
Per il codice che valuta polinomi di grado al più 2 in 1, 2, 3, 4, 5 su $\mathbb F_{17}$, confronta le parole di $P(x)=0$ e di $Q(x)=(x-1)(x-2)$, e trova una parola ricevuta che disti al più 2 da entrambe.
>>> soluzione
Le parole sono $(0,0,0,0,0)$ e $(0,0,2,6,12)$, diverse in tre posizioni. La parola $(0,0,2,6,0)$ dista 2 dalla prima e 1 dalla seconda. Se si ammettessero due errori, entrambe sarebbero compatibili; con la garanzia di un solo errore, soltanto la seconda dista al più 1, e la correzione resta univoca.
:::

::: esercizio Ordini modulo 13 [avanzato]
Trova l'ordine di 2 e quello di 3 modulo 13, e spiega perché entrambi dividono 12.
>>> soluzione
Per 2: $2^4=16\equiv3$, $2^6=64\equiv12$, entrambi diversi da 1, e $2^{12}\equiv1$; i divisori di 12 minori di 12 sono 1, 2, 3, 4 e 6, e nessuno funziona, quindi l'ordine è 12. Per 3: $3^3=27\equiv1$, ordine 3. L'ordine divide ogni esponente di ritorno, e per Fermat $a^{12}\equiv1$.
:::

::: esercizio Il quinto polinomio di Chebyshev [avanzato]
Calcola $T_5$ e dimostra per induzione che, per $n\ge1$, $T_n$ ha grado $n$ e coefficiente direttivo $2^{n-1}$.
>>> soluzione
$T_5=2x\,T_4-T_3=2x(8x^4-8x^2+1)-(4x^3-3x)=16x^5-20x^3+5x$. Per $n=1$ e $n=2$ la proprietà vale: $T_1=x$, $T_2=2x^2-1$. Se vale per $n$ e $n-1$, il termine $2x\,T_n$ ha grado $n+1$ e coefficiente $2\cdot2^{n-1}=2^n$, mentre $T_{n-1}$ ha grado minore e non lo modifica.
:::

::: esercizio Un codice lungo [avanzato]
Un codice di Reed–Solomon trasmette 255 simboli che rappresentano 223 simboli di messaggio. Quanti errori corregge? Con 10 simboli perduti in posizioni note, quanti errori corregge ancora?
>>> soluzione
La distanza minima è $255-223+1=33$, e senza perdite corregge fino a 16 errori, perché $2\cdot16=32<33$. Con $s=10$ perdite serve $2t+10<33$, cioè $t\le11$.
:::
