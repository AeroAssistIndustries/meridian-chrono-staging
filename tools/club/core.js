/* club-core:start  ChronoClub (free) and Chrono Plus (owners). Change the figures here and the whole site follows. */
const CLUB={credit:250,early:48,plusEarly:24,back:1,first:[6,7]};
let mem=ls.get("mcg-club",null);
const isMem=()=>!!(mem&&mem.no),clFirst=id=>CLUB.first.includes(id),clLock=id=>clFirst(id)&&!isMem(),memLine=()=>isMem()?`\nChronoClub member: ${mem.no} (${mem.n})`:"";
/* club-core:end */
