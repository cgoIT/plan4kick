import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { createI18n } from 'vue-i18n';
import TournamentGenerator from '~/components/TournamentGenerator.vue';
import TeamCountInput from '~/components/steps/TeamCountInput.vue';
import TeamNamesInput from '~/components/steps/TeamNamesInput.vue';
import ConflictPairSelector from '~/components/steps/ConflictPairSelector.vue';
import CourtCountInput from '~/components/steps/CourtCountInput.vue';
import TournamentPlan from '~/components/steps/TournamentPlan.vue';

// Mock the SpielplanGenerator
const mockGenerate = vi.fn().mockReturnValue([
  [
    { court: 1, pair: { team1: 'Team A', team2: 'Team B' } },
    { court: 2, pair: { team1: 'Team C', team2: 'Team D' } },
  ],
]);

const mockSpielplanGenerator = vi.hoisted(() =>
  vi.fn().mockImplementation(() => {
    return {
      generate: mockGenerate,
    };
  }),
);

vi.mock('~/utils/spielplan-generator', () => {
  return {
    SpielplanGenerator: mockSpielplanGenerator,
    Pair: vi.fn().mockImplementation((team1, team2) => ({ team1, team2, equals: vi.fn() })),
  };
});

// Mock window.location for URL parameter tests
Object.defineProperty(window, 'location', {
  value: {
    search: '',
  },
  writable: true,
});

// use real i18n to verify that the message is being composed with correct variables
const i18n = createI18n({
  legacy: false,
  locale: 'de',
});
const useI18nOptions = {
  global: {
    plugins: [i18n],
  },
};

describe('TournamentGenerator', () => {
  beforeEach(() => {
    // Reset mocks
    vi.clearAllMocks();
    // Reset URL parameters
    window.location.search = '';
  });

  it('should render the first step by default', async () => {
    const wrapper = mount(TournamentGenerator, useI18nOptions);

    // Check that the first step (TeamCountInput) is visible
    expect(wrapper.findComponent(TeamCountInput).exists()).toBe(true);
    expect(wrapper.findComponent(TeamNamesInput).exists()).toBe(false);
    expect(wrapper.findComponent(ConflictPairSelector).exists()).toBe(false);
    expect(wrapper.findComponent(CourtCountInput).exists()).toBe(false);
    expect(wrapper.findComponent(TournamentPlan).exists()).toBe(false);
  });

  it('should navigate to the next step when next event is emitted', async () => {
    const wrapper = mount(TournamentGenerator, useI18nOptions);

    // Emit next event from TeamCountInput
    await wrapper.findComponent(TeamCountInput).vm.$emit('next');

    // Check that we moved to step 2
    expect(wrapper.findComponent(TeamCountInput).exists()).toBe(false);
    expect(wrapper.findComponent(TeamNamesInput).exists()).toBe(true);
  });

  it('should navigate to the previous step when prev event is emitted', async () => {
    const wrapper = mount(TournamentGenerator, {
      ...useI18nOptions,
      props: {
        currentStep: 2,
      },
    });

    // Check that we're on step 2
    expect(wrapper.findComponent(TeamNamesInput).exists()).toBe(true);

    // Emit prev event from TeamNamesInput
    await wrapper.findComponent(TeamNamesInput).vm.$emit('prev');

    // Check that we moved back to step 1
    expect(wrapper.findComponent(TeamCountInput).exists()).toBe(true);
    expect(wrapper.findComponent(TeamNamesInput).exists()).toBe(false);
  });

  it('should generate a tournament plan when generate event is emitted', async () => {
    const wrapper = mount(TournamentGenerator, {
      ...useI18nOptions,
      props: {
        currentStep: 4,
        modelValue: {
          numberOfTeams: 4,
          teamNames: ['Team A', 'Team B', 'Team C', 'Team D'],
          conflictPairs: [],
          numberOfKleinfeldToreFelder: 1,
          numberOfMinitoreFelder: 1,
          onlyCompleteRounds: true,
        },
      },
    });

    // Emit generate event from CourtCountInput
    await wrapper.findComponent(CourtCountInput).vm.$emit('generate');

    // Check that SpielplanGenerator.generate was called with the correct arguments
    expect(mockGenerate).toHaveBeenCalledWith(
      ['Team A', 'Team B', 'Team C', 'Team D'],
      [],
      1,
      1,
      true,
    );

    // Check that we moved to step 5
    expect(wrapper.findComponent(TournamentPlan).exists()).toBe(true);
  });

  it('should reset the form when reset event is emitted', async () => {
    const wrapper = mount(TournamentGenerator, {
      ...useI18nOptions,
      props: {
        currentStep: 5,
      },
    });

    // Set up the component data with non-default values
    wrapper.vm.numberOfTeams = 6;
    wrapper.vm.teamNames = ['Team A', 'Team B', 'Team C', 'Team D', 'Team E', 'Team F'];
    wrapper.vm.conflictPairs = [{ team1: 'Team A', team2: 'Team B' }];
    wrapper.vm.numberOfKleinfeldToreFelder = 3;
    wrapper.vm.numberOfMinitoreFelder = 2;
    wrapper.vm.matchPlan = [
      [
        { court: 1, pair: { team1: 'Team A', team2: 'Team C' } },
      ],
    ];

    // Emit reset event from TournamentPlan component
    wrapper.findComponent(TournamentPlan).vm.$emit('reset');
    await wrapper.vm.$nextTick();

    // Check that the data was reset to defaults
    const planData = wrapper.vm.planData;
    expect(planData.numberOfTeams).toBe(8);
    expect(planData.teamNames).toEqual([]);
    expect(planData.conflictPairs).toEqual([]);
    expect(planData.numberOfKleinfeldToreFelder).toBe(2);
    expect(planData.numberOfMinitoreFelder).toBe(2);
    expect(planData.matchPlan).toEqual([]);

    // Check that we moved back to step 1
    expect(wrapper.findComponent(TeamCountInput).exists()).toBe(true);
  });

  it('should load plan data from URL parameters', async () => {
    // Mock compressed plan data in URL
    const mockCompressedData = 'mockCompressedData';
    window.location.search = `?d=${mockCompressedData}`;

    // Mock the decompressJson function
    vi.mock('~/utils/compress-lz', () => ({
      decompressJson: vi.fn().mockReturnValue({
        numberOfTeams: 4,
        teamNames: ['Team A', 'Team B', 'Team C', 'Team D'],
        conflictPairs: [],
        numberOfKleinfeldToreFelder: 2,
        numberOfMinitoreFelder: 1,
        onlyCompleteRounds: true,
        plan: [
          [
            { court: 1, pair: { team1: 'Team A', team2: 'Team B' } },
            { court: 2, pair: { team1: 'Team C', team2: 'Team D' } },
          ],
        ],
      }),
      compressJson: vi.fn(),
    }));

    const wrapper = mount(TournamentGenerator, useI18nOptions);

    // Wait for onMounted to complete
    await wrapper.vm.$nextTick();

    // Check that the data was loaded from URL
    expect(wrapper.vm.numberOfTeams).toBe(4);
    expect(wrapper.vm.teamNames).toEqual(['Team A', 'Team B', 'Team C', 'Team D']);
    expect(wrapper.vm.numberOfKleinfeldToreFelder).toBe(2);
    expect(wrapper.vm.numberOfMinitoreFelder).toBe(1);
    expect(wrapper.vm.onlyCompleteRounds).toBe(true);

    // Check that we're on step 5 (TournamentPlan)
    expect(wrapper.findComponent(TournamentPlan).exists()).toBe(true);
  });
});
