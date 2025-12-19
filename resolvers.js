import delay from "delay";

async function queryUserInDb(id) {
  await delay(Math.random() * 20);
  console.log(new Date().toISOString(), "fetch user", id);

  return {
    id,
    name: "John Doe",
    favoriteStocks: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
  };
}

async function queryStockInDb(id) {
    await delay(Math.random() * 20);
    console.log(new Date().toISOString(), "fetch stock", id);
  
    return {
        id,
        name: "Stock " + id,
    };
  }

  async function queryLatestPriceInDb(id) {
    await delay(Math.random() * 20);
    console.log(new Date().toISOString(), "fetch latestPrice", id);
    return {
      price: 100,
      date: new Date(),
    };
  }

async function resolveLatestPrice(id) {
  const price = await queryLatestPriceInDb(id);
  return {
    ...price,
  };
}

async function resolveStock(id) {
  const stock = await queryStockInDb(id);
  return {
    ...stock,
    latestPrice: await resolveLatestPrice(id),
  };
}

async function resolverUser(id = "1") {
  const user = await queryUserInDb(id);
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
