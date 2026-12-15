---
id: m07
titolo: L'ultimo entrato esce per primo?
sottotitolo: Una configurazione sbagliata dello ione ferro, scritta all'avamposto di {{colonia}}, smentita da una bilancia magnetica, e la regola giusta per gli ioni dei metalli di transizione
tipo: errore
livello: base
minuti: 30
luogo: sito:avamposto
concetti: configurazioni degli ioni; principio di Aufbau e regola di Madelung; paramagnetismo e diamagnetismo; configurazioni elettroniche degli atomi
fonti: N. N. Greenwood, A. Earnshaw, Chemistry of the Elements, 2ª edizione, Butterworth-Heinemann, 1997, capitolo 19; E. R. Scerri, The trouble with the aufbau principle, Education in Chemistry 50 (2013) 24-26; W. H. E. Schwarz, The full story of the electron configurations of the transition elements, Journal of Chemical Education 87 (2010) 444-448; Libro della galassia, capitolo «Periodicità e carica efficace», sezioni «La configurazione degli ioni» e «Proprietà magnetiche»
---
## L'errore {#errore}

All'avamposto settentrionale di {{colonia}} Niamh Gallagher segue un tirocinante che studia la corrosione degli acciai esposti all'aria di {{pianeta}}. Nella relazione il tirocinante descrive gli ioni del ferro che si formano sulla superficie del metallo e ne scrive le configurazioni con un ragionamento che sembra impeccabile. Il ferro neutro è $[\mathrm{Ar}]\,3d^6\,4s^2$; nell'ordine di riempimento il $4s$ viene prima e il $3d$ dopo; quindi, togliendo elettroni, si tolgono per primi gli ultimi entrati, quelli $3d$. Ne risultano $\mathrm{Fe^{2+}} = [\mathrm{Ar}]\,3d^4\,4s^2$ e $\mathrm{Fe^{3+}} = [\mathrm{Ar}]\,3d^3\,4s^2$.

Le due configurazioni sono sbagliate. Quelle corrette sono $[\mathrm{Ar}]\,3d^6$ e $[\mathrm{Ar}]\,3d^5$: il ferro perde prima i due elettroni $4s$, e soltanto il terzo viene da un orbitale $3d$.

## Perché sembra giusto {#perche-sembra}

L'errore nasce dall'idea che l'ordine di riempimento sia una sequenza fissa di gradini, valida per tutte le specie, e che uno ione si ottenga ripercorrendo i gradini all'indietro. L'immagine è suggerita dal modo in cui si insegna il principio di costruzione: si aggiungono elettroni uno alla volta, in un ordine stabilito, e sembra naturale toglierli nell'ordine inverso. Per gli elementi dei gruppi principali la regola dell'ordine inverso funziona: il sodio perde l'elettrone $3s$, il cloro ne acquista uno nel $3p$. Fallisce proprio dove l'ordine di riempimento contiene un salto, cioè per i metalli di transizione.

## Che cosa succede davvero {#davvero}

L'ordine di Madelung descrive gli atomi neutri, e le energie degli orbitali dipendono dalla carica e dal numero di elettroni della specie. Nell'atomo di ferro neutro gli orbitali $3d$ e $4s$ hanno energie vicinissime, e il riempimento finale nasce da un equilibrio delicato. Quando si toglie un elettrone, la carica efficace aumenta per tutti gli elettroni rimasti, ma molto di più per quelli $3d$, che stanno più vicini al nucleo nella regione dove la carica conta di più; l'orbitale $4s$, molto più esteso, risente meno del cambiamento. Già negli ioni con carica $+1$ e $+2$ i livelli $3d$ scendono nettamente sotto il $4s$, e gli elettroni che si possono togliere con meno energia sono quelli $4s$. La regola pratica è semplice: per gli ioni dei metalli di transizione si tolgono prima gli elettroni del guscio con $n$ più alto.

## La prova della bilancia {#prova}

Niamh propone al tirocinante di verificare con uno strumento della stanza accanto, una bilancia magnetica. Una specie con elettroni spaiati è attratta da un campo magnetico, e il suo momento magnetico dipende dal numero $n$ di elettroni spaiati secondo la formula di solo spin, $\mu = \sqrt{n(n+2)}\,\mu_\mathrm{B}$. Il tirocinante misura i momenti di alcuni sali e confronta le due ipotesi.

| Ione | Configurazione corretta | Elettroni spaiati | Configurazione sbagliata | Elettroni spaiati | Momento misurato ($\mu_\mathrm{B}$) |
|---|---|---|---|---|---|
| $\mathrm{Fe^{3+}}$ | $3d^5$ | 5 | $3d^3\,4s^2$ | 3 | circa 5,9 |
| $\mathrm{Mn^{2+}}$ | $3d^5$ | 5 | $3d^3\,4s^2$ | 3 | circa 5,9 |
| $\mathrm{Cu^{2+}}$ | $3d^9$ | 1 | $3d^7\,4s^2$ | 3 | circa 1,9 |
| $\mathrm{Zn^{2+}}$ | $3d^{10}$ | 0 | $3d^8\,4s^2$ | 2 | nullo |

