# Banca di physics-22 «Potenziale elettrico e condensatori» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, v, vs

C = carta('physics-22')
k = lambda *p: cerca(C, *p)

B = Banca('physics-22', 46, 'Fisica', 'base', 'Potenziale elettrico e condensatori · modelli parametrici')
m = B.modello

m(
    'pf22-lavoro-campo',
    'lavoro del campo',
    [k('lavoro del campo')],
    'media',
    100,
    [vs('q', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('dv', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30])],
    ['abs(q)', 'abs(dv)', 'abs(q-dv)', 'abs(q*dv-q-dv)', 'abs(dv-2)', 'abs(q*dv-2*q)'],
    'q*dv',
    'risposta-q*dv',
    'Una carica di \\({{q}}\\) microcoulomb si sposta fra due punti con \\({{dv}}\\) volt di differenza di potenziale, scendendo verso il potenziale minore. Quanto lavoro compie il campo?',
    'Il lavoro del campo vale \\(W=q\\Delta V={{q}}\\cdot{{dv}}={{risposta}}\\) microjoule, e dipende dai due estremi invece che dal percorso.',
    format='\\({{valore}}\\ \\mathrm{\\mu J}\\)',
    distractors=[
        ('q+dv', 'Carica e differenza di potenziale si moltiplicano.'),
        ('q', 'Quella è la carica, in microcoulomb.'),
        ('dv', 'Quella è la differenza di potenziale, in volt.'),
        ('q*dv/2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf22-energia-potenziale',
    'energia potenziale elettrica',
    [k('energia potenziale elettrica'), k('potenziale e differenza')],
    'media',
    100,
    [vs('q', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25]), vs('pot', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50])],
    ['abs(q)', 'abs(pot)', 'abs(q-pot)', 'abs(q*pot-q-pot)', 'abs(pot-2)', 'abs(q*pot-2*q)'],
    'q*pot',
    'risposta-q*pot',
    'Una carica di \\({{q}}\\) microcoulomb sta in un punto a potenziale \\({{pot}}\\) volt. Quanto vale la sua energia potenziale elettrica?',
    'L’energia potenziale vale \\(U=qV={{q}}\\cdot{{pot}}={{risposta}}\\) microjoule.',
    format='\\({{valore}}\\ \\mathrm{\\mu J}\\)',
    distractors=[
        ('q+pot', 'Carica e potenziale si moltiplicano.'),
        ('q', 'Quella è la carica, in microcoulomb.'),
        ('pot', 'Quello è il potenziale, in volt.'),
        ('q*pot*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf22-differenza-potenziale',
    'potenziale e differenza di potenziale',
    [k('potenziale e differenza')],
    'base',
    90,
    [v('va', -60, 60, 5), v('vb', -60, 60, 5)],
    ['abs(va)', 'abs(vb)', 'abs(va-vb)', 'abs(va+vb)', 'abs(va-vb-va)', 'abs(va-vb-vb)'],
    'va-vb',
    'risposta-va+vb',
    'Due punti stanno a \\({{va}}\\) e \\({{vb}}\\) volt. Quanto vale la differenza di potenziale fra il primo e il secondo?',
    'La differenza vale \\({{va}}-({{vb}})={{risposta}}\\) volt, e decide il lavoro per unità di carica fra i due punti.',
    format='\\({{valore}}\\ \\mathrm{V}\\)',
    distractors=[
        ('va+vb', 'La differenza sottrae il secondo potenziale al primo.'),
        ('vb-va', 'L’ordine dei due punti decide il segno.'),
        ('va', 'Anche il secondo punto entra nella differenza.'),
        ('vb', 'Anche il primo punto entra nella differenza.'),
    ],
)

m(
    'pf22-potenziale-puntiforme',
    'potenziale di cariche puntiformi',
    [k('cariche puntiformi')],
    'media',
    110,
    [vs('v0', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 144, 180, 240, 360]), vs('fat', [2, 3, 4, 5, 6])],
    [
        'abs(v0)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(v0-round(v0/fat)*fat))',
        'abs(v0/fat-v0/(fat*fat))',
        'abs(v0/fat-v0)',
        'abs(v0/fat-fat)',
    ],
    'v0/fat',
    'risposta*fat-v0',
    'Il potenziale di una carica puntiforme vale \\({{v0}}\\) volt a una certa distanza. Quanto vale a una distanza \\({{fat}}\\) volte maggiore?',
    'Il potenziale di una carica puntiforme va come l’inverso della distanza: \\({{v0}}/{{fat}}={{risposta}}\\) volt, mentre il campo cala con il quadrato.',
    format='\\({{valore}}\\ \\mathrm{V}\\)',
    distractors=[
        ('v0/(fat*fat)', 'L’inverso del quadrato vale per il campo.'),
        ('v0', 'Il potenziale cala allontanandosi dalla carica.'),
        ('v0*fat', 'Il potenziale cala allontanandosi dalla carica.'),
        ('v0*fat*fat', 'Il potenziale cala allontanandosi dalla carica.'),
    ],
)

m(
    'pf22-equipotenziali',
    'superfici equipotenziali',
    [k('equipotenziali'), k('potenziale e differenza')],
    'media',
    100,
    [vs('pot', [10, 12, 15, 20, 24, 30, 40, 50, 60, 80, 100]), vs('q', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(pot)', 'abs(q)', 'abs(pot-q)', 'abs(pot*q-pot-q)', 'abs(q-2)'],
    '0*pot*q',
    'risposta',
    'Una carica di \\({{q}}\\) microcoulomb si sposta lungo una superficie equipotenziale a \\({{pot}}\\) volt. Quanto lavoro compie il campo elettrico?',
    'Lungo una superficie equipotenziale la differenza di potenziale resta nulla, quindi il lavoro vale \\({{risposta}}\\) microjoule e il campo resta perpendicolare al cammino.',
    format='\\({{valore}}\\ \\mathrm{\\mu J}\\)',
    distractors=[
        ('q*pot', 'Lungo una superficie equipotenziale il potenziale resta lo stesso.'),
        ('pot', 'Quello è il potenziale, in volt.'),
        ('q', 'Quella è la carica, in microcoulomb.'),
        ('q*pot/2', 'Lungo una superficie equipotenziale il potenziale resta lo stesso.'),
    ],
)

m(
    'pf22-campo-gradiente',
    'campo come gradiente del potenziale',
    [k('gradiente del potenziale')],
    'media',
    110,
    [vs('dv', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240]), vs('d', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
    [
        'abs(dv)',
        'abs(d)',
        'abs(dv-d)',
        'max(0,1-abs(dv-round(dv/d)*d))',
        'abs(dv/d-dv)',
        'abs(dv/d-d)',
        'abs(dv/d-dv*d)',
        'abs(dv/d-1)',
    ],
    'dv/d',
    'risposta*d-dv',
    'Fra due piastre distanti \\({{d}}\\) millimetri corrono \\({{dv}}\\) volt. Quanto vale il campo elettrico uniforme fra loro, in kilovolt al metro?',
    'Il campo è il gradiente del potenziale: \\({{dv}}/{{d}}={{risposta}}\\) kilovolt al metro, diretto verso i potenziali minori.',
    format='\\({{valore}}\\ \\mathrm{kV/m}\\)',
    distractors=[
        ('dv*d', 'Differenza di potenziale e distanza si dividono.'),
        ('dv', 'Quella è la differenza di potenziale, in volt.'),
        ('d', 'Quella è la distanza, in millimetri.'),
        ('dv/d*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf22-elettronvolt',
    'elettronvolt',
    [k('elettronvolt')],
    'base',
    90,
    [vs('carica', [1, 2, 3, 4, 5, 6, 8, 10, 12, 20]), vs('volt', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 50, 100])],
    [
        'abs(carica)',
        'abs(volt)',
        'abs(carica-volt)',
        'abs(carica*volt-carica-volt)',
        'abs(volt-2)',
        'abs(carica*volt-2*carica)',
    ],
    'carica*volt',
    'risposta-carica*volt',
    'Uno ione con carica pari a \\({{carica}}\\) volte quella elementare attraversa una differenza di potenziale di \\({{volt}}\\) volt. Quanta energia acquista, in elettronvolt?',
    'Un elettronvolt è l’energia di una carica elementare attraverso un volt, quindi qui \\({{carica}}\\cdot{{volt}}={{risposta}}\\) elettronvolt.',
    format='\\({{valore}}\\ \\mathrm{eV}\\)',
    distractors=[
        ('volt', 'Anche la carica dello ione entra nel conto.'),
        ('carica', 'Anche la differenza di potenziale entra nel conto.'),
        ('carica+volt', 'Carica e differenza di potenziale si moltiplicano.'),
        ('carica*volt*2', 'Il prodotto vale senza fattori.'),
    ],
)

m(
    'pf22-potere-punte',
    'conduttori in equilibrio e potere delle punte',
    [k('potere delle punte')],
    'alta',
    120,
    [
        vs('e0', [10, 12, 15, 20, 24, 30, 40, 50, 60]),
        vs('r1', [2, 3, 4, 5, 6, 8, 10, 12]),
        vs('r2', [1, 2, 3, 4, 5, 6]),
    ],
    [
        'abs(e0)',
        'abs(r1)',
        'abs(r2)',
        'max(0,r1-r2)',
        'max(0,1-abs(e0*r1-round(e0*r1/r2)*r2))',
        'abs(e0*r1/r2-e0)',
        'abs(e0*r1/r2-e0*r2/r1)',
        'abs(e0*r1/r2-r1)',
    ],
    'e0*r1/r2',
    'risposta*r2-e0*r1',
    'Due sfere conduttrici collegate, di raggio \\({{r1}}\\) e \\({{r2}}\\) centimetri, stanno allo stesso potenziale; sulla prima il campo superficiale vale \\({{e0}}\\) kilovolt al metro. Quanto vale sulla seconda?',
    'A potenziale uguale il campo superficiale va come l’inverso del raggio: \\({{e0}}\\cdot{{r1}}/{{r2}}={{risposta}}\\) kilovolt al metro, ed è questo il potere delle punte.',
    format='\\({{valore}}\\ \\mathrm{kV/m}\\)',
    distractors=[
        ('e0*r2/r1', 'Sulla sfera più piccola il campo risulta più intenso.'),
        ('e0', 'I due raggi diversi danno campi diversi.'),
        ('e0*r1', 'Il raggio della seconda sfera sta al denominatore.'),
        ('e0*2', 'Il rapporto fra i raggi decide il fattore.'),
    ],
)

m(
    'pf22-capacita',
    'capacità',
    [k('capacità')],
    'base',
    90,
    [vs('q', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240]), vs('volt', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
    [
        'abs(q)',
        'abs(volt)',
        'abs(q-volt)',
        'max(0,1-abs(q-round(q/volt)*volt))',
        'abs(q/volt-q)',
        'abs(q/volt-volt)',
        'abs(q/volt-q*volt)',
        'abs(q/volt-1)',
    ],
    'q/volt',
    'risposta*volt-q',
    'Un condensatore porta \\({{q}}\\) nanocoulomb con \\({{volt}}\\) volt fra le armature. Quanto vale la sua capacità?',
    'La capacità vale \\(C=Q/V={{q}}/{{volt}}={{risposta}}\\) nanofarad, e dipende dalla geometria invece che dalla carica.',
    format='\\({{valore}}\\ \\mathrm{nF}\\)',
    distractors=[
        ('q*volt', 'Carica e tensione si dividono.'),
        ('q', 'Quella è la carica, in nanocoulomb.'),
        ('volt', 'Quella è la tensione, in volt.'),
        ('q/volt*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf22-condensatore-piano',
    'condensatore piano',
    [k('condensatore piano'), k('capacità')],
    'media',
    120,
    [
        vs('c0', [12, 18, 24, 30, 36, 48, 60, 72, 90, 96, 120, 144, 180, 192, 240, 288, 360, 480, 600, 720]),
        vs('fat', [2, 3, 4, 5, 6, 8, 10, 12]),
    ],
    [
        'abs(c0)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(c0-round(c0/fat)*fat))',
        'abs(c0/fat-c0*fat)',
        'abs(c0/fat-c0)',
        'abs(c0/fat-fat)',
    ],
    'c0/fat',
    'risposta*fat-c0',
    'Un condensatore piano ha capacità \\({{c0}}\\) picofarad. Quanto vale se la distanza fra le armature diventa \\({{fat}}\\) volte maggiore, a parità di superficie?',
    'La capacità di un condensatore piano va come l’inverso della distanza: \\({{c0}}/{{fat}}={{risposta}}\\) picofarad.',
    format='\\({{valore}}\\ \\mathrm{pF}\\)',
    distractors=[
        ('c0*fat', 'Allontanare le armature abbassa la capacità.'),
        ('c0', 'La distanza diversa cambia la capacità.'),
        ('c0/(fat*fat)', 'La capacità va come l’inverso della sola distanza.'),
        ('fat', 'Quello è il fattore di allontanamento.'),
    ],
)

m(
    'pf22-serie-parallelo',
    'condensatori in serie e in parallelo',
    [k('serie e in parallelo')],
    'alta',
    130,
    [
        vs('c1', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]),
        vs('c2', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60]),
    ],
    [
        'abs(c1)',
        'abs(c2)',
        'max(0,1-abs(c1*c2-round(c1*c2/(c1+c2))*(c1+c2)))',
        'abs(c1*c2/(c1+c2)-c1-c2)',
        'abs(c1*c2/(c1+c2)-c1)',
        'abs(c1*c2/(c1+c2)-c2)',
        'abs(c1*c2/(c1+c2)-c1*c2)',
    ],
    'c1*c2/(c1+c2)',
    'risposta*(c1+c2)-c1*c2',
    'Due condensatori di \\({{c1}}\\) e \\({{c2}}\\) nanofarad vengono collegati in serie. Quanto vale la capacità equivalente?',
    'In serie si sommano gli inversi: \\(C={{c1}}\\cdot{{c2}}/({{c1}}+{{c2}})={{risposta}}\\) nanofarad, minore di ciascuna delle due.',
    format='\\({{valore}}\\ \\mathrm{nF}\\)',
    distractors=[
        ('c1+c2', 'Quella è la capacità equivalente in parallelo.'),
        ('c1*c2', 'Il prodotto va diviso per la somma.'),
        ('c1', 'In serie la capacità scende sotto entrambe.'),
        ('c2', 'In serie la capacità scende sotto entrambe.'),
    ],
)

m(
    'pf22-energia-condensatore',
    'energia del condensatore',
    [k('energia del condensatore')],
    'media',
    120,
    [vs('cap', [2, 4, 6, 8, 10, 12, 16, 20, 24, 30, 40, 50]), vs('volt', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    [
        'abs(cap)',
        'abs(volt)',
        'abs(volt-1)',
        'max(0,1-abs(cap*volt*volt-round(cap*volt*volt/2)*2))',
        'abs(cap*volt*volt/2-cap*volt)',
        'abs(cap*volt*volt/2-cap*volt*volt)',
        'abs(cap*volt*volt/2-cap)',
    ],
    'cap*volt*volt/2',
    'risposta*2-cap*volt*volt',
    'Un condensatore da \\({{cap}}\\) nanofarad è carico a \\({{volt}}\\) volt. Quanta energia immagazzina, in nanojoule?',
    'L’energia vale \\(CV^2/2={{cap}}\\cdot{{volt}}^2/2={{risposta}}\\) nanojoule.',
    format='\\({{valore}}\\ \\mathrm{nJ}\\)',
    distractors=[
        ('cap*volt*volt', 'Il fattore un mezzo accompagna l’energia del condensatore.'),
        ('cap*volt', 'Quella è la carica, in nanocoulomb.'),
        ('cap*volt/2', 'La tensione entra al quadrato.'),
        ('volt*volt/2', 'Anche la capacità entra nel conto.'),
    ],
)

m(
    'pf22-densita-energia',
    'densità di energia del campo elettrico',
    [k('densità di energia')],
    'alta',
    130,
    [vs('u0', [2, 4, 5, 8, 10, 16, 20, 25, 40, 50, 80, 100]), vs('fat', [2, 3, 4, 5])],
    ['abs(u0)', 'abs(fat)', 'abs(fat-1)', 'abs(u0*fat*fat-u0*fat)', 'abs(u0*fat*fat-u0)', 'abs(u0-1)'],
    'u0*fat*fat',
    'risposta-u0*fat*fat',
    'In una regione la densità di energia del campo elettrico vale \\({{u0}}\\) millijoule al metro cubo. Quanto vale se il campo diventa \\({{fat}}\\) volte più intenso?',
    'La densità di energia va con il quadrato del campo: \\({{u0}}\\cdot{{fat}}^2={{risposta}}\\) millijoule al metro cubo.',
    format='\\({{valore}}\\ \\mathrm{mJ/m^3}\\)',
    distractors=[
        ('u0*fat', 'Il campo entra al quadrato.'),
        ('u0', 'Un campo diverso cambia la densità di energia.'),
        ('u0*fat*fat*fat', 'L’esponente vale due.'),
        ('fat', 'Quello è il fattore di crescita del campo.'),
    ],
)

m(
    'pf22-dielettrico',
    'dielettrici e costante dielettrica',
    [k('dielettrici')],
    'media',
    120,
    [vs('c0', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), vs('kappa', [2, 3, 4, 5, 6, 8, 10])],
    ['abs(c0)', 'abs(kappa)', 'abs(kappa-1)', 'abs(c0*kappa-c0)', 'abs(c0*kappa-kappa)', 'abs(c0-1)'],
    'c0*kappa',
    'risposta-c0*kappa',
    'Un condensatore da \\({{c0}}\\) nanofarad viene riempito con un dielettrico di costante relativa \\({{kappa}}\\). Quanto vale la nuova capacità?',
    'Il dielettrico moltiplica la capacità per la costante relativa: \\({{c0}}\\cdot{{kappa}}={{risposta}}\\) nanofarad.',
    format='\\({{valore}}\\ \\mathrm{nF}\\)',
    distractors=[
        ('c0/kappa', 'Il dielettrico alza la capacità.'),
        ('c0', 'Il dielettrico cambia la capacità.'),
        ('kappa', 'Quella è la costante dielettrica relativa.'),
        ('c0+kappa', 'La costante relativa moltiplica la capacità.'),
    ],
)

m(
    'pf22-polarizzazione',
    'polarizzazione e campo di spostamento',
    [k('polarizzazione')],
    'alta',
    130,
    [vs('e0', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 180, 240]), vs('kappa', [2, 3, 4, 5, 6])],
    [
        'abs(e0)',
        'abs(kappa)',
        'abs(kappa-1)',
        'max(0,1-abs(e0-round(e0/kappa)*kappa))',
        'abs(e0/kappa-e0)',
        'abs(e0/kappa-kappa)',
        'abs(e0/kappa-e0*kappa)',
    ],
    'e0/kappa',
    'risposta*kappa-e0',
    'Un campo di \\({{e0}}\\) kilovolt al metro entra in un dielettrico di costante relativa \\({{kappa}}\\). Quanto vale il campo dentro il materiale?',
    'La polarizzazione del materiale indebolisce il campo: \\({{e0}}/{{kappa}}={{risposta}}\\) kilovolt al metro, mentre il campo di spostamento resta quello di prima.',
    format='\\({{valore}}\\ \\mathrm{kV/m}\\)',
    distractors=[
        ('e0*kappa', 'Il dielettrico indebolisce il campo al proprio interno.'),
        ('e0', 'Il dielettrico cambia il campo interno.'),
        ('kappa', 'Quella è la costante dielettrica relativa.'),
        ('e0/kappa*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf22-rigidita',
    'rigidità dielettrica e scarica nei gas',
    [k('rigidità dielettrica')],
    'media',
    120,
    [vs('rigid', [3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), vs('d', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(rigid)', 'abs(d)', 'abs(rigid-d)', 'abs(rigid*d-rigid-d)', 'abs(d-2)', 'abs(rigid*d-2*rigid)'],
    'rigid*d',
    'risposta-rigid*d',
    'Un isolante ha rigidità dielettrica \\({{rigid}}\\) kilovolt al millimetro e spessore \\({{d}}\\) millimetri. Quale tensione sopporta prima della scarica?',
    'La tensione di scarica vale rigidità per spessore: \\({{rigid}}\\cdot{{d}}={{risposta}}\\) kilovolt.',
    format='\\({{valore}}\\ \\mathrm{kV}\\)',
    distractors=[
        ('rigid+d', 'Rigidità e spessore si moltiplicano.'),
        ('rigid', 'Quella è la rigidità, in kilovolt al millimetro.'),
        ('d', 'Quello è lo spessore, in millimetri.'),
        ('rigid*d/2', 'Il prodotto vale senza fattori.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-22')
