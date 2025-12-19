import delay from "delay";
import DataLoader from "dataloader";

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

const userLoader = new DataLoader(keys => queryUsersInDb(keys));
const stockLoader = new DataLoader(keys => queryStocksInDb(keys));
const latestPriceLoader = new DataLoader(keys => queryLatestPricesInDb(keys));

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
