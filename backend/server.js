import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const PORT = 3001;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

/* =========================
   動作確認
========================= */

app.get("/", (req, res) => {
  res.json({
    message: "Adventure Quest API is running",
  });
});

/* =========================
   Google Places
========================= */

app.get("/api/places/search", async (req, res) => {
  try {
    const query =
      req.query.query || "梅田駅 体験 スポーツ";

    const response = await fetch(
      "https://places.googleapis.com/v1/places:searchText",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key":
            process.env.GOOGLE_PLACES_API_KEY,
          "X-Goog-FieldMask":
            "places.id,places.displayName,places.formattedAddress,places.rating,places.googleMapsUri",
        },
        body: JSON.stringify({
          textQuery: query,
          languageCode: "ja",
          maxResultCount: 10,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error(data);

      return res.status(response.status).json({
        error: "Google Places API request failed",
        details: data,
      });
    }

    const places = (data.places || []).map((place) => ({
      id: place.id,
      name: place.displayName?.text,
      address: place.formattedAddress,
      rating: place.rating,
      googleMapsUri: place.googleMapsUri,
    }));

    res.json({
      query,
      count: places.length,
      places,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Server error",
    });
  }
});

/* =========================
   AIによるQUEST推薦
========================= */

app.post("/api/recommend", async (req, res) => {
  const { conditions, groupProfile, places } = req.body;

  if (!Array.isArray(places) || places.length < 3) {
    return res.status(400).json({
      error: "候補が3件以上必要です。",
    });
  }

  // AIが失敗した場合に使う保険
  const fallbackPlaces = places.slice(0, 3);

  try {
    const budgetLabels = {
      1000: "1,000円以内",
      3000: "3,000円以内",
      5000: "5,000円以内",
      any: "予算を気にしない",
    };

    const durationLabels = {
      short: "1〜2時間",
      halfDay: "半日",
      fullDay: "1日",
    };

    const moodLabels = {
      food: "食べたい",
      active: "体を動かしたい",
      relax: "ゆっくりしたい",
      experience: "新しい体験をしたい",
      random: "おまかせ",
    };

    const usualActivities =
      groupProfile?.usualActivities?.map(
        (activity) => activity.name
      ) || [];

    const usualPlaces =
      groupProfile?.usualPlaces?.map(
        (place) => place.name
      ) || [];

    const aiInput = {
      group: {
        usualActivities,
        usualPlaces,
      },

      conditions: {
        startLocation: conditions.startLocation,
        dateTime: conditions.dateTime,
        budget:
          budgetLabels[conditions.budget] ||
          conditions.budget,
        duration:
          durationLabels[conditions.duration] ||
          conditions.duration,
        mood:
          moodLabels[conditions.mood] ||
          conditions.mood,
        adventureLevel:
          conditions.adventureLevel,
      },

      candidates: places.map((place) => ({
        id: place.id,
        name: place.name,
        address: place.address,
        rating: place.rating,
      })),
    };

    const response = await openai.responses.create({
      model: "gpt-6-luna",

      input: [
        {
          role: "system",
          content: `
あなたは「ADVENTURE QUEST」の推薦AIです。

仲の良い友達グループが、
いつもと同じ遊びばかりになることを防ぎ、
普段なら選ばない新しい体験をすることを支援します。

与えられたGoogle Placesの実在候補の中から、
最も適した3件だけを選んでください。

判断基準：
1. 今回の「気分」を強く重視する
2. 普段よくする遊び・よく行く場所とは違う体験を優先する
3. 冒険度が高いほど、普段との違いを強くする
4. 利用可能時間に合いそうかを考える
5. 評価も補助的に考慮する
6. 3件すべてが似すぎないようにする
7. 与えられた候補以外の施設を新しく作らない

予算について：
候補データには正確な料金情報がないため、
料金を推測・断定してはいけません。
明らかに高額そうな体験を避ける程度の補助条件として扱ってください。

推薦理由は日本語で簡潔にしてください。
          `,
        },
        {
          role: "user",
          content: JSON.stringify(aiInput),
        },
      ],

      text: {
        format: {
          type: "json_schema",
          name: "adventure_quest_recommendation",
          strict: true,

          schema: {
            type: "object",

            properties: {
              recommendations: {
                type: "array",
                minItems: 3,
                maxItems: 3,

                items: {
                  type: "object",

                  properties: {
                    id: {
                      type: "string",
                    },

                    reason: {
                      type: "string",
                    },
                  },

                  required: ["id", "reason"],
                  additionalProperties: false,
                },
              },
            },

            required: ["recommendations"],
            additionalProperties: false,
          },
        },
      },
    });

    const result = JSON.parse(response.output_text);

    const usedIds = new Set();

    const recommendedPlaces = [];

    for (const recommendation of result.recommendations) {
      if (usedIds.has(recommendation.id)) {
        continue;
      }

      const originalPlace = places.find(
        (place) => place.id === recommendation.id
      );

      if (!originalPlace) {
        continue;
      }

      usedIds.add(recommendation.id);

      recommendedPlaces.push({
        ...originalPlace,
        recommendationReason:
          recommendation.reason,
      });
    }

    // AIの返答に問題があった場合も3件確保
    if (recommendedPlaces.length !== 3) {
      console.warn(
        "AI recommendation invalid. Using fallback."
      );

      return res.json({
        aiUsed: false,
        places: fallbackPlaces,
      });
    }

    res.json({
      aiUsed: true,
      places: recommendedPlaces,
    });
  } catch (error) {
    console.error(
      "OpenAI recommendation error:",
      error
    );

    // 発表中にAIが落ちてもアプリを止めない
    res.json({
      aiUsed: false,
      places: fallbackPlaces,
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `Adventure Quest API running on http://localhost:${PORT}`
  );
});