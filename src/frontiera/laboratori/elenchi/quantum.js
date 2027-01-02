/** I laboratori di Quantumbra, la galassia quantistica. */
export const QUANTUM = {
    bloch: {
        nome: 'Sfera di Bloch',
        galassia: 'quantum',
        stazione: 'qubit',
        testo: 'Muovi un qubit sulla sfera, ruotalo con le porte e misuralo lungo tre assi.',
        apri: () => import('../bloch.js')
    },
    circuiti: {
        nome: 'Circuiti quantistici',
        galassia: 'quantum',
        stazione: 'porte-a-piu-qubit',
        testo: 'Posa le porte su otto qubit al massimo e osserva ampiezze, fasi, sfera di Bloch e misure.',
        apri: () => import('../circuiti.js')
    },
    fenditure: {
        nome: 'Interferenza',
        galassia: 'quantum',
        stazione: 'doppia-fenditura-e-ampiezze',
        testo: 'Manda elettroni verso due fenditure uno alla volta, somma le frecce di ogni strada, chiudi un braccio di un interferometro, trova un oggetto senza toccarlo.',
        banco: [
            ['Doppia fenditura', 'doppia-fenditura-e-ampiezze-1'],
            ['Somma delle ampiezze', 'doppia-fenditura-e-ampiezze-2'],
            ['Interferometro di Mach-Zehnder', 'doppia-fenditura-e-ampiezze-3'],
            ['Misura senza interazione', 'doppia-fenditura-e-ampiezze-4']
        ],
        apri: () => import('../fenditure.js')
    },
    misura: {
        nome: 'Misura quantistica',
        galassia: 'quantum',
        stazione: 'misura-e-regola-di-born',
        testo: 'Misura un qubit di un registro, metti filtri in fila, distingui due stati vicini, prova a copiare uno stato.',
        banco: [
            ['Misura di un qubit in un registro', 'misura-e-regola-di-born-1'],
            ['Misure successive', 'misura-e-regola-di-born-2'],
            ['Discriminazione di due stati', 'misura-e-regola-di-born-3'],
            ['Copia di uno stato', 'misura-e-regola-di-born-4']
        ],
        apri: () => import('../misura.js')
    },
    grandezze: {
        nome: 'Osservabili',
        galassia: 'quantum',
        stazione: 'osservabili-e-autovalori',
        testo: 'Leggi i due valori di una grandezza, metti tre strumenti in fila, confronta due scarti con il loro limite, spingi un qubit con un’onda.',
        banco: [
            ['Letture e valore medio', 'osservabili-e-autovalori-1'],
            ['Misure in successione', 'osservabili-e-autovalori-3'],
            ['Relazione di indeterminazione', 'osservabili-e-autovalori-3', 'incertezza'],
            ['Oscillazioni di Rabi', 'osservabili-e-autovalori-4']
        ],
        apri: () => import('../grandezze.js')
    },
    coppie: {
        nome: 'Entanglement',
        galassia: 'quantum',
        stazione: 'sistemi-composti-ed-entanglement',
        testo: 'Riempi una tabella di quattro ampiezze, gira due strumenti lontani, gioca con una coppia intrecciata, cerca sei risposte decise in anticipo.',
        banco: [
            ['Stato di due qubit', 'sistemi-composti-ed-entanglement-1'],
            ['Correlazioni fra strumenti lontani', 'sistemi-composti-ed-entanglement-3'],
            ['Gioco CHSH', 'sistemi-composti-ed-entanglement-4'],
            ['Stato GHZ', 'sistemi-composti-ed-entanglement-4', 'tre']
        ],
        apri: () => import('../coppie.js')
    },
    giri: {
        nome: 'Porte a un qubit',
        galassia: 'quantum',
        stazione: 'porte-a-un-qubit',
        testo: 'Applica la stessa porta più volte, costruisci una matrice da un asse e un angolo, raggiungi una porta con tre manopole, correggi una spinta sbagliata.',
        banco: [
            ['Ripetizione di una porta', 'porte-a-un-qubit-1'],
            ['Asse, angolo, matrice', 'porte-a-un-qubit-2'],
            ['Decomposizione in tre rotazioni', 'porte-a-un-qubit-3'],
            ['Impulsi composti', 'porte-a-un-qubit-4']
        ],
        apri: () => import('../giri.js')
    },
    registro: {
        nome: 'Porte a più qubit',
        galassia: 'quantum',
        stazione: 'porte-a-piu-qubit',
        testo: 'Segui otto configurazioni attraverso un circuito, guarda chi cambia sotto un CNOT, dimentica uno scarto, scrivi tutti i valori di una funzione.',
        banco: [
            ['Permutazione delle configurazioni', 'porte-a-piu-qubit-1'],
            ['Rinculo di fase', 'porte-a-piu-qubit-2'],
            ['Annullamento del calcolo', 'porte-a-piu-qubit-3'],
            ['Parallelismo quantistico', 'porte-a-piu-qubit-4']
        ],
        apri: () => import('../registro.js')
    },
    officina: {
        nome: 'Compilazione dei circuiti',
        galassia: 'quantum',
        stazione: 'universalita-e-compilazione',
        testo: 'Avvicinati a una porta con parole di H e T, smonta una porta controllata, accorcia un circuito, portalo su una macchina vera, segui i segni finché si può.',
        banco: [
            ['Approssimazione con H, S e T', 'universalita-e-compilazione-1'],
            ['Porta controllata', 'universalita-e-compilazione-2'],
            ['Semplificazione di un circuito', 'universalita-e-compilazione-3'],
            ['Collegamenti fra qubit', 'universalita-e-compilazione-3', 'mappa'],
            ['Formalismo degli stabilizzatori', 'universalita-e-compilazione-4']
        ],
        apri: () => import('../officina.js')
    },
    esecuzioni: {
        nome: 'Programmazione quantistica',
        galassia: 'quantum',
        stazione: 'programmazione-in-qiskit-e-q',
        testo: 'Scrivi un programma e guarda il circuito che costruisce, confronta tre linguaggi, conta quante esecuzioni servono, ripeti un esperimento con i suoi guasti.',
        banco: [
            ['Costruzione di un circuito', 'programmazione-in-qiskit-e-q-1'],
            ['Qiskit, Q# e OpenQASM', 'programmazione-in-qiskit-e-q-2'],
            ['Frequenze e incertezza', 'programmazione-in-qiskit-e-q-3'],
            ['Esperimento con guasti', 'programmazione-in-qiskit-e-q-4']
        ],
        apri: () => import('../esecuzioni.js')
    },
    oracolo: {
        nome: 'Algoritmi con oracolo',
        galassia: 'quantum',
        stazione: 'deutsch-jozsa-e-bernstein-vazirani',
        testo: 'Interroga una scatola chiusa: scopri con una domanda se due risposte sono uguali, se una funzione è costante, qual è un numero segreto, e con poche letture un periodo nascosto.',
        banco: [
            ['Algoritmo di Deutsch', 'deutsch-jozsa-e-bernstein-vazirani-1'],
            ['Algoritmo di Deutsch-Jozsa', 'deutsch-jozsa-e-bernstein-vazirani-2'],
            ['Algoritmo di Bernstein-Vazirani', 'deutsch-jozsa-e-bernstein-vazirani-3'],
            ['Algoritmo di Simon', 'deutsch-jozsa-e-bernstein-vazirani-4']
        ],
        apri: () => import('../oracolo.js')
    },
    ricerca: {
        nome: 'Algoritmo di Grover',
        galassia: 'quantum',
        stazione: 'algoritmo-di-grover',
        testo: 'Ribalta le ampiezze attorno alla media, gira una freccia fino alla verticale, trasforma una formula in una scatola, cerca il punto in cui conviene.',
        banco: [
            ['Inversione rispetto alla media', 'algoritmo-di-grover-1'],
            ['Rotazione nel piano', 'algoritmo-di-grover-2'],
            ['Oracolo di una formula', 'algoritmo-di-grover-3'],
            ['Confronto con il calcolo ordinario', 'algoritmo-di-grover-4']
        ],
        apri: () => import('../ricerca.js')
    },
    trasformata: {
        nome: 'Trasformata di Fourier quantistica',
        galassia: 'quantum',
        stazione: 'trasformata-di-fourier-quantistica',
        testo: 'Trasforma un ritmo in un pettine di picchi, leggi le lancette di sedici termini e di quattro qubit, percorri il circuito una porta alla volta, somma due numeri con le fasi.',
        banco: [
            ['Stati periodici', 'trasformata-di-fourier-quantistica-1'],
            ['Forma a prodotto', 'trasformata-di-fourier-quantistica-2'],
            ['Circuito della trasformata', 'trasformata-di-fourier-quantistica-3'],
            ['Addizionatore di Draper', 'trasformata-di-fourier-quantistica-4']
        ],
        apri: () => import('../trasformata.js')
    },
    fase: {
        nome: 'Stima di fase',
        galassia: 'quantum',
        stazione: 'stima-di-fase',
        testo: 'Trasforma un angolo in una probabilità, leggine le cifre una alla volta, guarda le letture addensarsi attorno al valore vero, separa più livelli in uno stato.',
        banco: [
            ['Prova di Hadamard', 'stima-di-fase-1'],
            ['Stima iterativa delle cifre', 'stima-di-fase-2'],
            ['Distribuzione delle letture', 'stima-di-fase-3'],
            ['Sovrapposizione di stati propri', 'stima-di-fase-4']
        ],
        apri: () => import('../fase.js')
    },
    periodo: {
        nome: 'Algoritmo di Shor',
        galassia: 'quantum',
        stazione: 'algoritmo-di-shor',
        testo: 'Guarda le potenze di un numero ripetersi, leggi i picchi che il periodo lascia nella trasformata, ricavalo con le frazioni continue, misura quanto costa una chiave vera.',
        banco: [
            ['Periodo delle potenze', 'algoritmo-di-shor-1'],
            ['Trasformata e picchi', 'algoritmo-di-shor-2'],
            ['Frazioni continue', 'algoritmo-di-shor-3'],
            ['Risorse per una chiave RSA', 'algoritmo-di-shor-4']
        ],
        apri: () => import('../periodo.js')
    },
    miscele: {
        nome: 'Matrici densità',
        galassia: 'quantum',
        stazione: 'matrici-densita-e-canali',
        testo: 'Mescola due stati in un punto solo, guarda la metà di una coppia mentre l’altro sceglie come misurare, schiaccia la sfera con un rumore, fai ritrovare le lancette con un’eco.',
        banco: [
            ['Miscela di due stati', 'matrici-densita-e-canali-1'],
            ['Stato ridotto', 'matrici-densita-e-canali-2'],
            ['Canali quantistici', 'matrici-densita-e-canali-3'],
            ['Rilassamento e decoerenza', 'matrici-densita-e-canali-4']
        ],
        apri: () => import('../miscele.js')
    },
    macchine: {
        nome: 'Piattaforme fisiche',
        galassia: 'quantum',
        stazione: 'piattaforme-fisiche',
        testo: 'Confronta un salto di energia con il calore, costruisci un atomo artificiale, avvicina due atomi finché si bloccano, conta gli errori di un circuito intero.',
        banco: [
            ['Occupazione termica', 'piattaforme-fisiche-1'],
            ['Transmon', 'piattaforme-fisiche-2'],
            ['Blocco di Rydberg', 'piattaforme-fisiche-3'],
            ['Bilancio degli errori', 'piattaforme-fisiche-4']
        ],
        apri: () => import('../macchine.js')
    },
    sindromi: {
        nome: 'Correzione degli errori',
        galassia: 'quantum',
        stazione: 'correzione-degli-errori',
        testo: 'Colpisci i qubit di un codice e leggi le sue domande: tre copie, i nove di Shor, i sette di Steane, una superficie intera con il suo decodificatore.',
        banco: [
            ['Codice a tre qubit', 'correzione-degli-errori-1'],
            ['Codice di Shor', 'correzione-degli-errori-2'],
            ['Codice di Steane', 'correzione-degli-errori-3'],
            ['Codice di superficie', 'correzione-degli-errori-4']
        ],
        apri: () => import('../sindromi.js')
    },
    catene: {
        nome: 'Simulazione quantistica',
        galassia: 'quantum',
        stazione: 'simulazione-quantistica',
        testo: 'Segui i livelli di una catena di spin mentre cresce il campo, falla evolvere a piccoli passi, smonta una stringa di Pauli in porte, confronta la memoria di un calcolatore ordinario con le porte di uno quantistico.',
        banco: [
            ['Livelli di energia', 'simulazione-quantistica-1'],
            ['Formula di Trotter', 'simulazione-quantistica-2'],
            ['Circuito di una stringa di Pauli', 'simulazione-quantistica-3'],
            ['Costo di una simulazione', 'simulazione-quantistica-4']
        ],
        apri: () => import('../catene.js')
    },
    variazioni: {
        nome: 'Metodi variazionali',
        galassia: 'quantum',
        stazione: 'metodi-variazionali-vqe-e-qaoa',
        testo: 'Cerca l’energia di una molecola di idrogeno girando un angolo solo, scendi su un paesaggio con misure incerte, dividi un grafo in due, ricava il valore senza rumore aumentando il rumore.',
        banco: [
            ['Molecola di idrogeno', 'metodi-variazionali-vqe-e-qaoa-1'],
            ['Discesa del gradiente', 'metodi-variazionali-vqe-e-qaoa-2'],
            ['Taglio massimo con QAOA', 'metodi-variazionali-vqe-e-qaoa-3'],
            ['Estrapolazione a rumore zero', 'metodi-variazionali-vqe-e-qaoa-4']
        ],
        apri: () => import('../variazioni.js')
    },
    codifiche: {
        nome: 'Apprendimento quantistico',
        galassia: 'quantum',
        stazione: 'apprendimento-automatico-quantistico',
        testo: 'Avvolgi i dati attorno a un qubit, separa due classi con le somiglianze fra stati, insegna una curva a un circuito, guarda le somiglianze svanire quando i qubit sono tanti.',
        banco: [
            ['Codifica in un angolo', 'apprendimento-automatico-quantistico-1'],
            ['Kernel quantistico', 'apprendimento-automatico-quantistico-2'],
            ['Circuito con ricarica dei dati', 'apprendimento-automatico-quantistico-3'],
            ['Concentrazione', 'apprendimento-automatico-quantistico-4']
        ],
        apri: () => import('../codifiche.js')
    },
    trasporto: {
        nome: 'Teletrasporto',
        galassia: 'quantum',
        stazione: 'teletrasporto-e-codifica-superdensa',
        testo: 'Metti due bit in un qubit, sposta uno stato con due cifre al telefono, ripulisci coppie imperfette, tendi una linea di mille chilometri a tratti.',
        banco: [
            ['Codifica superdensa', 'teletrasporto-e-codifica-superdensa-1'],
            ['Teletrasporto di uno stato', 'teletrasporto-e-codifica-superdensa-2'],
            ['Fedeltà e distillazione', 'teletrasporto-e-codifica-superdensa-3'],
            ['Ripetitori quantistici', 'teletrasporto-e-codifica-superdensa-4']
        ],
        apri: () => import('../trasporto.js')
    },
    chiavi: {
        nome: 'Distribuzione di chiavi',
        galassia: 'quantum',
        stazione: 'distribuzione-di-chiavi-bb84',
        testo: 'Scambia una chiave fotone per fotone, metti Eva sulla linea e contane gli errori, rendi uguali due chiavi, misura quanto rende una fibra vera.',
        banco: [
            ['Protocollo BB84', 'distribuzione-di-chiavi-bb84-1'],
            ['Intercettazione', 'distribuzione-di-chiavi-bb84-2'],
            ['Riconciliazione', 'distribuzione-di-chiavi-bb84-3'],
            ['Linea in fibra', 'distribuzione-di-chiavi-bb84-4']
        ],
        apri: () => import('../chiavi.js')
    },
    reticoli: {
        nome: 'Reticoli',
        galassia: 'quantum',
        stazione: 'crittografia-su-reticoli',
        testo: 'Riduci una base storta, cerca un segreto fra equazioni con un errore piccolo, cifra un bit con un mezzo giro, guarda come i polinomi accorciano le chiavi.',
        banco: [
            ['Basi e punto più vicino', 'crittografia-su-reticoli-1'],
            ['Apprendimento con errori', 'crittografia-su-reticoli-2'],
            ['Cifrario di Regev', 'crittografia-su-reticoli-3'],
            ['Moduli e ML-KEM', 'crittografia-su-reticoli-4']
        ],
        apri: () => import('../reticoli.js')
    },
    migrazione: {
        nome: 'Migrazione post-quantum',
        galassia: 'quantum',
        stazione: 'standard-e-migrazione-post-quantum',
        testo: 'Conta i dati che resteranno esposti, confronta il lavoro di due attacchi, prova a falsificare una firma di impronte, pesa una stretta di mano ibrida.',
        banco: [
            ['Dati esposti', 'standard-e-migrazione-post-quantum-1'],
            ['Categorie di sicurezza', 'standard-e-migrazione-post-quantum-2'],
            ['Firme con impronte', 'standard-e-migrazione-post-quantum-3'],
            ['Stretta di mano ibrida', 'standard-e-migrazione-post-quantum-4']
        ],
        apri: () => import('../migrazione.js')
    }
};