Con cinque elettroni spaiati la formula prevede 5,92 magnetoni di Bohr, con tre 3,87, con uno 1,73. Le misure sono nette: gli ioni ferro trivalente e manganese bivalente hanno cinque elettroni spaiati, lo ione rame bivalente uno, lo ione zinco nessuno, e i sali di zinco sono diamagnetici, debolmente respinti dal campo. Per lo ione ferro bivalente la prova non discrimina, perché $3d^6$ e $3d^4\,4s^2$ hanno entrambi quattro elettroni spaiati: un caso fortunato che aveva reso l'errore invisibile nella prima parte della relazione.

## Altre conferme {#conferme}

La configurazione $3d^{10}$ dello ione zinco spiega anche perché i suoi sali sono incolori: con il sottolivello $d$ completo, mancano i salti fra orbitali $d$ che assorbirebbero la luce visibile. Gli ioni rame bivalente, $3d^9$, colorano invece di azzurro le soluzioni. Gli spettri fotoelettronici degli ioni gassosi mostrano direttamente quali orbitali sono occupati. Tutte le prove convergono sulla stessa regola.

## Errori della stessa famiglia {#famiglia}

Lo stesso equivoco, trattare l'ordine di riempimento come una legge universale, produce altri errori. C'è chi scrive il cromo come $[\mathrm{Ar}]\,3d^4\,4s^2$ e il rame come $[\mathrm{Ar}]\,3d^9\,4s^2$, ignorando le eccezioni misurate. C'è chi scrive lo ione rame monovalente come $[\mathrm{Ar}]\,3d^9\,4s^1$, togliendo l'elettrone dal $3d$, invece di $[\mathrm{Ar}]\,3d^{10}$. C'è infine chi pensa che, se il $4s$ si riempie prima, debba anche avere sempre energia più bassa del $3d$: è vero soltanto per il potassio e il calcio, prima che il sottolivello $3d$ cominci a riempirsi. In tutti i casi il rimedio è lo stesso: una configurazione è un fatto sperimentale, e la regola di Madelung è un riassunto comodo, valido per gli atomi neutri e con eccezioni note.

## Una conferma dagli spettri {#spettri}

Le energie di ionizzazione misurate raccontano la stessa storia. Per lo ione $\mathrm{Fe^+}$ gassoso lo stato fondamentale è $[\mathrm{Ar}]\,3d^6\,4s^1$: il primo elettrone che il ferro perde è già un elettrone $4s$. Per lo ione $\mathrm{Fe^{2+}}$ è $[\mathrm{Ar}]\,3d^6$, senza alcun elettrone $4s$. Gli spettroscopisti ricavano queste configurazioni dalle righe degli ioni, osservate nelle scariche elettriche e negli spettri delle stelle, senza ricorrere ad alcuna regola. Il registro della stazione conserva una tabella di questi valori, che il tirocinante avrebbe potuto consultare.

## Come accorgersene {#controllo}

Il tirocinante avrebbe potuto accorgersi dell'errore senza bilancia, con un controllo di coerenza. Una configurazione come $3d^3\,4s^2$ per lo ione ferro trivalente lascerebbe due elettroni nell'orbitale più esterno e più debolmente legato, mentre ne mancano tre in orbitali più interni: lo ione avrebbe ceduto elettroni più legati conservando quelli meno legati, il contrario di ciò che una ionizzazione fa. Un secondo controllo viene dalla tavola. Lo ione $\mathrm{Fe^{3+}}$ e lo ione $\mathrm{Mn^{2+}}$ hanno lo stesso numero di elettroni, ventitré, e chimiche simili in molti aspetti, come il colore pallido dei loro sali e il forte paramagnetismo; con la regola corretta hanno anche la stessa configurazione, $[\mathrm{Ar}]\,3d^5$. Quando due specie isoelettroniche del blocco $d$ ricevono configurazioni diverse, conviene ricontrollare.

## Domande {#esercizi}

::: esercizio Il cobalto [base]
Il cobalto è $[\mathrm{Ar}]\,3d^7\,4s^2$. Scrivi le configurazioni di $\mathrm{Co^{2+}}$ e $\mathrm{Co^{3+}}$ e conta gli elettroni spaiati, supponendo che si dispongano secondo la regola di Hund.
>>> soluzione
$\mathrm{Co^{2+}}$: $[\mathrm{Ar}]\,3d^7$, tre elettroni spaiati. $\mathrm{Co^{3+}}$: $[\mathrm{Ar}]\,3d^6$, quattro elettroni spaiati.
:::

::: esercizio Un sale sconosciuto [medio]
Un sale di un metallo della prima serie di transizione, con lo ione di carica $+2$, ha un momento magnetico di circa 3,9 magnetoni di Bohr. Quanti elettroni spaiati ha lo ione? Proponi due ioni compatibili.
>>> soluzione
Tre elettroni spaiati, perché $\sqrt{3 \times 5} \approx 3{,}87$. Sono compatibili $\mathrm{V^{2+}}$, $3d^3$, e $\mathrm{Co^{2+}}$, $3d^7$.
:::

::: esercizio Il rame monovalente [medio]
Il rame è $[\mathrm{Ar}]\,3d^{10}\,4s^1$. Scrivi la configurazione dello ione $\mathrm{Cu^+}$ e prevedi se i suoi composti sono paramagnetici e se le sue soluzioni sono colorate.
>>> soluzione
$\mathrm{Cu^+}$ perde l'elettrone $4s$ ed è $[\mathrm{Ar}]\,3d^{10}$: tutti gli elettroni sono appaiati, i composti sono diamagnetici e, come quelli dello zinco, in genere incolori.
:::
