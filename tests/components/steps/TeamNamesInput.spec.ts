import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { createI18n } from 'vue-i18n'; // Mock the useI18n composable
import TeamNamesInput from '~/components/steps/TeamNamesInput.vue';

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

describe('TeamNamesInput', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render correctly with default values', () => {
    const wrapper = mount(TeamNamesInput, {
      ...useI18nOptions,
      props: {
        numberOfTeams: 3,
      },
    });

    // Check that the component renders correctly
    expect(wrapper.find('h1').text()).toBe('Teamnamen');

    // Should have 3 input fields
    const inputs = wrapper.findAll('input');
    expect(inputs.length).toBe(3);

    // Check that the default values are set
    expect(inputs[0].element.value).toBe('Mannschaft 1');
    expect(inputs[1].element.value).toBe('Mannschaft 2');
    expect(inputs[2].element.value).toBe('Mannschaft 3');

    // Check that the navigation buttons are rendered
    const buttons = wrapper.findAll('button');
    expect(buttons.length).toBe(2);
    expect(buttons[0].text()).toBe('common.labels.back');
    expect(buttons[1].text()).toBe('common.labels.continue');

    // Continue button should be enabled since all team names are filled
    expect(buttons[1].attributes('disabled')).toBeUndefined();
  });

  it('should update the model when input values change', async () => {
    const mockUpdate = vi.fn();
    const wrapper = mount(TeamNamesInput, {
      ...useI18nOptions,
      props: {
        'numberOfTeams': 2,
        'modelValue': ['Mannschaft 1', 'Mannschaft 2'],
        'onUpdate:modelValue': mockUpdate,
      },
    });

    // Change the input values
    const inputs = wrapper.findAll('input');
    await inputs[0].setValue('Team A');
    await inputs[1].setValue('Team B');

    // Check that the input value is updated
    expect(inputs[0].element.value).toBe('Team A');
    expect(inputs[1].element.value).toBe('Team B');

    // Verify that the `onUpdate:modelValue` event was emitted correctly
    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(mockUpdate).toHaveBeenCalledTimes(3); // Ensure the handler was triggered twice
    expect(mockUpdate).toHaveBeenNthCalledWith(1, ['Mannschaft 1', 'Mannschaft 2']); // First call
    expect(mockUpdate).toHaveBeenNthCalledWith(2, ['Team A', 'Mannschaft 2']); // First call
    expect(mockUpdate).toHaveBeenNthCalledWith(3, ['Mannschaft 1', 'Team B']); // Second call
  });

  it('should disable the continue button when any team name is empty', async () => {
    const wrapper = mount(TeamNamesInput, {
      ...useI18nOptions,
      props: {
        numberOfTeams: 2,
      },
    });

    // Set one team name to empty
    const inputs = wrapper.findAll('input');
    await inputs[0].setValue('');

    // Check that the continue button is disabled
    const continueButton = wrapper.findAll('button')[1];
    expect(continueButton.attributes('disabled')).toBeDefined();
  });

  it('should emit prev event when back button is clicked', async () => {
    const wrapper = mount(TeamNamesInput, {
      ...useI18nOptions,
      props: {
        numberOfTeams: 2,
      },
    });

    // Click the back button
    const backButton = wrapper.findAll('button')[0];
    await backButton.trigger('click');

    // Check that the prev event was emitted
    expect(wrapper.emitted('prev')).toBeTruthy();
    expect(wrapper.emitted('prev')?.length).toBe(1);
  });

  it('should emit next event when continue button is clicked', async () => {
    const wrapper = mount(TeamNamesInput, {
      ...useI18nOptions,
      props: {
        numberOfTeams: 2,
      },
    });

    // Click the continue button
    const continueButton = wrapper.findAll('button')[1];
    await continueButton.trigger('click');

    // Check that the next event was emitted
    expect(wrapper.emitted('next')).toBeTruthy();
    expect(wrapper.emitted('next')?.length).toBe(1);
  });

  it('should emit next event when enter key is pressed in input', async () => {
    const wrapper = mount(TeamNamesInput, {
      ...useI18nOptions,
      props: {
        numberOfTeams: 2,
      },
    });

    // Press enter in the input
    const input = wrapper.findAll('input')[0];
    await input.trigger('keydown.enter');

    // Check that the next event was emitted
    expect(wrapper.emitted('next')).toBeTruthy();
    expect(wrapper.emitted('next')?.length).toBe(1);
  });

  it('should adjust the number of inputs when numberOfTeams changes', async () => {
    const wrapper = mount(TeamNamesInput, {
      ...useI18nOptions,
      props: {
        numberOfTeams: 2,
      },
    });

    // Initially should have 2 inputs
    expect(wrapper.findAll('input').length).toBe(2);

    // Change the numberOfTeams prop
    await wrapper.setProps({ numberOfTeams: 4 });

    // Should now have 4 inputs
    expect(wrapper.findAll('input').length).toBe(4);

    // Check that the new inputs have default values
    const inputs = wrapper.findAll('input');
    expect(inputs[2].element.value).toBe('Mannschaft 3');
    expect(inputs[3].element.value).toBe('Mannschaft 4');

    // Reduce the number of teams
    await wrapper.setProps({ numberOfTeams: 1 });

    // Should now have 1 input
    expect(wrapper.findAll('input').length).toBe(1);
  });
});
