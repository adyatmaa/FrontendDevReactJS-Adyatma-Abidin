export async function getRecord() {
  const res = await fetch(
    `https://69d4c32ed396bd74235d8dbd.mockapi.io/api/restaurant/list`,
  );
  const data = await res.json();

  return data;
}

export async function getRecordDetail(id: string) {
  const res = await fetch(
    `https://69d4c32ed396bd74235d8dbd.mockapi.io/api/restaurant/list/${id}`,
  );

  const data = await res.json();
//   console.log(data);
  

  return data;
}
