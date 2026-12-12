import { Component, inject } from '@angular/core';
import { MessageService } from '../../message-service';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.html',
  styleUrl: './toast.scss',
  host: { '(document:keydown.escape)': 'messageService.close()' },
})
export class Toast {
  readonly messageService = inject(MessageService);
}
