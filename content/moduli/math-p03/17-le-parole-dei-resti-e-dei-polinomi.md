---
id: m17
titolo: Le parole dei resti e dei polinomi
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dalle congruenze ai codici correttori, con la definizione di ciascun termine, un esempio tratto dai moduli e l'equivoco più frequente
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: congruenze e classi di resti; operazioni modulo n; algoritmo di Euclide; identità di Bézout ed equazioni diofantee lineari; inversi modulari e divisori dello zero; teorema di Eulero e piccolo teorema di Fermat; ordine di un elemento e gruppi; teorema cinese del resto; potenze per quadrati successivi; RSA: correttezza e limiti; numeri complessi e piano complesso; modulo, coniugato e divisione; forma polare e prodotto come rotazione; esponenziale complesso e formula di Eulero; radici n-esime e radici dell'unità; polinomi di Chebyshev; MCD di polinomi e campi finiti; interpolazione di Lagrange; condivisione di un segreto; codici correttori di Reed–Solomon
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi da «Numeri diversi che lasciano lo stesso resto» a «Perdite note, alterazioni e ipotesi della garanzia»
---
A fine percorso Dalila Giacomazzi aveva riempito un quaderno di termini, e accanto a ciascuno aveva scritto due esempi ottenuti per strade diverse, perché questa era la sua abitudine. Smeralda Ricciotti l'ha aiutata a trasformarlo in trenta voci per la scuola della colonia {{colonia}}. Per ogni termine la voce propone una definizione, un esempio tratto dai luoghi del percorso e, dove è utile, l'errore in cui si cade più spesso.

## Come sono ordinate le voci {#ordine}

Le voci seguono l'ordine del percorso. Il primo gruppo riguarda i resti e il massimo comun divisore, il secondo gli inversi e le potenze che ritornano, il terzo le chiavi e i controlli costruiti con i resti. Il quarto gruppo raccoglie le parole del piano complesso, il quinto quelle dei polinomi usati per proteggere e ricostruire informazioni. All'interno di ciascun gruppo le voci procedono dalle nozioni generali a quelle più specifiche.

## Resti e massimo comun divisore {#resti}

**Congruenza.** Due interi sono congruenti modulo $n$ quando $n$ divide la loro differenza, cioè quando lasciano lo stesso resto diviso per $n$. La fine del turno di notte, $23+5=28\equiv4 \pmod{24}$, è una congruenza; la scrittura afferma un'uguaglianza fra resti, e 28 e 4 restano interi diversi.

**Classe di resti.** L'insieme di tutti gli interi congruenti a un intero dato modulo $n$. La classe di 3 modulo 7 contiene 3, 10, 38 e anche $-4$. Le classi modulo $n$ sono $n$, e ciascuna contiene infiniti interi.

**Anello.** Un insieme con una somma e un prodotto che hanno le proprietà abituali degli interi: associatività, commutatività, zero, opposti, unità e distributività. Le classi modulo $n$ formano un anello, indicato con $\mathbb Z/n\mathbb Z$, in cui però non sempre si può dividere.

**Algoritmo di Euclide.** Il procedimento che sostituisce la coppia $(a;b)$ con $(b;r)$, dove $r$ è il resto di $a$ diviso $b$, finché il resto si annulla; l'ultimo resto non nullo è il massimo comun divisore. Le piastrelle del modulo radio, 20 cm, uscirono da $260$ e $100$ in quattro divisioni.

**Identità di Bézout.** La scrittura del massimo comun divisore $g$ di $a$ e $b$ come $ua+vb$ con $u$ e $v$ interi, ottenuta risalendo l'algoritmo di Euclide. Da 160 e 7 si ricava $1=23\cdot7-160$. Uno dei due coefficienti è di solito negativo.

**Equazione diofantea lineare.** Un'equazione $ax+by=c$ di cui si cercano le soluzioni intere. Ne ha esattamente quando il massimo comun divisore di $a$ e $b$ divide $c$, e allora le soluzioni formano una successione di punti equidistanti su una retta. Il carico di 21 kg della Fodina Oraver ammetteva una sola soluzione con casse in numero positivo o nullo.

## Inversi e potenze {#potenze}

