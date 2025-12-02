import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfigurationService {
  // TODO: Read this from config
  remoteUrl = 'http://localhost:8080/';

  constructor() { }
}
