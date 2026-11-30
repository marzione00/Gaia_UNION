---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalle onde degli elettroni alle righe della stella del pianeta, dai raggi X delle miniere ai laser dell'alta atmosfera
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: onde di materia e diffrazione degli elettroni; principio di indeterminazione e larghezza delle righe; particella in una buca e punti quantici; livelli dell'atomo di idrogeno; serie spettrali e formula di Rydberg; effetto Zeeman; raggi X e legge di Moseley; emissione stimolata e laser; righe delle stelle e temperatura; righe proibite e aurore
fonti: Libro della galassia, capitolo «Onde di materia, atomi e righe spettrali», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-wien: 2.898e6/teff
c-kt: 8.617e-5*teff
c-nb: 4*exp(-10.2/kt)
c-kp: 8.617e-5*T
c-ip: exp(-2/kp)
c-is: exp(-2/kt)
c-dws: 656.46*sqrt(8*0.6931*1.381e-23*teff/1.674e-27)/299792458
c-dwo: 557.7*sqrt(8*0.6931*1.381e-23*T/2.657e-26)/299792458
c-vo: 2*pi*a*1.496e11/(year*86400)/1000
c-dl: 656.46*vo/299792.458
c-pl: 2*pi*a*1.496e11/(year*86400)
---
## I dati {#dati}

I problemi usano $h=6{,}63\times10^{-34}$ J s, $\hbar=1{,}055\times10^{-34}$ J s, $c=3{,}00\times10^8$ m/s, $e=1{,}60\times10^{-19}$ C, la massa dell'elettrone $m_e=9{,}11\times10^{-31}$ kg, quella dell'atomo d'idrogeno $1{,}674\times10^{-27}$ kg, la costante di Boltzmann $k=8{,}617\times10^{-5}$ eV/K e la scorciatoia $hc=1240$ eV nm. La stella di {{colonia}} ha una temperatura superficiale di {{teff|0}} K; il pianeta ha una temperatura media di {{T|0}} K e percorre un'orbita quasi circolare di {{a|3}} unità astronomiche in {{year|0}} giorni terrestri.

## Come verificare un risultato {#verifica}

Negli atomi le energie hanno tre scale da tenere a mente. I salti degli elettroni esterni valgono qualche elettronvolt e producono luce visibile o ultravioletta; quelli degli elettroni interni degli atomi medi e pesanti valgono migliaia di elettronvolt e producono raggi X; le separazioni sottili, come la struttura fine, lo spostamento di Lamb o la riga a 21 cm, valgono da millesimi a milionesimi di elettronvolt. Un risultato che cade nella scala sbagliata segnala quasi sempre un errore di unità, spesso un fattore $e$ dimenticato fra joule ed elettronvolt.

Il secondo controllo riguarda i versi. Un salto più grande dà un fotone più energetico e quindi una lunghezza d'onda più corta; un atomo più pesante, a parità di temperatura, si muove più lentamente e allarga meno le sue righe; una particella più confinata ha energie più alte. Se un calcolo dice il contrario, conviene rifarlo prima di interpretarlo.

## Livello base {#base}

::: esercizio L'elettrone di Davisson e Germer [base]
Un elettrone viene accelerato da una differenza di potenziale di 54 V. Quanto vale la sua lunghezza d'onda di de Broglie?
>>> soluzione
La quantità di moto vale $p=\sqrt{2m_eeV}=\sqrt{2\times9{,}11\times10^{-31}\times1{,}60\times10^{-19}\times54}\approx3{,}97\times10^{-24}$ kg m/s, e $\lambda=h/p\approx1{,}67\times10^{-10}$ m, cioè 0,167 nm, paragonabile alla distanza fra gli atomi di un cristallo.
:::

::: esercizio Il fotone rosso dell'idrogeno [base]
Quanta energia porta il fotone emesso nel salto dell'idrogeno da $n=3$ a $n=2$, e quale lunghezza d'onda ha?
>>> soluzione
$E=13{,}6\,(1/4-1/9)\approx1{,}89$ eV, e $\lambda=1240/1{,}89\approx656$ nm: è la riga H alfa.
:::

