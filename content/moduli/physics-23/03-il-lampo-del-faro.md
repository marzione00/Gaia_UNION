---
id: m03
titolo: Il lampo del faro
sottotitolo: Capitolo di campo al faro in rovina sulla cresta delle dune, dove il circuito che faceva lampeggiare la lanterna viene rimesso in funzione come segnale per le piattaforme d'atterraggio, sul condensatore che si carica attraverso una resistenza, sulla bobina che si oppone alle variazioni di corrente, sulla conservazione locale della carica e sul circuito RLC con la sua impedenza e la sua risonanza
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:faro
concetti: transitori RC; transitori RL; circuito RLC, impedenza e risonanza; equazione di continuità; corrente elettrica e densità di corrente; leggi di Kirchhoff
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafo «Corrente e conservazione locale della carica», con le sezioni sui transitori RC e RL e sul circuito RLC serie
---
## La lanterna sulle dune {#lanterna}

Il faro Topa fu costruito dalla prima spedizione su una cresta di dune, per guidare i rover che tornavano al campo nelle notti senza lune. Da anni è spento. Aigerim Nurlanova vuole rimetterlo in funzione come segnale per le navette di {{colonia}} che scendono sulle piattaforme d'atterraggio, e porta con sé Pietro Sartori per studiare il circuito della lanterna. È un circuito semplice, e per questo istruttivo: un alimentatore a 400 V, un resistore da 100 kΩ, un condensatore da 22 µF e una lampada a scarica nel gas, che resta spenta finché la tensione ai suoi capi non arriva a 300 V, poi si accende di colpo, scarica il condensatore in un lampo e si spegne di nuovo.

## Il condensatore che si carica {#carica}

Quando il circuito viene acceso il condensatore è scarico. Applicando la legge delle maglie al circuito formato dall'alimentatore, dal resistore e dal condensatore, la tensione $V$ dell'alimentatore deve uguagliare in ogni istante la somma della caduta sul resistore, $Ri$, e della tensione del condensatore, $q/C$. Con $i = \mathrm{d}q/\mathrm{d}t$:

$$V - R\frac{\mathrm{d}q}{\mathrm{d}t} - \frac{q}{C} = 0.$$

È un'equazione differenziale: la velocità con cui cresce la carica dipende dalla carica già presente. All'inizio il condensatore è vuoto, tutta la tensione cade sul resistore e la corrente è massima, $V/R$. Man mano che la carica cresce, la tensione del condensatore si oppone a quella dell'alimentatore, la corrente cala e la carica cresce sempre più lentamente. La soluzione è

$$q(t) = CV\left(1 - e^{-t/RC}\right), \qquad i(t) = \frac{V}{R}\,e^{-t/RC}.$$

Il prodotto $\tau = RC$ ha le dimensioni di un tempo e si chiama costante di tempo. Dopo un tempo $\tau$ il condensatore ha raggiunto circa il 63% della carica finale, dopo $3\tau$ il 95%, dopo $5\tau$ più del 99%; in teoria non la raggiunge mai del tutto.

## Il ritmo del lampo {#ritmo}

Nel faro $\tau = 10^5\ \Omega \cdot 2{,}2 \times 10^{-5}$ F $= 2{,}2$ s. La tensione del condensatore cresce come $V_C = V(1 - e^{-t/\tau})$, e la lampada si accende quando $V_C$ arriva a 300 V, tre quarti dei 400 V dell'alimentatore. Basta risolvere per $t$:

$$1 - e^{-t/\tau} = \frac34 \quad\Longrightarrow\quad t = \tau \ln 4 \approx 3{,}0\ \text{s}.$$

Dopo il lampo la lampada si spegne quando la tensione è scesa a circa 50 V, e la carica ricomincia da lì; il ritmo reale è quindi un poco più rapido, $\tau\ln(350/100) \approx 2{,}8$ s fra un lampo e l'altro. A ogni lampo il condensatore libera nella lampada l'energia $\frac12C(300^2 - 50^2) \approx 1$ J in pochi microsecondi, con una potenza istantanea di centinaia di kilowatt. Per cambiare il ritmo Aigerim può cambiare la resistenza: raddoppiandola, il faro lampeggia la metà delle volte.

## Metà dell'energia {#meta}

Aigerim pone a Pietro una domanda che sembra semplice: quanta energia fornisce l'alimentatore per caricare il condensatore, e dove va a finire? L'alimentatore spinge la carica finale $Q = CV$ alla tensione costante $V$, e quindi fornisce l'energia $QV = CV^2$. Nel condensatore carico ne resta $\frac12CV^2$. L'altra metà si è dissipata nel resistore per effetto Joule.

