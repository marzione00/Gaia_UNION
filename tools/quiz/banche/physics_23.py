# Banca di physics-23 «Corrente e circuiti» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('physics-23')
k = lambda *p: cerca(C, *p)

B = Banca('physics-23', 47, 'Fisica', 'base', 'Corrente e circuiti · modelli parametrici')
m = B.modello

m(
    'pf23-corrente',
    'corrente elettrica',
    [k('corrente elettrica')],
    'base',
    80,
    [
        vs('q', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240, 300]),
        vs('t', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]),
    ],
    [
        'abs(q)',
        'abs(t)',
        'abs(q-t)',
        'max(0,1-abs(q-round(q/t)*t))',
        'abs(q/t-q)',
        'abs(q/t-t)',
        'abs(q/t-q*t)',
        'abs(q/t-1)',
    ],
    'q/t',
    'risposta*t-q',
    'Attraverso una sezione passano \\({{q}}\\) coulomb in \\({{t}}\\) secondi. Quanto vale la corrente?',
    'La corrente è la carica per unità di tempo: \\({{q}}/{{t}}={{risposta}}\\) ampere.',
    format='\\({{valore}}\\ \\mathrm{A}\\)',
    distractors=[
        ('q*t', 'Carica e tempo si dividono.'),
        ('q', 'Quella è la carica, in coulomb.'),
        ('t', 'Quello è il tempo, in secondi.'),
        ('q/t*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf23-densita-corrente',
    'densità di corrente',
    [k('densità di corrente'), k('corrente elettrica')],
    'media',
    100,
    [vs('corr', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240]), vs('area', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
    [
        'abs(corr)',
        'abs(area)',
        'abs(corr-area)',
        'max(0,1-abs(corr-round(corr/area)*area))',
        'abs(corr/area-corr)',
        'abs(corr/area-area)',
        'abs(corr/area-corr*area)',
        'abs(corr/area-1)',
    ],
    'corr/area',
    'risposta*area-corr',
    'Un filo di sezione \\({{area}}\\) millimetri quadrati porta \\({{corr}}\\) ampere. Quanto vale la densità di corrente?',
    'La densità vale \\(J=I/A={{corr}}/{{area}}={{risposta}}\\) ampere al millimetro quadrato.',
    format='\\({{valore}}\\ \\mathrm{A/mm^2}\\)',
    distractors=[
        ('corr*area', 'Corrente e sezione si dividono.'),
        ('corr', 'Quella è la corrente, in ampere.'),
        ('area', 'Quella è la sezione, in millimetri quadrati.'),
        ('corr/area*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf23-velocita-deriva',
    'velocità di deriva',
    [k('velocità di deriva')],
    'alta',
    130,
    [vs('j', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 180, 240]), vs('nq', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
    [
        'abs(j)',
        'abs(nq)',
        'abs(j-nq)',
        'max(0,1-abs(j-round(j/nq)*nq))',
        'abs(j/nq-j)',
        'abs(j/nq-nq)',
        'abs(j/nq-j*nq)',
        'abs(j/nq-1)',
    ],
    'j/nq',
    'risposta*nq-j',
    'In un conduttore la densità di corrente vale \\({{j}}\\) unità e il prodotto fra densità dei portatori e carica elementare vale \\({{nq}}\\) nelle stesse unità. Quanto vale la velocità di deriva?',
    'La velocità di deriva vale \\(v=J/(nq)={{j}}/{{nq}}={{risposta}}\\): piccolissima, mentre il segnale elettrico corre quasi alla velocità della luce.',
    format='\\({{valore}}\\)',
    distractors=[
        ('j*nq', 'Densità di corrente e portatori si dividono.'),
        ('j', 'Quella è la densità di corrente.'),
        ('nq', 'Quello è il prodotto fra densità dei portatori e carica.'),
        ('j/nq*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf23-continuita',
    'equazione di continuità',
    [k('continuità')],
    'media',
    110,
    [
        vs('i1', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('i2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('i3', [2, 3, 4, 5, 6, 8, 10, 12]),
    ],
    ['abs(i1)', 'abs(i2)', 'abs(i3)', 'max(0,i1+i2-i3)', 'abs(i1+i2-i3-i1)', 'abs(i1+i2-i3-i2)', 'abs(i1-i2)'],
    'i1+i2-i3',
    'risposta-i1-i2+i3',
    'In un nodo entrano \\({{i1}}\\) e \\({{i2}}\\) ampere ed esce un ramo da \\({{i3}}\\). Quanta corrente porta il secondo ramo in uscita?',
    'La carica si conserva nel nodo: \\({{i1}}+{{i2}}-{{i3}}={{risposta}}\\) ampere.',
    format='\\({{valore}}\\ \\mathrm{A}\\)',
    distractors=[
        ('i1+i2+i3', 'Il ramo già noto porta via una parte della corrente entrante.'),
        ('i1+i2', 'Anche il primo ramo in uscita entra nel bilancio.'),
        ('i3', 'Quella è la corrente del ramo già noto.'),
        ('i1-i2+i3', 'Le due correnti entranti si sommano.'),
    ],
)

m(
    'pf23-ohm',
    'legge di Ohm',
    [k('legge di Ohm')],
    'base',
    90,
    [
        vs('volt', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240]),
        vs('res', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
    ],
    [
        'abs(volt)',
        'abs(res)',
        'abs(volt-res)',
        'max(0,1-abs(volt-round(volt/res)*res))',
        'abs(volt/res-volt)',
        'abs(volt/res-res)',
        'abs(volt/res-volt*res)',
        'abs(volt/res-1)',
    ],
    'volt/res',
    'risposta*res-volt',
    'Una resistenza di \\({{res}}\\) ohm sta sotto \\({{volt}}\\) volt. Quanta corrente la attraversa?',
    'La legge di Ohm dà \\(I=V/R={{volt}}/{{res}}={{risposta}}\\) ampere.',
    format='\\({{valore}}\\ \\mathrm{A}\\)',
    distractors=[
        ('volt*res', 'Tensione e resistenza si dividono.'),
        ('volt', 'Quella è la tensione, in volt.'),
        ('res', 'Quella è la resistenza, in ohm.'),
        ('volt/res*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf23-resistivita',
    'resistività',
    [k('resistività')],
    'media',
    120,
    [
        vs('rho', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]),
        vs('lung', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
        vs('area', [2, 3, 4, 5, 6, 8, 10]),
    ],
    [
        'abs(rho)',
        'abs(lung)',
        'abs(area)',
        'max(0,1-abs(rho*lung-round(rho*lung/area)*area))',
        'abs(rho*lung/area-rho*lung)',
        'abs(rho*lung/area-rho*area/lung)',
        'abs(rho*lung/area-rho)',
        'abs(rho*lung/area-lung)',
    ],
    'rho*lung/area',
    'risposta*area-rho*lung',
    'Un filo di resistività \\({{rho}}\\) unità, lungo \\({{lung}}\\) metri e di sezione \\({{area}}\\) millimetri quadrati. Quanto vale la sua resistenza, nelle stesse unità?',
    'La resistenza vale \\(\\rho L/A={{rho}}\\cdot{{lung}}/{{area}}={{risposta}}\\): cresce con la lunghezza e cala con la sezione.',
    format='\\({{valore}}\\ \\mathrm{\\Omega}\\)',
    distractors=[
        ('rho*lung', 'La sezione sta al denominatore.'),
        ('rho*area/lung', 'Lunghezza e sezione vanno scambiate nel rapporto.'),
        ('rho', 'Quella è la resistività, in unità del materiale.'),
        ('lung/area', 'Anche la resistività entra nel conto.'),
    ],
)

m(
    'pf23-serie-parallelo',
    'resistori in serie e in parallelo',
    [k('serie e in parallelo')],
    'alta',
    130,
    [
        vs('r1', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]),
        vs('r2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60]),
    ],
    [
        'abs(r1)',
        'abs(r2)',
        'max(0,1-abs(r1*r2-round(r1*r2/(r1+r2))*(r1+r2)))',
        'abs(r1*r2/(r1+r2)-r1-r2)',
        'abs(r1*r2/(r1+r2)-r1)',
        'abs(r1*r2/(r1+r2)-r2)',
        'abs(r1*r2/(r1+r2)-r1*r2)',
    ],
    'r1*r2/(r1+r2)',
    'risposta*(r1+r2)-r1*r2',
    'Due resistori di \\({{r1}}\\) e \\({{r2}}\\) ohm sono collegati in parallelo. Quanto vale la resistenza equivalente?',
    'In parallelo si sommano gli inversi: \\(R={{r1}}\\cdot{{r2}}/({{r1}}+{{r2}})={{risposta}}\\) ohm, minore di ciascuna.',
    format='\\({{valore}}\\ \\mathrm{\\Omega}\\)',
    distractors=[
        ('r1+r2', 'Quella è la resistenza equivalente in serie.'),
        ('r1*r2', 'Il prodotto va diviso per la somma.'),
        ('r1', 'In parallelo la resistenza scende sotto entrambe.'),
        ('r2', 'In parallelo la resistenza scende sotto entrambe.'),
    ],
)

m(
    'pf23-partitore',
    'partitore di tensione',
    [k('partitore')],
    'media',
    120,
    [
        vs('volt', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120]),
        vs('r1', [2, 3, 4, 5, 6, 8, 10, 12]),
        vs('r2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
    ],
    [
        'abs(volt)',
        'abs(r1)',
        'abs(r2)',
        'abs(r1-r2)',
        'max(0,1-abs(volt*r2-round(volt*r2/(r1+r2))*(r1+r2)))',
        'abs(volt*r2/(r1+r2)-volt*r1/(r1+r2))',
        'abs(volt*r2/(r1+r2)-volt)',
        'abs(volt*r2/(r1+r2)-volt/2)',
    ],
    'volt*r2/(r1+r2)',
    'risposta*(r1+r2)-volt*r2',
    'Un partitore con resistori di \\({{r1}}\\) e \\({{r2}}\\) ohm in serie sta sotto \\({{volt}}\\) volt. Quanta tensione cade sul secondo resistore?',
    'La tensione si ripartisce in proporzione alle resistenze: \\({{volt}}\\cdot{{r2}}/({{r1}}+{{r2}})={{risposta}}\\) volt.',
    format='\\({{valore}}\\ \\mathrm{V}\\)',
    distractors=[
        ('volt*r1/(r1+r2)', 'Quella è la tensione sul primo resistore.'),
        ('volt/2', 'La metà esatta vale soltanto per resistenze uguali.'),
        ('volt', 'La tensione si divide fra i due resistori.'),
        ('volt*r2', 'La somma delle resistenze sta al denominatore.'),
    ],
)

m(
    'pf23-kirchhoff',
    'leggi di Kirchhoff',
    [k('Kirchhoff')],
    'alta',
    130,
    [v('e1', -24, 24, 2), v('e2', -24, 24, 2), vs('res', [2, 3, 4, 6, 8, 12])],
    [
        'abs(e1)',
        'abs(e2)',
        'abs(res)',
        'abs(e1+e2)',
        'abs(e1-e2)',
        'max(0,1-abs(e1+e2-round((e1+e2)/res)*res))',
        'abs((e1+e2)/res-e1-e2)',
        'abs((e1+e2)/res-e1)',
        'abs((e1+e2)/res-e2)',
    ],
    '(e1+e2)/res',
    'risposta*res-e1-e2',
    'In una maglia due generatori danno \\({{e1}}\\) e \\({{e2}}\\) volt, contando positivo il verso scelto per la corrente, su una resistenza totale di \\({{res}}\\) ohm. Quanta corrente scorre?',
    'La seconda legge di Kirchhoff somma le forze elettromotrici e le cadute: \\(({{e1}}{{sign(e2)}})/{{res}}={{risposta}}\\) ampere.',
    format='\\({{valore}}\\ \\mathrm{A}\\)',
    distractors=[
        ('e1+e2', 'Quella è la somma delle forze elettromotrici, in volt.'),
        ('(e1-e2)/res', 'Le due tensioni si sommano, ciascuna con il proprio segno.'),
        ('e1/res', 'Anche il secondo generatore entra nella maglia.'),
        ('e2/res', 'Anche il primo generatore entra nella maglia.'),
    ],
)

m(
    'pf23-resistenza-interna',
    'forza elettromotrice e resistenza interna',
    [k('resistenza interna')],
    'alta',
    130,
    [
        vs('fem', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120]),
        vs('rint', [1, 2, 3, 4, 5, 6]),
        vs('rest', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
    ],
    [
        'abs(fem)',
        'abs(rint)',
        'abs(rest)',
        'max(0,1-abs(fem-round(fem/(rint+rest))*(rint+rest)))',
        'abs(fem/(rint+rest)-fem/rest)',
        'abs(fem/(rint+rest)-fem)',
        'abs(fem/(rint+rest)-fem/rint)',
    ],
    'fem/(rint+rest)',
    'risposta*(rint+rest)-fem',
    'Una pila di forza elettromotrice \\({{fem}}\\) volt ha resistenza interna \\({{rint}}\\) ohm e alimenta un carico da \\({{rest}}\\) ohm. Quanta corrente scorre nel circuito?',
    'La corrente vale \\(I=\\varepsilon/(r+R)={{fem}}/({{rint}}+{{rest}})={{risposta}}\\) ampere: la resistenza interna abbassa la corrente e la tensione ai morsetti.',
    format='\\({{valore}}\\ \\mathrm{A}\\)',
    distractors=[
        ('fem/rest', 'Anche la resistenza interna limita la corrente.'),
        ('fem/rint', 'Anche il carico esterno limita la corrente.'),
        ('fem', 'Quella è la forza elettromotrice, in volt.'),
        ('fem/(rint+rest)*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf23-joule',
    'potenza ed effetto Joule',
    [k('effetto Joule')],
    'media',
    110,
    [vs('corr', [2, 3, 4, 5, 6, 8, 10, 12]), vs('res', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30])],
    ['abs(corr)', 'abs(res)', 'abs(corr-1)', 'abs(res*corr*corr-res*corr)', 'abs(res*corr*corr-res)', 'abs(corr-2)'],
    'res*corr*corr',
    'risposta-res*corr*corr',
    'Una resistenza di \\({{res}}\\) ohm è attraversata da \\({{corr}}\\) ampere. Quanta potenza dissipa?',
    'L’effetto Joule dissipa \\(RI^2={{res}}\\cdot{{corr}}^2={{risposta}}\\) watt.',
    format='\\({{valore}}\\ \\mathrm{W}\\)',
    distractors=[
        ('res*corr', 'Quella è la tensione, in volt.'),
        ('res*corr*corr*2', 'La formula vale senza fattori.'),
        ('res', 'Quella è la resistenza, in ohm.'),
        ('corr*corr', 'Anche la resistenza entra nel conto.'),
    ],
)

m(
    'pf23-rc',
    'transitori RC',
    [k('transitori RC')],
    'alta',
    130,
    [vs('res', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), vs('cap', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(res)', 'abs(cap)', 'abs(res-cap)', 'abs(res*cap-res-cap)', 'abs(cap-2)', 'abs(res*cap-2*res)'],
    'res*cap',
    'risposta-res*cap',
    'Un circuito RC ha resistenza \\({{res}}\\) kiloohm e capacità \\({{cap}}\\) microfarad. Quanto vale la costante di tempo, in millisecondi?',
    'La costante di tempo vale \\(\\tau=RC={{res}}\\cdot{{cap}}={{risposta}}\\) millisecondi: dopo una costante il condensatore ha quasi due terzi della carica finale.',
    format='\\({{valore}}\\ \\mathrm{ms}\\)',
    distractors=[
        ('res+cap', 'Resistenza e capacità si moltiplicano.'),
        ('res', 'Quella è la resistenza, in kiloohm.'),
        ('cap', 'Quella è la capacità, in microfarad.'),
        ('res*cap/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf23-rl',
    'transitori RL',
    [k('transitori RL')],
    'alta',
    130,
    [vs('ind', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 180, 240]), vs('res', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    [
        'abs(ind)',
        'abs(res)',
        'abs(ind-res)',
        'max(0,1-abs(ind-round(ind/res)*res))',
        'abs(ind/res-ind*res)',
        'abs(ind/res-ind)',
        'abs(ind/res-res)',
        'abs(ind/res-1)',
    ],
    'ind/res',
    'risposta*res-ind',
    'Un circuito RL ha induttanza \\({{ind}}\\) millihenry e resistenza \\({{res}}\\) ohm. Quanto vale la costante di tempo, in millisecondi?',
    'La costante di tempo vale \\(\\tau=L/R={{ind}}/{{res}}={{risposta}}\\) millisecondi: più l’induttanza è grande, più lentamente la corrente sale.',
    format='\\({{valore}}\\ \\mathrm{ms}\\)',
    distractors=[
        ('ind*res', 'Induttanza e resistenza si dividono.'),
        ('ind', 'Quella è l’induttanza, in millihenry.'),
        ('res', 'Quella è la resistenza, in ohm.'),
        ('ind/res*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf23-rlc',
    'circuito RLC, impedenza e risonanza',
    [k('RLC')],
    'alta',
    140,
    [
        vs('xl', [3, 4, 5, 6, 8, 9, 12, 15, 16, 20, 21, 24, 28, 30, 35, 40]),
        vs('xc', [3, 4, 5, 6, 8, 9, 12, 15, 16, 20, 21, 24, 28, 30, 35, 40]),
        vs('res', [3, 4, 5, 6, 8, 9, 12, 15, 16, 20, 21, 24, 28, 30, 35, 40]),
    ],
    [
        'abs(xl)',
        'abs(xc)',
        'abs(res)',
        'abs(xl-xc)',
        'max(0,1-abs(res*res+(xl-xc)*(xl-xc)-round(sqrt(res*res+(xl-xc)*(xl-xc)))*round(sqrt(res*res+(xl-xc)*(xl-xc)))))',
        'abs(sqrt(res*res+(xl-xc)*(xl-xc))-res)',
        'abs(sqrt(res*res+(xl-xc)*(xl-xc))-abs(xl-xc))',
        'abs(sqrt(res*res+(xl-xc)*(xl-xc))-res-abs(xl-xc))',
    ],
    'sqrt(res*res+(xl-xc)*(xl-xc))',
    'risposta*risposta-res*res-(xl-xc)*(xl-xc)',
    'Un circuito RLC in serie ha resistenza \\({{res}}\\) ohm, reattanza induttiva \\({{xl}}\\) e capacitiva \\({{xc}}\\). Quanto vale l’impedenza?',
    'L’impedenza vale \\(\\sqrt{R^2+(X_L-X_C)^2}={{risposta}}\\) ohm, e alla risonanza le due reattanze si annullano lasciando la sola resistenza.',
    format='\\({{valore}}\\ \\mathrm{\\Omega}\\)',
    distractors=[
        ('res+abs(xl-xc)', 'Resistenza e reattanza si compongono con il teorema di Pitagora.'),
        ('res', 'La differenza fra le reattanze contribuisce all’impedenza.'),
        ('abs(xl-xc)', 'Anche la resistenza contribuisce all’impedenza.'),
        ('res+xl+xc', 'Le due reattanze si sottraggono fra loro.'),
    ],
)

m(
    'pf23-drude',
    'modello di Drude',
    [k('Drude')],
    'alta',
    140,
    [vs('tau', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('campo', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30])],
    ['abs(tau)', 'abs(campo)', 'abs(tau-campo)', 'abs(tau*campo-tau-campo)', 'abs(campo-2)', 'abs(tau*campo-2*tau)'],
    'tau*campo',
    'risposta-tau*campo',
    'Nel modello di Drude la velocità di deriva vale il prodotto fra tempo medio fra gli urti e campo, in unità scelte. Con tempo \\({{tau}}\\) e campo \\({{campo}}\\), quanto vale?',
    'La velocità di deriva vale \\({{tau}}\\cdot{{campo}}={{risposta}}\\) nelle unità scelte: gli urti limitano l’accelerazione dei portatori e danno la legge di Ohm.',
    format='\\({{valore}}\\)',
    distractors=[
        ('tau+campo', 'Tempo e campo si moltiplicano.'),
        ('tau', 'Quello è il tempo medio fra gli urti.'),
        ('campo', 'Quello è il campo applicato, nelle unità scelte.'),
        ('tau*campo/2', 'Il prodotto vale senza fattori.'),
    ],
    avanzato=True,
)

m(
    'pf23-sommerfeld',
    'gas di Fermi di Sommerfeld',
    [k('Sommerfeld')],
    'alta',
    150,
    [vs('ef', [2, 3, 4, 5, 6, 8, 10, 12]), vs('kt', [10, 20, 25, 40, 50, 100, 125, 200, 250, 500])],
    ['abs(ef)', 'abs(kt)', 'abs(ef-kt)', 'abs(ef*kt-ef-kt)', 'abs(kt-2)', 'abs(ef*kt-2*ef)'],
    'ef*kt',
    'risposta-ef*kt',
    'In un metallo l’energia di Fermi vale \\({{ef}}\\) elettronvolt e la temperatura dà \\(kT\\) pari a un \\({{kt}}\\)esimo di elettronvolt. Quante volte l’energia di Fermi supera \\(kT\\)?',
    'Il rapporto vale \\({{ef}}\\cdot{{kt}}={{risposta}}\\): soltanto gli elettroni entro \\(kT\\) dal livello di Fermi partecipano, e il calore specifico elettronico resta piccolo.',
    format='\\({{valore}}\\) volte',
    distractors=[
        ('ef+kt', 'I due valori si moltiplicano, perché uno è un inverso.'),
        ('ef', 'Quella è l’energia di Fermi, in elettronvolt.'),
        ('kt', 'Quello è il denominatore che esprime \\(kT\\) in elettronvolt.'),
        ('ef*kt/2', 'Il prodotto vale senza fattori.'),
    ],
    avanzato=True,
)

m(
    'pf23-plasma',
    'frequenza di plasma e profondità di pelle',
    [k('plasma')],
    'alta',
    150,
    [
        vs('fp', [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24, 25, 30, 36, 40, 50, 60]),
        vs('fat', [2, 3, 4, 5, 6, 8]),
    ],
    ['abs(fp)', 'abs(fat)', 'abs(fat-1)', 'abs(fp*fat-fp)', 'abs(fp*fat-fat)', 'abs(fp-1)'],
    'fp*fat',
    'risposta-fp*fat',
    'Un plasma ha frequenza di plasma \\({{fp}}\\) megahertz. Quanto vale se la densità di elettroni aumenta di un fattore pari al quadrato di \\({{fat}}\\)?',
    'La frequenza di plasma cresce con la radice della densità: la radice del fattore vale \\({{fat}}\\), quindi \\({{fp}}\\cdot{{fat}}={{risposta}}\\) megahertz; sotto quella frequenza l’onda resta riflessa.',
    format='\\({{valore}}\\ \\mathrm{MHz}\\)',
    distractors=[
        ('fp/fat', 'Una densità maggiore alza la frequenza di plasma.'),
        ('fp', 'La densità diversa cambia la frequenza.'),
        ('fat', 'Quello è il fattore di crescita.'),
        ('fp*fat*fat', 'Il fattore entra una volta sola.'),
    ],
    avanzato=True,
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-23')