::: esercizio La riga di Lyman alfa [base]
Calcolate la lunghezza d'onda del salto da $n=2$ a $n=1$ con $R_H=1{,}0968\times10^7\ \mathrm{m^{-1}}$. Perché gli astronomi del pianeta, dal suolo, la osservano soltanto nelle lampade di laboratorio?
>>> soluzione
$1/\lambda=R_H\,(1-1/4)=8{,}23\times10^6\ \mathrm{m^{-1}}$, quindi $\lambda\approx121{,}6$ nm, nell'ultravioletto lontano. L'anidride carbonica assorbe fortemente sotto i 200 nm, e la riga che arriva dal cielo si ferma nell'atmosfera; si osserva dallo spazio.
:::

::: esercizio Il colore della stella [base]
Con la legge di Wien, $\lambda_{\max}T=2{,}898\times10^{-3}$ m K, dove cade il massimo dello spettro della stella del pianeta?
>>> soluzione
$\lambda_{\max}=2{,}898\times10^{-3}/{{teff|0}}\approx{{wien|0}}$ nm, nel blu; la stella appare bianca con una lieve sfumatura gialla perché emette molto in tutto il visibile.
:::

::: esercizio I fotoni di un impulso [base]
Il LIDAR della stazione emette impulsi di 0,10 J a 532 nm. Quanti fotoni contiene un impulso?
>>> soluzione
Ogni fotone porta $hc/\lambda=6{,}63\times10^{-34}\times3{,}00\times10^8/532\times10^{-9}\approx3{,}74\times10^{-19}$ J; il numero è $0{,}10/3{,}74\times10^{-19}\approx2{,}7\times10^{17}$.
:::

## Livello medio {#medio}

::: esercizio Un elettrone in un nanometro [medio]
Un elettrone è chiuso in una buca infinita larga 1,0 nm. Calcolate l'energia del livello più basso e la lunghezza d'onda del fotone emesso nel salto dal secondo al primo livello.
>>> soluzione
$E_1=h^2/(8m_eL^2)=(6{,}63\times10^{-34})^2/(8\times9{,}11\times10^{-31}\times10^{-18})\approx6{,}03\times10^{-20}$ J, circa 0,377 eV. Il salto vale $E_2-E_1=3E_1\approx1{,}13$ eV, e $\lambda\approx1240/1{,}13\approx1100$ nm, nel vicino infrarosso.
:::

::: esercizio Il rame nella miniera [medio]
Con la legge di Moseley, $E\approx\tfrac34\times13{,}6\ \mathrm{eV}\,(Z-1)^2$, stimate l'energia e la lunghezza d'onda della riga $K_\alpha$ del rame, $Z=29$.
>>> soluzione
$E\approx10{,}2\times28^2\approx8{,}0\times10^3$ eV, e $\lambda=1240/8000\approx0{,}155$ nm. Il valore misurato, 8,05 keV, conferma la stima.
:::

::: esercizio L'idrogeno pronto ad assorbire [medio]
Con la legge di Boltzmann, $N_2/N_1=4\,e^{-10{,}2\ \mathrm{eV}/kT}$, calcolate la frazione di atomi d'idrogeno nel livello $n=2$ nella fotosfera della stella del pianeta.
>>> soluzione
$kT=8{,}617\times10^{-5}\times{{teff|0}}\approx{{kt|3}}$ eV, e $N_2/N_1\approx{{nb}}$: circa due atomi ogni cento milioni, abbastanza per righe di Balmer ben visibili in una stella così abbondante d'idrogeno.
:::

::: esercizio Il campo di una macchia [medio]
Per la riga del ferro a 630,25 nm, con fattore di Landé 2,5, quanto vale la separazione Zeeman $\Delta\lambda=g\,e\lambda^2B/(4\pi m_ec)$ in un campo di 0,30 T?
>>> soluzione
$\Delta\lambda=2{,}5\times1{,}60\times10^{-19}\times(630{,}25\times10^{-9})^2\times0{,}30/(4\pi\times9{,}11\times10^{-31}\times3{,}00\times10^8)\approx1{,}4\times10^{-11}$ m, circa 14 pm.
:::

::: esercizio Il tubo e il ferro [medio]
Un tubo a raggi X lavora a 35 kV. Quanto vale la lunghezza d'onda minima dello spettro continuo? Il tubo può eccitare la riga $K_\alpha$ del ferro, a 6,4 keV?
>>> soluzione
$\lambda_{\min}=1240/35\,000\approx0{,}035$ nm, cioè 35 pm. Gli elettroni arrivano con 35 keV, ben più dell'energia necessaria a strappare un elettrone dal guscio K del ferro, circa 7,1 keV; la riga a 6,4 keV, a 0,19 nm, compare nello spettro.
:::

