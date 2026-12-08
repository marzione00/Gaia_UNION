---
id: m16
titolo: L'ombra sul cortile della scuola
sottotitolo: Sul terreno delle serre abbandonate la colonia vuole costruire una torre, che d'inverno getterebbe ombra sul cortile della scuola; la lunghezza dell'ombra è l'altezza divisa per la tangente dell'altezza della stella, e l'assemblea deve scegliere fra un'altezza minore, una distanza maggiore o qualche mese di ombra a mezzogiorno
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: triangolo rettangolo; tangente; funzioni goniometriche inverse; disequazioni goniometriche; sinusoidi, ampiezza, periodo e fase
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Dai triangoli ai valori notevoli», con il sottoparagrafo «Ricavare un angolo da un rapporto», e «Disequazioni goniometriche»; le misure dell'altezza della stella sono state arrotondate al grado
c-dom: (3.14159265-1.414)*year/(2*3.14159265)
---
## Le serre di Solse {#solse}

Le Domus vitreae Solse furono abbandonate quindici anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di seguito. La luce della stella, {{flux|2}} volte quella che la Terra riceve dal Sole, bastava alle colture; l'acqua, invece, arrivava dalla colonia, e il trasporto costava molto. Fra i telai rotti alcune piante coltivate crescono ancora, inselvatichite.

Ora {{colonia}} vuole usare il terreno per una torre di bioreattori alta 24 metri, che produrrebbe energia per tutta la colonia. A 30 metri dal punto scelto, verso il polo, si trova il cortile della scuola, dove i bambini giocano a metà giornata. Alcuni genitori temono che la torre tolga il sole al cortile, e l'assemblea chiede a Corrado Pallavicini di fare i conti. Ottavia Lanzoni e la classe partecipano, perché il cortile è il loro.

## La lunghezza dell'ombra {#ombra}

A mezzogiorno la stella sta nella direzione dell'equatore, e l'ombra della torre punta verso il polo, cioè verso il cortile. La torre, l'ombra sul terreno e il raggio che sfiora la cima formano un triangolo rettangolo, con l'angolo $e$ fra il raggio e il terreno uguale all'altezza della stella sull'orizzonte. La lunghezza dell'ombra è il cateto adiacente a quell'angolo:
$$L=\frac h{\tan e}.$$
Corrado ha misurato con il clinometro l'altezza della stella a mezzogiorno nei due giorni estremi dell'anno: circa $32°$ nel giorno più corto e circa $70°$ nel più lungo. L'anno dura {{year|0}} giorni, e l'asse del pianeta, inclinato di circa 19 gradi, spiega la differenza di circa 38 gradi fra i due valori.

Nel giorno più lungo l'ombra della torre misura $24/\tan70°\approx8{,}7$ metri, e resta lontana dal cortile. Nel giorno più corto misura $24/\tan32°\approx38{,}4$ metri, e copre i primi otto metri del cortile.

## In quali giorni {#giorni}

L'ombra di mezzogiorno raggiunge il cortile quando supera i 30 metri, cioè quando $24/\tan e>30$, ovvero $\tan e<0{,}8$. L'altezza critica della stella è $\arctan0{,}8\approx38{,}7°$.

Nicolò Fabbriani descrive l'altezza della stella a mezzogiorno nel corso dell'anno con una sinusoide, fra i due valori estremi: livello medio $(32+70)/2=51°$ e ampiezza $19°$, con il giorno $d$ contato dall'equinozio di primavera:
$$e(d)\approx51°+19°\sin\Big(\frac{2\pi d}{{{year|0}}}\Big).$$
La condizione $e<38{,}7°$ diventa $\sin(2\pi d/{{year|0}})<(38{,}7-51)/19\approx-0{,}65$. Sulla circonferenza goniometrica sono i punti con ordinata minore di $-0{,}65$, un arco in basso intorno a $3\pi/2$, fra $\pi+0{,}707$ e $2\pi-0{,}707$ radianti. L'arco vale circa $1{,}73$ radianti, cioè poco più di un quarto del giro, e corrisponde a circa {{dom|0}} giorni su {{year|0}}: per più di un quarto dell'anno, intorno al giorno più corto, il cortile avrebbe ombra a mezzogiorno.

## E nelle altre ore? {#ore}

Un genitore chiede che cosa accada al mattino, quando i bambini entrano a scuola. Corrado spiega che lontano dal mezzogiorno la stella è più bassa e spostata verso est, e l'ombra è più lunga ma ruotata. Nel giorno più corto, tre ore prima di mezzogiorno, la stella sta circa $25°$ sopra l'orizzonte, e l'ombra della torre è lunga $24/\tan25°\approx51{,}5$ metri, rivolta circa $33°$ a ovest della direzione del polo.

