import { Component, Input, Output, EventEmitter, input } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.html',
  styleUrls: ['./card.scss'],
})
export class CardComponent {
  title = input('Card title');
  desc = input('Card description');
  imageUrl = input('https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.mayfieldlincoln.ca%2Fen%2Fnews%2Fview%2Fwe-answer-your-questions-on-the-redesigned-2025-lincoln-navigator%2F132949&psig=AOvVaw1gs91ObVaXpkzYtmSL4kV-&ust=1759212018248000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCICLmM-l_Y8DFQAAAAAdAAAAABAM');
  isImageVisible = input(true);


  @Input() subtitle?: string;
  @Input() content!: string;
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
