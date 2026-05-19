export interface Channel {
  id: string
  name: string
  category: string
  league?: string
  description: string
  url: string
  isLive: boolean
  popularity: number // 1-100
  tags: string[]
}

export interface Category {
  slug: string
  name: string
  icon: string
  description: string
  channelCount: number
}

export const categories: Category[] = [
  { slug: "football", name: "American Football", icon: "🏈", description: "NFL, College Football, CFL and more", channelCount: 12 },
  { slug: "basketball", name: "Basketball", icon: "🏀", description: "NBA, WNBA, EuroLeague, NCAA", channelCount: 10 },
  { slug: "soccer", name: "Soccer / Football", icon: "⚽", description: "Premier League, La Liga, Serie A, Bundesliga, MLS", channelCount: 18 },
  { slug: "baseball", name: "Baseball", icon: "⚾", description: "MLB, NPB, KBO and international leagues", channelCount: 8 },
  { slug: "hockey", name: "Ice Hockey", icon: "🏒", description: "NHL, KHL, SHL and international", channelCount: 6 },
  { slug: "mma", name: "MMA / UFC", icon: "🥊", description: "UFC, Bellator, ONE Championship, PFL", channelCount: 8 },
  { slug: "tennis", name: "Tennis", icon: "🎾", description: "ATP, WTA, Grand Slams, Davis Cup", channelCount: 6 },
  { slug: "motorsport", name: "Motorsport", icon: "🏎️", description: "F1, MotoGP, NASCAR, IndyCar, WEC", channelCount: 10 },
  { slug: "boxing", name: "Boxing", icon: "🥇", description: "Major boxing events and PPV", channelCount: 5 },
  { slug: "olympics", name: "Olympics & Multi-Sport", icon: "🏅", description: "Olympic Games, Commonwealth Games", channelCount: 4 },
  { slug: "esports", name: "Esports", icon: "🎮", description: "LoL, CS2, Dota 2, Valorant, Overwatch", channelCount: 12 },
  { slug: "other", name: "Other Sports", icon: "🏆", description: "Golf, Rugby, Cricket, Surfing and more", channelCount: 10 },
]

