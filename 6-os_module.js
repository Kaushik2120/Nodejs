const os = require('os')
// retrieving current user info
const user = os.userInfo()
console.log(user)

// method that returns the systems uptime in seconds
console.log(`the system uptime is ${os.uptime()} seconds`) 

// other methods like

currentos = {
    name:os.type(),
    release:os.release(),
    totmem:os.totalmem(),
    freemem:os.freemem(),
}
console.log(currentos)