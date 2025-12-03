demoApp.service('XFrameMessaging',
    [ "$rootScope", "XFrameProps",
    function($rootScope, XFrameProps) {

    var actionMap = {};

    window.addEventListener('message', function(event) {
        if(event.origin !== this.window.config.HostingAppUrl)
            return;

        $rootScope.$apply(function() {
            XFrameProps.values.origin = event.origin;
            XFrameProps.values.parent = window.parent;

            console.log('Event received in AngularJS, event.data >> ', event.data);

            $rootScope.$broadcast('iframe-message', {
                message: event.data
            });
        });
    });

    this.sendMessage = function(message) {
        var targetWindow = XFrameProps.values.parent;
        var targetOrigin = XFrameProps.values.origin;

        targetWindow.postMessage(message, targetOrigin);
    }

    this.registerCallback = function(eventType, action) {
        actionMap[eventType] = action;
    }

    $rootScope.$on('iframe-message', function(event, msg){
        var eventType = msg.message.type;
        if(actionMap[eventType]) {
            actionMap[eventType](msg.message.data);
        }
        else {
            console.error("Event type not registered >> ", eventType);
        }
    });
}]);