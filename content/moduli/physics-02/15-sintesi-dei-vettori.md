---
id: m15
titolo: I vettori in una pagina
sottotitolo: Sintesi delle definizioni, delle formule e delle precauzioni da portare in ogni uscita, ripassate accanto al cippo delle carovane
tipo: sintesi
livello: base
minuti: 20
luogo: minore:cippo
concetti: grandezze scalari e grandezze vettoriali; componenti cartesiane; somma e differenza di vettori; prodotto scalare; prodotto vettoriale; sistemi di riferimento; cambio di assi e rotazioni; coordinate polari e angoli di rotta
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», sezioni «Sintesi e autoverifica» e «Formulario ragionato»
---
## Il cippo delle carovane {#cippo}

Lungo la pista principale, a qualche chilometro dalla colonia, un cippo di pietre a secco segna il punto in cui le carovane si fermano a controllare la rotta. Qualcuno vi ha fissato una piastra metallica con poche righe incise: la rotta verso la colonia, quella verso la miniera, la distanza da ciascuna. Selin Aydın ne ha fatto il luogo del ripasso per i nuovi autisti. Questo modulo raccoglie in poche pagine ciò che gli altri moduli del pianeta spiegano per esteso, nell'ordine in cui serve sul terreno.

## Le definizioni {#definizioni}

Una grandezza scalare è descritta da un numero con la sua unità: massa, tempo, temperatura, energia, distanza percorsa. Una grandezza vettoriale richiede anche una direzione e un verso: spostamento, velocità, accelerazione, forza, campo magnetico. Un vettore si rappresenta con una freccia; la sua lunghezza in scala è il modulo. Due vettori sono uguali se hanno lo stesso modulo, la stessa direzione e lo stesso verso. Una grandezza con una direzione è un vettore soltanto se si compone con le altre della sua specie secondo la regola del parallelogramma: le rotazioni finite, che dipendono dall'ordine, restano fuori.

## Le operazioni {#operazioni}

| Operazione | Con le frecce | Con le componenti |
|---|---|---|
| Somma | punta su coda, o diagonale del parallelogramma | $(a_x + b_x,\ a_y + b_y)$ |
| Differenza | dalla punta di $\vec b$ alla punta di $\vec a$ | $(a_x - b_x,\ a_y - b_y)$ |
| Prodotto per uno scalare $k$ | modulo per $\lvert k\rvert$, verso invertito se $k < 0$ | $(k a_x,\ k a_y)$ |
| Modulo | lunghezza della freccia | $\sqrt{a_x^2 + a_y^2}$ |
| Prodotto scalare | $\lvert\vec a\rvert\,\lvert\vec b\rvert\cos\theta$ | $a_x b_x + a_y b_y$ |
| Modulo del prodotto vettoriale | area del parallelogramma, $\lvert\vec a\rvert\,\lvert\vec b\rvert\sin\theta$ | $\lvert a_x b_y - a_y b_x\rvert$ nel piano |

Il prodotto scalare è un numero e misura quanto due vettori sono allineati: è massimo per vettori paralleli e concordi, nullo per vettori perpendicolari, negativo per vettori che formano un angolo ottuso. Il prodotto vettoriale è un vettore perpendicolare ai due fattori, con verso dato dalla regola della mano destra, e cambia segno se si scambiano i fattori.

## Le componenti e gli angoli {#angoli}

Prima di calcolare si sceglie un sistema di riferimento e si scrivono le sue convenzioni. Sul pianeta l'uso comune è l'asse $x$ verso est, l'asse $y$ verso nord e l'asse $z$ verso l'alto. Tre convenzioni per gli angoli convivono, e vanno sempre dichiarate:

- l'angolo matematico, contato dall'asse $x$ in senso antiorario: $v_x = v\cos\theta$, $v_y = v\sin\theta$;
- la rotta dei navigatori, contata dal nord in senso orario: $v_x = v\sin\beta$, $v_y = v\cos\beta$, con $\theta = 90^\circ - \beta$;
- la direzione meteorologica del vento, che indica da dove il vento proviene: le componenti della velocità dell'aria sono $u = -s\sin\delta$ e $v = -s\cos\delta$.

Dalle componenti si torna al modulo con Pitagora e all'angolo con la tangente, controllando il quadrante con i segni delle componenti. Le direzioni si mediano sommando i versori, mai facendo la media dei gradi.

## I riferimenti {#riferimenti}

Ogni velocità si misura rispetto a un riferimento. Fra due riferimenti in moto uniforme vale la regola di Galileo, $\vec v\,' = \vec v - \vec V$, e le accelerazioni restano uguali. Con tre corpi la regola si scrive senza errori usando i pedici: $\vec v_{AC} = \vec v_{AB} + \vec v_{BC}$. La prua di un drone e la sua rotta differiscono per il vento, e si ricavano dal triangolo del vento.

Cambiare gli assi nello stesso riferimento cambia le componenti di ogni vettore. Per una rotazione degli assi di un angolo $\varphi$ in senso antiorario,

$$ x' = x\cos\varphi + y\sin\varphi, \qquad y' = -x\sin\varphi + y\cos\varphi . $$

Moduli, angoli fra vettori e prodotti scalari restano invariati: sono la parte della descrizione su cui tutti gli osservatori concordano.

## Le forze in equilibrio {#equilibrio}

Un corpo è in equilibrio di traslazione quando la somma vettoriale delle forze che agiscono su di esso è nulla, cioè quando si annulla ciascuna componente della somma. Per i problemi su pendii o con funi inclinate conviene ruotare gli assi in modo che le forze incognite abbiano una sola componente. Un cavo quasi orizzontale sostiene un carico verticale soltanto con una tensione molto maggiore del carico. Per un corpo esteso conta anche il punto di applicazione delle forze, attraverso il momento, che è un prodotto vettoriale.

## Le precauzioni {#precauzioni}

Gli errori più frequenti nei moduli del pianeta sono pochi e si ripetono. Mescolare la rotta e l'angolo matematico. Mediare i gradi di due direzioni vicine al nord. Sommare le lunghezze di due spostamenti invece dei vettori. Dimenticare il quadrante quando si ricava un angolo dalla tangente. Usare la calcolatrice in radianti con angoli in gradi. Confondere il vento apparente, misurato da un veicolo in moto, con il vento rispetto al suolo. Ogni errore si evita con lo stesso gesto: scrivere le componenti, con il riferimento e le convenzioni dichiarati in testa al calcolo.

## Domande di controllo {#controllo}

::: esercizio Il cartello del cippo [base]
La piastra del cippo indica la colonia a 6,0 km con rotta 225° e la miniera a 8,0 km con rotta 135°. Quanto dista la miniera dalla colonia?
>>> soluzione
Le due direzioni formano un angolo di 90°, e la distanza fra colonia e miniera è l'ipotenusa di un triangolo rettangolo: $\sqrt{6^2 + 8^2} = 10$ km.
:::

::: esercizio Vero o falso [base]
Indica se ciascuna affermazione è vera o falsa: il modulo della somma di due vettori è sempre uguale alla somma dei moduli; il prodotto scalare di due vettori perpendicolari è nullo; le componenti di un vettore non cambiano se si ruotano gli assi.
>>> soluzione
Falsa, perché vale soltanto per vettori paralleli e concordi; vera; falsa, perché cambiano le componenti e restano invariati modulo e prodotti scalari.
:::
