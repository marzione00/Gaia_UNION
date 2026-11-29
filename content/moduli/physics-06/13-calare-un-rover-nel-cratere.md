---
id: m13
titolo: Calare un rover nel cratere
sottotitolo: Un caso di progettazione sulla parete interna di un cratere, con tre pendenze, un verricello, un cavo e un fattore di sicurezza da rispettare
tipo: caso
livello: applica
minuti: 40
luogo: raro:cratere
concetti: piano inclinato con attrito; tensione di fili e funi; attrito statico e dinamico; diagramma di corpo libero; strategia per risolvere un problema di dinamica; secondo principio della dinamica
fonti: Libro della galassia, capitolo «Forze e leggi di Newton», paragrafi [«Una strategia per i problemi»](unit:physics-06#strategia) e «Le forze di tutti i giorni»; registro dell'officina di {{colonia}}, scheda della discesa nel cratere; dati del caso di fantasia, con coefficienti di attrito in un intervallo realistico per ruote e regolite
c-pr: 900*g
c-t20: 900*g*(sin(20*pi/180)-0.05*cos(20*pi/180))
c-t30: 900*g*(sin(30*pi/180)-0.05*cos(30*pi/180))
c-t38: 900*g*(sin(38*pi/180)-0.05*cos(38*pi/180))
c-tfr: 900*g*(sin(38*pi/180)-0.05*cos(38*pi/180))+900*0.5
c-amm: 12000/2
c-fv: 0.6*2500*g
c-tl: 900*g*(sin(38*pi/180)-0.4*cos(38*pi/180))
c-tang: atan(0.55)*180/pi
c-afree: g*(sin(38*pi/180)-0.05*cos(38*pi/180))
c-vfree: sqrt(2*g*(sin(38*pi/180)-0.05*cos(38*pi/180))*20)
---
## Il problema {#problema}

Sul fondo del cratere a sud dell'altopiano, a una settantina di metri sotto il bordo, affiora uno strato di roccia che i geologi della colonia vogliono studiare da vicino. Il rover da campo, 900 chilogrammi con gli strumenti a bordo, può percorrere il fondo piatto del cratere, e risalire con il cavo; la parete interna, però, è troppo ripida per scenderla con i motori. La squadra decide di calarlo con un verricello, e chiede a Yusuf Demir di verificare il progetto prima della discesa.

La parete, rilevata con il telemetro, ha tre tratti: in alto una pendenza di 20 gradi, al centro una di 30, in basso, per gli ultimi venti metri, una di 38. Il verricello è montato sul cassone di un trasportatore di 2500 chilogrammi, parcheggiato sul bordo piano del cratere. Il cavo ha un carico di rottura di 12 000 N, e la regola dell'officina impone un fattore di sicurezza 2: la tensione di lavoro deve restare sotto {{amm|0}} N.

Restano due decisioni da prendere: se calare il rover con le ruote libere o con le ruote bloccate dal freno, e a che velocità.

## Il modello {#modello}

Il rover, durante la discesa, è un corpo su un piano inclinato, trattenuto da un cavo parallelo alla parete. Il diagramma di corpo libero contiene quattro forze: il peso, verticale, di circa {{pr|0}} N; la forza normale, perpendicolare alla parete; la tensione del cavo, parallela alla parete, verso l'alto; l'attrito, parallelo alla parete, opposto al moto, quindi anch'esso verso l'alto, perché il rover scende.

Con l'asse lungo la parete e il verso positivo verso il basso, il secondo principio dà, per una discesa con accelerazione $a$,

$$ m\,a = m g \sin\theta - \mu\, m g \cos\theta - T \qquad\Rightarrow\qquad T = m g\,(\sin\theta - \mu \cos\theta) - m\,a . $$

A velocità costante l'accelerazione è nulla. Quando il verricello frena la discesa, l'accelerazione è diretta verso l'alto, quindi negativa con la scelta degli assi, e la tensione cresce.

## Prima ipotesi: ruote libere {#libere}

Con le ruote libere, l'attrito è la resistenza al rotolamento, con un coefficiente di circa 0,05 sulla regolite compatta della parete. Le tensioni a velocità costante, nei tre tratti, valgono:

| tratto | pendenza | tensione (N) |
|---|---:|---:|
| alto | 20° | {{t20|0}} |
| centrale | 30° | {{t30|0}} |
| basso | 38° | {{t38|0}} |

La tensione cresce con la pendenza, perché cresce la componente del peso lungo la parete e diminuisce la forza normale, e con essa l'attrito. Il tratto critico è l'ultimo. Se il verricello, nel tratto basso, deve fermare il rover con una decelerazione di 0,5 m/s², la tensione sale a circa {{tfr|0}} N, ancora sotto il limite di lavoro. L'ipotesi è accettabile, con un margine stretto: una decelerazione più brusca, per esempio quella di un arresto di emergenza, supererebbe il limite.

## Seconda ipotesi: ruote bloccate {#bloccate}

Con le ruote bloccate dal freno, il rover striscia sulla regolite, e l'attrito diventa quello dinamico fra gomma e polvere, con un coefficiente di circa 0,4. Nel tratto basso la tensione a velocità costante scende a circa {{tl|0}} N, poco più della metà del caso precedente: l'attrito fa gran parte del lavoro di trattenuta, e il cavo è molto meno sollecitato.

L'ipotesi ha due difetti, e la squadra li conosce. Il primo riguarda l'attrito statico. Con un coefficiente statico di circa 0,55, il rover fermo con le ruote bloccate resta in equilibrio da solo soltanto su pendenze inferiori a circa {{tang|0}} gradi, l'angolo la cui tangente vale 0,55. Nel tratto alto il rover si fermerebbe da solo appena il cavo si allenta; nel tratto centrale, appena sopra quell'angolo, e in quello basso scivolerebbe comunque, e il cavo dovrebbe trattenerlo. Fin qui, nessun danno. Il secondo difetto è più serio: un rover che striscia sulle ruote bloccate scava solchi nella regolite, può incontrare un sasso e ribaltarsi, e l'attrito dinamico, su una parete irregolare, cambia da un metro all'altro, con strappi sul cavo difficili da prevedere.

## La decisione {#decisione}

Yusuf Demir propone una soluzione intermedia, e la squadra la adotta. Nei tratti alto e centrale si scende con le ruote libere, a velocità bassa e costante, circa 0,3 m/s, con tensioni ben sotto il limite. Prima del tratto basso il rover si ferma, e la squadra controlla l'ancoraggio. Nel tratto basso si scende con le ruote libere e il freno pronto, con una velocità di 0,2 m/s, e con un secondo cavo di sicurezza, ancorato a un masso sul bordo, che si tende soltanto se il primo cede.

Resta da verificare il trasportatore che regge il verricello. Il cavo tira il trasportatore verso il cratere con una forza pari alla tensione. A trattenerlo c'è l'attrito statico dei pneumatici sul bordo piano, che con un coefficiente di 0,6 vale al massimo circa {{fv|0}} N, più del doppio della tensione massima prevista. La squadra, per prudenza, ancora comunque il trasportatore a due picchetti piantati nella roccia.

## Che cosa succede se il cavo cede {#cedimento}

Il fattore di sicurezza esiste perché le conseguenze di una rottura sono gravi. Se il cavo si spezzasse all'inizio del tratto basso, con le ruote libere, il rover accelererebbe lungo la parete con $a = g(\sin 38^\circ - 0{,}05\cos 38^\circ) \approx {{afree|2}}$ m/s², e dopo i venti metri del tratto arriverebbe sul fondo a circa {{vfree|0}} m/s, una velocità che distruggerebbe gli strumenti. Il cavo di sicurezza serve a impedire proprio questo scenario.

## Domande per la discussione {#domande}

::: esercizio La tensione nel tratto centrale [base]
Verifica il valore della tensione a velocità costante nel tratto a 30 gradi, con le ruote libere, partendo dalla formula del modello.
>>> soluzione
$T = 900 \times {{g|2}} \times (\sin 30^\circ - 0{,}05 \cos 30^\circ) = 900 \times {{g|2}} \times (0{,}500 - 0{,}043) \approx {{t30|0}}$ N.
:::

::: esercizio La decelerazione massima [medio]
Nel tratto basso, con le ruote libere, qual è la decelerazione massima che il verricello può imporre al rover senza superare la tensione di lavoro di 6000 N?
>>> soluzione
Da $6000 = {{t38|0}} + 900\,a$ si ottiene $a \approx 1{,}39$ m/s². Una frenata più brusca supererebbe il limite di lavoro.
:::

::: esercizio La pendenza dell'equilibrio [medio]
Spiega perché il rover con le ruote bloccate resta fermo da solo su una pendenza di 25 gradi e scivola su una di 32, con un coefficiente di attrito statico di 0,55.
>>> soluzione
L'equilibrio richiede $m g \sin\theta \le \mu_s\, m g \cos\theta$, cioè $\tan\theta \le 0{,}55$. A 25 gradi la tangente vale circa 0,47 e l'equilibrio regge; a 32 gradi vale circa 0,62 e il rover scivola.
:::
