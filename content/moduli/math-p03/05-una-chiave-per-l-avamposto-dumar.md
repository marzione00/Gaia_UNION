---
id: m05
titolo: Una chiave per l'Excubitorium Dumar
sottotitolo: Laboratorio su RSA costruito a mano con numeri piccoli; la scelta dei due primi e degli esponenti con l'algoritmo di Euclide, la codifica dei simboli in blocchi, la cifratura con le potenze per quadrati successivi e la decifratura controllata per due strade, direttamente e attraverso due resti
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: RSA: correttezza e limiti; potenze per quadrati successivi; identità di Bézout ed equazioni diofantee lineari; teorema cinese del resto; operazioni modulo n
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Il prodotto di due primi come sistema di coordinate», «Potenze grandi attraverso pochi quadrati», «Una coppia di esponenti per cifrare e decifrare», «Dalle lettere agli interi: una convenzione da conservare» e «Decifrare attraverso i due resti»; l'avamposto e i suoi messaggi sono di fantasia
---
## Un ponte radio da proteggere {#ponte}

L'Excubitorium Dumar sorge a due chilometri dalla colonia {{colonia}}. Quattro ricercatori vi studiano come le rocce si frantumano sotto il gelo e sotto le forti escursioni di temperatura fra il giorno e la notte, e i loro dati raggiungono la colonia attraverso l'antenna dell'avamposto e un ponte radio. Chiunque possieda un ricevitore potrebbe ascoltare le trasmissioni. Remigio Castagnoli, che cura il ponte radio, vuole mostrare alla classe di Smeralda Ricciotti come funziona un metodo di cifratura a chiave pubblica, RSA, costruendone uno a mano. Avverte subito che i numeri del laboratorio sono così piccoli che chiunque romperebbe la chiave in pochi secondi: servono a seguire ogni passaggio, e i numeri veri hanno centinaia di cifre.

Il materiale è semplice: carta, matita e una tabella dei quadrati preparata in anticipo. Dalila Giacomazzi riceve un compito in più: ogni risultato deve essere controllato per due strade diverse.

## Prima fase: la chiave {#chiave}

Remigio sceglie due primi distinti, $p=11$ e $q=17$, e calcola il loro prodotto $n=187$. Le classi modulo 187 che hanno un inverso sono quelle prime con 187, cioè quelle che non sono divisibili né per 11 né per 17. Fra i numeri da 0 a 186 ci sono 17 multipli di 11 e 11 multipli di 17, con lo zero contato in entrambi i gruppi, e quindi
$$\varphi(187)=187-17-11+1=(11-1)(17-1)=160.$$
Poi sceglie un esponente $e$ primo con 160: $e=7$ va bene, perché $\gcd(7,160)=1$. Con l'algoritmo di Euclide la classe trova l'esponente inverso: da $160=22\cdot7+6$ e $7=6+1$, risalendo, $1=23\cdot7-160$. Quindi $d=23$, e infatti $7\cdot23=161=1+160$. La coppia $(187;7)$ è la chiave pubblica, che Remigio scrive alla lavagna; l'esponente $d=23$ e i due primi restano al destinatario, cioè alla colonia.

Dalila nota che i moduli sono due e hanno ruoli diversi. I messaggi si trattano modulo 187; l'inverso fra gli esponenti si cerca modulo 160, il numero che governa il ritorno delle potenze. Scambiarli darebbe un metodo che in generale perde il messaggio.

## Seconda fase: dai simboli ai numeri {#codifica}

Prima di cifrare, un testo deve diventare un numero secondo una convenzione condivisa. Remigio usa un alfabeto di dieci simboli, indicati dalle cifre da 0 a 9, e forma blocchi di due simboli: la coppia $(a;b)$ diventa $m=10a+b$, un numero fra 0 e 99, sempre minore di 187. Per tornare indietro si divide per 10: il quoziente è il primo simbolo, il resto il secondo. Il numero 7 va letto come la coppia $(0;7)$, perché la lunghezza dei blocchi è fissata a due.

Dalila propone di usare le ventisei lettere dell'alfabeto, con $m=26a+b$. Remigio le fa calcolare il blocco più grande: $26^2-1=675$, oltre 186. Ridurre modulo 187 confonderebbe blocchi diversi, per esempio 0 e 187, e nessuna decifratura potrebbe distinguerli di nuovo. Servirebbe un modulo più grande o blocchi più corti. Il primo messaggio della classe è il blocco 42.

## Terza fase: cifrare per quadrati {#cifrare}

Cifrare significa calcolare il resto di $42^7$ modulo 187. Moltiplicare 42 per sé stesso sette volte è possibile, ma con gli esponenti veri, lunghi centinaia di cifre, servirebbe un tempo enorme. Remigio mostra la strada dei quadrati successivi. Si scrive l'esponente in base 2, $7=4+2+1$, e si calcolano le potenze $42^2$ e $42^4$ quadrando e riducendo dopo ogni passo:
$$42^2=1764\equiv81,\qquad 42^4\equiv81^2=6561\equiv16 \pmod{187}.$$
Poi si moltiplicano le potenze scelte, riducendo ancora: $16\cdot81=1296\equiv174$ e $174\cdot42=7308\equiv15$. Il messaggio cifrato è 15, e il numero $42^7$, lungo dodici cifre, è rimasto sempre fuori dal foglio. Con un esponente di $t$ cifre binarie servono al più $t-1$ quadrati e $t-1$ altri prodotti.