**Inverso modulare.** Una classe $[u]$ tale che $au\equiv1 \pmod n$. Esiste esattamente quando $a$ e $n$ sono primi fra loro, e si trova con Bézout. L'inverso di 7 modulo 160 è 23; l'equivoco frequente è scriverlo come la frazione $1/7$.

**Divisore dello zero.** Una classe diversa da zero che, moltiplicata per un'altra classe diversa da zero, dà zero, come $[2]\cdot[3]=[0]$ modulo 6. Con un divisore dello zero la cancellazione fallisce, come mostrava il contatore del registro dell'Excubitorium Toar.

**Campo.** Un anello in cui ogni elemento diverso da zero ha un inverso. Sono campi i razionali, i reali, i complessi, le classi modulo un primo e il campo di quattro elementi costruito con $x^2+x+1$. Nei campi si possono usare l'interpolazione e i determinanti.

**Funzione di Eulero.** Il numero $\varphi(n)$ delle classi invertibili modulo $n$. Vale $p-1$ per un primo e $(p-1)(q-1)$ per il prodotto di due primi distinti: $\varphi(187)=160$. Per un modulo RSA, conoscerla equivale a conoscere la fattorizzazione.

**Ordine.** Il più piccolo esponente positivo $r$ con $a^r\equiv1$. Divide ogni esponente di ritorno, e quindi $\varphi(n)$: modulo 10 l'ordine di 3 è 4, quello di 9 è 2. Il teorema di Eulero garantisce un esponente di ritorno comune, che può superare l'ordine.

**Teorema cinese del resto.** Se $r$ e $s$ sono primi fra loro, ogni coppia di resti modulo $r$ e modulo $s$ corrisponde a una sola classe modulo $rs$. Con i tamburi di 3 e 5 settori del vaglio, la coppia $(2,3)$ individuava la cassa 8. Con moduli che hanno un fattore comune alcune coppie mancano.

## Chiavi e controlli {#chiavi}

**Potenza per quadrati successivi.** Il calcolo di $a^k$ modulo $n$ che scrive $k$ in base 2, quadra ripetutamente e moltiplica le potenze scelte, riducendo dopo ogni passo. Per $42^7$ bastarono due quadrati e due prodotti, e il numero intero non fu mai scritto.

**Chiave pubblica.** In RSA, la coppia $(n;e)$ con cui chiunque può cifrare: per il laboratorio dell'Excubitorium Dumar era $(187;7)$. Pubblicarla è sicuro finché nessuno sa fattorizzare $n$.

**Esponente privato.** L'inverso $d$ dell'esponente pubblico modulo $(p-1)(q-1)$, con cui il destinatario decifra: $d=23$ nel laboratorio. Si cerca modulo $\varphi(n)$, e il messaggio si tratta modulo $n$; scambiare i due moduli è un errore frequente.

**Codifica reversibile.** La convenzione che trasforma i simboli in numeri minori del modulo, in modo che blocchi diversi diano numeri diversi. Blocchi di due cifre decimali stanno sotto 187; blocchi di due lettere su ventisei arrivano a 675 e si confondono dopo la riduzione.

**Cifratura deterministica.** Un metodo in cui lo stesso messaggio dà sempre lo stesso cifrato. Il RSA elementare lo è, e per questo i cifrati di «sì» e «no» si riconoscono senza decifrare. Gli schemi usati in pratica aggiungono una parte casuale.

**Cifra di controllo.** Un simbolo aggiunto a un codice per rivelare gli errori di trascrizione. Con pesi da 10 a 1 e modulo 11, come nelle etichette della Fodina Casol, rivela ogni cifra sbagliata e ogni scambio di due cifre; modulo 10 alcuni errori sfuggono.

## Il piano complesso {#complessi}

**Numero complesso.** Un'espressione $a+ib$ con $a$ e $b$ reali e $i^2=-1$, rappresentata dal punto $(a;b)$ del piano. Le stelle dell'archivio dell'Observatorium Mopa diventavano numeri complessi. Nel prodotto, il termine con $i^2$ cambia segno.

**Modulo.** La distanza $|z|=\sqrt{a^2+b^2}$ del punto dall'origine. Il modulo di un prodotto è il prodotto dei moduli, e questo offre un controllo rapido dei calcoli. Fra i complessi manca un ordine compatibile con le operazioni, e si confrontano i moduli.

