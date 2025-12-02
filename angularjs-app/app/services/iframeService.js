demoApp.service('IFrameService', function($rootScope) {
    window.addEventListener('message', function(event) {
        if(event.origin !== 'http://localhost:4200')
            return;

        $rootScope.$apply(function() {
            $rootScope.$broadcast('iframe-message', {
                data: event.data,
                source: event.source,
                origin: event.origin,
                parent: window.parent
            });
        });
    });

    this.sendMessage = function(targetWindow, message, targetOrigin) {
        targetWindow.postMessage(message, targetOrigin);
    }
});