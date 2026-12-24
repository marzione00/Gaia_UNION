/** Il conto dei controlli: ogni verifica ha un nome, e quelle che falliscono diventano l'elenco degli errori. */
export class Esito {
    constructor() {
        this.controlli = 0;
        this.errori = [];
    }
    verifica(nome, condizione) {
        this.controlli++;
        if (!condizione) this.errori.push(nome);
        return !!condizione;
    }
    aggiungi({ controlli, errori }) {
        this.controlli += controlli;
        this.errori.push(...errori);
        return this;
    }
}
