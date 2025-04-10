export class SpielplanGenerator {

    public generate(
        teams: string[],
        verboteneSpiele: Pair[],
        anzKleinfeldFelder: number,
        anzMinitorFelder: number,
        nurVollstaendigeRunden: boolean,
    ): Match[][] {
        // Generiere mögliche Spiele
        const alleSpiele = this.generiereMoeglichePaarungen(teams, verboteneSpiele);

        // Generiere die spielbaren Runden mit genau 4 Spielen pro Runde
        return this.generiereRunden(alleSpiele, teams, anzKleinfeldFelder, anzMinitorFelder, nurVollstaendigeRunden);
    }

    // Generiere alle möglichen Paarungen unter Berücksichtigung der verbotenen Paarungen
    private generiereMoeglichePaarungen(
        teams: string[],
        verboteneSpiele: Pair[]
    ): Pair[] {
        const paarungen: Pair[] = [];

        for (let i = 0; i < teams.length; i++) {
            for (let j = i + 1; j < teams.length; j++) {
                const paar = new Pair(teams[i], teams[j]);
                if (!verboteneSpiele.some(v => v.equals(paar))) {
                    paarungen.push(paar);
                }
            }
        }
        return paarungen;
    }

    // Generiere die Runden mit jeweils genau 4 Spielen
    private generiereRunden(
        alleSpiele: Pair[],
        teams: string[],
        anzKleinfeldFelder: number,
        anzMinitorFelder: number,
        nurVollstaendigeRunden: boolean,
    ): Match[][] {
        const runden: Match[][] = [];
        const verbleibendeSpiele: Pair[] = [...alleSpiele];

        // Statistik-Tracking für Teams
        const statisticsMap: Map<string, Statistics> = new Map();
        for (const team of teams) {
            statisticsMap.set(team, new Statistics(team));
        }

        // Runden erzeugen
        while (verbleibendeSpiele.length > 0) {
            const runde: Match[] = [];
            const bereitsGespielteTeams: Set<string> = new Set();
            const verwendeteCourts: Set<number> = new Set(); // Courts, die in dieser Runde bereits genutzt wurden

            for (const spiel of [...verbleibendeSpiele]) {
                if (runde.length >= 4) break;

                // Prüfen, ob die Teams in dieser Runde bereits gespielt haben
                if (spiel.team1 != null
                    && spiel.team2 != null
                    && !bereitsGespielteTeams.has(spiel.team1)
                    && !bereitsGespielteTeams.has(spiel.team2)
                ) {
                    // Finde einen freien Court für dieses Spiel
                    const zugewiesenerCourt = SpielplanGenerator.findeCourtMitAusgleich(
                        statisticsMap.get(spiel.team1)!,
                        statisticsMap.get(spiel.team2)!,
                        anzKleinfeldFelder,
                        anzMinitorFelder,
                        verwendeteCourts
                    );

                    // Falls kein Court gefunden werden kann, überspringe dieses Spiel vorerst
                    if (zugewiesenerCourt === -1) continue;

                    // Match erstellen und hinzufügen
                    const match: Match = { court: zugewiesenerCourt, pair: spiel };
                    runde.push(match);
                    verwendeteCourts.add(zugewiesenerCourt); // Verwenden des Courts tracken
                    bereitsGespielteTeams.add(spiel.team1);
                    bereitsGespielteTeams.add(spiel.team2);
                    verbleibendeSpiele.splice(verbleibendeSpiele.indexOf(spiel), 1);

                    // Statistik-Update
                    statisticsMap.get(spiel.team1)!.addMatch(match);
                    statisticsMap.get(spiel.team2)!.addMatch(match);
                }
            }

            // Falls nicht 4 Spiele in einer Runde gebildet werden können, fülle die Runde mit "leeren" Spielen auf.
            const requiredCount = anzKleinfeldFelder + anzMinitorFelder;
            if (runde.length !== requiredCount) {
                SpielplanGenerator.ensureMatchCount(runde, requiredCount);
            }

            runde.sort((a, b) => a.court - b.court);
            runden.push(runde);
        }

        if (nurVollstaendigeRunden) {
            runden.forEach(round => {
                const matchCount = round.filter(match => match.pair !== null).length;
                if (matchCount !== anzKleinfeldFelder + anzMinitorFelder) {
                    runden.splice(runden.indexOf(round), 1);
                }
            })
        }

        return runden;
    }

    private static findeCourtMitAusgleich(
        team1Stats: Statistics,
        team2Stats: Statistics,
        anzKleinfeldFelder: number,
        anzMinitorFelder: number,
        verwendeteCourts: Set<number>
    ): number {
        const moeglicheCourts: number[] = Array.from({
            length: anzMinitorFelder + anzKleinfeldFelder
        }, (_, i) => i + 1)
            .filter(court => !verwendeteCourts.has(court));

        const kleinfeldCourts: number[] = Array.from({
            length: anzKleinfeldFelder
        }).map((_, i) => i + 1);
        const minitoreCourts: number[] = Array.from({
            length: anzMinitorFelder
        }).map((_, i) => anzKleinfeldFelder + i + 1);

        if (moeglicheCourts.length === 0) {
            return -1; // Kein verfügbarer Court
        }

        // Ermittle bevorzugte Plätze basierend auf bisherigen Spielen
        const kleinfeldSpieleTeam1 = team1Stats.kleinfeldSpiele;
        const funinoSpieleTeam1 = team1Stats.funinoSpiele;
        const kleinfeldSpieleTeam2 = team2Stats.kleinfeldSpiele;
        const funinoSpieleTeam2 = team2Stats.funinoSpiele;

        if (kleinfeldSpieleTeam1 > funinoSpieleTeam1 || kleinfeldSpieleTeam2 > funinoSpieleTeam2) {
            const courtNumber = SpielplanGenerator.findSmallestCommonNumber(minitoreCourts, moeglicheCourts);
            if (courtNumber !== null) return courtNumber;
        } else if (funinoSpieleTeam1 > kleinfeldSpieleTeam1 || funinoSpieleTeam2 > kleinfeldSpieleTeam2) {
            const courtNumber = SpielplanGenerator.findSmallestCommonNumber(kleinfeldCourts, moeglicheCourts);
            if (courtNumber !== null) return courtNumber;
        }

        // Wenn keine Priorisierung möglich ist, wähle einen der verbleibenden Plätze
        return moeglicheCourts[0]; // Nimm den ersten verfügbaren Court
    }

    private static findSmallestCommonNumber(array1: number[], array2: number[]): number | null {
        // Convert one of the arrays into a Set for efficient lookup
        const set1 = new Set(array1);

        // Filter the second array keeping only elements that exist in the set
        const commonNumbers = array2.filter(num => set1.has(num));

        // Return the smallest number if there are common numbers, otherwise return null
        return commonNumbers.length > 0 ? Math.min(...commonNumbers) : null;
    }

    private static ensureMatchCount(matches: Match[], requiredCount: number): Match[] {
        // Create a Set of court numbers already in the array
        const existingCourts = new Set(matches.map((match) => match.court));

        // Add missing Match objects for the courts not present
        for (let i = 1; i <= requiredCount; i++) {
            if (!existingCourts.has(i)) {
                matches.push({ court: i, pair: undefined });
            }
        }
        return matches;
    };

}

// Hilfsklasse für eine Paarung (Spiel)
export class Pair {
    team1?: string = undefined;
    team2?: string = undefined;

    constructor(team1: string, team2: string) {
        // Die Teams alphabetisch sortieren, um Duplikate zu vermeiden
        if (team1.localeCompare(team2) < 0) {
            this.team1 = team1;
            this.team2 = team2;
        } else {
            this.team1 = team2;
            this.team2 = team1;
        }
    }

    public equals(obj: Pair): boolean {
        return this.team1 === obj.team1 && this.team2 === obj.team2;
    }
}

export type Match = {
    court: number;
    pair?: Pair;
}

class Statistics {
    team: string;
    funinoSpiele: number = 0;
    kleinfeldSpiele: number = 0;

    constructor(team: string) {
        this.team = team;
    }

    public addMatch(match: Match) {
        if (match.court <= 2) {
            this.kleinfeldSpiele++;
        } else {
            this.funinoSpiele++;
        }
    }
}