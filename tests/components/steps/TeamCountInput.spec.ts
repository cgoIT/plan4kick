import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { createI18n } from 'vue-i18n'; // Mock the useI18n composable
import TeamCountInput from '~/components/steps/TeamCountInput.vue';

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

describe('TeamCountInput', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render correctly with default value', () => {
    const wrapper = mount(TeamCountInput, useI18nOptions);

    // Check that the component renders correctly
    expect(wrapper.find('h1').text()).toBe('Anzahl Teams');
    expect(wrapper.find('input').exists()).toBe(true);
    expect(wrapper.find('button').exists()).toBe(true);

    // Check that the default value is set
    expect(wrapper.find('input').element.value).toBe('2');

    // Check that the button is enabled (since default value is valid)
    expect(wrapper.find('button').attributes('disabled')).toBeUndefined();
  });

  it('should update the model when input value changes', async () => {
    const wrapper = mount(TeamCountInput, {
      props: {
        'modelValue': 2,
        'onUpdate:modelValue': vi.fn(), // Mock the update handler
      },
      global: useI18nOptions.global,
    });

    // Change the input value
    const input = wrapper.find('input');
    await input.setValue(4);

    // Check that the input value is updated
    expect(input.element.value).toBe('4'); // Verify the value in the DOM

    // Verify that the `onUpdate:modelValue` event was emitted correctly
    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([4]);
  });

  it('should disable the button when value is less than 2', async () => {
    const wrapper = mount(TeamCountInput, useI18nOptions);

    // Set an invalid value
    await wrapper.find('input').setValue(1);

    // Check that the button is disabled
    expect(wrapper.find('button').attributes('disabled')).toBeDefined();
  });

  it('should emit next event when button is clicked', async () => {
    const wrapper = mount(TeamCountInput, useI18nOptions);

    // Click the button
    await wrapper.find('button').trigger('click');

    // Check that the next event was emitted
    expect(wrapper.emitted('next')).toBeTruthy();
    expect(wrapper.emitted('next')?.length).toBe(1);
  });

  it('should emit next event when enter key is pressed in input', async () => {
    const wrapper = mount(TeamCountInput, useI18nOptions);

    // Press enter in the input
    await wrapper.find('input').trigger('keydown.enter');

    // Check that the next event was emitted
    expect(wrapper.emitted('next')).toBeTruthy();
    expect(wrapper.emitted('next')?.length).toBe(1);
  });

  it('should not emit next event when button is disabled', async () => {
    const wrapper = mount(TeamCountInput, useI18nOptions);

    // Set an invalid value
    await wrapper.find('input').setValue(1);

    // Try to click the button
    await wrapper.find('button').trigger('click');

    // Check that the next event was not emitted
    expect(wrapper.emitted('next')).toBeFalsy();
  });
});
