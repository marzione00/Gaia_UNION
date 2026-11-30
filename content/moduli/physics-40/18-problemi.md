---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalle reazioni fra particelle ai primi minuti dell'universo, dalla radiazione di fondo alla massa di una galassia, dalla stella del sistema alla portata delle forze
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: particelle e antiparticelle; annichilazione e produzione di coppie; leptoni, adroni e leggi di conservazione; quark e confinamento; espansione e legge di Hubble-Lemaître; spostamento verso il rosso cosmologico; radiazione cosmica di fondo; nucleosintesi primordiale; materia oscura ed energia oscura; tensione sulla costante di Hubble
fonti: Libro della galassia, capitolo «Particelle, espansione e Big Bang», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-ms: a^3/(year/365.25)^2
c-vo: 2*pi*a*1.496e11/(year*86400)/1000
---
## I dati {#dati}

I problemi usano $c=3{,}00\times10^8$ m/s, $hc=1240$ MeV fm, $\hbar c=197{,}3$ MeV fm, $G=6{,}674\times10^{-11}$ N m²/kg², un megaparsec di $3{,}086\times10^{19}$ km, un kiloparsec di $3{,}086\times10^{19}$ m, un anno di $3{,}156\times10^7$ s e una massa solare di $1{,}989\times10^{30}$ kg. Le masse delle particelle, in MeV$/c^2$, sono: elettrone 0,511, muone 105,66, pione carico 139,57, pione neutro 134,98, protone 938,27, neutrone 939,57. Il muone ha vita media $2{,}197$ μs. La radiazione di fondo ha oggi una temperatura di 2,725 K, e la costante di Wien vale $2{,}898\times10^{-3}$ m K. Il pianeta di {{colonia}} orbita a {{a|3}} unità astronomiche dalla sua stella in {{year|1}} giorni.

## Come verificare un risultato {#verifica}

I problemi di questo pianeta saltano dai femtometri ai megaparsec, e un controllo utile è chiedersi se l'ordine di grandezza è plausibile su quella scala. Le energie delle reazioni fra particelle stanno fra i keV e i GeV, le distanze nucleari intorno al femtometro, le velocità delle galassie fra le centinaia e le decine di migliaia di chilometri al secondo. Per le reazioni conviene sempre fare il bilancio di carica elettrica, numero barionico e numero leptonico prima di calcolare l'energia: una reazione che viola una di queste leggi è impossibile, qualunque sia il conto energetico.

Per la cosmologia il riferimento è il tempo di Hubble, circa 14 miliardi di anni: un'età dell'universo o di una stella molto più grande, oppure una distanza che la luce percorrerebbe in più tempo, indica un errore di unità.

## Livello base {#base}

::: esercizio L'annichilazione del protone [base]
Un protone e un antiprotone fermi si annichilano in due fotoni. Quale energia e quale lunghezza d'onda ha ciascun fotone?
>>> soluzione
Ogni fotone porta l'energia a riposo di una delle due particelle, 938,27 MeV. La lunghezza d'onda è $hc/E=1240/938{,}27\approx1{,}32$ fm, simile alla dimensione del protone stesso.
:::

::: esercizio Quali reazioni sono possibili [base]
Stabilite quali delle reazioni seguenti rispettano la conservazione della carica, del numero barionico e del numero leptonico: (a) $\pi^+\to\mu^++\nu_\mu$; (b) $n\to p+e^-$; (c) $p+p\to p+p+\pi^0$; (d) $p\to e^++\gamma$.
>>> soluzione
(a) è possibile. (b) viola il numero leptonico: manca un antineutrino elettronico, e la reazione corretta è $n\to p+e^-+\bar\nu_e$. (c) è possibile, se i protoni hanno energia sufficiente. (d) viola il numero barionico e il numero leptonico, e nessuno l'ha mai osservata.
:::

::: esercizio Il massimo della radiazione di fondo [base]
A quale lunghezza d'onda ha il massimo lo spettro di corpo nero a 2,725 K?
>>> soluzione
$\lambda=2{,}898\times10^{-3}/2{,}725\approx1{,}06\times10^{-3}$ m, poco più di un millimetro, nelle microonde.
:::

::: esercizio Una riga spostata [base]
La riga dell'idrogeno a 656,3 nm arriva da una galassia a 721,9 nm. Quanto vale lo spostamento verso il rosso? Con l'approssimazione $v\approx cz$ e $H_0=70$ km/s/Mpc, a che distanza si trova la galassia?
>>> soluzione
$z=(721{,}9-656{,}3)/656{,}3\approx0{,}100$. La velocità è circa $30\,000$ km/s e la distanza circa $30\,000/70\approx430$ Mpc; a questa distanza l'approssimazione comincia a perdere precisione.
:::

::: esercizio Il cammino di un muone [base]
Un muone dei raggi cosmici ha fattore di Lorentz $\gamma=20$. Quale distanza media percorre prima di decadere? Quale percorrerebbe senza dilatazione dei tempi?
>>> soluzione
Senza dilatazione percorrerebbe $c\tau\approx3{,}00\times10^8\times2{,}197\times10^{-6}\approx660$ m. Con $\gamma=20$ percorre circa venti volte di più, cioè circa 13 km.
:::

## Livello medio {#medio}

::: esercizio La soglia delle coppie [medio]
Quale energia minima deve avere un fotone per produrre, vicino a un nucleo pesante, una coppia elettrone-positrone? E una coppia muone-antimuone? Quale lunghezza d'onda corrisponde alla prima soglia?
>>> soluzione
Servono $2\times0{,}511=1{,}022$ MeV per la coppia di elettroni e $2\times105{,}66\approx211$ MeV per quella di muoni. La lunghezza d'onda è $1240/1{,}022\approx1210$ fm, cioè circa $1{,}2\times10^{-12}$ m.
:::

