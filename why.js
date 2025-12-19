async function doPromise() {
    return new Promise((resolve) => {
        console.log('done promise')
        resolve()
    })
}

async function doImmediate() {
    setImmediate(() => {
        console.log('done immediate')
    })
}

async function doTimeou() {
    setTimeout(() => {
        console.log('done timeout')
    })
}

async function doTimeout0() {
    setTimeout(() => {
        console.log('done timeout 0')
    }, 0)
}

async function doTimeout1() {
    setTimeout(() => {
        console.log('done timeout 1')
    }, 1)
}

async function run() {
    await doPromise()
    doTimeout0()
    doTimeou()
    doTimeout1()
    doImmediate()
    await doPromise()
}

run()