import type { ButtonProps } from 'primevue';

export interface SharedData {
  planData: PlanData;
  shortlink?: Shortlink;
}

export interface PlanData {
  numberOfTeams: number;
  teamNames: string[];
  conflictPairs: Pair[];
  numberOfKleinfeldToreFelder: number;
  numberOfMinitoreFelder: number;
  onlyCompleteRounds: boolean;
  plan: Array<Match[]>;
}

export interface Shortlink {
  id?: string;
  address?: string;
  link: string;
}

export interface GeneratorStepProps {
  label: string | undefined;
  component: Component;
  buttons: ButtonProps[];
}
