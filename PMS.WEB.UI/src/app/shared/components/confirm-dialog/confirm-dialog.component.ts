import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (visible) {
      <div class="confirm-backdrop" (click)="onCancel()">
        <div class="confirm-dialog" (click)="$event.stopPropagation()">
          <div class="confirm-icon">
            <i [class]="iconClass"></i>
          </div>
          <h3 class="confirm-title">{{ title }}</h3>
          <p class="confirm-message">{{ message }}</p>
          <div class="confirm-actions">
            <button class="btn-cancel" (click)="onCancel()">{{ cancelLabel }}</button>
            <button class="btn-confirm" [class]="'btn-' + variant" (click)="onConfirm()">{{ confirmLabel }}</button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .confirm-backdrop {
      position: fixed; inset: 0; background: rgba(0,0,0,0.5);
      display: flex; align-items: center; justify-content: center;
      z-index: 9999; animation: fadeIn .15s ease;
    }
    .confirm-dialog {
      background: #fff; border-radius: 12px; padding: 2rem;
      width: 90%; max-width: 400px; text-align: center;
      box-shadow: 0 20px 60px rgba(0,0,0,0.2);
      animation: slideUp .2s ease;
    }
    .confirm-icon { font-size: 2.5rem; margin-bottom: .75rem; }
    .confirm-title { font-size: 1.25rem; font-weight: 700; margin: 0 0 .5rem; color: #1a1a2e; }
    .confirm-message { color: #6b7280; margin: 0 0 1.5rem; line-height: 1.5; }
    .confirm-actions { display: flex; gap: .75rem; justify-content: center; }
    .btn-cancel, .btn-confirm {
      padding: .625rem 1.5rem; border-radius: 8px; border: none;
      font-size: .9rem; font-weight: 600; cursor: pointer; transition: all .15s;
      min-width: 100px;
    }
    .btn-cancel  { background: #f3f4f6; color: #374151; }
    .btn-cancel:hover { background: #e5e7eb; }
    .btn-danger  { background: #ef4444; color: #fff; }
    .btn-danger:hover { background: #dc2626; }
    .btn-primary { background: #4361ee; color: #fff; }
    .btn-primary:hover { background: #3451d1; }
    .btn-warning { background: #f59e0b; color: #fff; }
    @keyframes fadeIn  { from { opacity:0 } to { opacity:1 } }
    @keyframes slideUp { from { transform:translateY(20px); opacity:0 } to { transform:translateY(0); opacity:1 } }
  `]
})
export class ConfirmDialogComponent {
  @Input() visible = false;
  @Input() title   = 'Are you sure?';
  @Input() message = 'This action cannot be undone.';
  @Input() confirmLabel = 'Confirm';
  @Input() cancelLabel  = 'Cancel';
  @Input() variant: 'danger' | 'primary' | 'warning' = 'danger';
  @Input() icon = 'bi bi-exclamation-triangle-fill';

  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  get iconClass(): string { return this.icon; }

  onConfirm() { this.confirmed.emit(); this.visible = false; }
  onCancel()  { this.cancelled.emit(); this.visible = false; }
}