## Quarta fase: decifrare in due modi {#decifrare}

Il destinatario calcola $15^{23}$ modulo 187. Con $23=16+4+2+1$ la classe costruisce la catena dei quadrati: 15, 38, 135, 86 e 103, per gli esponenti 1, 2, 4, 8 e 16. Si moltiplicano quelli scelti, saltando l'esponente 8: $15\cdot38=570\equiv9$, poi $9\cdot135=1215\equiv93$, poi $93\cdot103=9579\equiv42$. Il messaggio è tornato.

Dalila esegue la seconda strada, che lavora con due resti più piccoli. Modulo 11 la base 15 diventa 4, e l'esponente si può ridurre modulo 10 grazie al piccolo teorema di Fermat: $4^{23}\equiv4^3=64\equiv9$. Modulo 17 la base diventa $-2$, e l'esponente si riduce modulo 16: $(-2)^7=-128\equiv8$. Il messaggio ha quindi resti 9 e 8. Per ricomporlo servono due numeri che fanno da selettori: 34 vale 1 modulo 11 e 0 modulo 17, mentre 154 vale 0 modulo 11 e 1 modulo 17. Allora
$$34\cdot9+154\cdot8=1538\equiv42 \pmod{187}.$$
Le due strade coincidono. Remigio spiega che con moduli grandi la seconda è molto più rapida, perché lavora con numeri di metà lunghezza, e che il confronto fra le due è un controllo prezioso: una discordanza segnalerebbe un errore di calcolo o una chiave costruita male.

## Quinta fase: la risposta dell'avamposto {#risposta}

Dalila chiede come risponderebbe l'avamposto alla colonia. Remigio spiega che servono due chiavi: chi vuole ricevere messaggi cifrati costruisce la propria e ne pubblica la parte pubblica. La classe prepara la chiave dell'avamposto con $p=7$ e $q=13$: $n=91$, $\varphi(91)=6\cdot12=72$, $e=5$, che è primo con 72, e $d=29$, perché $5\cdot29=145=2\cdot72+1$. La colonia cifra il blocco 10 per l'avamposto: $10^2=100\equiv9$, $10^4\equiv81$, e $10^5\equiv81\cdot10=810\equiv82 \pmod{91}$. Dalila decifra con l'esponente 29 e la catena dei quadrati, e ritrova 10. Ognuna delle due parti custodisce soltanto il proprio esponente privato, e nessuno dei due deve mai essere trasmesso.

## Un messaggio che resta uguale {#fisso}

Per curiosità la classe cifra il blocco 186, che vale $-1$ modulo 187. Poiché l'esponente è dispari, $(-1)^7=-1$, e il cifrato è ancora 186. Anche 0 e 1 restano sempre immobili. La cifratura scambia fra loro le classi senza confonderne due, perché la decifratura le riporta tutte indietro, ma alcune classi restano ferme. Dalila conclude che una trasformazione che si può invertire non nasconde per forza ogni messaggio, e Remigio annuncia che la protezione richiede ben altro, come si vedrà analizzando i limiti del metodo.

## Che cosa resta {#bilancio}

Una chiave RSA nasce da due primi distinti $p$ e $q$: il modulo è $n=pq$, l'esponente pubblico $e$ è primo con $(p-1)(q-1)$, e quello privato $d$ è il suo inverso modulo $(p-1)(q-1)$, trovato con l'algoritmo di Euclide. Cifrare e decifrare sono potenze modulo $n$, calcolate per quadrati successivi riducendo dopo ogni passo. La decifratura si può eseguire anche attraverso i resti modulo $p$ e modulo $q$, e il confronto fra le due strade controlla il calcolo. Prima di tutto serve una codifica reversibile dei simboli in numeri minori di $n$.

## Domande di controllo {#controllo}

::: esercizio Un altro esponente [base]
Con $n=187$ e $\varphi(n)=160$, l'esponente $e=3$ è ammesso? Verifica che il suo inverso modulo 160 è 107.
>>> soluzione
$\gcd(3,160)=1$, quindi è ammesso. $3\cdot107=321=2\cdot160+1$, dunque $3\cdot107\equiv1 \pmod{160}$.
:::

::: esercizio Il blocco 2 [medio]
Cifra il blocco 2 con la chiave $(187;7)$ e spiega perché il risultato si ottiene senza riduzioni.
>>> soluzione
$2^7=128$, già minore di 187: il cifrato è 128. La decifratura $128^{23}$ modulo 187 restituisce 2, come si verifica con la catena dei quadrati.
:::

::: esercizio Un esponente vietato [medio]
Perché $e=10$ è inutilizzabile con $n=187$? Trova due blocchi con lo stesso cifrato.
>>> soluzione
$\gcd(10,160)=10$, quindi manca un inverso modulo 160. Inoltre $1^{10}=1$ e $(-1)^{10}=1$: i blocchi 1 e 186 hanno lo stesso cifrato, e nessuna decifratura potrebbe distinguerli.
:::
