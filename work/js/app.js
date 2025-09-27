document.getElementById("get-weather").addEventListener("click", function () {
  let cityCode = document.getElementById("city-select").value;

  // 都市コードが未選択ならアラート
  if (!cityCode) {
    alert("都市を選択してください。");
    return;
  }

  let url = `https://www.jma.go.jp/bosai/forecast/data/forecast/${cityCode}.json`;

  // API呼び出し
  fetch(url)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("天気情報の取得に失敗しました。");
      }
      return response.json();
    })
    .then(function (weather) {
      console.log(weather);

      // 天気予報データ（今日・明日・明後日の天気）
      let area = weather[0].timeSeries[0].areas[0];

      // 平均気温データ
      let tempsArea = weather[1].tempAverage.areas[0];
      console.log(tempsArea);

      // DOMにデータを反映
      document.getElementById("publishingOffice").lastElementChild.textContent =
        weather[0].publishingOffice; // 発表元
      document.getElementById("reportDatetime").lastElementChild.textContent =
        weather[0].reportDatetime; // 発表日時
      document.getElementById("targetArea").lastElementChild.textContent =
        area.area.name; // 地域名

      // 天気
      document.getElementById("today").lastElementChild.textContent =
        area.weathers[0]; // 今日
      document.getElementById("tomorrow").lastElementChild.textContent =
        area.weathers[1]; // 明日
      document.getElementById("dayAfterTomorrow").lastElementChild.textContent =
        area.weathers[2]; // 明後日

      // 気温
      document.getElementById("todayHighTemperature").lastElementChild.textContent =
        tempsArea.max + "℃";
      document.getElementById("todayLowTemperature").lastElementChild.textContent =
        tempsArea.min + "℃";
    })
    .catch(function (error) {
      alert(error.message);
    });
});
