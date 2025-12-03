import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { XFrameMessagingService } from './services/XFrameMessaging/xframe-messaging.service';
import { ConfigurationService } from './services/Configuration/configuration.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Angular 18 app';
  // remoteUrl = this.configurationService.remoteUrl;
  remoteUrl: SafeResourceUrl;
  
  constructor(private xframeMessagingService: XFrameMessagingService,
    private configurationService: ConfigurationService,
    private sanitizer: DomSanitizer
  ) {
    this.remoteUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.configurationService.remoteUrl);
  }

  ngOnInit() {
    this.xframeMessagingService.onMessage().subscribe((message) => {
      console.log("Received in Angular >> ", message);
    });
  }

  addEmployee(): void {
    console.log('In Angular code');
    
    var message = {  
      type: 'add-employee',
      data: {
        name: 'Glenn Tipton', 
        skill: 'guitar'
      }
    };

    var iframe = document.querySelector('#legacy-app') as HTMLIFrameElement
    if(iframe && iframe.contentWindow) {
      this.xframeMessagingService.sendMessage(iframe.contentWindow, message);
    }
  }
}
