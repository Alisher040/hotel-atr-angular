import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MessageService } from '../../message-service';
import { Toast } from './toast';

describe('Toast notifications', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({ imports: [Toast] });
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    vi.useRealTimers();
  });

  it('keeps a new message visible after the previous timer would expire', () => {
    const service = TestBed.inject(MessageService);
    service.success('Первое сообщение');
    vi.advanceTimersByTime(4000);
    service.info('Новое сообщение');
    vi.advanceTimersByTime(1000);
    expect(service.message()?.text).toBe('Новое сообщение');
    vi.advanceTimersByTime(4000);
    expect(service.message()).toBeNull();
  });

  it('keeps errors visible until closed', () => {
    const service = TestBed.inject(MessageService);
    service.error('Ошибка сети');
    vi.advanceTimersByTime(60000);
    expect(service.message()?.type).toBe('error');
    service.close();
    expect(service.message()).toBeNull();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('renders messages and closes them with the button or Escape', () => {
    const fixture = TestBed.createComponent(Toast);
    const service = TestBed.inject(MessageService);
    fixture.detectChanges();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('[role="alert"]')).not.toBeNull();
    expect(element.querySelector('.toast')).toBeNull();

    service.error('Попробуйте ещё раз', 'Ошибка');
    fixture.detectChanges();
    expect(element.querySelector('.toast--error')).not.toBeNull();
    expect(element.querySelector('[role="alert"]')?.textContent).toContain('Попробуйте ещё раз');
    element.querySelector<HTMLButtonElement>('.toast__close')!.click();
    fixture.detectChanges();
    expect(element.querySelector('.toast')).toBeNull();

    service.success('Сохранено');
    fixture.detectChanges();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(element.querySelector('.toast')).toBeNull();
    expect(vi.getTimerCount()).toBe(0);
  });
});
