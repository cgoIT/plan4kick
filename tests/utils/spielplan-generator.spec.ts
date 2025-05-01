import { describe, it, expect } from 'vitest';
import { SpielplanGenerator, Pair } from '~/utils/spielplan-generator';

describe('SpielplanGenerator', () => {
  // Test the Pair class
  describe('Pair', () => {
    it('should create a pair with teams in alphabetical order', () => {
      const pair1 = new Pair('Team B', 'Team A');
      expect(pair1.team1).toBe('Team A');
      expect(pair1.team2).toBe('Team B');

      const pair2 = new Pair('Team A', 'Team B');
      expect(pair2.team1).toBe('Team A');
      expect(pair2.team2).toBe('Team B');
    });

    it('should correctly check equality between pairs', () => {
      const pair1 = new Pair('Team A', 'Team B');
      const pair2 = new Pair('Team B', 'Team A');
      const pair3 = new Pair('Team A', 'Team C');

      expect(pair1.equals(pair2)).toBe(true);
      expect(pair1.equals(pair3)).toBe(false);
    });
  });

  // Test the SpielplanGenerator class
  describe('generate', () => {
    it('should generate a valid tournament plan with no forbidden pairs', () => {
      const generator = new SpielplanGenerator();
      const teams = ['Team A', 'Team B', 'Team C', 'Team D'];
      const verboteneSpiele: Pair[] = [];
      const anzKleinfeldFelder = 1;
      const anzMinitorFelder = 1;
      const nurVollstaendigeRunden = true;

      const result = generator.generate(
        teams,
        verboteneSpiele,
        anzKleinfeldFelder,
        anzMinitorFelder,
        nurVollstaendigeRunden,
      );

      // Verify the result structure
      expect(Array.isArray(result)).toBe(true);

      // Each round should have exactly anzKleinfeldFelder + anzMinitorFelder matches
      result.forEach((round) => {
        expect(round.length).toBe(anzKleinfeldFelder + anzMinitorFelder);
      });

      // Verify that each team plays against every other team
      const allPairs = new Set<string>();
      result.forEach((round) => {
        round.forEach((match) => {
          if (match.pair && match.pair.team1 && match.pair.team2) {
            allPairs.add(`${match.pair.team1}-${match.pair.team2}`);
          }
        });
      });

      // Calculate expected number of unique pairs
      const expectedPairCount = (teams.length * (teams.length - 1)) / 2;
      expect(allPairs.size).toBe(expectedPairCount);
    });

    it('should respect forbidden pairs when generating a tournament plan', () => {
      const generator = new SpielplanGenerator();
      const teams = ['Team A', 'Team B', 'Team C', 'Team D'];
      const verboteneSpiele = [new Pair('Team A', 'Team B')];
      const anzKleinfeldFelder = 1;
      const anzMinitorFelder = 1;
      const nurVollstaendigeRunden = true;

      const result = generator.generate(
        teams,
        verboteneSpiele,
        anzKleinfeldFelder,
        anzMinitorFelder,
        nurVollstaendigeRunden,
      );

      // Verify that forbidden pairs don't appear in the result
      let containsForbiddenPair = false;
      result.forEach((round) => {
        round.forEach((match) => {
          if (match.pair && match.pair.team1 === 'Team A' && match.pair.team2 === 'Team B') {
            containsForbiddenPair = true;
          }
        });
      });

      expect(containsForbiddenPair).toBe(false);
    });

    it('should generate a plan with the correct number of courts', () => {
      const generator = new SpielplanGenerator();
      const teams = ['Team A', 'Team B', 'Team C', 'Team D', 'Team E', 'Team F'];
      const verboteneSpiele: Pair[] = [];
      const anzKleinfeldFelder = 2;
      const anzMinitorFelder = 1;
      const nurVollstaendigeRunden = true;

      const result = generator.generate(
        teams,
        verboteneSpiele,
        anzKleinfeldFelder,
        anzMinitorFelder,
        nurVollstaendigeRunden,
      );

      // Each round should have exactly anzKleinfeldFelder + anzMinitorFelder matches
      result.forEach((round) => {
        expect(round.length).toBe(anzKleinfeldFelder + anzMinitorFelder);

        // Verify court numbers are assigned correctly
        const courtNumbers = round.map(match => match.court);
        expect(courtNumbers).toContain(1); // First Kleinfeld court
        expect(courtNumbers).toContain(2); // Second Kleinfeld court
        expect(courtNumbers).toContain(3); // First Minitor court
      });
    });

    it('should handle the case when nurVollstaendigeRunden is false', () => {
      const generator = new SpielplanGenerator();
      const teams = ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'];
      const verboteneSpiele: Pair[] = [];
      const anzKleinfeldFelder = 2;
      const anzMinitorFelder = 1;
      const nurVollstaendigeRunden = false;

      const result = generator.generate(
        teams,
        verboteneSpiele,
        anzKleinfeldFelder,
        anzMinitorFelder,
        nurVollstaendigeRunden,
      );

      // Verify we get a result even with an odd number of teams
      expect(result.length).toBeGreaterThan(0);
    });
  });
});
