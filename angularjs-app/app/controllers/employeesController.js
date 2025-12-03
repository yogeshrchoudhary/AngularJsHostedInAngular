demoApp.controller('EmployeesController', 
    ["$scope", "XFrameMessaging",
    function($scope, XFrameMessaging) {

    $scope.employees = [
        { name: 'Jon Paul Jones', skill: 'bass'},
        { name: 'Bruce Dickinson', skill: 'voice'},
        { name: 'Ritchie Blackmore', skill: 'guitar'},
        { name: 'Bill Ward', skill: 'drums'}
    ];

    var addAction = function(employee) { 
        $scope.employees.push(employee);

        // send a message back to the XFrame app
        XFrameMessaging.sendMessage("Employee added");
    };

    // subscribe to the 'add-employee' event
    XFrameMessaging.registerCallback('add-employee', addAction);
}]);
