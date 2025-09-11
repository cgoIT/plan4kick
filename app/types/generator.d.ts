import type { ButtonProps } from 'primevue';

export interface GeneratorStepProps {
  label: string | undefined;
  component: Component;
  buttons: ButtonProps[];
}

export type PlanData = {
  numberOfTeams: number;
  teamNames: string[];
  conflictPairs: Pair[];
  numberOfKleinfeldToreFelder: number;
  numberOfMinitoreFelder: number;
  onlyCompleteRounds: boolean;
  plan: Array<Match[]>;
};
