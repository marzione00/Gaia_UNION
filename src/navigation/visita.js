/** The first visit (1.93.0): three steps for each of three profiles, student, teacher and curious visitor. Each step
 * frames one control of the bar at the top (`target`, the id of a button; `phone` on phones, where the pages are in
 * the menu) and says what it is for. src/app.js draws the steps over the page; the choice of the profile and the
 * end of the visit are kept in the preferences of the diary. */
export const PROFILES = Object.freeze({ studente: 'Studente', docente: 'Docente', curioso: 'Curioso' });
export const TOURS = Object.freeze({
    studente: [
        { title: 'Cerca e riprendi', text: 'CERCA trova unità, capitoli, moduli, luoghi e specie scrivendone il nome. RIPRENDI riapre l’ultima cosa che stavi studiando, alla sezione dove eri arrivato.', target: 'site-search', phone: 'site-search' },
        { title: 'Studia in ordine', text: 'In PERCORSI le unità di ogni disciplina sono messe in fila, ciascuna con lezione, laboratorio e verifica. I percorsi tematici legano moduli di pianeti diversi sulla stessa idea.', target: 'nav-paths', phone: 'menu' },
        { title: 'Leggi sui pianeti', text: 'Ogni pianeta ospita moduli ambientati nei suoi luoghi. La biblioteca li elenca tutti; sulla superficie colonne di luce dorata segnano i luoghi dei moduli ancora da leggere.', target: 'nav-moduli', phone: 'menu' }
    ],
    docente: [
        { title: 'Il programma', text: 'ARGOMENTI elenca le 125 unità per disciplina. Ogni unità rimanda al capitolo del libro o alle pagine della dispensa originale da cui nasce.', target: 'nav-catalogue', phone: 'menu' },
        { title: 'Materiali per la classe', text: 'La biblioteca dei moduli filtra per disciplina, livello, durata e tipo: capitoli di campo, esperimenti, letture di dati, dialoghi e banche di problemi con le soluzioni.', target: 'nav-moduli', phone: 'menu' },
        { title: 'Itinerari e laboratori', text: 'PERCORSI propone itinerari di alcune ore, quasi tutti fra matematica e fisica; LABORATORI raccoglie i modelli da esplorare con la classe cambiando i parametri.', target: 'nav-paths', phone: 'menu' }
    ],
    curioso: [
        { title: 'La mappa', text: 'Ogni braccio della galassia è una disciplina e ogni esagono un’area. Scegline una, entra nel suo sistema e scendi verso un pianeta.', target: 'nav-galaxy', phone: 'menu' },
        { title: 'Atterra ed esplora', text: 'Su ogni pianeta puoi camminare, guidare un rover, accendere lo zaino a reazione e registrare nel diario le specie e i luoghi che incontri.', target: 'nav-journal', phone: 'menu' },
        { title: 'Cerca qualcosa di preciso', text: 'CERCA trova anche le specie e i luoghi dei pianeti: prova con «felce» o con «faro», e il risultato ti porta sul posto.', target: 'site-search', phone: 'site-search' }
    ]
});
/** The control framed by a step: on phones the one named for them. */
export const tourTarget = (step, phone) => phone ? step.phone || step.target : step.target;
