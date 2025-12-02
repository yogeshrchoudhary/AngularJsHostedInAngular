demoApp.controller('EmployeesController', 
    ["$scope", "IFrameService",
    function($scope, IFrameService) {

    $scope.employees = [
        { name: 'Jon Paul Jones', skill: 'bass'},
        { name: 'Bruce Dickinson', skill: 'voice'},
        { name: 'Ritchie Blackmore', skill: 'guitar'},
        { name: 'Bill Ward', skill: 'drums'}
    ];

    $scope.$on('iframe-message', function(event, message){
        console.log('In AngularJS, event >> ');
        $scope.employees.push(message.data);

        console.log("Message >> ");
        console.log(message);

        // only if this app is contained in the parent
        if (message.parent && message.source) {
            console.log('Sending response back from AngularJS');
            var response = {
                status: 201,
                message: 'Created'
            }
            IFrameService.sendMessage(message.parent, response, message.origin);
        }
    });
}]);