Il risultato si può verificare con l'integrale della potenza dissipata, $Ri^2$, sulla durata della carica:

$$\int_0^\infty R\left(\frac{V}{R}\right)^2 e^{-2t/RC}\,\mathrm{d}t = \frac{V^2}{R}\cdot\frac{RC}{2} = \frac12 CV^2.$$

La resistenza è scomparsa dal risultato. Un resistore grande lascia passare una corrente piccola per un tempo lungo, uno piccolo una corrente grande per un tempo breve, e l'energia dissipata è sempre la stessa: caricare un condensatore da una sorgente a tensione costante attraverso un resistore costa sempre metà dell'energia. Per ridurre la perdita i circuiti che devono caricare condensatori grandi, come quelli dei banchi di supercondensatori, alzano la tensione della sorgente a poco a poco, seguendo quella del condensatore.

Quando il condensatore si scarica attraverso un resistore, senza alimentatore, la carica cala come $q(t) = Q_0\,e^{-t/RC}$ e tutta l'energia immagazzinata finisce nel resistore. Nel faro la scarica avviene nella lampada, in pochi microsecondi, perché il gas acceso ha una resistenza piccolissima.

::: esercizio L'energia dell'alimentatore [medio]
Quanta energia fornisce l'alimentatore del faro per portare il condensatore da 22 µF da zero a 300 V, e quanta se ne dissipa nel resistore?
>>> soluzione
La carica finale è $Q = 22 \times 10^{-6} \cdot 300 = 6{,}6$ mC, portata a 400 V: l'alimentatore fornisce $6{,}6 \times 10^{-3} \cdot 400 \approx 2{,}6$ J. Nel condensatore restano $\frac12 \cdot 22 \times 10^{-6} \cdot 300^2 \approx 1{,}0$ J, e nel resistore si dissipano circa 1,6 J.
:::

## La tensione che non salta {#continuita}

Pietro nota una cosa: la corrente del circuito salta da zero a $V/R$ nell'istante dell'accensione, mentre la tensione del condensatore parte da zero e cresce gradualmente. È una proprietà generale. La tensione di un condensatore è $q/C$, e la carica può cambiare soltanto se arriva corrente: una variazione istantanea richiederebbe una corrente infinita. La tensione di un condensatore, dunque, varia con continuità.

