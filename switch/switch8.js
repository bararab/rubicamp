let statusCode = 404;
switch (statusCode) {
    case 200:
        console.log(`Status 200:OK`)
        break;
    case 404:
        console.log(`Status 404:Not Found`)
        break;
    case 500:
        console.log(`Status 500:Internal Server Eror`)
        break;
    case 403:
        console.log(`Status 403: FOrbidden`)
        break;



    default:
            console.log(`Unkown Status`)
        break;
}