**Coniugato.** Il numero $\bar z=a-ib$, riflesso di $z$ rispetto all'asse reale. Il prodotto $z\bar z=|z|^2$ permette di dividere: $1/(2+i)=(2-i)/5$. La riflessione inverte l'orientamento, e nessuna moltiplicazione la produce.

**Forma polare.** La scrittura $z=r(\cos\theta+i\sin\theta)$, con $r$ il modulo e $\theta$ l'angolo. Nel prodotto i moduli si moltiplicano e gli angoli si sommano: moltiplicare per $1+i$ ruota di 45° e dilata di $\sqrt2$, come la camera nuova rispetto all'archivio.

**Formula di Eulero.** L'uguaglianza $e^{i\theta}=\cos\theta+i\sin\theta$, coerente con la regola $e^{z+w}=e^ze^w$. Con $\theta=\pi$ dà $e^{i\pi}=-1$, mezzo giro. L'esponenziale complesso ripete i valori ogni $2\pi i$, e il logaritmo complesso ha infiniti valori.

**Radici dell'unità.** Le $n$ soluzioni di $z^n=1$, potenze di $\zeta=e^{2\pi i/n}$, ai vertici di un poligono regolare. La loro somma è zero per $n\ge2$. Le simmetrie di un reticolo cristallino sono soltanto quelle di ordine 1, 2, 3, 4 e 6.

## Polinomi e informazione {#polinomi}

**Polinomio irriducibile.** Un polinomio privo di fattori di grado positivo più basso. Ridurre modulo un polinomio irriducibile produce un campo, come $x^2+x+1$ con coefficienti modulo 2; ridurre modulo un polinomio che si fattorizza produce divisori dello zero.

**Interpolazione di Lagrange.** La costruzione dell'unico polinomio di grado al più $d$ che assume valori dati in $d+1$ ascisse distinte, come somma dei valori per polinomi che valgono 1 in un'ascissa e 0 nelle altre. Vale in ogni campo. Fuori dai punti dati il polinomio scelto è un'ipotesi.

**Polinomi di Chebyshev.** I polinomi $T_n$ con $T_n(\cos\theta)=\cos(n\theta)$, definiti da $T_{n+1}=2xT_n-T_{n-1}$. I loro zeri, coseni di angoli equidistanti, sono buoni nodi di interpolazione: sui banconi delle Domus vitreae Isto II ridussero l'errore di otto volte.

**Condivisione a soglia.** La divisione di un segreto in $n$ parti, valori di un polinomio casuale con termine noto uguale al segreto, in modo che $k$ parti lo ricostruiscano e $k-1$ non diano alcuna informazione. Il codice della Fodina Elto fu diviso fra sette custodi con soglia 4.

**Distanza di Hamming.** Il numero di posizioni in cui due parole della stessa lunghezza differiscono. Un codice con distanza minima $d$ fra parole valide corregge fino a $\lfloor(d-1)/2\rfloor$ errori in posizioni ignote, e recupera fino a $d-1$ simboli perduti in posizioni note.

**Codice di Reed–Solomon.** Un codice che trasmette i valori di un polinomio di grado minore di $k$ in $n$ ascisse di un campo finito, con distanza minima $n-k+1$. Il pacchetto della Bolis Ridu, con sette valori di un polinomio di grado 2, poteva correggere due errori. Oltre la soglia la correzione può scegliere la parola sbagliata.

## Per verificare le voci {#verifica}

::: esercizio Due voci a confronto [base]
Spiega con un esempio la differenza fra un divisore dello zero e una classe priva di inverso.
>>> soluzione
Modulo 6 la classe $[2]$ è priva di inverso ed è anche un divisore dello zero, perché $[2]\cdot[3]=[0]$. Modulo $n$ le due proprietà coincidono per le classi diverse da zero: una classe non nulla è priva di inverso esattamente quando ha un fattore comune con $n$, e allora moltiplicata per $n$ diviso quel fattore dà zero.
:::

::: esercizio Quale voce spiega [base]
Un ascoltatore riconosce la risposta dell'avamposto senza conoscere la chiave privata. Quali voci del glossario aiutano a capire perché accade?
>>> soluzione
«Cifratura deterministica», perché lo stesso messaggio dà sempre lo stesso cifrato, e «Chiave pubblica», perché chiunque può calcolare i cifrati dei pochi messaggi possibili e confrontarli.
:::
