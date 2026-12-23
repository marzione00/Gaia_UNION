---
id: m04
titolo: Il rapporto fra carica e massa nel vuoto di {{pianeta}}
sottotitolo: Una misura del rapporto e/m dell'elettrone con un cannone elettronico e due bobine, all'aperto, senza tubo di vetro
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: scoperta dell'elettrone; protoni, neutroni ed elettroni; spettrometria di massa; ioni
fonti: J. J. Thomson, Cathode rays, Philosophical Magazine 44 (1897) 293-316; E. Tiesinga e altri, CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010; D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, 12ª edizione, Wiley, 2021, capitolo sul campo magnetico; Libro della galassia, capitolo «Atomi, isotopi e massa media», paragrafo «L'elettrone»
c-v: 150
c-k: (4/5)^(3/2)*4*pi*1e-7*130/0.15
c-b1: k*1.0
c-b2: k*1.5
c-b3: k*2.0
c-q1: 2*v/(b1^2*0.054^2)/1e11
c-q2: 2*v/(b2^2*0.035^2)/1e11
c-q3: 2*v/(b3^2*0.027^2)/1e11
c-b1m: b1*1000
c-b2m: b2*1000
c-b3m: b3*1000
c-qm: (q1+q2+q3)/3
c-dev: (qm/1.75882-1)*100
c-vel: sqrt(2*v*1.75882e11)/1e6
c-mi: 1.75882e11*9.109e-31/1.6726e-27
---
## Un laboratorio senza pareti {#idea}

Sulla Terra, per far viaggiare un fascio di elettroni per qualche centimetro, bisogna chiuderlo in un tubo di vetro da cui si è tolta quasi tutta l'aria: le molecole dell'aria fermerebbero gli elettroni dopo una frazione di millimetro. Su {{pianeta}} il vuoto c'è già. All'esterno della cupola, nel piazzale dell'avamposto, la pressione è così bassa che un elettrone percorre chilometri senza incontrare una molecola. Lucía Ferraro, che conosce bene i rivelatori di particelle, propone agli studenti di {{colonia}} di sfruttare questo vantaggio per ripetere una delle misure che hanno fondato la fisica dell'atomo: quella del rapporto fra la carica e la massa dell'elettrone, che Joseph John Thomson pubblicò nel 1897.

L'apparato è montato su un treppiede, all'ombra di un pannello che lo ripara dalla luce diretta della stella. Comprende un cannone elettronico, cioè un filamento riscaldato che emette elettroni e un anodo forato che li accelera con una tensione $V$; due bobine circolari coassiali, dette di Helmholtz, che producono nella zona centrale un campo magnetico quasi uniforme; e una serie di sottili bacchette rivestite di materiale fluorescente, disposte a distanze note dal cannone, che si illuminano nel punto in cui il fascio le colpisce.

## La teoria della misura {#teoria}

Un elettrone accelerato dalla tensione $V$ acquista un'energia cinetica $eV$:

$$\tfrac{1}{2}m v^2 = eV .$$

Nel campo magnetico $B$, perpendicolare alla velocità, l'elettrone subisce la forza di Lorentz $evB$, sempre perpendicolare alla velocità, che lo costringe su una circonferenza di raggio $r$. La forza magnetica fornisce la forza centripeta:

$$evB = \frac{m v^2}{r} \quad\Rightarrow\quad v = \frac{e}{m}\, B r .$$

Sostituendo questa velocità nell'equazione dell'energia ed eliminando $v$ si ottiene

$$\frac{e}{m} = \frac{2V}{B^2 r^2} .$$

La misura richiede quindi tre grandezze: la tensione di accelerazione, il campo magnetico e il raggio della traiettoria. Né la carica né la massa si misurano separatamente; si misura il loro rapporto. È la stessa situazione dello spettrometro di massa del laboratorio, dove il raggio della traiettoria di uno ione dipende dal rapporto fra la sua massa e la sua carica.

Il campo al centro di due bobine di Helmholtz di raggio $R$, ciascuna con $n$ spire percorse dalla corrente $I$, vale

$$B = \left(\frac{4}{5}\right)^{3/2} \frac{\mu_0\, n\, I}{R} .$$

Con bobine di 15 centimetri di raggio e 130 spire, il campo vale circa {{k|7}} tesla per ogni ampere di corrente.

## Come si misura il raggio {#raggio}

Il fascio è invisibile: nel vuoto gli elettroni non urtano molecole che possano emettere luce lungo il percorso, come accade nei tubi a gas rarefatto dei laboratori terrestri. Per questo il raggio si misura dal punto d'arrivo. Le bacchette fluorescenti sono piantate in fila lungo una retta che passa per la bocca del cannone ed è perpendicolare alla direzione iniziale del fascio. La traiettoria è una circonferenza tangente alla direzione iniziale nella bocca del cannone, quindi il suo centro sta su quella retta, e il fascio la attraversa di nuovo dalla parte opposta del diametro. La bacchetta che si illumina si trova perciò a una distanza dal cannone uguale al doppio del raggio.

