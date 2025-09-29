import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.html',
  styleUrls: ['./card.scss']
})
export class CardComponent {
  // Inputs
  @Input() title!: string;
  @Input() subtitle?: string;
  @Input() content!: string;
  @Input() imageUrl!: string;
  @Input() imageAlt?: string;
  @Input() primaryText: string = 'Action';
  @Input() secondaryText?: string;

  // Outputs (emit events to parent)
  @Output() primaryClick = new EventEmitter<void>();
  @Output() secondaryClick = new EventEmitter<void>();

  // Handlers
  onPrimary(): void {
    this.primaryClick.emit();
  }

  onSecondary(): void {
    this.secondaryClick.emit();
  }
}