export const channels: Channel[] = [
  // ── AMERICAN FOOTBALL ──
  { id: "nfl-sunday-ticket", name: "NFL Sunday Ticket", category: "football", league: "NFL", description: "Watch every out-of-market NFL Sunday game live. RedZone channel included.", url: "https://www.nfl.com/plus/", isLive: true, popularity: 98, tags: ["NFL", "Sunday Ticket", "RedZone"] },
  { id: "espn-football", name: "ESPN Football", category: "football", league: "NFL", description: "Monday Night Football and ESPN college football coverage.", url: "https://www.espn.com/watch/", isLive: true, popularity: 95, tags: ["ESPN", "MNF", "College Football"] },
  { id: "nfl-network", name: "NFL Network", category: "football", league: "NFL", description: "24/7 NFL coverage, live games, analysis and highlights.", url: "https://www.nfl.com/network/", isLive: false, popularity: 88, tags: ["NFL Network", "Analysis"] },
  { id: "cbs-sports-nfl", name: "CBS Sports NFL", category: "football", league: "NFL", description: "AFC games, playoffs and Super Bowl coverage on CBS.", url: "https://www.cbssports.com/nfl/", isLive: false, popularity: 85, tags: ["CBS", "AFC", "Super Bowl"] },
  { id: "fox-sports-nfl", name: "FOX Sports NFL", category: "football", league: "NFL", description: "NFC games and FOX Sports NFL coverage.", url: "https://www.foxsports.com/nfl", isLive: false, popularity: 84, tags: ["FOX", "NFC"] },
  { id: "nbc-sports-nfl", name: "NBC Sports NFL", category: "football", league: "NFL", description: "Sunday Night Football and Notre Dame football on NBC.", url: "https://www.nbcsports.com/nfl", isLive: false, popularity: 82, tags: ["NBC", "SNF", "Notre Dame"] },
  { id: "college-football-live", name: "College Football Live", category: "football", league: "NCAA", description: "Live college football from SEC, Big Ten, ACC and more.", url: "https://www.espn.com/college-football/", isLive: true, popularity: 90, tags: ["NCAA", "College", "SEC", "Big Ten"] },
  { id: "cfl-live", name: "CFL Live", category: "football", league: "CFL", description: "Canadian Football League live games and highlights.", url: "https://www.cfl.ca/", isLive: false, popularity: 45, tags: ["CFL", "Canada"] },

  // ── BASKETBALL ──
  { id: "nba-league-pass", name: "NBA League Pass", category: "basketball", league: "NBA", description: "Watch every NBA game live or on-demand. All teams, all games.", url: "https://www.nba.com/league-pass", isLive: true, popularity: 97, tags: ["NBA", "League Pass", "All Games"] },
  { id: "espn-nba", name: "ESPN NBA", category: "basketball", league: "NBA", description: "ESPN and ABC NBA game broadcasts, playoffs and Finals.", url: "https://www.espn.com/nba/", isLive: true, popularity: 92, tags: ["ESPN", "ABC", "Finals"] },
  { id: "tnt-nba", name: "TNT NBA", category: "basketball", league: "NBA", description: "Tuesday and Thursday night NBA games on TNT.", url: "https://www.tntdrama.com/nba", isLive: false, popularity: 85, tags: ["TNT", "Tuesday", "Thursday"] },
  { id: "wnba-live", name: "WNBA Live", category: "basketball", league: "WNBA", description: "Women's National Basketball Association live games.", url: "https://www.wnba.com/", isLive: false, popularity: 65, tags: ["WNBA", "Women"] },
  { id: "euroleague", name: "EuroLeague Basketball", category: "basketball", league: "EuroLeague", description: "Top European basketball competition live streams.", url: "https://www.euroleague.net/", isLive: false, popularity: 60, tags: ["EuroLeague", "Europe"] },
  { id: "ncaa-march-madness", name: "NCAA March Madness", category: "basketball", league: "NCAA", description: "College basketball tournament live — the Big Dance.", url: "https://www.ncaa.com/march-madness", isLive: false, popularity: 88, tags: ["NCAA", "March Madness", "College"] },

  // ── SOCCER ──
  { id: "premier-league", name: "Premier League Live", category: "soccer", league: "EPL", description: "English Premier League live matches and highlights.", url: "https://www.premierleague.com/", isLive: true, popularity: 99, tags: ["EPL", "Premier League", "England"] },
  { id: "la-liga", name: "La Liga Live", category: "soccer", league: "La Liga", description: "Spanish La Liga — Real Madrid, Barcelona, Atletico and more.", url: "https://www.laliga.com/", isLive: true, popularity: 95, tags: ["La Liga", "Spain", "Real Madrid", "Barcelona"] },
  { id: "serie-a", name: "Serie A Live", category: "soccer", league: "Serie A", description: "Italian Serie A — Juventus, AC Milan, Inter, Napoli.", url: "https://www.legaseriea.it/", isLive: false, popularity: 88, tags: ["Serie A", "Italy", "Juventus"] },
  { id: "bundesliga", name: "Bundesliga Live", category: "soccer", league: "Bundesliga", description: "German Bundesliga — Bayern Munich, Dortmund and more.", url: "https://www.bundesliga.com/", isLive: false, popularity: 85, tags: ["Bundesliga", "Germany", "Bayern"] },
  { id: "ligue-1", name: "Ligue 1 Live", category: "soccer", league: "Ligue 1", description: "French Ligue 1 — PSG, Marseille, Lyon.", url: "https://www.ligue1.com/", isLive: false, popularity: 75, tags: ["Ligue 1", "France", "PSG"] },
  { id: "mls-live", name: "MLS Live", category: "soccer", league: "MLS", description: "Major League Soccer — all US and Canadian teams.", url: "https://www.mlssoccer.com/", isLive: true, popularity: 78, tags: ["MLS", "USA", "Canada"] },
  { id: "champions-league", name: "UEFA Champions League", category: "soccer", league: "UCL", description: "Europe's elite club competition live.", url: "https://www.uefa.com/uefachampionsleague/", isLive: true, popularity: 96, tags: ["UCL", "Champions League", "Europe"] },
  { id: "europa-league", name: "UEFA Europa League", category: "soccer", league: "UEL", description: "UEFA Europa League live matches.", url: "https://www.uefa.com/uefaeuropaleague/", isLive: false, popularity: 70, tags: ["UEL", "Europa League"] },
  { id: "world-cup", name: "FIFA World Cup", category: "soccer", league: "FIFA", description: "FIFA World Cup qualifiers and tournament matches.", url: "https://www.fifa.com/", isLive: false, popularity: 98, tags: ["World Cup", "FIFA", "International"] },
  { id: "copa-america", name: "Copa America", category: "soccer", league: "CONMEBOL", description: "South America's premier international tournament.", url: "https://copaamerica.com/", isLive: false, popularity: 80, tags: ["Copa America", "South America"] },
  { id: "fa-cup", name: "FA Cup Live", category: "soccer", league: "FA Cup", description: "English FA Cup live matches from early rounds to final.", url: "https://www.thefa.com/competitions/thefacup", isLive: false, popularity: 72, tags: ["FA Cup", "England", "Knockout"] },

  // ── BASEBALL ──
  { id: "mlb-tv", name: "MLB.TV", category: "baseball", league: "MLB", description: "Watch every out-of-market MLB game live. All 30 teams.", url: "https://www.mlb.com/live-stream-games", isLive: true, popularity: 92, tags: ["MLB", "Baseball", "All Teams"] },
  { id: "espn-mlb", name: "ESPN MLB", category: "baseball", league: "MLB", description: "Sunday Night Baseball and ESPN MLB coverage.", url: "https://www.espn.com/mlb/", isLive: false, popularity: 80, tags: ["ESPN", "Sunday Night"] },
  { id: "fox-sports-mlb", name: "FOX Sports MLB", category: "baseball", league: "MLB", description: "FOX and FS1 MLB game broadcasts, World Series.", url: "https://www.foxsports.com/mlb", isLive: false, popularity: 78, tags: ["FOX", "World Series"] },
  { id: "tbs-mlb", name: "TBS MLB", category: "baseball", league: "MLB", description: "Tuesday night MLB games and playoff coverage on TBS.", url: "https://www.tbs.com/mlb", isLive: false, popularity: 70, tags: ["TBS", "Tuesday", "Playoffs"] },

  // ── HOCKEY ──
  { id: "nhl-tv", name: "NHL.TV", category: "hockey", league: "NHL", description: "Watch every out-of-market NHL game live.", url: "https://www.nhl.com/info/subscribe-to-nhl-tv", isLive: true, popularity: 85, tags: ["NHL", "Hockey", "All Teams"] },
  { id: "espn-nhl", name: "ESPN NHL", category: "hockey", league: "NHL", description: "ESPN and ABC NHL game broadcasts.", url: "https://www.espn.com/nhl/", isLive: false, popularity: 78, tags: ["ESPN", "ABC"] },
  { id: "tnt-nhl", name: "TNT NHL", category: "hockey", league: "NHL", description: "Wednesday night NHL games on TNT.", url: "https://www.tntdrama.com/nhl", isLive: false, popularity: 72, tags: ["TNT", "Wednesday"] },

  // ── MMA / UFC ──
  { id: "ufc-ppv", name: "UFC PPV Events", category: "mma", league: "UFC", description: "UFC Pay-Per-View events — main card and prelims.", url: "https://www.ufc.com/ppv", isLive: true, popularity: 95, tags: ["UFC", "PPV", "MMA"] },
  { id: "espn-ufc", name: "ESPN+ UFC", category: "mma", league: "UFC", description: "UFC Fight Night and ESPN+ exclusive events.", url: "https://www.espn.com/mma/ufc/", isLive: true, popularity: 90, tags: ["ESPN+", "UFC", "Fight Night"] },
  { id: "bellator", name: "Bellator MMA", category: "mma", league: "Bellator", description: "Bellator Fighting Championship live events.", url: "https://www.bellator.com/", isLive: false, popularity: 60, tags: ["Bellator", "MMA"] },
  { id: "one-championship", name: "ONE Championship", category: "mma", league: "ONE", description: "ONE Championship MMA and Muay Thai events.", url: "https://www.onefc.com/", isLive: false, popularity: 55, tags: ["ONE", "Muay Thai", "Asia"] },
  { id: "pfl-live", name: "PFL Live", category: "mma", league: "PFL", description: "Professional Fighters League regular season and playoffs.", url: "https://www.pflmma.com/", isLive: false, popularity: 45, tags: ["PFL", "MMA"] },

  // ── TENNIS ──
  { id: "wimbledon", name: "Wimbledon", category: "tennis", league: "Grand Slam", description: "The Championships at Wimbledon live.", url: "https://www.wimbledon.com/", isLive: false, popularity: 90, tags: ["Wimbledon", "Grand Slam", "Grass"] },
  { id: "us-open-tennis", name: "US Open Tennis", category: "tennis", league: "Grand Slam", description: "US Open Tennis Championships live.", url: "https://www.usopen.org/", isLive: false, popularity: 88, tags: ["US Open", "Grand Slam", "Hard Court"] },
  { id: "french-open", name: "French Open (Roland Garros)", category: "tennis", league: "Grand Slam", description: "Roland Garros live matches.", url: "https://www.rolandgarros.com/", isLive: false, popularity: 85, tags: ["French Open", "Roland Garros", "Clay"] },
  { id: "australian-open", name: "Australian Open", category: "tennis", league: "Grand Slam", description: "Australian Open live matches.", url: "https://ausopen.com/", isLive: false, popularity: 85, tags: ["Australian Open", "Grand Slam", "Hard Court"] },
  { id: "atp-tour", name: "ATP Tour", category: "tennis", league: "ATP", description: "ATP Tour Masters 1000 and 500 events.", url: "https://www.atptour.com/", isLive: false, popularity: 75, tags: ["ATP", "Masters"] },
  { id: "wta-tour", name: "WTA Tour", category: "tennis", league: "WTA", description: "Women's Tennis Association tour events.", url: "https://www.wtatennis.com/", isLive: false, popularity: 65, tags: ["WTA", "Women"] },

  // ── MOTORSPORT ──
  { id: "f1-tv", name: "F1 TV", category: "motorsport", league: "F1", description: "Formula 1 live races, qualifying, practice and onboard cameras.", url: "https://www.formula1.com/en/subscribe-to-f1-tv.html", isLive: true, popularity: 95, tags: ["F1", "Formula 1", "Racing"] },
  { id: "f1-sky-sports", name: "Sky Sports F1", category: "motorsport", league: "F1", description: "Sky Sports F1 live coverage with expert commentary.", url: "https://www.sky.com/sports/f1", isLive: true, popularity: 92, tags: ["Sky Sports", "F1", "UK"] },
  { id: "motogp", name: "MotoGP", category: "motorsport", league: "MotoGP", description: "MotoGP live races, qualifying and practice sessions.", url: "https://www.motogp.com/", isLive: false, popularity: 82, tags: ["MotoGP", "Motorcycle"] },
  { id: "nascar", name: "NASCAR", category: "motorsport", league: "NASCAR", description: "NASCAR Cup Series, Xfinity and Truck Series live.", url: "https://www.nascar.com/", isLive: false, popularity: 78, tags: ["NASCAR", "Stock Car", "USA"] },
  { id: "indycar", name: "IndyCar Series", category: "motorsport", league: "IndyCar", description: "IndyCar Series live races including the Indy 500.", url: "https://www.indycar.com/", isLive: false, popularity: 70, tags: ["IndyCar", "Indy 500", "Open Wheel"] },
  { id: "wec", name: "WEC / Le Mans", category: "motorsport", league: "WEC", description: "World Endurance Championship and 24 Hours of Le Mans.", url: "https://www.fiawec.com/", isLive: false, popularity: 65, tags: ["WEC", "Le Mans", "Endurance"] },

  // ── BOXING ──
  { id: "dazn-boxing", name: "DAZN Boxing", category: "boxing", league: "Boxing", description: "DAZN boxing events — Matchroom, Golden Boy and more.", url: "https://www.dazn.com/", isLive: true, popularity: 85, tags: ["DAZN", "Boxing", "Matchroom"] },
  { id: "espn-boxing", name: "ESPN+ Boxing", category: "boxing", league: "Boxing", description: "ESPN+ boxing events including Top Rank.", url: "https://www.espn.com/boxing/", isLive: false, popularity: 78, tags: ["ESPN+", "Boxing", "Top Rank"] },
  { id: "showtime-boxing", name: "Showtime Boxing", category: "boxing", league: "Boxing", description: "Showtime Championship Boxing PPV events.", url: "https://www.sho.com/sports", isLive: false, popularity: 72, tags: ["Showtime", "PPV"] },
  { id: "bt-sport-boxing", name: "TNT Sports Boxing", category: "boxing", league: "Boxing", description: "TNT Sports (formerly BT Sport) boxing coverage.", url: "https://www.tntsports.co.uk/boxing", isLive: false, popularity: 65, tags: ["TNT Sports", "UK", "Boxing"] },

  // ── ESPORTS ──
  { id: "twitch-esports", name: "Twitch Esports", category: "esports", league: "Various", description: "Live esports on Twitch — LoL, CS2, Valorant, Dota 2 and more.", url: "https://www.twitch.tv/directory/category/esports", isLive: true, popularity: 95, tags: ["Twitch", "Esports", "LoL", "CS2", "Valorant"] },
  { id: "youtube-esports", name: "YouTube Esports", category: "esports", league: "Various", description: "Official esports leagues streaming on YouTube.", url: "https://www.youtube.com/esports", isLive: true, popularity: 88, tags: ["YouTube", "Esports", "Official"] },
  { id: "lol-esports", name: "LoL Esports", category: "esports", league: "LoL", description: "League of Legends esports — LCS, LEC, LCK, Worlds.", url: "https://lolesports.com/", isLive: true, popularity: 90, tags: ["LoL", "League of Legends", "Worlds"] },
  { id: "cs2-esports", name: "CS2 Esports", category: "esports", league: "CS2", description: "Counter-Strike 2 esports — Majors, ESL, BLAST.", url: "https://www.hltv.org/", isLive: true, popularity: 88, tags: ["CS2", "Counter-Strike", "Majors"] },
  { id: "valorant-esports", name: "Valorant Champions Tour", category: "esports", league: "Valorant", description: "Valorant Champions Tour — VCT Americas, EMEA, Pacific.", url: "https://www.vctvalorant.com/", isLive: false, popularity: 82, tags: ["Valorant", "VCT", "Riot"] },
  { id: "dota2-esports", name: "Dota 2 Esports", category: "esports", league: "Dota 2", description: "Dota 2 esports — The International, DPC tours.", url: "https://www.dota2.com/esports", isLive: false, popularity: 78, tags: ["Dota 2", "TI", "The International"] },

  // ── OTHER SPORTS ──
  { id: "pga-tour", name: "PGA Tour Live", category: "other", league: "Golf", description: "PGA Tour live golf — Masters, PGA Championship, US Open.", url: "https://www.pgatour.com/", isLive: false, popularity: 80, tags: ["Golf", "PGA", "Masters"] },
  { id: "rugby-world-cup", name: "Rugby World Cup", category: "other", league: "Rugby", description: "Rugby World Cup and international test matches.", url: "https://www.rugbyworldcup.com/", isLive: false, popularity: 75, tags: ["Rugby", "World Cup"] },
  { id: "cricket-live", name: "Cricket Live", category: "other", league: "Cricket", description: "ICC Cricket World Cup, IPL, Big Bash and international matches.", url: "https://www.icc-cricket.com/", isLive: false, popularity: 82, tags: ["Cricket", "IPL", "ICC"] },
  { id: "surfing-live", name: "WSL Surfing", category: "other", league: "Surfing", description: "World Surf League live events and highlights.", url: "https://www.worldsurfleague.com/", isLive: false, popularity: 50, tags: ["Surfing", "WSL"] },
]

export function getChannelsByCategory(slug: string): Channel[] {
  return channels.filter(c => c.category === slug).sort((a, b) => b.popularity - a.popularity)
}

export function getChannelById(id: string): Channel | undefined {
  return channels.find(c => c.id === id)
}

export function getLiveChannels(): Channel[] {
  return channels.filter(c => c.isLive).sort((a, b) => b.popularity - a.popularity)
}

export function getPopularChannels(limit: number = 10): Channel[] {
  return [...channels].sort((a, b) => b.popularity - a.popularity).slice(0, limit)
}

export function searchChannels(query: string): Channel[] {
  const q = query.toLowerCase()
  return channels.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.league?.toLowerCase().includes(q) ||
    c.tags.some(t => t.toLowerCase().includes(q)) ||
    c.description.toLowerCase().includes(q)
  )
}
