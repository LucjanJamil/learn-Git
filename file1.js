// const testApi = await fetch("https://api.unnovatebrains.com", {
//     method: "GET",
//     headers: {
//         "Content-Type": "application/json"
//     }
// });

// const data = await testApi.json();
// console.log(data);

async function testApi(api) {
  return await fetch(api, {
    method: "Get",
    headers: {
      "Content-Type": "application/json",
    },
  });
}

const _data = testApi("https://api.unnovatebrains.com");

console.log(_data);