::: esercizio Il decadimento del pione fermo [medio]
Un pione carico fermo decade in un muone e un neutrino, di massa trascurabile. Con la conservazione dell'energia e della quantità di moto, calcolate l'energia del neutrino e l'energia cinetica del muone.
>>> soluzione
I due prodotti hanno quantità di moto uguali e opposte. L'energia del neutrino è $(m_\pi^2-m_\mu^2)c^2/(2m_\pi)=(139{,}57^2-105{,}66^2)/279{,}14\approx29{,}8$ MeV. L'energia totale del muone è $139{,}57-29{,}8\approx109{,}8$ MeV, e la sua energia cinetica circa 4,1 MeV.
:::

::: esercizio La temperatura della ricombinazione [medio]
La temperatura della radiazione di fondo cresce, andando indietro nel tempo, come $T=T_0(1+z)$. Quanto valeva quando la luce fu liberata, a $z\approx1100$?
>>> soluzione
$T\approx2{,}725\times1101\approx3000$ K, la temperatura a cui l'idrogeno smette di essere ionizzato.
:::

::: esercizio Due costanti, due tempi [medio]
Calcolate il tempo di Hubble $1/H_0$ per $H_0=67{,}4$ e per $H_0=73{,}0$ km/s/Mpc. Di quanto differiscono, in percentuale?
>>> soluzione
$1/H_0=3{,}086\times10^{19}/H_0$ secondi: per 67,4 si ottengono circa 14,5 miliardi di anni, per 73,0 circa 13,4. La differenza è di circa l'8%, la stessa delle due costanti.
:::

::: esercizio La massa racchiusa dall'orbita del Sole [medio]
Il Sole ruota attorno al centro della galassia a circa 8,2 kpc, con una velocità di circa 220 km/s. Quale massa racchiude la sua orbita, in masse solari, con $M=v^2r/G$?
>>> soluzione
$M=(2{,}2\times10^5)^2\times8{,}2\times3{,}086\times10^{19}/6{,}674\times10^{-11}\approx1{,}8\times10^{41}$ kg, cioè circa $9\times10^{10}$ masse solari.
:::

## Livello avanzato {#avanzato}

::: esercizio La stella e le velocità orbitali [avanzato]
Con la terza legge di Keplero, $M=a^3/P^2$ in masse solari se $a$ è in unità astronomiche e $P$ in anni, ricavate la massa della stella del sistema dai dati del pianeta. Calcolate poi la velocità orbitale del pianeta e quella che avrebbe un pianeta a una distanza quattro volte maggiore.
>>> soluzione
$P={{year|1}}/365{,}25$ anni e $M={{a|3}}^3/P^2\approx{{ms|2}}$ masse solari. La velocità orbitale è $2\pi a/P\approx{{vo|1}}$ km/s. A una distanza quattro volte maggiore la velocità si dimezza, perché decresce come $1/\sqrt r$: una curva di rotazione piatta richiederebbe invece massa invisibile distribuita lontano dalla stella.
:::

::: esercizio L'elio dei primi minuti [avanzato]
Quando cominciò la nucleosintesi c'era circa un neutrone ogni sette protoni, e quasi tutti i neutroni finirono nell'elio-4. Quale frazione della massa dei barioni divenne elio? Come cambia il risultato con un neutrone ogni sei protoni?
>>> soluzione
Ogni nucleo di elio contiene due neutroni e due protoni; la frazione in massa è $Y=2(n/p)/(1+n/p)$. Con $n/p=1/7$ vale $0{,}25$; con $n/p=1/6$ vale circa $0{,}29$. La misura dell'elio primordiale fissa quindi il rapporto fra neutroni e protoni, e con esso le condizioni dei primi secondi.
:::

::: esercizio I barioni di un metro cubo [avanzato]
Con $H_0=70$ km/s/Mpc la densità critica $3H_0^2/(8\pi G)$ vale circa $9{,}2\times10^{-27}$ kg/m³. I barioni sono il 4,9% di questa densità. Quanti protoni ci sono, in media, in un metro cubo di universo?
>>> soluzione
$0{,}049\times9{,}2\times10^{-27}/1{,}673\times10^{-27}\approx0{,}27$: circa un protone ogni quattro metri cubi.
:::

::: esercizio La portata della forza nucleare [avanzato]
Nel 1935 Hideki Yukawa stimò la massa del mediatore della forza nucleare dalla sua portata, $R\approx\hbar c/(mc^2)$. Calcolate la portata corrispondente alla massa del pione carico e confrontatela con il raggio dei nuclei leggeri.
>>> soluzione
$R\approx197{,}3/139{,}57\approx1{,}4$ fm, la distanza tipica fra nucleoni vicini in un nucleo.
:::

::: esercizio Neutrone libero e protone stabile [avanzato]
Calcolate l'energia liberata nel decadimento $n\to p+e^-+\bar\nu_e$. Spiegate poi perché il decadimento $p\to n+e^++\nu_e$ è impossibile per un protone libero e possibile, invece, per un protone dentro certi nuclei.
>>> soluzione
$Q=939{,}57-938{,}27-0{,}511\approx0{,}79$ MeV, ripartiti fra l'elettrone e l'antineutrino. Il protone libero è più leggero del neutrone, e il secondo decadimento richiederebbe circa 1,8 MeV. Dentro un nucleo l'energia di legame cambia il bilancio: quando il nucleo prodotto è legato più fortemente, il decadimento beta più avviene.
:::
