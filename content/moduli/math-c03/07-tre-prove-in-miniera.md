---
id: m07
titolo: Tre prove in miniera
sottotitolo: Nella sala di controllo della Miniera Cari un'ingegnera del vetro dimostra la proprietà del prodotto dei radicali, la disuguaglianza fra media aritmetica e media geometrica e l'irrazionalità di una somma di radici
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:miniera
concetti: proprietà del prodotto e del quoziente; numeri irrazionali; radice di un quadrato e valore assoluto; teorema di Pitagora e distanze
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Proprietà e condizioni di validità» e «Controllo delle forme equivalenti»; Euclide, Elementi, libro VI, proposizione 13, e libro X, proposizione 9; Platone, Teeteto, 147d-148b
c-w10: 10*gRel
---
## La sala di controllo {#sala}

Nella Miniera Cari dieci persone estraggono silicati destinati al vetro e ai semiconduttori di {{colonia}}, e un rover porta il carico alla base, a 0,7 chilometri. Agata Morosini progetta i pannelli di vetro per le serre e per le cupole. Durante un turno di manutenzione, nella sala di controllo, Nora Buscaglia le chiede perché nei suoi fogli di calcolo compaiano tante radici, e Agata risponde con tre dimostrazioni, una per ogni domanda che un progettista dovrebbe porsi: che cosa si può fare con le radici, quale forma conviene, e quanto ci si può fidare delle cifre.

Una dimostrazione parte da fatti già accettati e arriva all'enunciato con passaggi che chiunque può controllare. Le tre che seguono usano soltanto due fatti: per ogni numero $c\ge0$ esiste un solo numero positivo o nullo il cui quadrato è $c$, e lo si indica con $\sqrt c$; il quadrato di un numero reale è sempre positivo o nullo.

## Prima prova: il prodotto di due radici {#prodotto}

**Enunciato.** Se $a\ge0$ e $b\ge0$, allora $\sqrt a\cdot\sqrt b=\sqrt{ab}$.

**Dimostrazione.** Il numero $\sqrt a\cdot\sqrt b$ è il prodotto di due numeri positivi o nulli, quindi è positivo o nullo. Il suo quadrato vale
$$(\sqrt a\cdot\sqrt b)^2=(\sqrt a)^2\cdot(\sqrt b)^2=a\cdot b.$$
Dunque $\sqrt a\cdot\sqrt b$ è un numero positivo o nullo il cui quadrato è $ab$. Per l'unicità ricordata sopra, esso coincide con $\sqrt{ab}$.

Agata fa notare dove servono le ipotesi. La prova usa il segno dei fattori nel primo passaggio: se $a$ e $b$ fossero negativi, $\sqrt a$ e $\sqrt b$ non avrebbero significato fra i numeri reali, mentre $\sqrt{ab}$ ne avrebbe uno. Per questo la proprietà, letta da destra a sinistra, richiede attenzione: $\sqrt{ab}$ si può spezzare in $\sqrt a\cdot\sqrt b$ soltanto quando entrambi i fattori sono positivi o nulli. Quando sono entrambi negativi vale invece $\sqrt{ab}=\sqrt{|a|}\cdot\sqrt{|b|}$, come mostra il caso $a=-4$, $b=-9$, per il quale $\sqrt{36}=6=\sqrt4\cdot\sqrt9$.

La stessa strategia, un numero positivo o nullo con il quadrato giusto, dimostra la proprietà del quoziente, $\sqrt a/\sqrt b=\sqrt{a/b}$ per $a\ge0$ e $b>0$, e l'identità $\sqrt{x^2}=|x|$: il valore assoluto è positivo o nullo e il suo quadrato è $x^2$.

## Seconda prova: la media geometrica {#media}

Un pannello rettangolare per la cupola deve avere un'area fissata, per esempio $A=2{,}25\ \text{m}^2$, e il telaio di alluminio che lo circonda costa in proporzione al perimetro. Agata vuole sapere quale forma richiede il telaio più corto. Con lati $x$ e $A/x$ il perimetro è $2(x+A/x)$. Per un pannello quadrato di lato 1,5 m il perimetro è 6 m; per uno di 1 m per 2,25 m è 6,5 m; per uno di 0,5 m per 4,5 m è 10 m. Il quadrato sembra vincere, e una disuguaglianza lo garantisce.

