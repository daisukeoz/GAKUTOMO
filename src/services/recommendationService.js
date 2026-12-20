const API_BASE_URL = "http://localhost:3001";

export async function recommendPlaces({
  conditions,
  groupProfile,
  places,
}) {
  const response = await fetch(
    `${API_BASE_URL}/api/recommend`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        conditions,
        groupProfile,
        places,
      }),
    }
  );

  if (!response.ok) {
    throw new Error(
      "AI推薦の取得に失敗しました"
    );
  }

  return response.json();
}