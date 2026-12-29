import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import LectureCard from './lecture-card';
import { PACKS } from './packs-data';

function renderPack() {
  const onDetailsClick = vi.fn();
  const onBuyClick = vi.fn();
  render(
    <LectureCard lecture={PACKS[0]} onDetailsClick={onDetailsClick} onBuyClick={onBuyClick} />,
  );
  const buyButton = screen.getByRole('button', {
    name: 'Купить за 4500 Р, обычная цена 7469 Р',
  });
  return { onDetailsClick, onBuyClick, buyButton };
}

describe('LectureCard for a pack', () => {
  it('opens the details from the cover', async () => {
    const { onDetailsClick, onBuyClick } = renderPack();
    await userEvent.click(screen.getByAltText('Набор «для истории»'));
    expect(onDetailsClick).toHaveBeenCalledOnce();
    expect(onBuyClick).not.toHaveBeenCalled();
  });

  it('buys without opening the details, by mouse and by keyboard', async () => {
    const { onDetailsClick, onBuyClick, buyButton } = renderPack();
    await userEvent.click(buyButton);
    buyButton.focus();
    await userEvent.keyboard('{Enter}');
    expect(onBuyClick).toHaveBeenCalledTimes(2);
    expect(onDetailsClick).not.toHaveBeenCalled();
  });
});
