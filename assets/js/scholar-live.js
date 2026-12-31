// Keeps the Google Scholar numbers current. The page is built with the counts saved in
// _data/citations.yml; this script then asks for today's counts and updates the badges.
// Google Scholar cannot be read directly from another website, so the request goes through
// shields.io, which reads the public profile. If that fails, the saved counts stay.
(function () {
  var script = document.currentScript;
  var user = script && script.dataset.scholarUser;
  var badges = document.querySelectorAll("img[data-scholar-id]");
  var total = document.querySelector("[data-scholar-total]");
  if (!user || (!badges.length && !total)) return;

  // One pattern reads the first ROWS papers of the profile, which is sorted by citations.
  var ROWS = 14;
  var row = "citation_for_view=[^:]+:([\\w-]{12}).*?gsc_a_ac[^>]*>(\\d*)<";
  var pattern = "";
  var reply = [];
  for (var i = 0; i < ROWS; i++) {
    pattern = i < ROWS - 1 ? "(?:.*?" + row + pattern + ")?" : "(?s)" + row + pattern;
    reply.push("$" + (2 * i + 1) + ":$" + (2 * i + 2));
  }

  var query = new URLSearchParams({
    url: "https://scholar.google.com/citations?user=" + user + "&hl=en&pagesize=100",
    search: pattern,
    replace: reply.join(","),
    label: "scholar",
  });

  fetch("https://img.shields.io/badge/dynamic/regex.json?" + query)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      var counts = {};
      var sum = 0;
      String(data.message)
        .split(",")
        .forEach(function (item) {
          var match = /^([\w-]{12}):(\d*)$/.exec(item);
          if (!match) return;
          counts[match[1]] = Number(match[2] || 0);
          sum += counts[match[1]];
        });
      if (!sum) return;

      badges.forEach(function (img) {
        var count = counts[img.dataset.scholarId];
        if (count === undefined) return;
        img.src = img.src.replace(/scholar-[^-]+-/, "scholar-" + count + "-");
        img.alt = count + " Google Scholar citations";
      });

      if (total) {
        total.textContent = sum;
        var updated = document.querySelector("[data-scholar-updated]");
        if (updated) updated.textContent = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      }
    })
    .catch(function () {});
})();