**Enunciato.** Per ogni coppia di numeri $a\ge0$ e $b\ge0$,
$$\sqrt{ab}\le\frac{a+b}{2},$$
e l'uguaglianza vale soltanto se $a=b$.

**Dimostrazione algebrica.** Il numero $\sqrt a-\sqrt b$ è reale, quindi il suo quadrato è positivo o nullo:
$$0\le(\sqrt a-\sqrt b)^2=a-2\sqrt a\sqrt b+b=a+b-2\sqrt{ab},$$
dove nell'ultimo passaggio si è usata la prima prova. Spostando il termine e dividendo per 2 si ottiene l'enunciato. Il quadrato è nullo soltanto se $\sqrt a=\sqrt b$, cioè se $a=b$, e questo è l'unico caso di uguaglianza.

**Dimostrazione geometrica.** Si disegna un segmento lungo $a+b$ e su di esso una semicirconferenza. Nel punto che divide il diametro in due parti lunghe $a$ e $b$ si alza la perpendicolare fino alla semicirconferenza. Il triangolo che ha per vertici gli estremi del diametro e il punto sulla curva è rettangolo, perché inscritto in una semicirconferenza, e l'altezza relativa all'ipotenusa è media proporzionale fra le due parti: la sua lunghezza è $\sqrt{ab}$. Euclide costruisce proprio così la media proporzionale nella proposizione 13 del libro VI degli Elementi. Il raggio della semicirconferenza vale $(a+b)/2$, e un segmento che parte dal diametro, gli è perpendicolare e arriva alla curva è lungo al massimo quanto il raggio: l'altezza lo eguaglia soltanto quando il piede cade nel centro, cioè quando $a=b$.

**Applicazione.** Il semiperimetro del pannello è $x+A/x$, la somma di due numeri il cui prodotto vale $A$. Per la disuguaglianza la loro media è almeno $\sqrt A$, quindi il perimetro è almeno $4\sqrt A$, e raggiunge questo minimo soltanto quando $x=A/x$, cioè quando il pannello è quadrato di lato $\sqrt A$. Per $A=2{,}25\ \text{m}^2$ il minimo è 6 m, in accordo con la tabella. La disuguaglianza aggiunge un'informazione che la tabella da sola lasciava aperta. Nessun rettangolo con quell'area, fra gli infiniti possibili, ha un telaio più corto.

## Terza prova: una somma che resta irrazionale {#somma}

I sensori della miniera misurano la diagonale di un contenitore con lati di lunghezze diverse, e nelle formule compare $\sqrt2+\sqrt3$. Nora chiede se, per caso, la somma di due irrazionali possa dare un numero razionale. Talvolta sì: $\sqrt2$ e $3-\sqrt2$ sono entrambi irrazionali, e la loro somma è 3. Per $\sqrt2+\sqrt3$ la risposta è un'altra.

**Lemma.** Il numero $\sqrt6$ è irrazionale.

**Dimostrazione.** Si suppone per assurdo che $\sqrt6=p/q$, con $p$ e $q$ interi positivi senza fattori comuni. Elevando al quadrato, $p^2=6q^2$, quindi $p^2$ è pari, e $p$ è pari perché il quadrato di un dispari è dispari. Posto $p=2k$, si ottiene $4k^2=6q^2$, cioè $2k^2=3q^2$. Allora $3q^2$ è pari; poiché 3 è dispari, $q^2$ è pari, e quindi $q$ è pari. Ma $p$ e $q$ pari hanno il fattore comune 2, contro l'ipotesi. L'ipotesi iniziale è falsa.

**Enunciato.** Il numero $\sqrt2+\sqrt3$ è irrazionale.

