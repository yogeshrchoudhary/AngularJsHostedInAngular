import { TestBed } from '@angular/core/testing';

import { XFrameMessagingService } from './xframe-messaging.service';

describe('IFrameMessagingService', () => {
  let service: XFrameMessagingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(XFrameMessagingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
