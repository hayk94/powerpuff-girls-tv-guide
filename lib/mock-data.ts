import { Episode, Show } from "@/types/tv-show";

export const mockShow: Show = {
  id: 6771,
  url: "https://www.tvmaze.com/shows/6771/the-powerpuff-girls",
  name: "The Powerpuff Girls",
  type: "Animation",
  language: "English",
  genres: ["Comedy", "Action", "Science-Fiction"],
  status: "Ended",
  runtime: 15,
  averageRuntime: 15,
  premiered: "2016-04-04",
  ended: "2019-06-16",
  officialSite:
    "https://www.cartoonnetwork.com/video/powerpuff-girls/index.html",
  schedule: {
    time: "17:30",
    days: ["Sunday"],
  },
  rating: {
    average: 5.9,
  },
  weight: 92,
  network: {
    id: 11,
    name: "Cartoon Network",
    country: {
      name: "United States",
      code: "US",
      timezone: "America/New_York",
    },
    officialSite: null,
  },
  webChannel: null,
  dvdCountry: null,
  externals: {
    tvrage: null,
    thetvdb: 307473,
    imdb: "tt4718304",
  },
  image: {
    medium:
      "https://static.tvmaze.com/uploads/images/medium_portrait/60/151357.jpg",
    original:
      "https://static.tvmaze.com/uploads/images/original_untouched/60/151357.jpg",
  },
  summary:
    "<p>The city of Townsville may be a beautiful, bustling metropolis, but don't be fooled! There's evil afoot! And only three things can keep the bad guys at bay: Blossom, Bubbles and Buttercup, three super-powered little girls, known to their fans (and villains everywhere) as <b>The Powerpuff Girls</b>. Juggling school, bedtimes, and beating up giant monsters may be daunting, but together the Powerpuff Girls are up to the task. Battling a who's who of evil, they show what it really means to \"fight like a girl.\"</p>",
  updated: 1704795150,
  _links: {
    self: {
      href: "https://api.tvmaze.com/shows/6771",
    },
    previousepisode: {
      href: "https://api.tvmaze.com/episodes/1662010",
      name: "Sideline Dad",
    },
  },
};

export const mockEpisodes: Episode[] = [
  {
    id: 657308,
    url: "https://www.tvmaze.com/episodes/657308/the-powerpuff-girls-1x01-escape-from-monster-island",
    name: "Escape from Monster Island",
    season: 1,
    number: 1,
    type: "regular",
    airdate: "2016-04-04",
    airtime: "18:00",
    airstamp: "2016-04-04T22:00:00+00:00",
    runtime: 11,
    rating: {
      average: null,
    },
    image: {
      medium:
        "https://static.tvmaze.com/uploads/images/medium_landscape/53/132617.jpg",
      original:
        "https://static.tvmaze.com/uploads/images/original_untouched/53/132617.jpg",
    },
    summary:
      "<p>Bubbles wins two tickets to a concert and has to pick between Blossom and Buttercup to go with her. Meanwhile, the Mayor's plane goes down over Monster Island and it's up to the girls to rescue him.</p>",
    _links: {
      self: {
        href: "https://api.tvmaze.com/episodes/657308",
      },
      show: {
        href: "https://api.tvmaze.com/shows/6771",
        name: "The Powerpuff Girls",
      },
    },
  },
  {
    id: 657309,
    url: "https://www.tvmaze.com/episodes/657309/the-powerpuff-girls-1x02-princess-buttercup",
    name: "Princess Buttercup",
    season: 1,
    number: 2,
    type: "regular",
    airdate: "2016-04-04",
    airtime: "18:00",
    airstamp: "2016-04-04T22:00:00+00:00",
    runtime: 15,
    rating: {
      average: null,
    },
    image: {
      medium:
        "https://static.tvmaze.com/uploads/images/medium_landscape/53/132618.jpg",
      original:
        "https://static.tvmaze.com/uploads/images/original_untouched/53/132618.jpg",
    },
    summary:
      "<p>Buttercup becomes enamored with a team of roller derby girls called the Derbytantes. When she starts spending all of her time with them, Princess Morbucks seeks to be her replacement in the Powerpuff Girls.</p>",
    _links: {
      self: {
        href: "https://api.tvmaze.com/episodes/657309",
      },
      show: {
        href: "https://api.tvmaze.com/shows/6771",
        name: "The Powerpuff Girls",
      },
    },
  },
  {
    id: 691590,
    url: "https://www.tvmaze.com/episodes/691590/the-powerpuff-girls-1x03-the-stayover",
    name: "The Stayover",
    season: 1,
    number: 3,
    type: "regular",
    airdate: "2016-04-05",
    airtime: "18:00",
    airstamp: "2016-04-05T22:00:00+00:00",
    runtime: 11,
    rating: {
      average: null,
    },
    image: {
      medium:
        "https://static.tvmaze.com/uploads/images/medium_landscape/53/132627.jpg",
      original:
        "https://static.tvmaze.com/uploads/images/original_untouched/53/132627.jpg",
    },
    summary:
      "<p>Blossom and Buttercup suffer a candy hangover, and they must retrace their steps to find where they left Bubbles.</p>",
    _links: {
      self: {
        href: "https://api.tvmaze.com/episodes/691590",
      },
      show: {
        href: "https://api.tvmaze.com/shows/6771",
        name: "The Powerpuff Girls",
      },
    },
  },
  {
    id: 691591,
    url: "https://www.tvmaze.com/episodes/691591/the-powerpuff-girls-1x04-painbow",
    name: "Painbow",
    season: 1,
    number: 4,
    type: "regular",
    airdate: "2016-04-06",
    airtime: "18:00",
    airstamp: "2016-04-06T22:00:00+00:00",
    runtime: 11,
    rating: {
      average: null,
    },
    image: {
      medium:
        "https://static.tvmaze.com/uploads/images/medium_landscape/53/132628.jpg",
      original:
        "https://static.tvmaze.com/uploads/images/original_untouched/53/132628.jpg",
    },
    summary:
      "<p>A rainbow causes Townsville to become uncomfortably happy.</p>",
    _links: {
      self: {
        href: "https://api.tvmaze.com/episodes/691591",
      },
      show: {
        href: "https://api.tvmaze.com/shows/6771",
        name: "The Powerpuff Girls",
      },
    },
  },
  {
    id: 691592,
    url: "https://www.tvmaze.com/episodes/691592/the-powerpuff-girls-1x05-horn-sweet-horn",
    name: "Horn, Sweet Horn",
    season: 1,
    number: 5,
    type: "regular",
    airdate: "2016-04-07",
    airtime: "18:00",
    airstamp: "2016-04-07T22:00:00+00:00",
    runtime: 11,
    rating: {
      average: null,
    },
    image: {
      medium:
        "https://static.tvmaze.com/uploads/images/medium_landscape/53/132629.jpg",
      original:
        "https://static.tvmaze.com/uploads/images/original_untouched/53/132629.jpg",
    },
    summary:
      "<p>Donny the Pony is transformed into a monster that threatens Townsville.</p>",
    _links: {
      self: {
        href: "https://api.tvmaze.com/episodes/691592",
      },
      show: {
        href: "https://api.tvmaze.com/shows/6771",
        name: "The Powerpuff Girls",
      },
    },
  },
];
