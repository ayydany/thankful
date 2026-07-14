const providers = {
  "-a": {
    url: "https://www.amazon.com/s",
    param: "field-keywords",
    extra: { url: "search-alias=aps" }
  },
  "-y": {
    url: "https://www.youtube.com/results",
    param: "search_query"
  },
  "-w": {
    url: "https://en.wikipedia.org/w/index.php",
    param: "search"
  },
  "-m": {
    url: "https://www.wolframalpha.com/input/",
    param: "i"
  },
  "-h": {
    url: "https://alpha.wallhaven.cc/search",
    param: "q",
    extra: {
      categories: "111",
      purity: "100",
      resolutions: "1920x1080",
      sorting: "relevance",
      order: "desc"
    }
  }
};

const defaultProvider = {
  url: "https://www.google.com/search",
  param: "q"
};

function performSearch(query) {
  if (!query) return;

  const prefix = query.substring(0, 2);
  let provider = defaultProvider;
  let searchTerm = query;

  if (providers[prefix] && query.charAt(2) === " ") {
    provider = providers[prefix];
    searchTerm = query.substring(3);
  }

  const targetUrl = new URL(provider.url);

  if (provider.extra) {
    for (const [key, value] of Object.entries(provider.extra)) {
      targetUrl.searchParams.append(key, value);
    }
  }

  targetUrl.searchParams.append(provider.param, searchTerm);
  window.location.href = targetUrl.toString();
}

window.onload = function () {
  const searchForm = document.getElementById("searchform");
  const searchInput = document.getElementById("searchbox");

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      performSearch(searchInput.value);
    });
  }
};