Il cortile, largo 20 metri, si estende per 10 metri a destra e a sinistra della direzione del polo. L'ombra, una striscia che parte dalla torre, attraversa la linea del bordo del cortile, a 30 metri dalla torre, in un punto spostato lateralmente di $30\tan33°\approx19{,}5$ metri: fuori dal cortile. A quell'ora, nonostante la lunghezza, l'ombra manca il cortile. Il calcolo completo richiede le direzioni della stella in ogni ora, e Corrado lo affida alla classe come progetto per il mese successivo.

## Tre proposte {#proposte}

**Una torre più bassa.** Perché l'ombra non raggiunga mai il cortile, nemmeno nel giorno più corto, l'altezza deve rispettare $h/\tan32°\le30$, cioè $h\le30\tan32°\approx18{,}7$ metri. Una torre di 18 metri, con un bioreattore in meno, lascerebbe il cortile al sole tutto l'anno; il responsabile degli impianti calcola che produrrebbe circa un quarto di energia in meno.

**Una torre più lontana.** Mantenendo i 24 metri, la torre dovrebbe stare ad almeno 38,4 metri dal cortile, cioè 8,4 metri più a sud. Il terreno delle serre lo permette, ma la torre finirebbe vicino al confine con la strada del porto, e servirebbe un permesso dei pescatori della colonia, che usano quella striscia per le reti.

**Accettare l'ombra.** La torre di 24 metri nel punto previsto toglierebbe il sole di mezzogiorno a una parte del cortile per circa {{dom|0}} giorni all'anno. Nelle altre ore del giorno, con la stella più bassa e spostata verso est o verso ovest, l'ombra cadrebbe in direzioni diverse, e il calcolo andrebbe ripetuto ora per ora.

## La discussione {#discussione}

Ottavia fa notare alla classe che la matematica ha risposto con precisione a tre domande: quanto è lunga l'ombra in ogni giorno, in quali giorni raggiunge il cortile, quale altezza o quale distanza la eviterebbero. Non ha risposto alla domanda più importante, quanto valga il sole del cortile rispetto all'energia della torre. Su questa domanda i genitori, i responsabili degli impianti e i bambini stessi hanno opinioni diverse, e la decisione spetta all'assemblea.

L'assemblea vota la seconda proposta: la torre resta alta 24 metri e si sposta di 9 metri a sud, con un accordo con i pescatori per una nuova striscia di terreno per le reti. Nicolò calcola che con la nuova distanza, 39 metri, l'ombra del giorno più corto si ferma a 60 centimetri dal cortile.

## Una regola per il futuro {#regola}

Dopo il voto, Ottavia propone all'assemblea una regola generale per gli edifici futuri, ricavata dal caso della torre. Perché un edificio alto $h$ non faccia mai ombra a mezzogiorno su uno spazio comune a distanza $d$ verso il polo, deve valere $h\le d\tan32°\approx0{,}62\,d$. Un capanno a 10 metri da un orto della colonia può essere alto al massimo 6,2 metri, una torre a 50 metri al massimo 31. La regola esprime con una sola costante, la tangente dell'altezza minima della stella, un principio che l'assemblea ha discusso per una serata. Nicolò osserva che la costante dipende dalla latitudine: in una colonia più vicina al polo la stella resterebbe più bassa d'inverno, e la regola sarebbe molto più severa.

## Che cosa resta {#bilancio}

La lunghezza dell'ombra di un oggetto verticale è la sua altezza divisa per la tangente dell'altezza della stella, e l'altezza critica si trova con l'arcotangente. Descrivendo l'altezza della stella a mezzogiorno con una sinusoide sull'anno, una disequazione dice per quanti giorni l'ombra supera una certa distanza. Lontano dal mezzogiorno l'ombra si allunga e ruota, e va seguita con le sue componenti. La trigonometria misura le conseguenze di ogni proposta, l'altezza massima e la distanza minima; il peso da dare alla luce e all'energia resta una scelta delle persone.

## Domande di controllo {#controllo}

::: esercizio L'ombra a metà anno [base]
All'equinozio la stella sale a mezzogiorno a circa $51°$. Quanto è lunga l'ombra della torre di 24 metri?
>>> soluzione
$24/\tan51°\approx24/1{,}235\approx19{,}4$ metri: lontana dal cortile.
:::

::: esercizio L'altezza della stella da un'ombra [base]
Un palo di 3 metri proietta a mezzogiorno un'ombra di 4 metri. Quanto è alta la stella sull'orizzonte?
>>> soluzione
$\tan e=3/4=0{,}75$, quindi $e=\arctan0{,}75\approx36{,}9°$.
:::

::: esercizio Una distanza minima [base]
Quale distanza minima dal cortile dovrebbe avere una torre di 30 metri, per non fargli mai ombra a mezzogiorno?
>>> soluzione
Nel giorno più corto l'ombra è $30/\tan32°\approx48{,}0$ metri: la torre deve stare ad almeno 48 metri dal cortile.
:::

::: esercizio La regola dell'angolo [base]
Con la regola $h\le d\tan32°$, quale altezza massima può avere un edificio a 25 metri da un cortile?
>>> soluzione
$25\tan32°\approx25\cdot0{,}625\approx15{,}6$ metri.
:::
