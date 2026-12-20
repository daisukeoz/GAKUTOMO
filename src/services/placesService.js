const API_BASE_URL = "http://localhost:3001";

const moodKeywords = {
  food: "グルメ 飲食店",
  active: "アクティビティ スポーツ 体験",
  relax: "カフェ リラックス 遊び",
  experience: "体験 アクティビティ",
  random: "遊び 体験",
};

export async function searchPlaces(conditions) {
  const moodKeyword =
    moodKeywords[conditions.mood] || "遊び 体験";

  const query = `${conditions.startLocation} ${moodKeyword}`;

  const response = await fetch(
    `${API_BASE_URL}/api/places/search?query=${encodeURIComponent(
      query
    )}`
  );

  if (!response.ok) {
    throw new Error("場所の取得に失敗しました");
  }

  const data = await response.json();

  return data.places || [];
}