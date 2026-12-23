---
id: m09
titolo: Dalla posta interrotta alla legge dei grandi numeri
sottotitolo: All'osservatorio della prima spedizione, la storia del calcolo delle probabilità: il problema della posta interrotta da Pacioli a Pascal e Fermat, i dadi del cavaliere di Méré, il trattato di Huygens, la legge dei grandi numeri di Jacob Bernoulli, la curva di de Moivre, il saggio di Bayes e le tavole di mortalità di Graunt
tipo: scoperta
livello: base
minuti: 30
luogo: sito:osservatorio
concetti: probabilità classica; binomio e triangolo di Tartaglia; frequenza relativa e legge dei grandi numeri; formula di Bayes; distribuzione binomiale; media, mediana e moda
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Modelli di probabilità», «Condizionamento e indipendenza», «Prove ripetute e modello binomiale» e «Probabilità teorica e frequenza osservata»; Luca Pacioli, Summa de arithmetica, geometria, proportioni et proportionalità, Venezia 1494; Girolamo Cardano, Liber de ludo aleae, nel primo volume delle Opera omnia, Lione 1663; lettere di Blaise Pascal e Pierre de Fermat del 1654, nelle Varia opera di Fermat, Tolosa 1679; Christiaan Huygens, De ratiociniis in ludo aleae, 1657; Jacob Bernoulli, Ars conjectandi, Basilea 1713; Thomas Bayes, An essay towards solving a problem in the doctrine of chances, Philosophical Transactions, volume 53, 1763; John Graunt, Natural and political observations made upon the bills of mortality, Londra 1662
c-dm1: 1-pow(5/6,4)
c-dm2: 1-pow(35/36,24)
---
## L'osservatorio crollato {#osservatorio}

L'Observatorium Paora fu costruito dalla prima spedizione, e venne lasciato quando la colonia {{colonia}} ebbe il proprio. Da qui si misurarono la durata dell'anno, {{year|0}} giorni terrestri, e la distanza dalla stella. La cupola è crollata e il telescopio è stato portato alla colonia; restano i pilastri e un tavolo di pietra. Leopoldo Cicognani, che alla sala radio tiene le statistiche delle comunicazioni, porta qui la classe di Annunziata Varchi per raccontare come è nato il calcolo delle probabilità. Sceglie l'osservatorio per una ragione precisa: gli astronomi furono fra i primi a chiedersi come combinare molte misure imperfette della stessa grandezza.

## Una partita interrotta {#posta}

Il problema più antico della storia è quello della posta interrotta. Due giocatori puntano la stessa somma su una serie di partite: vince la posta chi arriva per primo a un numero fissato di vittorie. Il gioco si interrompe prima della fine. Come va divisa la posta? Luca Pacioli discusse il problema nella Summa del 1494, e propose di dividere in proporzione alle partite già vinte. Cardano e Tartaglia criticarono la sua soluzione, senza arrivare a una regola convincente. Il difetto della proposta di Pacioli è che guarda al passato: una divisione equa deve tener conto di quello che manca a ciascuno per vincere.

Leopoldo propone un esempio. La serie si vince con tre vittorie; Selma ne ha due, Aldo una, e il gioco si ferma. La regola di Pacioli darebbe a Selma due terzi della posta. Per vincere, Aldo deve aggiudicarsi le due partite successive; Selma gliene lascia la possibilità con probabilità $\tfrac12\cdot\tfrac12=\tfrac14$. Selma ha dunque tre probabilità su quattro di vincere, e la divisione equa le assegna tre quarti della posta.

## Galileo e i tre dadi {#galileo}

Fra Cardano e Pascal si colloca un breve scritto di Galileo Galilei, Sopra le scoperte dei dadi, composto probabilmente intorno al 1620 e pubblicato soltanto nel Settecento. I giocatori avevano notato che, lanciando tre dadi, la somma 10 usciva un po' più spesso della somma 9, benché entrambe si ottengano con sei modi di scrivere il numero come somma di tre facce. Galileo mostrò che i modi vanno contati sulle terne ordinate: le terne equiprobabili sono 216, e la somma 10 ne raccoglie 27, la somma 9 soltanto 25. Una scomposizione come $3+3+3$ corrisponde a una sola terna, mentre $1+2+6$ ne produce sei. È lo stesso errore che Ippolito ha trovato nel registro dell'Excubitorium Ismar, dove le somme di due dadi venivano trattate come equiprobabili.

## Pascal e Fermat {#lettere}

Nel 1654 Antoine Gombaud, cavaliere di Méré, sottopose a Blaise Pascal alcune domande sul gioco, fra cui quella della posta interrotta. Pascal ne scrisse a Pierre de Fermat, e le lettere che i due si scambiarono fra luglio e ottobre di quell'anno sono considerate l'atto di nascita del calcolo delle probabilità. Fermat immaginava di giocare comunque tutte le partite che potrebbero ancora servire, anche quando la serie si chiude prima: nell'esempio di Leopoldo sono due, con quattro esiti equiprobabili, e Selma vince in tre. Pascal ragionava all'indietro, partendo dalle situazioni vicine alla fine e assegnando a ogni situazione il valore medio delle due che possono seguirla; per i casi generali usò il triangolo aritmetico che in molti paesi porta il suo nome e in Italia quello di Tartaglia.

