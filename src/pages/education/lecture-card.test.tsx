import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import LectureCard from './lecture-card';
import { LECTURES } from './lectures-data';

describe('LectureCard', () => {
  it('buys without opening the details, by mouse and by keyboard', async () => {
    const onDetailsClick = vi.fn();
    const onBuyClick = vi.fn();
    const lecture = LECTURES[0];
    render(
      <LectureCard lecture={lecture} onDetailsClick={onDetailsClick} onBuyClick={onBuyClick} />,
    );

    const buyButton = screen.getAllByRole('button', { name: lecture.price }).at(-1)!;
    await userEvent.click(buyButton);
    buyButton.focus();
    await userEvent.keyboard('{Enter}');

    expect(onBuyClick).toHaveBeenCalledTimes(2);
    expect(onDetailsClick).not.toHaveBeenCalled();
  });
});