## Livello avanzato {#avanzato}

::: esercizio Il verde che aspetta [avanzato]
Il livello da cui parte la riga verde dell'ossigeno a 557,7 nm vive in media 0,7 s. Stimate la larghezza naturale della riga in frequenza, $\Delta f\approx1/(2\pi\tau)$, e confrontatela con la larghezza Doppler per atomi d'ossigeno a {{T|0}} K, $\Delta\lambda=\lambda\sqrt{8\ln2\,kT/(mc^2)}$, con $m=2{,}657\times10^{-26}$ kg.
>>> soluzione
$\Delta f\approx0{,}23$ Hz, che in lunghezza d'onda vale $\lambda^2\Delta f/c\approx2\times10^{-22}$ m. La larghezza Doppler vale circa {{dwo}} nm, alcuni miliardi di volte di più: la larghezza naturale di una riga proibita è del tutto invisibile.
:::

::: esercizio Il deuterio [avanzato]
La costante di Rydberg dipende dalla massa del nucleo attraverso il fattore $1/(1+m_e/M)$. Di quanto si sposta la riga H alfa del deuterio, il cui nucleo ha massa quasi doppia di quella del protone, rispetto a quella dell'idrogeno? Con $m_e/m_p=5{,}45\times10^{-4}$.
>>> soluzione
Il rapporto fra le costanti vale circa $1+(m_e/m_p)(1-\tfrac12)=1+2{,}72\times10^{-4}$, e la riga del deuterio è più corta di $656{,}46\times2{,}72\times10^{-4}\approx0{,}179$ nm. Harold Urey nel 1932 trovò il deuterio proprio cercando queste righe deboli accanto a quelle dell'idrogeno.
:::

::: esercizio La riga allargata della stella [avanzato]
Calcolate la larghezza Doppler della riga H alfa nella fotosfera della stella del pianeta, a {{teff|0}} K, e confrontatela con la separazione di circa 0,014 nm della struttura fine.
>>> soluzione
$\Delta\lambda=656{,}46\times\sqrt{8\ln2\times1{,}381\times10^{-23}\times{{teff|0}}/(1{,}674\times10^{-27}\times(3{,}00\times10^8)^2)}\approx{{dws|3}}$ nm, più del doppio della separazione: nelle stelle la struttura fine di H alfa resta irrisolvibile, anche prima di considerare l'allargamento dovuto agli urti.
:::

::: esercizio La riga che oscilla con l'anno [avanzato]
Ricavate la velocità orbitale del pianeta dal raggio e dal periodo dell'orbita, e l'ampiezza dell'oscillazione annuale della riga H alfa di una stella lontana posta nel piano dell'orbita.
>>> soluzione
$v=2\pi a/P=2\pi\times{{a|3}}\times1{,}496\times10^{11}/({{year|0}}\times86\,400)\approx{{pl|0}}$ m/s, circa {{vo|1}} km/s. L'ampiezza vale $656{,}46\times{{vo|1}}/299\,792\approx{{dl|4}}$ nm, verso il rosso e verso il blu a mezzo anno del pianeta di distanza.
:::

::: esercizio Un laser che si accende da solo? [avanzato]
All'equilibrio, il rapporto fra le popolazioni di due livelli separati da 2,0 eV vale $e^{-\Delta E/kT}$. Calcolatelo a {{T|0}} K e a {{teff|0}} K. A quale temperatura il rapporto varrebbe 0,5, e perché nessuna temperatura lo porta sopra 1?
>>> soluzione
A {{T|0}} K il rapporto vale circa ${{ip}}$; a {{teff|0}} K circa {{is|3}}. Vale 0,5 per $T=\Delta E/(k\ln2)=2{,}0/(8{,}617\times10^{-5}\times0{,}693)\approx3{,}3\times10^4$ K. L'esponente resta negativo per ogni temperatura positiva, e il rapporto tende a 1 soltanto quando $T$ cresce senza limite: l'inversione richiede un pompaggio fuori dall'equilibrio.
:::
