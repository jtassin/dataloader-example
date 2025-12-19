import delay from "delay";
import pImmediate from "p-immediate";

async function queryUsersInDb(ids) {
    await delay(Math.random() * 20);
    console.log(new Date().toISOString(), "fetch users", ids);
  
    return ids.map(id => ({
      id,
      name: "John Doe",
      favoriteStocks: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"].filter(stockId => stockId !== id),
    }));
  }

  async function queryStocksInDb(ids) {
    await delay(Math.random() * 20);
    console.log(new Date().toISOString(), "fetch stocks", ids);
  
    return ids.map(id => ({
      id,
      name: "Stock " + id,
    }));
  }

  async function queryLatestPricesInDb(ids) {
    await delay(Math.random() * 20);
    console.log(new Date().toISOString(), "fetch latest prices", ids);
    return ids.map(id => ({
      id,
      price: 100,
      date: new Date(),
    }));
  }

  const loaded = {
  }

  const toLoads = {
    users: [],
    stocks: [],
    latestPrices: [],
  }

  let previousLoad = null

  async function doLoad() {
    if(previousLoad) {
      return previousLoad
    }
    previousLoad = (async () => {
      await pImmediate()
      if(toLoads.users.length > 0) {
        const toLoad = toLoads.users
        toLoads.users = []
        const users = await queryUsersInDb(toLoad)
        loaded.users = users
      }
      if(toLoads.stocks.length > 0) {
        const toLoad = toLoads.stocks
        toLoads.stocks = []
        const stocks = await queryStocksInDb(toLoad)
        loaded.stocks = stocks
      }
      if(toLoads.latestPrices.length > 0) {
        const toLoad = toLoads.latestPrices
        toLoads.latestPrices = []
        const latestPrices = await queryLatestPricesInDb(toLoad)
        loaded.latestPrices = latestPrices
      }
      previousLoad = null
    })()
    return previousLoad
    
  }

const userLoader = {
  load: async (id) => {
    const index = toLoads.users.push(id)
    await doLoad('users')
    return loaded.users[index-1]
  }
}
const stockLoader = {
  load: async (id) => {
    const index = toLoads.stocks.push(id)
    await doLoad('stocks')
    return loaded.stocks[index-1]
  }
}
const latestPriceLoader = {
  load: async (id) => {
    const index = toLoads.latestPrices.push(id)
    await doLoad('latestPrices')
    return loaded.latestPrices[index-1]
  }
}

async function resolveLatestPrice(id) {
  const price = await latestPriceLoader.load(id); // diff
  return {
    ...price,
  };
}

async function resolveStock(id) {
  const stock = await stockLoader.load(id); // diff
  return {
    ...stock,
    latestPrice: await resolveLatestPrice(id),
  };
}

async function resolverUser(id = "1") {
  const user = await userLoader.load(id); // diff
  return {
    ...user,
    favoriteStocks: await Promise.all(user.favoriteStocks.map((id) => resolveStock(id))),
  };
}

/**
 * resolve :
 *
 * user {
 *  id
 *  name
 *  favoriteStocks {
 *    id
 *    name
 *    latestPrice {
 *      price
 *      date
 *    }
 *  }
 * }
 */
export async function doQuery() {
  console.log(await resolverUser());
}
