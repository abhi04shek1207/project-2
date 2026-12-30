// Equatorial diameter (km), average distance (million km), Earth days,
// rotation duration (hours), gravity (m/s²). See NASA links in README.
export const planets = [
 {name:'Mercury',type:'Terrestrial planet',stats:[4879,57.9,88,1407.6,3.7],
 intro:'The smallest planet races around the Sun in just 88 Earth days. Its rocky surface bears the scars of ancient impacts.',
 fact:'Mercury turns so slowly that sunrise to sunrise takes about 176 Earth days, twice as long as its year.'},
 {name:'Venus',type:'Terrestrial planet',stats:[12104,108.2,224.7,5832.5,8.9],
 intro:'Behind its bright clouds lies the hottest surface of any planet. A thick blanket of carbon dioxide traps heat near the ground.',
 fact:'Venus rotates in the opposite direction to Earth. Seen from its surface, the Sun would rise in the west.'},
 {name:'Earth',type:'Terrestrial planet',stats:[12756,149.6,365.2,23.9,9.8],
 intro:'Our home is the only world known to harbor life. Liquid oceans cover most of its surface and shape its climate.',
 fact:'The tilt of Earth’s axis changes how much sunlight each hemisphere receives through the year, giving us seasons.'},
 {name:'Mars',type:'Terrestrial planet',stats:[6792,228,687,24.6,3.7],
 intro:'Iron minerals in the dust give Mars its rusty color. Dry valleys and river deltas reveal where water once flowed.',
 fact:'Mars is home to Olympus Mons, a vast shield volcano that towers more than 20 kilometers above its surroundings.'},
 {name:'Jupiter',type:'Gas giant',stats:[142984,778.5,4331,9.9,23.1],
 intro:'The largest planet spins faster than any other. Powerful winds pull its clouds into alternating belts of cream and amber.',
 fact:'The Great Red Spot is a huge, long-lived storm in Jupiter’s southern hemisphere. Its size and color change over time.'},
 {name:'Saturn',type:'Gas giant',stats:[120536,1432,10747,10.7,9],
 intro:'The sixth planet from the Sun and the second largest in our solar system, Saturn is famous for its spectacular rings of ice and rock.',
 fact:'The rings look solid from a distance. Up close, they are countless pieces of ice and rock, each following its own orbit around Saturn.'},
 {name:'Uranus',type:'Ice giant',stats:[51118,2867,30589,17.2,8.7],
 intro:'Uranus spins on its side as it travels around the Sun. Methane in its atmosphere absorbs red light, giving it a pale blue hue.',
 fact:'Its extreme tilt keeps one pole facing the Sun for a long stretch. Each pole experiences about 42 Earth years of continuous sunlight followed by darkness.'},
 {name:'Neptune',type:'Ice giant',stats:[49528,4515,59800,16.1,11],
 intro:'The farthest planet from the Sun is a cold, windy world. Storms sweep through its atmosphere at supersonic speeds.',
 fact:'Astronomers predicted Neptune’s position from irregularities in the orbit of Uranus before observing it through a telescope in 1846.'}
]
export const questions:[string,number,number[]][]=[
 ['Which planet has the shortest year?',0,[3,0,1,2]],
 ['Which planet is famous for its Great Red Spot?',4,[7,3,4,5]],
 ['Which planet spins nearly on its side?',6,[2,5,6,1]],
 ['Which planet has the hottest surface?',1,[0,4,3,1]],
 ['Which planet has the largest diameter?',4,[5,4,6,2]],
 ['Which planet hosts Olympus Mons?',3,[3,0,2,1]],
 ['Which planet takes about 165 Earth years to orbit the Sun?',7,[6,4,7,5]],
 ['Which planet is sixth from the Sun?',5,[3,4,6,5]],
 ['Which planet is the only one known to support life?',2,[1,2,3,0]]
]