**Dimostrazione.** Si suppone per assurdo che $r=\sqrt2+\sqrt3$ sia razionale. Elevando al quadrato, $r^2=2+2\sqrt6+3=5+2\sqrt6$, da cui
$$\sqrt6=\frac{r^2-5}{2}.$$
A destra compaiono soltanto somme, prodotti e quozienti di numeri razionali, quindi $\sqrt6$ sarebbe razionale, contro il lemma.

La prova contiene una lezione di metodo: per studiare una somma di radici conviene eliminarne una parte elevando al quadrato, la stessa mossa che risolve le equazioni irrazionali. Qui il quadrato è innocuo, perché la prova cerca una contraddizione e nessun valore da verificare; si costruisce una catena di conseguenze che porta a una contraddizione.

## Una storia lunga {#storia}

Nel dialogo Teeteto, Platone racconta che Teodoro di Cirene mostrava ai suoi allievi l'irrazionalità delle radici di 3, di 5 e degli altri interi che non sono quadrati, fino a 17, una alla volta, e che il giovane Teeteto cercò una regola generale. La regola è entrata negli Elementi come proposizione 9 del libro X: la radice quadrata di un intero è razionale soltanto quando l'intero è un quadrato perfetto. Con la scomposizione in fattori primi la prova è breve. Se $n$ non è un quadrato, nella sua scomposizione almeno un primo compare con esponente dispari; in $p^2=nq^2$ quel primo comparirebbe con esponente pari a sinistra e dispari a destra, e la scomposizione di un intero è unica.

Agata chiude il turno con una considerazione pratica: le cifre di $\sqrt2+\sqrt3\approx3{,}146$ nei suoi fogli sono approssimazioni, e per questo i calcoli del laboratorio conservano la forma esatta fino all'ultimo passaggio. Sulla bilancia del rover, intanto, dieci tonnellate di minerale pesano quanto {{w10|1}} tonnellate sulla Terra: la massa è la stessa, il peso dipende dalla gravità.

## Domande di controllo {#controllo}

::: esercizio La prova del quoziente [medio]
Scrivi la dimostrazione della proprietà $\sqrt a/\sqrt b=\sqrt{a/b}$ per $a\ge0$ e $b>0$, seguendo lo schema della prima prova. Perché serve $b>0$ e non basta $b\ge0$?
>>> soluzione
Il quoziente $\sqrt a/\sqrt b$ è positivo o nullo, perché è il rapporto fra un numero positivo o nullo e uno positivo. Il suo quadrato è $a/b$. Per l'unicità della radice principale coincide con $\sqrt{a/b}$. L'ipotesi $b>0$ serve perché con $b=0$ il denominatore si annulla e nessuno dei due membri ha significato.
:::

::: esercizio Il caso di uguaglianza [medio]
Un recinto rettangolare deve racchiudere $16\ \text{m}^2$. Usa la disuguaglianza fra le medie per trovare il perimetro minimo, e spiega perché la tabella dei casi provati da sola sarebbe insufficiente.
>>> soluzione
Il perimetro vale $2(x+16/x)\ge4\sqrt{16}=16$ m, con uguaglianza soltanto per $x=4$ m, cioè per il quadrato. Una tabella mostra i valori di alcuni rettangoli, ma lascia aperta la possibilità che un caso non provato faccia meglio; la disuguaglianza vale per tutti i rettangoli insieme.
:::

::: esercizio Un'altra somma [avanzato]
Dimostra che $\sqrt3-\sqrt2$ è irrazionale. Suggerimento: moltiplica per $\sqrt3+\sqrt2$.
>>> soluzione
Il prodotto $(\sqrt3-\sqrt2)(\sqrt3+\sqrt2)$ vale $3-2=1$, quindi $\sqrt3-\sqrt2=1/(\sqrt3+\sqrt2)$. Se fosse razionale, lo sarebbe anche il suo reciproco $\sqrt3+\sqrt2$, che per la terza prova è irrazionale. Una seconda strada è elevare al quadrato: $5-2\sqrt6$ sarebbe razionale, e con esso $\sqrt6$.
:::
