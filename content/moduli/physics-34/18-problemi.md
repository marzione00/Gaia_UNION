---
id: m18
titolo: Problemi di induzione e circuiti su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dal flusso attraverso un telaio all'energia che oscilla in un circuito, passando per la forza elettromotrice media, la sbarretta, la costante di tempo, la radio, l'energia di una bobina, il trasformatore, l'impedenza a 50 hertz, la spira della rete, la banda di un ricevitore, la coppia dell'alternatore, la profondità del sondaggio, la frequenza immagine e il cavo nello spazio
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: legge di Faraday; legge di Lenz; campi elettrici indotti; forza elettromotrice di moto; induttanza e circuiti RL; energia del campo magnetico; mutua induttanza e trasformatori; oscillazioni LC; risonanza e fattore di qualità; corrente alternata e impedenza; ricevitori radio; sondaggi a induzione
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
---
## I dati {#dati}

I problemi usano la permeabilità del vuoto $\mu_0 = 4\pi\times10^{-7}$ T·m/A. La rete elettrica di {{colonia}} lavora a 50 Hz, con 230 V efficaci nelle case e 3000 V nei cavi lunghi verso le stazioni. Il pianeta, di {{R|0}} km di raggio, è privo di un campo magnetico globale; al suolo arriva il campo del vento della stella, di qualche decina di nanotesla, che cambia continuamente. Uno strato di acqua salata con conducibilità di circa 2 S/m si trova fra 20 e 30 km di profondità sotto l'avamposto di Nemo.

## Come verificare un risultato {#verifica}

Nei problemi di induzione conviene controllare prima di tutto che qualcosa cambi: se flusso, area e orientazione restano costanti, la forza elettromotrice deve uscire nulla, e un risultato diverso da zero segnala un errore di impostazione. Poi il verso, con la legge di Lenz: la corrente indotta deve opporsi alla variazione, e chi muove un magnete o una spira deve fare lavoro. Nei circuiti in corrente alternata il controllo più utile riguarda le reattanze: quella della bobina cresce con la frequenza, quella del condensatore cala, e alla risonanza devono essere uguali. Infine l'energia: in un circuito senza resistenza la somma delle energie del condensatore e della bobina resta costante, e la potenza media dissipata deve coincidere con $RI_{\rm eff}^2$.

Un ultimo controllo riguarda le unità. Un henry per un ampere al secondo dà un volt; un henry diviso un ohm dà un secondo; la radice di un henry per un farad dà un secondo. Se una costante di tempo esce in ohm o una frequenza in henry, qualche passaggio ha perso una grandezza.

## Livello base {#base}

::: esercizio Il flusso del telaio [base]
Un telaio quadrato di 30 cm di lato è perpendicolare a un campo uniforme di 0,50 T. Quanto vale il flusso?
>>> soluzione
$\Phi_B = BA = 0{,}50\times0{,}090 = 0{,}045$ Wb.
:::

::: esercizio La forza elettromotrice media [base]
Una bobina di 500 spire è attraversata da un flusso di $2{,}0\times10^{-3}$ Wb per spira, che si annulla in 40 ms. Quanto vale, in media, la forza elettromotrice indotta?
>>> soluzione
$|\mathcal E| = N\,\Delta\Phi/\Delta t = 500\times2{,}0\times10^{-3}/0{,}040 = 25$ V.
:::

::: esercizio La sbarretta veloce [base]
Una sbarretta lunga 0,50 m scorre a 4,0 m/s perpendicolarmente a un campo di 0,20 T. Quale forza elettromotrice compare fra le sue estremità?
>>> soluzione
$\mathcal E = B\ell v = 0{,}20\times0{,}50\times4{,}0 = 0{,}40$ V.
:::

::: esercizio La bobina della valvola [base]
Una bobina di 0,12 H con 6,0 Ω è collegata a 12 V. Quanto vale la costante di tempo e quale corrente raggiunge a regime?
>>> soluzione
$\tau = L/R = 0{,}12/6{,}0 = 0{,}020$ s e $I = 12/6{,}0 = 2{,}0$ A.
:::

::: esercizio La radio della scuola [base]
Su quale frequenza si sintonizza un circuito con 50 µH e 200 pF?
>>> soluzione
$f_0 = 1/(2\pi\sqrt{5\times10^{-5}\times2\times10^{-10}}) = 1/(2\pi\times10^{-7}) \approx 1{,}6$ MHz.
:::

## Livello medio {#medio}

::: esercizio L'energia del campo [medio]
Dentro un solenoide il campo vale 0,10 T in un volume di $2{,}0\times10^{-3}$ m³. Quanta energia contiene il campo?
>>> soluzione
$u = B^2/(2\mu_0) = 0{,}010/(2\times1{,}257\times10^{-6}) \approx 4{,}0\times10^{3}$ J/m³, e $U = 4{,}0\times10^{3}\times2{,}0\times10^{-3} \approx 8{,}0$ J.
:::

::: esercizio L'alimentatore [medio]
Un trasformatore porta i 230 V della rete a 12 V, con 1150 spire al primario. Quante spire ha il secondario? Se il secondario fornisce 5,0 A, quale corrente assorbe il primario?
>>> soluzione
$N_2 = 1150\times12/230 = 60$ spire. La potenza si conserva: $I_1 = 5{,}0\times12/230 \approx 0{,}26$ A.
:::

