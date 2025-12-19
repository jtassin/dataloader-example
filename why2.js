async function load() {
    return new Promise((resolve) => {
        console.log('done promise')
        resolve()
    })
}

async function doLoad() {
    setImmediate(() => {
        console.log('done immediate')
    })
}

async function run() {
    await load()
    await load()
    await load()
    await load()
    await load()
    await load()
    doLoad()
    await load()
}

run()