// import { doQuery } from './resolvers.js'
import { doQuery as doQueryWithDataLoaders } from './resolversWithDataLoaders.js'
import { doQuery as doQueryWithDataLoadersHomeMade } from './resolversWithDataLoadersHomeMade.js'

async function run() {
    // await doQuery()
    // await doQueryWithDataLoaders()
    await doQueryWithDataLoadersHomeMade()
}

run()