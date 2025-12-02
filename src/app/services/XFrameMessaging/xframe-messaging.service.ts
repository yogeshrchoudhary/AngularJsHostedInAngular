import { Injectable, NgZone } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { ConfigurationService } from '../Configuration/configuration.service';

@Injectable({
  providedIn: 'root'
})
export class XFrameMessagingService {
  private remoteUrl = new URL(this.configuration.remoteUrl);

  private messageSubject = new Subject<any>();
  
  constructor(private ngZone: NgZone,
    private configuration: ConfigurationService
  ) {
    window.addEventListener('message', (event) => {
      const eventOrigin = new URL(event.origin);
      
      if(eventOrigin.origin === this.remoteUrl.origin) {
        this.ngZone.run(() => {
          this.messageSubject.next(event.data);
        });
      }
    });
  }

  onMessage(): Observable<any> {
    console.log('Received response back in Angular');
    return this.messageSubject.asObservable();
  }

  sendMessage(targetWindow: Window, message:any): void {
    targetWindow.postMessage(message, this.remoteUrl.origin);
  }
}