Al cavaliere si attribuisce anche un problema di dadi. Scommettere di ottenere almeno un sei in quattro lanci di un dado era vantaggioso; scommettere di ottenere almeno un doppio sei in ventiquattro lanci di due dadi gli sembrava equivalente, e invece perdeva. Il calcolo passa dal complemento: la prima probabilità è $1-(5/6)^4\approx{{dm1|3}}$, la seconda $1-(35/36)^{24}\approx{{dm2|3}}$. La differenza è piccola, e richiede molte partite per emergere dall'esperienza.

## Huygens, Bernoulli e de Moivre {#trattati}

Christiaan Huygens, che a Parigi aveva sentito parlare delle lettere senza poterle leggere, pubblicò nel 1657 il De ratiociniis in ludo aleae, il primo trattato stampato sull'argomento: vi introduceva il valore atteso di un gioco come misura della sua equità. Il trattato di Cardano, scritto nel secolo precedente, uscì soltanto nel 1663, molto dopo la morte dell'autore, ed ebbe scarsa influenza.

Jacob Bernoulli lavorò per vent'anni all'Ars conjectandi, pubblicata a Basilea nel 1713, otto anni dopo la sua morte. Il libro contiene la prima dimostrazione della legge dei grandi numeri: ripetendo molte volte una prova con probabilità fissata, la frequenza relativa del successo si avvicina alla probabilità, nel senso che la probabilità di uno scarto maggiore di una soglia scelta diventa piccola quanto si vuole. Bernoulli vedeva in questo risultato il ponte fra le probabilità calcolate sui giochi e quelle ricavate dall'osservazione, dove i casi equiprobabili mancano.

Abraham de Moivre, nel 1733, studiò la distribuzione binomiale per un numero grande di prove e mostrò che le sue probabilità si dispongono lungo una curva a campana, la stessa che oggi si chiama normale o gaussiana. Il risultato dava un modo pratico di stimare quanto la frequenza osservata può discostarsi da quella attesa.

## Bayes e le cause {#bayes}

Thomas Bayes, pastore presbiteriano morto nel 1761, lasciò fra le sue carte un saggio che l'amico Richard Price lesse alla Royal Society nel dicembre 1763 e fece stampare nelle Philosophical Transactions. Il saggio affrontava la domanda inversa: osservati alcuni successi e alcuni insuccessi, che cosa si può dire della probabilità sconosciuta che li ha prodotti? Da quella domanda viene la formula che oggi porta il suo nome, e che Pierre-Simon Laplace sviluppò in modo indipendente e sistematico nei decenni successivi, fino alla Théorie analytique des probabilités del 1812.

## Contare i morti di Londra {#graunt}

Mentre Pascal e Fermat discutevano di giochi, la statistica nasceva da un'altra parte. John Graunt, commerciante londinese, studiò i bollettini settimanali dei morti della città e pubblicò nel 1662 le Natural and political observations: vi contava le cause di morte, notava che nascevano più maschi che femmine, stimava la popolazione di Londra e costruiva una prima tavola della sopravvivenza alle diverse età. Le probabilità dei giochi e le frequenze dei registri si incontrarono nel secolo successivo, quando le compagnie di assicurazione e gli astronomi ebbero bisogno di entrambe: Adrien-Marie Legendre nel 1805 e Carl Friedrich Gauss nel 1809 pubblicarono il metodo dei minimi quadrati, che combina molte osservazioni imperfette di un pianeta in una stima sola.

## Che cosa resta {#bilancio}

La probabilità nacque da domande di equità: come dividere una posta, quale scommessa conviene. La risposta di Pascal e Fermat guardava ai casi futuri ancora possibili, contati con il triangolo aritmetico. Huygens diede al valore atteso la sua forma, Bernoulli dimostrò che la frequenza si avvicina alla probabilità, de Moivre misurò di quanto può scostarsene, Bayes rovesciò la domanda e risalì dagli effetti osservati alle cause. Graunt mostrò che anche i registri di una città seguono regolarità. Leopoldo conclude ricordando che i registri della sala radio di {{colonia}} discendono direttamente dai bollettini di Graunt.

## Domande di controllo {#controllo}

::: esercizio Una posta più lontana dalla fine [base]
La serie si vince con quattro vittorie; Selma ne ha tre, Aldo due. Come va divisa la posta?
>>> soluzione
Aldo deve vincere due partite di fila: probabilità $1/4$. A Selma spettano tre quarti della posta, ad Aldo un quarto.
:::

::: esercizio I dadi del cavaliere [base]
Qual è la probabilità di ottenere almeno un sei in tre lanci di un dado? La scommessa conviene?
>>> soluzione
$1-(5/6)^3=1-125/216=91/216\approx0{,}421$. La probabilità è minore di un mezzo, e la scommessa alla pari è svantaggiosa.
:::

::: esercizio Il metodo di Fermat [base]
Con la serie a tre vittorie, Selma ne ha una e Aldo nessuna. Usando il metodo di Fermat, quante partite immaginare e quale divisione si ottiene?
>>> soluzione
A Selma mancano due vittorie, ad Aldo tre: in al più quattro partite la serie si chiude. I $2^4=16$ esiti sono equiprobabili; Aldo vince se ottiene almeno tre vittorie su quattro, in $\binom43+\binom44=5$ casi. A Selma spettano $11/16$ della posta, ad Aldo $5/16$.
:::