Prima di registrare le misure, gli studenti controllano che il fascio parta perpendicolare alla fila di bacchette, ruotando il cannone finché, a corrente nulla nelle bobine, il fascio prosegue diritto senza colpirne nessuna. Poi aumentano la corrente a passi e annotano, per ogni valore, la bacchetta illuminata e quella vicina più debolmente illuminata, per stimare l'incertezza. Le bacchette distano un millimetro l'una dall'altra, e la posizione del fascio si stima entro circa due millimetri sul diametro, cioè circa un millimetro sul raggio.

## Le misure {#misure}

Con una tensione di {{v|0}} volt, gli studenti hanno regolato la corrente nelle bobine su tre valori e hanno individuato, per ciascuno, la bacchetta illuminata dal fascio, ricavando il raggio della traiettoria con un'incertezza di circa un millimetro.

| Corrente (A) | Campo (mT) | Raggio (cm) | e/m (10¹¹ C/kg) |
|---:|---:|---:|---:|
| 1,0 | {{b1m|3}} | 5,4 | {{q1|3}} |
| 1,5 | {{b2m|3}} | 3,5 | {{q2|3}} |
| 2,0 | {{b3m|3}} | 2,7 | {{q3|3}} |

Nel calcolo i campi vanno convertiti in tesla e i raggi in metri. La media dei tre valori è {{qm|3}} per $10^{11}$ coulomb per chilogrammo. Il valore raccomandato oggi è $1{,}75882\cdot10^{11}$: la media se ne discosta di circa il {{dev|1}}%.

## L'analisi degli errori {#errori}

I tre risultati differiscono fra loro di qualche per cento, e conviene chiedersi se la dispersione sia spiegata dall'incertezza sul raggio. Il raggio compare al quadrato nella formula, quindi un errore relativo di un millimetro su 2,7 centimetri, circa il 3,7%, diventa un errore di circa il 7,4% sul rapporto. La dispersione osservata è compatibile con questa stima. Il punto con il raggio più piccolo è il meno preciso; quello con il raggio più grande, il più affidabile.

Ci sono anche errori sistematici da considerare. Il primo è il campo magnetico del pianeta, che si somma a quello delle bobine: Lucía l'ha misurato con un magnetometro, ha trovato un valore di pochi microtesla e ha orientato le bobine in modo che il campo del pianeta fosse parallelo al fascio, dove non lo devia. Il secondo è la tensione: gli elettroni escono dal filamento con una piccola energia termica, e l'energia effettiva è leggermente superiore a $eV$. Il terzo è il vento della stella, un flusso di particelle cariche che potrebbe disturbare il fascio: per questo l'apparato lavora all'ombra e di notte, quando il pannello e il pianeta stesso lo schermano.

## Che cosa dice il risultato {#significato}

Con una velocità di circa {{vel|2}} milioni di metri al secondo, gli elettroni della misura viaggiano a circa un quarantesimo della velocità della luce, e la meccanica classica usata nella formula è un'ottima approssimazione. Il risultato dice qualcosa di sorprendente quando lo si confronta con il rapporto fra carica e massa di uno ione idrogeno, ricavato dall'elettrolisi: il rapporto dell'elettrone è circa 1836 volte maggiore. Se le due particelle hanno la stessa carica in valore assoluto, l'elettrone deve avere una massa circa 1836 volte minore.

È la conclusione a cui arrivò Thomson. Le particelle dei raggi catodici, qualunque fosse il gas del tubo o il metallo del catodo, avevano lo stesso rapporto fra carica e massa, molto più grande di quello di qualunque ione conosciuto. Thomson ne dedusse che si trattava di costituenti comuni a tutta la materia, molto più leggeri dell'atomo più leggero. La misura della carica dell'elettrone, fatta da Robert Millikan con le goccioline d'olio negli anni successivi, permise poi di ricavarne la massa.

## Domande di controllo {#controllo}

::: esercizio Raddoppiare la tensione [medio]
Se la tensione di accelerazione passa da 150 a 300 volt, a parità di campo magnetico, come cambia il raggio della traiettoria?
>>> soluzione
Dalla formula $r = \sqrt{2V/(e/m)}/B$ il raggio cresce come la radice della tensione: diventa $\sqrt 2 \approx 1{,}41$ volte più grande. Raddoppia invece l'energia cinetica.
:::

::: esercizio Un protone nello stesso campo [avanzato]
Un protone accelerato con la stessa tensione e immerso nello stesso campo percorrerebbe una traiettoria più grande o più piccola di quella dell'elettrone? Di quanto?
>>> soluzione
A parità di carica e di tensione, il raggio cresce come la radice della massa: il protone ha una massa circa 1836 volte maggiore, quindi il raggio è circa $\sqrt{1836} \approx 43$ volte quello dell'elettrone, oltre due metri nel campo più debole della tabella.
:::