::: esercizio L'impedenza a 50 hertz [medio]
Un circuito in serie ha 40 Ω, 0,10 H e 50 µF ed è collegato a 230 V efficaci a 50 Hz. Calcola reattanze, impedenza, corrente efficace, fattore di potenza e potenza media.
>>> soluzione
$X_L = 2\pi\times50\times0{,}10 \approx 31{,}4$ Ω, $X_C = 1/(2\pi\times50\times5\times10^{-5}) \approx 63{,}7$ Ω, $Z = \sqrt{40^2 + 32{,}3^2} \approx 51{,}4$ Ω. $I = 230/51{,}4 \approx 4{,}47$ A, $\cos\phi = 40/51{,}4 \approx 0{,}78$, $P = 230\times4{,}47\times0{,}78 \approx 800$ W, uguale a $RI^2$.
:::

::: esercizio La spira della rete [medio]
Un anello di cavi della colonia racchiude un'area di 4,0 km². Durante una raffica del vento della stella il campo perpendicolare al suolo cambia di 40 nT in 20 s. Quale forza elettromotrice media si induce nell'anello?
>>> soluzione
$\mathcal E = A\,\Delta B/\Delta t = 4{,}0\times10^{6}\times4{,}0\times10^{-8}/20 = 8{,}0\times10^{-3}$ V, circa 8 mV.
:::

::: esercizio La banda del ricevitore [medio]
Un circuito ha 100 µH, 250 pF e 4,0 Ω. Calcola la frequenza di risonanza, il fattore di qualità e la larghezza di banda.
>>> soluzione
$f_0 = 1/(2\pi\sqrt{2{,}5\times10^{-14}}) \approx 1{,}01$ MHz; $Q = \sqrt{10^{-4}/2{,}5\times10^{-10}}/4{,}0 \approx 632/4{,}0 \approx 158$; banda $f_0/Q \approx 6{,}4$ kHz.
:::

## Livello avanzato {#avanzato}

::: esercizio La coppia dell'alternatore [avanzato]
L'alternatore di riserva fornisce 5,0 kW girando a 3000 giri al minuto. Quale momento torcente deve applicare il motore che lo muove, trascurando le perdite? Perché, staccando il carico, il motore accelera?
>>> soluzione
$\omega = 3000\times2\pi/60 \approx 314$ rad/s e $\tau = P/\omega \approx 16$ N·m. Senza carico nelle bobine non scorre corrente, la forza di Lenz che frena il rotore sparisce e il motore, che spinge ancora, accelera.
:::

::: esercizio La profondità del sondaggio [avanzato]
Nell'acqua salata sotto Nemo, con 2,0 S/m, quanto penetra un'oscillazione del campo con periodo di 100 s? Quale periodo servirebbe per penetrare 25 km nello stesso materiale?
>>> soluzione
$\omega = 2\pi/100 \approx 0{,}0628$ rad/s, $\delta = \sqrt{2/(4\pi\times10^{-7}\times2{,}0\times0{,}0628)} \approx 3{,}6$ km. Per $\delta = 25$ km serve $\omega = 2/(\mu_0\sigma\delta^2) \approx 1{,}27\times10^{-3}$ rad/s, cioè un periodo di circa 4900 s, quasi un'ora e mezza.
:::

::: esercizio La frequenza immagine [avanzato]
Una supereterodina con frequenza intermedia di 455 kHz si sintonizza su 7,200 MHz con l'oscillatore locale sopra il segnale. Quale frequenza ha l'oscillatore? Quale altra frequenza dà la stessa differenza, e come la si tiene fuori?
>>> soluzione
L'oscillatore lavora a 7,655 MHz. Anche un segnale a $7{,}655 + 0{,}455 = 8{,}110$ MHz dà una differenza di 455 kHz: è la frequenza immagine, e la si tiene fuori con un circuito risonante d'ingresso accordato sul segnale, abbastanza selettivo da attenuare 8,11 MHz.
:::

::: esercizio Il cavo nello spazio [avanzato]
Un satellite in orbita attorno alla Terra a 7,5 km/s trascina un cavo conduttore lungo 20 km, perpendicolare al moto e al campo terrestre di 30 µT. Quale forza elettromotrice compare fra le estremità? Perché un cavo simile attorno a {{pianeta}} non darebbe quasi nulla?
>>> soluzione
$\mathcal E = B\ell v = 3{,}0\times10^{-5}\times2{,}0\times10^{4}\times7{,}5\times10^{3} = 4{,}5\times10^{3}$ V. {{pianeta}} è privo di un campo globale, e con le poche decine di nanotesla del vento della stella la forza elettromotrice sarebbe mille volte minore, di pochi volt.
:::

::: esercizio L'energia che oscilla [avanzato]
Un condensatore da 1,0 nF caricato a 10 V viene collegato a una bobina da 100 µH con 2,0 Ω. Quanto vale la corrente massima nelle prime oscillazioni? In quanto tempo l'energia si riduce a $1/e$, e quante oscillazioni compie il circuito in quel tempo?
>>> soluzione
Da $\tfrac12CV^2 = \tfrac12LI^2$ si ha $I = V\sqrt{C/L} = 10\times\sqrt{10^{-5}} \approx 32$ mA. L'energia cala come $e^{-Rt/L}$, con $L/R = 50$ µs. La frequenza vale circa 503 kHz, e in 50 µs il circuito compie circa 25 oscillazioni.
:::