Dietro c'è la conservazione della carica in ogni punto. La carica contenuta in un volume può cambiare soltanto se una corrente attraversa la superficie che lo racchiude, e in forma locale la regola è l'[equazione di continuità](unit:physics-23#s-7-4):

$$\frac{\partial\rho}{\partial t} + \nabla \cdot \vec J = 0.$$

Una superficie chiusa che avvolge un'armatura del condensatore è attraversata dalla corrente del filo, mentre nello spazio vuoto fra le armature nessuna carica passa, e la carica dell'armatura cresce in proporzione alla corrente entrante. James Clerk Maxwell capì che, per mantenere coerenti le leggi del campo con questa equazione, fra le armature doveva esistere qualcosa che si comportasse come una corrente, legato al campo elettrico che cresce. Il percorso ci tornerà con l'induzione e le onde.

## La bobina {#bobina}

La lampada del faro viene collegata al condensatore da un relè, un interruttore azionato da un elettromagnete. La bobina del relè è un induttore: un filo avvolto in molte spire, che si oppone alle variazioni della corrente che lo attraversa con una tensione

$$V_L = L\,\frac{\mathrm{d}i}{\mathrm{d}t},$$

dove $L$ è l'induttanza, misurata in henry. Il motivo fisico, il campo magnetico della bobina che cambia e induce una tensione nelle sue stesse spire, sarà il tema dell'[induzione](unit:physics-24). Qui basta la regola.

Collegando la bobina, con resistenza $R$, a una tensione $V$, la legge delle maglie dà $L\,\mathrm{d}i/\mathrm{d}t + Ri = V$, e la corrente cresce come

$$i(t) = \frac{V}{R}\left(1 - e^{-tR/L}\right),$$

con una costante di tempo $\tau = L/R$. Per la bobina del relè, con $L = 0{,}5$ H e $R = 100$ Ω, $\tau = 5$ ms. Il ruolo dei due componenti è rovesciato: nel condensatore la tensione non può saltare, nella bobina la corrente. Se si apre bruscamente il circuito di una bobina percorsa da corrente, la corrente tenta di continuare, e ai capi dell'interruttore che si apre compare una tensione altissima che può far scoccare una scintilla. Il relè del faro ha per questo un diodo in parallelo alla bobina, che offre alla corrente una via d'uscita graduale.

## Il circuito RLC {#rlc}

Il faro ha anche un trasmettitore radio che annuncia la sua posizione alle navette. Al cuore del suo circuito d'accordo stanno un resistore, una bobina e un condensatore in serie, alimentati da una tensione alternata di frequenza angolare $\omega$. In regime alternato la bobina e il condensatore si oppongono alla corrente in misura che dipende dalla frequenza: la bobina con una reattanza $\omega L$, che cresce con la frequenza, il condensatore con una reattanza $1/\omega C$, che cala. Le due reattanze hanno effetti opposti, e l'opposizione complessiva del circuito, l'impedenza, vale

$$Z = \sqrt{R^2 + \left(\omega L - \frac{1}{\omega C}\right)^2}.$$

L'ampiezza della corrente è $V/Z$. Alla frequenza in cui le due reattanze si uguagliano,

$$\omega_0 = \frac{1}{\sqrt{LC}},$$

l'impedenza si riduce alla sola resistenza e la corrente è massima: è la risonanza. Un circuito con $L = 0{,}1$ H, $C = 10$ µF e $R = 10$ Ω risuona a $\omega_0 = 1000$ rad/s, circa 159 Hz; a 50 Hz la sua impedenza vale quasi 290 Ω. Più piccola è la resistenza, più la risonanza è stretta, e il rapporto $Q = \omega_0L/R$, detto fattore di qualità, misura quanto. Alla risonanza l'energia passa avanti e indietro fra il campo elettrico del condensatore e il campo magnetico della bobina, come l'energia di un pendolo passa fra la quota e la velocità, e il resistore ne sottrae a ogni ciclo una piccola parte. Un circuito con un fattore di qualità alto oscilla a lungo dopo un impulso, come un pendolo con poco attrito, e risponde con forza soltanto alle tensioni la cui frequenza è vicina alla propria: è il principio con cui una radio sceglie una stazione fra mille.

Per sintonizzare il trasmettitore sulla frequenza di 120 MHz delle comunicazioni con le navette, con una bobina da 0,1 µH, serve un condensatore di circa 18 pF.

## Riassunto {#riassunto}

Un condensatore che si carica attraverso un resistore segue un'esponenziale con costante di tempo $RC$, e la sua tensione varia con continuità; la regola discende dall'equazione di continuità, che esprime la conservazione locale della carica. Una bobina si oppone alle variazioni di corrente con la tensione $L\,\mathrm{d}i/\mathrm{d}t$, e in un circuito RL la corrente cresce con costante di tempo $L/R$; nella bobina è la corrente a variare con continuità. In un circuito RLC alimentato in alternata l'impedenza dipende dalla frequenza, e alla frequenza $1/\sqrt{LC}$ si riduce alla resistenza: è la risonanza, tanto più stretta quanto più piccola è la resistenza.

## Domande di controllo {#controllo}

::: esercizio La costante di tempo [base]
Quanto vale la costante di tempo di un circuito con un resistore da 47 kΩ e un condensatore da 10 µF, e dopo quanto tempo il condensatore è carico al 95%?
>>> soluzione
$\tau = 0{,}47$ s; il 95% si raggiunge dopo circa $3\tau \approx 1{,}4$ s.
:::

::: esercizio Il lampo più lento [medio]
Quale resistenza serve nel faro perché il primo lampo arrivi dopo 6,0 s, con lo stesso condensatore e la stessa soglia?
>>> soluzione
$t = RC\ln 4$, quindi $R = 6{,}0/(22 \times 10^{-6} \cdot 1{,}386) \approx 197$ kΩ, circa il doppio.
:::

::: esercizio La risonanza [medio]
Un circuito RLC ha $L = 25$ mH e $C = 1{,}0$ µF. A quale frequenza risuona?
>>> soluzione
$\omega_0 = 1/\sqrt{2{,}5 \times 10^{-8}} \approx 6{,}3 \times 10^3$ rad/s, cioè circa 1,0 kHz.
:::

::: esercizio La corrente della bobina [avanzato]
Una bobina con $L = 2{,}0$ H e $R = 40$ Ω viene collegata a 12 V. Quanto vale la corrente dopo 50 ms?
>>> soluzione
$\tau = L/R = 50$ ms, e $i = (12/40)(1 - e^{-1}) \approx 0{,}30 \cdot 0{,}63 \approx 0{,}19$ A.
:::
